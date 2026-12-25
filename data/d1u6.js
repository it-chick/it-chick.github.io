/* Visual Design · Unit 6 · Typography II: setting text */
ICA.addUnit({
  id:"d1u6", track:"d1", n:6, title:"Typography II: setting text", icon:"📏",
  blurb:"Unit 5 was about letters and typefaces. This unit is about what you do with them: how big to set text, how much space to put between lines and letters, how long a line should be, how to align it, and how to build a clear order of headings. You also learn the small marks that make text look careful, how type behaves on screens, how other writing systems such as Arabic, Hebrew, Japanese, Chinese, Korean and Hindi set text, and how to make type that more people can read. You start and finish the unit by setting the same one-page article.",
  goals:[
    "Choose text sizes for the job and the viewing distance, and build a type scale with a ratio",
    "Set line spacing, line length and letter spacing that make text comfortable to read",
    "Choose an alignment, control the ragged edge and avoid gaps in justified text",
    "Build a clear hierarchy of headings with size, weight, case, color and space",
    "Use the right dashes, quotation marks, lists and number styles",
    "Set type that works on phones and computers, in light and dark mode, at any text size",
    "Set text in right-to-left, East Asian and South Asian writing systems with respect, and mix scripts well",
    "Check type against the WCAG text rules, and tell real evidence about readability from myths"
  ],
  read:[
    {book:"gdppf", where:"Chapter 3, Section 3.4 “Organizational Principles”", note:"Optional. Its part on the baseline grid shows how line spacing ties text to a layout grid. Unit 7 goes further."}
  ],
  sources:[
    {t:"Butterick’s Practical Typography (free online book)", url:"https://practicaltypography.com/"},
    {t:"W3C: Understanding WCAG 2.2, Success Criterion 1.4.12 Text Spacing", url:"https://www.w3.org/WAI/WCAG22/Understanding/text-spacing"},
    {t:"W3C: Understanding WCAG 2.2, Success Criterion 1.4.8 Visual Presentation", url:"https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation"},
    {t:"Dyson (2004), How physical text layout affects reading from screen (Behaviour & Information Technology)", url:"https://doi.org/10.1080/01449290410001715714"},
    {t:"W3C Internationalization: text layout requirements for many scripts", url:"https://www.w3.org/International/layout"}
  ],
  checkpoint:["d1u6-q02","d1u6-q06","d1u6-q08","d1u6-q14","d1u6-q20","d1u6-q26","d1u6-q32","d1u6-q38","d1u6-q44","d1u6-q53","d1u6-q50","d1u6-q56","d1u6-q61","d1u6-q62"],
  lessons:[
  /* ===================== LESSON 1 · Text size ===================== */
  {id:"d1u6-l1", title:"Text size", minutes:70,
   hook:{q:"Text on a phone held 30 cm from your eyes is comfortable to read. A poster with the same words will be read from 3 meters away. How much taller must the poster’s letters be to look the same size?", options:["About 10 times taller","About 2 times taller","The same height works"], answer:0,
     reveal:"**About 10 times taller.** How big text looks depends on its size and on its distance from your eyes. Three meters is ten times 30 cm, so the letters must be about ten times taller to look the same. This lesson is about choosing text sizes for the job and for the distance. The next lesson makes the sizes on one page belong together."},
   goals:[
     "Set a starting one-page article in the Design Lab, to compare with at the end of the unit",
     "Explain points and pixels, and why two typefaces at the same size can look different",
     "Choose body text and display sizes for the job and the viewing distance",
     "Find a comfortable body size on your own screen"
   ],
   learn:[
    {h:"From choosing type to setting it", body:[
      {lead:"Unit 5 was about letters: what typefaces are and how to choose one. This unit is about what you do next."},
      "Printers used to say they **set** type: they placed metal letters in rows by hand, then added thin strips of metal between the rows. Today an app does it for you, but you still make the decisions. How big should the text be? How much space goes between the lines and between the letters? How long is a line? Which edge do the lines start from?",
      {table:[["Lesson","Question"],["1 Text size","How big, for this job and this distance?"],["2 Type scales","How do the sizes on one page relate?"],["3 Line spacing","How much space between lines?"],["4 Line length","How many characters on a line?"],["5 Tracking and kerning","How much space between letters?"],["6 Alignment","Which edge do lines start from?"],["7 Hierarchy","What do readers see first, second and third?"],["8 Small marks","Dashes, quotes, lists and numbers"],["9 to 12","Screens, other writing systems and accessibility"],["13 and 14","Plan the type for an article, then set it again"]]},
      "Good setting is mostly invisible. Readers don’t notice it; they just read more easily. Bad setting is noticed quickly: people give up on a page before they know why."
    ]},
    {h:"Your starting article", body:[
      "Before you learn anything new, set one page. In lesson 14 you will do the same task again, and the Design Lab will show the two versions together, with a line you drag to compare them. Don’t study first. Do what feels right to you today.",
      {lab:"design", tool:"poster", task:"d1u6-l1-s0", start:"poster-blank", textLabel:"Your brief", t:"Starting task: set a one-page article",
       prompt:"Set this short article on an A4 page so that it is comfortable to read. Put every part on the page and decide sizes, spacing and line lengths yourself. Work quickly and don’t try to make it perfect. Then save.",
       text:"**Starting task: set a one-page article.**\n\nImagine a neighborhood newsletter that needs this practice article on one A4 page. You may copy and paste the words.\n\n**Kicker (a small label above the headline):** Neighborhood\n\n**Headline:** The library where you borrow a drill, not a book\n\n**Standfirst (a short summary under the headline):** A tool library in an old store on Mill Road lends ladders, sewing machines and tents to anyone with a membership card.\n\n**Byline:** By Ana Okafor\n\n**Body, four paragraphs:**\nMost of us own tools we use once or twice a year: a ladder for the gutters, a drill for one shelf, a tent for one summer trip. The Mill Road Tool Library asks a simple question. Why should every home buy its own?\n\nMembers pay a small yearly fee, or nothing if money is tight. They can borrow up to three items at a time for one week. Volunteers check every tool when it comes back and fix what they can.\n\nThe library opened two years ago with forty donated tools. Today it has more than six hundred, from pressure washers to pasta makers. On Saturday mornings, volunteers also run a short class for people who have never used a drill.\n\n“People come in for a tool and leave with a new neighbor,” says Leila Haddad, one of the founders. “That was the part we didn’t plan.”\n\n**Information box:** Open Tuesday–Saturday, 10 a.m. to 6 p.m. · 14 Mill Road · Membership $0–$20 a year\n\n**Your task:** the lab opens a blank A4 page. Add the parts with **＋ Heading** and **＋ Text**, and set them so the page is comfortable to read. A picture is optional.",
       rubric:["Every part of the article is on my page","The headline is clearly the first thing I notice","The body text is easy to read when I view the page at 100% zoom","Body lines are neither very long nor very short","The kicker, standfirst, byline and information box look different from the body","I saved my page in the lab"]},
      "In the lab, tap **＋ Text** and paste a paragraph into the **Words** box. The **Size**, **Line height** and **Tracking** sliders are under it. Keep your first version, even if you don’t like it. It shows where you started."
    ]},
    {h:"Points and pixels", body:[
      "Type size has its own units.",
      {list:[
        "**[[point-size|Points]]** (pt) are used for print. There are 72 points in an inch, so 12 pt is one sixth of an inch. Most apps that make documents and posters use points.",
        "**[[pixel|Pixels]]** (px) are used for screens. On the web, a pixel is a fixed unit set by the browser, not one dot of the screen, so 16 px looks about the same size on most screens. Phone apps use similar units: iPhones measure in points, and Android in units called dp and sp."
      ]},
      "The size of a font is the size of an invisible box around the letters, not the size of the letters themselves. Each typeface puts its letters in that box differently. So two typefaces at the same size can look very different. The height of the small letters, the **[[x-height|x-height]]** (Unit 5 explains the parts of a letter), matters most.",
      {fig:'<svg viewBox="0 0 340 196"><rect class="d-panel" x="10" y="10" width="150" height="140" rx="4" stroke-width="2"/><rect class="d-panel" x="180" y="10" width="150" height="140" rx="4" stroke-width="2"/><path class="d-ink" d="M22 120 H148 M192 120 H318" stroke-width="1.5"/><path class="d-soft" d="M22 30 H148 M192 30 H318" stroke-width="1.5" stroke-dasharray="4 4"/><rect class="d-lup" x="34" y="66" width="26" height="54" stroke-width="2"/><rect class="d-lup" x="66" y="66" width="26" height="54" stroke-width="2"/><rect class="d-lup" x="98" y="66" width="26" height="54" stroke-width="2"/><rect class="d-gold" x="204" y="84" width="26" height="36" stroke-width="2"/><rect class="d-gold" x="236" y="84" width="26" height="36" stroke-width="2"/><rect class="d-gold" x="268" y="84" width="26" height="36" stroke-width="2"/><path class="d-ink" d="M140 66 V120 M310 84 V120" stroke-width="1.5"/><text class="s" x="146" y="142" text-anchor="end">baseline</text><text x="85" y="172" text-anchor="middle" font-weight="bold">Typeface A, 12 pt</text><text class="s" x="85" y="189" text-anchor="middle">tall small letters</text><text x="255" y="172" text-anchor="middle" font-weight="bold">Typeface B, 12 pt</text><text class="s" x="255" y="189" text-anchor="middle">short small letters</text></svg>', alt:"Two panels with the same dashed top line and the same baseline, showing the same type size. In panel A, the three blocks that stand for small letters are tall, about half the box. In panel B, the blocks are much shorter. A looks bigger, although both are 12 point.", cap:"Same size, different look. The typeface with taller small letters looks bigger."},
      {tip:"When you compare typefaces, compare them at the size that **looks** the same, not the same number."}
    ]},
    {h:"Size for the job", body:[
      "Designers talk about two kinds of text. **[[body-text|Body text]]** is the text people read for a long time: paragraphs in an article, a letter, a report. **[[display-type|Display type]]** is big and short: headlines, titles, signs. Body text must be comfortable. Display type must be noticed.",
      {table:[["Job","A common size for body text"],["A printed book, letter or report","10–12 pt (Butterick)"],["A website on a phone or computer","16 px, the usual browser default, or more; Butterick suggests 15–25 px"],["An iPhone app","17 pt at the default setting; Apple’s minimum is 11 pt"],["Captions and notes","A little smaller than the body, but still easy to read"]]},
      "These are starting points, not laws. A small-print label on a medicine box, a menu read in dim light, or a page for older readers needs more. Typefaces with small x-heights need more too."
    ]},
    {h:"What research says about size", body:[
      "Research supports going bigger on screens. In a 2016 study, Luz Rello, Martin Pielot and Mari-Carmen Marcos asked 104 people to read text from a Wikipedia-style page at sizes from 10 to 26 points. Reading and understanding got better as the text got bigger, up to about 18 points on their screens. After that, there was no further gain.",
      {key:"Body text is for comfort, display type is for attention. Size each for its job."}
    ]},
    {h:"Distance changes everything", body:[
      "How big text **looks** depends on its size and on its distance from the eye. Twice as far away needs letters twice as tall. Ten times as far needs ten times as tall.",
      {fig:'<svg viewBox="0 0 340 170"><circle class="d-panel" cx="22" cy="80" r="12" stroke-width="2"/><circle class="d-inkf" cx="28" cy="80" r="4"/><path class="d-soft" d="M32 80 L322 30 M32 80 L322 130" stroke-width="1.5" stroke-dasharray="5 4"/><rect class="d-lup" x="60" y="75" width="6" height="10" stroke-width="2"/><rect class="d-gold" x="316" y="30" width="12" height="100" stroke-width="2"/><text x="63" y="112" text-anchor="middle" font-weight="bold">Phone</text><text class="s" x="63" y="128" text-anchor="middle">30 cm away</text><text x="290" y="150" text-anchor="end" font-weight="bold">Poster, 3 m away</text><text class="s" x="290" y="166" text-anchor="end">letters 10 times taller</text><text class="s" x="62" y="20">Both fill the same angle,</text><text class="s" x="62" y="36">so both look the same size</text></svg>', alt:"An eye on the left with two dashed lines spreading out from it. Close to the eye, a small bar stands for the letters on a phone 30 cm away. Far away, a bar ten times taller stands for the letters on a poster 3 meters away. Both fill the space between the same two lines, so they look the same size.", cap:"Size and distance grow together. The far letters need to be as many times taller as they are farther away."},
      "So decide the reading distance before the size. A phone is read at about an arm’s length or closer. A slide is read across a room. A poster in a corridor is read while walking past, a few meters away. A road sign is read from a moving car, so its letters are huge.",
      {h:"Your turn 1"},
      "Test this with your own eyes. You need paper, a thick pen and a wall or a door.",
      {ol:[
        "On a sheet of paper, write the word **OPEN** three times: about 1 cm tall, 3 cm tall and 6 cm tall.",
        "Tape the sheet to a wall at eye height.",
        "Stand 1 meter away, then 3 meters, then 6 meters. At each distance, note which words you can still read **without effort**.",
        "Write one sentence: how tall must letters be for a sign that people read from 6 meters away?"
      ]},
      "What you might find is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**What you might find in Your turn 1.** Results depend on eyesight, light and the pen, but a pattern is common:",
      {table:[["Distance","Usually easy to read"],["1 meter","All three sizes"],["3 meters","The 3 cm and 6 cm words; the 1 cm word takes effort"],["6 meters","The 6 cm word; the 3 cm word takes some effort, and the 1 cm word is hard to make out"]]},
      "The smallest comfortable letter roughly doubles when the distance doubles. For a sign read from 6 meters, most people want capital letters of at least 5–6 cm, and more for older readers or poor light. If your result was very different, check the light and the thickness of your pen. Thin strokes are harder to see from far away."
    ]},
    {h:"Test sizes on your own screen", body:[
      {h:"Your turn 2"},
      {lab:"design", tool:"type", task:"d1u6-l1-s2", textLabel:"Your brief", t:"Your turn 2: find your comfortable size",
       prompt:"In the Type tester, find the smallest body size you can read comfortably on this device at your normal reading distance. Then find it again with the device at arm’s length. Write down both sizes and the typeface.",
       text:"**Find your comfortable size.**\n\nIn the Type Studio, tap **Type tester** and keep the English sample.\n\n**On a phone held upright,** the meter under the sample will say the lines are short and suggest a smaller size. That is normal on a narrow screen (lesson 4 explains why), so ignore it here and judge only by how easy the text is to read.\n\n1. Choose **Open Sans**. Set **Line height** to about 1.5.\n2. Move **Size** down until reading the paragraph takes effort. Then move it up until it feels easy. Write down that size.\n3. Hold the device at arm’s length (or step back from a computer screen). Find the comfortable size again and write it down.\n4. Change the typeface to **EB Garamond** at the same size. Does it look bigger or smaller? Why?",
       rubric:["I found my comfortable size at my normal distance","I found it again at arm’s length, and it was bigger","I compared two typefaces at the same size","I can explain the difference with the height of the small letters"]},
      "Your numbers belong to you and your device. What you might find is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**What you might find in Your turn 2.** On a phone at a normal distance, you may settle between 16 and 20 px. At arm’s length, the comfortable size goes up by a few pixels. People who wear reading glasses, or who read in a moving bus, may choose more.",
      "EB Garamond looks **smaller** than Open Sans at the same size, because its small letters are shorter. To match the look of 17 px Open Sans, you may need 20 px or more of EB Garamond.",
      "This is why a fixed number is never the whole answer. Test your text on the real device, at the real distance, with real readers if you can."
    ]},
    {h:"Sizes for three jobs", body:[
      {h:"Your turn 3"},
      "Choose a body text size for each job below. Think about the job, the reading distance and the readers. Write each size with one sentence of reasons.",
      {ol:[
        "A medicine information sheet for older readers, printed and read at about 35 cm, often in poor light.",
        "A schedule at a bus stop, read standing about 1 meter away.",
        "A sign on a door, read from about 3 meters away. Start from text that is comfortable on paper at 30 cm: how many times farther is the reader?"
      ]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"1. Medicine information sheet: about 12–14 pt, above the usual 10–12 pt, because the readers are older and the light may be poor. A typeface with tall small letters helps too.\n2. Bus stop schedule: 1 meter is about three times 30 cm, so about three times a comfortable 12 pt: roughly 36–40 pt, and bigger for the route numbers people look for first.\n3. Door sign: 3 meters is ten times 30 cm, so about ten times 12 pt: roughly 120 pt. Its capitals are then about 3 cm tall, which matches the wall test in Your turn 1.", label:"Models for Your turn 3"},
      "Your numbers may differ a little. What matters is the reasoning: start from the job and the distance, then think about the readers and the light."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Using print sizes on screens (12 px body text)","Start at 16 px or more on screens"],["Judging a poster on a computer screen at arm’s length","Print it or step back to the real reading distance"],["Comparing two typefaces at the same number","Compare them at the size that looks the same"],["Forgetting the readers and the light","Go bigger for older readers, dim light or reading on the move"]]}
    ]},
    {h:"Key words", body:[
      {terms:["point-size","x-height","pixel","body-text","display-type"]},
      "Read more: [Point size](https://practicaltypography.com/point-size.html) in Butterick’s Practical Typography, a free online book."
    ]}
   ],
   try:[
    {id:"d1u6-l1-x1", after:2, type:"mcq", q:"How big is 1 point, the unit used for type in print?", options:[
      {t:"1/72 of an inch", ok:true, why:"There are 72 points in an inch, so 72 pt is one inch."},
      {t:"1 millimeter", why:"A point is smaller than that. It’s about 0.35 mm."},
      {t:"One dot on the screen", why:"Points are a unit for print and always have the same size. A dot on a screen is a pixel."},
      {t:"1/12 of an inch", why:"One twelfth of an inch is 6 points, because an inch has 72 points."}
    ]},
    {id:"d1u6-l1-x2", after:2, type:"mcq", fig:'<svg viewBox="0 0 340 150"><rect class="d-panel" x="10" y="10" width="150" height="104" rx="4" stroke-width="2"/><rect class="d-panel" x="180" y="10" width="150" height="104" rx="4" stroke-width="2"/><path class="d-ink" d="M22 94 H148 M192 94 H318" stroke-width="1.5"/><rect class="d-lup" x="34" y="66" width="26" height="28" stroke-width="2"/><rect class="d-lup" x="66" y="66" width="26" height="28" stroke-width="2"/><rect class="d-lup" x="98" y="66" width="26" height="28" stroke-width="2"/><rect class="d-gold" x="204" y="48" width="26" height="46" stroke-width="2"/><rect class="d-gold" x="236" y="48" width="26" height="46" stroke-width="2"/><rect class="d-gold" x="268" y="48" width="26" height="46" stroke-width="2"/><text x="85" y="138" text-anchor="middle" font-weight="bold">A: 14 pt</text><text x="255" y="138" text-anchor="middle" font-weight="bold">B: 14 pt</text></svg>', alt:"Two panels, both labeled 14 point. In A, the blocks that stand for small letters are short. In B, they are much taller.", q:"Both words are set at 14 pt in different typefaces. Why does B look bigger?", options:[
      {t:"Its small letters are taller (a bigger x-height)", ok:true, why:"Both words have the same size box around them, but the small letters in B fill more of that box."},
      {t:"B is really set at a bigger size, and the label is wrong", why:"Both words are set at 14 pt. They look different because each typeface uses the size in its own way."},
      {t:"B is bold", why:"Bold type has thicker strokes, but the letters don’t get taller."},
      {t:"A is printed farther away", why:"Both words are on the same page, so you see them from the same distance."}
    ]},
    {id:"d1u6-l1-x3", after:3, type:"match", q:"Match each job to a sensible starting size for its body text.", pairs:[
      ["A printed report","10–12 pt","Butterick recommends this range for body text in print."],
      ["A website","16 px or more","Browsers usually show body text at 16 px, so that’s a sensible minimum."],
      ["An iPhone app at the default setting","17 pt","Apple uses 17 pt as its default size for body text."],
      ["A slide read across a room","Much bigger than any of these","People sit several meters away from a slide, so the letters have to be much bigger."]
    ]},
    {id:"d1u6-l1-x4", after:5, type:"number", q:"A notice is comfortable to read at 50 cm. It will be put on a wall where people read it from 5 meters. How many times taller must its letters be to look the same size?", answer:10, tol:0, unit:"times", why:"5 meters is 500 cm, and 500 ÷ 50 = 10. If people stand ten times farther away, the letters must be ten times taller.", wrongs:[{v:5, tol:0, why:"You compared 5 meters with 1 meter. The comfortable distance is 50 cm, so change 5 m to 500 cm first."},{v:100, tol:0, why:"You squared the distance. The height grows at the same rate as the distance, so 10 times farther means 10 times taller."}]},
    {id:"d1u6-l1-x8", after:8, type:"mcq", q:"Ravi sets an app’s body text at 17 px in a typeface with short small letters. Testers say it feels small. What should he try first?", options:[
      {t:"Make the body text a few pixels bigger and test again on a real phone", ok:true, why:"Typefaces with short small letters need a bigger size to look as big as others."},
      {t:"Make all the text bold", why:"Bold makes the text heavier, not taller, and it’s tiring to read a lot of bold text."},
      {t:"Keep 17 px, because it is Apple’s default size, so it must be right for every typeface and every reader", why:"Apple’s default is a good place to start, but the best size depends on the typeface and the readers."},
      {t:"Put the text in capitals", why:"Capitals are taller, but people read long texts in capitals more slowly."}
    ]},
    {id:"d1u6-l1-x9", after:10, type:"mcq", q:"Body text that is comfortable in a booklet at 40 cm is 12 pt. The same words go on a notice read from 2 meters. Which size is a sensible start?", options:[
      {t:"About 60 pt", ok:true, why:"2 meters is five times 40 cm, so the letters should be about five times bigger: 5 × 12 = 60 pt."},
      {t:"About 14 pt", why:"14 pt is only a little bigger than 12 pt, but the reader is five times farther away."},
      {t:"About 24 pt", why:"24 pt is only twice the size, but the reader is five times farther away."},
      {t:"12 pt in bold", why:"Bold makes the strokes thicker, but it doesn’t make the letters taller."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Size detective", how:["Find three printed things at home: a book, a food package and a notice or letter.","Measure the height of a capital letter in the body text with a ruler. Compare: which is easiest to read, and why?"]},
     {t:"Your reading distances", how:["Notice where you read text this week: a phone in bed, a menu on a wall, a sign across a street.","For one of them, guess the distance and the height of the letters. Was it comfortable? Would you make it bigger?"]},
     {t:"Reflect", how:["What surprised you in the distance test?","Did your comfortable size on your own screen differ from what you expected?"]}
   ], proof:"A saved starting article, a note of your distance test, your comfortable sizes from the Type tester and your sizes for three jobs."},
   read:[{book:"gdppf", where:"Chapter 3, Section 3.2 “Visual Elements — Basic Things That Can be Seen”", note:"Optional. Read the part on typography: display type that calls attention to itself, and text type that is meant to be read."}],
   sources:[
     {t:"Butterick’s Practical Typography: Point size", url:"https://practicaltypography.com/point-size.html"},
     {t:"Rello, Pielot and Marcos (2016), Make It Big! The Effect of Font Size and Line Spacing on Online Readability (CHI 2016)", url:"https://researchr.org/publication/RelloPM16"},
     {t:"Apple Human Interface Guidelines: Typography", url:"https://developer.apple.com/design/human-interface-guidelines/typography"}
   ]
  },
  /* ===================== LESSON 13 · Type scales (shown 2nd) ===================== */
  {id:"d1u6-l13", title:"Type scales", minutes:55,
   hook:{q:"A flyer uses text at 13, 15, 16, 17, 22 and 24 px. What is the most likely problem?", options:["Several sizes are nearly the same, so the order is unclear","It needs more sizes","All the sizes are too big"], answer:0,
     reveal:"**Several sizes are nearly the same.** 15, 16 and 17 px look almost alike, and so do 22 and 24, so readers can’t tell which text matters more. This lesson shows a simple fix: a type scale, where every size comes from one body size and one ratio."},
   goals:[
     "Build a type scale by multiplying sizes by a ratio",
     "Choose a small or a big ratio for the job",
     "Find sizes that are too close together, and fix them",
     "Use a scale on a real page and round its sizes sensibly"
   ],
   learn:[
    {h:"A type scale", body:[
      "A page usually needs several sizes: a title, headings, body text and captions. If you pick each size separately, they often look random. A **[[type-scale|type scale]]** fixes this. You choose a body size and a **ratio**, then multiply.",
      {ex:"Body size: 16 px. Ratio: 1.25.\nOne step up: 16 × 1.25 = 20 px (small heading)\nTwo steps up: 20 × 1.25 = 25 px (section heading)\nThree steps up: 25 × 1.25 = 31.25, about 31 px (main title)\nOne step down: 16 ÷ 1.25 = 12.8, about 13 px (caption)", label:"Example"},
      {fig:'<svg viewBox="0 0 340 226"><text x="10" y="18" font-weight="bold">Ratio 1.2</text><text x="180" y="18" font-weight="bold">Ratio 1.5</text><text transform="translate(10 52) scale(1.22)">Aa</text><text class="s" x="60" y="50">16</text><text transform="translate(10 84) scale(1.47)">Aa</text><text class="s" x="66" y="82">19</text><text transform="translate(10 122) scale(1.77)">Aa</text><text class="s" x="74" y="120">23</text><text transform="translate(10 168) scale(2.12)">Aa</text><text class="s" x="82" y="166">28</text><text transform="translate(180 52) scale(1.22)">Aa</text><text class="s" x="230" y="50">16</text><text transform="translate(180 90) scale(1.84)">Aa</text><text class="s" x="246" y="88">24</text><text transform="translate(180 138) scale(2.77)">Aa</text><text class="s" x="266" y="136">36</text><text transform="translate(180 204) scale(4.15)">Aa</text><text class="s" x="300" y="202">54</text></svg>', alt:"Two ladders of the letters Aa, growing from bottom to top of each ladder. With ratio 1.2, the sizes are 16, 19, 23 and 28 pixels: a gentle climb. With ratio 1.5, they are 16, 24, 36 and 54 pixels: the top size is much bigger.", cap:"Four steps of two scales. A small ratio gives gentle steps; a big ratio gives drama."},
      "Small ratios (1.2 or 1.25) suit long documents, apps and phones, where headings shouldn’t take over. Big ratios (1.5 or 1.618) suit posters and title pages, where one line must shout.",
      "The ratios in the Design Lab have names from music, such as “major third” and “perfect fourth”, because music intervals are also ratios. The last one, 1.618, is the **golden ratio**. You may read that it is beautiful because it is “everywhere in nature”. That claim is exaggerated, and studies of whether people prefer it have given mixed results. Here it is one more option: a big ratio for dramatic pages."
    ]},
    {h:"Spot the sizes that are too similar", body:[
      {h:"Your turn 1"},
      "This flyer for a repair evening uses six text sizes. Critique it, looking only at size.",
      {fig:'<svg viewBox="0 0 340 200"><rect class="d-panel" x="10" y="8" width="320" height="184" rx="4" stroke-width="2"/><rect class="d-inkf" x="26" y="22" width="180" height="16"/><rect class="d-inkf" x="26" y="46" width="160" height="14"/><rect class="d-softf" x="26" y="72" width="170" height="9"/><rect class="d-softf" x="26" y="94" width="180" height="8"/><rect class="d-softf" x="26" y="106" width="180" height="8"/><rect class="d-softf" x="26" y="118" width="120" height="8"/><rect class="d-softf" x="26" y="140" width="150" height="8"/><rect class="d-softf" x="26" y="166" width="130" height="6"/><text class="s" x="222" y="35">title, 24 px</text><text class="s" x="222" y="58">date, 22 px</text><text class="s" x="222" y="81">place, 17 px</text><text class="s" x="222" y="110">paragraph, 16 px</text><text class="s" x="222" y="148">sign-up line, 15 px</text><text class="s" x="222" y="172">small print, 13 px</text></svg>', alt:"A flyer with six lines of text shown as bars, each labeled with its size: title 24 px, date 22 px, place 17 px, a paragraph at 16 px, a sign-up line at 15 px and small print at 13 px. The title and date bars look almost the same, and so do the place, paragraph and sign-up bars.", cap:"A flyer with six sizes, text shown as bars."},
      {ol:[
        "List the pairs of sizes that are too close to tell apart.",
        "Choose a body size and a ratio, and rebuild the flyer with four sizes or fewer.",
        "Write which text gets which size. Where two kinds of text share a size, say how else you would make them different."
      ]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Too close: 24 and 22 px (the title and the date compete), and 17, 16 and 15 px (the place, the paragraph and the sign-up line look the same).\nRebuild with body 16 px and ratio 1.25:\nTitle: 31 px (three steps up, 31.25).\nDate and place: 20 px (one step up), on two lines.\nParagraph: 16 px. Sign-up line: 16 px in bold, so it differs by weight, not size.\nSmall print: 13 px (one step down, 12.8).", label:"Model answer to Your turn 1"},
      "Four sizes now do the work of six, and each step is big enough to see. When two kinds of text need to differ but don’t deserve a new size, use weight, color or space."
    ]},
    {h:"Build a scale", body:[
      {h:"Your turn 2"},
      {lab:"design", tool:"type", task:"d1u6-l1-s1", textLabel:"Your brief", t:"Your turn 2: build two type scales",
       prompt:"Open the Hierarchy section of the Type Studio. Build one scale for a long article read on a phone, and one for a poster. Write down the sizes of both, and the ratio you chose for each.",
       text:"**Two type scales.**\n\nIn the Type Studio, tap **Hierarchy**. Each level is the level below it multiplied by the ratio.\n\n**Scale 1, a long article on a phone:** set **Body size** to 16 or 17. Try every ratio and choose the one where the main title is clearly bigger than the body but doesn’t take over.\n\n**Scale 2, a poster read from a few meters:** keep the same body size and choose a ratio that makes the main title dramatic.\n\n**Write down** for each scale: the ratio, and the sizes of the main title, the section heading, the body and the caption.",
       rubric:["I built a scale for a phone article and wrote down its sizes","I built a scale for a poster and wrote down its sizes","The phone scale uses a smaller ratio than the poster scale","I can explain why each ratio suits its job","My caption size is still easy to read"]},
      "If you can’t open the lab, use a calculator: multiply your body size by the ratio three times, and divide it once. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Phone article: body 17 px, ratio 1.2. Main title 29.4, section heading 24.5, subheading 20.4, body 17, caption 14.2.\nPoster: body 17 px, ratio 1.5. Main title 57.4, section heading 38.3, subheading 25.5, body 17, caption 11.3.", label:"Model answer to Your turn 2"},
      "In the model, the phone title is less than twice the body size. On a narrow screen, a bigger title would break into four or five lines and push the article down. The poster title is more than three times the body size, so it can be seen from a distance.",
      "Notice the poster’s caption: 11.3 px is too small for many readers. With big ratios, the steps **down** shrink fast too. You don’t have to use every step. Keep the caption at 14 px or more, even if the scale suggests less."
    ]},
    {h:"Put a scale to work", body:[
      {h:"Your turn 3"},
      "Use a scale on a real page: a flyer, a worksheet or a menu that you or someone else made in a writing app.",
      {ol:[
        "Write down every text size the page uses. In most writing apps, click into the text and read the number in the size box.",
        "Pick a body size for the medium and a ratio for the job. With a calculator, go up three steps and down one.",
        "Round each size to a whole number, or to a half point for print. Give each kind of text one step.",
        "If two kinds of text land on the same step, make them different with weight, color or space instead of a new size. If you can, change the page in the app, and keep a picture of the old version."
      ]},
      "A sample is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Page: a printed school worksheet.\nBefore: six sizes (11, 12, 14, 16, 18 and 20 pt), with the instructions at 11 pt in one place and 12 pt in another.\nScale: body 12 pt, ratio 1.25. Up: 15, 18.75, 23.4. Down: 9.6.\nAfter: title 23 pt; section headings 15 pt bold; questions and instructions 12 pt; the name-and-date line 12 pt in gray, because 9.6 pt was too small to write next to.\nResult: four sizes instead of six, and the levels are clear.", label:"Sample for Your turn 3"},
      "Rounding is fine: nobody can see half a point. But don’t round two levels into the same size. If they meet, drop one level or separate them another way."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Choosing sizes one by one until they “look right”","Pick a body size and a ratio, then use the steps"],["Using many sizes that are nearly the same","Fewer sizes, with clear steps between them"],["Letting a big ratio make captions tiny","Keep the smallest text readable, even if you skip a step"],["A big poster ratio in a phone article","Use a small ratio (about 1.2) where space is short"]]}
    ]},
    {h:"Key words", body:[
      {terms:["type-scale","body-text","display-type"]},
      "Read more: [Headings](https://practicaltypography.com/headings.html) in Butterick’s Practical Typography, on keeping the steps between heading sizes small and clear."
    ]}
   ],
   try:[
    {id:"d1u6-l1-x5", after:0, type:"number", q:"In your type scale, the body text is 16 px and the ratio is 1.25. What size is the section heading, **two** steps up?", answer:25, tol:0.5, unit:"px", why:"One step up is 16 × 1.25 = 20. The second step is 20 × 1.25 = 25 px.", wrongs:[{v:20, tol:0.1, why:"You went up one step. Multiply by 1.25 once more."},{v:24, tol:0.1, why:"You added 4 px twice. In a scale you multiply each time: 16 × 1.25 × 1.25 = 25."},{v:40, tol:0.1, why:"You multiplied 16 by 2.5. For two steps, multiply by 1.25 twice: 1.25 × 1.25 = 1.5625."}]},
    {id:"d1u6-l1-x6", after:0, type:"mcq", q:"A friend says: “Always use the golden ratio, 1.618, for your type scale, because it is everywhere in nature and people prefer it.” What is the most accurate reply?", options:[
      {t:"It’s one option, good for dramatic pages; the claims about nature and preference go too far", ok:true, why:"Choose the ratio that fits the job. A big ratio works well on a poster, but not for an article on a phone."},
      {t:"Yes: studies show that people always prefer it to every other ratio, so it is the safest choice", why:"Studies of this preference have had mixed results, so “always” is too strong."},
      {t:"No, ratios don’t matter at all in typography", why:"Ratios do matter, because they help the sizes on a page go together."},
      {t:"It only works for serif typefaces", why:"A ratio only sets the sizes, so you can use it with any typeface."}
    ]},
    {id:"d1u6-l13-x1", after:2, type:"mcq", q:"Which set of sizes comes from one type scale with a body of 16 px and a ratio of 1.25?", options:[
      {t:"13, 16, 20, 25 px", ok:true, why:"Each size is 1.25 times the one before: 16 ÷ 1.25 ≈ 13, 16 × 1.25 = 20 and 20 × 1.25 = 25."},
      {t:"15, 16, 17, 24 px", why:"15, 16 and 17 look almost the same, and 24 doesn’t follow from them with any ratio."},
      {t:"16, 18, 20, 22 px", why:"These sizes go up by 2 each time. In a scale, you multiply by the ratio."},
      {t:"12, 16, 24, 48 px", why:"The steps aren’t the same: first × 1.33, then × 1.5, then × 2."}
    ]},
    {id:"d1u6-l1-x7", after:4, type:"mcq", fig:'<svg viewBox="0 0 340 150"><rect class="d-panel" x="10" y="8" width="150" height="110" rx="4" stroke-width="2"/><rect class="d-panel" x="180" y="8" width="150" height="110" rx="4" stroke-width="2"/><rect class="d-inkf" x="22" y="22" width="90" height="12"/><rect class="d-softf" x="22" y="44" width="70" height="9"/><rect class="d-softf" x="22" y="62" width="120" height="6"/><rect class="d-softf" x="22" y="74" width="120" height="6"/><rect class="d-softf" x="22" y="86" width="100" height="6"/><rect class="d-inkf" x="192" y="20" width="126" height="34"/><rect class="d-softf" x="192" y="64" width="80" height="12"/><rect class="d-softf" x="192" y="88" width="120" height="6"/><rect class="d-softf" x="192" y="100" width="90" height="6"/><text x="85" y="140" text-anchor="middle" font-weight="bold">B</text><text x="255" y="140" text-anchor="middle" font-weight="bold">A</text></svg>', alt:"Two page sketches. B has a heading only a little bigger than the text below it, in gentle steps. A has a very large, heavy title, a medium subtitle and small text, in big steps.", q:"Which scale suits a concert poster that must be noticed from across a street?", options:[
      {t:"A", ok:true, why:"With a big ratio, the title is so much bigger than the rest that people notice it from a distance."},
      {t:"B", why:"Gentle steps are good for long reading on a phone, but nobody would see this title from far away."}
    ]},
    {id:"d1u6-l13-x2", after:4, type:"mcq", q:"A recipe app shows long recipes on a phone. Which ratio is a sensible start for its type scale?", options:[
      {t:"About 1.2", ok:true, why:"With a small ratio, the headings don’t get too big for a narrow screen."},
      {t:"1.618, the golden ratio", why:"A ratio this big works on posters. On a phone, the headings would break into many lines."},
      {t:"2, so each level is twice the one below", why:"The title would be so big that it pushes the recipe off the screen."},
      {t:"1, so every text is the same size", why:"If every text has the same size, size can’t show readers what’s most important."}
    ]},
    {id:"d1u6-l13-x3", after:6, type:"mcq", q:"Your type scale gives 14.4 pt for subheadings. What should you do?", options:[
      {t:"Round it to 14 or 14.5 pt; nobody can see the difference", ok:true, why:"A scale is only a guide. If you round the sizes, the steps still work and the numbers are easier to use."},
      {t:"Use exactly 14.4 pt, or the scale stops working", why:"Nobody can see a tenth of a point, so the scale still works after you round it."},
      {t:"Choose a new ratio and keep trying until every size is a whole number", why:"Choose a ratio because it suits the job. Whole numbers aren’t a good reason."},
      {t:"Use 18 pt instead, because round numbers look better", why:"18 pt is a whole step higher in the scale, so the subheadings would look too important."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"One scale for your own work", how:["Choose something you write often: a newsletter, a school worksheet, a menu.","Pick a body size for its medium and a ratio for its job. Write the sizes down and use them next time."]},
     {t:"Scale spotting", how:["Look at a magazine, an app or a website you like.","Guess its text sizes. Do they seem to come from one scale, or are some nearly the same?"]},
     {t:"Reflect", how:["Did you prefer a small or a big ratio for the phone article? Why?","Which page in your life has too many sizes?"]}
   ], proof:"Your rebuilt flyer sizes, two written type scales and a real page set with one scale."},
   sources:[
     {t:"Butterick’s Practical Typography: Headings", url:"https://practicaltypography.com/headings.html"}
   ]
  },

  /* ===================== LESSON 2 · Line spacing (leading) ===================== */
  {id:"d1u6-l2", title:"Line spacing (leading)", minutes:65,
   hook:{q:"Many word processors have a line spacing setting called “Single”. How big is that spacing, compared with the font size?", options:["Exactly the font size (100%)","A little more than the font size (about 115–120%)","Twice the font size"], answer:1,
     reveal:"**A little more than the font size.** Matthew Butterick, a typographer and lawyer, notes that Microsoft Word’s “Single” is about 117% of the font size. The name makes it sound like no extra space at all, but every app adds some. Most body text reads better with a little more: Butterick suggests 120–145%. This lesson is about that space between lines."},
   goals:[
     "Explain leading and read a size such as 10/13",
     "Choose line spacing for body text, headings and captions",
     "Adjust line spacing for line length, size and writing system",
     "Separate paragraphs with an indent or a space, not both"
   ],
   learn:[
    {h:"What leading is", body:[
      {lead:"The space between lines decides whether a paragraph feels calm or crowded."},
      "Designers call it **[[leading|leading]]** (it rhymes with “heading”). The name comes from metal type: printers put thin strips of lead between the rows of letters. Apps call it **line spacing** or **line height**.",
      "Leading is measured from one **baseline** to the next. The **[[type-baseline|baseline]]** is the invisible line that letters stand on. So it includes the letters themselves, not only the gap.",
      {fig:'<svg viewBox="0 0 340 176"><path class="d-soft" d="M20 52 H320 M20 98 H320 M20 144 H320" stroke-width="1.5" stroke-dasharray="5 4"/><text x="24" y="52">Leading is measured from one</text><text x="24" y="98">baseline to the next, so it</text><text x="24" y="144">includes the letters as well.</text><path class="d-ink" d="M300 52 V98" stroke-width="2"/><path class="d-ink" d="M294 52 H306 M294 98 H306" stroke-width="2"/><text class="s" x="296" y="80" text-anchor="end">leading</text><text class="s" x="24" y="166">dashed lines: baselines</text></svg>', alt:"Three lines of text with a dashed baseline under each. A bracket on the right spans from one baseline to the next and is labeled leading.", cap:"Leading runs from baseline to baseline."},
      "Designers write size and leading together: **10/13**, said “ten on thirteen”, means 10-point type with 13 points from baseline to baseline. Many apps show the same idea as a multiple: 13 ÷ 10 = 1.3."
    ]},
    {h:"How much space?", body:[
      "For body text, most guides agree on a range:",
      {list:[
        "Butterick suggests **120–145%** of the font size, so a line height of 1.2 to 1.45.",
        "WCAG’s highest level, AAA, asks that readers can get at least **1.5** within paragraphs (success criterion 1.4.8). Lesson 12 covers the WCAG rules on text spacing."
      ]},
      {fig:'<svg viewBox="0 0 340 152"><rect class="d-softf" x="10" y="14" width="96" height="5"/><rect class="d-softf" x="10" y="22" width="96" height="5"/><rect class="d-softf" x="10" y="30" width="96" height="5"/><rect class="d-softf" x="10" y="38" width="96" height="5"/><rect class="d-softf" x="10" y="46" width="70" height="5"/><rect class="d-softf" x="122" y="14" width="96" height="5"/><rect class="d-softf" x="122" y="26" width="96" height="5"/><rect class="d-softf" x="122" y="38" width="96" height="5"/><rect class="d-softf" x="122" y="50" width="96" height="5"/><rect class="d-softf" x="122" y="62" width="70" height="5"/><rect class="d-softf" x="234" y="14" width="96" height="5"/><rect class="d-softf" x="234" y="34" width="96" height="5"/><rect class="d-softf" x="234" y="54" width="96" height="5"/><rect class="d-softf" x="234" y="74" width="96" height="5"/><rect class="d-softf" x="234" y="94" width="70" height="5"/><text x="58" y="124" text-anchor="middle" font-weight="bold">Tight, 1.0</text><text class="s" x="58" y="142" text-anchor="middle">lines blur together</text><text x="170" y="124" text-anchor="middle" font-weight="bold">About 1.4</text><text class="s" x="170" y="142" text-anchor="middle">calm, easy to follow</text><text x="282" y="124" text-anchor="middle" font-weight="bold">Loose, 2.4</text><text class="s" x="282" y="142" text-anchor="middle">lines fall apart</text></svg>', alt:"Three blocks of gray bars standing for lines of text. On the left, the bars almost touch: tight leading, lines blur together. In the middle, there is a comfortable gap. On the right, the gaps are wider than the lines: loose leading, the lines fall apart.", cap:"Too tight, comfortable and too loose."},
      "Research agrees that leading matters less than size, but extremes hurt. In the 2016 study by Rello and colleagues from lesson 1, line spacing didn’t change reading time much. The tightest and loosest settings went with poorer understanding.",
      "**Headings** need less. A big heading at 1.5 has huge gaps between its lines, so it falls apart into separate lines. Set headings at about 1.0 to 1.2. **Captions** can use about the same leading as the body, or a little less.",
      {key:"Body text: about 1.3 to 1.5. Big headings: about 1.0 to 1.2. Then judge by eye."}
    ]},
    {h:"What changes the right amount", body:[
      "No single number fits every page. Add leading when:",
      {list:[
        "**Lines are long.** The eye needs a clearer path back to the start of the next line. Lesson 4 is about line length.",
        "**The small letters are tall.** A typeface with a big x-height fills more of the line, so it needs more space between lines.",
        "**The text is small,** as in captions or footnotes, or read on a moving bus.",
        "**The writing system has marks above and below the letters.** Arabic, Devanagari, Thai and Vietnamese all need more room. Lessons 10 and 11 cover these."
      ]},
      "Take leading away when lines are short and big, as in a headline, or when a heading is in capitals. Capitals have no parts that hang below the line, so the gap already looks bigger."
    ]},
    {h:"Feel the difference", body:[
      {h:"Your turn 1"},
      {lab:"design", tool:"type", task:"d1u6-l2-s1", textLabel:"Your brief", t:"Your turn 1: find good leading",
       prompt:"In the Type tester, try four line heights on the same paragraph, then find the one that feels best. Then make the lines much longer and find the best line height again. Write down your two numbers.",
       text:"**Find good leading.**\n\nIn the Type Studio, tap **Type tester**. Choose **Open Sans**, **Size** 18.\n\n1. Set **Line height** to 1.0, then 1.2, then 1.5, then 2.0. Read a few lines each time.\n2. Choose the value that feels easiest and write it down.\n3. Move **Line length** to the maximum (on a phone, turn it sideways first; held upright, the line can’t get any longer). Does your line height still feel right? Find the best value again.\n4. Type a two-word heading into **Your own text**, set **Size** to 48, and find a good line height for it if it breaks onto two lines. Below 1.2 the tester shows “Tight line height: lines may collide”. That warning is written for body text; for a big heading, judge by eye.",
       rubric:["I tried at least four line heights on the same paragraph","I wrote down the one that felt easiest","I checked again with longer lines and noticed whether I needed more","I found that a big heading needs less line height than body text"]},
      "What you might choose is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**What you might find in Your turn 1.**",
      {list:[
        "At 1.0, the lines feel crowded; parts of letters may almost touch. At 2.0, the paragraph turns into a list of separate lines.",
        "You may choose something between **1.4 and 1.6** for Open Sans at 18 px. Its small letters are tall, so it likes a little more space.",
        "With longer lines, you may move up by about 0.1. With very long lines, no line height feels fully comfortable. That is the problem lesson 4 solves.",
        "The 48 px heading looks best at about **1.05 to 1.15**. At 1.5, its two lines look like two separate headings."
      ]}
    ]},
    {h:"Space between paragraphs", body:[
      "Readers need to see where a new paragraph starts. There are two good ways:",
      {list:[
        "**A [[first-line-indent|first-line indent]]:** the first line of each paragraph starts a little to the right, often by about one em (the size of the font). Books and many newspapers use it. Don’t indent the first paragraph after a heading; it has nothing above it to separate from.",
        "**[[paragraph-spacing|Space between paragraphs]]:** a gap after each paragraph. Websites, apps and letters usually use it. Half a line to a full line usually looks right."
      ]},
      {fig:'<svg viewBox="0 0 340 186"><rect class="d-softf" x="22" y="12" width="56" height="5"/><rect class="d-softf" x="10" y="22" width="68" height="5"/><rect class="d-softf" x="10" y="32" width="50" height="5"/><rect class="d-softf" x="22" y="42" width="56" height="5"/><rect class="d-softf" x="10" y="52" width="68" height="5"/><rect class="d-softf" x="10" y="62" width="40" height="5"/><rect class="d-softf" x="94" y="12" width="68" height="5"/><rect class="d-softf" x="94" y="22" width="68" height="5"/><rect class="d-softf" x="94" y="32" width="50" height="5"/><rect class="d-softf" x="94" y="50" width="68" height="5"/><rect class="d-softf" x="94" y="60" width="68" height="5"/><rect class="d-softf" x="94" y="70" width="40" height="5"/><rect class="d-softf" x="190" y="12" width="56" height="5"/><rect class="d-softf" x="178" y="22" width="68" height="5"/><rect class="d-softf" x="178" y="32" width="50" height="5"/><rect class="d-softf" x="190" y="50" width="56" height="5"/><rect class="d-softf" x="178" y="60" width="68" height="5"/><rect class="d-softf" x="178" y="70" width="40" height="5"/><rect class="d-softf" x="262" y="12" width="68" height="5"/><rect class="d-softf" x="262" y="22" width="68" height="5"/><rect class="d-softf" x="262" y="32" width="68" height="5"/><rect class="d-softf" x="262" y="42" width="68" height="5"/><rect class="d-softf" x="262" y="52" width="68" height="5"/><rect class="d-softf" x="262" y="62" width="40" height="5"/><text x="44" y="104" text-anchor="middle" font-weight="bold">Indent</text><text class="s" x="44" y="122" text-anchor="middle">✓ clear</text><text x="128" y="104" text-anchor="middle" font-weight="bold">Space</text><text class="s" x="128" y="122" text-anchor="middle">✓ clear</text><text x="212" y="104" text-anchor="middle" font-weight="bold">Both</text><text class="s" x="212" y="122" text-anchor="middle">✗ says it twice</text><text x="296" y="104" text-anchor="middle" font-weight="bold">Neither</text><text class="s" x="296" y="122" text-anchor="middle">✗ hidden break</text><text class="s" x="170" y="160" text-anchor="middle">Each sketch shows two paragraphs.</text><text class="s" x="170" y="176" text-anchor="middle">Choose one signal and use it everywhere.</text></svg>', alt:"Four small sketches of two paragraphs. Indent: the first line of each paragraph starts further right. Space: a gap between the paragraphs. Both: an indent and a gap together, marked as a mistake because it signals twice. Neither: no indent and no gap, marked as a mistake because the break can’t be seen except by a short last line.", cap:"Indent or space: choose one."},
      "Using both says the same thing twice, and the page looks full of holes. Using neither hides the break completely when the last line of a paragraph happens to be long."
    ]},
    {h:"Spot the spacing problems", body:[
      {h:"Your turn 2"},
      "Critique this notice from a community choir. Look only at spacing: between lines, between paragraphs and around the heading.",
      {fig:'<svg viewBox="0 0 340 232"><rect class="d-panel" x="10" y="8" width="320" height="216" rx="4" stroke-width="2"/><rect class="d-inkf" x="28" y="24" width="190" height="16"/><rect class="d-inkf" x="28" y="70" width="130" height="16"/><text class="s" x="232" y="36">heading, line 1</text><text class="s" x="170" y="82">heading, line 2</text><rect class="d-softf" x="40" y="114" width="250" height="6"/><rect class="d-softf" x="28" y="121" width="262" height="6"/><rect class="d-softf" x="28" y="128" width="262" height="6"/><rect class="d-softf" x="28" y="135" width="200" height="6"/><rect class="d-softf" x="40" y="156" width="250" height="6"/><rect class="d-softf" x="28" y="163" width="262" height="6"/><rect class="d-softf" x="28" y="170" width="262" height="6"/><rect class="d-softf" x="28" y="177" width="150" height="6"/><rect class="d-softf" x="40" y="198" width="250" height="6"/><rect class="d-softf" x="28" y="205" width="120" height="6"/></svg>', alt:"A notice. A heading in two dark bars with a very large gap between its two lines. Below it, three paragraphs of gray bars. The lines inside each paragraph almost touch. Each paragraph starts with an indented first line and also has a gap above it.", cap:"A choir notice, with text shown as bars."},
      {ol:[
        "Write down every spacing problem you can see. There are at least three.",
        "For each one, write the fix with a number where you can, such as “line height 1.1”.",
        "Optional: copy the notice in any writing app you have (such as Google Docs, Word, Pages or LibreOffice) with your fixes. Line spacing is usually in the paragraph settings. If your version looks different, look for “line spacing” or “spacing”."
      ]},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Answers to Your turn 2.**",
      {table:[["Problem","Fix"],["The heading’s two lines are far apart, so they read as two headings","Heading line height about 1.1"],["The body lines almost touch","Body line height about 1.4"],["Each paragraph has an indent and a gap","Keep one signal; here, the gap"],["The first paragraph is indented right under the heading","No indent after a heading"]]},
      "Lesson 7 adds one more spacing rule: keep a heading closer to the text it introduces than to the text above it."
    ]},
    {h:"Set the leading on an article page", body:[
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u6-l2-s2", start:"article-page", textLabel:"Your brief", t:"Your turn 3: set the leading on an article",
       prompt:"The lab opens an article page. Test extreme line heights on the body text and the headline, then set good ones for every text block. Make sure each block’s line height suits its size and job. Then save.",
       text:"**Set the leading on an article page.**\n\nThe lab opens an A4 practice article about street trees.\n\n1. Tap one of the two body text columns. Set **Line height** to 1.0, then 2.0, and look at the whole page with **Fit**.\n2. Set both columns to the line height you think is best. Both columns must match.\n3. Tap the headline and set **Line height** to 1.6. See how its lines separate. Then set it to a good value.\n4. Check the standfirst (the short summary under the headline) and the caption under the picture.\n5. Save.",
       rubric:["Both body columns use the same line height, between about 1.3 and 1.5","The headline’s lines hold together, at about 1.0 to 1.2","The standfirst and the caption have comfortable line heights for their sizes","No lines touch or overlap anywhere on the page","I saved my page"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Headline (26 pt): line height 1.1, so its two lines read as one heading.\nStandfirst (13 pt): 1.35.\nBody columns (10.5 pt): 1.45 in both, about 10.5/15.\nCaption (9 pt): 1.3.\nKicker (9 pt capitals, one line): unchanged, because a single line has no line spacing to see.", label:"Model answer to Your turn 3"},
      "The model gives the largest text the smallest multiple and the body text the largest. The body at 1.45 matches the long-standing range. The caption is short, so it can be a little tighter than the body. Your numbers can differ by 0.1 and still be good; check them by eye at 100% zoom."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Leaving every app at its default","Check line spacing on purpose: body about 1.3–1.5"],["The same line height for headings and body","Tighter headings, about 1.0–1.2"],["Tight leading to fit more text","Cut words or use a bigger page instead"],["Indent and space between paragraphs","Choose one and use it everywhere"],["Indenting the first paragraph after a heading","Start it flush with the margin"]]}
    ]},
    {h:"Key words", body:[
      {terms:["leading","first-line-indent","paragraph-spacing"]},
      "Read more: [Line spacing](https://practicaltypography.com/line-spacing.html) in Butterick’s Practical Typography."
    ]}
   ],
   try:[
    {id:"d1u6-l2-x1", after:0, type:"mcq", q:"A designer’s note says “body 11/15”. What does it mean?", options:[
      {t:"11-point type with 15 points from one baseline to the next", ok:true, why:"The type size comes first and the leading second. Both are in points."},
      {t:"11 lines of text in every 15-centimeter column of the printed page", why:"Both numbers are sizes in points. Neither of them counts lines."},
      {t:"Type between 11 and 15 points", why:"The numbers aren’t a range. The type is 11 points, and the leading is 15 points."},
      {t:"11-point type with a 15-point gap between lines", why:"Leading goes from baseline to baseline, so the 15 points include the letters as well as the gap."}
    ]},
    {id:"d1u6-l2-x2", after:0, type:"mcq", fig:'<svg viewBox="0 0 340 130"><path class="d-soft" d="M20 46 H300 M20 96 H300" stroke-width="1.5" stroke-dasharray="5 4"/><text x="24" y="46">Space between lines</text><text x="24" y="96">is called leading.</text><path class="d-ink" d="M232 46 V96" stroke-width="2"/><path class="d-ink" d="M226 46 H238 M226 96 H238" stroke-width="2"/><text x="246" y="76" font-weight="bold">A</text><path class="d-ink" d="M292 52 V82" stroke-width="2"/><path class="d-ink" d="M286 52 H298 M286 82 H298" stroke-width="2"/><text x="306" y="72" font-weight="bold">B</text><text class="s" x="24" y="120">dashed lines: baselines</text></svg>', alt:"Two lines of text with dashed baselines. Bracket A spans from the first baseline to the second baseline. Bracket B spans only the empty gap between the bottom of the first line and the top of the second.", q:"Which bracket shows the leading?", options:[
      {t:"A", ok:true, why:"Bracket A goes from one baseline to the next, and that distance is the leading."},
      {t:"B", why:"Bracket B shows only the empty gap. Leading includes the letters too."}
    ]},
    {id:"d1u6-l2-x3", after:1, type:"number", q:"Body text is 16 px with a line height of 1.5. What is the distance from one baseline to the next, in pixels?", answer:24, tol:0, unit:"px", why:"Multiply the text size by the line height: 16 × 1.5 = 24 px.", wrongs:[{v:17.5, tol:0, why:"You added 1.5 px. A line height of 1.5 means that you multiply the size: 16 × 1.5."},{v:8, tol:0, why:"8 px is only the extra space (24 − 16). Leading goes from baseline to baseline, so it’s 24 px."}]},
    {id:"d1u6-l2-x4", after:1, type:"mcq", q:"What did the 2016 study by Rello and colleagues find about line spacing on screen?", options:[
      {t:"It mattered less than font size, but the most extreme settings went with poorer understanding", ok:true, why:"Font size had a clear effect in this study. Line spacing mattered mainly at the extremes."},
      {t:"Double spacing made people read twice as fast", why:"None of the settings made people read twice as fast."},
      {t:"Line spacing was the most important setting of all, much more important than the size of the font itself", why:"The study found a clearer effect for font size than for line spacing."},
      {t:"Any line spacing works equally well", why:"With the most extreme settings, people understood the text less well."}
    ]},
    {id:"d1u6-l2-x5", after:2, type:"sort", q:"Does each one usually need **more** or **less** leading than ordinary body text?", buckets:["More leading","Less leading"], items:[
      {t:"Body text in very long lines", b:0, why:"After a very long line, your eye has a long way back, and more space helps it find the next line."},
      {t:"A two-line headline at 48 px", b:1, why:"If a big headline has the leading of body text, the gap between its lines looks too large."},
      {t:"A paragraph in Hindi, written in Devanagari", b:0, why:"Hindi has marks above and below the letters, and they need room."},
      {t:"A short heading in capitals", b:1, why:"Capitals don’t have parts that hang below the line, so the gaps already look bigger."},
      {t:"A typeface with very tall small letters", b:0, why:"Tall small letters fill more of each line, so the lines look crowded without extra space."}
    ]},
    {id:"d1u6-l2-x6", after:5, type:"mcq", fig:'<svg viewBox="0 0 340 120"><rect class="d-softf" x="22" y="12" width="56" height="5"/><rect class="d-softf" x="10" y="22" width="68" height="5"/><rect class="d-softf" x="10" y="32" width="40" height="5"/><rect class="d-softf" x="22" y="42" width="56" height="5"/><rect class="d-softf" x="10" y="52" width="68" height="5"/><rect class="d-softf" x="10" y="62" width="30" height="5"/><rect class="d-softf" x="148" y="12" width="56" height="5"/><rect class="d-softf" x="136" y="22" width="68" height="5"/><rect class="d-softf" x="136" y="32" width="40" height="5"/><rect class="d-softf" x="148" y="50" width="56" height="5"/><rect class="d-softf" x="136" y="60" width="68" height="5"/><rect class="d-softf" x="136" y="70" width="30" height="5"/><rect class="d-softf" x="262" y="12" width="68" height="5"/><rect class="d-softf" x="262" y="22" width="68" height="5"/><rect class="d-softf" x="262" y="32" width="40" height="5"/><rect class="d-softf" x="262" y="50" width="68" height="5"/><rect class="d-softf" x="262" y="60" width="68" height="5"/><rect class="d-softf" x="262" y="70" width="30" height="5"/><text x="44" y="108" text-anchor="middle" font-weight="bold">B</text><text x="170" y="108" text-anchor="middle" font-weight="bold">A</text><text x="296" y="108" text-anchor="middle" font-weight="bold">C</text></svg>', alt:"Three sketches of two paragraphs. B: indented first lines, no gap. A: indented first lines and a gap between the paragraphs. C: no indent, a gap between the paragraphs.", q:"Which one uses a paragraph signal twice?", options:[
      {t:"A", ok:true, why:"A has an indent and a gap between the paragraphs. One of them is enough."},
      {t:"B", why:"B uses only an indent to show a new paragraph, and that’s enough."},
      {t:"C", why:"C uses only a gap to show a new paragraph, and that’s enough."}
    ]},
    {id:"d1u6-l2-x7", after:5, type:"mcq", q:"A report indents every paragraph, including the first one right after each heading. What should change?", options:[
      {t:"Start the first paragraph after a heading at the margin", ok:true, why:"The heading already shows that a new part starts, so the first paragraph doesn’t need an indent."},
      {t:"Remove all indents and also all space between paragraphs", why:"Without indents or space, readers can hardly see where a new paragraph starts."},
      {t:"Make the indent much deeper, about half the column", why:"A very deep indent leaves a hole in the text. Designers often use about one em."},
      {t:"Add an empty line after every paragraph as well as the indents", why:"Every new paragraph would have two signals, and one is enough."}
    ]},
    {id:"d1u6-l2-x8", after:8, type:"mcq", q:"On an article page, the headline is set at 26 pt with a line height of 1.6. What will readers most likely notice?", options:[
      {t:"The headline’s lines look like separate items", ok:true, why:"Big type with the leading of body text falls apart, because the gap between the lines is so large."},
      {t:"Nothing: 1.6 suits every size of text, from captions to headlines", why:"1.6 is too much for a headline. Large type needs a smaller multiple, about 1.0–1.2."},
      {t:"The headline looks smaller", why:"Leading changes the space between the lines, but the letters stay the same size."},
      {t:"The lines overlap", why:"Lines overlap when the leading is too small, below about 1.0. Here it’s 1.6."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Fix one document", how:["Open a document you made: a letter, a notice, a résumé or a worksheet.","Set the body line spacing to about 1.3–1.5 and headings to about 1.1. Choose an indent or a gap between paragraphs, and use only that."]},
     {t:"Compare two books", how:["Find two books or magazines at home. Which one feels easier to read?","Look at the space between the lines. Does leading explain part of the difference?"]},
     {t:"Reflect", how:["What line height felt best to you in Your turn 1?","Which spacing problem do you see most often in notices around you?"]}
   ], proof:"Your chosen line heights from the Type tester, your list of fixes for the choir notice and a saved article page with good leading."},
   read:[{book:"gdppf", where:"Chapter 3, Section 3.4 “Organizational Principles”", note:"Optional. Read the part on the baseline grid: the type size and leading come first, then the grid follows the leading."}],
   sources:[
     {t:"Butterick’s Practical Typography: Line spacing", url:"https://practicaltypography.com/line-spacing.html"},
     {t:"Rello, Pielot and Marcos (2016), Make It Big! The Effect of Font Size and Line Spacing on Online Readability", url:"https://researchr.org/publication/RelloPM16"},
     {t:"W3C: Understanding Success Criterion 1.4.8 Visual Presentation", url:"https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation"}
   ]
  },
  /* ===================== LESSON 3 · Line length (measure) ===================== */
  {id:"d1u6-l3", title:"Line length (measure)", minutes:75,
   hook:{q:"In a 1998 study, people read the same text on screen with lines of 25, 55 and 100 characters. Which length did they rate as easiest to read?", options:["55 characters","25 characters","100 characters"], answer:0,
     reveal:"**55 characters.** Mary Dyson and Gary Kipping found that readers rated the middle length easiest. But the surprise was speed: the 100-character lines were read **faster** than the 25-character lines, and understanding was the same. What people prefer and what is fastest can differ. This lesson looks at line length: the guidelines, the evidence, and how to choose."},
   goals:[
     "Count characters per line and explain the 45–75 guideline",
     "Describe what the research on line length found, and what it didn’t",
     "Set a comfortable line length on paper, on phones and on wide screens",
     "Balance size, line length and leading together"
   ],
   learn:[
    {h:"What the measure is", body:[
      {lead:"A line that is too long or too short makes reading work harder, even when the size and leading are good."},
      "Typographers call the length of a line the **[[measure|measure]]**. They count it in **[[characters-per-line|characters per line]]**, including spaces and punctuation, because the number of characters matters more than centimeters or pixels.",
      {fig:'<svg viewBox="0 0 340 196"><rect class="d-softf" x="10" y="14" width="50" height="5"/><rect class="d-softf" x="10" y="24" width="44" height="5"/><rect class="d-softf" x="10" y="34" width="50" height="5"/><rect class="d-softf" x="10" y="44" width="38" height="5"/><rect class="d-softf" x="10" y="54" width="50" height="5"/><rect class="d-softf" x="10" y="64" width="46" height="5"/><rect class="d-softf" x="10" y="74" width="50" height="5"/><rect class="d-softf" x="10" y="84" width="30" height="5"/><rect class="d-softf" x="80" y="14" width="110" height="5"/><rect class="d-softf" x="80" y="24" width="104" height="5"/><rect class="d-softf" x="80" y="34" width="110" height="5"/><rect class="d-softf" x="80" y="44" width="98" height="5"/><rect class="d-softf" x="80" y="54" width="70" height="5"/><rect class="d-softf" x="208" y="14" width="124" height="5"/><rect class="d-softf" x="208" y="24" width="124" height="5"/><rect class="d-softf" x="208" y="34" width="118" height="5"/><path class="d-rose" d="M326 22 Q270 26 212 30" stroke-width="1.5" fill="none" stroke-dasharray="3 3"/><text x="35" y="118" text-anchor="middle" font-weight="bold">25</text><text class="s" x="35" y="136" text-anchor="middle">too many</text><text class="s" x="35" y="151" text-anchor="middle">jumps</text><text x="135" y="118" text-anchor="middle" font-weight="bold">about 60</text><text class="s" x="135" y="136" text-anchor="middle">comfortable</text><text x="270" y="118" text-anchor="middle" font-weight="bold">about 110</text><text class="s" x="270" y="136" text-anchor="middle">hard to find the</text><text class="s" x="270" y="151" text-anchor="middle">start of the next line</text><text class="s" x="170" y="184" text-anchor="middle">Characters per line, at the same type size</text></svg>', alt:"Three blocks of text lines drawn as bars, at the same type size. On the left, a narrow column of about 25 characters, with many short lines: too many jumps. In the middle, a column of about 60 characters: comfortable. On the right, very long lines of about 110 characters, with a dashed curve showing the long trip back from the end of one line to the start of the next.", cap:"Three measures at the same size."},
      "Without counting, you can use Butterick’s **alphabet test**: a comfortable line holds between two and three alphabets (abc…xyz), which is 52 to 78 characters."
    ]},
    {h:"The 45–75 guideline", body:[
      "The best-known guideline comes from the Canadian typographer Robert Bringhurst. In *The Elements of Typographic Style* (first published in 1992), he wrote that 45 to 75 characters is widely seen as a satisfactory line for a single column of serif text at a reading size, with 66 as an ideal. For text in several columns, he suggested 40 to 50.",
      {table:[["Source","Recommended line length"],["Bringhurst, one column","45–75 characters, 66 ideal"],["Bringhurst, several columns","40–50 characters"],["Butterick","45–90 characters on average"],["WCAG 1.4.8 (level AAA)","Readers can get 80 characters or fewer (40 for Chinese, Japanese and Korean)"]]},
      "The reasons are practical. At the end of each line, the eye jumps back to the start of the next one. With long lines, that jump is long, and readers sometimes land on the wrong line. With very short lines, the eye jumps all the time, phrases are cut into pieces, and the ragged edge gets very uneven.",
      "The Design Lab’s **characters-per-line meter** in the Type tester uses this guideline: green from about 45 to 75, amber outside it."
    ]},
    {h:"What the research shows", body:[
      "The guideline is old and useful, but research on screens tells a more complicated story. Mary Dyson, a typography researcher, reviewed the studies in 2004:",
      {list:[
        "**Speed:** several studies found that people read faster with **more** characters per line. In Dyson and Kipping (1998), 100-character lines were read faster than 25-character lines. Bernard and colleagues (2002) found no speed difference between 45, 76 and 132 characters.",
        "**Understanding:** Dyson and Haselgrove (2001) found better understanding at 55 characters than at 100.",
        "**Preference:** readers usually **like** medium lines best, even when long lines were faster."
      ]},
      "So the evidence doesn’t say that 66 characters is a magic number. It says that medium lines feel easiest, that very long lines can hurt understanding, and that speed alone is not the whole story.",
      {key:"Use about 45–75 characters for body text as a comfort guideline, not a law. Avoid very long and very short lines."}
    ]},
    {h:"Watch the meter", body:[
      {h:"Your turn 1"},
      {lab:"design", tool:"type", task:"d1u6-l3-s1", textLabel:"Your brief", t:"Your turn 1: line length and the meter",
       prompt:"In the Type tester, make the line too short, comfortable and too long, and note the characters-per-line number each time. Then change only the size and see what happens to the number.",
       text:"**Line length and the meter.**\n\n**On a phone, turn it sideways for this task.** Held upright, the tester is too narrow for lines of about 60 characters at this size.\n\nIn the Type Studio, tap **Type tester**. Choose **Open Sans**, **Size** 18 and **Line height** 1.5.\n\n1. Move **Line length** until the meter shows about 30 characters. Read a few lines.\n2. Move it until the meter is green, at about 60. Read again.\n3. Make the line as long as your screen allows. Read again, and notice the jump back to the next line.\n4. Set the meter to about 60 again. Now change only **Size**, from 18 to 24. What happens to the number of characters per line?\n\nWrite down the four numbers and one sentence about how each length felt.",
       rubric:["I set a short, a comfortable and a long line and noted the characters per line","I read a few lines at each length","I noticed what a bigger size does to the number of characters per line","I can explain why line length is counted in characters, not pixels"]},
      "On a phone, turn it sideways before you start. If the line length shows “(… fits here)”, the screen is too narrow for that setting. What you might notice is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**What you might notice in Your turn 1.**",
      {list:[
        "At about 30 characters, the text feels choppy, and the right edge is very uneven.",
        "At about 60, reading feels smooth. The meter turns green.",
        "At very long lines, finding the next line takes effort, and you may skip or repeat a line.",
        "When the size goes up from 18 to 24, the **same width** holds fewer characters, about a quarter fewer. A bigger size needs a wider line to keep the same measure."
      ]},
      "This is why measure is counted in characters. A 600-pixel line can hold 80 characters of small text or 45 of big text."
    ]},
    {h:"Phones, wide screens and print", body:[
      "Different media push the measure in different directions.",
      {list:[
        "**Phones:** a phone held upright is narrow. With body text at 16–18 px, a line usually holds about 35 to 45 characters. That is below the guideline, but it is fine: don’t make the text smaller to fit more. Keep one column and generous leading.",
        "**Wide screens:** on a computer, text that runs across the whole window can reach 150 characters or more. Limit the width of the text column and use the extra space for margins, pictures or a side column. In CSS this is done with a maximum width (Making with Code covers CSS).",
        "**Print:** pages are fixed, so designers split wide pages into columns. A magazine page often has two or three columns of 40 to 55 characters."
      ]},
      {fig:'<svg viewBox="0 0 340 168"><rect class="d-panel" x="10" y="8" width="150" height="110" rx="4" stroke-width="2"/><rect class="d-inkf" x="20" y="18" width="80" height="8"/><rect class="d-softf" x="20" y="34" width="130" height="4"/><rect class="d-softf" x="20" y="42" width="130" height="4"/><rect class="d-softf" x="20" y="50" width="130" height="4"/><rect class="d-softf" x="20" y="58" width="130" height="4"/><rect class="d-softf" x="20" y="66" width="100" height="4"/><rect class="d-panel" x="180" y="8" width="150" height="110" rx="4" stroke-width="2"/><rect class="d-inkf" x="210" y="18" width="70" height="8"/><rect class="d-softf" x="210" y="34" width="84" height="4"/><rect class="d-softf" x="210" y="42" width="84" height="4"/><rect class="d-softf" x="210" y="50" width="84" height="4"/><rect class="d-softf" x="210" y="58" width="84" height="4"/><rect class="d-softf" x="210" y="66" width="84" height="4"/><rect class="d-softf" x="210" y="74" width="84" height="4"/><rect class="d-softf" x="210" y="82" width="60" height="4"/><rect class="d-gold" x="304" y="34" width="18" height="40" stroke-width="1.5"/><text x="85" y="140" text-anchor="middle" font-weight="bold">Full width</text><text class="s" x="85" y="158" text-anchor="middle">about 140 characters</text><text x="255" y="140" text-anchor="middle" font-weight="bold">Limited column</text><text class="s" x="255" y="158" text-anchor="middle">about 65, with a side note</text></svg>', alt:"Two sketches of a web page on a computer screen. On the left, the text lines run across the whole window, about 140 characters long. On the right, the text is in a narrower column of about 65 characters, with wide margins and a small side box.", cap:"On wide screens, limit the column instead of filling the window."}
    ]},
    {h:"Size, measure and leading together", body:[
      "Size, line length and leading work as a team. Change one, and check the other two.",
      {list:[
        "**Bigger size, same width:** fewer characters per line. You may need a wider column.",
        "**Longer lines:** add a little leading, so the eye finds the next line.",
        "**Shorter lines:** you can take a little leading away."
      ]},
      "To plan a column before you set it, use a rough rule: in many Latin typefaces, the average character, counting spaces, is about **half the font size** wide. It varies by typeface, so check the result.",
      {ex:"Body text: 16 px. Average character: about 8 px.\nWanted: about 65 characters per line.\nColumn width: 65 × 8 = 520 px. Try about 500–540 px, then check by counting or with the meter.", label:"Example"}
    ]},
    {h:"Count a real page", body:[
      {h:"Your turn 2"},
      "Measure real text. You need two kinds of text: one printed (a book, magazine or newspaper) and one on a screen (a news site or app on your phone).",
      {ol:[
        "On each, choose a paragraph in the main text. Count the characters on three full lines, including spaces and punctuation.",
        "Divide the total by 3 to get the average characters per line.",
        "Write down the two averages. Is each one inside 45–75? If not, is it shorter or longer?",
        "Which one felt easier to read? Does the measure explain part of it?"
      ]},
      "Typical results are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Typical results for Your turn 2.**",
      {table:[["Kind of text","Common average"],["A novel","About 55–70 characters"],["A newspaper column","About 30–45 characters"],["A news app on a phone, held upright","About 35–45 characters"],["A website on a wide computer screen with no width limit","Sometimes 100 characters or more"]]},
      "Newspaper columns are short because the pages are huge and the columns very tall. Short lines help the eye move down a tall column. If your phone count was below 45, that is normal for a narrow screen. If a website gave you more than 90, that site probably didn’t limit its text width."
    ]},
    {h:"One wide column or two narrow ones?", body:[
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u6-l3-s2", start:"article-page", textLabel:"Your brief", t:"Your turn 3: choose the measure",
       prompt:"The lab opens an article page with two columns of body text. Make a version with one column across the whole page, then decide which measure is better. Finish with a body measure of about 45–75 characters, and save.",
       text:"**Choose the measure.**\n\nThe lab opens an A4 practice article with body text in two columns.\n\n1. Tap the left column. Note its width and count the characters on one full line, including spaces. Zoom in with **＋** first so the small text is easy to see. An estimate to the nearest five is enough. A quick way: count the words on the line and multiply by 6 (an average English word plus its space).\n2. Move the right column’s text into the left column (copy and paste), delete the right block, and widen the left block to the full width of the page. Count the characters on one line now.\n3. Look at the page with **Fit**. Which version would you rather read?\n4. Finish with a measure of about 45–75 characters: either two columns again, or one narrower column with a wider margin beside it.\n5. If your lines got longer, add a little line height. Save.",
       rubric:["I counted the characters per line in two columns and in one wide column","My final body text has about 45–75 characters per line","If I made lines longer, I added a little line height","Both columns, or my single column, line up with the rest of the page","I saved my page"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Two columns, 242 pt wide, body 10.5 pt: about 45 characters per line. Comfortable, a little short.\nOne column across the page, 499 pt wide: about 95 characters per line. Too long; the eye loses its place.\nFinal: one column 340 pt wide (about 65 characters), starting at the left margin, line height raised from 1.45 to 1.5. The picture caption and a short fact box go in the space on the right.", label:"Model answer to Your turn 3"},
      "Both the original two columns and the model’s single narrower column work. The full-width column doesn’t: at body size, an A4 page is too wide for one line of text. Designers solve that with columns or with wide margins, not by making the type bigger until it fits."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Text across the whole width of a wide screen","Limit the column to about 45–75 characters"],["Making text smaller to fit more on a line","Keep the size; change the column width or use columns"],["Treating 66 as a rule that must be exact","Use 45–75 as a comfort range"],["Very narrow columns next to a picture","Give text at least about 30–35 characters, or move the picture"],["Changing the measure without checking leading","Longer lines need a little more leading"]]}
    ]},
    {h:"Key words", body:[
      {terms:["measure","characters-per-line"]},
      "Read more: [Line length](https://practicaltypography.com/line-length.html) in Butterick’s Practical Typography."
    ]}
   ],
   try:[
    {id:"d1u6-l3-x1", after:0, type:"mcq", q:"Why do typographers count line length in characters instead of centimeters?", options:[
      {t:"Because the same width holds many more characters of small type than of big type", ok:true, why:"Your eye has to deal with the number of characters on a line, and that number depends on the type size."},
      {t:"Because a centimeter is too large a unit to measure a line of type with any accuracy", why:"You can measure centimeters very accurately. Typographers have a different reason, and it’s about reading."},
      {t:"Because screens can’t measure centimeters", why:"Typographers count characters in print as well as on screens, so it isn’t about what screens can measure."},
      {t:"Because the number of characters on a line never changes", why:"The number of characters does change. It depends on the size, the typeface and the width."}
    ]},
    {id:"d1u6-l3-x2", after:1, type:"mcq", q:"What did Bringhurst recommend for body text in a single column?", options:[
      {t:"About 45 to 75 characters, with 66 as an ideal", ok:true, why:"Bringhurst’s guideline of 45 to 75 characters is quoted very often."},
      {t:"Exactly 66 characters, or the text becomes much slower to read", why:"Bringhurst gave a range, and research doesn’t show a sharp limit like this."},
      {t:"As many characters as fit on the page", why:"Bringhurst warned designers about very long lines."},
      {t:"25 to 35 characters", why:"25 to 35 characters is very short. Even for text in several columns, he suggested 40–50."}
    ]},
    {id:"d1u6-l3-x3", after:2, type:"mcq", q:"Which statement matches the research Mary Dyson reviewed in 2004?", options:[
      {t:"Long lines were often read faster, but readers preferred medium lines", ok:true, why:"The lines that people read fastest weren’t always the ones they liked best."},
      {t:"Lines of exactly 66 characters were always read the fastest", why:"No study found that 66 characters has a special effect on speed."},
      {t:"Very short lines of 25 characters were read fastest and liked most by readers", why:"In Dyson and Kipping’s study, people read 25-character lines more slowly than 100-character lines."},
      {t:"Line length has no effect on reading at all", why:"The studies found that line length affects speed, understanding and what readers prefer."}
    ]},
    {id:"d1u6-l3-x4", after:2, type:"mcq", fig:'<svg viewBox="0 0 340 120"><rect class="d-softf" x="10" y="14" width="40" height="5"/><rect class="d-softf" x="10" y="24" width="36" height="5"/><rect class="d-softf" x="10" y="34" width="40" height="5"/><rect class="d-softf" x="10" y="44" width="30" height="5"/><rect class="d-softf" x="10" y="54" width="40" height="5"/><rect class="d-softf" x="78" y="14" width="96" height="5"/><rect class="d-softf" x="78" y="24" width="92" height="5"/><rect class="d-softf" x="78" y="34" width="96" height="5"/><rect class="d-softf" x="78" y="44" width="70" height="5"/><rect class="d-softf" x="196" y="14" width="136" height="5"/><rect class="d-softf" x="196" y="24" width="136" height="5"/><rect class="d-softf" x="196" y="34" width="100" height="5"/><text x="30" y="96" text-anchor="middle" font-weight="bold">A</text><text class="s" x="30" y="112" text-anchor="middle">20</text><text x="126" y="96" text-anchor="middle" font-weight="bold">B</text><text class="s" x="126" y="112" text-anchor="middle">60</text><text x="264" y="96" text-anchor="middle" font-weight="bold">C</text><text class="s" x="264" y="112" text-anchor="middle">120</text></svg>', alt:"Three text columns at the same size: A with about 20 characters per line, B with about 60, C with about 120.", q:"Which column is inside the 45–75 guideline for body text?", options:[
      {t:"A", why:"About 20 characters is far too short. The eye has to jump to a new line all the time."},
      {t:"B", ok:true, why:"Column B has about 60 characters per line, which is comfortable to read."},
      {t:"C", why:"About 120 characters is too long, so the eye loses its place on the way back."}
    ]},
    {id:"d1u6-l3-x5", after:4, type:"mcq", q:"A column shows about 62 characters per line at 18 px. You change only the size to 24 px. What happens?", options:[
      {t:"The line holds fewer characters, so the measure gets shorter", ok:true, why:"Bigger letters need more room, so fewer of them fit into the same width."},
      {t:"Nothing: the column width hasn’t changed, so the measure stays at 62", why:"The measure is counted in characters. The column is as wide as before, but fewer characters fit on a line."},
      {t:"The line holds more characters", why:"Bigger letters take up more room, so you can’t fit more of them into the same width."},
      {t:"The line height changes to match the new size", why:"Line height is a separate setting, and you changed only the size."}
    ]},
    {id:"d1u6-l3-x6", after:5, type:"mcq", q:"An article on a phone held upright shows about 38 characters per line at 17 px. What should the designer do?", options:[
      {t:"Keep it: short lines are normal on narrow screens", ok:true, why:"A comfortable text size comes first on a phone. Don’t make the text smaller just to reach 45 characters."},
      {t:"Make the text 12 px so that more characters fit on each line of the screen", why:"Small text on a phone makes reading harder than short lines do."},
      {t:"Split the text into two columns", why:"A phone is narrow, so two columns would make the lines even shorter."},
      {t:"Turn the text sideways", why:"Readers shouldn’t have to turn their phone to read an article."}
    ]},
    {id:"d1u6-l3-x7", after:6, type:"number", q:"Using the rough rule from this lesson (average character ≈ half the font size), how wide should a column of 18 px text be for about 60 characters per line?", answer:540, tol:20, unit:"px", why:"Half of 18 is 9 px per character, and 60 × 9 = 540 px.", wrongs:[{v:1080, tol:20, why:"You used the full font size for each character. By the rough rule it’s about half, so 9 px."},{v:270, tol:20, why:"You halved twice. One character is about 9 px wide, and 60 characters × 9 px = 540 px."}]},
    {id:"d1u6-l3-x8", after:9, type:"sort", q:"Is each layout likely to give a comfortable measure for body text?", buckets:["Comfortable","Too long or too short"], items:[
      {t:"An A4 page with body text at 10.5 pt in one column across the full width", b:1, why:"One line would have about 95 characters or more."},
      {t:"An A4 page with two columns of 10.5 pt body text", b:0, why:"Each column has about 45 characters per line."},
      {t:"A website that limits its text column to about 520 px at 16 px", b:0, why:"Each line has about 65 characters."},
      {t:"A text column 120 px wide beside a picture, at 16 px", b:1, why:"Each line has only about 15 characters, which is far too short."},
      {t:"A novel page with about 60 characters per line", b:0, why:"About 60 characters per line is in the comfortable range."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Fix a wide document", how:["Open a document or web page you made with lines that run across the whole page or window.","Use wider margins or two columns so the body has about 45–75 characters per line. Add a little leading if the lines are still long."]},
     {t:"Reading test", how:["Read the same article on your phone and on a computer, with the browser window wide.","Which one was easier? Count the characters per line in each."]},
     {t:"Reflect", how:["Did the research on line length change what you believed?","Where do you see lines that are too long most often?"]}
   ], proof:"Your four numbers from the meter, two counted averages from real pages and a saved article page with a comfortable measure."},
   read:[{book:"gdppf", where:"Chapter 3, Section 3.4 “Organizational Principles”", note:"Optional. Read about single-column and multi-column grids: columns are how designers keep the measure comfortable on wide pages."}],
   sources:[
     {t:"Butterick’s Practical Typography: Line length", url:"https://practicaltypography.com/line-length.html"},
     {t:"Dyson and Kipping (1998), The effects of line length and method of movement on patterns of reading from screen (Visible Language)", url:"https://journals.uc.edu/index.php/vl/article/view/5671"},
     {t:"Dyson (2004), How physical text layout affects reading from screen (Behaviour & Information Technology)", url:"https://doi.org/10.1080/01449290410001715714"},
     {t:"W3C: Understanding Success Criterion 1.4.8 Visual Presentation", url:"https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation"}
   ]
  },
  /* ===================== LESSON 4 · Tracking and kerning ===================== */
  {id:"d1u6-l4", title:"Tracking and kerning", minutes:75,
   hook:{q:"A store sign says “modern” in lowercase letters, but the r and the n are set so close that they touch. What do some people read instead?", options:["modem","modern","model"], answer:0,
     reveal:"**“modem”.** When r and n touch, they look like an m. Designers joke about this problem and call it “keming”. The space between letters is part of every word’s shape. This lesson is about two ways to control it: tracking, for whole words and lines, and kerning, for single pairs of letters."},
   goals:[
     "Tell tracking and kerning apart",
     "Read tracking values in thousandths of an em",
     "Add tracking to capitals and small text, and keep body text at zero",
     "Spot and fix spacing problems between letter pairs by eye"
   ],
   learn:[
    {h:"Two kinds of letter spacing", body:[
      {lead:"Each letter in a font comes with its own space on both sides. Designers can change that space in two ways."},
      {list:[
        "**[[letter-tracking|Tracking]]** (also called letter spacing) adds or removes the same amount of space between **all** the letters in a word, a line or a paragraph.",
        "**[[kerning|Kerning]]** changes the space between **one pair** of letters, such as A and V, which would otherwise look too far apart."
      ]},
      {fig:'<svg viewBox="0 0 340 190"><text x="10" y="20" font-weight="bold">Without kerning</text><g transform="translate(10 70) scale(3)"><text x="0" y="0">A</text><text x="10" y="0">V</text><text x="20" y="0">A</text><text x="30" y="0">T</text><text x="40" y="0">A</text><text x="50" y="0">R</text></g><text x="10" y="110" font-weight="bold">With kerning</text><g transform="translate(10 160) scale(3)"><text x="0" y="0">A</text><text x="7.6" y="0">V</text><text x="15.2" y="0">A</text><text x="23.6" y="0">T</text><text x="31.6" y="0">A</text><text x="41" y="0">R</text></g><text class="s" x="200" y="128">diagonal and</text><text class="s" x="200" y="144">overhanging letters</text><text class="s" x="200" y="160">move closer</text></svg>', alt:"The word AVATAR in capitals, twice. In the top version, every letter has the same box, so there are big gaps between A and V, and around the T. In the bottom version, the A, V and T are moved closer together, and the word looks evenly spaced.", cap:"Kerning closes the gaps that diagonal and overhanging letters leave."},
      "Good fonts contain a list of **[[kerning-pair|kerning pairs]]**, made by the type designer. Most apps use it automatically. Some apps also offer “optical” kerning, where the app calculates the spacing from the letter shapes. You only kern by hand in big type: headlines, logos and signs."
    ]},
    {h:"How tracking is measured", body:[
      "Design apps usually measure tracking in **thousandths of an em**. An em is a distance equal to the font size, so it grows with the text.",
      {ex:"Tracking +100 = 100/1000 em = 0.1 em.\nAt 20 px, 0.1 em = 2 px of extra space after each letter.\nAt 60 px, the same +100 = 6 px.", label:"Example"},
      "Because the unit follows the size, a tracking value looks the same at any size. The Design Lab’s **Tracking** slider uses these units. In the article page you met in lessons 3 and 4, the small label “CITY LIFE” is tracked at +120. On the web, CSS writes the same thing as `letter-spacing: 0.12em`."
    ]},
    {h:"When to track", body:[
      {table:[["Text","Tracking"],["Body text in lowercase","Leave it at 0. The type designer already spaced it for reading."],["Capitals and small capitals","Add a little: Butterick suggests 5–12% (+50 to +120)."],["Very small text, such as a 7–8 pt label","A little positive tracking can help."],["Big headlines","Often a little negative (−10 to −30), because big type looks loose."],["Connected scripts such as Arabic and Devanagari","Don’t track. It breaks the joins between letters (lessons 10 and 11)."]]},
      "Capitals need extra space because they were designed to be used next to lowercase letters. When a whole word is in capitals, they crowd each other.",
      {fig:'<svg viewBox="0 0 340 136"><text x="10" y="22" font-weight="bold">Tracking 0</text><text transform="translate(10 60) scale(1.8)" font-weight="bold">OPEN DAILY</text><text x="10" y="90" font-weight="bold">Tracking +120</text><text transform="translate(10 126) scale(1.8)" font-weight="bold" letter-spacing="1.6">OPEN DAILY</text></svg>', alt:"The words OPEN DAILY in bold capitals, twice. The first version is tracked at 0 and looks crowded. The second is tracked at plus 120 and looks clear and even.", cap:"Capitals with no tracking, and with a little tracking."},
      {warn:"Don’t track lowercase body text to make it fill a line or a box. Wide tracking makes words fall apart and slows reading. Change the wording or the box instead."}
    ]},
    {h:"Try tracking", body:[
      {h:"Your turn 1"},
      {lab:"design", tool:"type", task:"d1u6-l4-s1", textLabel:"Your brief", t:"Your turn 1: track capitals and lowercase",
       prompt:"In the Type tester, set a short label in capitals and find good tracking for it. Then try the same tracking on a lowercase paragraph and compare. Write down your values.",
       text:"**Track capitals and lowercase.**\n\nIn the Type Studio, tap **Type tester**.\n\n1. Type **OPEN STUDIO · SATURDAY** in **Your own text**. Choose **Inter**, **Size** 24, weight 600 or more. On a phone held upright, the label breaks onto two lines; turn the phone sideways, or use **Size** 20, so it stays on one line.\n2. Move **Tracking** from −40 to +200. Find the value where the capitals look even and calm, not crowded and not scattered. Write it down. (Above +120, the tester warns that wide tracking is for short capitals. This label is short capitals, so judge by eye.)\n3. Delete your text so the English paragraph comes back. Set **Size** 18 and put **Tracking** at the same value. Read three lines. Then set it to 0 and read again.\n4. Set **Size** to 60 and type one word in lowercase, such as **harbor**. Try small negative values, such as −20.",
       rubric:["I found a tracking value that makes the capitals look even","I compared the same tracking on lowercase body text","I can say why body text stays at 0","I tried a small negative tracking on big type"]},
      "What you might find is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**What you might find in Your turn 1.**",
      {list:[
        "The capitals look best at about **+60 to +120**. Below that, letters like L and T touch their neighbors; above +200, the label breaks into separate letters.",
        "The paragraph with +100 tracking looks open and light at first, but reading slows down: words stop looking like units. At 0, it reads more easily.",
        "The big lowercase word looks a little tighter and stronger at about −10 to −20. Much more, and letters start to touch."
      ]},
      "Your values may differ by a few steps. What matters is the direction: capitals and small labels go up, big headlines go a little down, body text stays at 0."
    ]},
    {h:"Kerning by eye", body:[
      "In big type, even good fonts can leave pairs that look wrong. Kerning by hand means looking at the **space between letters as an area**, not as a distance. Round letters, straight letters and diagonal letters all have different amounts of empty space around them.",
      {list:[
        "**Problem pairs:** diagonals (AV, VA, AW, Ty), overhangs (To, Te, LT, P.), and numbers like the 1 in “2019”.",
        "**Flip it:** turn the word upside down, or look at it in a mirror. Without the meaning, uneven gaps are easy to see.",
        "**Blur it:** squint, or use the lab’s **Squint test**. Gaps that are too big look like holes; letters that are too close look like dark spots."
      ]},
      {fig:'<svg viewBox="0 0 340 150"><text x="10" y="20" font-weight="bold">Uneven</text><g transform="translate(10 72) scale(3)"><text x="0" y="0">L</text><text x="10.5" y="0">A</text><text x="17" y="0">V</text><text x="28" y="0">A</text></g><text x="180" y="20" font-weight="bold">Even</text><g transform="translate(180 72) scale(3)"><text x="0" y="0">L</text><text x="6.8" y="0">A</text><text x="14" y="0">V</text><text x="21.4" y="0">A</text></g><text class="s" x="10" y="112">gaps between L–A and V–A,</text><text class="s" x="10" y="128">but A and V crowd</text><text class="s" x="180" y="112">similar area of space</text><text class="s" x="180" y="128">between every pair</text></svg>', alt:"The word LAVA in capitals, twice. On the left, uneven: big gaps after L and before the last A, while A and V almost touch. On the right, even: every pair of letters has about the same amount of space between it.", cap:"Kerning aims at an even area of space, not equal distances."}
    ]},
    {h:"Kern a word by hand", body:[
      {h:"Your turn 2"},
      "Practice seeing space. You need paper, a thick pen or marker, scissors and a phone camera. If you have no scissors, write the letters on small separate pieces of paper.",
      {ol:[
        "In big capitals, about 3 cm tall, write the letters of **WAVY** and of **TOYLAND**, each letter on its own small piece of paper.",
        "Put the letters of WAVY in a row with the same distance between the edges of every piece. Photograph it.",
        "Now move the letters until the **space between them** looks even. Turn the row upside down to check. Photograph it.",
        "Do the same with TOYLAND. Which pairs moved most?"
      ]},
      "The pairs that usually move most are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**What usually moves in Your turn 2.**",
      {list:[
        "**WAVY:** W–A and A–V move much closer, because their diagonals leave triangles of empty space. V–Y moves closer too.",
        "**TOYLAND:** T–O moves closer, because the bar of the T leaves space under it. L–A moves closer too. N–D, with two straight sides facing each other, hardly moves; it may even need a little more space."
      ]},
      "Your first photo, with equal distances, looks uneven, even though every gap was measured. Your second photo looks even, even though the distances are now very different. That is the whole idea of kerning: the eye judges areas, not measurements."
    ]},
    {h:"Word spacing", body:[
      "The space between words matters too. **[[word-spacing|Word spacing]]** is usually right as the font gives it, but two things change it:",
      {list:[
        "**Justified text** (lesson 6) stretches or squeezes word spaces to fill each line. Big stretches leave holes.",
        "**Tracking** adds space between letters but not much between words, so heavily tracked text can make words hard to separate. If you track capitals widely, check that the gaps between words still look bigger than the gaps between letters."
      ]},
      "WCAG’s text spacing rule (lesson 12) asks that a page still works when readers increase letter and word spacing themselves. Some readers do this because it makes text easier for them to read."
    ]},
    {h:"Fix the spacing on a social post", body:[
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u6-l4-s2", start:"social-square", textLabel:"Your brief", t:"Your turn 3: spacing on a social post",
       prompt:"The lab opens a square post for a repair café. Add a small label in capitals above the title, give it good tracking, tighten the big title slightly, and check that the rest of the text keeps normal spacing. Then save.",
       text:"**Spacing on a social post.**\n\nThe lab opens a 1080 × 1080 practice post for a repair café.\n\n1. Add a text block above the title with the words **COMMUNITY WORKSHOP**. Set its typeface to **Inter**, like the rest of the post. Make it small, about 28 px, bold, with **CAPITALS** on. Give it **Tracking** between +80 and +150.\n2. Tap the big title, “Repair Café”. Try **Tracking** −20, −40 and −60. Choose the value where the letters look tight but never touch.\n3. Check the line “Bring something broken…” and the date line. Their tracking should stay at 0.\n4. Use the **Squint test**: do any letter pairs in the title look like dark spots or holes?\n5. Save.",
       rubric:["The new label is in capitals with tracking between about +80 and +150","The big title is tracked slightly tighter, and no letters touch","The sentence and the date line keep tracking at 0","Word gaps in the label are still clearly bigger than letter gaps","I saved my post"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Label: “COMMUNITY WORKSHOP”, 28 px, weight 700, capitals, tracking +120, same color as the title, placed one line above it.\nTitle: “Repair Café”, 110 px, tracking −30. At −60, the letters still didn’t touch, but the word started to look cramped.\nSentence and date line: tracking 0.", label:"Model answer to Your turn 3"},
      "The label and the title now contrast in two ways: size and spacing. The small tracked capitals feel calm and precise, and the tight title feels strong. If your title looked best at 0, that’s fine too; some typefaces are already tight at big sizes. Always judge by eye."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Tracking body text to fill a line","Keep body text at 0; edit the words or the box"],["Capitals with no tracking","Add about +50 to +120"],["Huge tracking on labels, so words fall apart","Keep word gaps clearly bigger than letter gaps"],["Tracking Arabic or Devanagari","Don’t: it breaks the connected letters"],["Kerning by measuring distances","Kern by eye: aim for even areas of space"]]}
    ]},
    {h:"Key words", body:[
      {terms:["letter-tracking","kerning","kerning-pair","word-spacing"]},
      "Read more: [Letterspacing](https://practicaltypography.com/letterspacing.html) and [Kerning](https://practicaltypography.com/kerning.html) in Butterick’s Practical Typography."
    ]}
   ],
   try:[
    {id:"d1u6-l4-x1", after:0, type:"match", q:"Match each change to its name.", pairs:[
      ["Adding the same space between all the letters in a heading","Tracking","Tracking changes the space between all the letters in a piece of text."],
      ["Moving the V a little closer to the A in “AVENUE”","Kerning","Kerning changes the space between one pair of letters, like the A and the V here."],
      ["The font’s built-in list of pairs that need special spacing","Kerning pairs","The type designer makes this list, and it comes with the font."],
      ["The gap between two words","Word spacing","You can change the space between words without changing the space between letters."]
    ]},
    {id:"d1u6-l4-x2", after:1, type:"number", q:"A heading is 40 px with tracking +50. How many pixels of extra space does each letter get?", answer:2, tol:0, unit:"px", why:"+50 means 50/1000 em, which is 0.05 em. So each letter gets 0.05 × 40 = 2 px.", wrongs:[{v:50, tol:0, why:"Tracking isn’t measured in pixels. It’s measured in thousandths of an em."},{v:20, tol:0, why:"You used 0.5 em, but +50 is only 0.05 em. So it’s 0.05 × 40 = 2."}]},
    {id:"d1u6-l4-x3", after:2, type:"mcq", fig:'<svg viewBox="0 0 340 120"><text x="10" y="20" font-weight="bold">A</text><text transform="translate(40 30) scale(1.4)" font-weight="bold">EXIT ONLY</text><text x="10" y="80" font-weight="bold">B</text><text transform="translate(40 90) scale(1.4)" font-weight="bold" letter-spacing="1.2">EXIT ONLY</text></svg>', alt:"The words EXIT ONLY in bold capitals, twice. A is tracked at 0 and looks crowded. B has a little extra tracking and looks even.", q:"Which version follows the usual advice for text in capitals?", options:[
      {t:"A", why:"Without tracking, the capitals look crowded."},
      {t:"B", ok:true, why:"A little tracking, about 5–12%, makes words in capitals easier to read."}
    ]},
    {id:"d1u6-l4-x4", after:2, type:"sort", q:"Where should tracking usually go?", buckets:["Add a little","Leave at 0","Take a little away"], items:[
      {t:"A label in capitals", b:0, why:"Capitals look crowded when they stand so close together."},
      {t:"Paragraphs of lowercase body text", b:1, why:"The type designer already spaced lowercase letters for comfortable reading."},
      {t:"A 96 px headline in lowercase", b:2, why:"At a big size, the space between letters often looks too loose."},
      {t:"A tiny 7 pt label", b:0, why:"Very small text is easier to read with a little more space between the letters."},
      {t:"A paragraph in Arabic", b:1, why:"Arabic letters are joined, and tracking breaks those joins."}
    ]},
    {id:"d1u6-l4-x5", after:2, type:"mcq", q:"A volunteer tracks a paragraph of body text to +150 so that it fills a box. What is the main problem?", options:[
      {t:"Words fall apart and reading slows down", ok:true, why:"When body text has a lot of tracking, the letters no longer look like whole words."},
      {t:"There is no problem: tracking is always invisible to readers", why:"Readers notice wide tracking quickly, even if they can’t say what’s wrong."},
      {t:"The letters get bigger", why:"Tracking changes the space between the letters. The letters stay the same size."},
      {t:"The line height changes", why:"Tracking only changes the space from left to right, so the line height stays the same."}
    ]},
    {id:"d1u6-l4-x6", after:5, type:"mcq", q:"Why does kerning by eye aim at an even **area** of space instead of equal distances?", options:[
      {t:"Because round, straight and diagonal letters leave different amounts of empty space at the same distance", ok:true, why:"If the distances are equal, the word still looks uneven. If the areas of space are even, the word looks even."},
      {t:"Because measuring distances between letters needs special software that most designers don’t have", why:"Designers aim for even areas because of how our eyes see, not because of their tools."},
      {t:"Because every pair of letters should touch", why:"Kerning makes the space look even. The letters don’t need to touch."},
      {t:"Because the eye can’t see the space between letters at all", why:"The eye does see that space. It sees areas of light between the letters."}
    ]},
    {id:"d1u6-l4-x7", after:5, type:"spot", q:"Tap the letter pairs that usually need kerning in a big headline.", ask:"needs kerning", parts:["The headline reads ", {t:"AV", flag:true, why:"The slanted sides of A and V leave a triangle of empty space between them."}, " ", {t:"NH", flag:false, why:"N and H both have straight sides, so the space between them already looks even."}, " ", {t:"To", flag:true, why:"The bar of the T sticks out over the o and leaves empty space under it."}, " ", {t:"MN", flag:false, why:"M and N both have straight sides here, so the space between them looks fine."}, " ", {t:"LT", flag:true, why:"The L is open at the top and the T is open at the bottom, so there’s a lot of space between them."}, " ", {t:"HI", flag:false, why:"H and I have straight sides, so you don’t need to change the space between them."}]},
    {id:"d1u6-l4-x8", after:8, type:"mcq", q:"A poster label in capitals is tracked at +300. People read “S U M M E R  F A I R” as separate letters. What is the best fix?", options:[
      {t:"Reduce the tracking until the gap between words is clearly bigger than the gaps between letters", ok:true, why:"The gap between words must stay bigger than the gaps between letters, or people can’t see where a word ends."},
      {t:"Make the gap between the two words even smaller than the gaps between the letters inside each word", why:"If the gap between the words is that small, the two words run together."},
      {t:"Turn off kerning", why:"Kerning only changes single pairs of letters. The whole label has too much tracking."},
      {t:"Use lowercase but keep +300", why:"Wide tracking breaks up lowercase words even more."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Spacing hunt", how:["Look at signs, packages and storefronts. Find one word in capitals that looks crowded, and one big word with an uneven gap.","Photograph them, and write what you would change."]},
     {t:"Fix a label", how:["Find something you made with a heading or label in capitals: a slide, a poster, a sign.","Add a little tracking to the capitals, and set any lowercase body text back to 0."]},
     {t:"Reflect", how:["Which pair in Your turn 2 surprised you most?","Where will you use negative tracking, and where positive?"]}
   ], proof:"Your tracking values from the Type tester, two photos of WAVY (equal distances and kerned by eye) and a saved social post with good spacing."},
   sources:[
     {t:"Butterick’s Practical Typography: Letterspacing", url:"https://practicaltypography.com/letterspacing.html"},
     {t:"Butterick’s Practical Typography: Kerning", url:"https://practicaltypography.com/kerning.html"}
   ]
  },
  /* ===================== LESSON 5 · Alignment and rag ===================== */
  {id:"d1u6-l5", title:"Alignment and rag", minutes:65,
   hook:{q:"WCAG’s highest level of accessibility (AAA) says that readers should be able to avoid one kind of text alignment in blocks of text. Which one?", options:["Justified (straight on both sides)","Flush left (straight on the left)","Flush right (straight on the right)"], answer:0,
     reveal:"**Justified text.** To make both edges straight, justified text stretches the spaces between words. In narrow columns, those spaces can line up into white “rivers” running down the page. W3C explains that this can make reading hard, or even impossible, for some people with cognitive disabilities. Justified text can still work well, but only with care. This lesson is about choosing an alignment and shaping the uneven edge."},
   goals:[
     "Choose flush left, flush right, centered or justified text for the job",
     "Judge and improve the ragged edge of a paragraph",
     "Use justified text only with long enough lines and hyphenation",
     "Break headlines by meaning, and avoid lonely lines at the end of paragraphs"
   ],
   learn:[
    {h:"Four alignments", body:[
      {lead:"Every block of text has two edges. Alignment decides which edge is straight."},
      {fig:'<svg viewBox="0 0 340 158"><g><rect class="d-softf" x="10" y="12" width="66" height="5"/><rect class="d-softf" x="10" y="22" width="56" height="5"/><rect class="d-softf" x="10" y="32" width="70" height="5"/><rect class="d-softf" x="10" y="42" width="48" height="5"/><rect class="d-softf" x="10" y="52" width="62" height="5"/><path class="d-rose" d="M8 8 V62" stroke-width="2"/></g><g><rect class="d-softf" x="102" y="12" width="66" height="5"/><rect class="d-softf" x="112" y="22" width="56" height="5"/><rect class="d-softf" x="98" y="32" width="70" height="5"/><rect class="d-softf" x="120" y="42" width="48" height="5"/><rect class="d-softf" x="106" y="52" width="62" height="5"/><path class="d-rose" d="M170 8 V62" stroke-width="2"/></g><g><rect class="d-softf" x="190" y="12" width="66" height="5"/><rect class="d-softf" x="195" y="22" width="56" height="5"/><rect class="d-softf" x="188" y="32" width="70" height="5"/><rect class="d-softf" x="199" y="42" width="48" height="5"/><rect class="d-softf" x="192" y="52" width="62" height="5"/><path class="d-rose" d="M223 6 V64" stroke-width="1.5" stroke-dasharray="3 3"/></g><g><rect class="d-softf" x="272" y="12" width="60" height="5"/><rect class="d-softf" x="272" y="22" width="60" height="5"/><rect class="d-softf" x="272" y="32" width="60" height="5"/><rect class="d-softf" x="272" y="42" width="60" height="5"/><rect class="d-softf" x="272" y="52" width="34" height="5"/><path class="d-rose" d="M270 8 V62 M334 8 V52" stroke-width="2"/></g><text x="44" y="88" text-anchor="middle" font-weight="bold">Flush left</text><text class="s" x="44" y="104" text-anchor="middle">ragged right</text><text x="134" y="88" text-anchor="middle" font-weight="bold">Flush right</text><text class="s" x="134" y="104" text-anchor="middle">ragged left</text><text x="223" y="88" text-anchor="middle" font-weight="bold">Centered</text><text class="s" x="223" y="104" text-anchor="middle">both ragged</text><text x="302" y="88" text-anchor="middle" font-weight="bold">Justified</text><text class="s" x="302" y="104" text-anchor="middle">both straight</text><text class="s" x="170" y="140" text-anchor="middle">Lines show the straight edges.</text></svg>', alt:"Four small blocks of text lines drawn as bars. Flush left: lines start on a straight left edge and end unevenly. Flush right: lines end on a straight right edge and start unevenly. Centered: both edges uneven, the lines centered on a middle line. Justified: both edges straight, except the short last line.", cap:"The four alignments."},
      {list:[
        "**[[flush-left|Flush left]]** (ragged right): lines start on a straight left edge.",
        "**[[flush-right|Flush right]]** (ragged left): lines end on a straight right edge.",
        "**[[centered-type|Centered]]**: each line is centered, so both edges are uneven.",
        "**[[justified-text|Justified]]**: both edges are straight, because the app stretches the spaces in each line. The last line of a paragraph stays short."
      ]}
    ]},
    {h:"Choose by the job", body:[
      {table:[["Alignment","Good for","Be careful"],["Flush left","Body text in left-to-right languages, lists, most screens","The ragged edge needs a quick check"],["Flush right","Short items: a caption to the left of a picture, numbers in a table","Long left-to-right text is hard to read: every line starts somewhere new"],["Centered","Invitations, titles, short poems, certificates","More than a few lines become hard to read"],["Justified","Books, newspapers and long reports with long enough lines","Narrow columns get big gaps and rivers"]]},
      "Why flush left for English? After every line, readers return to the **left** edge, and a straight edge gives the eye one fixed place to return to.",
      "In right-to-left scripts such as Arabic and Hebrew, the same logic is reversed. Body text is set flush **right**, because readers return to the right edge. Lesson 10 covers this.",
      {key:"Give the reader a straight edge where each line starts. Center only short texts."}
    ]},
    {h:"The rag", body:[
      "The uneven edge of a flush left paragraph is called the **[[text-rag|rag]]**. A good rag goes gently in and out. A bad rag has shapes that pull the eye away from the words:",
      {list:[
        "a deep hole, where one line is much shorter than the lines around it;",
        "a staircase or a wedge, where lines get shorter and shorter;",
        "one line that sticks out much further than the others."
      ]},
      {fig:'<svg viewBox="0 0 340 150"><rect class="d-softf" x="10" y="12" width="140" height="6"/><rect class="d-softf" x="10" y="24" width="60" height="6"/><rect class="d-softf" x="10" y="36" width="140" height="6"/><rect class="d-softf" x="10" y="48" width="120" height="6"/><rect class="d-softf" x="10" y="60" width="100" height="6"/><rect class="d-softf" x="10" y="72" width="80" height="6"/><rect class="d-softf" x="10" y="84" width="56" height="6"/><rect class="d-softf" x="190" y="12" width="138" height="6"/><rect class="d-softf" x="190" y="24" width="122" height="6"/><rect class="d-softf" x="190" y="36" width="134" height="6"/><rect class="d-softf" x="190" y="48" width="116" height="6"/><rect class="d-softf" x="190" y="60" width="136" height="6"/><rect class="d-softf" x="190" y="72" width="126" height="6"/><rect class="d-softf" x="190" y="84" width="70" height="6"/><text x="80" y="118" text-anchor="middle" font-weight="bold">Bad rag</text><text class="s" x="80" y="136" text-anchor="middle">a hole, then a staircase</text><text x="259" y="118" text-anchor="middle" font-weight="bold">Good rag</text><text class="s" x="259" y="136" text-anchor="middle">gently in and out</text></svg>', alt:"Two paragraphs drawn as bars. The bad rag on the left has a very short second line that makes a hole, then lines that get steadily shorter like a staircase. The good rag on the right has lines that vary only a little in length.", cap:"A bad rag and a good rag."},
      "To fix a rag in body text, change a word, let a long word break with a hyphen, or make the column a little wider or narrower. Never force line breaks inside body text with the Enter key: the text will break badly when it changes or is read on another screen."
    ]},
    {h:"Try the four alignments", body:[
      {h:"Your turn 1"},
      {lab:"design", tool:"type", task:"d1u6-l5-s1", textLabel:"Your brief", t:"Your turn 1: alignments in a narrow and a wide column",
       prompt:"In the Type tester, set the same paragraph in all four alignments, first in a narrow column and then in a comfortable one. Note what happens to the edges and to the spaces between words.",
       text:"**Alignments in a narrow and a wide column.**\n\n**On a phone, turn it sideways before step 4.** Held upright, the tester can’t show lines of about 65 characters.\n\nIn the Type Studio, tap **Type tester**. Choose **Open Sans**, **Size** 18, **Line height** 1.5.\n\n1. Set **Line length** so the meter shows about 30 characters per line.\n2. Tap **Left**, **Center**, **Right** and **Justify** in turn. Read a few lines of each.\n3. With **Justify** on, look for big gaps between words. Are there any white paths running down through the lines?\n4. Now set **Line length** to about 65 characters and look at **Justify** again.\n\nWrite one sentence about each alignment.",
       rubric:["I tried all four alignments in a narrow column","I saw how justified text stretched word spaces in the narrow column","I compared justified text at about 65 characters per line","I can say which alignment was easiest for body text, and why"]},
      "What you might see is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**What you might see in Your turn 1.**",
      {list:[
        "**Left** is easy to read in both columns.",
        "**Center** and **Right** make each line start in a new place. Reading feels slow after two or three lines.",
        "**Justify** in the narrow column shows big gaps. Some lines have only two or three words spread across the whole width, and white paths may appear.",
        "**Justify** at about 65 characters looks much calmer, because each line has more spaces to share the extra width."
      ]},
      "The browser in the lab doesn’t break words with hyphens in justified text. Book and magazine apps do, and that helps justified text a lot."
    ]},
    {h:"Justified text, hyphens and rivers", body:[
      "Justified text looks tidy and formal, which is why many books use it. It needs three things to work:",
      {ol:[
        "**Long enough lines**, so each line has many word spaces to share the extra width.",
        "**[[hyphenation|Hyphenation]]**, so long words can break at the end of a line instead of leaving a gap.",
        "**A careful check** for **[[typographic-river|rivers]]**: gaps between words that line up into white paths down the paragraph."
      ]},
      {fig:'<svg viewBox="0 0 340 128"><rect class="d-softf" x="10" y="10" width="40" height="6"/><rect class="d-softf" x="66" y="10" width="34" height="6"/><rect class="d-softf" x="10" y="22" width="44" height="6"/><rect class="d-softf" x="70" y="22" width="30" height="6"/><rect class="d-softf" x="10" y="34" width="36" height="6"/><rect class="d-softf" x="62" y="34" width="38" height="6"/><rect class="d-softf" x="10" y="46" width="46" height="6"/><rect class="d-softf" x="72" y="46" width="28" height="6"/><rect class="d-softf" x="10" y="58" width="40" height="6"/><rect class="d-softf" x="66" y="58" width="34" height="6"/><path class="d-rose" d="M58 6 C56 30 62 50 58 70" stroke-width="2" stroke-dasharray="3 3" fill="none"/><text x="130" y="30" font-weight="bold">A river</text><text class="s" x="130" y="48">word gaps line up</text><text class="s" x="130" y="64">into a white path</text><text class="s" x="10" y="100">Narrow justified columns are most at risk.</text><text class="s" x="10" y="116">Wider lines and hyphens help.</text></svg>', alt:"A narrow justified column drawn as bars, with a large gap between the words in every line. The gaps line up into a dashed wavy path running down through the paragraph, labeled a river.", cap:"A river in a narrow justified column."},
      "Common rules for hyphens: don’t hyphenate headlines; avoid more than two or three hyphenated lines in a row; and don’t break short words or names. In the Design Lab, the **Hyphens** box lets a word that is too long for its block break with a hyphen.",
      "Readers with dyslexia often find justified text harder. The British Dyslexia Association’s style guide advises left-aligned text without justification. For screens, flush left is the safer default."
    ]},
    {h:"Breaks by meaning, and lonely lines", body:[
      "In a **headline**, you decide where the lines break, so break by meaning. Keep words that belong together on the same line, and don’t end a line on a small word like “the”, “a” or “of”.",
      {ex:"Weak:\nThe annual summer\nsale at the community\ngarden\n\nBetter:\nThe annual\nsummer sale\nat the community garden", label:"Example"},
      "In **body text**, watch for lonely lines:",
      {list:[
        "a single short word alone on the last line of a paragraph;",
        "the last line of a paragraph alone at the top of a new column or page, often called a **[[widow-line|widow]]**;",
        "the first line of a paragraph alone at the bottom of a column or page, often called an **[[orphan-line|orphan]]**."
      ]},
      "Books don’t agree on these names; some swap them. The fix is the same: change a word, adjust the column slightly, or let the text flow differently. Many apps have a “widow and orphan control” setting."
    ]},
    {h:"Break headlines by meaning", body:[
      {h:"Your turn 2"},
      "Practice line breaks with pen and paper, or in any notes app. For each headline below, first write a weak version (a break that splits a phrase). Then break it into **two or three lines** by meaning.",
      {ol:[
        "Free bike repair workshop for all ages this Saturday",
        "How to grow tomatoes on a small balcony",
        "The library is open late on Thursdays from next month"
      ]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"1. Free bike repair workshop / for all ages / this Saturday\n2. How to grow tomatoes / on a small balcony\n3. The library is open late / on Thursdays / from next month", label:"Models for Your turn 2"},
      "Each line in the models is a phrase you could say on one breath. Weak versions usually split a phrase: “Free bike / repair workshop for all / ages this Saturday”. Readers then hold half a phrase in mind while their eyes jump to the next line.",
      "For a **centered** headline, also check the shape. Lines of similar length, or a gentle pyramid, look calmer than one long line between two short ones."
    ]},
    {h:"Re-align a flyer", body:[
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u6-l5-s2", start:"flyer-plain", textLabel:"Your brief", t:"Your turn 3: re-align a plain flyer",
       prompt:"The lab opens a plain flyer with every line centered. Choose an alignment for each part, so the long text is easy to read. Break the title by meaning and check the rag. Then save.",
       text:"**Re-align a plain flyer.**\n\nThe lab opens a flyer for a community garden open day. Everything is centered, including a long paragraph.\n\n1. Decide one main alignment for the flyer: flush left is the safest for the long paragraph.\n2. Set the long paragraph flush left. Check the rag: is there a hole or a staircase? If so, change the block width a little.\n3. Decide whether the title stays centered or goes flush left with the rest. Don’t mix centered and flush left blocks at random.\n4. If the title breaks onto two lines, break it by meaning. In a title, pressing Enter in the **Words** box to choose the break is fine. The rule against forced breaks is for body text.\n5. Make sure all flush left blocks start on the same left edge. Save.",
       rubric:["The long paragraph is flush left, not centered or justified","All flush left blocks share one left edge","If anything stays centered, it is short and centered on purpose","The title breaks by meaning","The rag of the paragraph has no deep holes or staircases","I saved my flyer"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Every block flush left, on the left margin of the grid.\nTitle on two lines: “Community Garden / Open Day”, bigger and bold.\nDate and place: two lines, grouped under the title.\nLong paragraph: flush left. Its rag is already gentle, so the block width only needed checking. If yours shows a deep hole or a staircase, change the width a little.\nCall to action: flush left, bold, at the bottom.", label:"Model answer to Your turn 3"},
      "With one shared left edge, the flyer gets a strong vertical line that the eye follows from top to bottom. A fully centered version can also work for a short invitation, but here the long paragraph makes flush left the better choice. If you kept a centered title over flush left text, check that it looks intended, not accidental."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Centering long paragraphs","Flush left for anything longer than a few lines"],["Justified text in narrow columns","Flush left, or wider lines with hyphenation"],["Mixing centered and flush left blocks at random","Choose one main alignment"],["Pressing Enter to fix the rag in body text","Change a word or the column width"],["Breaking a headline in the middle of a phrase","Break by meaning, one phrase per line"]]}
    ]},
    {h:"Key words", body:[
      {terms:["flush-left","flush-right","centered-type","justified-text"]}
    ]},
    {h:"More key words", body:[
      {terms:["text-rag","hyphenation","typographic-river","widow-line","orphan-line"]},
      "Read more: [Justified text](https://practicaltypography.com/justified-text.html) in Butterick’s Practical Typography."
    ]}
   ],
   try:[
    {id:"d1u6-l5-x1", after:0, type:"match", q:"Match each alignment to its edges.", pairs:[
      ["Flush left","Straight left edge, ragged right","Every line starts at the same edge on the left."],
      ["Flush right","Straight right edge, ragged left","Every line ends at the same edge on the right."],
      ["Centered","Both edges ragged","Every line has its middle in the same place, so both edges are uneven."],
      ["Justified","Both edges straight","The spaces between words stretch until each line fills the full width."]
    ]},
    {id:"d1u6-l5-x2", after:1, type:"mcq", q:"Why is flush left usually best for body text in English?", options:[
      {t:"Readers return to the left edge after each line, so a straight edge helps them", ok:true, why:"The start of the next line is always in the same place, so the eye finds it quickly."},
      {t:"Because flush left uses less paper", why:"Every alignment uses about the same amount of space on the paper."},
      {t:"Because computers can’t justify English text well", why:"Computers can justify English text. Flush left is usually better because it’s easier to read."},
      {t:"Because centered text is not allowed in official documents in most English-speaking countries", why:"Centered text is allowed. In long texts, though, people read it slowly."}
    ]},
    {id:"d1u6-l5-x3", after:1, type:"sort", q:"Which alignment suits each job best?", buckets:["Flush left","Centered","Flush right"], items:[
      {t:"A three-page report in English", b:0, why:"In a long text, readers need a straight edge where every line starts."},
      {t:"A wedding invitation of six short lines", b:1, why:"Short, formal texts like an invitation look good centered."},
      {t:"A caption placed to the left of a photo, against the photo’s edge", b:2, why:"With flush right, the straight edge of the caption lines up with the edge of the photo."},
      {t:"A long paragraph in Hebrew", b:2, why:"Hebrew is read from right to left, so its lines need a straight edge on the right."},
      {t:"A bulleted list of instructions in English", b:0, why:"Readers can find each item in a list more easily when all of them start at the same edge."}
    ]},
    {id:"d1u6-l5-x4", after:2, type:"mcq", fig:'<svg viewBox="0 0 340 112"><rect class="d-softf" x="10" y="12" width="140" height="6"/><rect class="d-softf" x="10" y="24" width="132" height="6"/><rect class="d-softf" x="10" y="36" width="48" height="6"/><rect class="d-softf" x="10" y="48" width="138" height="6"/><rect class="d-softf" x="10" y="60" width="70" height="6"/><rect class="d-softf" x="190" y="12" width="138" height="6"/><rect class="d-softf" x="190" y="24" width="126" height="6"/><rect class="d-softf" x="190" y="36" width="132" height="6"/><rect class="d-softf" x="190" y="48" width="118" height="6"/><rect class="d-softf" x="190" y="60" width="74" height="6"/><text x="80" y="98" text-anchor="middle" font-weight="bold">B</text><text x="259" y="98" text-anchor="middle" font-weight="bold">A</text></svg>', alt:"Two flush left paragraphs drawn as bars. In B, the third line is very short, making a deep hole in the right edge. In A, the line lengths vary only a little.", q:"Which paragraph has the better rag?", options:[
      {t:"A", ok:true, why:"In A, the line ends go gently in and out, so no line stands out."},
      {t:"B", why:"The third line in B is so short that it leaves a hole, and your eye goes straight to it."}
    ]},
    {id:"d1u6-l5-x5", after:5, type:"mcq", q:"A newsletter uses justified text in very narrow columns, and readers see white paths running down the text. What is the best fix?", options:[
      {t:"Set the columns flush left, or make them wider and turn on hyphenation", ok:true, why:"White paths appear when the spaces between words are stretched to fill short lines."},
      {t:"Add more tracking to every line", why:"More space between the letters makes the gaps worse."},
      {t:"Make the line height much tighter, so that the lines and the gaps between words almost touch", why:"If you move the lines closer together, the spaces between the words are still stretched."},
      {t:"Use bold text", why:"Bold text would still have the same stretched spaces between the words."}
    ]},
    {id:"d1u6-l5-x6", after:6, type:"mcq", q:"Which headline break is best?", options:[
      {t:"Night walks for / families in the / old town", why:"Every line break here splits words that belong together, such as “the” and “old town”."},
      {t:"Night walks / for families / in the old town", ok:true, why:"Each line is one phrase, so people can read the headline easily."},
      {t:"Night / walks for families in the old / town", why:"The lines have very different lengths, and the breaks split phrases."},
      {t:"Night walks for families in / the old town", why:"The first line ends with the small word “in”, which belongs to “the old town”."}
    ]},
    {id:"d1u6-l5-x7", after:6, type:"mcq", q:"In a magazine, the last line of a paragraph appears alone at the top of the next column. What is this problem often called?", options:[
      {t:"A widow", ok:true, why:"Many books call this a widow, but some use the name for a different problem."},
      {t:"A river", why:"A river is a white path of gaps between words inside a paragraph."},
      {t:"A kerning pair", why:"A kerning pair is two letters that need special spacing."},
      {t:"A rag", why:"The rag is the uneven edge of a paragraph."}
    ]},
    {id:"d1u6-l5-x8", after:8, type:"mcq", q:"A poster designer fixes a bad rag in a long paragraph by pressing Enter in the middle of three lines. Why is this risky?", options:[
      {t:"If the text, size or screen changes, those forced breaks land in the wrong places", ok:true, why:"The forced breaks stay where they are when the text around them moves."},
      {t:"Pressing Enter in the middle of a line deletes the next word in the paragraph without warning", why:"Pressing Enter adds a line break. It doesn’t delete any text."},
      {t:"There is no risk: forced breaks always look good", why:"Forced breaks look wrong as soon as the text, the size or the screen changes."},
      {t:"Enter changes the alignment to centered", why:"Pressing Enter doesn’t change the alignment."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Alignment walk", how:["Photograph three notices or menus: one flush left, one centered, one justified.","For each, decide: does the alignment suit the amount of text?"]},
     {t:"Fix a document", how:["Find a document of yours with centered or justified paragraphs.","Set the body flush left, break the title by meaning and check the rag."]},
     {t:"Reflect", how:["Which alignment do you see used wrongly most often?","When will you still choose centered text?"]}
   ], proof:"Notes on the four alignments, three headlines broken by meaning and a saved flyer with a clear alignment."},
   sources:[
     {t:"Butterick’s Practical Typography: Justified text", url:"https://practicaltypography.com/justified-text.html"},
     {t:"W3C: Understanding Success Criterion 1.4.8 Visual Presentation", url:"https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation"},
     {t:"British Dyslexia Association: Dyslexia Style Guide", url:"https://www.bdadyslexia.org.uk/advice/employers/creating-a-dyslexia-friendly-workplace/dyslexia-friendly-style-guide"}
   ]
  },
  /* ===================== LESSON 6 · Typographic hierarchy ===================== */
  {id:"d1u6-l6", title:"Typographic hierarchy", minutes:75,
   hook:{q:"A one-page article has a headline, a short summary, a byline, subheadings, body text and a caption. About how many clearly different text styles does it need?", options:["About four or five","Ten or more, one for every part","One: everything the same"], answer:0,
     reveal:"**About four or five.** Some parts can share a style: the byline and the caption can look the same, for example. Each style must be clearly different from its neighbors, or readers can’t tell the levels apart. Too many styles and the page looks noisy; too few and readers can’t find their way. This lesson is about building a clear order with type."},
   goals:[
     "Use size, weight, case, color, space and position to show levels of importance",
     "Name the parts of an article: kicker, headline, standfirst, byline, subheading, body and caption",
     "Space headings so they belong to the text they introduce",
     "Build hierarchy without many sizes, for small screens"
   ],
   learn:[
    {h:"Hierarchy with type", body:[
      {lead:"In Unit 3 you learned [[visual-hierarchy|visual hierarchy]]: the order in which people notice things. With text, you build that order with typography."},
      "**[[typographic-hierarchy|Typographic hierarchy]]** is a set of clearly different text styles, one for each level of importance. Readers learn the code quickly: “big and bold is a heading; small and gray is a note”.",
      {table:[["Tool","Example"],["Size","Headline much bigger than body text"],["Weight","Bold subheadings, regular body"],["Case","A small label in tracked capitals"],["Color or value","A caption in a lighter gray"],["Space","More space above a heading than below it"],["Position","The headline at the top; notes at the bottom"],["Typeface","A serif for headings and a sans serif for body (Unit 5)"]]},
      "Use **one or two** tools per level, and make each step clearly visible. Two styles that are almost the same are worse than one: readers wonder whether the difference means something."
    ]},
    {h:"The parts of an article", body:[
      "Magazines and newspapers use names for each level of text. Knowing them helps you plan any page with words, from a newsletter to a blog post.",
      {fig:'<svg viewBox="0 0 340 260"><rect class="d-panel" x="10" y="8" width="200" height="244" rx="4" stroke-width="2"/><rect class="d-rose" x="22" y="20" width="60" height="6" stroke-width="1"/><rect class="d-inkf" x="22" y="34" width="170" height="14"/><rect class="d-inkf" x="22" y="52" width="120" height="14"/><rect class="d-softf" x="22" y="76" width="176" height="7"/><rect class="d-softf" x="22" y="87" width="140" height="7"/><rect class="d-gold" x="22" y="104" width="70" height="5" stroke-width="1"/><rect class="d-inkf" x="22" y="124" width="90" height="8"/><rect class="d-softf" x="22" y="140" width="176" height="4"/><rect class="d-softf" x="22" y="148" width="176" height="4"/><rect class="d-softf" x="22" y="156" width="176" height="4"/><rect class="d-softf" x="22" y="164" width="120" height="4"/><rect class="d-inkf" x="22" y="182" width="80" height="8"/><rect class="d-softf" x="22" y="198" width="176" height="4"/><rect class="d-softf" x="22" y="206" width="176" height="4"/><rect class="d-softf" x="22" y="214" width="150" height="4"/><rect class="d-soft" x="22" y="232" width="110" height="4" stroke-width="1"/><g><text class="s" x="220" y="27">kicker</text><text class="s" x="220" y="50">headline</text><text class="s" x="220" y="88">standfirst</text><text class="s" x="220" y="110">byline</text><text class="s" x="220" y="132">subheading</text><text class="s" x="220" y="156">body text</text><text class="s" x="220" y="236">caption or note</text></g><path class="d-soft" d="M86 23 H216 M196 46 H216 M202 84 H216 M96 107 H216 M116 128 H216 M202 152 H216 M136 234 H216" stroke-width="1" stroke-dasharray="2 3"/></svg>', alt:"A sketch of an article page with labels. At the top, a small colored label: kicker. Below it, two thick dark lines: headline. Then two medium lines: standfirst. Then a short thin line: byline. Then a short bold line: subheading, followed by gray lines: body text. A second subheading and more body text. At the bottom, a thin light line: caption or note.", cap:"The levels of a typical article."},
      {list:[
        "**[[kicker|Kicker]]:** a small label above the headline that names the section or topic, often in tracked capitals.",
        "**Headline:** the title, and the biggest text on the page.",
        "**[[standfirst|Standfirst]]** (also called a deck or dek): one or two sentences under the headline that sum up the story.",
        "**Byline:** who wrote it.",
        "**Subheadings:** short headings inside the body that break it into parts.",
        "**Body text,** and **captions** under pictures."
      ]}
    ]},
    {h:"Clear steps, few styles", body:[
      "Each level should differ from the next in a way people see at once, even when they squint. Some practical rules:",
      {list:[
        "**Use the steps of a type scale** from lesson 2. Neighboring levels should be at least one step apart.",
        "**Change size or weight, not both by a little.** A subheading that is bold and only 1 px bigger reads as “bold body text”. Bold at the same size, or one clear step bigger, is clearer.",
        "**Keep body text the most comfortable,** not the most styled. It is where people spend their time.",
        "**Don’t underline for emphasis.** On screens, underlines mean links. Use bold or italic instead.",
        "**Give each style one job.** If gray means “note”, don’t also use gray for subheadings."
      ]},
      {fig:'<svg viewBox="0 0 340 150"><rect class="d-panel" x="10" y="8" width="150" height="110" rx="4" stroke-width="2"/><rect class="d-inkf" x="20" y="20" width="110" height="9"/><rect class="d-inkf" x="20" y="36" width="96" height="8"/><rect class="d-softf" x="20" y="52" width="128" height="7"/><rect class="d-inkf" x="20" y="66" width="80" height="7"/><rect class="d-softf" x="20" y="80" width="128" height="6"/><rect class="d-softf" x="20" y="92" width="128" height="6"/><rect class="d-panel" x="180" y="8" width="150" height="110" rx="4" stroke-width="2"/><rect class="d-inkf" x="190" y="18" width="128" height="18"/><rect class="d-softf" x="190" y="44" width="110" height="8"/><rect class="d-inkf" x="190" y="66" width="70" height="7"/><rect class="d-softf" x="190" y="79" width="128" height="4"/><rect class="d-softf" x="190" y="87" width="128" height="4"/><rect class="d-softf" x="190" y="95" width="100" height="4"/><text x="85" y="138" text-anchor="middle" font-weight="bold">Unclear: small steps</text><text x="255" y="138" text-anchor="middle" font-weight="bold">Clear: big steps</text></svg>', alt:"Two page sketches. The unclear one has five lines of text in nearly the same size and weight, so no level stands out. The clear one has a large heavy headline, a medium summary, a small bold subheading and small body text, each clearly different.", cap:"Small steps look unclear; clear steps show the levels."}
    ]},
    {h:"Mark up a real article", body:[
      {h:"Your turn 1"},
      "Take apart a real article. Use a printed newspaper or magazine, or a news app or website on your phone (take a screenshot).",
      {ol:[
        "Find one article with a headline and at least one picture.",
        "Label every level you can find: kicker, headline, standfirst, byline, subheadings, body text, captions, and anything else.",
        "For each level, write which tools make it different: size, weight, case, color, space, position or typeface.",
        "Count the clearly different styles. Did any two levels look almost the same?"
      ]},
      "What you might find is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**What you might find in Your turn 1.** A typical news article uses four to six styles:",
      {table:[["Level","Usual tools"],["Kicker","Small, capitals, tracking, a color"],["Headline","Biggest size, bold, sometimes a different typeface"],["Standfirst","Between headline and body in size, sometimes lighter"],["Byline and captions","Small, often gray or italic"],["Subheadings","Bold, body size or one step bigger, space above"],["Body","Regular, comfortable size and leading"]]},
      "Many news sites give the byline and the caption the same style, because both are “small notes”. That keeps the number of styles low. If two levels looked almost the same in your example, ask whether that was on purpose."
    ]},
    {h:"Space shows structure", body:[
      "Space is one of the strongest hierarchy tools, and the cheapest. The [[proximity-principle|proximity principle]] from Unit 3 applies to headings: a heading belongs to the text **below** it, so it should be closer to that text than to the text above.",
      {fig:'<svg viewBox="0 0 340 176"><rect class="d-softf" x="10" y="12" width="140" height="5"/><rect class="d-softf" x="10" y="22" width="120" height="5"/><rect class="d-inkf" x="10" y="54" width="80" height="8"/><rect class="d-softf" x="10" y="90" width="140" height="5"/><rect class="d-softf" x="10" y="100" width="130" height="5"/><rect class="d-softf" x="190" y="12" width="140" height="5"/><rect class="d-softf" x="190" y="22" width="120" height="5"/><rect class="d-inkf" x="190" y="62" width="80" height="8"/><rect class="d-softf" x="190" y="78" width="140" height="5"/><rect class="d-softf" x="190" y="88" width="130" height="5"/><text x="80" y="140" text-anchor="middle" font-weight="bold">Floating heading</text><text class="s" x="80" y="158" text-anchor="middle">same above and below</text><text x="260" y="140" text-anchor="middle" font-weight="bold">Attached heading</text><text class="s" x="260" y="158" text-anchor="middle">more above, less below</text></svg>', alt:"Two sketches of a heading between two paragraphs. On the left, the heading has equal space above and below, so it floats between them. On the right, the heading has a large space above and a small space below, so it clearly belongs to the paragraph under it.", cap:"Put more space above a heading than below it."},
      "A simple way to plan it: if body text has a line height of 1.5, put about two lines of space above a subheading and about half a line below it. Use the same spacing for every heading of the same level."
    ]},
    {h:"Build the hierarchy of an article", body:[
      {h:"Your turn 2"},
      {lab:"design", tool:"poster", task:"d1u6-l6-s1", start:"article-page", textLabel:"Your brief", t:"Your turn 2: a clear article hierarchy",
       prompt:"The lab opens an article page. Add a byline and two subheadings, then give every level a clear style. Use space so each subheading belongs to the text below it. Keep the number of styles to six or fewer. Then save.",
       text:"**A clear article hierarchy.**\n\nThe lab opens an A4 practice article about street trees.\n\n1. Add a byline under the standfirst: **By Tomás Rivera**.\n2. Add two subheadings with **＋ Text**, one at the top of each body column. Left column: **Cooler, cleaner streets**. Right column: **How you can help**. Each one will overlap its column at first; select the subheading and tap **↧ Make room below** to move the text under it down.\n3. Give the subheadings one style: for example, bold, one step bigger than the body, or the body size in bold.\n4. Each subheading is at the top of its column, under the caption. Keep it close to its own column (a few points below it) and leave more space above it, between it and the caption. That way it belongs to the text below.\n5. Use the **Squint test**: the headline should stand out first, then the standfirst. Small subheadings may disappear in the blur, so turn it off and check that each subheading is still easy to spot in its column.\n6. Count your styles: six or fewer. Save.",
       rubric:["I added the byline and two subheadings","Both subheadings use exactly the same style","Each subheading is closer to the text below it than to anything above it","With the Squint test on, the headline stands out first; with it off, both subheadings are easy to spot","The page uses six or fewer clearly different text styles","I saved my page"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Styles (six):\n1. Kicker: 9 pt Inter bold, capitals, tracking +120, rust color.\n2. Headline: 26 pt Baskervville bold, line height 1.1.\n3. Standfirst: 13 pt Open Sans, dark gray.\n4. Subheadings: 10.5 pt Open Sans bold, near-black; about 20 pt of space above, 4 pt below.\n5. Body: 10.5 pt Open Sans regular, line height 1.45.\n6. Notes: 9 pt Open Sans, gray, for both the byline and the caption.", label:"Model answer to Your turn 2"},
      "The model keeps the subheadings at body size and uses bold, so the columns stay calm. The byline uses the caption style that was already on the page, which keeps the number of styles low. If you made the subheadings bigger as well as bold, check that they don’t compete with the standfirst."
    ]},
    {h:"Hierarchy without size", body:[
      "On a phone, there is little room for big jumps in size. Apps often build hierarchy with **weight, color and space** at almost the same size.",
      {fig:'<svg viewBox="0 0 340 170"><rect class="d-panel" x="70" y="8" width="200" height="150" rx="14" stroke-width="2"/><circle class="d-lup" cx="96" cy="40" r="12" stroke-width="2"/><rect class="d-inkf" x="116" y="30" width="96" height="8"/><rect class="d-softf" x="116" y="44" width="130" height="6"/><rect class="d-softf" x="116" y="54" width="70" height="6"/><path class="d-soft" d="M84 72 H258" stroke-width="1"/><circle class="d-lup" cx="96" cy="92" r="12" stroke-width="2"/><rect class="d-inkf" x="116" y="82" width="110" height="8"/><rect class="d-softf" x="116" y="96" width="120" height="6"/><rect class="d-softf" x="116" y="106" width="60" height="6"/><path class="d-soft" d="M84 124 H258" stroke-width="1"/><rect class="d-gold" x="116" y="134" width="80" height="12" rx="6" stroke-width="1.5"/></svg>', alt:"A phone screen with two list items. Each has a round picture, a dark bold title line and two lighter gray lines of details under it, all at nearly the same size. A thin line separates the items. At the bottom, a rounded button.", cap:"Hierarchy in a phone list: bold title, lighter details, space and lines between items."},
      {list:[
        "Titles: bold, dark. Details: regular, a lighter gray (but still with enough contrast, as Unit 4 explains).",
        "Space and thin lines separate items, so each group reads as one unit.",
        "One accent color marks what people can tap."
      ]},
      "This is still a type scale; it just uses fewer, smaller steps. Two or three sizes are often enough for a whole app."
    ]},
    {h:"Hierarchy on an app screen", body:[
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u6-l6-s2", start:"app-screen", textLabel:"Your brief", t:"Your turn 3: hierarchy on a phone screen",
       prompt:"The lab opens a restaurant booking screen. Give it a clear hierarchy using at most three text sizes. Use weight, color and space for the other differences. Then save.",
       text:"**Hierarchy on a phone screen.**\n\nThe lab opens a screen for booking a table at a noodle bar.\n\n1. Decide the levels: what must people see first, second and third? (A hint: the restaurant name and the button that books the table matter most.)\n2. Use **at most three text sizes** on the whole screen. Write them down.\n3. Use weight and color for the other differences: for example, bold for the restaurant name, a lighter gray for details. Keep every text color at a contrast of at least 4.5 : 1 (the lab shows it under **Color**). “Reserve” is on a gray pill (a rounded shape) and starts below 4.5 : 1. A tap on the button selects the pill, so you can change its fill under **Color**. Tap it again, or use **✎ Edit text: “Reserve”**, to change the label.\n4. Use space to group the booking details (date, time, people) together.\n5. Make sure “Reserve” looks clearly more important than “Cancel”. Save.",
       rubric:["The screen uses at most three text sizes","The restaurant name and the Reserve button are clearly the most important","Details are lighter or smaller, but every text has at least 4.5 : 1 contrast","Booking details are grouped by space","Reserve looks clearly more important than Cancel","I saved my screen"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Sizes: 22, 16 and 14 px.\n22 px: “Book a table” (in the top bar) and “Lantern Noodle Bar”, both semibold.\n16 px: booking details, regular, and the Reserve label, white and semibold, on a pill filled with dark green #1F6F5C (6.02 : 1).\n14 px: the line with hours, distance and dishes, in gray #6B6B6B (5.33 : 1); “Cancel” in the same gray, as a plain text link.\nSpace: 24 px between groups, 8 px inside the booking details group.", label:"Model answer to Your turn 3"},
      "Three sizes are enough because weight, color and space do much of the work. “Cancel” is still easy to find, but it no longer competes with “Reserve”. Unit 12, on design for screens, goes further with buttons and forms."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["A new style for every part","Four or five styles; let similar parts share one"],["Levels that differ by 1 px","Use clear steps from a scale, or bold at the same size"],["Underlining headings or words for emphasis","Bold or italic; on screens, underline means a link"],["Headings floating halfway between paragraphs","More space above, less below"],["Gray text too light to read","Lighter, but still at least 4.5 : 1"]]}
    ]},
    {h:"Key words", body:[
      {terms:["typographic-hierarchy","visual-hierarchy","kicker","standfirst","proximity-principle"]},
      "Read more: [Headings](https://practicaltypography.com/headings.html) in Butterick’s Practical Typography."
    ]}
   ],
   try:[
    {id:"d1u6-l6-x1", after:0, type:"mcq", q:"A subheading is set 1 px bigger than the body text and in the same weight. What is the problem?", options:[
      {t:"The step is too small to see, so readers can’t tell it is a heading", ok:true, why:"Readers need to see a clear difference between a heading and the body text."},
      {t:"Subheadings should always be smaller than the body text", why:"Subheadings are usually the same size as the body text or bigger, and they’re heavier."},
      {t:"There is no problem: any difference in size makes a new level that readers notice", why:"If the difference is tiny, it looks like a mistake and not like a new level."},
      {t:"It should be underlined", why:"On a screen, underlined text looks like a link. Bold is clearer."}
    ]},
    {id:"d1u6-l6-x2", after:1, type:"match", q:"Match each part of an article to its job.", pairs:[
      ["Kicker","Names the section or topic above the headline","The kicker is often set in small capitals with some tracking."],
      ["Standfirst","Sums up the story in a sentence or two","Some people call the standfirst a deck or dek."],
      ["Byline","Says who wrote it","The byline is usually set in small type."],
      ["Subheading","Breaks the body into parts","A subheading is bold and has some space above it."]
    ]},
    {id:"d1u6-l6-x3", after:2, type:"mcq", fig:'<svg viewBox="0 0 340 130"><rect class="d-panel" x="10" y="8" width="150" height="96" rx="4" stroke-width="2"/><rect class="d-inkf" x="20" y="18" width="100" height="8"/><rect class="d-inkf" x="20" y="32" width="110" height="7"/><rect class="d-inkf" x="20" y="45" width="90" height="7"/><rect class="d-softf" x="20" y="60" width="128" height="6"/><rect class="d-softf" x="20" y="72" width="128" height="6"/><rect class="d-panel" x="180" y="8" width="150" height="96" rx="4" stroke-width="2"/><rect class="d-inkf" x="190" y="16" width="128" height="16"/><rect class="d-softf" x="190" y="40" width="110" height="7"/><rect class="d-softf" x="190" y="58" width="128" height="4"/><rect class="d-softf" x="190" y="66" width="128" height="4"/><rect class="d-softf" x="190" y="74" width="90" height="4"/><text x="85" y="124" text-anchor="middle" font-weight="bold">B</text><text x="255" y="124" text-anchor="middle" font-weight="bold">A</text></svg>', alt:"Two page sketches. B has three dark lines of almost the same size at the top, then body lines. A has one big heavy headline, a medium gray summary line and small body text.", q:"Which page shows the clearer hierarchy?", options:[
      {t:"A", ok:true, why:"In A, you can see three clearly different sizes: big, medium and small."},
      {t:"B", why:"B has three dark lines of almost the same size, so they compete for your attention."}
    ]},
    {id:"d1u6-l6-x4", after:2, type:"mcq", q:"Why should you avoid underlining words for emphasis on screens?", options:[
      {t:"Readers expect underlined text to be a link", ok:true, why:"People will try to click underlined words. Use bold or italic for emphasis."},
      {t:"Underlines can’t be shown on phones", why:"Phones can show underlines. The problem is what readers think an underline means."},
      {t:"Underlines make letters smaller", why:"An underline doesn’t change the size of the letters."},
      {t:"WCAG forbids underlines anywhere on a page, including links", why:"WCAG doesn’t forbid underlines. Underlined links are common and helpful."}
    ]},
    {id:"d1u6-l6-x5", after:5, type:"mcq", fig:'<svg viewBox="0 0 340 126"><rect class="d-softf" x="10" y="10" width="140" height="5"/><rect class="d-softf" x="10" y="20" width="120" height="5"/><rect class="d-inkf" x="10" y="48" width="80" height="8"/><rect class="d-softf" x="10" y="76" width="140" height="5"/><rect class="d-softf" x="10" y="86" width="130" height="5"/><rect class="d-softf" x="190" y="10" width="140" height="5"/><rect class="d-softf" x="190" y="20" width="120" height="5"/><rect class="d-inkf" x="190" y="50" width="80" height="8"/><rect class="d-softf" x="190" y="64" width="140" height="5"/><rect class="d-softf" x="190" y="74" width="130" height="5"/><text x="80" y="116" text-anchor="middle" font-weight="bold">A</text><text x="260" y="116" text-anchor="middle" font-weight="bold">B</text></svg>', alt:"Two sketches of a heading between two paragraphs. In A, the heading has the same space above and below. In B, it has a large space above and a small space below.", q:"In which sketch does the heading clearly belong to the paragraph below it?", options:[
      {t:"A", why:"The space above and below the heading is the same, so you can’t tell which paragraph it belongs to."},
      {t:"B", ok:true, why:"There’s less space below the heading, so it clearly belongs to the text that follows."}
    ]},
    {id:"d1u6-l6-x6", after:5, type:"order", q:"Put these parts of a typical article in order from most to least prominent.", items:[
      {t:"Headline", why:"The headline is the biggest and boldest text on the page."},
      {t:"Standfirst", why:"The standfirst is smaller than the headline, but bigger or more striking than the body text."},
      {t:"Subheading", why:"A subheading is bold, but its size is close to the body text."},
      {t:"Body text", why:"Body text has a regular weight and a comfortable size for reading."},
      {t:"Caption", why:"A caption is small and often lighter than the body text."}
    ]},
    {id:"d1u6-l6-x7", after:8, type:"mcq", q:"An app screen needs a title, item names, item details and a button, but only three text sizes fit well. How can the designer still show four levels?", options:[
      {t:"Use weight and color, such as bold names and gray details", ok:true, why:"Weight, color and space can show different levels without a new size."},
      {t:"Add a fourth size that is 1 px different", why:"A step of 1 px is too small for people to see."},
      {t:"Put everything in capitals so that every line looks equally important", why:"If everything is in capitals, all the lines look the same and there are no levels."},
      {t:"Give up on hierarchy on small screens", why:"On a small screen, it’s even more important to show people where to look first."}
    ]},
    {id:"d1u6-l6-x8", after:10, type:"mcq", q:"On a booking screen, “Reserve” and “Cancel” look exactly the same. What is the best change?", options:[
      {t:"Make Reserve a strong button and Cancel a quiet link", ok:true, why:"“Reserve” is what most people want to do, so it should stand out. They can still find “Cancel”."},
      {t:"Remove Cancel", why:"People need a way out of the booking, so keep “Cancel” and make it less noticeable."},
      {t:"Make Cancel bigger than Reserve", why:"If “Cancel” is bigger, people may tap the wrong button."},
      {t:"Make both buttons red and much bigger than the rest of the screen", why:"Two big red buttons still compete with each other."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Style sheet for your writing", how:["Choose something you write often: reports, newsletters or worksheets.","Write down four or five styles (size, weight, color and space) and use only those."]},
     {t:"Fix the headings", how:["Open a document with headings.","Put more space above each heading than below it, and make all headings of one level identical."]},
     {t:"Reflect", how:["Which hierarchy tool do you use most? Which one could you use more?","Did any app you use show hierarchy well with few sizes?"]}
   ], proof:"Your marked-up article, a saved article page with six or fewer styles and a saved app screen with at most three sizes."},
   read:[{book:"gdppf", where:"Chapter 3, Section 3.3 “Compositional Principles — Strategies for Arranging Things Better”", note:"Optional. A review of hierarchy and contrast from Unit 3, now applied to type."}],
   sources:[
     {t:"Butterick’s Practical Typography: Headings", url:"https://practicaltypography.com/headings.html"},
     {t:"Graphic Design and Print Production Fundamentals, 3.3 Compositional Principles (BCcampus, CC BY 4.0)", url:"https://opentextbc.ca/graphicdesign/chapter/3-3-compositional-principles-strategies-for-arranging-things-better/"}
   ]
  },
  /* ===================== LESSON 7 · Lists, quotes, numbers and punctuation ===================== */
  {id:"d1u6-l7", title:"Lists, quotes, numbers and punctuation", minutes:85,
   hook:{q:"A café sign gives its opening hours as “9–5”. Which mark belongs between the numbers?", options:["An en dash (–)","A hyphen (-)","An em dash (—)"], answer:0,
     reveal:"**An en dash (–).** In careful typography, the en dash means “to” in ranges: 9–5, pages 10–14, Monday–Friday. The hyphen joins words, and the em dash marks a break in a sentence. Readers rarely name these marks, but they notice text that looks careless. This lesson covers the small marks, and the lists, quotations and numbers that use them."},
   goals:[
     "Use the hyphen, the en dash and the em dash correctly",
     "Use curly quotation marks and apostrophes, primes, and the quotation marks of other languages",
     "Set lists with hanging indents, and quotations as block quotes or pull quotes",
     "Choose number styles, align numbers, and write numbers and dates that every reader understands"
   ],
   learn:[
    {h:"Small marks, big difference", body:[
      {lead:"Straight quotes, double hyphens and badly aligned prices make a page look rushed, even when the layout is good."},
      "Most of these marks are easy to type once you know where they are:",
      {list:[
        "**On many phones,** touch and hold the hyphen key to get – (en dash) and — (em dash); on an iPhone you also get • (bullet). Touch and hold the quote key for curly quotes. If your keyboard looks different, look on its symbols page.",
        "**On a Mac:** [[kbd:Option]] + hyphen gives –, and [[kbd:Option]] + [[kbd:Shift]] + hyphen gives —.",
        "**On Windows:** press [[kbd:Win]] + [[kbd:.]] to open the emoji and symbol panel, and look under symbols. Word also changes two hyphens between words into a dash as you type.",
        "**Any device:** copy the mark from a page like this one and paste it."
      ]},
      "Many apps change straight quotes into curly ones as you type. Check that this setting is on. It is often called “smart quotes” or “smart punctuation”."
    ]},
    {h:"Hyphens and dashes", body:[
      {table:[["Mark","Use","Example"],["Hyphen -","Joins words; breaks a word at the end of a line","a well-known café; ice-cream truck"],["En dash –","Ranges and connections: “to” or “between”","9–5; pages 10–14; the Lagos–Accra flight"],["Em dash —","A strong break in a sentence","The market — rain or shine — opens at eight."],["Minus sign −","Math","−5 °C"]]},
      "Style guides differ on spaces. Many US guides put the em dash **without** spaces (“rain or shine—opens”). Many UK and European guides use a spaced en dash instead (“rain or shine – opens”). Some publishers, including many news organizations, put spaces around the em dash, as in the example above. Choose one style and use it everywhere in a document.",
      {tip:"Don’t type two hyphens (--) for a dash. Use the real mark, or a comma, colon or parentheses."}
    ]},
    {h:"Quotes, apostrophes and primes", body:[
      "Typewriters had one straight quote key (\") because they had little room. Printed text uses **curly** quotation marks: “ ” for quotes, and ’ for apostrophes. Apps call them [[smart-quote|smart quotes]].",
      {list:[
        "**Apostrophe:** always the closing shape ’, as in it’s, Kofi’s, ’90s. A common mistake is ‘90s, with the opening shape.",
        "**Primes** are a different mark: ′ for feet and minutes, ″ for inches and seconds: 5′ 9″. Many fonts lack primes, so Butterick recommends straight quotes as the reliable stand-in; curly quotes are wrong here."
      ]},
      {h:"Other languages, other quotation marks"},
      {table:[["Language","Quotation marks"],["English","“text” and ‘text’"],["German","„Text“"],["French","« texte », with small spaces inside"],["Japanese","「テキスト」 and 『テキスト』"],["Chinese","“文字” in mainland China; 「文字」 in Taiwan and Hong Kong"]]},
      "Use the marks of the language you are setting, even inside an English design. A French quotation in a bilingual menu takes « ».",
      {fig:'<svg viewBox="0 0 340 120"><text x="10" y="24" font-weight="bold">Straight</text><text transform="translate(10 66) scale(2)">"It\'s 5\'9"."</text><text x="180" y="24" font-weight="bold">Typographic</text><text transform="translate(180 66) scale(2)">“It’s 5′9″.”</text><text class="s" x="10" y="100">typewriter marks</text><text class="s" x="180" y="100">curly marks and primes</text></svg>', alt:"The same short quote twice. On the left, with straight typewriter quotes and straight marks for feet and inches. On the right, with curly quotation marks, a curly apostrophe, and prime marks for feet and inches.", cap:"Typewriter marks and typographic marks."}
    ]},
    {h:"Type the marks yourself", body:[
      {h:"Your turn 1"},
      "Use the notes app on your phone, or any writing app. Type these three lines **exactly**, with the right marks. Don’t copy and paste.",
      {ex:"Open Monday–Friday, 9–5\n“Bring your own cup,” says Amara. “It’s free.”\nThe path is well-known — and it’s only 2 km.", label:"Type these lines"},
      {ol:[
        "Type the three lines. Use the en dash in the ranges, curly quotes, curly apostrophes, the hyphen in “well-known” and the em dash.",
        "Zoom in and check every mark against the lines above.",
        "Note which marks were hard to find on your keyboard, and how you found them."
      ]},
      "A checklist of marks is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**Checklist for Your turn 1.** Your lines should contain:",
      {list:[
        "two **en dashes** (–), in “Monday–Friday” and “9–5”, with no spaces;",
        "four **curly quotation marks**: an opening mark (“) before Bring and before It’s, and a closing mark (”) after the comma in cup, and after the period in free;",
        "two **apostrophes** ’ in “It’s” and “it’s”, the closing shape;",
        "one **hyphen** in “well-known”;",
        "one **em dash** (—), here with spaces around it, as printed above."
      ]},
      "If your quotes came out straight, turn on “Smart Punctuation” or “smart quotes” in your keyboard or app settings, or touch and hold the quote key. Many people find the dashes hardest at first; after a week, it becomes a habit."
    ]},
    {h:"Lists", body:[
      "Lists help readers scan steps, items and choices. Set them so the **text** lines up, not only the bullets.",
      {fig:'<svg viewBox="0 0 340 146"><circle class="d-inkf" cx="16" cy="18" r="3"/><rect class="d-softf" x="26" y="15" width="124" height="6"/><rect class="d-softf" x="10" y="27" width="110" height="6"/><circle class="d-inkf" cx="16" cy="45" r="3"/><rect class="d-softf" x="26" y="42" width="124" height="6"/><rect class="d-softf" x="10" y="54" width="80" height="6"/><circle class="d-inkf" cx="196" cy="18" r="3"/><rect class="d-softf" x="206" y="15" width="124" height="6"/><rect class="d-softf" x="206" y="27" width="104" height="6"/><circle class="d-inkf" cx="196" cy="45" r="3"/><rect class="d-softf" x="206" y="42" width="124" height="6"/><rect class="d-softf" x="206" y="54" width="74" height="6"/><path class="d-rose" d="M204 10 V64" stroke-width="1.5" stroke-dasharray="3 3"/><text x="80" y="94" text-anchor="middle" font-weight="bold">Wrapped under the bullet</text><text class="s" x="80" y="112" text-anchor="middle">items blur together</text><text x="260" y="94" text-anchor="middle" font-weight="bold">Hanging indent</text><text class="s" x="260" y="112" text-anchor="middle">text lines up; bullets hang</text></svg>', alt:"Two short bulleted lists of two items, each item two lines long. On the left, the second line of each item wraps back under the bullet, so the items blur together. On the right, the second line lines up with the text of the first line, leaving the bullets hanging out to the left, with a dashed line showing the shared text edge.", cap:"A hanging indent keeps each item’s text on one edge."},
      {list:[
        "Use a **[[hanging-indent|hanging indent]]**: wrapped lines start under the first word, not under the bullet.",
        "Use **bullets** when order doesn’t matter, and **numbers** when it does: steps, rankings, instructions.",
        "Write items in the **same grammatical form**: all start with a verb, or all are short nouns.",
        "Keep the space between items small, and more space before and after the whole list.",
        "Avoid more than two levels of nested lists. Deep nesting is hard to follow, especially on phones."
      ]}
    ]},
    {h:"Quotations on the page", body:[
      {list:[
        "A **[[block-quote|block quote]]** sets a long quotation apart as its own paragraph, usually indented or with a thin line beside it. It doesn’t need quotation marks, because the setting already shows it is a quote.",
        "A **[[pull-quote|pull quote]]** repeats a short, striking line from the article in large type, to catch the eye. It is display type, not a new quote, so take it word for word from the text."
      ]},
      "In big quotes, **[[hanging-punctuation|hanging punctuation]]** helps: the opening quotation mark is placed outside the text edge, so the letters line up with the text above and below.",
      {fig:'<svg viewBox="0 0 340 128"><path class="d-rose" d="M30 8 V112 M200 8 V112" stroke-width="1.5" stroke-dasharray="3 3"/><text transform="translate(30 40) scale(1.6)">“People come</text><text transform="translate(30 68) scale(1.6)">for a tool.”</text><text x="30" y="98" class="s">quote mark inside: letters</text><text x="30" y="112" class="s">don’t line up</text><text transform="translate(190 40) scale(1.6)">“People come</text><text transform="translate(200 68) scale(1.6)">for a tool.”</text><text x="200" y="98" class="s">quote mark hangs: the</text><text x="200" y="112" class="s">letters line up</text></svg>', alt:"The quote People come for a tool, twice, with a dashed line showing the text edge. On the left, the opening quote mark starts at the edge, so the P is to the right of the f below it. On the right, the quote mark hangs outside the edge, so the P and the f line up.", cap:"Hanging punctuation in a pull quote."}
    ]},
    {h:"Numbers", body:[
      "Fonts often have more than one style of digits:",
      {list:[
        "**[[lining-figures|Lining figures]]** all have the height of capitals: 1234567890. They suit tables, prices and text in capitals.",
        "**[[oldstyle-figures|Oldstyle figures]]** go up and down like lowercase letters. They blend into book text. Some typefaces use them by default.",
        "**[[tabular-figures|Tabular figures]]** all have the same width, so columns of numbers line up. **Proportional figures** have different widths; they look better in sentences."
      ]},
      {fig:'<svg viewBox="0 0 340 128"><text x="10" y="18" font-weight="bold">Proportional</text><text x="20" y="44">111.10</text><text x="20" y="66">808.85</text><text x="20" y="88">47.15</text><text x="180" y="18" font-weight="bold">Tabular, flush right</text><text x="300" y="44" text-anchor="end" font-family="mono">111.10</text><text x="300" y="66" text-anchor="end" font-family="mono">808.85</text><text x="300" y="88" text-anchor="end" font-family="mono">47.15</text><text class="s" x="10" y="118">ragged decimal points</text><text class="s" x="180" y="118">digits and points line up</text></svg>', alt:"Two columns of three prices. On the left, proportional digits set flush left: the decimal points don’t line up. On the right, equal-width digits set flush right: digits and decimal points line up.", cap:"Numbers in a column: same-width digits, set flush right."},
      "Set numbers in a column **flush right**, or on the decimal point, so ones line up under ones. In apps that offer it, choose tabular figures for tables. Some apps call this setting “tabular” or “monospaced numbers”."
    ]},
    {h:"Numbers that every reader understands", body:[
      "Number styles differ between countries. A design for an international audience should be clear to all of them.",
      {table:[["Where","One million two hundred thirty-four thousand, and a half"],["US, UK, Japan, China","1,234,000.5"],["Germany, Brazil, Indonesia","1.234.000,5"],["France","1 234 000,5"],["India (grouped in lakhs and crores)","12,34,000.5"]]},
      {list:[
        "**Dates:** 03/04/2027 means March 4 in the US and 3 April in most other countries. Write the month as a word: “4 March 2027” or “March 4, 2027”.",
        "**Units:** keep a number and its unit on one line with a [[non-breaking-space|non-breaking space]]: 10 km, 25 °C, 3 kg.",
        "**Times:** “18:30” is clear in most countries; “6:30 p.m.” is clearer in the US. Choose for your audience."
      ]}
    ]},
    {h:"A price list", body:[
      {h:"Your turn 2"},
      {lab:"design", tool:"poster", task:"d1u6-l7-s1", start:"poster-blank", textLabel:"Your brief", t:"Your turn 2: a café price list",
       prompt:"Make an A4 price list for a community café. Use the right dashes and quotation marks, set the prices so they line up, and write the opening hours clearly. Then save.",
       text:"**A café price list.**\n\nImagine the Corner Café, run by volunteers. Make an A4 price list to put on its counter.\n\n**Title:** The Corner Café\n**Drinks:** Coffee 2.50 · Tea 1.80 · Hot chocolate 2.90 · Fresh lemonade 3.20\n**Food:** Soup of the day 4.50 · Cheese sandwich 3.75 · Fruit cake 2.20 · Sweet potato pie 12.00 (whole pie)\n**Hours:** Monday to Friday, 8 a.m. to 3 p.m.\n**Quote at the bottom:** It’s not about the coffee — it’s about the company. (from a regular customer)\n\n**Rules:**\n- Put the item names in one text block and the prices in another block to its right, set **flush right**, so the prices line up. Choosing **Red Hat Mono** for the prices makes every digit the same width.\n- Use an en dash for the hours: Monday–Friday, 8 a.m.–3 p.m.\n- Use curly quotation marks around the quote, a curly apostrophe in “It’s”, and an em dash.\n- Add a currency symbol if you like, but use it the same way for every price.\n- For an italic quote, check **Italic**. Most of the lab’s typefaces have a true italic; **EB Garamond** has a warm, bookish one that suits a quote.",
       rubric:["Item names and prices line up row by row","The prices are flush right, so the decimal points line up","The hours use en dashes for both ranges","The quote has curly quotation marks, a curly apostrophe and an em dash","Every price is written in the same format","I saved my price list"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Title: “The Corner Café”, 36 pt, bold.\nTwo groups with small labels in tracked capitals: DRINKS and FOOD.\nItem names: 14 pt Open Sans, flush left, line height 1.8, in a block 300 pt wide.\nPrices: 14 pt Red Hat Mono, flush right, same line height, in a block ending at the right margin: $2.50, $1.80, $2.90, $3.20 / $4.50, $3.75, $2.20, $12.00.\nHours: “Monday–Friday, 8 a.m.–3 p.m.”\nAt the bottom, in EB Garamond 16 pt with **Italic** checked: “It’s not about the coffee — it’s about the company.”\nUnder it, in 11 pt Open Sans, not italic: “A regular customer”.", label:"Model answer to Your turn 2"},
      "Because the two blocks have the same size and line height, each price stays on the same line as its item. Flush right with equal-width digits makes the decimal points line up, even for $12.00. If your rows drifted apart, check that both blocks have exactly the same size and line height."
    ]},
    {h:"A recipe card", body:[
      {h:"Your turn 3"},
      "Set a short recipe on paper, in a notes app or in any writing app. Use a recipe you know, or this one.",
      {ex:"Lentil soup (serves 4)\nIngredients: 200 g red lentils, 1 onion, 2 carrots, 1 litre vegetable stock, 1 teaspoon cumin, salt\nSteps: chop the onion and carrots; fry them for 5 to 8 minutes; add the lentils, stock and cumin; simmer for 20 to 25 minutes; add salt to taste", label:"A recipe to set"},
      {ol:[
        "Put the ingredients in a **bulleted** list and the steps in a **numbered** list.",
        "Start every step with a verb. Use the same form for every ingredient: amount, unit, name.",
        "Use en dashes for the time ranges, and keep each number with its unit.",
        "If you can, use a hanging indent so wrapped lines line up with the text. Photograph or screenshot the result."
      ]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Lentil soup\nServes 4\n\nIngredients\n• 200 g red lentils\n• 1 onion\n• 2 carrots\n• 1 liter vegetable stock\n• 1 teaspoon cumin\n• Salt\n\nSteps\n1. Chop the onion and the carrots.\n2. Fry them for 5–8 minutes.\n3. Add the lentils, stock and cumin.\n4. Simmer for 20–25 minutes.\n5. Add salt to taste.", label:"Model answer to Your turn 3"},
      "The ingredients are a bulleted list because their order doesn’t matter; the steps are numbered because it does. Every step starts with a verb. The time ranges use en dashes, and “200 g” and “5–8 minutes” stay together. The model spells “liter” the US way; the recipe in the task used the UK spelling, “litre”. Either is fine, if you use one style throughout."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Straight quotes and apostrophes in printed text","Curly marks: “ ” and ’"],["A hyphen or two hyphens for a range or a break","En dash for ranges, em dash for breaks"],["Wrapped list lines under the bullet","A hanging indent"],["Prices in a column set flush left","Flush right, with tabular figures if possible"],["Dates like 03/04 for an international audience","Write the month as a word"]]}
    ]},
    {h:"Key words", body:[
      {terms:["en-dash","em-dash","prime-mark","smart-quote","hanging-indent"]}
    ]},
    {h:"More key words", body:[
      {terms:["block-quote","pull-quote","hanging-punctuation","lining-figures","oldstyle-figures","tabular-figures"]},
      "Read more: [Hyphens and dashes](https://practicaltypography.com/hyphens-and-dashes.html) and [Straight and curly quotes](https://practicaltypography.com/straight-and-curly-quotes.html) in Butterick’s Practical Typography."
    ]}
   ],
   try:[
    {id:"d1u6-l7-x1", after:1, type:"match", q:"Match each mark to its use.", pairs:[
      ["Hyphen","Joins words, as in “well-known”","The hyphen is the shortest of these marks. It joins two words into one."],
      ["En dash","Ranges, as in “pages 10–14”","In a range, you can read the en dash as “to”."],
      ["Em dash","A strong break in a sentence","The em dash is the longest dash, so it makes a strong break."],
      ["Minus sign","Math, as in “−5 °C”","The minus sign and the hyphen are two different marks, even though they look alike."]
    ]},
    {id:"d1u6-l7-x2", after:2, type:"spot", q:"Tap the marks that are wrong in this printed sign.", ask:"wrong mark", parts:["Open ", {t:"Mon-Fri", flag:true, why:"The days are a range, so you need an en dash: Mon–Fri."}, ", ", {t:"2–4", flag:false, why:"The times are a range, so the en dash is right."}, " p.m. · ", {t:"‘90s", flag:true, why:"The apostrophe stands for the missing digits, so it needs the closing shape: ’90s."}, " music night · ", {t:"\"Free\"", flag:true, why:"These are straight quotes from a typewriter. Printed text needs curly ones: “Free”."}, " entry · ", {t:"Kofi’s", flag:false, why:"The apostrophe in “Kofi’s” is curly, so it’s set correctly."}, " band"]},
    {id:"d1u6-l7-x3", after:2, type:"mcq", q:"A bilingual menu quotes a French chef inside an English design. Which quotation marks suit the French quote?", options:[
      {t:"« »", ok:true, why:"French uses these marks, called guillemets, with small spaces inside."},
      {t:"„ “", why:"These are the quotation marks used in German."},
      {t:"「 」", why:"These marks are used in Japanese, and in Chinese in Taiwan and Hong Kong."},
      {t:"\" \"", why:"Straight quotes come from the typewriter, and that’s true in every language."}
    ]},
    {id:"d1u6-l7-x4", after:5, type:"mcq", fig:'<svg viewBox="0 0 340 120"><circle class="d-inkf" cx="16" cy="18" r="3"/><rect class="d-softf" x="26" y="15" width="124" height="6"/><rect class="d-softf" x="10" y="27" width="110" height="6"/><circle class="d-inkf" cx="16" cy="45" r="3"/><rect class="d-softf" x="26" y="42" width="124" height="6"/><rect class="d-softf" x="10" y="54" width="80" height="6"/><circle class="d-inkf" cx="196" cy="18" r="3"/><rect class="d-softf" x="206" y="15" width="124" height="6"/><rect class="d-softf" x="206" y="27" width="104" height="6"/><circle class="d-inkf" cx="196" cy="45" r="3"/><rect class="d-softf" x="206" y="42" width="124" height="6"/><rect class="d-softf" x="206" y="54" width="74" height="6"/><text x="80" y="96" text-anchor="middle" font-weight="bold">B</text><text x="260" y="96" text-anchor="middle" font-weight="bold">A</text></svg>', alt:"Two bulleted lists. In B, wrapped lines go back under the bullets. In A, wrapped lines line up with the text after the bullets.", q:"Which list uses a hanging indent?", options:[
      {t:"A", ok:true, why:"In A, all the lines of text start at the same place and the bullets hang to the left."},
      {t:"B", why:"In B, the second line of an item starts under the bullet."}
    ]},
    {id:"d1u6-l7-x5", after:5, type:"sort", q:"Bullets or numbers?", buckets:["Bulleted list","Numbered list"], items:[
      {t:"Steps to reset a router", b:1, why:"You have to follow the steps in the right order."},
      {t:"Things to bring to a picnic", b:0, why:"You can pack the things for a picnic in any order."},
      {t:"The top five films of the year, ranked", b:1, why:"A ranking has a first place, a second place and so on."},
      {t:"Features of a phone plan", b:0, why:"You can list the features of a phone plan in any order."},
      {t:"Directions from the station to the hall", b:1, why:"You follow directions one after the other, so the order matters."}
    ]},
    {id:"d1u6-l7-x6", after:6, type:"mcq", q:"What is the difference between a block quote and a pull quote?", options:[
      {t:"A block quote sets a long quote apart; a pull quote repeats a short line in big type", ok:true, why:"A block quote shows the words of a source. A pull quote is display type that catches the reader’s eye."},
      {t:"They are two names for the same thing", why:"A block quote and a pull quote are used for different things."},
      {t:"A pull quote is always longer than a block quote, and it is always placed at the end of the article", why:"A pull quote is short, and you can put it anywhere in the layout."},
      {t:"A block quote must use straight quotation marks", why:"A block quote is already set apart, so it usually needs no quotation marks."}
    ]},
    {id:"d1u6-l7-x7", after:8, type:"mcq", q:"A shopper in Germany sees the price “1.500” on a website made in the US. What might a German reader think it means?", options:[
      {t:"One thousand five hundred", ok:true, why:"In Germany, a period separates the thousands, and a comma is the decimal mark."},
      {t:"One and a half", why:"A US reader would read 1.500 as one and a half, but a German reader uses the period differently."},
      {t:"Fifteen", why:"No common number format would make this fifteen."},
      {t:"An error the site makes on purpose", why:"The site isn’t wrong on purpose. Countries write numbers in different ways."}
    ]},
    {id:"d1u6-l7-x8", after:8, type:"mcq", q:"A poster for an international conference gives the date as 07/08/2027. What is the clearest fix?", options:[
      {t:"Write the month as a word: 7 August 2027 or July 8, 2027", ok:true, why:"When the month is a word, nobody can mix it up with the day."},
      {t:"Use 07.08.27", why:"People still can’t tell if the day or the month comes first."},
      {t:"Use a bigger and bolder font for the date so that nobody misreads it", why:"People can see the date well, but they still don’t know which number is the month."},
      {t:"Add a hyphen: 07-08-2027", why:"With hyphens, readers still can’t tell the day from the month."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Punctuation clean-up", how:["Open a document or sign you made.","Fix straight quotes, dashes in ranges and apostrophes. Use one dash style throughout."]},
     {t:"Number check", how:["Find a price list, schedule or table you use.","Do the numbers line up? Are dates clear for someone from another country?"]},
     {t:"Reflect", how:["Which mark was hardest to find on your keyboard?","Which number format is normal where you live?"]}
   ], proof:"Three lines typed with the right marks, a saved price list with aligned prices and a recipe card with two kinds of list."},
   sources:[
     {t:"Butterick’s Practical Typography: Hyphens and dashes", url:"https://practicaltypography.com/hyphens-and-dashes.html"},
     {t:"Butterick’s Practical Typography: Straight and curly quotes", url:"https://practicaltypography.com/straight-and-curly-quotes.html"},
     {t:"W3C Internationalization: Requirements for Japanese Text Layout", url:"https://www.w3.org/TR/jlreq/"}
   ]
  },
  /* ===================== LESSON 8 · Type on screens ===================== */
  {id:"d1u6-l8",
  read: [{book:"mdn", where:"Chapter 6, section 6.4 “Web fonts”", note:"How a website loads its own fonts. It helps if you know a little CSS."}], title:"Type on screens", minutes:70,
   hook:{q:"In a lit room, which do people usually read more accurately: dark text on a light background, or light text on a dark background?", options:["Dark text on a light background","Light text on a dark background","There is no difference"], answer:0,
     reveal:"**Dark on light.** In a 2013 study, Cosima Piepenbrock and colleagues found that both younger and older adults did better at proofreading, and at a test of seeing small symbols, with dark text on a light background. That doesn’t make dark mode wrong: many people prefer it, especially in dim rooms, and some need it. It means you should design type that works well in both. This lesson is about type on screens."},
   goals:[
     "Explain how screens draw letters, and why thin, small text suffers",
     "Design text that still works when readers make it bigger",
     "Tell system fonts from web fonts, and plan for fallbacks",
     "Set type for phones and wide screens, in light and dark mode"
   ],
   learn:[
    {h:"How screens draw letters", body:[
      {lead:"On paper, a letter’s edge is as sharp as the ink. On a screen, every letter is built from tiny squares of light."},
      "A screen is a grid of [[pixel|pixels]]. To draw a letter, the device decides which pixels to light. Curves and thin strokes that fall between pixels are drawn with in-between shades of gray, a technique called **smoothing** (or anti-aliasing). It makes edges look smooth, but slightly soft.",
      {fig:'<svg viewBox="0 0 340 176"><g><rect class="d-panel" x="20" y="10" width="126" height="126" stroke-width="1"/><path class="d-soft" d="M38 10 V136 M56 10 V136 M74 10 V136 M92 10 V136 M110 10 V136 M128 10 V136 M20 28 H146 M20 46 H146 M20 64 H146 M20 82 H146 M20 100 H146 M20 118 H146" stroke-width="0.8"/><rect class="d-inkf" x="56" y="28" width="54" height="18"/><rect class="d-inkf" x="38" y="46" width="18" height="54"/><rect class="d-inkf" x="110" y="46" width="18" height="54"/><rect class="d-inkf" x="56" y="100" width="54" height="18"/><rect class="d-softf" x="38" y="28" width="18" height="18"/><rect class="d-softf" x="110" y="28" width="18" height="18"/><rect class="d-softf" x="38" y="100" width="18" height="18"/><rect class="d-softf" x="110" y="100" width="18" height="18"/></g><circle class="d-ink" cx="258" cy="73" r="40" stroke-width="16" fill="none"/><text x="83" y="158" text-anchor="middle" font-weight="bold">Few pixels</text><text class="s" x="83" y="174" text-anchor="middle">blocky, gray corners</text><text x="258" y="158" text-anchor="middle" font-weight="bold">Many pixels</text><text class="s" x="258" y="174" text-anchor="middle">smooth curves</text></svg>', alt:"On the left, a ring drawn on a coarse grid of 7 by 7 squares: dark squares make a blocky ring, with gray squares in the corners to soften it. On the right, the same ring drawn smoothly, as it looks with many small pixels.", cap:"The same letter shape with few and with many pixels."},
      "Modern phones have so many pixels per inch (a high **[[pixel-density|pixel density]]**) that letters look almost as sharp as print. Many computer monitors, projectors and older phones have fewer. On those, two kinds of text suffer most: **small** text, and **thin** weights. A light weight at 12 px can almost disappear.",
      {tip:"For body text on screens, avoid very thin weights. Keep light and thin weights for large headings."}
    ]},
    {h:"Sizes that follow the reader", body:[
      "On paper, the designer decides the size. On screens, the **reader** can change it:",
      {list:[
        "**Phones** have a text size setting. On an iPhone, it is in Settings, under Display & Brightness (Text Size) and under Accessibility (Larger Text). On Android phones, look in Settings under Display or Accessibility, often as “Font size” or “Display size and text”. Names vary between phone makers and versions.",
        "**Browsers** can zoom pages and have a default text size, usually 16 px.",
        "**Reading modes** in browsers and apps can change the typeface, size and spacing completely."
      ]},
      "So a screen design must survive bigger text. Boxes must grow with their text instead of cutting it off. Web pages should set sizes in relative units such as [[rem|rem]], which follow the reader’s setting; the CSS units are covered in Making with Code. WCAG asks that text can be made twice as big without losing content (lesson 12).",
      {fig:'<svg viewBox="0 0 340 150"><rect class="d-gold" x="10" y="20" width="140" height="40" rx="8" stroke-width="2"/><text x="80" y="46" text-anchor="middle">Book a table</text><rect class="d-gold" x="190" y="20" width="140" height="40" rx="8" stroke-width="2"/><text transform="translate(260 49) scale(1.5)" text-anchor="middle">Book a tab</text><text x="80" y="86" text-anchor="middle" font-weight="bold">Default text size</text><text x="260" y="86" text-anchor="middle" font-weight="bold">Larger text, fixed box</text><text class="s" x="260" y="104" text-anchor="middle">the words are cut off</text><text class="s" x="170" y="136" text-anchor="middle">A box with a fixed height and width can’t grow with its text.</text></svg>', alt:"Two buttons. On the left, a button reads Book a table at the default text size. On the right, the same fixed-size button with larger text, where the words are cut off at the edge and read Book a tab.", cap:"Fixed boxes break when readers make text bigger."}
    ]},
    {h:"System fonts and web fonts", body:[
      "A screen can only show a typeface it has. There are two ways to get one:",
      {list:[
        "**[[system-font|System fonts]]** are already on the device. Apple devices use San Francisco, many Android phones use Roboto, and Windows uses Segoe UI. They load instantly, cover many languages and are tuned for their screens.",
        "**[[web-font|Web fonts]]** are downloaded with a web page. They give you any typeface you are allowed to use (Unit 5 covers font licenses), but each file adds loading time, and big writing systems need big files."
      ]},
      "If a web font is slow or missing, the browser uses the next font in its [[font-stack|font stack]]. Plan that fallback: choose a system font with similar width and x-height, so the layout doesn’t jump when the web font arrives. A [[variable-font|variable font]] puts many weights in one file, which can save downloads."
    ]},
    {h:"Make your phone’s text bigger", body:[
      {h:"Your turn 1"},
      "Test real apps the way many readers use them. You need your phone.",
      {ol:[
        "Open your phone’s text size setting (see the part above). Note the current setting, so you can put it back.",
        "Set text to the **largest** size, not counting extra accessibility sizes if your phone has them.",
        "Open three apps you use: for example, messages, a news app and a shopping or banking app.",
        "In each, look for problems: words cut off, text overlapping, buttons too small for their labels, or text that didn’t grow at all.",
        "Take a screenshot of the best and the worst app. Then put your setting back."
      ]},
      "What you might find is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**What you might find in Your turn 1.**",
      {list:[
        "Apps made by the phone’s maker usually handle bigger text well: lists get taller, and lines wrap.",
        "Some apps **don’t grow at all**. Their text is fixed, which is hard for readers who need it bigger.",
        "Some apps grow but **break**: labels are cut off with “…”, buttons overlap, or text runs off the screen.",
        "Pictures with text in them never grow. That is one reason WCAG asks for real text instead of images of text."
      ]},
      "The best apps were designed with bigger text in mind from the start: boxes grow, lines wrap, and nothing important depends on one exact size."
    ]},
    {h:"Light mode, dark mode and weight", body:[
      "Most phones and computers now offer a dark mode, and many readers use it. Good screen type works in both:",
      {list:[
        "**Check contrast in both modes.** WCAG asks for at least 4.5 : 1 for body text (Unit 4). Gray text that passes on white can fail on dark gray.",
        "**Watch the weight.** Light text on a dark background tends to look heavier and brighter. Many designers use a slightly lighter weight or an off-white color in dark mode.",
        "**Avoid long text in light-on-dark** when you control the setting, such as on a printed poster or a slide with a lot of reading. Research found dark on light easier to read in lit conditions.",
        "**Respect the reader’s choice** on screens: if your app or site offers dark mode, design it as carefully as light mode."
      ]},
      {key:"Design screen type for the reader’s settings, not only for your own screen."}
    ]},
    {h:"Type for small and wide screens", body:[
      "The same text often appears on a phone and on a computer. Change more than the size:",
      {table:[["","Phone","Wide screen"],["Body size","16–18 px","16–20 px"],["Type scale ratio","Small, about 1.2","Bigger, 1.25–1.333"],["Measure","Full width, about 35–45 characters","Limited column, about 60–75"],["Line height","About 1.5","About 1.5, more for long lines"]]},
      "Headings shrink more than body text on phones. A 48 px title that looks fine on a computer breaks into five lines on a phone and pushes the article off the first screen. Using a smaller ratio on phones keeps the order clear without giant headings. Unit 7 shows how whole layouts change between screens."
    ]},
    {h:"Set type for a phone and a computer", body:[
      {h:"Your turn 2"},
      {lab:"design", tool:"type", task:"d1u6-l8-s1", textLabel:"Your brief", t:"Your turn 2: phone and computer settings",
       prompt:"In the Type tester, set the sample paragraph as if for a phone, then as if for a wide computer screen. Write down the size, line height and line length for each, with the characters per line.",
       text:"**Phone and computer settings.**\n\n**On a phone, turn it sideways for this task.** Held upright, the tester is narrower than 340 px (it shows “(… fits here)”), so neither setting fits.\n\nIn the Type Studio, tap **Type tester**. Choose a typeface for reading, such as **Open Sans** or **Inter**.\n\n**Phone:** set **Line length** to about 340 px, the width of text on many phones. Choose a **Size** and **Line height** that read comfortably. Note the characters per line.\n\n**Computer:** set **Line length** to about 600–700 px. Adjust **Size** and **Line height** so it reads comfortably and the meter is green.\n\n**Then:** set the weight to the thinnest the typeface allows, at size 14. Is it still comfortable? Put it back to regular.\n\nWrite down both settings.",
       rubric:["I set a phone version and wrote down size, line height and characters per line","I set a computer version with the meter in the green range","I accepted shorter lines on the phone instead of making the text smaller","I tried a thin weight at a small size and saw why it is risky"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Phone: Open Sans, 17 px, line height 1.5, line length 340 px: about 38 characters per line.\nComputer: Open Sans, 18 px, line height 1.55, line length 640 px: about 68 characters per line.\nLightest weight (300 in Open Sans) at 14 px: the strokes look thinner and paler, and a long paragraph takes a little more effort. Typefaces with weights of 100 or 200 get much worse.", label:"Model answer to Your turn 2"},
      "The phone version has short lines, and that is fine. Making the text smaller to reach 45 characters would hurt more than the short lines do. On the computer, the column is limited so the line stays comfortable. The thin weight shows why screen body text is usually regular or a little heavier."
    ]},
    {h:"A screen that survives bigger text", body:[
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u6-l8-s2", start:"app-screen", textLabel:"Your brief", t:"Your turn 3: design for larger text",
       prompt:"The lab opens a phone screen for booking a table. Imagine a reader has set their phone to larger text. Make every text about a third bigger, then fix the layout so nothing is cut off or overlapping. Then save.",
       text:"**Design for larger text.**\n\nThe lab opens a phone screen (390 × 844 px) for booking a table.\n\n1. Note the size of each text block. Multiply each by about 1.33 (so 15 px becomes 20 px) and set the new sizes.\n2. Look for problems: text cut off, blocks overlapping, buttons too small for their labels. The lab warns you when a word is wider than its block.\n3. Fix them: make blocks taller or wider, move blocks down, and break long lines into two.\n4. Make sure no body text is smaller than 16 px, and no text uses a thin weight below 20 px.\n5. Check the contrast of every text block under **Color**. Three start below 4.5 : 1: the details line, “Cancel” and “Reserve”. “Reserve” is on a gray pill: a tap on the button selects the pill, so you can change its fill under **Color**. Tap it again, or use **✎ Edit text: “Reserve”**, to change the label. Save.",
       rubric:["Every text block is about a third bigger than before","Nothing is cut off, and no blocks overlap","The Reserve button still fits its label","No body text is smaller than 16 px, and no thin weights are used for small text","Every text has a contrast of at least 4.5 : 1","I saved my screen"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Restaurant name: 20 → 27 px, still one line.\nDetails line: 14 → 19 px, now wraps to three lines; the block below moved down by 26 px.\nBooking details: 15 → 20 px, line height 1.6; the group is taller, so the Reserve button moved down.\nTitle “Book a table”: 22 → 29 px, still fits in the dark top bar.\nReserve: 16 → 21 px, white, semibold; the pill is 64 px tall instead of 52, filled with dark green #1F6F5C (6.02 : 1).\nCancel: 14 → 19 px.\nDetails line and Cancel: gray #595959 (7.00 : 1) instead of the paler grays they started with.\nThe screen no longer fits without scrolling, so the picture at the top was made 40 px shorter.", label:"Model answer to Your turn 3"},
      "With bigger text, the screen got longer. That is normal: real apps scroll. What matters is that nothing is cut off and the most important action, Reserve, is still easy to find and to tap. Designs that work at large text sizes usually work better for everyone."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Designing only at your own phone’s text size","Test at the largest text setting too"],["Fixed-height boxes and buttons","Let boxes grow with their text"],["Thin weights for small screen text","Regular or medium weights for body text"],["Checking contrast only in light mode","Check both modes"],["The same huge headings on phones and computers","A smaller scale ratio on phones"]]}
    ]},
    {h:"Key words", body:[
      {terms:["pixel","pixel-density","system-font","web-font","font-stack"]}
    ]},
    {h:"More key words", body:[
      {terms:["variable-font","rem","display-polarity"]},
      "Read more: [Responsive web design](https://practicaltypography.com/responsive-web-design.html) in Butterick’s Practical Typography."
    ]}
   ],
   try:[
    {id:"d1u6-l8-x1", after:0, type:"mcq", q:"Which text is most likely to become hard to read on a low-density screen, such as an old projector?", options:[
      {t:"A thin weight at 12 px", ok:true, why:"Thin strokes in small text fall between the pixels, so they look faint."},
      {t:"A bold heading at 40 px", why:"Big, heavy text still looks clear when the pixels are large."},
      {t:"Regular body text at 18 px", why:"Text with a regular weight and a good size usually stays readable."},
      {t:"A medium-weight label at 24 px", why:"At 24 px, a medium weight is strong enough to stay readable."}
    ]},
    {id:"d1u6-l8-x2", after:1, type:"mcq", fig:'<svg viewBox="0 0 340 110"><rect class="d-gold" x="10" y="14" width="140" height="40" rx="8" stroke-width="2"/><text transform="translate(80 43) scale(1.5)" text-anchor="middle">Sign up fr</text><rect class="d-gold" x="190" y="10" width="140" height="64" rx="8" stroke-width="2"/><text transform="translate(260 38) scale(1.5)" text-anchor="middle">Sign up for</text><text transform="translate(260 62) scale(1.5)" text-anchor="middle">free</text><text x="80" y="98" text-anchor="middle" font-weight="bold">A</text><text x="260" y="98" text-anchor="middle" font-weight="bold">B</text></svg>', alt:"Two buttons with large text. In A, the button keeps its fixed size and the words are cut off: Sign up fr. In B, the button grew taller and the label wraps onto two lines: Sign up for free.", q:"A reader has set their phone to larger text. Which button was designed well?", options:[
      {t:"A", why:"The box in A can’t grow, so it cuts off the words."},
      {t:"B", ok:true, why:"The box in B grows and the label goes onto a second line, so you can read all of it."}
    ]},
    {id:"d1u6-l8-x3", after:2, type:"match", q:"Match each term to its description.", pairs:[
      ["System font","Already on the device, loads instantly","San Francisco, Roboto and Segoe UI are system fonts."],
      ["Web font","Downloaded with a page","The browser has to load a web font first, so the page takes longer."],
      ["Font stack","A list of fonts to try in order","The browser goes through the list and uses the first font it can find."],
      ["Variable font","Many weights in one file","One file for many weights can mean fewer downloads."]
    ]},
    {id:"d1u6-l8-x4", after:2, type:"mcq", q:"A website’s web font loads slowly. For a moment, the text appears in a fallback font, then jumps when the web font arrives. How can the designer reduce the jump?", options:[
      {t:"Choose a fallback system font with a similar width and x-height", ok:true, why:"If both fonts have a similar width and x-height, the lines stay in the same places."},
      {t:"Remove the fallback fonts completely from the font stack", why:"Without a fallback font, readers may see nothing if the web font doesn’t load."},
      {t:"Use a bigger web font file with more weights and more characters in it", why:"A bigger file takes even longer to load."},
      {t:"Put the text in an image", why:"Readers can’t resize text in an image, and screen readers can’t read it."}
    ]},
    {id:"d1u6-l8-x5", after:5, type:"mcq", q:"What did Piepenbrock and colleagues (2013) find?", options:[
      {t:"Both younger and older adults did better with dark on light", ok:true, why:"The researchers recommended dark text on a light background for all ages."},
      {t:"Dark mode was better for everyone in every room, including bright offices", why:"In lit rooms, the study found the opposite."},
      {t:"Only older adults read better with dark text on light", why:"Younger adults also did better with dark text on light, not only older ones."},
      {t:"There was no difference between dark on light and light on dark", why:"The researchers found that dark on light had a clear advantage."}
    ]},
    {id:"d1u6-l8-x6", after:5, type:"mcq", q:"A gray caption passes contrast on a white background in light mode. In dark mode, the same gray appears on a dark gray background. What should the designer do?", options:[
      {t:"Check the contrast again in dark mode and change the color if it fails", ok:true, why:"Contrast depends on the text color and the background, so you have to check it in both modes."},
      {t:"Nothing: if it passes in one mode, it automatically passes in the other mode too", why:"The background is different in dark mode, so the contrast ratio is different too."},
      {t:"Make the caption bold in both modes", why:"Bold may help a little, but you still have to check the contrast."},
      {t:"Remove dark mode", why:"Many readers need dark mode or prefer it."}
    ]},
    {id:"d1u6-l8-x7", after:6, type:"sort", q:"Phone or wide screen: where does each setting belong?", buckets:["Phone","Wide screen"], items:[
      {t:"A type scale ratio of about 1.2", b:0, why:"With small steps between the sizes, the headings don’t fill a narrow screen."},
      {t:"A text column limited to about 65 characters", b:1, why:"In a wide window, lines get too long if you don’t limit the column."},
      {t:"About 38 characters per line at 17 px", b:0, why:"About 38 characters per line is normal on a narrow screen."},
      {t:"A ratio of 1.333 for a dramatic title", b:1, why:"A wide screen has enough room for bigger headings."}
    ]},
    {id:"d1u6-l8-x8", after:8, type:"mcq", q:"A designer’s article page looks perfect on her own laptop at its normal size. What is the most useful next test?", options:[
      {t:"Open it on a phone with the largest text setting", ok:true, why:"Real readers use different screens and text sizes, so test the page that way too."},
      {t:"Look at it again on the same laptop", why:"On the same laptop, she’ll only see what she already knows."},
      {t:"Make every heading bigger so that people notice them", why:"Bigger headings don’t show her how real readers see the page."},
      {t:"Print it", why:"A printed page doesn’t show how the design behaves on a screen."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Big text week", how:["Set your phone’s text one or two steps bigger for a week.","Note which apps handle it well. What do they do differently?"]},
     {t:"Check your own screen work", how:["Open a slide, website or post you made, on a phone.","Is the body text at least 16 px? Does anything break at bigger text? Does it work in dark mode?"]},
     {t:"Reflect", how:["Do you prefer light or dark mode for reading? Did the research surprise you?","Which app did best in Your turn 1?"]}
   ], proof:"Two screenshots from the larger-text test, your phone and computer settings from the Type tester and a saved app screen that survives bigger text."},
   sources:[
     {t:"Piepenbrock, Mayr, Mund and Buchner (2013), Positive display polarity is advantageous for both younger and older adults (Ergonomics)", url:"https://doi.org/10.1080/00140139.2013.790485"},
     {t:"Apple Human Interface Guidelines: Typography", url:"https://developer.apple.com/design/human-interface-guidelines/typography"},
     {t:"W3C: Understanding Success Criterion 1.4.4 Resize Text", url:"https://www.w3.org/WAI/WCAG22/Understanding/resize-text"}
   ]
  },
  /* ===================== LESSON 9 · Many writing systems: right to left ===================== */
  {id:"d1u6-l9",
  read: [{book:"mdn", where:"Chapter 5, section 5.21 “Handling different text directions”", note:"How websites handle right-to-left text. It helps if you know a little CSS."}], title:"Many writing systems: right to left", minutes:60,
   hook:{q:"Arabic is written from right to left. Inside an Arabic sentence, which way are numbers such as 2027 written?", options:["Left to right, the same as in English","Right to left, like the words","Either way, as the writer chooses"], answer:0,
     reveal:"**Left to right.** The W3C’s guide to Arabic layout says it plainly: Arabic script is written from right to left, but numbers, even Arabic numbers, are written from left to right. So a single Arabic line can change direction several times. Every writing system has rules like this. This lesson shows the main ones for right-to-left scripts. Lesson 11 covers Chinese, Japanese, Korean and Devanagari, and mixing scripts."},
   goals:[
     "Explain why typography rules from English don’t all carry over to other scripts",
     "Set right-to-left text in Arabic and Hebrew, including mirrored layouts and numbers",
     "Set a bilingual page with a right-to-left script, with a font and an alignment for each language"
   ],
   learn:[
    {h:"Many scripts, one page", body:[
      {lead:"Billions of people read every day in scripts other than the Latin alphabet. Good typography works for all of them."},
      "A **[[writing-system|writing system]]**, or script, is a set of signs for writing languages. One script can serve many languages, and one language can use more than one script. [[unicode|Unicode]] gives every character a number, so text can move between devices. But the device also needs a font that contains the characters. If it doesn’t, readers see empty boxes, nicknamed **[[tofu|tofu]]**.",
      {table:[["Script","Direction: some languages"],["Latin","Left to right: English, Spanish, Swahili, Vietnamese"],["Arabic","Right to left: Arabic, Persian, Urdu"],["Hebrew","Right to left: Hebrew, Yiddish"],["Chinese characters (with kana in Japan)","Left to right or top to bottom: Chinese, Japanese"],["Hangul","Left to right or top to bottom: Korean"],["Devanagari","Left to right: Hindi, Marathi, Nepali"],["Cyrillic","Left to right: Russian, Ukrainian, Kazakh"]]},
      "Google’s Noto font family was named for “no more tofu”. It now covers more than 150 writing systems, and the Design Lab includes three of its fonts: Noto Naskh Arabic, Noto Sans JP and Noto Sans Devanagari.",
      {warn:"Many rules in this unit come from Latin typography: 45–75 characters per line, tracking for capitals, italics for emphasis. Some don’t apply to other scripts at all. The W3C publishes layout requirements for many scripts, written with experts who read them every day."}
    ]},
    {h:"Right to left: Arabic", body:[
      "Arabic script is used for Arabic, Persian, Urdu and many other languages. It is written from **right to left**, and its letters **join** each other, like handwriting.",
      {fig:'<svg viewBox="0 0 340 150"><text transform="translate(40 60) scale(2.4)" text-anchor="middle">ب</text><text transform="translate(120 60) scale(2.4)" text-anchor="middle">بـ</text><text transform="translate(200 60) scale(2.4)" text-anchor="middle">ـبـ</text><text transform="translate(280 60) scale(2.4)" text-anchor="middle">ـب</text><text x="40" y="96" text-anchor="middle" font-weight="bold">Alone</text><text x="120" y="96" text-anchor="middle" font-weight="bold">Start</text><text x="200" y="96" text-anchor="middle" font-weight="bold">Middle</text><text x="280" y="96" text-anchor="middle" font-weight="bold">End</text><text class="s" x="170" y="126" text-anchor="middle">The letter bāʼ in its four forms.</text><text class="s" x="170" y="142" text-anchor="middle">A word starts on the right, so “start” joins to its left.</text></svg>', alt:"The Arabic letter ba in four forms, set large: alone, at the start of a word, in the middle and at the end. The start form has a joining stroke on its left; the middle form has strokes on both sides; the end form has a stroke on its right.", cap:"One Arabic letter, four shapes. The font picks the right one automatically."}
    ]},
    {h:"Arabic on the page", body:[
      {list:[
        "**[[contextual-forms|Contextual forms]]:** most letters change shape depending on their place in a word. The font and the device’s text engine choose the shapes. If software doesn’t support this, letters appear separated and in the wrong order.",
        "**No capitals:** emphasis comes from weight, size or color.",
        "**No tracking:** letter spacing breaks the joins. To fill a line, Arabic typesetting stretches words with **[[kashida|kashida]]**: longer joining strokes between letters.",
        "**Numbers** run left to right. Countries in the west of the Arab world, such as Morocco, mostly use the digits 0123. Countries further east, such as Egypt, often use Arabic-Indic digits: ٠١٢٣٤٥٦. Persian and Urdu use a slightly different set, in which 4, 5 and 6 look different: ۴۵۶.",
        "**More leading:** Arabic letters rise and fall much further than Latin ones, and vowel marks go above and below."
      ]},
      "Naskh, the style in the lab, is the most common style for printed Arabic. Urdu is often set in **Nastaliq**, a flowing style in which each word slopes down toward the baseline."
    ]},
     {h:"Arabic in the lab", body:[
       {h:"Your turn 1"},
       {lab:"design", tool:"type", task:"d1u6-l9-s3", textLabel:"Your brief", t:"Your turn 1: Arabic in the Type tester",
        prompt:"In the Type tester, open the Arabic sample. Find its starting edge and a comfortable line height, try tracking, and compare two alignments.",
        text:"**Arabic in the Type tester.**\n\nIn the Type Studio, tap **Type tester**, then tap **العربية** above the preview. The sample opens in Noto Naskh Arabic.\n\n1. Which edge do the lines start from? Which edge is ragged?\n2. Set **Size** 22. Try **Line height** 1.2, 1.5 and 1.8. Which is most comfortable? Compare with **English** at the same size.\n3. Move **Tracking** to +100 and look at the joins between letters. Some browsers break them; some ignore the setting. Set it back to 0.\n4. Tap **Left**, then **Right**. Which gives the lines a straight starting edge?\n\nWrite a sentence about each step.",
        rubric:["I noticed which edge the Arabic lines start from","I found a comfortable line height and compared it with English","I tried tracking on Arabic and set it back to 0","I compared left and right alignment and chose the one with a straight starting edge"]},
       "What you might notice is at the start of the next part."
     ]},
     {h:"Check Your turn 1", body:[
       "**What you might notice in Your turn 1.**",
       {list:[
         "**Arabic** lines start from the **right** edge, and the left edge is ragged.",
         "A comfortable line height is often about 1.6–1.8, more than for English at the same size: the letters reach high and low, and marks appear above and below.",
         "With tracking, Arabic either breaks into separate pieces or doesn’t change, depending on the browser. Both show why tracking is not a tool for Arabic.",
         "With **Left**, each line starts at a different place on the right, which makes reading harder. **Right** gives the straight starting edge, the same job that flush left does for English."
       ]},
       "The exact numbers depend on the font and the size. Test with real text and, where you can, with people who read it every day."
     ]},
    {h:"Right to left: Hebrew, and mirrored layouts", body:[
      "Hebrew is also written from right to left. Its 22 letters **don’t join**, and five of them have a different shape at the end of a word. Like Arabic, it has no capitals. Vowel points (niqqud) under and over the letters are usually left out, except in children’s books, poetry, religious texts and texts for learners.",
      "In right-to-left languages, the **whole layout** usually flows from the right. Text is flush right, the reading order of columns and pictures starts on the right, and arrows for “back” and “next” swap directions. Icons that show direction, such as a back arrow, are mirrored. Icons for time and media, such as a clock or a play button, are not, and neither is a check mark.",
      {fig:'<svg viewBox="0 0 340 178"><rect class="d-panel" x="20" y="8" width="130" height="130" rx="10" stroke-width="2"/><text x="32" y="32" font-weight="bold">←</text><rect class="d-inkf" x="54" y="22" width="60" height="9"/><rect class="d-lup" x="32" y="46" width="30" height="30" rx="4" stroke-width="1.5"/><rect class="d-softf" x="70" y="50" width="70" height="6"/><rect class="d-softf" x="70" y="62" width="50" height="6"/><rect class="d-softf" x="32" y="92" width="108" height="6"/><rect class="d-softf" x="32" y="104" width="90" height="6"/><rect class="d-panel" x="190" y="8" width="130" height="130" rx="10" stroke-width="2"/><text x="308" y="32" font-weight="bold" text-anchor="end">→</text><rect class="d-inkf" x="226" y="22" width="60" height="9"/><rect class="d-lup" x="278" y="46" width="30" height="30" rx="4" stroke-width="1.5"/><rect class="d-softf" x="200" y="50" width="70" height="6"/><rect class="d-softf" x="220" y="62" width="50" height="6"/><rect class="d-softf" x="200" y="92" width="108" height="6"/><rect class="d-softf" x="218" y="104" width="90" height="6"/><text x="85" y="158" text-anchor="middle" font-weight="bold">Left to right</text><text x="255" y="158" text-anchor="middle" font-weight="bold">Right to left</text><text class="s" x="255" y="174" text-anchor="middle">everything mirrored</text></svg>', alt:"Two phone screens. The left-to-right screen has a back arrow pointing left in the top left corner, a picture on the left with text beside it, and paragraphs starting on the left. The right-to-left screen is the mirror image: the back arrow points right in the top right corner, the picture is on the right, and the text lines end on the right edge.", cap:"A left-to-right screen and its right-to-left mirror."},
      "Right-to-left text often contains left-to-right pieces: names, product codes, web addresses and numbers. This is **[[bidirectional-text|bidirectional text]]**. Unicode has rules that put the pieces in order, and web pages mark the main direction with a `dir` attribute (Making with Code covers HTML). Always check mixed lines with a native reader."
    ]},
     {h:"Mirror a screen", body:[
       {h:"Your turn 2"},
       "Practice mirroring with pen and paper. Here is an English screen from a shopping app, described from top to bottom:",
       {list:[
         "A top bar with a back arrow ← at the top left, and the title “My order” next to it.",
         "Two rows, one for each item: a small picture on the left, the item name beside it, and the price at the right end of the row.",
         "Delivery steps in a row, “Ordered”, “Packed” and “On the way”, with a bar that fills from left to right.",
         "A clock icon with the words “Arrives in 2 days”.",
         "A short video, “How to put it together”, with a play button ▶.",
         "A “Next” button with an arrow → at the bottom right."
       ]},
       {ol:[
         "Sketch the English screen on paper.",
         "Beside it, sketch the same screen for Arabic or Hebrew readers. Use bars for the words.",
         "Mark each part **M** if it is mirrored, or **S** if it stays the same.",
         "Photograph your sketch."
       ]},
       "A model is at the start of the next part."
     ]},
     {h:"Check Your turn 2", body:[
       {table:[["Part of the screen","In the right-to-left version"],["Back arrow and title","Top right, and the arrow points right (→). M"],["Item rows","Picture on the right, name to its left, price at the left end. M"],["Delivery steps","“Ordered” on the right; the bar fills from right to left. M"],["Clock icon","Moves to the right with its words, but isn’t flipped. S"],["Play button ▶","Not mirrored: it still points right. S"],["Next button","Bottom left, and the arrow points left (←). M"]]},
       "The number “2” in “2 days” isn’t reversed either: numbers run left to right in both scripts. Design guides, such as the one for the Wikimedia sites, give the same rules: mirror what shows direction or order, and keep icons for time and media as they are."
     ]},
     {h:"A bilingual library notice", body:[
       {h:"Your turn 3"},
       {lab:"design", tool:"poster", task:"d1u6-l9-s4", start:"poster-blank", textLabel:"Your brief", t:"Your turn 3: a notice in English and Arabic",
        prompt:"Make an A4 notice for a library in English and Arabic. Put each language on its own side with its own alignment, use a font made for Arabic, and give the Arabic enough line height and no tracking. Then save.",
        text:"**A notice in English and Arabic.**\n\nSuppose the Elm Street Library serves many families who read Arabic. Make an A4 notice for its front desk. Copy and paste the Arabic exactly.\n\n**English:**\nCommunity Library\nQuiet, please\nEveryone is welcome\n\n**Arabic:**\nمكتبة الحي\nيرجى الهدوء\nمرحبًا بالجميع\n\n**Rules:**\n- Put the English on the left half of the page, flush left, and the Arabic on the right half, flush right.\n- Use **Noto Naskh Arabic** for the Arabic. Choose any Latin font for the English.\n- Make the first line of each language the heading, with size or weight. Don’t use capitals, underlines or italics for this. Keep each heading on one line, so the English and Arabic lines can line up.\n- Set the Arabic tracking to 0 and its line height to at least 1.5.\n- Zoom in: do the Arabic letters join? Compare every word with the brief, letter by letter.",
        rubric:["The Arabic is set in Noto Naskh Arabic, and its letters join","The English is flush left on the left, and the Arabic is flush right on the right","The Arabic has tracking 0 and a line height of at least 1.5","Each heading stands out by size or weight, not by capitals or underlines","The Arabic matches the brief letter by letter","I saved my notice"]},
       "A model is at the start of the next part."
     ]},
     {h:"Check Your turn 3", body:[
       {ex:"Layout: two halves of the grid, each three grid columns (about 255 pt) wide, with the 12 pt gutter between them.\nEnglish, flush left: “Community Library” in Open Sans bold, 24 pt, on one line; the two other lines in Open Sans regular, 16 pt. Line height 1.6.\nArabic, flush right: “مكتبة الحي” in Noto Naskh Arabic bold, 24 pt; the two other lines in regular, 16 pt. Line height 1.6, tracking 0.\nBoth blocks start at the same height and use the same sizes and line height, so each English line is level with its Arabic line.", label:"Model answer to Your turn 3"},
       "Each language starts on its own outer edge: an English reader starts at the top left, an Arabic reader at the top right. Both headings use the same weight, so neither language looks less important. Check that the English heading fits on one line: at 32 pt bold, “Community Library” is wider than 255 pt and breaks, and then the rows can’t stay level. In the model, the Arabic at 24 pt looks about as big as the English; lesson 11 shows what to do when two scripts look different at the same size."
     ]},
     {h:"Common mistakes", body:[
       {table:[["Mistake","Better"],["Arabic from software that can’t join the letters","Use an app and a font that support Arabic, and check that the letters join"],["Tracking Arabic","Tracking 0; use size, weight or kashida"],["Right-to-left text inside a left-to-right layout","Mirror the layout for right-to-left languages"],["Mirroring every icon, including clocks and play buttons","Mirror only what shows direction or order, such as arrows"],["The same line height as the English text","More line height for Arabic"]]}
     ]},
     {h:"Key words", body:[
       {terms:["writing-system","unicode","tofu","contextual-forms","kashida","bidirectional-text"]},
       "Read more: the W3C’s [Arabic and Persian Layout Requirements](https://www.w3.org/TR/alreq/), written with native readers."
     ]}
   ],
   try:[
    {id:"d1u6-l9-x1", after:0, type:"mcq", q:"A web page shows small empty boxes instead of some Hindi words. What is the most likely cause?", options:[
      {t:"The font has no Devanagari characters", ok:true, why:"If a font doesn’t have a character, you see an empty box. People call these boxes “tofu”."},
      {t:"Hindi can’t be shown on screens without special hardware", why:"Unicode includes Devanagari, and many fonts support it."},
      {t:"The text is too small", why:"Small text can be hard to read, but it doesn’t turn into boxes."},
      {t:"The browser has dark mode on", why:"Dark mode changes the colors, but all the characters are still there."}
    ]},
    {id:"d1u6-l9-x9", after:2, type:"mcq", q:"An Arabic headline must fill a wide banner. Which method suits Arabic?", options:[
      {t:"Lengthen some joining strokes between letters (kashida)", ok:true, why:"Kashida makes the words longer, and the letters stay joined."},
      {t:"Add wide tracking between all the letters until the line is full", why:"Arabic letters are joined, and tracking breaks those joins."},
      {t:"Set the headline in capital letters", why:"Arabic doesn’t have capital letters."},
      {t:"Turn the headline so that it reads from left to right", why:"Arabic is always read from right to left."}
    ]},
    {id:"d1u6-l9-x11", after:2, type:"sort", q:"Which tools can make an Arabic heading stand out?", buckets:["Works for Arabic","Doesn’t work for Arabic"], items:[
      {t:"A bigger size", b:0, why:"A bigger size stands out in every script."},
      {t:"A heavier weight", b:0, why:"A heavier weight stands out in every script."},
      {t:"Capital letters", b:1, why:"Arabic doesn’t have capital letters."},
      {t:"Wide tracking", b:1, why:"Wide tracking breaks the joins between Arabic letters."},
      {t:"A different color", b:0, why:"Color works in every script, as long as there’s enough contrast."}
    ]},
    {id:"d1u6-l9-x2", after:5, type:"sort", q:"Arabic or Hebrew? Sort each fact.", buckets:["Arabic","Hebrew","Both"], items:[
      {t:"Most letters join and change shape by position", b:0, why:"Arabic letters connect to each other, but Hebrew letters don’t."},
      {t:"22 letters, five with a special end-of-word form", b:1, why:"The Hebrew alphabet has 22 letters, and five of them look different at the end of a word."},
      {t:"Written from right to left, with no capital letters", b:2, why:"Both scripts are written from right to left, and neither has capital letters."},
      {t:"Lines are stretched with longer joining strokes (kashida)", b:0, why:"You can only stretch joining strokes if the letters are joined, as they are in Arabic."},
      {t:"Numbers inside the text run from left to right", b:2, why:"In both scripts, numbers are still written from left to right."}
    ]},
    {id:"d1u6-l9-x3", after:5, type:"mcq", fig:'<svg viewBox="0 0 340 130"><rect class="d-panel" x="10" y="8" width="150" height="96" rx="8" stroke-width="2"/><text x="24" y="32" font-weight="bold">←</text><rect class="d-softf" x="24" y="48" width="120" height="6"/><rect class="d-softf" x="24" y="60" width="96" height="6"/><rect class="d-softf" x="24" y="72" width="110" height="6"/><rect class="d-panel" x="180" y="8" width="150" height="96" rx="8" stroke-width="2"/><text x="316" y="32" font-weight="bold" text-anchor="end">→</text><rect class="d-softf" x="196" y="48" width="120" height="6"/><rect class="d-softf" x="220" y="60" width="96" height="6"/><rect class="d-softf" x="206" y="72" width="110" height="6"/><text x="85" y="124" text-anchor="middle" font-weight="bold">A</text><text x="255" y="124" text-anchor="middle" font-weight="bold">B</text></svg>', alt:"Two phone screens with text in Arabic, drawn as bars. A has a back arrow pointing left in the top left corner and lines starting on the left. B has a back arrow pointing right in the top right corner and lines starting from a straight right edge.", q:"Both screens show an Arabic app. Which layout suits a right-to-left language?", options:[
      {t:"A", why:"A still has the layout for left-to-right languages, so the text starts at the wrong edge and the arrow is wrong."},
      {t:"B", ok:true, why:"B is mirrored: the text is flush right and the back arrow is on the right."}
    ]},
    {id:"d1u6-l9-x10", after:5, type:"mcq", q:"A music app is being mirrored for Hebrew readers. Which icon should stay exactly as it is?", options:[
      {t:"The play button ▶", ok:true, why:"Media icons like the play button aren’t mirrored. They point the same way in both directions."},
      {t:"The back arrow in the top bar", why:"The back arrow shows a direction, so it has to be mirrored."},
      {t:"The “next song” arrow in the list", why:"The “next song” arrow shows a direction, so it has to be mirrored."},
      {t:"The row of steps for setting up an account, from first to last", why:"Hebrew readers start on the right, so the row of steps has to be mirrored."}
    ]},
    {id:"d1u6-l9-x12", after:5, type:"mcq", q:"An Arabic product page mentions the model number “XR-200”. In which direction is the model number read?", options:[
      {t:"From left to right, inside the Arabic sentence", ok:true, why:"Latin letters and numbers keep their own direction inside Arabic text. It’s called bidirectional text."},
      {t:"From right to left, like the Arabic words around it", why:"Latin letters and numbers run from left to right, even in an Arabic sentence."},
      {t:"From top to bottom", why:"Arabic and Latin are both written in horizontal lines."},
      {t:"In any direction, because product codes have no rules", why:"There are rules for this. Unicode’s bidirectional rules decide the order."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Mirror check", how:["Open a website or app you use and switch its language to Arabic or Hebrew, if it offers one. You don’t need to read it.","Note what moved to the other side, which arrows changed direction, and what stayed the same."]},
     {t:"Numbers in both directions", how:["Find a page in Arabic, Persian, Urdu or Hebrew online, such as a news site.","Find a number or a Latin name inside a line. Which way does it run?"]},
     {t:"Reflect", how:["Which part of a right-to-left layout surprised you most?","Which rule from earlier lessons doesn’t carry over to Arabic or Hebrew?"]}
   ], proof:"Notes on the Arabic sample from the Type tester, your mirrored screen sketch and a saved notice in English and Arabic."},
   sources:[
     {t:"W3C: Arabic and Persian Layout Requirements", url:"https://www.w3.org/TR/alreq/"},
     {t:"Wikimedia Codex design system: Bidirectionality", url:"https://doc.wikimedia.org/codex/main/style-guide/bidirectionality.html"},
     {t:"Google Fonts: Noto, a typeface for the world", url:"https://fonts.google.com/noto"},
     {t:"Google Developers Blog (2016): An open source font system for everyone (Noto)", url:"https://developers.googleblog.com/en/an-open-source-font-system-for-everyone/"}
   ]
  },
  /* ===================== LESSON 10 · Many writing systems: East and South Asia ===================== */
  {id:"d1u6-l12",
  read: [{book:"mdn", where:"Chapter 5, section 5.21 “Handling different text directions”", note:"How websites set vertical text, as in Japanese. It helps if you know a little CSS."}], title:"Many writing systems: East and South Asia", minutes:70,
   hook:{q:"Japanese doesn’t put spaces between words. So where can a line of Japanese text break?", options:["Between almost any two characters, with a few exceptions","Only at the end of a sentence","Only where the writer types a space"], answer:0,
     reveal:"**Between almost any two characters.** Because there are no spaces between words, a Japanese line can break nearly anywhere. Rules list the exceptions: for example, a line shouldn’t start with a period 。 or a closing bracket 」. This lesson covers how Chinese, Japanese, Korean and Devanagari text is set, and how to mix scripts on one page."},
   goals:[
     "Describe how Chinese, Japanese and Korean text is set, including line breaks, vertical text and ruby",
     "Describe how Devanagari works and what it needs from a layout",
     "Mix scripts on one page with matching sizes, spacing and fonts, and with respect"
   ],
   learn:[
     {h:"More writing systems", body:[
       {lead:"Lesson 10 was about scripts that run from right to left. This lesson covers scripts from East and South Asia, and how to put several scripts on one page."},
       "Chinese, Japanese and Korean are read by more than a billion and a half people, and Devanagari by hundreds of millions. Their rules for spaces, line breaks, emphasis and line spacing differ from Latin ones.",
       "There are many more. Thai and Lao don’t put spaces between words. Ethiopic, used for Amharic and Tigrinya, has a sign for each syllable. Bengali, Tamil and many other scripts of South and Southeast Asia work on a principle similar to Devanagari’s. The W3C’s layout pages cover many of them."
     ]},
    {h:"Chinese, Japanese and Korean", body:[
      "Chinese, Japanese and Korean are often grouped as **CJK**. They are very different languages, but their texts share some typographic traditions.",
      {list:[
        "**A grid of squares:** Chinese characters, Japanese kana and Korean [[hangul|Hangul]] syllable blocks each fill a square of the same size, so text lines up in columns as well as rows.",
        "**Spaces:** Chinese and Japanese don’t put spaces between words. Korean does.",
        "**[[line-breaking-rules|Line-breaking rules]]:** because a line can break almost anywhere, there are rules about where it may not. For example, a line should not start with a closing bracket 」 or a period 。, and should not end with an opening bracket 「. Japanese calls these rules **kinsoku**.",
        "**Emphasis:** these scripts have no tradition of italics. Designers use bold, a different typeface style, or small dots beside the characters.",
        "**Big fonts:** a Japanese or Chinese font needs thousands of characters, so its files are much larger than a Latin font’s. That matters for web fonts."
      ]},
      "Japanese mixes several scripts in one sentence: kanji (Chinese characters), hiragana, katakana, and often Latin letters and digits. A Japanese font must make them all look like one family. WCAG’s line-length advice from lesson 4 is 80 characters or fewer for most scripts, and 40 or fewer for Chinese, Japanese and Korean, because each character carries more information."
    ]},
    {h:"Vertical text and ruby", body:[
      "Chinese, Japanese and Korean can also be written **vertically**. **[[vertical-writing|Vertical writing]]** runs from top to bottom, and the columns go from right to left. It is common in Japanese novels, newspapers and manga, and in many books in Taiwan and Hong Kong. The traditional Mongolian script, used mainly in Inner Mongolia in China and also in Mongolia, is vertical too, but its columns go from left to right.",
      {fig:'<svg viewBox="0 0 340 214"><rect class="d-panel" x="70" y="8" width="200" height="172" rx="4" stroke-width="2"/><text x="236" y="40">日</text><text x="236" y="62">本</text><text x="236" y="84">語</text><text x="236" y="106">の</text><text x="236" y="128">本</text><text class="s" x="254" y="34">に</text><text class="s" x="254" y="46">ほ</text><text class="s" x="254" y="56">ん</text><text class="s" x="254" y="70">ご</text><text x="196" y="40">縦</text><text x="196" y="62">書</text><text x="196" y="84">き</text><text x="196" y="106">で</text><text x="196" y="128">す</text><text x="196" y="150">。</text><path class="d-rose" d="M170 30 V150" stroke-width="1.5" stroke-dasharray="3 3"/><path class="d-rose" d="M178 150 L170 160 L162 150" stroke-width="1.5" fill="none"/><text class="s" x="110" y="60" text-anchor="middle">next</text><text class="s" x="110" y="76" text-anchor="middle">column</text><text class="s" x="110" y="92" text-anchor="middle">goes left</text><text x="170" y="204" text-anchor="middle" font-weight="bold">Read top to bottom, right column first</text></svg>', alt:"A page with two columns of Japanese text written vertically. The right column reads Nihongo no hon, with small kana beside the first three characters showing their reading, nihongo. The left column continues. An arrow shows that reading continues in the next column to the left.", cap:"Vertical Japanese text, with small kana (ruby) beside three characters."},
      "**[[ruby-annotation|Ruby]]** is small text beside characters that shows how to read them, or what they mean. In horizontal text it usually goes above; in vertical text, to the right. In Japan, ruby in kana is called [[furigana|furigana]], and it helps children and learners read difficult kanji. In Taiwan, textbooks use a phonetic script called zhuyin (bopomofo) as ruby, and pinyin ruby helps learners of Chinese elsewhere.",
      "Latin letters and numbers in vertical text are usually turned on their side. Short numbers, such as a two-digit date, can be set upright, side by side, inside one character’s square."
    ]},
    {h:"Devanagari", body:[
      "Devanagari is used for Hindi, Marathi, Nepali, Sanskrit and other languages, by hundreds of millions of readers. It is written left to right, but it works very differently from the Latin alphabet.",
      {fig:'<svg viewBox="0 0 340 168"><text transform="translate(170 64) scale(3.2)" text-anchor="middle">किताब</text><path class="d-rose" d="M60 30 H280" stroke-width="1.5" stroke-dasharray="4 3"/><text class="s" x="290" y="34">headline</text><text x="20" y="104">क + ि = कि</text><text class="s" x="120" y="104">the i-sign is written before</text><text class="s" x="120" y="120">the k, but said after it</text><text x="20" y="152">न + ् + द = न्द</text><text class="s" x="150" y="152">two consonants join</text></svg>', alt:"The Hindi word kitab, meaning book, set large in Devanagari, with a dashed line along the headline that joins its letters at the top. Below: the consonant ka plus the vowel sign i makes ki, where the vowel sign is written to the left of the consonant but pronounced after it. Then na plus a virama plus da makes a joined conjunct, nda.", cap:"किताब (kitāb, “book”) in Hindi, and two rules that change how letters combine."}
    ]},
    {h:"Setting Devanagari", body:[
      {list:[
        "**Consonants carry a vowel:** each consonant letter includes an “a” sound. Other vowels are added as **vowel signs** above, below, before or after the consonant. The sign for “i” is written **before** its consonant, though it is said after it.",
        "**[[conjunct-consonant|Conjuncts]]:** when two consonants meet with no vowel between them, they often join into a new combined shape. The font and text engine build these shapes, so a good font is essential.",
        "**The [[shirorekha|headline]]:** most letters hang from a line across the top, and the line joins the letters of a word. Tracking breaks it, so don’t track Devanagari.",
        "**Room above and below:** vowel signs reach well above the headline and below the letters, so Devanagari needs more leading than Latin text. An underline can cut through the signs below; use bold or color for emphasis instead.",
        "**Its own marks:** a vertical line, । (danda), ends a sentence. Devanagari has its own digits (०१२३), and Indian English and Hindi group large numbers in lakhs: 1,00,000."
      ]}
    ]},
    {h:"Try three scripts in the lab", body:[
      {h:"Your turn 1"},
      {lab:"design", tool:"type", task:"d1u6-l9-s1", textLabel:"Your brief", t:"Your turn 1: Japanese and Hindi, alone and mixed with English",
       prompt:"In the Type tester, set the Japanese and Hindi samples and find a comfortable line height for each. Then set one short line that mixes each script with English, and compare how the two scripts look side by side.",
       text:"**Japanese and Hindi, alone and mixed with English.**\n\nIn the Type Studio, tap **Type tester**. Above the preview, there are buttons for **English**, **日本語** (Japanese), **العربية** (Arabic) and **हिन्दी** (Hindi). Each one opens a sample in a matching Noto font. You tried Arabic in lesson 10, so this task uses the other two.\n\n1. Tap **日本語**. Set **Size** 20. Look at the characters-per-line meter: what does it say about the 45–75 guide? Find a comfortable **Line height**.\n2. Still in **日本語**, paste this line into **Your own text**: **週末マーケット Weekend Market 10:00–16:00** (“weekend market” in Japanese, then in English). Compare the English letters and the numbers with the Japanese characters. Which look bigger?\n3. Tap **हिन्दी**. Find the headline along the tops of the letters. Find a comfortable line height, and compare it with English at the same size.\n4. Still in **हिन्दी**, paste this line into **Your own text**: **खुला दिन Open Day 10:00** (“open day” in Hindi, then in English). How high do the English capitals reach, compared with the Hindi headline? Do the English small letters look smaller than the Hindi letters?\n\nWrite one or two sentences about each script, and one about each mixed line.",
       rubric:["I noticed that the 45–75 guide doesn’t apply directly to Japanese","I found the headline in Devanagari","I found comfortable line heights for Japanese and Hindi and compared them with English","I set a line mixing Japanese and English and compared the size and darkness of the two scripts","I set a line mixing Hindi and English and compared the two scripts"]},
      "What you might notice is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**What you might notice in Your turn 1.**",
      {list:[
        "**Japanese:** the meter says that the 45–75 guide is for alphabets. Japanese characters each carry more information, so lines hold fewer of them. You may choose a line height of about 1.6–1.8 for Japanese body text.",
        "**Japanese mixed with English:** each Japanese character fills most of a square, so the English small letters look smaller beside it, even at the same size. The numbers are closer in size to the Japanese.",
        "**Hindi:** the headline joins each word. Line heights around 1.6 often feel right, more than for English at the same size.",
        "**Hindi mixed with English:** the tops of the English capitals reach about as high as the headline, but the English small letters look clearly smaller than the Hindi letters."
      ]},
      "These size differences are the reason for the first two rules in the next part, “Mixing scripts”: choose fonts made to work together, and match the visual size, not the number.",
      "The exact numbers depend on the font and the size. Your job as a designer is to test with real text and, where you can, with people who read it every day."
    ]},
    {h:"Mixing scripts", body:[
      "Many designs use two or more scripts: a bilingual sign, a menu, a product label, an app with a language switch. Some practical rules:",
      {list:[
        "**Choose fonts that cover every script,** or fonts designed to work together. Families made for many scripts, such as Noto, help keep weight and style consistent.",
        "**Match the visual size, not the number.** Latin letters next to Japanese or Devanagari often look too small or too big at the same size. Adjust one script until both look balanced.",
        "**Match the weight.** A bold Latin heading next to a light Arabic one looks unequal.",
        "**Give each script its own alignment.** In a bilingual English–Arabic layout, the English is flush left and the Arabic flush right, or both are centered.",
        "**Leave room for different lengths.** The same message can be much longer or shorter in another language.",
        "**Spacing between scripts:** Japanese and Chinese layout guides add a small gap, about a quarter of a character’s width, between their characters and Latin letters or numbers in a sentence. Layout software adds it; a typed space is too wide."
      ]},
      {fig:'<svg viewBox="0 0 340 196"><rect class="d-panel" x="10" y="8" width="320" height="150" rx="6" stroke-width="2"/><text x="24" y="44" font-weight="bold">Welcome</text><text x="316" y="44" text-anchor="end" font-weight="bold">أهلاً وسهلاً</text><path class="d-soft" d="M24 60 H316" stroke-width="1"/><text x="24" y="96" font-weight="bold">ようこそ</text><text x="316" y="96" text-anchor="end" font-weight="bold">स्वागत है</text><path class="d-soft" d="M24 112 H316" stroke-width="1"/><text class="s" x="24" y="140">each script in a font made for it,</text><text class="s" x="24" y="152">balanced in size and weight</text><text class="s" x="170" y="180" text-anchor="middle">English and Japanese flush left; Arabic flush right</text></svg>', alt:"A sign with Welcome in four languages: English and Japanese on the left, Arabic and Hindi on the right, all in the same weight and similar visual size, with thin lines between the rows.", cap:"A welcome sign in English, Arabic, Japanese and Hindi."}
    ]},
    {h:"Respect, not decoration", body:[
      "A script is how real people read their own language. Treat it as text, not as decoration.",
      {list:[
        "**Don’t use fake scripts.** Latin letters dressed up to look “Asian”, “Arabic” or “Indian”, or Cyrillic letters used for their shape (Я for R, Д for A), rely on stereotypes and are hard or impossible to read for people who use those scripts.",
        "**Don’t copy text you can’t read without checking it.** Common real-world errors include Arabic shown with separated letters in reverse order (from software that can’t join them), characters upside down or mirrored, and machine translations that say something different.",
        "**Ask a native reader** to check every word, every line break and every number before anything is printed.",
        "**Credit and respect traditions:** Unit 2 introduced [[calligraphy|calligraphy]] traditions in Arabic, Chinese and other scripts. They are living arts with their own rules."
      ]},
      {key:"Set every script as carefully as your own, with fonts made for it and readers who know it."}
    ]},
    {h:"Find text in two scripts", body:[
      {h:"Your turn 2"},
      "Collect real examples. Look at home, on a walk, or online: product packages, instruction sheets, signs in stations or airports, or a website with a language switch.",
      {ol:[
        "Find **three** examples where two or more scripts appear together. Photograph or screenshot them.",
        "For each, write down: which scripts, which one is bigger or comes first, and whether they look balanced in size and weight.",
        "Check the alignment of each script. Does a right-to-left script start on the right?",
        "Choose the best and the weakest example, and write one sentence about each."
      ]},
      "What you might find is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**What you might find in Your turn 2.**",
      {list:[
        "**Packages and instruction sheets** often list many languages one after another, with each script in a different font. Some match well; others mix a strong Latin font with a thin fallback for another script.",
        "**Signs in transport hubs** often put the local script first and biggest, then one or two others. The best ones match weight and visual size, so no language looks less important.",
        "**Websites** with a language switch sometimes mirror the whole layout for Arabic or Hebrew. Weaker ones only translate the words, so the text is right-aligned inside a left-to-right layout."
      ]},
      "If you found an example with tofu boxes, separated Arabic letters or a line in the wrong direction, you found a real-world typesetting mistake. Those happen when nobody who reads the script checked the design."
    ]},
    {h:"A welcome sign in four scripts", body:[
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u6-l9-s2", start:"poster-blank", textLabel:"Your brief", t:"Your turn 3: a welcome sign in four scripts",
       prompt:"Make an A4 welcome sign for a community center, with “Welcome” in English, Arabic, Japanese and Hindi. Use a font made for each script, balance their sizes and weights, and give each its right alignment. Then save.",
       text:"**A welcome sign in four scripts.**\n\nImagine that the Riverside Community Center welcomes neighbors who speak many languages. Make an A4 sign for its front door. Copy and paste the words exactly.\n\n**English:** Welcome\n**Arabic:** أهلاً وسهلاً\n**Japanese:** ようこそ\n**Hindi:** स्वागत है\n**Small text in English:** Riverside Community Center · Open every day, 9 a.m.–9 p.m.\n\n**Rules:**\n- Set each word in a font made for its script: **Noto Naskh Arabic**, **Noto Sans JP** and **Noto Sans Devanagari**. Choose any Latin font for the English.\n- No language should look less important than another. Adjust the sizes until they **look** the same size, even if the numbers differ.\n- Set the Arabic flush right, or center all four.\n- Use tracking 0 for Arabic and Hindi, and give them enough line height.\n- Check every word against the brief, letter by letter.",
       rubric:["Each word is set in a font made for its script","All four words look about the same size and weight","The Arabic is flush right, or all four are centered","Arabic and Hindi have tracking 0 and enough line height","Every word matches the brief exactly","I saved my sign"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Layout: four rows, all centered, with a thin line between rows: a **Line** shape (↔ Across) with **Thickness** turned down to 1 or 2 and a light gray color, instead of the thick colored line it starts as.\nEnglish “Welcome”: Open Sans bold (700), 60 pt, the same weight as the other three.\nArabic “أهلاً وسهلاً”: Noto Naskh Arabic bold, 60 pt, line height 1.6. It looked about the same size as the English.\nJapanese “ようこそ”: Noto Sans JP bold, 52 pt. At 60 pt it looked bigger than the English, because each character fills its square.\nHindi “स्वागत है”: Noto Sans Devanagari bold, 56 pt, line height 1.6.\nSmall text at the bottom: Open Sans 14 pt, centered.", label:"Model answer to Your turn 3"},
      "The sizes in the model differ, but the words look equal. That is the point: you match what readers see, not the numbers. Centering all four avoids a mix of directions on one sign. If you set two columns instead, with English and Japanese flush left and Arabic and Hindi grouped on the right, make sure the Arabic lines start from a straight right edge."
    ]},
     {h:"Common mistakes", body:[
       {table:[["Mistake","Better"],["Using a Latin font and hoping other scripts appear","Choose fonts made for every script you set"],["The same point size for every script","Match the visual size by eye"],["Tracking Devanagari, or underlining it","Tracking 0; bold or color for emphasis"],["Typing spaces between Japanese and Latin text","Let the layout add a small gap"],["Fake scripts or unchecked text","Real fonts, and a native reader’s check"]]}
     ]},
     {h:"Key words", body:[
       {terms:["line-breaking-rules","vertical-writing","ruby-annotation","furigana","shirorekha","conjunct-consonant"]},
       "Read more: the W3C’s [text layout requirements](https://www.w3.org/International/layout) for many scripts, written with native readers."
     ]}
   ],
   try:[
    {id:"d1u6-l9-x4", after:1, type:"mcq", q:"Which statement about Chinese, Japanese and Korean text is accurate?", options:[
      {t:"Chinese and Japanese use no spaces between words; Korean does", ok:true, why:"Chinese and Japanese words follow each other without spaces, but Korean puts spaces between words."},
      {t:"All three use italics for emphasis, the same way that English does", why:"Italics aren’t a tradition in these scripts. They use bold or emphasis dots."},
      {t:"All three are only written vertically", why:"All three are often written in horizontal lines too."},
      {t:"A line may start with any character, including a period", why:"There are line-breaking rules, so a line can’t start with a mark like 。"}
    ]},
    {id:"d1u6-l9-x5", after:2, type:"match", q:"Match each term to its meaning.", pairs:[
      ["Vertical writing","Columns from top to bottom, usually right to left","You’ll see vertical writing in Japanese novels and in many books in Taiwan."],
      ["Ruby","Small text beside characters showing how to read them","Ruby goes above horizontal text and to the right of vertical text."],
      ["Furigana","Ruby written in Japanese kana","Furigana helps children and learners read difficult kanji."],
      ["Kinsoku","Japanese rules about where a line may not break","For example, a line may not start with 。"]
    ]},
    {id:"d1u6-l9-x6", after:4, type:"mcq", q:"Why should a designer avoid underlining words in Hindi text?", options:[
      {t:"It can cut through the vowel signs below the letters", ok:true, why:"Devanagari has marks below the letters, and an underline can run through them. Use bold or color."},
      {t:"Hindi has no words long enough to underline", why:"Hindi has short words and long words, just like other languages."},
      {t:"Underlines turn Devanagari text into a link that readers will try to tap", why:"An underline doesn’t create a link. The problem is that Hindi has marks below the letters."},
      {t:"Devanagari letters don’t stand on a line at all", why:"Devanagari letters hang from a line at the top. The problem is the signs below the letters."}
    ]},
    {id:"d1u6-l12-x1", after:4, type:"sort", q:"Devanagari or Latin? Sort each feature.", buckets:["Devanagari","Latin alphabet"], items:[
      {t:"Most letters hang from a line across the top", b:0, why:"The line across the top is called the headline, or shirorekha."},
      {t:"Each consonant letter includes an “a” sound", b:0, why:"In Devanagari, a consonant already includes an “a”. You add a sign for any other vowel."},
      {t:"Has capital and small letters", b:1, why:"Devanagari doesn’t have capital letters."},
      {t:"Two consonants can join into one new shape", b:0, why:"These joined shapes are called conjuncts."},
      {t:"Every vowel is written as a letter of its own, in the order it is said", b:1, why:"Devanagari works differently. For example, the sign for “i” comes before its consonant."}
    ]},
    {id:"d1u6-l9-x7", after:7, type:"mcq", q:"A bilingual English–Japanese poster uses the same size, 24 pt, for both languages. The Japanese looks bigger. What should the designer do?", options:[
      {t:"Make the Japanese a little smaller until both look the same size", ok:true, why:"Trust your eyes here. Two scripts can have the same number and still look different in size."},
      {t:"Nothing: the same number means they must look the same size to every reader", why:"Each script uses the size box in its own way, so the same number can look different."},
      {t:"Track the Japanese tighter", why:"Tracking changes the space between the characters, but they stay the same size."},
      {t:"Set the English in capitals", why:"Capitals change the style of the English text, but the two sizes still don’t match."}
    ]},
    {id:"d1u6-l12-x2", after:7, type:"mcq", fig:'<svg viewBox="0 0 340 110"><text x="20" y="38" font-weight="bold">A</text><text x="44" y="40" font-size="20">東京でiPhoneを買う</text><text x="20" y="88" font-weight="bold">B</text><text x="44" y="90" font-size="20">東京で</text><text x="109" y="90" font-size="20" textLength="58" lengthAdjust="spacingAndGlyphs">iPhone</text><text x="172" y="90" font-size="20">を買う</text></svg>', alt:"The same Japanese sentence twice, with the Latin word iPhone in the middle. In A, the Latin word touches the Japanese characters on both sides. In B, there is a small gap on each side of the Latin word.", q:"Which line follows the Japanese layout guidance for mixing Japanese and Latin text?", options:[
      {t:"A", why:"A has no gap, so the Latin word looks squeezed between the Japanese characters."},
      {t:"B", ok:true, why:"B has a small gap between the two scripts, about a quarter of a character."}
    ]},
    {id:"d1u6-l9-x8", after:8, type:"mcq", q:"A café wants a sign that says “Russian tea” in Latin letters, with the R replaced by Я “to look Russian”. What is the problem?", options:[
      {t:"Я is a different letter, so Russian readers see nonsense; it uses a stereotype", ok:true, why:"If you want Russian on the sign, use real Russian text and ask a reader to check it. Plain English is fine too."},
      {t:"There is no problem: it is a common style that stores all over the world use for fun", why:"Many stores do this, but that doesn’t make the sign readable or respectful."},
      {t:"Я is too hard to type", why:"You can type Я easily. The problem is what it means to Russian readers, and whether it’s respectful."},
      {t:"Cyrillic letters can’t be printed", why:"You can print Cyrillic letters like any other script."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Ask a reader", how:["If you know someone who reads another script, show them a sign, package or website in it.","Ask what looks natural and what looks wrong. Write down one thing you learned."]},
     {t:"Check your own multilingual work", how:["If you make anything with more than one language, check: fonts made for each script, balanced sizes, the right direction and alignment.","Ask a native reader to check every word."]},
     {t:"Reflect", how:["Which writing system surprised you most?","Which rule from earlier lessons doesn’t carry over to it?"]}
   ], proof:"Notes on three scripts from the Type tester, three photographed examples of mixed scripts and a saved welcome sign in four scripts."},
   sources:[
     {t:"W3C: Requirements for Japanese Text Layout", url:"https://www.w3.org/TR/jlreq/"},
     {t:"W3C Internationalization: Managing inline spaces in Chinese and Japanese", url:"https://www.w3.org/International/articles/styling/inline-space"},
     {t:"W3C Internationalization: Styling vertical Chinese, Japanese, Korean and Mongolian text", url:"https://www.w3.org/International/articles/vertical-text/"},
     {t:"W3C Internationalization: Ruby markup", url:"https://www.w3.org/International/articles/ruby/"},
     {t:"W3C Internationalization: Devanagari script summary (Richard Ishida)", url:"https://r12a.github.io/scripts/devanagari/"}
   ]
  },
  /* ===================== LESSON 10 · Accessible type ===================== */
  {id:"d1u6-l10", title:"Accessible type", minutes:70,
   hook:{q:"Special “dyslexia fonts” such as OpenDyslexic and Dyslexie are often recommended for readers with dyslexia. What did a 2026 review of 15 studies with young readers find?", options:["No reliable improvement in reading speed or accuracy","They doubled reading speed","They helped only when printed on yellow paper"], answer:0,
     reveal:"**No reliable improvement.** A meta-analysis by Caterina Azzarello and colleagues, published in 2026 in *Annals of Dyslexia*, combined 15 studies with 688 readers with dyslexia. Compared with ordinary fonts such as Arial and Times New Roman, the special fonts made no consistent difference to reading speed or accuracy. Some readers still prefer them, and that is worth something: if a reader likes a font, let them use it. But the strongest tools for accessible type are the ones in this unit: size, spacing, line length, alignment and contrast."},
   goals:[
     "Name the WCAG success criteria that apply to text, and what each one asks",
     "Check that a design survives the WCAG text spacing values and twice the text size",
     "Use evidence-based advice for readers with low vision and dyslexia, and recognize myths",
     "Make a printed or screen design readable for more people"
   ],
   learn:[
    {h:"Accessible type is good type", body:[
      {lead:"Most advice for accessible type is the same advice as for good type, followed more carefully."},
      "People read in many conditions: with low vision or tired eyes, with dyslexia, in a second language, in bright sun, on a shaking bus. In Unit 1 you met [[inclusive-design|inclusive design]]: designing from the start for people with different needs. For text, [[wcag|WCAG]] (the Web Content Accessibility Guidelines, version 2.2) gives clear rules. They were written for the web, but most of them are good advice for print too.",
      {table:[["Success criterion","Level","What it asks"],["1.4.3 Contrast (Minimum)","AA","At least 4.5 : 1 for body text, 3 : 1 for [[large-scale-text|large text]] (Unit 4)"],["1.4.4 Resize Text","AA","Text can be made 200% bigger without losing content"],["1.4.5 Images of Text","AA","Use real text, not pictures of text, except for logos"],["1.4.10 Reflow","AA","Content works at 320 px wide without scrolling sideways"],["1.4.12 Text Spacing","AA","Nothing breaks when readers increase spacing"],["1.4.8 Visual Presentation","AAA","Readers can get short lines, 1.5 spacing and no justification"]]},
      "Level AA is what most laws and organizations ask for. Level AAA is stricter; not every page can meet it, but its ideas are useful."
    ]},
    {h:"Text spacing (WCAG 1.4.12)", body:[
      "Some readers find text easier with more space between lines, letters or words. They use browser extensions or reader settings to add it. WCAG 1.4.12 asks that **nothing is lost** when a reader sets all four of these:",
      {list:[
        "line height of at least **1.5** times the font size;",
        "space after paragraphs of at least **2** times the font size;",
        "letter spacing of at least **0.12** times the font size;",
        "word spacing of at least **0.16** times the font size."
      ]},
      {ex:"Font size: 16 px.\nLine height: 16 × 1.5 = 24 px\nSpace after paragraphs: 16 × 2 = 32 px\nLetter spacing: 16 × 0.12 = 1.92 px (tracking +120 in the Design Lab)\nWord spacing: 16 × 0.16 = 2.56 px", label:"Example"},
      "Note what this rule does **not** ask. It doesn’t ask you to use these values in your design. W3C says so directly: content isn’t required to use them. It asks that your boxes and layouts **don’t break** when readers choose them: no text cut off, no overlapping lines. Languages that don’t use one of the properties, such as word spacing in Japanese, use only the ones that apply.",
      {fig:'<svg viewBox="0 0 340 160"><rect class="d-gold" x="10" y="20" width="150" height="60" rx="6" stroke-width="2"/><rect class="d-softf" x="22" y="34" width="126" height="6"/><rect class="d-softf" x="22" y="46" width="126" height="6"/><rect class="d-softf" x="22" y="58" width="90" height="6"/><rect class="d-gold" x="180" y="20" width="150" height="60" rx="6" stroke-width="2"/><rect class="d-softf" x="192" y="34" width="126" height="6"/><rect class="d-softf" x="192" y="52" width="126" height="6"/><rect class="d-softf" x="192" y="70" width="126" height="6"/><rect class="d-rose" x="192" y="88" width="90" height="6" stroke-width="1"/><text x="85" y="110" text-anchor="middle" font-weight="bold">Normal spacing</text><text x="255" y="110" text-anchor="middle" font-weight="bold">Reader’s spacing</text><text class="s" x="255" y="128" text-anchor="middle">fixed box: the last line</text><text class="s" x="255" y="144" text-anchor="middle">spills out or is cut off</text></svg>', alt:"Two boxes of text. On the left, three lines fit inside a box with normal spacing. On the right, the same box with the reader’s bigger spacing: the lines spread out and the last line falls outside the box.", cap:"A fixed box fails the text spacing rule. A box that grows passes."}
    ]},
    {h:"Size, zoom and reflow", body:[
      {list:[
        "**Resize text (1.4.4):** readers can make text twice as big, using the browser or device, and still read and use everything. Lesson 9’s test with larger text checks this.",
        "**Reflow (1.4.10):** at a width of 320 px, the width of a small phone or a big zoom, the content fits without scrolling sideways. Long lines wrap instead of running off the screen.",
        "**Images of text (1.4.5):** text in a picture can’t be resized, recolored, reflowed or read aloud by a [[screen-reader|screen reader]]. Use real text, and keep pictures of text for logos."
      ]},
      "For print, there is no zoom button, so choose sizes that work for your readers from the start. The British Dyslexia Association suggests 12–14 point for body text in documents (16–19 px on screens), and some readers will ask for larger. A notice for older readers, or for people reading from a distance, needs more."
    ]},
    {h:"Clear text for more readers", body:[
      "The British Dyslexia Association’s style guide collects advice that helps many readers, not only those with dyslexia. Most of it matches this unit:",
      {list:[
        "Line spacing of about **1.5**, and text **left-aligned without justification** (lessons 3 and 6).",
        "Headings at least **20% bigger** than body text, and bold for emphasis.",
        "**No underlining or italics for emphasis**, because both can make letters seem to run together. On screens, keep underlines for links.",
        "**No capitals for continuous text.**"
      ]},
      "Why avoid long text in capitals? Kevin Larson, a reading researcher at Microsoft, summarized the studies: people read lowercase text about **5–10% faster** than text in capitals. He explains this as a **practice effect**: we read lowercase far more often. You may read that capitals are slower because words lose their outline shape. That idea, the [[word-shape-model|word-shape model]], is not supported: the evidence shows that readers recognize the letters in a word, not its outline.",
      "Don’t show links or important words with color alone, either. Some readers can’t see the difference, for example people with [[color-vision-deficiency|color vision deficiency]] (Unit 4). Add an underline, an icon or bold text."
    ]},
    {h:"Dyslexia fonts: what the evidence says", body:[
      "**[[specialized-dyslexia-font|Specialized dyslexia fonts]]** such as OpenDyslexic and Dyslexie, which you met in Unit 5, have heavier bottoms or unusual letter shapes. Many people believe they help. The research doesn’t support that:",
      {list:[
        "In a small study published in 2017, Jessica Wery and Jennifer Diliberto tested 12 children with dyslexia. They read **no better** with OpenDyslexic than with Arial or Times New Roman; their scores were a little lower with it.",
        "The 2026 meta-analysis from the hook combined 15 studies and found **no consistent effect** on speed or accuracy.",
        "Some studies found that **extra spacing** between letters and words helped some readers with dyslexia. Other studies suggest the benefit isn’t specific to dyslexia: it may help other readers too."
      ]},
      "You may also read that Comic Sans is “the dyslexia font”. Some guides, including the BDA’s, list it among fonts readers may find easier, but that is a preference, not proof. Clear letter shapes, a comfortable size, generous spacing and left-aligned text matter more than any one typeface.",
      {key:"Give readers good defaults, and let them change the font, size and spacing themselves. Don’t promise that a font fixes dyslexia."}
    ]},
    {h:"Test the text spacing rule", body:[
      {h:"Your turn 1"},
      {lab:"design", tool:"type", task:"d1u6-l10-s1", textLabel:"Your brief", t:"Your turn 1: the WCAG spacing values",
       prompt:"In the Type tester, set the sample paragraph with the WCAG 1.4.12 values for line height and letter spacing. Compare it with your usual settings, then check the line length and say whether a fixed-width box would still fit the text.",
       text:"**The WCAG spacing values.**\n\n**On a phone, turn it sideways for this task.** Held upright, the tester can’t show about 60 characters per line at 16 px.\n\nIn the Type Studio, tap **Type tester**. Choose **Open Sans**, **Size** 16, **Line height** 1.4, **Tracking** 0, and a **Line length** with about 60 characters per line.\n\n1. Note how many lines the paragraph takes, and the characters per line.\n2. Set **Line height** to 1.5 and **Tracking** to +120. These match the WCAG values for line height and letter spacing.\n3. Count the lines again. How many more lines does the paragraph take? What happened to the characters per line?\n4. Imagine this paragraph in a box with a fixed height that fitted the first version exactly. What would happen now?\n5. Switch to **Atkinson Hyperlegible**, a typeface designed for readers with low vision, and compare.",
       rubric:["I set the WCAG values: line height 1.5 and tracking +120","I counted how many more lines the paragraph needed","I noticed that the characters per line dropped","I can explain why fixed-height boxes fail this rule"]},
      "What you might find is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**What you might find in Your turn 1.**",
      {list:[
        "With tracking +120, each line holds about a fifth fewer characters: in Open Sans at 16 px, a line of about 63 characters drops to about 49. So the paragraph needs one or two more lines. With line height 1.5, each line is also taller.",
        "Together, the paragraph grows by about a quarter: in the same test, 6 lines became 7, and the paragraph got about 25% taller.",
        "A box with a fixed height would cut off the last lines or let them spill over other content. That fails 1.4.12.",
        "You may find the spaced version slower but calmer. Some readers may prefer it, which is why the rule lets them choose."
      ]},
      "The design lesson: never size text boxes exactly to their text. Leave room, or let them grow."
    ]},
    {h:"Audit a real document", body:[
      {h:"Your turn 2"},
      "Choose a real document you have: a letter from a bank or school, a medicine information sheet, a menu, a notice at work, or a web page. Check it against this list. Write yes or no for each point, with a note.",
      {ol:[
        "Is the body text big enough for its readers and reading distance?",
        "Is the line spacing comfortable, about 1.3–1.5?",
        "Are lines about 45–75 characters (or short lines on a phone)?",
        "Is body text flush left (or flush right for right-to-left scripts), not centered or justified in narrow columns?",
        "Is there long text in capitals, underlined or in italics?",
        "Does the text have good contrast with its background?",
        "On screens: does it still work at twice the text size? Is any important text inside a picture?"
      ]},
      "A sample audit is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Document: a printed letter from an energy company.\n1. Body text about 9 pt: no, too small for many readers.\n2. Line spacing about 1.15: no, crowded.\n3. About 95 characters per line across the whole page: no.\n4. Justified, with uneven word gaps: no.\n5. Important warning in capitals and underlined: no.\n6. Black on white: yes.\n7. Not on screen.\nThree fixes: 11–12 pt body, line spacing 1.4, warning in bold sentence case in a light box.", label:"Sample audit for Your turn 2"},
      "Many official documents fail several points, often because they were set to fit as much as possible on one page. Usually, the best fix is not smaller type but fewer words, or a second page. If you chose a well-made document, note what it does right, and use it as a model."
    ]},
    {h:"An accessible flyer", body:[
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u6-l10-s2", start:"flyer-plain", textLabel:"Your brief", t:"Your turn 3: an accessible flyer",
       prompt:"The lab opens a plain A5 flyer for a garden open day. Make it readable for as many people as possible, using this lesson’s checklist. Then save.",
       text:"**An accessible flyer.**\n\nThe lab opens an A5 flyer for a community garden open day. Many of the visitors are older neighbors.\n\n**Make sure that:**\n- No text is smaller than 11 pt, and the main paragraph is at least 12 pt.\n- The paragraph has a line height of about 1.4–1.5.\n- Body text is flush left, not centered or justified.\n- Nothing long is in capitals, underlined or in italics. Use bold for emphasis.\n- Every text has a contrast of at least 4.5 : 1 with what is behind it (the lab shows it under **Color**).\n- No text is placed on a busy picture.\n- The title is at least 20% bigger than the body text.\n\nIf everything doesn’t fit, shorten the paragraph rather than shrinking the text.\n\n**If you add a box behind a text** with **＋ Shape**, the new box goes on top and hides the text, and the lab shows “Blocks overlap”. With the box selected, tap **↓ Send backward** until the text shows again. Then select the text to read its contrast with the box.",
       rubric:["No text is smaller than 11 pt; the main paragraph is at least 12 pt","The paragraph has a line height of about 1.4–1.5 and is flush left","Nothing long is in capitals, underlined or italic","Every text has a contrast of at least 4.5 : 1","No text is placed on a busy picture","I saved my flyer"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Title: “Community Garden Open Day”, 26 pt bold, dark green (#1F4D3A, 9.63 : 1 on white), two lines, flush left.\nDate and place: 14 pt bold, near-black.\nParagraph: shortened from 32 to 25 words (“Free seedlings, a composting demonstration, a children’s planting corner, and tea and cake. Everyone is welcome; no experience needed. Bring gloves if you have them.”), 12.5 pt Atkinson Hyperlegible, line height 1.45, flush left.\nCall to action: “Sign up for a free plot at the welcome tent.” 13 pt bold, near-black (#222222) in a pale green box (#E3F1E6), contrast 13.63 : 1. The box was added with ＋ Shape and sent behind the text with ↓ Send backward.\nNo capitals, no underlines, no picture behind any text.", label:"Model answer to Your turn 3"},
      "The model gained space by shortening the paragraph, not by shrinking it. It uses one typeface designed for legibility, but Open Sans or Inter at the same settings would work almost as well. What made the biggest difference was size, spacing and alignment."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Shrinking text to fit everything","Cut words, or use more space"],["Boxes sized exactly to their text","Leave room, or let boxes grow"],["Important text in a picture","Real text, styled with type"],["Warnings in capitals, underlined","Bold, sentence case, perhaps in a box"],["Promising that a special font fixes dyslexia","Good defaults, and let readers choose"]]}
    ]},
    {h:"Key words", body:[
      {terms:["wcag","wcag-text-spacing","resize-text","images-of-text","specialized-dyslexia-font"]}
    ]},
    {h:"More key words", body:[
      {terms:["inclusive-design","screen-reader","contrast-ratio"]},
      "Read more: [Understanding Success Criterion 1.4.12 Text Spacing](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing) from the W3C."
    ]}
   ],
   try:[
    {id:"d1u6-l10-x1", after:0, type:"match", q:"Match each WCAG success criterion to what it asks.", pairs:[
      ["1.4.4 Resize Text","Text can be made 200% bigger without losing content","Readers can make text bigger with their browser or their device."],
      ["1.4.5 Images of Text","Use real text, not pictures of text","Logos are an exception to this rule."],
      ["1.4.10 Reflow","Content works at 320 px wide without scrolling sideways","At this width, the lines should wrap and not run off the screen."],
      ["1.4.12 Text Spacing","Nothing breaks when readers increase spacing","The criterion covers the space between lines, paragraphs, letters and words."]
    ]},
    {id:"d1u6-l10-x2", after:1, type:"number", q:"Body text is 18 px. Under WCAG 1.4.12, a reader may set the space after paragraphs to at least how many pixels?", answer:36, tol:0, unit:"px", why:"The space after paragraphs is at least 2 times the font size, so 18 × 2 = 36 px.", wrongs:[{v:27, tol:0, why:"You multiplied by 1.5, which is the value for line height."},{v:2.16, tol:0.01, why:"You multiplied by 0.12, which is the value for letter spacing."}]},
    {id:"d1u6-l10-x3", after:1, type:"mcq", q:"What does WCAG 1.4.12 Text Spacing require of a designer?", options:[
      {t:"That content still works when readers apply the spacing values", ok:true, why:"Your page has to keep working when readers change the spacing. You can choose the default spacing yourself."},
      {t:"That every page uses line height 1.5 and letter spacing 0.12 by default", why:"W3C says that content doesn’t have to use these values."},
      {t:"That all text is at least 18 px", why:"This criterion is about spacing. It doesn’t ask for a text size."},
      {t:"That text is justified", why:"WCAG’s advice is to avoid justified text."}
    ]},
    {id:"d1u6-l10-x4", after:2, type:"mcq", q:"A town posts its bus schedule on its website as a photo of the printed schedule. Which problems does this cause?", options:[
      {t:"Readers can’t enlarge, reflow or listen to it", ok:true, why:"Images of text fail 1.4.5, and they make it hard to meet other needs too."},
      {t:"None, as long as the photo is sharp and taken in good light", why:"Even a sharp photo is still a picture, so it doesn’t behave like text."},
      {t:"Only that it loads a little slowly", why:"A slow photo is a small problem. It’s worse that some people can’t use the schedule."},
      {t:"It fails only the contrast rule", why:"The photo fails several needs, and contrast is only one of them."}
    ]},
    {id:"d1u6-l10-x5", after:3, type:"mcq", q:"According to the studies Kevin Larson summarized, why is text in capitals read more slowly?", options:[
      {t:"Readers have much more practice with lowercase", ok:true, why:"Larson says that it’s a practice effect: we read lowercase much more often."},
      {t:"Words in capitals lose their outline shape, and readers recognize words by their outline", why:"Research doesn’t support this idea. We recognize the letters, not the outline of the word."},
      {t:"Capitals are harder for screens to draw", why:"People also read capitals more slowly in print, so screens aren’t the reason."},
      {t:"Capitals are always smaller", why:"Capitals are taller than lowercase letters."}
    ]},
    {id:"d1u6-l10-x6", after:3, type:"sort", q:"Does each choice help most readers, or make reading harder?", buckets:["Helps","Makes it harder"], items:[
      {t:"Body text flush left", b:0, why:"Every line starts at the same straight edge, so readers find it easily."},
      {t:"A long warning in capitals and underlined", b:1, why:"Capitals and underlines both slow people down, and this warning is long."},
      {t:"Line spacing of about 1.5", b:0, why:"Both WCAG AAA and the BDA recommend spacing of about 1.5."},
      {t:"Justified text in narrow columns", b:1, why:"In narrow columns, justified text gets uneven gaps and rivers."},
      {t:"Bold for emphasis", b:0, why:"Bold words stand out, and their letters don’t get crowded."},
      {t:"Links shown by color alone", b:1, why:"Some readers can’t see the difference in color, so they’ll miss the links."}
    ]},
    {id:"d1u6-l10-x7", after:4, type:"mcq", q:"A teacher asks whether to print all worksheets in a special dyslexia font. What is the most accurate advice?", options:[
      {t:"Studies show no reliable gain; use clear type and let students choose", ok:true, why:"The evidence doesn’t support special fonts, but it still matters what students like to read."},
      {t:"Yes: research shows that these fonts double the reading speed of every student who has dyslexia", why:"Research found no consistent effect on reading speed or accuracy."},
      {t:"No font choice matters at all, so use any decorative font", why:"Font choice does matter, because readers need clear letter shapes."},
      {t:"Use capitals for everything instead", why:"People read capitals more slowly."}
    ]},
    {id:"d1u6-l10-x8", after:6, type:"mcq", fig:'<svg viewBox="0 0 340 130"><rect class="d-gold" x="10" y="14" width="150" height="56" rx="6" stroke-width="2"/><rect class="d-softf" x="22" y="26" width="126" height="6"/><rect class="d-softf" x="22" y="42" width="126" height="6"/><rect class="d-softf" x="22" y="58" width="126" height="6"/><rect class="d-rose" x="22" y="74" width="80" height="6" stroke-width="1"/><rect class="d-gold" x="180" y="14" width="150" height="76" rx="6" stroke-width="2"/><rect class="d-softf" x="192" y="26" width="126" height="6"/><rect class="d-softf" x="192" y="42" width="126" height="6"/><rect class="d-softf" x="192" y="58" width="126" height="6"/><rect class="d-softf" x="192" y="74" width="80" height="6"/><text x="85" y="118" text-anchor="middle" font-weight="bold">B</text><text x="255" y="118" text-anchor="middle" font-weight="bold">A</text></svg>', alt:"Two boxes after a reader increased the text spacing. In B, the box kept its height and the last line spills out below it. In A, the box grew taller and all four lines are inside it.", q:"A reader turned on bigger text spacing. Which box passes WCAG 1.4.12?", options:[
      {t:"A", ok:true, why:"The box in A grew with the text, so you can still read everything."},
      {t:"B", why:"The box in B couldn’t grow, so the last line spills out of it."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Fix one thing for one reader", how:["Think of someone who finds reading hard: an older relative, a friend with dyslexia, a colleague reading in a second language.","Remake one thing they read from you, such as a note, a recipe or a set of instructions, with the checklist from Your turn 2."]},
     {t:"Test a website", how:["Zoom a website you use to 200%, or set your phone to the largest text.","Can you still read and use everything? Note one problem."]},
     {t:"Reflect", how:["Which accessibility idea was new to you?","Which myth had you believed before?"]}
   ], proof:"Your notes on the WCAG spacing test, an audit of a real document and a saved accessible flyer."},
   sources:[
     {t:"W3C: Understanding Success Criterion 1.4.12 Text Spacing", url:"https://www.w3.org/WAI/WCAG22/Understanding/text-spacing"},
     {t:"W3C: Understanding Success Criterion 1.4.4 Resize Text", url:"https://www.w3.org/WAI/WCAG22/Understanding/resize-text"},
     {t:"British Dyslexia Association: Dyslexia Style Guide", url:"https://www.bdadyslexia.org.uk/advice/employers/creating-a-dyslexia-friendly-workplace/dyslexia-friendly-style-guide"},
     {t:"Larson: The Science of Word Recognition (Microsoft Typography)", url:"https://learn.microsoft.com/typography/develop/word-recognition"},
     {t:"Wery and Diliberto (2017), The effect of a specialized dyslexia font, OpenDyslexic, on reading rate and accuracy (Annals of Dyslexia, open access)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC5629233/"},
     {t:"Azzarello et al. (2026), Does font improve reading in dyslexic children? A meta-analysis (Annals of Dyslexia)", url:"https://strathprints.strath.ac.uk/97732/"}
   ]
  },
  /* ===================== LESSON 11 · Plan the type for an article (shown 13th) ===================== */
  {id:"d1u6-l11", title:"Plan the type for an article", minutes:60,
   hook:{q:"Before setting a long text, what do experienced designers usually decide first?", options:["The body text: its size, leading and line length","The color of the headline","Which picture to use"], answer:0,
     reveal:"**The body text.** Readers spend most of their time in the body, so designers set it first, then build the headings, notes and details around it. In this lesson you write a type plan for the tool library article from lesson 1. In the last lesson, you set the article again from your plan."},
   goals:[
     "Use the ideas of this unit as a checklist for setting text",
     "Write a type plan with sizes, leading, line length and alignment",
     "Find the problems in a weak type plan",
     "Adapt a type plan for a phone screen"
   ],
   learn:[
    {h:"The unit as a checklist", body:[
      {lead:"You now have a question for each part of setting text."},
      {table:[["Lesson","Ask yourself"],["1 Text size","Right size for the job and the distance?"],["2 Type scales","One scale with clear steps?"],["3 Line spacing","Body about 1.3–1.5, headings tighter?"],["4 Line length","About 45–75 characters per line?"],["5 Tracking and kerning","Capitals tracked a little, body at 0?"],["6 Alignment","A straight starting edge, a gentle rag?"],["7 Hierarchy","Four to six clear styles? Headings close to their text?"],["8 Small marks","Right dashes, quotes and numbers?"],["9 Screens","Works at bigger text and in dark mode?"],["10–11 Writing systems","A font for each script, the right direction?"],["12 Accessibility","Passes contrast, spacing and size checks?"]]},
      "Not every question applies to every page. This article is in English and printed, so lessons 9 to 11 matter less here. Use the table as a checklist when a page feels hard to read and you don’t know why."
    ]},
    {h:"Plan before you set", body:[
      "Designers often write a short **type plan** (also called a type spec) before they set a long text. It saves time, keeps the page consistent and makes changes easy.",
      {ol:[
        "Read the text and mark its parts: kicker, headline, standfirst, byline, body, quote, information box.",
        "Choose the **body**: typeface, size, line height and line length for the medium.",
        "Build the other sizes from a **scale**.",
        "Decide **alignment**, the **paragraph signal** (indent or space) and the **spacing** around headings.",
        "Decide the **details**: tracking for capitals, dashes, quotation marks, number formats."
      ]},
      {ex:"Medium: A4, printed, read at about 40 cm.\nBody: Open Sans 10.5 pt, line height 1.45, two columns of 255 pt (about 45 characters), flush left, space between paragraphs 6 pt.\nScale: ratio 1.333 from 10.5 pt: 14, 18.7, 24.9, 33.2 pt.\nHeadline 33 pt, line height 1.1. Standfirst 14 pt. Kicker 9 pt capitals, tracking +100. Byline and notes 9 pt.\nDetails: en dashes in ranges, curly quotes, prices as $0–$20.", label:"Example: a type plan"}
    ]},
    {h:"Your type plan", body:[
      {h:"Your turn 1"},
      {lab:"design", tool:"type", task:"d1u6-l11-s1", textLabel:"Your brief", t:"Your turn 1: a type plan for the article",
       prompt:"Write a type plan for the tool library article from lesson 1. Use the Hierarchy builder for your sizes and the Type tester to check your body setting with the real text. Write the plan down.",
       text:"**A type plan for the article.**\n\nThe practice article is “The library where you borrow a drill, not a book”, from lesson 1. It will be printed on A4.\n\n1. In the Type Studio, open **Type tester**. Under **Units**, choose **Print (pt)**: sizes are then in points, from 6 to 54 pt in half points, so a print size like 11.5 pt is possible. Paste one paragraph of the article into **Your own text**. Choose a typeface, size and line height for the body. Set the **Line length** so the meter is green. On a phone, turn it sideways for this step.\n2. Open **Hierarchy**. Make sure **Units** is still **Print (pt)**, and set **Body size** to the same body size in points. Choose a ratio that suits a printed article.\n3. Write your plan: body (typeface, size, line height, line length), headline, standfirst, kicker, byline, quote and information box, with alignment and the paragraph signal.\n4. Add the details: tracking for capitals, dashes and quotation marks.",
       rubric:["I tested my body setting with a real paragraph of the article","My body line length is in the green range","My other sizes come from one scale","My plan names alignment and one paragraph signal","My plan includes tracking for capitals and the right dashes and quotes"]},
      "A model plan is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Body: EB Garamond 11.5 pt (its small letters are short, so it needs a little more size), line height 1.4, flush left, a blank line between paragraphs (the Poster Desk has no indent setting).\nLayout: two columns of about 255 pt each (three grid columns), about 55 characters per line.\nScale: ratio 1.25 from 11.5: 14.4, 18, 22.5, 28.1 pt. On the Poster Desk, sizes move in half points, so use 14.5, 18, 22.5 and 28.\nKicker: “NEIGHBORHOOD”, Inter 9 pt bold, capitals, tracking +120, rust color.\nHeadline: EB Garamond 28 pt bold, line height 1.1, broken by meaning: “The library where you borrow / a drill, not a book”.\nStandfirst: EB Garamond 14.5 pt, **Italic** checked, line height 1.3. (Most of the lab’s typefaces have a true italic. Pacifico, Bebas Neue, Comic Relief and the Noto fonts don’t, so with those, use a larger size or a gray color instead.)\nByline: Inter 9 pt.\nPull quote: “People come in for a tool and leave with a new neighbor.” EB Garamond 18 pt, **Italic** checked.\nInformation box: Inter 9.5 pt on a pale tint, “Open Tuesday–Saturday, 10 a.m. to 6 p.m.”", label:"Model answer to Your turn 1"},
      "The model uses a serif for reading and a sans serif for small labels: a common pairing from Unit 5. Your plan can be very different and just as good. Check that every number has a reason you can explain."
    ]},
    {h:"Fix a weak type plan", body:[
      {h:"Your turn 2"},
      "A volunteer wrote this plan for a printed A4 flyer. Critique it.",
      {ex:"Body: Open Sans 9 pt, line height 1.1, one column across the whole page (about 110 characters per line), justified.\nParagraphs: a first-line indent and an empty line between them.\nHeadline 20 pt. Standfirst 18 pt. Subheadings 17 pt. Byline 10 pt.\nDetails: \"straight quotes\", opening hours written 9-5, a label in capitals with tracking 0.", label:"A weak type plan"},
      {ol:[
        "Find at least five problems. For each one, name the lesson that covers it.",
        "Rewrite the plan so that every number has a reason."
      ]},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**Answers to Your turn 2.**",
      {table:[["Problem","Better"],["9 pt body is small for many readers","10.5–12 pt (lesson 1)"],["Line height 1.1 is crowded","About 1.4 (lesson 3)"],["About 110 characters per line","Two columns of about 45–75 characters (lesson 4)"],["Justified, with no plan for hyphens","Flush left (lesson 6)"],["An indent and an empty line together","One paragraph signal (lesson 3)"],["20, 18 and 17 pt are too close to show three levels","One scale, for example body 11 pt and ratio 1.333: 14.5, 19.5 and 26 pt (lesson 2)"],["Straight quotes, a hyphen in 9-5, capitals at 0","Curly quotes, 9–5 with an en dash, capitals at +50 to +120 (lessons 5 and 8)"]]},
      "Each fix comes from a different lesson. That is why a plan is worth writing: it makes you check every part once, before you set anything."
    ]},
    {h:"The same article on a phone", body:[
      {h:"Your turn 3"},
      "The newsletter will also go on the neighborhood’s website, and most people will read it on a phone. Write a second type plan for the same article on a phone screen. Lesson 9 has the settings for screens.",
      {ol:[
        "Change the units to pixels and choose a body size for a phone.",
        "Choose a smaller ratio, and work out the sizes.",
        "Decide the line height, the measure and the paragraph signal for one phone column.",
        "Say what happens to the pull quote and the information box."
      ]},
      "A model plan is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Body: EB Garamond 19 px (it looks small, so it needs more than Open Sans would), line height 1.5, one column the width of the screen, about 35–40 characters per line, flush left, space between paragraphs.\nScale: ratio 1.2 from 19 px: 22.8, 27.4 and 32.8 px.\nHeadline: 33 px, line height 1.15, about three lines on a phone.\nStandfirst: 23 px. Kicker and byline: 14 px, the smallest size on the page.\nPull quote: 23 px between paragraphs, or left out, because on a phone it can look like a repeated paragraph.\nInformation box: full width, after the last paragraph.", label:"Model answer to Your turn 3"},
      "The print plan and the phone plan share the typefaces, the order of styles and the small marks. Only the numbers change. That is normal: each medium gets its own plan."
    ]},
    {h:"Common mistakes in planning", body:[
      {table:[["Mistake","Better"],["Starting with the headline","Plan the body first, then build the rest from it"],["Choosing every number by eye, one at a time","Write a plan with one scale"],["Using the print plan on a phone","Make a plan for each medium"],["A plan with no reasons","Give each number a reason you can explain"]]}
    ]},
    {h:"Key words", body:[
      {terms:["body-text","type-scale","leading","measure"]},
      "Read more: [Summary of key rules](https://practicaltypography.com/summary-of-key-rules.html) in Butterick’s Practical Typography, a one-page checklist you can compare with your plan."
    ]}
   ],
   try:[
    {id:"d1u6-l11-x1", after:0, type:"match", q:"Match each problem to the setting that most directly fixes it.", pairs:[
      ["The eye loses its place at the end of each very long line","Line length","Shorter lines help the eye keep its place, so make the column narrower or use two."],
      ["The lines of a paragraph almost touch","Line spacing","Raise the line spacing to about 1.3–1.5, so the lines have room."],
      ["A label in capitals looks crowded","Tracking","Add about +50 to +120 of tracking, so the capitals have some space between them."],
      ["A long paragraph is centered","Alignment","Set the paragraph flush left, so every line starts in the same place."],
      ["Every line looks equally important","Hierarchy","Make clear steps between the levels, so readers can see what’s most important."]
    ]},
    {id:"d1u6-l11-x2", after:1, type:"order", q:"Put these steps for setting a long text in a sensible order.", items:[
      {t:"Read the text and mark its parts", why:"Read first, because you need to know what kind of text you’re setting."},
      {t:"Choose the body size, leading and line length", why:"Readers spend most of their time on the body text, so get it right early."},
      {t:"Build the other sizes from a scale", why:"The sizes of the headings come from the body size, so you need that first."},
      {t:"Decide alignment, paragraph signals and spacing", why:"Now you have your sizes, and you can organize the text on the page."},
      {t:"Check the small marks and numbers", why:"Look at small details at the end, just before the final check."}
    ]},
    {id:"d1u6-l11-x3", after:1, type:"number", q:"A type plan uses a body of 10 pt and a ratio of 1.5. The headline is two steps up. What size is it?", answer:22.5, tol:0.1, unit:"pt", why:"One step up is 10 × 1.5 = 15. The second step is 15 × 1.5 = 22.5 pt.", wrongs:[{v:15, tol:0.1, why:"You went up only one step."},{v:30, tol:0.1, why:"You multiplied by 3. For two steps, multiply by 1.5 twice."},{v:20, tol:0.1, why:"You added 5 pt twice. In a scale, you multiply each time."}]},
    {id:"d1u6-l11-x4", after:3, type:"mcq", q:"You use EB Garamond for the body text. Why might it need a slightly bigger size than Open Sans to look comfortable?", options:[
      {t:"Its small letters are shorter, so it looks smaller", ok:true, why:"Each typeface fills the size box in its own way, and EB Garamond’s small letters fill less of it."},
      {t:"Serif typefaces must always be set at 14 pt or more in printed documents", why:"There’s no rule like this. The right size depends on the typeface."},
      {t:"EB Garamond has no lowercase letters", why:"EB Garamond has all the lowercase letters."},
      {t:"Printers can’t print small serifs", why:"Serifs print well at normal sizes."}
    ]},
    {id:"d1u6-l11-x8", after:5, type:"mcq", q:"A type plan lists: headline 20 pt, standfirst 18 pt, subheadings 17 pt. What is the main problem?", options:[
      {t:"The sizes are too close to show three different levels", ok:true, why:"Readers need to see clear steps from one level to the next, like the steps of a scale."},
      {t:"The headline is too big for an article", why:"20 pt isn’t very big for a headline on an A4 page."},
      {t:"A plan shouldn’t name sizes; they are chosen while setting", why:"You write a type plan to decide things like sizes before you start."},
      {t:"Subheadings must always be bigger than the standfirst", why:"Subheadings are usually smaller than the standfirst."}
    ]},
    {id:"d1u6-l11-x9", after:7, type:"mcq", q:"You move a print article plan to a phone screen. Which change makes sense?", options:[
      {t:"Pixels, a smaller ratio and one column of about 35–45 characters", ok:true, why:"On a phone you work in pixels, and a narrow screen needs smaller headings and one column."},
      {t:"Keep two columns of 255 pt each", why:"Two columns don’t fit on a phone. Each one would have only a few words per line."},
      {t:"Keep the 11.5 body size and the same scale, because the article hasn’t changed", why:"The article is the same, but a phone isn’t a printed page, so the numbers have to change."},
      {t:"Set the body at 12 px so more words fit on each line", why:"12 px is too small on a phone. It’s better to accept shorter lines."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Plan something real", how:["Choose a real text: a club newsletter, a family recipe collection, a report or a blog post.","Write a type plan for it before you open any app, and check it against the table at the top of this lesson."]},
     {t:"Reflect", how:["Which number in your plan was the hardest to choose?","Which lesson of this unit did you look back at most?"]}
   ], proof:"Two written type plans for the article (print and phone) and your notes on the weak plan."},
   sources:[
     {t:"Butterick’s Practical Typography: Summary of key rules", url:"https://practicaltypography.com/summary-of-key-rules.html"}
   ]
  },
  /* ===================== LESSON 14 · Practice: set a one-page article (shown 14th) ===================== */
  {id:"d1u6-l14", title:"Practice: set a one-page article", minutes:60,
   hook:{q:"You want to compare your first and final versions of a page fairly. What is the best way to look at them?", options:["Both at real size: 100% zoom, or printed","Both shrunk to fit on a phone screen","The final one at 100%, the first one from memory"], answer:0,
     reveal:"**Both at real size.** Small type can only be judged at the size people will read it. In this lesson you set the tool library article again from your type plan, compare it with your starting version, and test both with a real reader."},
   goals:[
     "Set a one-page article from your type plan",
     "Compare your starting and final versions, and explain what changed",
     "Test two versions with a reader, fairly"
   ],
   learn:[
    {h:"Set the article again", body:[
      "Now return to the task you did at the very start of this unit. Use your type plan from lesson 13. The lab shows your starting version together with this one, with a line you drag to compare them.",
      {h:"Your turn 1"},
      {lab:"design", tool:"poster", task:"d1u6-l1-s0-after", start:"poster-blank", textLabel:"Your brief", t:"Final task: set a one-page article",
       prompt:"Set the tool library article on an A4 page again, using your type plan and what you learned in this unit. Put every part on the page. Then save, and compare it with your starting version.",
       text:"**Final task: set a one-page article.**\n\nThis is the same task as in lesson 1, with the same practice article. You may copy and paste the words.\n\n**Kicker:** Neighborhood\n\n**Headline:** The library where you borrow a drill, not a book\n\n**Standfirst:** A tool library in an old store on Mill Road lends ladders, sewing machines and tents to anyone with a membership card.\n\n**Byline:** By Ana Okafor\n\n**Body, four paragraphs:**\nMost of us own tools we use once or twice a year: a ladder for the gutters, a drill for one shelf, a tent for one summer trip. The Mill Road Tool Library asks a simple question. Why should every home buy its own?\n\nMembers pay a small yearly fee, or nothing if money is tight. They can borrow up to three items at a time for one week. Volunteers check every tool when it comes back and fix what they can.\n\nThe library opened two years ago with forty donated tools. Today it has more than six hundred, from pressure washers to pasta makers. On Saturday mornings, volunteers also run a short class for people who have never used a drill.\n\n“People come in for a tool and leave with a new neighbor,” says Leila Haddad, one of the founders. “That was the part we didn’t plan.”\n\n**Information box:** Open Tuesday–Saturday, 10 a.m. to 6 p.m. · 14 Mill Road · Membership $0–$20 a year\n\n**Ideas from this unit:** follow your type plan; set the body first; keep about 45–75 characters per line; use one scale; track capitals a little; break the headline by meaning; check dashes and quotes. The lab’s **Before and after** panel shows your starting version and this one, with a line you drag to compare them.\n\n**Lab tips:** for italic, check **Italic**. Most typefaces here have a true italic, but Pacifico, Bebas Neue, Comic Relief and the Noto fonts stay upright. For a tinted box behind text, add it with **＋ Shape**, then tap **↓ Send backward** until the text shows on top. If a block overlaps the one below it, select the upper block and tap **↧ Make room below**.",
       rubric:["Every part of the article is on my page","The headline is clearly the first thing I notice","The body text is easy to read when I view the page at 100% zoom","Body lines are neither very long nor very short","The kicker, standfirst, byline and information box look different from the body","I saved my page in the lab"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {fig:'<svg viewBox="0 0 340 250"><rect class="d-panel" x="70" y="8" width="200" height="232" stroke-width="2"/><rect class="d-rose" x="84" y="20" width="50" height="5" stroke-width="1"/><rect class="d-inkf" x="84" y="30" width="172" height="13"/><rect class="d-inkf" x="84" y="47" width="110" height="13"/><rect class="d-softf" x="84" y="68" width="130" height="6"/><rect class="d-softf" x="84" y="78" width="100" height="6"/><rect class="d-soft" x="84" y="92" width="50" height="4" stroke-width="1"/><path class="d-ink" d="M84 102 H256" stroke-width="1"/><g><rect class="d-softf" x="84" y="112" width="80" height="3"/><rect class="d-softf" x="84" y="118" width="80" height="3"/><rect class="d-softf" x="84" y="124" width="80" height="3"/><rect class="d-softf" x="84" y="130" width="60" height="3"/><rect class="d-softf" x="84" y="142" width="80" height="3"/><rect class="d-softf" x="84" y="148" width="80" height="3"/><rect class="d-softf" x="84" y="154" width="80" height="3"/><rect class="d-softf" x="84" y="160" width="70" height="3"/><rect class="d-softf" x="84" y="172" width="80" height="3"/><rect class="d-softf" x="84" y="178" width="80" height="3"/><rect class="d-softf" x="84" y="184" width="80" height="3"/><rect class="d-softf" x="84" y="190" width="50" height="3"/></g><g><rect class="d-softf" x="176" y="112" width="80" height="3"/><rect class="d-softf" x="176" y="118" width="80" height="3"/><rect class="d-softf" x="176" y="124" width="72" height="3"/><rect class="d-inkf" x="176" y="136" width="80" height="6"/><rect class="d-inkf" x="176" y="146" width="64" height="6"/><rect class="d-softf" x="176" y="160" width="80" height="3"/><rect class="d-softf" x="176" y="166" width="80" height="3"/><rect class="d-softf" x="176" y="172" width="54" height="3"/><rect class="d-gold" x="176" y="186" width="80" height="40" stroke-width="1"/></g><text class="s" x="20" y="27">kicker</text><text class="s" x="20" y="48">headline</text><text class="s" x="14" y="78">standfirst</text><text class="s" x="20" y="96">byline</text><text class="s" x="20" y="160">body</text><text class="s" x="276" y="146">pull</text><text class="s" x="276" y="160">quote</text><text class="s" x="276" y="206">info</text><text class="s" x="276" y="220">box</text></svg>', alt:"A sketch of the model article page. At the top: a small colored kicker, a two-line headline, a two-line standfirst and a short byline, then a thin rule. Below, two columns of body text, with a blank line between paragraphs. In the right column, a two-line pull quote in larger dark type, then more body text, then an information box with a tinted background at the bottom.", cap:"The model page for Your turn 1, as a sketch."},
      {ex:"Margins: 36 pt, the grid’s margins.\nTop: “NEIGHBORHOOD” kicker, then the headline on two lines across the full width, then the standfirst in EB Garamond italic across about two thirds of the width, then the byline.\nA thin rule under the byline.\nBody: two columns of about 255 pt (three grid columns each) with a 12 pt gutter, EB Garamond 11.5 pt, line height 1.4, flush left, a blank line between paragraphs.\nPull quote: between the third and fourth paragraphs, in the right column, EB Garamond 18 pt with Italic checked.\nInformation box: at the bottom of the right column, Inter 9.5 pt on a pale tint box sent behind the text, “Tuesday–Saturday” and “$0–$20” with en dashes.\nPicture: none; the pull quote gives the page its second point of interest.", label:"Model answer to Your turn 1"},
      "Every number in the model comes from the plan. The two columns keep the measure at about 55 characters, the scale gives clear steps, and the small marks are right. Your page can look very different and be just as strong. Check it against the rubric and the checklist at the start of lesson 13."
    ]},
    {h:"Test and compare", body:[
      {h:"Your turn 2"},
      "Compare your two versions. Open the comparison in the Design Lab and drag the slider, or export both and put them side by side. On a phone, the comparison panel is too small to read body text, so exporting both is easier there.",
      {ol:[
        "**View at 100%.** On a computer, set the zoom to 100%. On a phone, zoom in until the page is its real printed size, or export both pages and print them. Read one paragraph of each.",
        "**Describe** each version: sizes, line lengths, alignment, the number of styles.",
        "**Analyze:** go through the checklist table at the start of lesson 13 for each version.",
        "**Judge:** which one would a neighbor actually read to the end? Why?",
        "Answer two more questions: **which change made the biggest difference?** And **which part of setting text do you still find hard?**"
      ]},
      "An example comparison is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Start: the headline was 18 pt, only a little bigger than the body, centered. The body was one block across the whole page, 10 pt, about 110 characters per line, line height 1.2, with an empty line and an indent between paragraphs. No kicker style; the byline looked like body text. Straight quotes and hyphens in the hours.\nFinal: a type plan with one scale; two columns of about 55 characters; line height 1.4; space between paragraphs only; four clear levels; a tracked kicker; curly quotes and en dashes.\nBiggest difference: line length. The first version was tiring after two lines.\nStill hard: tracking the headline by eye. I tried −10, then went back to 0.", label:"Example comparison"},
      "If your two versions look similar, that is fine too: maybe you already set text well. Then look for the small things: the rag, the dashes, the space around the headline. Typography is mostly many small decisions, each made on purpose."
    ]},
    {h:"A reader test", body:[
      {h:"Your turn 3"},
      "Designers test pages with real readers. Do a small test with one friend or family member.",
      {ol:[
        "Print or export both versions. Don’t say which one is new.",
        "Ask them to read the first paragraph of each at a normal reading distance.",
        "Ask: which was easier to read, and why? Which one would you read to the end?",
        "Write down their answers in their own words, and one thing you would change because of them."
      ]},
      "What such tests usually show is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**What reader tests usually show.**",
      {list:[
        "Most readers choose the version with a comfortable size, line length and spacing, even if they can’t say why. Good setting is mostly invisible.",
        "Their reasons are often feelings: “calmer”, “less tiring”, “looks more professional”. Turn them into settings. “Calmer” often means more line spacing or fewer styles.",
        "If your reader chose the first version, ask what they liked. A bigger size or bolder text may suit their eyes better. That is useful information, not a failure.",
        "One reader is not research. It is a quick check that catches problems you have stopped seeing."
      ]}
    ]},
    {h:"Keep going", body:[
      "You can now set text: size and scale, leading, measure, spacing, alignment, hierarchy, the small marks, screens, other writing systems and accessible type. Every later unit uses these skills, because almost every design contains words.",
      "Next, **Unit 7** is about **layout and grids**: page formats and margins, columns and gutters, baseline grids that line text up across a page, and layouts that change between phones and computers. The leading and measure you chose in this unit are where a good grid starts.",
      {tip:"Keep your type plan from this lesson. Copy it, change the numbers and use it for your next newsletter, report or website."}
    ]},
    {h:"Common mistakes in practice", body:[
      {table:[["Mistake","Better"],["Shrinking text to fit everything on one page","Cut words, use columns or add a page"],["Checking only at a small zoom","View at 100%, or print it"],["Skipping the small marks","Check dashes, quotes and numbers last"],["Asking a reader “Is my new one better?”","Show both without saying which is new"]]}
    ]},
    {h:"Key words", body:[
      {terms:["measure","leading","typographic-hierarchy"]},
      "Read more: [Typography in ten minutes](https://practicaltypography.com/typography-in-ten-minutes.html) in Butterick’s Practical Typography, a short summary of the most important rules."
    ]}
   ],
   try:[
    {id:"d1u6-l11-x5", after:1, type:"mcq", fig:'<svg viewBox="0 0 340 150"><rect class="d-panel" x="110" y="8" width="120" height="120" stroke-width="2"/><rect class="d-inkf" x="122" y="18" width="80" height="9"/><rect class="d-softf" x="122" y="36" width="96" height="3"/><rect class="d-softf" x="122" y="42" width="96" height="3"/><rect class="d-softf" x="122" y="48" width="96" height="3"/><rect class="d-softf" x="122" y="54" width="96" height="3"/><rect class="d-softf" x="122" y="60" width="96" height="3"/><rect class="d-softf" x="122" y="66" width="96" height="3"/><rect class="d-softf" x="122" y="72" width="96" height="3"/><rect class="d-softf" x="122" y="78" width="96" height="3"/><rect class="d-softf" x="122" y="84" width="70" height="3"/><text class="s" x="170" y="146" text-anchor="middle">one column across the whole page</text></svg>', alt:"A sketch of an A4 page with a headline and then one block of small body text whose lines run across the whole width of the page.", q:"An article’s body text is in one column across a whole A4 page at 10 pt. What’s the best advice?", options:[
      {t:"Lines are too long; use two columns or a narrower one", ok:true, why:"Each line has about 100 characters or more, which is too many."},
      {t:"It is fine, because type that small is quick to read across even a very wide page", why:"With small type, even more characters fit on each line, so the lines are too long."},
      {t:"Center the text so that it looks tidier", why:"A long text is harder to read when it’s centered."},
      {t:"Justify it to fill the page", why:"If you justify the text, the lines are still too long."}
    ]},
    {id:"d1u6-l11-x7", after:1, type:"spot", q:"Tap the details that are set wrongly in this information box.", ask:"set wrongly", parts:["Open ", {t:"Tuesday-Saturday", flag:true, why:"The days are a range, so you need an en dash: Tuesday–Saturday."}, ", ", {t:"10 a.m.", flag:false, why:"The time “10 a.m.” is set correctly."}, " to 6 p.m. · Membership ", {t:"$0–$20", flag:false, why:"The prices are a range, so the en dash is right."}, " a year · Ask about our ", {t:"kids'", flag:true, why:"The apostrophe is straight, and printed text needs a curly one: kids’."}, " classes"]},
    {id:"d1u6-l11-x6", after:3, type:"mcq", q:"You compare your old and new page design. Which comment judges a change by what it does for the reader?", options:[
      {t:"“In the final version, a neighbor can read to the end without losing her place.”", ok:true, why:"The sentence says how the change helps the person who reads the page."},
      {t:"“I like the serif more, because serifs have always been my favorite kind of type.”", why:"The writer likes serifs, but doesn’t say how they help the reader."},
      {t:"“The final version uses two columns.”", why:"The sentence describes the page, but it doesn’t say if two columns are better."},
      {t:"“The first one is bad.”", why:"“Bad” doesn’t help anyone if there’s no reason."}
    ]},
    {id:"d1u6-l14-x1", after:3, type:"mcq", q:"Your final page looks good at Fit zoom on your phone. What should you check before you call it done?", options:[
      {t:"Read a paragraph at 100% zoom, or on a printed copy", ok:true, why:"You can only judge small text at the size people will read it."},
      {t:"Nothing: if it looks good small, it will look good printed", why:"At Fit zoom, a page can look fine even if the text is too small or crowded."},
      {t:"Make the whole page bigger with Zoom, then save", why:"Zoom only changes how you see the page. The page itself stays the same."},
      {t:"Count the number of colors", why:"Colors matter, but now you want to check if people can read the text."}
    ]},
    {id:"d1u6-l14-x2", after:5, type:"mcq", q:"In a reader test, why shouldn’t you say which version is new?", options:[
      {t:"So the reader doesn’t pick the new one just to please you", ok:true, why:"If people know which version is yours, they may say what you’d like to hear."},
      {t:"Because readers can’t understand design words", why:"You can ask in plain words. The reason is that the test should be fair."},
      {t:"So that the test takes less time", why:"The test takes the same time either way."},
      {t:"Because the old version should always lose, so their opinion doesn’t matter", why:"You test because you want to find out which version is better. You don’t know that yet."}
    ]},
    {id:"d1u6-l14-x3", after:5, type:"mcq", q:"A reader says version B “feels calmer”. Which settings most likely explain it?", options:[
      {t:"More line spacing and fewer text styles", ok:true, why:"A page feels calm when it has more space and only a few text styles."},
      {t:"A brighter headline color", why:"A brighter color makes a page feel livelier, not calmer."},
      {t:"Smaller body text", why:"Smaller text usually makes a page feel more crowded."},
      {t:"Justified text with wide gaps between the words", why:"Gaps and rivers make a page look busier."}
    ]}
   ],
   apply:{intro:"Use this practice in your own life. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Set something real", how:["Take the real text you planned for lesson 13’s “Plan something real”, or choose another one.","Set it from your plan, and check it against the table at the start of lesson 13."]},
     {t:"Teach someone", how:["Show a friend your two article pages.","Explain the two changes that made the biggest difference."]},
     {t:"Reflect", how:["Which setting will you check first from now on?","Which part of setting text do you want to practice more?"]}
   ], proof:"A final article page saved in the lab, a written comparison of your starting and final versions, and notes from your reader test."},
   sources:[
     {t:"Butterick’s Practical Typography: Typography in ten minutes", url:"https://practicaltypography.com/typography-in-ten-minutes.html"}
   ]
  }
  ],
  cpBank:[
   {id:"d1u6-cp01", lesson:"d1u6-l1", level:2, q:"A museum label will be read from about 1 meter. A booklet with the same text is read at about 33 cm. Compared with the booklet, how big should the label’s text be to look the same?", options:[
     {t:"About three times bigger", ok:true, why:"People stand about three times farther from the label, so the text should be about three times bigger."},
     {t:"The same size, because the words are the same", why:"The words are the same, but text looks smaller when you stand farther away."},
     {t:"About ten times bigger", why:"1 meter is about three times 33 cm, not ten times."},
     {t:"Smaller, because a label has fewer words than a booklet page", why:"The label may have fewer words, but people still read it from farther away."}
   ]},
   {id:"d1u6-cp02", lesson:"d1u6-l2", level:2, q:"A report uses 11 pt body text with line spacing set to “1.0”, and readers say the page feels crowded. What is the best first change?", options:[
     {t:"Raise the line height to about 1.3–1.5", ok:true, why:"Body text is usually comfortable to read in this range."},
     {t:"Make the text 9 pt so more white space appears", why:"Smaller text is harder to read. Give the lines more leading."},
     {t:"Add an indent and also an empty line between paragraphs", why:"The lines would still be crowded, and one signal for a new paragraph is enough."},
     {t:"Set the line height to 3.0", why:"3.0 is so loose that the lines don’t seem to belong together."}
   ]},
   {id:"d1u6-cp03", lesson:"d1u6-l3", level:2, q:"A website’s article runs across the full width of a large monitor, about 140 characters per line. What should the designer change?", options:[
     {t:"Limit the text column to about 45–75 characters", ok:true, why:"When a line is very long, it’s hard to find the start of the next one."},
     {t:"Make the text smaller so the lines look shorter", why:"If the text is smaller, even more characters fit on each line."},
     {t:"Justify the text", why:"Justified lines are still just as long."},
     {t:"Nothing: research shows long lines are always best", why:"People can read long lines fast, but they prefer medium ones, and they may understand less."}
   ]},
   {id:"d1u6-cp04", lesson:"d1u6-l4", level:2, q:"A business card has the label “BICYCLE REPAIR” in small capitals with no tracking, and the letters crowd each other. What is the best fix?", options:[
     {t:"Add a little tracking, about +50 to +120", ok:true, why:"Capitals need a little extra space between them to look even."},
     {t:"Add +300 tracking", why:"+300 is so wide that the words break apart."},
     {t:"Kern every pair by hand so that the letters touch", why:"The letters already crowd each other, and touching would make it worse."},
     {t:"Switch the label to a script font", why:"Capitals in a script font are harder to read."}
   ]},
   {id:"d1u6-cp05", lesson:"d1u6-l5", level:2, q:"A volunteer centers a 12-line paragraph of instructions on a flyer. Why is this a problem?", options:[
     {t:"Each line starts in a new place, so the eye must search", ok:true, why:"With flush left, every line starts at the same edge, and the eye doesn’t have to search."},
     {t:"Centered text can’t be printed", why:"You can print centered text without any problem. It’s just slow to read."},
     {t:"Centered text uses more ink", why:"The amount of ink doesn’t matter here."},
     {t:"Centered text always has rivers", why:"You get rivers in justified text, not in centered text."}
   ]},
   {id:"d1u6-cp06", lesson:"d1u6-l6", level:2, q:"In a report, each heading is exactly halfway between the paragraph above and the paragraph below. What should change?", options:[
     {t:"More space above each heading and less below it", ok:true, why:"When there’s less space below, readers see that the heading belongs to the text that follows."},
     {t:"More space below each heading than above it", why:"The heading would look like it belongs to the paragraph above it."},
     {t:"Underline the headings so readers can tell them apart from the body", why:"On screens, underlined text looks like a link, and underlines don’t change the spacing."},
     {t:"Make the headings the same size as the body", why:"The headings would be harder to notice, and the spacing would still be wrong."}
   ]},
   {id:"d1u6-cp07", lesson:"d1u6-l7", level:2, q:"Which line is set correctly for a printed program?", options:[
     {t:"Workshops 10–12 · “Bring your own tools” · It’s free", ok:true, why:"The line has an en dash for the range, curly quotes and a curly apostrophe."},
     {t:"Workshops 10-12 · \"Bring your own tools\" · It's free", why:"The line has a hyphen in the range, and the quotes are straight like on a typewriter."},
     {t:"Workshops 10—12 · “Bring your own tools” · It‘s free", why:"The range has an em dash, and the apostrophe has the opening shape."},
     {t:"Workshops 10–12 · ”Bring your own tools” · It’s free", why:"The quote starts with a closing quotation mark."}
   ]},
   {id:"d1u6-cp08", lesson:"d1u6-l8", level:2, q:"An app’s buttons have fixed heights. When readers choose larger text, the labels are cut off. What is the best fix?", options:[
     {t:"Let the buttons grow with their text and let labels wrap", ok:true, why:"When the button grows with its label, people can read all of it."},
     {t:"Block readers from changing the text size", why:"Many readers need bigger text."},
     {t:"Make the default text smaller", why:"Everyone would have smaller text, and the buttons still couldn’t grow."},
     {t:"Replace the labels with pictures of text", why:"A picture of text can’t grow, and a screen reader can’t read it aloud."}
   ]},
   {id:"d1u6-cp09", lesson:"d1u6-l9", level:2, q:"A designer sets a sign in English and Arabic. The Arabic letters appear separated from each other and in the wrong order. What most likely happened?", options:[
     {t:"The software couldn’t join and order Arabic letters", ok:true, why:"Arabic needs software and fonts that join the letters and put them in order from right to left."},
     {t:"Arabic letters are always written separately on signs", why:"Arabic letters are joined, so separate letters are a mistake."},
     {t:"The tracking was too tight", why:"Tight tracking can’t change the order of the letters."},
     {t:"The sign was too small", why:"A small sign can be hard to read, but its letters stay joined and in the right order."}
   ]},
   {id:"d1u6-cp10", lesson:"d1u6-l10", level:2, q:"A school asks whether its website meets WCAG 1.4.12 Text Spacing. What should it test?", options:[
     {t:"Whether text is cut off or overlaps when readers add the spacing", ok:true, why:"The rule asks that people can still read everything after they change the spacing."},
     {t:"Whether every page already uses line height 1.5 by default", why:"A page doesn’t have to use these values from the start."},
     {t:"Whether the text is justified", why:"Justified text comes up in 1.4.8, not in 1.4.12."},
     {t:"Whether the font is a special dyslexia font", why:"WCAG doesn’t ask for any particular font."}
   ]},
   {id:"d1u6-cp11", lesson:"d1u6-l11", level:3, q:"A designer is setting a 6-page printed report. Which order of work is most sensible?", options:[
     {t:"Body text first, then headings from a scale, then details", ok:true, why:"Readers spend most of their time on the body text, and the other sizes depend on it."},
     {t:"Pick headline colors first, then fit the body into what space is left", why:"If the body text only gets the space that’s left, it will be hard to read."},
     {t:"Choose the smallest size that fits all the text on fewer pages", why:"Everyone finds it harder to read text that was made smaller just to save pages."},
     {t:"Set each page separately, with its own sizes", why:"With one plan for all six pages, the report looks consistent."}
   ]},
   {id:"d1u6-cp12", lesson:"d1u6-l12", level:3, q:"A museum makes a sign in English and Japanese. Which plan is best?", options:[
     {t:"A font made for each script, sizes matched by eye, and a check by a Japanese reader", ok:true, why:"This plan covers the main risks: the wrong font, sizes that don’t match, and mistakes in the Japanese."},
     {t:"The same point size for both, so they look equal", why:"Japanese characters fill their squares, so they often look bigger at the same point size."},
     {t:"A Latin font with a brush look for the English, so it matches Japan", why:"A brush font like this relies on a cliché about Japan. It isn’t good typography."},
     {t:"Tracking +200 on the Japanese so it fills the same width as the English", why:"Japanese characters have an even rhythm, and wide tracking breaks it."}
   ]},
   {id:"d1u6-cp13", lesson:"d1u6-l13", level:2, q:"A designer builds a scale with body 16 px and ratio 1.5 for a long article on a phone. Headings break into five lines. What is the best fix?", options:[
     {t:"Use a smaller ratio, such as 1.2", ok:true, why:"With a smaller ratio, the headings don’t get too big for the narrow screen."},
     {t:"Make the body text 12 px so the headings shrink too", why:"12 px is hard to read on a phone."},
     {t:"Keep the scale and cut the heading words to one each", why:"Short headings help, but the big ratio is what makes them break."},
     {t:"Use capitals for the headings so they fit better", why:"Capitals are wider, so they need more room, and people read them more slowly."}
   ]},
   {id:"d1u6-cp14", lesson:"d1u6-l14", level:2, q:"You compare your starting and final article pages. Which comparison is the most useful?", options:[
     {t:"“Final lines hold 55 characters, not 95, so the next line is easy to find.”", ok:true, why:"The sentence names a change, gives numbers and says how the change helps readers."},
     {t:"“The final one is better.”", why:"Without a reason, you can’t learn anything from “better”."},
     {t:"“The final one took me longer to make.”", why:"The time you spent doesn’t tell you if the page is easier to read."},
     {t:"“The final one uses more fonts and colors, so it is more interesting to look at for longer.”", why:"A page usually gets less clear when you add more fonts."}
   ]}
  ],
  codex:[
   {id:"type-size-scale", title:"Type size and type scales", aka:["font size","point size","type scale","modular scale","body text size"], tags:["typography","setting text"],
    summary:"How big to set text for the job and the distance, what points and pixels mean, and how a ratio makes sizes belong together.",
    levels:{
     starter:[
      "Type size is measured in **points** for print (72 points make an inch) and in **pixels** for screens. A web pixel is a fixed unit set by the browser, so 16 px looks about the same on most screens.",
      "Choose a size for the job. **Body text**, which people read for a long time, needs comfort: about 10–12 pt in print and 16 px or more on screens. **Display type**, such as headlines and signs, needs attention.",
      "Distance matters most. Text read from three meters needs letters about ten times taller than text read at 30 cm.",
      {key:"Decide the reading distance first, then the size."}
     ],
     builder:[
      "The size of a font is the size of an invisible box, not of the letters. Typefaces with tall small letters (a big x-height) look bigger at the same size, so compare typefaces by eye, not by number.",
      "A **type scale** makes the sizes on a page relate. Choose a body size and a ratio, then multiply: with 16 px and 1.25, the steps are 20, 25 and 31 px up, and about 13 px down for captions. Small ratios (1.2–1.25) suit long documents and phones. Big ratios (1.5–1.618) suit posters. The golden ratio, 1.618, is one option among several; claims that it is found everywhere in nature, or that people always prefer it, go beyond the evidence.",
      "Starting points: Butterick suggests 10–12 pt for print body text and 15–25 px on the web; Apple’s default body size for iPhone apps is 17 pt, with a minimum of 11 pt."
     ],
     pro:[
      "Evidence supports generous sizes on screens. Rello, Pielot and Marcos (2016) had 104 people read Wikipedia-style text at 10 to 26 points; reading and comprehension improved with size up to about 18 points on their screens, with no further gain beyond that.",
      "Optical effects matter at both ends. Very small text needs a typeface with open shapes and a big x-height; very large text often looks loose and can take slightly tighter tracking and leading. Some fonts include optical sizes, versions drawn for small or large use.",
      "On screens, readers change the size. Set web text in relative units such as rem, which follow the reader’s setting, and test layouts at large text sizes. A fixed design size is a starting point, not a promise."
     ]
    },
    related:["letter-anatomy","leading-line-spacing","measure-line-length","typographic-hierarchy-guide","type-on-screens"],
    sources:[{t:"Butterick’s Practical Typography: Point size", url:"https://practicaltypography.com/point-size.html"},{t:"Apple Human Interface Guidelines: Typography", url:"https://developer.apple.com/design/human-interface-guidelines/typography"}],
    checked:"2026-12"},
   {id:"leading-line-spacing", title:"Leading (line spacing)", aka:["line spacing","line height","leading","paragraph spacing"], tags:["typography","setting text"],
    summary:"How much space to put between lines and between paragraphs, and what changes the right amount.",
    levels:{
     starter:[
      "**Leading** (it rhymes with “heading”) is the distance from one baseline to the next. Printers once put strips of lead between rows of metal type, which gave it its name. Apps call it line spacing or line height.",
      "For body text, a line height of about **1.3 to 1.5** times the font size is comfortable. Big headings need less, about 1.0 to 1.2, or their lines fall apart.",
      "Show new paragraphs with **either** a first-line indent **or** space between paragraphs, not both.",
      {key:"Body about 1.3–1.5, headings about 1.0–1.2, one paragraph signal."}
     ],
     builder:[
      "Designers write size and leading together: 10/13 means 10-point type on 13-point leading, a multiple of 1.3. Butterick recommends 120–145% of the point size, and notes that Microsoft Word’s “Single” is about 117%. WCAG 1.4.8 (level AAA) asks that readers can get at least 1.5 within paragraphs.",
      "Add leading for long lines, typefaces with tall small letters, small text, and scripts with marks above and below the letters (Arabic, Devanagari, Thai, Vietnamese). Take it away for short, big lines and headings in capitals.",
      "A first-line indent of about one em (the font size) is common in books. Don’t indent the first paragraph after a heading. Space between paragraphs suits screens, letters and forms."
     ],
     pro:[
      "Research suggests leading matters less than size, but extremes hurt. In Rello, Pielot and Marcos (2016), line spacing between 0.8 and 1.4 times the default had no significant effect on reading time, while the most extreme settings went with poorer comprehension.",
      "In layout, leading becomes the unit of the **baseline grid**: lines in different columns share baselines when every space is a multiple of the body leading. Graphic Design and Print Production Fundamentals (section 3.4) describes setting the grid to the body text’s leading.",
      "WCAG 1.4.12 (level AA) doesn’t ask for any default leading, but pages must still work when readers set 1.5 line height and paragraph spacing of twice the font size. Fixed-height text boxes are the usual reason they fail."
     ]
    },
    related:["type-size-scale","measure-line-length","accessible-typography"],
    read:[{book:"gdppf", where:"Chapter 3, Section 3.4 “Organizational Principles”"}],
    sources:[{t:"Butterick’s Practical Typography: Line spacing", url:"https://practicaltypography.com/line-spacing.html"},{t:"W3C: Understanding Success Criterion 1.4.8 Visual Presentation", url:"https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation"}],
    checked:"2026-12"},
   {id:"measure-line-length", title:"Line length (measure)", aka:["measure","line length","characters per line","45–75 characters"], tags:["typography","setting text","research"],
    summary:"How long a line of text should be, what the 45–75 guideline is, and what research on screens found.",
    levels:{
     starter:[
      "The **measure** is the length of a line, counted in characters per line, including spaces. Very long lines make it hard to find the next line. Very short lines make the eye jump all the time.",
      "A common comfort guideline is **45 to 75 characters** for body text. Butterick’s quick test: a good line holds two to three alphabets.",
      "On a phone, lines are often 35–45 characters; that is fine. Don’t shrink text to fit more.",
      {key:"About 45–75 characters for body text; limit wide columns."}
     ],
     builder:[
      "Robert Bringhurst’s *The Elements of Typographic Style* (first published 1992) calls 45–75 characters widely satisfactory for a single column, with 66 as an ideal, and 40–50 for multi-column text. Butterick gives 45–90. WCAG 1.4.8 (level AAA) asks that readers can get lines of 80 characters or fewer, or 40 for Chinese, Japanese and Korean.",
      "Size, measure and leading interact. A bigger size at the same width holds fewer characters; longer lines need a little more leading. In many Latin typefaces, the average character with spaces is about half the font size wide, so 16 px text needs about 500–540 px for 65 characters.",
      "On wide screens, limit the text column and use the remaining space for margins or side material. In print, use columns."
     ],
     pro:[
      "Screen research is more mixed than the guideline suggests. Dyson’s 2004 review found that more characters per line often meant faster reading: Dyson and Kipping (1998) found 100-character lines read faster than 25-character lines, with equal comprehension, while readers rated 55 characters easiest. Dyson and Haselgrove (2001) found better comprehension at 55 than at 100. Bernard and colleagues (2002) found no speed difference between 45, 76 and 132 characters.",
      "So 45–75 is best treated as a comfort and preference range backed by long practice, not a speed optimum. Avoid extremes, and test with real readers.",
      "The guideline is for alphabetic scripts. Characters in Chinese and Japanese carry more information, so lines hold fewer of them, and other scripts need their own testing."
     ]
    },
    related:["type-size-scale","leading-line-spacing","text-alignment-rag"],
    sources:[{t:"Butterick’s Practical Typography: Line length", url:"https://practicaltypography.com/line-length.html"},{t:"Dyson (2004), How physical text layout affects reading from screen", url:"https://doi.org/10.1080/01449290410001715714"},{t:"Dyson and Kipping (1998), Visible Language", url:"https://journals.uc.edu/index.php/vl/article/view/5671"}],
    checked:"2026-12"},
   {id:"tracking-kerning", title:"Tracking, kerning and word spacing", aka:["letter spacing","letterspacing","tracking","kerning","keming"], tags:["typography","setting text"],
    summary:"How to adjust the space between letters and words: tracking for ranges of text, kerning for pairs.",
    levels:{
     starter:[
      "**Tracking** adds or removes the same space between all the letters in a range of text. **Kerning** adjusts the space between one pair, such as A and V.",
      "Leave body text at tracking 0. Add a little tracking to words in capitals and to very small labels. Big headlines often look better slightly tighter.",
      "When letters crowd, they can change a word: r and n set too close read as m. Designers jokingly call this “keming”.",
      {key:"Capitals a little looser, big headlines a little tighter, body text at 0."}
     ],
     builder:[
      "Design apps measure tracking in thousandths of an em, so +100 is 0.1 times the font size, at any size. Butterick suggests 5–12% extra for capitals and small capitals (+50 to +120), and says lowercase text doesn’t ordinarily need letter spacing. In CSS, the same is `letter-spacing: 0.1em`.",
      "Fonts contain built-in kerning pairs, applied automatically by most apps. Kern by hand only at large sizes: headlines, logos, signs. Judge the **area** of space between letters, not the distance: diagonals (AV, VA), overhangs (To, LT) and round letters have different amounts of empty space around them. Turning the word upside down or blurring it helps.",
      "Word spacing must stay clearly bigger than letter spacing, or words fall apart, especially with wide tracking."
     ],
     pro:[
      "Connected scripts are an exception. Arabic and Devanagari join letters, so letter spacing breaks the joins or the headline; browsers handle it differently. Arabic layout fills lines with kashida and word spacing instead.",
      "Spacing can help readers. WCAG 1.4.12 asks that pages still work when readers set letter spacing to 0.12 em and word spacing to 0.16 em. Some studies have found that extra letter spacing helped some readers with dyslexia, though other studies suggest the benefit may not be specific to dyslexia.",
      "Optical kerning, offered by some apps, calculates spacing from letter shapes; it can help fonts with poor built-in kerning or mixed fonts, but check results by eye."
     ]
    },
    related:["type-size-scale","multilingual-typography","accessible-typography"],
    sources:[{t:"Butterick’s Practical Typography: Letterspacing", url:"https://practicaltypography.com/letterspacing.html"},{t:"Butterick’s Practical Typography: Kerning", url:"https://practicaltypography.com/kerning.html"}],
    checked:"2026-12"},
   {id:"text-alignment-rag", title:"Text alignment, rag and justification", aka:["flush left","ragged right","justified text","rivers","widows and orphans","hyphenation"], tags:["typography","setting text"],
    summary:"How to choose flush left, flush right, centered or justified text, and how to avoid bad rags, rivers and lonely lines.",
    levels:{
     starter:[
      "Text can be **flush left** (straight left edge), **flush right**, **centered** or **justified** (both edges straight).",
      "Flush left is the safe choice for body text in left-to-right languages: readers return to one fixed edge after each line. Right-to-left scripts such as Arabic and Hebrew are set flush right. Center only short texts, like invitations and titles.",
      "The uneven edge is called the **rag**. A good rag goes gently in and out, without deep holes or staircases.",
      {key:"A straight edge where lines start; center only short texts."}
     ],
     builder:[
      "Justified text stretches word spaces to fill each line. It needs long enough lines and hyphenation. In narrow columns, stretched gaps can line up into **rivers**. WCAG 1.4.8 (level AAA) asks that readers can avoid justified text, because uneven spacing can make reading hard for some people with cognitive disabilities; the British Dyslexia Association also advises left-aligned text.",
      "Common hyphenation rules: no hyphens in headlines, no more than two or three hyphenated lines in a row, no broken names. Fix a bad rag by editing words or adjusting the column width, not by pressing Enter inside body text.",
      "Break headlines by meaning: one phrase per line, and don’t end a line on a small word like “the” or “of”."
     ],
     pro:[
      "Lonely lines: a paragraph’s last line alone at the top of a column or page is often called a **widow**, and its first line alone at the bottom an **orphan**; books don’t agree, and some swap the names. Many apps offer widow and orphan control.",
      "Justification works differently in other scripts. Arabic uses kashida (lengthened joins) as well as word spacing; Chinese and Japanese adjust spacing between characters within line-breaking rules. Don’t assume Latin habits carry over.",
      "On the web, CSS can hyphenate (`hyphens: auto`) when the page’s language is set, but quality depends on the browser and language. For screens, flush left remains the more reliable choice."
     ]
    },
    related:["measure-line-length","typographic-hierarchy-guide","multilingual-typography","accessible-typography"],
    sources:[{t:"Butterick’s Practical Typography: Justified text", url:"https://practicaltypography.com/justified-text.html"},{t:"W3C: Understanding Success Criterion 1.4.8 Visual Presentation", url:"https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation"}],
    checked:"2026-12"},
   {id:"typographic-hierarchy-guide", title:"Typographic hierarchy", aka:["heading levels","text styles","kicker","standfirst","deck"], tags:["typography","hierarchy"],
    summary:"How to build clear levels of text with size, weight, case, color, space and position.",
    levels:{
     starter:[
      "**Typographic hierarchy** is a small set of clearly different text styles, one for each level of importance. It tells readers what to read first, second and third.",
      "Articles have named parts: a **kicker** (small label), the **headline**, a **standfirst** (short summary), the **byline**, **subheadings**, **body text** and **captions**. Four to six styles are usually enough; similar parts can share one.",
      "Put more space **above** a heading than below it, so it belongs to the text it introduces.",
      {key:"Few styles, clear steps, headings close to their text."}
     ],
     builder:[
      "Tools: size, weight, case (tracked capitals), color or value, space, position, and typeface. Use one or two per level, and make each step obvious when you squint. A subheading 1 px bigger than the body looks like a mistake; bold at the same size, or one step up a type scale, is clear.",
      "Butterick’s advice on headings: use no more than three levels, preferably two; space above and below is the most effective way to set them off; prefer bold to italic; and don’t underline headings, since on screens underlines mean links.",
      "On small screens, build hierarchy with weight, color and space at two or three sizes; keep gray text at a contrast of at least 4.5 : 1."
     ],
     pro:[
      "Write the styles down as a type plan or style sheet, and use the app’s paragraph styles so every heading of one level is identical. Consistency is what lets readers learn the code.",
      "Hierarchy is also structure. On the web, headings must be real heading elements (h1, h2, h3) so screen reader users can jump between them; visual size alone isn’t enough.",
      "In multilingual layouts, keep the same levels for every language, adjusting sizes so each script looks equally important."
     ]
    },
    related:["visual-hierarchy-guide","type-size-scale","setting-an-article"],
    read:[{book:"gdppf", where:"Chapter 3, Section 3.3 “Compositional Principles — Strategies for Arranging Things Better”"}],
    sources:[{t:"Butterick’s Practical Typography: Headings", url:"https://practicaltypography.com/headings.html"}],
    checked:"2026-12"},
   {id:"punctuation-numbers-lists", title:"Dashes, quotes, lists and numbers", aka:["en dash","em dash","curly quotes","apostrophe","tabular figures","hanging indent","pull quote"], tags:["typography","details"],
    summary:"The small marks that make text look careful, and how to set lists, quotations and numbers.",
    levels:{
     starter:[
      "Use the right mark: a **hyphen** (-) joins words; an **en dash** (–) means “to” in ranges like 9–5; an **em dash** (—) marks a strong break in a sentence.",
      "Printed text uses **curly quotes** (“ ” ‘ ’), and the apostrophe always has the closing shape: it’s, ’90s. **Primes** (′ ″) are for feet and inches.",
      "Set lists with a **hanging indent**, so wrapped lines line up with the text, and use numbers only when order matters.",
      {key:"Right dashes, curly quotes, lists that line up."}
     ],
     builder:[
      "Typing: on many phones, touch and hold the hyphen or quote key; on a Mac, Option + hyphen (–) and Option + Shift + hyphen (—); on Windows, the emoji and symbol panel (Win + .). Turn on smart quotes.",
      "Quotations: a **block quote** sets a long quote apart and needs no quotation marks; a **pull quote** repeats a short line in big type. Use **hanging punctuation** in big quotes so letters align. Other languages use their own marks: „ “ in German, « » in French, 「 」 in Japanese and in Chinese in Taiwan and Hong Kong.",
      "Numbers: **lining figures** match capitals; **oldstyle figures** blend into text; **tabular figures** share one width so columns align. Set number columns flush right or on the decimal point."
     ],
     pro:[
      "Number formats differ: 1,234.5 (US, UK, Japan, China), 1.234,5 (Germany, Brazil, Indonesia), 1 234,5 (France), and 12,34,567 in India’s lakh grouping. Write dates with the month as a word for international readers, and keep numbers with their units using a non-breaking space.",
      "Dash style varies: many US guides use closed em dashes; many UK and European guides use spaced en dashes for breaks. Choose one and use it consistently. The minus sign (−) is a separate character.",
      "In OpenType fonts, figure styles are features (lining, oldstyle, tabular, proportional). Design apps and CSS (`font-variant-numeric`) can switch them when the font includes them."
     ]
    },
    related:["typographic-hierarchy-guide","setting-an-article"],
    sources:[{t:"Butterick’s Practical Typography: Hyphens and dashes", url:"https://practicaltypography.com/hyphens-and-dashes.html"},{t:"Butterick’s Practical Typography: Straight and curly quotes", url:"https://practicaltypography.com/straight-and-curly-quotes.html"}],
    checked:"2026-12"},
   {id:"type-on-screens", title:"Type on screens", aka:["screen typography","dark mode","system fonts","web fonts","dynamic type"], tags:["typography","screens"],
    summary:"How screens draw letters, how readers change text size, and how to set type for phones, wide screens, and light and dark mode.",
    levels:{
     starter:[
      "Screens build letters from **pixels**. On screens with few pixels per inch, small and thin text looks faint, so use regular weights for body text.",
      "On screens, the **reader** controls the size: phones and browsers have text size settings. Designs must grow with the text instead of cutting it off.",
      "Check your type in **light and dark mode**. Research found dark text on a light background easier to read in lit conditions, but many people prefer or need dark mode.",
      {key:"Design for the reader’s settings, not only your own screen."}
     ],
     builder:[
      "**System fonts** (San Francisco on Apple devices, Roboto on many Android phones, Segoe UI on Windows) load instantly. **Web fonts** download with the page; plan a fallback in the font stack with similar width and x-height so the layout doesn’t jump.",
      "On phones, use body text of 16–18 px, a small scale ratio (about 1.2) and one full-width column of about 35–45 characters. On wide screens, limit the text column to about 60–75 characters and allow bigger heading steps.",
      "In dark mode, light text tends to look heavier; many designers use a slightly lighter weight or off-white color, and re-check contrast."
     ],
     pro:[
      "Piepenbrock, Mayr, Mund and Buchner (2013) found an advantage for positive polarity (dark on light) in both younger and older adults, in acuity and proofreading tasks.",
      "Web text should use relative units (rem) so it follows the browser setting; WCAG 1.4.4 asks for 200% resizing without loss, and 1.4.10 for reflow at 320 CSS pixels wide. Native apps should support the platform’s text size settings; Apple’s default iPhone body size is 17 pt, minimum 11 pt.",
      "CJK web fonts are large because they need thousands of characters; font services split them into subsets that load as needed."
     ]
    },
    related:["type-size-scale","accessible-typography","multilingual-typography"],
    sources:[{t:"Piepenbrock et al. (2013), Positive display polarity is advantageous for both younger and older adults", url:"https://doi.org/10.1080/00140139.2013.790485"},{t:"W3C: Understanding Success Criterion 1.4.4 Resize Text", url:"https://www.w3.org/WAI/WCAG22/Understanding/resize-text"}],
    checked:"2026-12"},
   {id:"multilingual-typography", title:"Typography for many writing systems", aka:["right-to-left","RTL","CJK typography","vertical text","ruby","Devanagari","bidi","mixing scripts"], tags:["typography","languages","inclusion"],
    summary:"How Arabic, Hebrew, Chinese, Japanese, Korean and Devanagari text is set, and how to mix scripts with care and respect.",
    levels:{
     starter:[
      "Every **writing system** has its own rules. Arabic and Hebrew run **right to left**, and whole layouts mirror. Arabic letters join and change shape. Chinese and Japanese don’t use spaces between words and can be written vertically. Devanagari letters hang from a **headline** and combine into new shapes.",
      "Use a font made for each script, or the device shows empty boxes (“tofu”). Families such as Noto cover many scripts.",
      "Ask a native reader to check every word before anything is printed.",
      {key:"Set every script with a font made for it and readers who know it."}
     ],
     builder:[
      "**Arabic:** most letters have four contextual forms. There are no capitals, and tracking is not used because it breaks the joins. Lines are filled with kashida and word spacing, numbers run left to right, and tall letters and marks need more leading. **Hebrew:** it has 22 letters, five of them with final forms; the letters don’t join, and vowel points are usually left out. In both scripts, layouts mirror, and mixed-direction text follows the Unicode bidirectional rules.",
      "**CJK:** characters fill equal squares, and only Korean uses spaces between words. Line-breaking rules (kinsoku in Japanese) keep marks like 。 from starting a line. Emphasis uses bold or dots, not italics. Vertical text runs top to bottom, with columns from right to left (in Mongolian, from left to right). **Ruby** shows readings: furigana in Japan, zhuyin in Taiwan, and pinyin for learners.",
      "**Devanagari:** each consonant carries a built-in vowel, and other vowel signs go above, below, before or after it. Conjuncts join consonants, the headline joins each word, and the danda । ends a sentence. Devanagari needs more leading, and tracking and underlines should be avoided."
     ],
     pro:[
      "The W3C publishes layout requirements developed with native experts, including Requirements for Japanese Text Layout (jlreq), Chinese (clreq), Arabic and Persian (alreq) and Indic scripts. They are the best starting point for detailed work.",
      "When mixing scripts, match visual size and weight by eye, give each script its natural alignment, and allow for text length changes in translation. WCAG 1.4.8 suggests 40 characters per line for CJK instead of 80.",
      "Avoid fake scripts and stereotype fonts, and watch for shaping failures, such as Arabic letters displayed separately and reversed by software without proper support. Unit 2 introduced the calligraphy traditions behind many of these scripts."
     ]
    },
    related:["world-design-traditions","text-alignment-rag","tracking-kerning", "lang-complex-text", "lang-han-characters"],
    sources:[{t:"W3C: Arabic and Persian Layout Requirements", url:"https://www.w3.org/TR/alreq/"},{t:"W3C: Requirements for Japanese Text Layout", url:"https://www.w3.org/TR/jlreq/"},{t:"W3C Internationalization: Styling vertical text", url:"https://www.w3.org/International/articles/vertical-text/"}],
    checked:"2026-12"},
   {id:"accessible-typography", title:"Accessible typography", aka:["WCAG text","text spacing","dyslexia fonts","readable type","large print"], tags:["typography","accessibility"],
    summary:"The WCAG rules for text, evidence-based advice for more readers, and the myths about dyslexia fonts and capitals.",
    levels:{
     starter:[
      "Accessible type is good type, done carefully: a comfortable size, line spacing of about 1.5, lines of 45–75 characters, flush left text, and good contrast.",
      "On screens, readers must be able to make text **twice as big** and add **more spacing** without anything breaking. Use real text, not pictures of text.",
      "Special “dyslexia fonts” haven’t been shown to improve reading. Let readers choose fonts and spacing they like.",
      {key:"Good defaults, and room for readers to change them."}
     ],
     builder:[
      "The WCAG 2.2 rules for text are 1.4.3 Contrast (AA: 4.5 : 1, or 3 : 1 for large text), 1.4.4 Resize Text (AA: 200%), 1.4.5 Images of Text (AA), 1.4.10 Reflow (AA: 320 px wide), 1.4.12 Text Spacing (AA) and 1.4.8 Visual Presentation (AAA: short lines, 1.5 spacing and no justification).",
      "1.4.12 asks that nothing is lost when readers set line height 1.5×, paragraph spacing 2×, letter spacing 0.12× and word spacing 0.16× the font size. W3C says content isn’t required to use these values; it must still work with them. Fixed-size boxes are the usual failure.",
      "The British Dyslexia Association’s style guide advises 12–14 pt body text, 1.5 line spacing, left alignment without justification, bold rather than italics or underlining for emphasis, and no capitals for continuous text."
     ],
     pro:[
      "Capitals: Kevin Larson’s review of the research reports that lowercase text is read about 5–10% faster than text in capitals, which he explains as a practice effect. The word-shape model, that readers recognize words by their outline, is not supported; readers recognize letters.",
      "Dyslexia fonts: Wery and Diliberto (2017) found no benefit of OpenDyslexic for 12 children with dyslexia. Azzarello and colleagues’ 2026 meta-analysis (15 studies, 688 participants with dyslexia) found no consistent effect of dyslexia-friendly fonts on speed or accuracy compared with standard fonts (the overall effect size, g = −0.04, was close to zero). Extra letter spacing has helped in some studies, but the benefit may not be specific to dyslexia.",
      "Accessibility also depends on structure that type alone can’t show: real headings, real lists and readable alt text for images, covered in other units."
     ]
    },
    related:["design-ethics-accessibility","legibility-readability","type-on-screens","leading-line-spacing"],
    sources:[{t:"W3C: Understanding Success Criterion 1.4.12 Text Spacing", url:"https://www.w3.org/WAI/WCAG22/Understanding/text-spacing"},{t:"British Dyslexia Association: Dyslexia Style Guide", url:"https://www.bdadyslexia.org.uk/advice/employers/creating-a-dyslexia-friendly-workplace/dyslexia-friendly-style-guide"},{t:"Larson: The Science of Word Recognition", url:"https://learn.microsoft.com/typography/develop/word-recognition"}],
    checked:"2026-12"},
   {id:"setting-an-article", title:"Setting a one-page article", aka:["type plan","type spec","style sheet"], tags:["typography","practice"],
    summary:"A step-by-step method for setting a page of text, from a type plan to final checks.",
    levels:{
     starter:[
      "Set the **body text first**: readers spend most of their time there. Then build the headline and other parts around it.",
      "Write a short **type plan**: typeface, size, line height and line length for the body; sizes for the other parts from one scale; alignment; and how paragraphs are separated.",
      "Check the result at real size, then fix the small marks: dashes, quotes, numbers.",
      {key:"Plan, set the body, build the rest, check details."}
     ],
     builder:[
      "Here is a worked plan for A4 print. Set the body at 10.5–11.5 pt with a line height of 1.4–1.45, in two flush left columns of about 45–55 characters, with one paragraph signal. Use a scale ratio of 1.25–1.333 for the headings. Set the kicker in tracked capitals, break the headline by meaning, and let the byline and notes share one small style.",
      "Use the checklist from this unit: size and scale, line spacing, line length, tracking, alignment, hierarchy, small marks, screens, writing systems, accessibility.",
      "When everything doesn’t fit, cut words, use columns or add a page. Don’t shrink the text."
     ],
     pro:[
      "Turn the plan into paragraph and character styles in your app, so changes are made once. In page layout, align the body leading to a baseline grid (Unit 7).",
      "Compare versions with tests: view at 100% or print, read a paragraph aloud, and ask someone to find three facts quickly. Judge against the job, as in the critique method from Unit 1.",
      "Keep plans from past projects. A plan that worked for one newsletter is a fast starting point for the next."
     ]
    },
    related:["typographic-hierarchy-guide","type-size-scale","measure-line-length"],
    sources:[{t:"Butterick’s Practical Typography: Typography in ten minutes", url:"https://practicaltypography.com/typography-in-ten-minutes.html"}],
    checked:"2026-12"}
  ],
  terms:[
   {id:"body-text", term:"Body text", def:"The main text that people read for a long time, such as the paragraphs of an article. It is set for comfort, not for attention.", codex:"type-size-scale"},
   {id:"display-type", term:"Display type", def:"Text set big and short to be noticed, such as headlines and signs. The name describes the text’s job, not a kind of font; compare [[display-typeface]] from Unit 5.", codex:"type-size-scale"},
   {id:"type-scale", term:"Type scale", def:"A set of text sizes made by multiplying a body size by one ratio, such as 1.25, so that the sizes on a page relate to each other.", codex:"type-size-scale"},
   {id:"leading", term:"Leading (line spacing)", def:"The distance from one baseline to the next. It is written with the size, as in 10/13, or as a multiple such as 1.3. It is named after the strips of lead in metal type.", codex:"leading-line-spacing"},
   {id:"paragraph-spacing", term:"Paragraph spacing", def:"Extra space between paragraphs, used instead of an indent to show where a new paragraph starts.", codex:"leading-line-spacing"},
   {id:"first-line-indent", term:"First-line indent", def:"Starting the first line of a paragraph a little to the right, often by about the font size, to show a new paragraph. It is not used after a heading.", codex:"leading-line-spacing"},
   {id:"measure", term:"Measure", def:"The length of a line of text, usually counted in characters per line. About 45–75 characters is a common comfort guideline for body text.", codex:"measure-line-length"},
   {id:"characters-per-line", term:"Characters per line", def:"The number of letters, spaces and punctuation marks on one line of text. Designers use it to judge line length.", codex:"measure-line-length"},
   {id:"letter-tracking", term:"Tracking (letter spacing)", def:"Adding or removing the same space between all the letters in a word, line or paragraph. It is measured in thousandths of an em in most design apps.", codex:"tracking-kerning"},
   {id:"kerning", term:"Kerning", def:"Adjusting the space between one particular pair of letters, such as A and V, so that the spacing in a word looks even.", codex:"tracking-kerning"},
   {id:"kerning-pair", term:"Kerning pair", def:"A pair of letters, such as To or AV, that a font gives special spacing. Type designers build a list of them into the font.", codex:"tracking-kerning"},
   {id:"word-spacing", term:"Word spacing", def:"The space between words. Justified text stretches or squeezes it to fill each line.", codex:"tracking-kerning"},
   {id:"flush-right", term:"Flush right", def:"Text lined up on the right edge, with an uneven left edge. It is used for short items in English and as the normal alignment for right-to-left scripts.", codex:"text-alignment-rag"},
   {id:"centered-type", term:"Centered text", def:"Text with each line centered, so both edges are uneven. It suits short texts such as invitations and titles, not long paragraphs.", codex:"text-alignment-rag"},
   {id:"justified-text", term:"Justified text", def:"Text with both edges straight, made by stretching the spaces between words. It needs long enough lines and hyphenation.", codex:"text-alignment-rag"},
   {id:"text-rag", term:"Rag", def:"The uneven edge of text that is not justified, such as the right edge of flush left text. A good rag goes gently in and out.", codex:"text-alignment-rag"},
   {id:"hyphenation", term:"Hyphenation", def:"Breaking a word at the end of a line with a hyphen. It helps justified text and evens out a ragged edge.", codex:"text-alignment-rag"},
   {id:"typographic-river", term:"River", def:"A white path of word gaps that line up down a paragraph, usually in justified text with short lines.", codex:"text-alignment-rag"},
   {id:"widow-line", term:"Widow", def:"In many books, the last line of a paragraph left alone at the top of a column or page. Some books swap the names widow and orphan.", codex:"text-alignment-rag"},
   {id:"orphan-line", term:"Orphan", def:"In many books, the first line of a paragraph left alone at the bottom of a column or page. Some books swap the names widow and orphan.", codex:"text-alignment-rag"},
   {id:"typographic-hierarchy", term:"Typographic hierarchy", def:"A set of clearly different text styles, one for each level of importance, built with size, weight, case, color, space and position.", codex:"typographic-hierarchy-guide"},
   {id:"kicker", term:"Kicker", def:"A small label above a headline that names the section or topic, often in tracked capitals.", codex:"typographic-hierarchy-guide"},
   {id:"standfirst", term:"Standfirst", def:"One or two sentences under a headline that sum up an article. It is also called a deck or dek.", codex:"typographic-hierarchy-guide"},
   {id:"en-dash", term:"En dash (–)", def:"A dash a little longer than a hyphen, used for ranges and connections, as in 9–5 or pages 10–14.", codex:"punctuation-numbers-lists"},
   {id:"em-dash", term:"Em dash (—)", def:"The longest dash, used for a strong break in a sentence. Many US guides set it without spaces.", codex:"punctuation-numbers-lists"},
   {id:"prime-mark", term:"Prime marks (′ ″)", def:"Marks for feet and inches, or minutes and seconds, as in 5′ 9″. They are not quotation marks.", codex:"punctuation-numbers-lists"},
   {id:"block-quote", term:"Block quote", def:"A long quotation set apart as its own paragraph, usually indented or marked with a line. It needs no quotation marks.", codex:"punctuation-numbers-lists"},
   {id:"pull-quote", term:"Pull quote", def:"A short line repeated from an article in large type to catch the eye. It is display type, taken word for word from the text.", codex:"punctuation-numbers-lists"},
   {id:"hanging-punctuation", term:"Hanging punctuation", def:"Placing a quotation mark or bullet outside the edge of a text block, so the letters line up with the text above and below.", codex:"punctuation-numbers-lists"},
   {id:"lining-figures", term:"Lining figures", def:"Digits that are all the height of capital letters, such as 1234567890. They suit tables, prices and text in capitals.", codex:"punctuation-numbers-lists"},
   {id:"oldstyle-figures", term:"Oldstyle figures", def:"Digits that rise and fall like lowercase letters, so they blend into running text. Some typefaces use them by default.", codex:"punctuation-numbers-lists"},
   {id:"display-polarity", term:"Display polarity", def:"Whether a screen shows dark text on a light background (positive) or light text on a dark background (negative, as in dark mode).", codex:"type-on-screens"},
   {id:"pixel-density", term:"Pixel density", def:"How many pixels a screen has per inch. High-density screens draw small text almost as sharply as print.", codex:"type-on-screens"},
   {id:"writing-system", term:"Writing system (script)", def:"A set of signs for writing languages, such as Latin, Arabic, Devanagari or Hangul. One script can serve many languages.", codex:"multilingual-typography"},
   {id:"tofu", term:"Tofu", def:"The empty boxes a device shows when its font doesn’t contain a character. Google’s Noto fonts are named for “no more tofu”.", codex:"multilingual-typography"},
   {id:"contextual-forms", term:"Contextual forms", def:"Different shapes of the same letter depending on its place in a word, as in Arabic, where most letters have forms for alone, start, middle and end.", codex:"multilingual-typography"},
   {id:"kashida", term:"Kashida", def:"Lengthening the joining strokes between Arabic letters, used to fill a line or stretch a heading instead of letter spacing.", codex:"multilingual-typography"},
   {id:"bidirectional-text", term:"Bidirectional text", def:"Text that mixes right-to-left and left-to-right writing, such as an English name or a number inside an Arabic or Hebrew sentence.", codex:"multilingual-typography"},
   {id:"line-breaking-rules", term:"Line-breaking rules", def:"Rules about where a line may not break, for example in Chinese and Japanese, where a line should not start with 。 or a closing bracket. In Japanese they are called kinsoku.", codex:"multilingual-typography"},
   {id:"vertical-writing", term:"Vertical writing", def:"Text written in columns from top to bottom. Chinese, Japanese and Korean columns go from right to left; traditional Mongolian columns go from left to right.", codex:"multilingual-typography"},
   {id:"ruby-annotation", term:"Ruby", def:"Small text beside characters that shows how to read them or what they mean, such as Japanese furigana or Chinese zhuyin and pinyin.", codex:"multilingual-typography"},
   {id:"shirorekha", term:"Headline (shirorekha)", def:"The horizontal line along the top of most Devanagari letters, which joins the letters of a word. Tracking breaks it.", codex:"multilingual-typography"},
   {id:"conjunct-consonant", term:"Conjunct", def:"A combined shape formed when two or more consonants meet with no vowel between them, as in Devanagari न्द (nda).", codex:"multilingual-typography"},
   {id:"wcag-text-spacing", term:"Text spacing (WCAG 1.4.12)", def:"A WCAG level AA rule: nothing may be lost when readers set line height to 1.5, paragraph spacing to 2, letter spacing to 0.12 and word spacing to 0.16 times the font size.", codex:"accessible-typography"},
   {id:"resize-text", term:"Resize text (WCAG 1.4.4)", def:"A WCAG level AA rule: text can be made 200% bigger without losing content or functions.", codex:"accessible-typography"},
   {id:"images-of-text", term:"Images of text", def:"Text shown as a picture. It can’t be resized, reflowed or read aloud, so WCAG asks for real text except in logos.", codex:"accessible-typography"}
  ],
  bank:[
   /* ---- Lesson 1 ---- */
   {id:"d1u6-q01", lesson:"d1u6-l1", level:1, q:"Which kind of text is “display type”?", options:[
     {t:"A headline on a poster", ok:true, why:"Display type is big and short, because people should notice it."},
     {t:"The paragraphs of a novel", why:"A novel is set in body text, which is made for long reading."},
     {t:"The footnotes in a report", why:"Footnotes are small notes, and display type is meant to be noticed."},
     {t:"The ingredients list on a food package, set in very small type", why:"An ingredients list is small text for reading. Display type is big."}
   ]},
   {id:"d1u6-q02", lesson:"d1u6-l1", level:2, q:"A slide will be read from the back of a room, about 8 meters away. A handout with the same words is read at about 40 cm. Roughly how many times taller must the slide’s letters be?", options:[
     {t:"About 20 times", ok:true, why:"8 m is 800 cm, and 800 ÷ 40 = 20."},
     {t:"About 2 times", why:"The distance is 20 times greater, so the letters have to be 20 times taller too."},
     {t:"About 8 times, one for every meter of distance from the screen", why:"You need the same unit for both distances. 800 cm is 20 times 40 cm."},
     {t:"The same height", why:"When people are farther away, text must be bigger to look the same."}
   ]},
   {id:"d1u6-q03", lesson:"d1u6-l1", level:1, q:"On the web, what is the usual default size of body text in browsers?", options:[
     {t:"16 px", ok:true, why:"Major browsers start with 16 px unless the reader changes it."},
     {t:"10 px", why:"The usual default is a lot bigger than 10 px."},
     {t:"12 pt, the same as most printed letters and reports", why:"Browsers use pixels, and their default is 16 px."},
     {t:"24 px", why:"The usual default is smaller than 24 px."}
   ]},
   {id:"d1u6-q04", lesson:"d1u6-l13", level:2, q:"Body text is 18 px and the ratio is 1.2. What size is the caption, one step **down**?", options:[
     {t:"15 px", ok:true, why:"To go one step down, divide by the ratio: 18 ÷ 1.2 = 15."},
     {t:"21.6 px", why:"You went one step up: 18 × 1.2."},
     {t:"16.8 px", why:"You subtracted 1.2 px. To go down a scale, you divide: 18 ÷ 1.2."},
     {t:"12 px", why:"You’d get 12 px with a ratio of 1.5."}
   ]},
   {id:"d1u6-q05", lesson:"d1u6-l1", level:3, q:"Hana designs a newsletter for a seniors’ club, to be printed and read at home. Which body size is the best starting point?", options:[
     {t:"About 12–14 pt, checked with real readers", ok:true, why:"Older readers often need text that’s bigger than the usual 10–12 pt."},
     {t:"8 pt, so that everything fits on one page", why:"Small text is hardest on older readers, even if it saves a page."},
     {t:"10 pt, because it is the smallest size in Butterick’s range for print", why:"10 pt is at the low end of the range, so it may be too small for these readers."},
     {t:"Any size, because readers can zoom", why:"The newsletter is printed, and nobody can zoom a printed page."}
   ]},
   {id:"d1u6-q06", lesson:"d1u6-l13", level:2, fig:'<svg viewBox="0 0 340 120"><text x="10" y="18" font-weight="bold">A</text><text transform="translate(30 50) scale(1.3)">Aa</text><text transform="translate(80 50) scale(1.4)">Aa</text><text transform="translate(136 50) scale(1.5)">Aa</text><text transform="translate(196 50) scale(1.6)">Aa</text><text x="10" y="76" font-weight="bold">B</text><text transform="translate(30 108) scale(1.2)">Aa</text><text transform="translate(80 108) scale(1.8)">Aa</text><text transform="translate(150 108) scale(2.7)">Aa</text></svg>', alt:"Two rows of the letters Aa. Row A has four sizes that differ only a little from each other. Row B has three sizes with large, clear steps.", q:"Which row shows sizes from a type scale with clear steps?", options:[
     {t:"A", why:"The sizes in A are so close that the differences look like mistakes."},
     {t:"B", ok:true, why:"In B, each size is clearly bigger than the last, as in a scale with a ratio of 1.5."},
     {t:"Both", why:"The steps in row A are too small to see clearly."},
     {t:"Neither", why:"Row B does have clear steps."}
   ]},
   /* ---- Lesson 2 ---- */
   {id:"d1u6-q07", lesson:"d1u6-l2", level:1, q:"From where to where is leading measured?", options:[
     {t:"From one baseline to the next", ok:true, why:"The distance includes the letters as well as the gap."},
     {t:"From the bottom of one line to the top of the next", why:"You’d only measure the gap that way, without the letters."},
     {t:"From the top of the page to the first line", why:"The space at the top of the page is the margin."},
     {t:"Between two letters", why:"The space between two letters is letter spacing."}
   ]},
   {id:"d1u6-q08", lesson:"d1u6-l2", level:2, q:"Ji-woo sets a poster headline in two lines at 60 px with a line height of 1.5, the same as her body text. What should she change?", options:[
     {t:"Reduce the headline’s line height to about 1.0–1.2", ok:true, why:"Big type needs a smaller multiple, or the lines don’t seem to belong together."},
     {t:"Increase the headline’s line height to 2.0 so that it looks more important", why:"With even more space, the two lines would look even less like one headline."},
     {t:"Use the same line height everywhere, as she did", why:"Headings and body text need different line heights."},
     {t:"Make the headline smaller", why:"The size is fine. The headline has too much leading."}
   ]},
   {id:"d1u6-q09", lesson:"d1u6-l2", level:1, q:"Which range does Butterick recommend for the line spacing of body text?", options:[
     {t:"120–145% of the point size", ok:true, why:"Butterick’s range is the same as a line height of about 1.2 to 1.45."},
     {t:"80–100% of the point size", why:"80% would make the lines even closer than the size of the type."},
     {t:"200–250% of the point size, like double spacing", why:"This much space is far too loose for body text."},
     {t:"Exactly 100%", why:"100% is very tight, and the lines may touch."}
   ]},
   {id:"d1u6-q10", lesson:"d1u6-l2", level:2, q:"A website separates paragraphs with a gap. A designer also adds a first-line indent to every paragraph. What is the issue?", options:[
     {t:"Two signals for one break; choose one", ok:true, why:"The indent and the gap both say “new paragraph”, so you only need one of them."},
     {t:"Websites can’t show indents", why:"Websites can show indents. The problem is that there are two signals."},
     {t:"Indents are only allowed in Japanese", why:"Many languages use indents."},
     {t:"There is no issue: more signals always help readers find paragraphs", why:"With both signals, the page looks like it’s full of holes."}
   ]},
   {id:"d1u6-q11", lesson:"d1u6-l2", level:3, q:"A Hindi version of a flyer uses the same line height as the English one, 1.2, and vowel signs from one line almost touch the next. What is the best fix?", options:[
     {t:"Increase the line height for the Hindi text", ok:true, why:"Devanagari has marks above and below the letters, so it needs more leading."},
     {t:"Make the Hindi text smaller", why:"Smaller text is harder to read. Add more leading."},
     {t:"Add tracking to the Hindi text", why:"Devanagari letters are joined by a line at the top, and tracking breaks it."},
     {t:"Switch the Hindi text to capitals", why:"Devanagari doesn’t have capital letters."}
   ]},
   {id:"d1u6-q12", lesson:"d1u6-l2", level:2, q:"Text is 12 pt with 18 pt leading. How do designers write this, and what is the multiple?", options:[
     {t:"12/18, a multiple of 1.5", ok:true, why:"You write the size first and then the leading, and 18 ÷ 12 = 1.5."},
     {t:"18/12, a multiple of 0.67", why:"The size comes first, so it’s 12/18."},
     {t:"12/18, a multiple of 6", why:"You subtracted 12 from 18. To find the multiple, divide: 18 ÷ 12."},
     {t:"12 × 18, a multiple of 216", why:"You don’t multiply the leading by the size."}
   ]},
   /* ---- Lesson 3 ---- */
   {id:"d1u6-q13", lesson:"d1u6-l3", level:1, q:"What does a typographer mean by the “measure”?", options:[
     {t:"The length of a line of text", ok:true, why:"Typographers usually count the measure in characters per line."},
     {t:"The size of the type", why:"The size of the type is a separate setting."},
     {t:"The space between lines", why:"The space between lines is called leading."},
     {t:"The width of the page including margins", why:"The measure is the length of a line of text, so the margins don’t count."}
   ]},
   {id:"d1u6-q14", lesson:"d1u6-l3", level:2, q:"A line holds about 2.5 alphabets’ worth of characters. What does Butterick’s alphabet test say?", options:[
     {t:"It is a comfortable length", ok:true, why:"Two to three alphabets, or about 52–78 characters, is a comfortable length."},
     {t:"It is too short", why:"A line is too short if it has fewer than two alphabets."},
     {t:"It is too long", why:"A line is too long if it has more than three alphabets."},
     {t:"The test only works for languages other than English", why:"The test uses the Latin alphabet, so it does work for English."}
   ]},
   {id:"d1u6-q15", lesson:"d1u6-l3", level:3, q:"A colleague says: “Research proves that 66 characters per line is the fastest to read.” What is the most accurate reply?", options:[
     {t:"Not quite: long lines were often as fast or faster, but readers preferred medium ones", ok:true, why:"The studies don’t all point the same way, so “proves” is too strong."},
     {t:"Yes, all studies agree that 66 characters is always the fastest", why:"Studies found that people often read long lines as fast or faster."},
     {t:"No, research shows the shortest lines are best", why:"People read very short lines more slowly."},
     {t:"Line length has never been studied", why:"Researchers have studied line length many times."}
   ]},
   {id:"d1u6-q16", lesson:"d1u6-l3", level:2, q:"Which measure does WCAG 1.4.8 (level AAA) mention for Chinese, Japanese and Korean text?", options:[
     {t:"40 characters or fewer", ok:true, why:"For other scripts, WCAG suggests 80 characters, so this is half as many."},
     {t:"80 characters or fewer, the same as for English", why:"The limit for Chinese, Japanese and Korean is lower: 40."},
     {t:"120 characters", why:"120 characters is much longer than WCAG suggests."},
     {t:"There is no guidance for these scripts", why:"WCAG does name Chinese, Japanese and Korean in this criterion."}
   ]},
   {id:"d1u6-q17", lesson:"d1u6-l3", level:2, q:"A designer widens a column from about 55 to about 80 characters per line. Which other setting should she check first?", options:[
     {t:"Line height: longer lines need a little more", ok:true, why:"Size, line length and leading affect each other, so if you change one, check the others."},
     {t:"The color of the headline", why:"The headline color doesn’t help the eye find the next line of body text."},
     {t:"Tracking: longer lines need negative tracking", why:"Longer lines need a different change. Tracking won’t help here."},
     {t:"Nothing: line length doesn’t affect other settings", why:"Line length does affect other settings, especially the leading."}
   ]},
   {id:"d1u6-q18", lesson:"d1u6-l3", level:2, fig:'<svg viewBox="0 0 340 128"><rect class="d-panel" x="10" y="8" width="150" height="94" rx="4" stroke-width="2"/><rect class="d-softf" x="18" y="18" width="134" height="4"/><rect class="d-softf" x="18" y="26" width="134" height="4"/><rect class="d-softf" x="18" y="34" width="134" height="4"/><rect class="d-softf" x="18" y="42" width="134" height="4"/><rect class="d-softf" x="18" y="50" width="134" height="4"/><rect class="d-softf" x="18" y="58" width="100" height="4"/><rect class="d-panel" x="180" y="8" width="150" height="94" rx="4" stroke-width="2"/><rect class="d-softf" x="188" y="18" width="62" height="4"/><rect class="d-softf" x="188" y="26" width="62" height="4"/><rect class="d-softf" x="188" y="34" width="62" height="4"/><rect class="d-softf" x="188" y="42" width="62" height="4"/><rect class="d-softf" x="188" y="50" width="40" height="4"/><rect class="d-softf" x="260" y="18" width="62" height="4"/><rect class="d-softf" x="260" y="26" width="62" height="4"/><rect class="d-softf" x="260" y="34" width="62" height="4"/><rect class="d-softf" x="260" y="42" width="50" height="4"/><text x="85" y="122" text-anchor="middle" font-weight="bold">A</text><text x="255" y="122" text-anchor="middle" font-weight="bold">B</text></svg>', alt:"Two A4 page sketches with the same small body text. A has one block of lines across the whole page width. B has the same text in two columns.", q:"Both pages use 10 pt body text. Which gives a more comfortable measure?", options:[
     {t:"A", why:"One column across an A4 page at 10 pt has about 100 characters or more per line."},
     {t:"B", ok:true, why:"With two columns, each line has only about 45 characters."},
     {t:"They are the same", why:"The lines in A are much longer than the lines in B."},
     {t:"Neither can be judged without the font name", why:"The difference is so big that it’s clear with any common typeface."}
   ]},
   /* ---- Lesson 4 ---- */
   {id:"d1u6-q19", lesson:"d1u6-l4", level:1, q:"What is the difference between tracking and kerning?", options:[
     {t:"Tracking changes spacing across a range of text; kerning changes one pair", ok:true, why:"You track a whole word or paragraph, and you kern two letters."},
     {t:"Tracking is vertical; kerning is horizontal", why:"Both of them change horizontal space. Vertical space is called leading."},
     {t:"They are two names for the same setting, used by different apps and different countries", why:"They’re two different settings, and they work on different amounts of text."},
     {t:"Kerning changes the size of letters", why:"Kerning changes the space between letters. The letters stay the same size."}
   ]},
   {id:"d1u6-q20", lesson:"d1u6-l4", level:2, q:"Kwame sets the subtitle of a report in lowercase with tracking +80 “to look elegant”. What is the best advice?", options:[
     {t:"Set lowercase text back to 0; keep extra tracking for capitals", ok:true, why:"Capitals often need extra tracking, but lowercase text rarely does."},
     {t:"Increase it to +200 for more elegance", why:"With wider tracking, lowercase words fall apart."},
     {t:"Track the body text to match the subtitle", why:"Body text should stay at 0."},
     {t:"Kern every letter pair by hand instead, so that the whole subtitle looks more even", why:"The tracking is what makes the subtitle look wrong, so kerning won’t fix it."}
   ]},
   {id:"d1u6-q21", lesson:"d1u6-l4", level:2, q:"In most design apps, tracking +150 on 24 px text adds how much space after each letter?", options:[
     {t:"3.6 px", ok:true, why:"+150 means 150/1000 em, or 0.15 em. So it’s 0.15 × 24 = 3.6 px."},
     {t:"150 px", why:"Tracking isn’t measured in pixels. It’s measured in thousandths of an em."},
     {t:"15 px", why:"15 px would be 0.625 em, and +150 is less than that."},
     {t:"0.15 px", why:"0.15 is the value in em. Multiply it by the font size to get 3.6 px."}
   ]},
   {id:"d1u6-q22", lesson:"d1u6-l4", level:3, q:"A designer kerns a big headline by making the distance between every pair of letters exactly the same. Why might it still look uneven?", options:[
     {t:"Letter shapes leave different amounts of space", ok:true, why:"The eye sees areas of space between letters. It doesn’t measure distances."},
     {t:"Because equal distances are impossible to set", why:"Design apps can set equal distances. The word still looks uneven."},
     {t:"Because kerning only works on lowercase", why:"You can kern any letters, including capitals."},
     {t:"Because headlines must always be tracked at +200", why:"There’s no rule like this. Big headlines often have slightly tighter tracking."}
   ]},
   {id:"d1u6-q23", lesson:"d1u6-l4", level:2, q:"Why should you not add tracking to a heading in Arabic?", options:[
     {t:"It breaks the joins between letters", ok:true, why:"Arabic letters are connected, and tracking pulls them apart."},
     {t:"Arabic has no headings", why:"Arabic texts have headings, like texts in any language."},
     {t:"Arabic headings must always be set in capitals", why:"Arabic doesn’t have capital letters."},
     {t:"Tracking makes Arabic run left to right", why:"Tracking doesn’t change the direction of the text."}
   ]},
   {id:"d1u6-q24", lesson:"d1u6-l4", level:2, fig:'<svg viewBox="0 0 340 120"><text x="10" y="18" font-weight="bold">A</text><g transform="translate(30 56) scale(2.6)"><text x="0" y="0">T</text><text x="10" y="0">o</text><text x="19" y="0">p</text></g><text x="180" y="18" font-weight="bold">B</text><g transform="translate(200 56) scale(2.6)"><text x="0" y="0">T</text><text x="6.6" y="0">o</text><text x="15.4" y="0">p</text></g><text class="s" x="10" y="104">The word Top, set large, twice.</text></svg>', alt:"The word Top set large, twice. In A, there is a wide gap between the T and the o. In B, the o is tucked under the bar of the T, so the spacing looks even.", q:"Which version is kerned well?", options:[
     {t:"A", why:"In A, the bar of the T leaves a big gap before the o."},
     {t:"B", ok:true, why:"In B, the o moves under the bar of the T, so the space looks even."},
     {t:"Both are the same", why:"Look at the gap between the T and the o. It’s clearly different."},
     {t:"Neither, because the word is too short to kern", why:"In big type, short words often need kerning the most."}
   ]},
   /* ---- Lesson 5 ---- */
   {id:"d1u6-q25", lesson:"d1u6-l5", level:1, q:"What is the “rag” of a paragraph?", options:[
     {t:"Its uneven edge", ok:true, why:"In flush left text, the rag is the edge on the right."},
     {t:"Its first line", why:"The rag is a different part of the paragraph, not its first line."},
     {t:"The gap between paragraphs", why:"The gap between paragraphs is called paragraph spacing."},
     {t:"A white path of gaps running down justified text", why:"A white path of gaps is called a river."}
   ]},
   {id:"d1u6-q26", lesson:"d1u6-l5", level:2, q:"A Hebrew flyer is designed by someone used to English, and its paragraphs are set flush left. What should change?", options:[
     {t:"Set the Hebrew paragraphs flush right", ok:true, why:"Hebrew readers go back to the right edge after each line, so that edge should be straight."},
     {t:"Center them", why:"Long texts are hard to read in any language when they’re centered."},
     {t:"Justify them, with no hyphens", why:"Justified text can leave gaps. Flush right is the natural and safer choice."},
     {t:"Nothing: alignment is the same in every language and every script", why:"Hebrew is written from right to left, so its lines start on the right."}
   ]},
   {id:"d1u6-q27", lesson:"d1u6-l5", level:2, q:"What three things does justified text need to look good?", options:[
     {t:"Long enough lines, hyphenation and a check for rivers", ok:true, why:"If the lines are short and there are no hyphens, you get big gaps between the words."},
     {t:"Short lines, wide tracking and no hyphens", why:"With these settings, the gaps and rivers get worse."},
     {t:"Capitals, centered titles and a serif typeface", why:"None of these stop the spaces between words from stretching."},
     {t:"Tight leading, bold text and underlines", why:"None of these change the gaps between words."}
   ]},
   {id:"d1u6-q28", lesson:"d1u6-l5", level:3, q:"A one-page flyer for a lost cat has six short lines: “LOST CAT / Gray and white / Answers to Miso / Last seen on Oak Lane / Please call / 555 0118”. Which alignment is reasonable?", options:[
     {t:"Centered, because the lines are short and few", ok:true, why:"Centered text works well when there are only a few short lines."},
     {t:"Justified, so the edges are straight", why:"The words in these short lines would be pulled far apart."},
     {t:"Flush right, because it looks unusual", why:"A lost cat flyer has to be clear. It doesn’t need to look unusual."},
     {t:"Centered is never acceptable for any kind of text", why:"Centered text is fine for short texts."}
   ]},
   {id:"d1u6-q29", lesson:"d1u6-l5", level:2, q:"Where is the best break for the headline “Free swimming lessons for adults at the city pool”?", options:[
     {t:"Free swimming lessons / for adults / at the city pool", ok:true, why:"Each line is one phrase, so the headline is easy to read."},
     {t:"Free swimming / lessons for adults at / the city pool", why:"The breaks split “swimming lessons”, and the second line ends with “at”."},
     {t:"Free / swimming lessons for adults at the city / pool", why:"The lines have very different lengths, and the last break splits “city pool”."},
     {t:"Free swimming lessons for / adults at the city pool", why:"The first line ends with the small word “for”, which belongs to “adults”."}
   ]},
   {id:"d1u6-q30", lesson:"d1u6-l5", level:2, fig:'<svg viewBox="0 0 340 126"><rect class="d-softf" x="10" y="12" width="44" height="6"/><rect class="d-softf" x="80" y="12" width="40" height="6"/><rect class="d-softf" x="10" y="24" width="38" height="6"/><rect class="d-softf" x="74" y="24" width="46" height="6"/><rect class="d-softf" x="10" y="36" width="46" height="6"/><rect class="d-softf" x="82" y="36" width="38" height="6"/><rect class="d-softf" x="10" y="48" width="40" height="6"/><rect class="d-softf" x="76" y="48" width="44" height="6"/><rect class="d-softf" x="190" y="12" width="130" height="6"/><rect class="d-softf" x="190" y="24" width="122" height="6"/><rect class="d-softf" x="190" y="36" width="128" height="6"/><rect class="d-softf" x="190" y="48" width="110" height="6"/><text x="65" y="100" text-anchor="middle" font-weight="bold">A</text><text x="255" y="100" text-anchor="middle" font-weight="bold">B</text></svg>', alt:"Two paragraphs drawn as bars. A is a narrow justified column with a big gap in the middle of every line, lining up down the paragraph. B is a wider flush left paragraph with even word spacing.", q:"Which paragraph shows a river?", options:[
     {t:"A", ok:true, why:"The column in A is narrow and justified, and its big gaps line up into a white path."},
     {t:"B", why:"B is flush left, so the spaces between its words are even."},
     {t:"Both", why:"B has no stretched gaps, so it can’t have a river."},
     {t:"Neither", why:"The gaps in A line up down the paragraph and make a river."}
   ]},
   /* ---- Lesson 6 ---- */
   {id:"d1u6-q31", lesson:"d1u6-l6", level:1, q:"What is a standfirst?", options:[
     {t:"A short summary under a headline", ok:true, why:"Some people call it a deck or dek."},
     {t:"The name of the writer", why:"The line with the writer’s name is called the byline."},
     {t:"A small label above the headline", why:"The small label above the headline is called the kicker."},
     {t:"The first paragraph of the body text, set in the same style as the rest of it", why:"A standfirst has its own style, so it’s separate from the body text."}
   ]},
   {id:"d1u6-q32", lesson:"d1u6-l6", level:2, q:"A report uses bold, italic, underline, capitals, three colors and five sizes for its headings. Readers say it looks noisy. What is the best advice?", options:[
     {t:"Use a few clearly different styles", ok:true, why:"Readers learn a few clear styles quickly."},
     {t:"Add a sixth size for balance", why:"One more size would make the report look even noisier."},
     {t:"Underline everything so it looks consistent", why:"Underlined text looks like a link, and more underlines add more noise."},
     {t:"Make every heading the same as the body", why:"If the headings look like the body text, readers can’t find them."}
   ]},
   {id:"d1u6-q33", lesson:"d1u6-l6", level:2, q:"Which tool usually separates a subheading from the text above it most effectively?", options:[
     {t:"Space above and below it", ok:true, why:"Space is one of the strongest hierarchy tools. More space above a subheading than below it shows that it belongs to its own text."},
     {t:"Underlining", why:"On a screen, underlined text looks like a link, and underlines add noise to a heading."},
     {t:"A much bigger size", why:"A small step is usually enough. If the subheading is much bigger, it competes with the headline."},
     {t:"Using all capitals with a bright color, a line above and a line below", why:"This is too much at once, and it makes the page noisy."}
   ]},
   {id:"d1u6-q34", lesson:"d1u6-l6", level:3, q:"On an app screen, details under each item are in a light gray with a contrast of 3 : 1 to make the hierarchy clear. What is the problem?", options:[
     {t:"The details fail the 4.5 : 1 minimum for normal text", ok:true, why:"The details can be lighter than the names, but people must still be able to read them."},
     {t:"Gray can never be used for text", why:"You can use gray for text if the contrast is high enough."},
     {t:"There is no problem: hierarchy matters more than contrast on small screens", why:"If people can’t read the details, the hierarchy doesn’t help them."},
     {t:"The details should be bigger than the titles", why:"The details would look more important than the titles."}
   ]},
   {id:"d1u6-q35", lesson:"d1u6-l6", level:2, q:"Why might a news site give the byline and the photo caption the same style?", options:[
     {t:"Both are small notes; one style keeps the styles few", ok:true, why:"The fewer styles you use, the faster readers understand what each one means."},
     {t:"Because WCAG requires bylines and captions to match", why:"WCAG doesn’t have a rule about this."},
     {t:"Because captions are always written by the same person", why:"It doesn’t matter who writes them. The reason is how they look on the page."},
     {t:"It is a mistake", why:"Many sites do this, and it’s a sensible choice."}
   ]},
   {id:"d1u6-q36", lesson:"d1u6-l6", level:2, fig:'<svg viewBox="0 0 340 130"><rect class="d-panel" x="10" y="8" width="150" height="96" rx="4" stroke-width="2"/><rect class="d-rose" x="20" y="18" width="40" height="5" stroke-width="1"/><rect class="d-inkf" x="20" y="28" width="128" height="14"/><rect class="d-softf" x="20" y="50" width="110" height="7"/><rect class="d-softf" x="20" y="68" width="128" height="4"/><rect class="d-softf" x="20" y="76" width="128" height="4"/><rect class="d-softf" x="20" y="84" width="90" height="4"/><rect class="d-panel" x="180" y="8" width="150" height="96" rx="4" stroke-width="2"/><rect class="d-inkf" x="190" y="18" width="128" height="8"/><rect class="d-inkf" x="190" y="32" width="110" height="8"/><rect class="d-inkf" x="190" y="46" width="70" height="8"/><rect class="d-inkf" x="190" y="60" width="128" height="8"/><rect class="d-inkf" x="190" y="74" width="100" height="8"/><text x="85" y="124" text-anchor="middle" font-weight="bold">A</text><text x="255" y="124" text-anchor="middle" font-weight="bold">B</text></svg>', alt:"Two page sketches. A has a small colored kicker, a big heavy headline, a medium gray standfirst and small body text. B has five lines that are all the same size and all bold.", q:"Which page lets readers see at once what to read first?", options:[
     {t:"A", ok:true, why:"A has clear steps from the kicker and the headline to the standfirst and the body."},
     {t:"B", why:"In B everything is bold and the same size, so you don’t know where to start."},
     {t:"Both", why:"B has no levels, because all its text looks the same."},
     {t:"Neither", why:"A does have a clear order."}
   ]},
   /* ---- Lesson 7 ---- */
   {id:"d1u6-q37", lesson:"d1u6-l7", level:1, q:"Which mark belongs between the two city names in “the Nairobi … Mombasa railway”?", options:[
     {t:"An en dash (–)", ok:true, why:"The en dash shows that the railway connects two places."},
     {t:"A hyphen (-)", why:"A hyphen joins words into one word. Here you have two separate places."},
     {t:"An em dash (—)", why:"An em dash makes a break in a sentence."},
     {t:"A slash (/)", why:"A slash would look like “Nairobi or Mombasa”."}
   ]},
   {id:"d1u6-q38", lesson:"d1u6-l7", level:2, q:"A printed menu says “Rock ‘n’ roll night” with the first apostrophe as an opening quote mark (‘). What is the correct form?", options:[
     {t:"Rock ’n’ roll, with two closing-shape apostrophes", ok:true, why:"The apostrophes stand for the missing letters, a and d, so both take the closing shape ’."},
     {t:"Rock ‘n‘ roll, with two opening marks, because the words are quoted", why:"An apostrophe always has the closing shape, and these two have the opening shape."},
     {t:"Rock \"n\" roll", why:"These are straight double quotes. You need apostrophes here."},
     {t:"It is already correct", why:"The first apostrophe still has the wrong shape."}
   ]},
   {id:"d1u6-q39", lesson:"d1u6-l7", level:2, q:"Why should prices in a menu column use tabular figures, or a monospaced font, and be set flush right?", options:[
     {t:"So the digits and decimal points line up", ok:true, why:"If every digit has the same width, the numbers line up under each other."},
     {t:"So the prices look bigger than the item names", why:"The prices don’t get bigger. The figures are chosen so that the numbers line up well."},
     {t:"Because flush left is not allowed for numbers", why:"You can set numbers flush left, but then they don’t line up well."},
     {t:"So the prices use oldstyle figures that blend into the text", why:"Oldstyle figures are for numbers inside a text. They aren’t good for columns."}
   ]},
   {id:"d1u6-q40", lesson:"d1u6-l7", level:3, q:"An international event poster says “Tickets: 1.250”. Readers in some countries think it costs one and a quarter. What should the designer do?", options:[
     {t:"Add the currency and a clear form, such as “1250 euros”", ok:true, why:"Countries write numbers differently, so add the currency and use a form that everyone understands."},
     {t:"Nothing: readers should know the format", why:"The readers come from different countries, and they’re used to different formats."},
     {t:"Use a smaller font", why:"A smaller font doesn’t make the number any clearer."},
     {t:"Use oldstyle figures", why:"Oldstyle figures would look different, but readers could still misread the period."}
   ]},
   {id:"d1u6-q41", lesson:"d1u6-l7", level:2, q:"What is the job of a pull quote?", options:[
     {t:"To repeat a short line from the text in big type, to catch the eye", ok:true, why:"A pull quote is display type, and it repeats the text word for word."},
     {t:"To add a new quote that isn’t in the article", why:"The words of a pull quote come from the article itself."},
     {t:"To cite the source of a long quotation", why:"For a long quotation, you use a block quote and cite the source."},
     {t:"To list the article’s references at the very end of the page in small type", why:"A list of references is called a reference list."}
   ]},
   {id:"d1u6-q42", lesson:"d1u6-l7", level:2, fig:'<svg viewBox="0 0 340 120"><text x="10" y="18" font-weight="bold">A</text><text x="30" y="44">• Bring water and a hat,</text><text x="20" y="62">especially in summer</text><text x="190" y="18" font-weight="bold">B</text><text x="200" y="44">•</text><text x="212" y="44">Bring water and a</text><text x="212" y="62">hat, especially</text><text x="212" y="80">in summer</text></svg>', alt:"Two versions of one list item. In A, the second line wraps back under the bullet. In B, the second and third lines line up with the first word after the bullet.", q:"Which list item uses a hanging indent?", options:[
     {t:"A", why:"In A, the second line starts under the bullet."},
     {t:"B", ok:true, why:"In B, the lines of text start at the same place, and the bullet hangs to the left."},
     {t:"Both", why:"In A, the second line starts under the bullet, so it has no hanging indent."},
     {t:"Neither", why:"B does have a hanging indent, because its second line lines up with the text."}
   ]},
   /* ---- Lesson 8 ---- */
   {id:"d1u6-q43", lesson:"d1u6-l8", level:1, q:"What is a system font?", options:[
     {t:"A font already installed on the device", ok:true, why:"The font is already there, so the text appears immediately."},
     {t:"A font downloaded with a web page", why:"A font that’s downloaded with the page is called a web font."},
     {t:"A font for computer code only", why:"System fonts are used for all kinds of text."},
     {t:"A font with many weights in one file", why:"One file with many weights is called a variable font."}
   ]},
   {id:"d1u6-q44", lesson:"d1u6-l8", level:2, q:"Amira uses a very thin weight for 13 px body text in an app. On older phones, users say the text is hard to read. Why?", options:[
     {t:"Thin strokes at small sizes fall between pixels and look faint", ok:true, why:"Small text on a screen is easier to read in a regular weight."},
     {t:"Thin fonts can’t be shown on phones", why:"Phones can show thin fonts. They just look faint when they’re small."},
     {t:"13 px is too big", why:"13 px is small for body text."},
     {t:"Older phones can only show bold text, so the thin weight is replaced", why:"Older phones can show all the weights."}
   ]},
   {id:"d1u6-q45", lesson:"d1u6-l8", level:2, q:"Why should web text sizes use relative units such as rem?", options:[
     {t:"They follow the reader’s text size setting", ok:true, why:"If readers choose bigger text on their device, the text on the page gets bigger too."},
     {t:"They load faster than pixels", why:"The unit doesn’t change how fast the text loads."},
     {t:"They make text the same size on every device, whatever the reader sets", why:"Relative units do the opposite: the text changes with the reader’s setting."},
     {t:"Browsers don’t support pixels", why:"Browsers do support pixels."}
   ]},
   {id:"d1u6-q46", lesson:"d1u6-l8", level:3, q:"A designer moves a long article from a computer layout to a phone. The 48 px headline now breaks into five lines. What is the best change?", options:[
     {t:"Use a smaller scale ratio on phones so the headline is smaller", ok:true, why:"On a phone, the steps between the sizes should be smaller."},
     {t:"Make the body text 12 px so the headline looks relatively bigger", why:"Smaller body text is harder to read, and the headline would still have five lines."},
     {t:"Keep it: five lines is normal for a headline", why:"A headline with five lines pushes the article off the first screen."},
     {t:"Turn the headline into an image", why:"Text in an image can’t be resized or read aloud by a screen reader."}
   ]},
   {id:"d1u6-q47", lesson:"d1u6-l8", level:2, q:"Which statement about dark mode fits the research best?", options:[
     {t:"Dark on light did better in lit rooms; design dark mode with care too", ok:true, why:"Many readers prefer dark mode or need it, so it should be easy to read too."},
     {t:"Dark mode is always better for everyone", why:"In a 2013 study, people did better at proofreading with dark text on a light background."},
     {t:"Dark mode should be removed from all apps", why:"Some readers need dark mode, so keep it and design it well."},
     {t:"Polarity has no effect on reading at all", why:"In a 2013 study, polarity did have an effect: people did better at proofreading with dark text on a light background."}
   ]},
   {id:"d1u6-q48", lesson:"d1u6-l8", level:2, fig:'<svg viewBox="0 0 340 130"><rect class="d-panel" x="10" y="10" width="150" height="80" rx="10" stroke-width="2"/><rect class="d-softf" x="22" y="26" width="126" height="8"/><rect class="d-softf" x="22" y="42" width="126" height="8"/><rect class="d-softf" x="22" y="58" width="126" height="8"/><rect class="d-softf" x="22" y="74" width="60" height="8"/><rect class="d-panel" x="180" y="10" width="150" height="80" rx="10" stroke-width="2"/><rect class="d-softf" x="192" y="26" width="160" height="8"/><rect class="d-softf" x="192" y="42" width="160" height="8"/><rect class="d-softf" x="192" y="58" width="160" height="8"/><text x="85" y="114" text-anchor="middle" font-weight="bold">A</text><text x="255" y="114" text-anchor="middle" font-weight="bold">B</text></svg>', alt:"Two phone screens after the reader made text bigger. In A, the lines wrap inside the screen. In B, the lines run past the right edge of the screen.", q:"A reader zoomed text to 200%. Which screen meets the WCAG reflow idea?", options:[
     {t:"A", ok:true, why:"The lines wrap in A, so you don’t have to scroll sideways."},
     {t:"B", why:"In B, the lines run off the edge, so you have to scroll sideways to read them."},
     {t:"Both", why:"The lines in B run off the screen."},
     {t:"Neither", why:"A does wrap its lines correctly."}
   ]},
   /* ---- Lesson 9 ---- */
   {id:"d1u6-q49", lesson:"d1u6-l9", level:1, q:"What are “tofu” boxes?", options:[
     {t:"Empty boxes shown when a font lacks a character", ok:true, why:"The Noto fonts got their name from “no more tofu”."},
     {t:"Square Chinese characters", why:"Chinese characters fill a square, but they’re normal text."},
     {t:"Boxes around pull quotes", why:"A box around a pull quote is a choice in the layout."},
     {t:"Text boxes that are too small for their text and cut off its last line", why:"If a box cuts off the text, there’s a mistake in the layout. Tofu is something else."}
   ]},
   {id:"d1u6-q50", lesson:"d1u6-l12", level:2, q:"In a Japanese text, a line starts with a closing bracket 」. What has gone wrong?", options:[
     {t:"The line-breaking rules (kinsoku) weren’t applied", ok:true, why:"By these rules, a closing bracket or a period shouldn’t start a line."},
     {t:"Japanese doesn’t use brackets", why:"Japanese often uses the brackets 「 」."},
     {t:"The text should have been vertical", why:"The rule is the same for vertical and horizontal text."},
     {t:"Nothing: any character may start a line in Japanese", why:"The line-breaking rules don’t allow some characters at the start of a line."}
   ]},
   {id:"d1u6-q51", lesson:"d1u6-l12", level:2, q:"In vertical Japanese text, where does ruby (furigana) usually go?", options:[
     {t:"To the right of the characters", ok:true, why:"Ruby goes to the right of vertical text and above horizontal text."},
     {t:"Below the characters", why:"Ruby doesn’t usually go below the characters."},
     {t:"At the end of the page as footnotes, numbered in order", why:"Ruby goes right next to the characters, so that readers can see it immediately."},
     {t:"Inside the characters", why:"Ruby goes beside the characters, not inside them."}
   ]},
   {id:"d1u6-q52", lesson:"d1u6-l12", level:2, q:"In Devanagari, the vowel sign for “i” in कि (ki) appears where?", options:[
     {t:"Before the consonant, though it is said after it", ok:true, why:"Devanagari is well known for this: you write the sign first, but you say it second."},
     {t:"Under the consonant", why:"Some vowel signs do go below the consonant, but the sign for “i” doesn’t."},
     {t:"After the consonant, in the order it is said, as in most alphabets", why:"You say the “i” after the consonant, but you write its sign somewhere else."},
     {t:"Nowhere: Devanagari has no vowel signs", why:"Vowel signs are a central part of Devanagari."}
   ]},
   {id:"d1u6-q53", lesson:"d1u6-l9", level:3, q:"A health flyer must be in English, Arabic and Urdu. What is the best plan?", options:[
     {t:"Fonts for each script, Arabic and Urdu flush right, checked by native readers", ok:true, why:"This plan covers the fonts and the direction, and native readers can find mistakes."},
     {t:"One Latin font for all three, all flush left", why:"A Latin font may not have the letters for Arabic and Urdu, and the direction would be wrong."},
     {t:"Machine-translate and print without checking", why:"Machine translation often has mistakes, and the letters may not be joined correctly."},
     {t:"Put the Arabic and Urdu text in images", why:"People can’t resize text in an image, and a screen reader can’t read it aloud."}
   ]},
   {id:"d1u6-q54", lesson:"d1u6-l12", level:2, fig:'<svg viewBox="0 0 340 120"><rect class="d-panel" x="10" y="10" width="150" height="70" rx="6" stroke-width="2"/><text x="24" y="38" font-weight="bold">Exit</text><text x="146" y="38" text-anchor="end" font-weight="bold">出口</text><text x="24" y="64" class="s">same size</text><rect class="d-panel" x="180" y="10" width="150" height="70" rx="6" stroke-width="2"/><text transform="translate(194 40) scale(1.15)" font-weight="bold">Exit</text><text x="316" y="38" text-anchor="end" font-weight="bold">出口</text><text x="194" y="64" class="s">matched by eye</text><text x="85" y="104" text-anchor="middle" font-weight="bold">A</text><text x="255" y="104" text-anchor="middle" font-weight="bold">B</text></svg>', alt:"Two bilingual exit signs with the English word Exit and the Japanese word deguchi. In A, both are set at the same size and the Japanese looks bigger. In B, the English has been made slightly bigger so both look balanced.", q:"Which sign balances the two scripts better?", options:[
     {t:"A", why:"Both sizes have the same number in A, so the Japanese looks bigger."},
     {t:"B", ok:true, why:"In B, someone matched the sizes by eye, so both scripts look equally big."},
     {t:"Both", why:"In A, one script looks bigger than the other."},
     {t:"Neither", why:"The two scripts in B do look balanced."}
   ]},
   {id:"d1u6-q67", lesson:"d1u6-l9", level:2, fig:'<svg viewBox="0 0 340 120"><rect class="d-panel" x="10" y="8" width="150" height="80" rx="6" stroke-width="2"/><text x="24" y="30" class="s">English</text><rect class="d-softf" x="24" y="38" width="56" height="5"/><rect class="d-softf" x="24" y="50" width="44" height="5"/><text x="88" y="30" class="s">العربية</text><rect class="d-softf" x="88" y="38" width="56" height="5"/><rect class="d-softf" x="88" y="50" width="40" height="5"/><rect class="d-panel" x="180" y="8" width="150" height="80" rx="6" stroke-width="2"/><text x="194" y="30" class="s">English</text><rect class="d-softf" x="194" y="38" width="56" height="5"/><rect class="d-softf" x="194" y="50" width="44" height="5"/><text x="316" y="30" class="s" text-anchor="end">العربية</text><rect class="d-softf" x="260" y="38" width="56" height="5"/><rect class="d-softf" x="276" y="50" width="40" height="5"/><text x="85" y="108" text-anchor="middle" font-weight="bold">B</text><text x="255" y="108" text-anchor="middle" font-weight="bold">A</text></svg>', alt:"Two bilingual notices, each with an English column on the left and an Arabic column on the right, drawn as bars. In B, the lines of both columns start on the left. In A, the English lines start on the left and the Arabic lines start on a straight right edge.", q:"Which notice sets the Arabic column well?", options:[
     {t:"A", ok:true, why:"The Arabic in A is flush right, so all its lines start at a straight edge."},
     {t:"B", why:"Arabic is read from the right, and in B the right edge is ragged. The lines start in different places."},
     {t:"Both", why:"The Arabic lines in B don’t start at a straight edge."},
     {t:"Neither", why:"In A, each language has a straight edge on the side where its lines start."}
   ]},
   {id:"d1u6-q68", lesson:"d1u6-l9", level:1, q:"What is kashida?", options:[
     {t:"Lengthening the joining strokes between Arabic letters", ok:true, why:"Kashida makes a line longer, and the letters stay joined."},
     {t:"The Arabic name for capital letters", why:"Arabic doesn’t have capital letters, so kashida must be something else."},
     {t:"A style of Arabic writing used for Urdu", why:"The style of Arabic writing used for Urdu is called Nastaliq."},
     {t:"Extra space added between the letters of an Arabic word", why:"Extra space between letters is called tracking, and it breaks the joins in Arabic."}
   ]},
   {id:"d1u6-q69", lesson:"d1u6-l9", level:2, q:"A video app is redesigned for Arabic readers. Which change is a mistake?", options:[
     {t:"Flipping the play button so that it points left", ok:true, why:"Media icons such as play aren’t mirrored, so the button should still point right."},
     {t:"Moving the back arrow to the top right", why:"The back arrow shows a direction, so it’s right to mirror it."},
     {t:"Setting the video titles flush right", why:"Arabic lines start at the right edge, so this change is right."},
     {t:"Putting the first item of a row on the right", why:"Arabic readers start on the right, so this change makes sense."}
   ]},
   {id:"d1u6-q70", lesson:"d1u6-l9", level:2, q:"Where do readers of Hebrew usually see vowel points (niqqud) printed?", options:[
     {t:"In children’s books, poetry, religious texts and texts for learners", ok:true, why:"Most other Hebrew texts leave out the vowel points."},
     {t:"In every newspaper and on every street sign", why:"Everyday Hebrew is usually written without vowel points."},
     {t:"Only in Arabic texts", why:"Niqqud is part of Hebrew writing."},
     {t:"Only at the end of a word, in the five final letter forms", why:"The final forms are different shapes of five letters. Vowel points are something else."}
   ]},
   {id:"d1u6-q71", lesson:"d1u6-l12", level:2, q:"In which direction do the columns of traditional Mongolian script go?", options:[
     {t:"From left to right", ok:true, why:"Vertical Chinese and Japanese are different, because their columns go from right to left."},
     {t:"From right to left, like vertical Japanese", why:"Mongolian columns go in the other direction."},
     {t:"From bottom to top", why:"You read each column from top to bottom."},
     {t:"Mongolian script is only written in horizontal lines", why:"The traditional script is written vertically."}
   ]},
   {id:"d1u6-q72", lesson:"d1u6-l12", level:2, q:"A designer types a normal space on each side of every Latin word in a Japanese paragraph. What does the W3C guidance suggest instead?", options:[
     {t:"Let the layout add a smaller gap, about a quarter of a character", ok:true, why:"The space you type is wider than the traditional gap."},
     {t:"Remove all gaps, so Latin words touch the Japanese characters", why:"A small gap helps readers see where one script ends and the other begins."},
     {t:"Type two spaces, to make the change of script clearer", why:"Even one typed space is too wide."},
     {t:"Replace every Latin word with katakana", why:"Latin words and names often belong in a Japanese text, so you can leave them as they are."}
   ]},
   /* ---- Lesson 10 ---- */
   {id:"d1u6-q55", lesson:"d1u6-l10", level:1, q:"Which WCAG success criterion asks that text can be made 200% bigger without losing content?", options:[
     {t:"1.4.4 Resize Text", ok:true, why:"This level AA rule is about making text up to 200% bigger."},
     {t:"1.4.12 Text Spacing", why:"1.4.12 is about spacing, not about size."},
     {t:"1.4.3 Contrast (Minimum)", why:"1.4.3 is about contrast."},
     {t:"1.4.5 Images of Text", why:"1.4.5 asks for real text and not pictures of text."}
   ]},
   {id:"d1u6-q56", lesson:"d1u6-l10", level:2, q:"Under WCAG 1.4.12, a reader sets letter spacing to 0.12 times the font size. For 20 px text, that is how much?", options:[
     {t:"2.4 px", ok:true, why:"Multiply the font size by 0.12: 20 × 0.12 = 2.4 px."},
     {t:"12 px", why:"You used 0.6 times the font size. The value is 0.12."},
     {t:"0.12 px", why:"0.12 isn’t in pixels. Multiply it by the font size to get 2.4 px."},
     {t:"30 px", why:"You multiplied by 1.5, which is the value for line height."}
   ]},
   {id:"d1u6-q57", lesson:"d1u6-l10", level:2, q:"Why does the British Dyslexia Association advise against italics for emphasis?", options:[
     {t:"Italics can make letters seem to run together", ok:true, why:"The association suggests bold for emphasis."},
     {t:"Italics are too big", why:"Italic letters aren’t bigger than others."},
     {t:"Italics can’t be printed in color", why:"You can print italics in any color, so that isn’t the reason."},
     {t:"Italics are only for book and film titles in every style guide, and nowhere else", why:"The association’s reason is that italics can be hard to read."}
   ]},
   {id:"d1u6-q58", lesson:"d1u6-l10", level:3, q:"A council puts its opening hours on its website as a designed image with small white text on a photo. Which WCAG needs does this fail or risk?", options:[
     {t:"Images of text, resizing, and probably contrast", ok:true, why:"Nobody can resize text in an image, and it can’t be read aloud. White text on a photo often has poor contrast too."},
     {t:"None, if the image has a file name", why:"A file name doesn’t help people read the text in the image."},
     {t:"Only reflow, because the image may be too wide for a phone screen", why:"The image may cause reflow problems, but other needs are at risk too."},
     {t:"Only the rule about justified text", why:"The text isn’t justified, so that rule doesn’t matter here."}
   ]},
   {id:"d1u6-q59", lesson:"d1u6-l10", level:2, q:"What is the best summary of the research on special dyslexia fonts?", options:[
     {t:"No consistent gain in speed or accuracy; some readers like them", ok:true, why:"The benefits seem to be comfort and personal preference."},
     {t:"They double reading speed", why:"No study found that these fonts double reading speed."},
     {t:"They harm every reader who uses them, so they should be banned", why:"The evidence doesn’t support a ban, and it matters what readers like."},
     {t:"They work only for adults", why:"The reviews looked mainly at children, and they found no consistent gain."}
   ]},
   {id:"d1u6-q60", lesson:"d1u6-l10", level:2, fig:'<svg viewBox="0 0 340 120"><rect class="d-panel" x="10" y="10" width="150" height="74" rx="4" stroke-width="2"/><text x="20" y="34" font-weight="bold">IMPORTANT: ALL</text><text x="20" y="52" font-weight="bold">VISITORS MUST SIGN</text><text x="20" y="70" font-weight="bold">IN AT RECEPTION</text><rect class="d-panel" x="180" y="10" width="150" height="74" rx="4" stroke-width="2"/><text x="190" y="34" font-weight="bold">Important:</text><text x="190" y="52">All visitors must</text><text x="190" y="70">sign in at reception</text><text x="85" y="106" text-anchor="middle" font-weight="bold">A</text><text x="255" y="106" text-anchor="middle" font-weight="bold">B</text></svg>', alt:"Two versions of a notice. A is entirely in bold capitals: IMPORTANT: ALL VISITORS MUST SIGN IN AT RECEPTION. B has the word Important in bold, followed by the sentence in normal sentence case.", q:"Which notice is easier to read?", options:[
     {t:"A", why:"People read a whole sentence in capitals more slowly."},
     {t:"B", ok:true, why:"B has one key word in bold, and the rest is in normal sentence case."},
     {t:"Both", why:"A has the whole sentence in capitals."},
     {t:"Neither", why:"B does this well: one key word is bold, and the rest is in normal sentence case."}
   ]},
   /* ---- Lesson 11 ---- */
   {id:"d1u6-q61", lesson:"d1u6-l11", level:1, q:"What is a type plan (type spec)?", options:[
     {t:"A written list of the text styles and settings for a design", ok:true, why:"The plan lists the sizes, the leading, the line length, the alignment and the details."},
     {t:"A license to use a font", why:"A license lets you use a font. It doesn’t list the sizes or settings for a design."},
     {t:"A drawing of a new typeface", why:"Drawing a new typeface is called type design."},
     {t:"A printed proof that the printer sends back for approval", why:"A proof shows the finished design. You write a type plan before you start."}
   ]},
   {id:"d1u6-q62", lesson:"d1u6-l14", level:2, q:"A final article page doesn’t fit on one page. What is the best first fix?", options:[
     {t:"Cut words or use columns, rather than shrinking the text", ok:true, why:"If you make the text smaller, it’s harder for everyone to read."},
     {t:"Reduce the body to 7 pt", why:"7 pt is far too small for body text."},
     {t:"Reduce the line height to 1.0", why:"With a line height of 1.0, the lines look crowded."},
     {t:"Remove all the space between paragraphs and all the margins around the page", why:"Without any space or margins, the page turns into a crowded block of text."}
   ]},
   {id:"d1u6-q63", lesson:"d1u6-l11", level:2, q:"Why do designers usually set the body text before the headline?", options:[
     {t:"Readers spend most time in the body; other sizes grow from it", ok:true, why:"In a type scale, you start with the body size and work out the other sizes from it."},
     {t:"Headlines are less important than captions", why:"Headlines are important too. Their size just comes from the body size."},
     {t:"Body text is always the same in every project", why:"Body text is different on paper and on a phone, and it depends on the readers."},
     {t:"Apps don’t let you set the headline first", why:"You can start with the headline in any app. Designers choose this order because it works better."}
   ]},
   {id:"d1u6-q64", lesson:"d1u6-l14", level:3, q:"Comparing two versions, Nikolai writes: “Version 2 is better.” What should he add to make it a useful judgment?", options:[
     {t:"A reason linked to the readers and the job", ok:true, why:"He could write: “Neighbors can read to the end without losing their place.”"},
     {t:"A description of the fonts in each version", why:"A description says what’s different, but not why one version is better."},
     {t:"Nothing: an opinion needs no reason", why:"If he doesn’t give a reason, nobody can learn from his opinion."},
     {t:"A note on which version he made first", why:"It doesn’t matter which one he made first. That doesn’t show why one is better."}
   ]},
   {id:"d1u6-q65", lesson:"d1u6-l11", level:3, q:"Which type plan for a printed A4 article is strongest?", options:[
     {t:"Body 11/15.5, two columns of about 50 characters, flush left, 1.25 scale", ok:true, why:"Every setting in this plan follows the usual guidelines for a printed article."},
     {t:"Body 9 pt, line height 1.0, one column across the page, justified", why:"The text is small and crowded, and its long justified lines are hard to read."},
     {t:"Body 11 pt, line height 1.4, one column across the page, centered", why:"Long lines are hard to read when they’re centered."},
     {t:"Body 11 pt in capitals with tracking +100", why:"People read a long text in capitals more slowly."}
   ]},
   {id:"d1u6-q66", lesson:"d1u6-l14", level:2, fig:'<svg viewBox="0 0 340 140"><rect class="d-panel" x="10" y="8" width="150" height="104" stroke-width="2"/><rect class="d-inkf" x="20" y="18" width="70" height="8"/><rect class="d-softf" x="20" y="34" width="132" height="3"/><rect class="d-softf" x="20" y="40" width="132" height="3"/><rect class="d-softf" x="20" y="46" width="132" height="3"/><rect class="d-softf" x="20" y="52" width="132" height="3"/><rect class="d-softf" x="20" y="58" width="132" height="3"/><rect class="d-softf" x="20" y="64" width="132" height="3"/><rect class="d-panel" x="180" y="8" width="150" height="104" stroke-width="2"/><rect class="d-inkf" x="190" y="18" width="130" height="12"/><rect class="d-softf" x="190" y="36" width="96" height="6"/><rect class="d-softf" x="190" y="52" width="62" height="3"/><rect class="d-softf" x="190" y="58" width="62" height="3"/><rect class="d-softf" x="190" y="64" width="62" height="3"/><rect class="d-softf" x="190" y="70" width="50" height="3"/><rect class="d-softf" x="258" y="52" width="62" height="3"/><rect class="d-softf" x="258" y="58" width="62" height="3"/><rect class="d-softf" x="258" y="64" width="48" height="3"/><text x="85" y="132" text-anchor="middle" font-weight="bold">A</text><text x="255" y="132" text-anchor="middle" font-weight="bold">B</text></svg>', alt:"Two article pages. A has a small headline and tight lines of text across the whole page. B has a large headline, a medium standfirst and two columns of body text.", q:"Which page is more likely to be the final version from this unit?", options:[
     {t:"A", why:"A has a small headline, and its long, tight lines go across the whole page."},
     {t:"B", ok:true, why:"B has a clear hierarchy and two columns with comfortable lines."},
     {t:"Both are equally strong", why:"A breaks several of the guidelines."},
     {t:"Neither", why:"B does follow the guidelines from the unit."}
   ]},
   /* ---- Added when lessons 1 and 11 were split (lessons 13 and 14) ---- */
   {id:"d1u6-q73", lesson:"d1u6-l1", level:2, q:"A café menu is read on a wall about 2 meters away. The same text in a handheld menu, at about 40 cm, is 12 pt. Which wall size is a sensible start?", options:[
     {t:"About 60 pt", ok:true, why:"2 meters is five times 40 cm, so the text should be about five times 12 pt."},
     {t:"About 18 pt", why:"18 pt is too small when people stand five times farther away."},
     {t:"12 pt, because it is the same menu", why:"The menu is the same, but people read it from farther away."},
     {t:"About 200 pt", why:"200 pt is far more than five times 12 pt."}
   ]},
   {id:"d1u6-q74", lesson:"d1u6-l1", level:1, q:"Why can two typefaces at 16 px look like different sizes?", options:[
     {t:"Their small letters have different heights (x-heights)", ok:true, why:"The size is the box around the letters, and each typeface fills that box differently."},
     {t:"One of them is always measured in points", why:"Both typefaces are measured in the same unit here."},
     {t:"Screens always show serif typefaces bigger than sans serifs", why:"A typeface isn’t shown bigger just because it has serifs."},
     {t:"Pixels change size from letter to letter", why:"A pixel is a fixed unit, so it’s the same for every letter."}
   ]},
   {id:"d1u6-q75", lesson:"d1u6-l13", level:2, q:"Body text is 12 pt and the ratio is 1.5. What size is the heading two steps up?", options:[
     {t:"27 pt", ok:true, why:"One step up is 12 × 1.5 = 18, and the second step is 18 × 1.5 = 27."},
     {t:"18 pt", why:"You went up only one step."},
     {t:"15 pt", why:"You added 1.5 twice. In a scale, you multiply each time."},
     {t:"24 pt", why:"You doubled the body size. Multiply by 1.5 for each step."}
   ]},
   {id:"d1u6-q76", lesson:"d1u6-l13", level:1, q:"What is a type scale?", options:[
     {t:"A set of sizes made by multiplying a body size by one ratio", ok:true, why:"To get each level, you multiply the one below it by the ratio."},
     {t:"A list of every typeface in a family", why:"All the styles that belong together are called a type family."},
     {t:"A ruler that measures the height of letters in points or pixels", why:"Points and pixels are units. A type scale is a set of sizes that go together."},
     {t:"The weights from thin to black", why:"Thin and black are weights. A type scale is about sizes."}
   ]},
   {id:"d1u6-q77", lesson:"d1u6-l13", level:2, q:"A page uses 15, 16 and 17 px for three different kinds of text. What is the best fix?", options:[
     {t:"Use clear steps of a scale, or one size with weight or space", ok:true, why:"The three sizes look almost the same, so readers can’t see which text is more important."},
     {t:"Add an 18 px size as well, so the steps look more even across the page", why:"Another size that’s so close makes the problem worse."},
     {t:"Make all three 17 px and underline one", why:"Underlined text looks like a link."},
     {t:"Keep them; small differences look more elegant", why:"The differences are so small that readers can’t see the order."}
   ]},
   {id:"d1u6-q78", lesson:"d1u6-l13", level:2, q:"Which job suits a big ratio, such as 1.5 or 1.618?", options:[
     {t:"A poster where one title must be seen from far away", ok:true, why:"With a big ratio, the title is much bigger than everything else."},
     {t:"A long report read on a phone", why:"The headings would take up most of the small screen."},
     {t:"An app’s settings screen with many small labels and switches", why:"An app with many small labels needs small steps between its sizes."},
     {t:"Footnotes in a book", why:"Footnotes only need one small size."}
   ]},
   {id:"d1u6-q79", lesson:"d1u6-l11", level:2, q:"A type plan says: “Body 10 pt, line height 1.4, 50 characters per line, flush left.” What should it also include?", options:[
     {t:"The sizes of the other levels, the paragraph signal and the details", ok:true, why:"A plan should cover every text style and the small marks too."},
     {t:"Nothing more: a plan only needs the body, because the rest follows from it", why:"The plan also has to say how the headings and the details look."},
     {t:"The exact words of the article", why:"The writer decides on the words of the article."},
     {t:"The printing price", why:"The price of printing isn’t part of the type."}
   ]},
   {id:"d1u6-q80", lesson:"d1u6-l11", level:2, q:"A plan for an A4 print article is reused, unchanged, for the website. What goes wrong most often on phones?", options:[
     {t:"Print sizes and two-column measures don’t suit a narrow screen", ok:true, why:"A phone screen is much narrower than a page, so it needs its own sizes and line lengths."},
     {t:"The curly quotes turn straight", why:"Curly quotes stay curly on a website."},
     {t:"The text turns right to left", why:"The direction depends on the language, and the language is still the same."},
     {t:"Nothing goes wrong, because a good plan works the same in every medium", why:"A phone needs different sizes and line lengths than a printed page."}
   ]},
   {id:"d1u6-q81", lesson:"d1u6-l11", level:1, q:"Why do designers write a type plan before setting a long text?", options:[
     {t:"It keeps every part consistent and makes changes easy", ok:true, why:"You set each style once in the plan, so every page looks the same."},
     {t:"It makes the text shorter", why:"A plan is about how the text looks. The words stay the same."},
     {t:"Printers refuse pages without one", why:"Printers don’t have a rule like this."},
     {t:"It replaces the need to view the page at 100% before printing", why:"A plan helps, but you still have to check the real page."}
   ]},
   {id:"d1u6-q82", lesson:"d1u6-l14", level:2, q:"Your final article page doesn’t fill the whole A4 page. What should you do?", options:[
     {t:"Leave the white space, or add a pull quote", ok:true, why:"Empty space is fine. Don’t make the text bigger just to fill the page."},
     {t:"Make the body text 16 pt so the article fills the whole page nicely", why:"16 pt is too big for printed body text in columns, and it’s hard to read."},
     {t:"Add line spacing of 2.5", why:"With so much space, the lines look like separate items."},
     {t:"Stretch the columns across the whole page", why:"The lines would be far too long."}
   ]},
   {id:"d1u6-q83", lesson:"d1u6-l14", level:2, q:"In a reader test, your friend prefers your starting version. What is the most useful next step?", options:[
     {t:"Ask what they liked, and look for a setting you can learn from", ok:true, why:"Your friend’s reason can show you what to improve."},
     {t:"Tell them they are wrong", why:"You’re testing to learn something, so it doesn’t matter who’s right."},
     {t:"Delete the final version and go back to the starting version for good", why:"One reader’s opinion isn’t enough for such a big decision."},
     {t:"Stop testing with readers", why:"Readers notice problems that you can’t see yourself."}
   ]},
   {id:"d1u6-q84", lesson:"d1u6-l14", level:1, q:"What is the best way to judge small print text on a page you made?", options:[
     {t:"Look at it at 100% zoom, or print it", ok:true, why:"You can only judge small text at its real size."},
     {t:"Look at the whole page with Fit on a phone", why:"When the whole page fits on a phone, the small text is too small to judge."},
     {t:"Zoom in to 400% and check each letter", why:"At 400% you can check the letters, but not if the text is comfortable to read."},
     {t:"Ask the app for a readability score", why:"A score can’t replace reading the page yourself."}
   ]}
  ]
});
