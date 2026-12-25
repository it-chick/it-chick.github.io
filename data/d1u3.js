/* Visual Design · Unit 3 · Elements and principles */
ICA.addUnit({
  id:"d1u3", track:"d1", n:3, title:"Elements and principles", icon:"🔷",
  blurb:"The visual grammar that every later unit uses. You learn the elements a design is made of (point, line, shape, space, value and texture) and the principles that arrange them (balance, contrast and emphasis, hierarchy, alignment and proximity, repetition and rhythm, and scale). Then you meet the Gestalt principles: what the psychologists who named them found, and what they didn’t. You start and finish the unit with the same night market poster, so you can see what changed.",
  goals:[
    "Name the elements of design and use point, line and shape on purpose",
    "Use empty space and figure–ground so that the important shapes stand out",
    "Check value contrast with a grayscale test, and use texture without losing clarity",
    "Build symmetrical, asymmetrical and radial balance by judging visual weight",
    "Create one clear focal point with contrast, and a clear order of reading with hierarchy",
    "Group and line up content with proximity and alignment",
    "Use repetition, rhythm, unity and scale to make a design feel planned and lively",
    "Explain the Gestalt principles accurately, with their history and limits, and use them in your work"
  ],
  read:[
    {book:"gdppf", where:"Chapter 3 “Design Elements, Design Principles, and Compositional Organization”", note:"An open graphic design textbook. Sections 3.2 and 3.3 cover the elements and principles in this unit. Each lesson points to the matching part."}
  ],
  sources:[
    {t:"Graphic Design and Print Production Fundamentals, 3.3 Compositional Principles (BCcampus, CC BY 4.0)", url:"https://opentextbc.ca/graphicdesign/chapter/3-3-compositional-principles-strategies-for-arranging-things-better/"},
    {t:"Wagemans et al. (2012), A century of Gestalt psychology in visual perception I (Psychological Bulletin, open access)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC3482144"},
    {t:"Britannica: Gestalt psychology", url:"https://www.britannica.com/science/Gestalt-psychology"},
    {t:"W3C: Understanding WCAG 2.2, Success Criterion 1.4.3 Contrast (Minimum)", url:"https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum"}
  ],
  checkpoint:["d1u3-q02","d1u3-q08","d1u3-q14","d1u3-q20","d1u3-q26","d1u3-q32","d1u3-q38","d1u3-q44","d1u3-q50","d1u3-q56","d1u3-q59","d1u3-q62","d1u3-q74"],
  lessons:[
  /* ===================== LESSON 1 · Point, line and shape ===================== */
  {id:"d1u3-l1", title:"Point, line and shape", minutes:85,
   hook:{q:"Imagine two made-up shapes. One is spiky, like a broken star. The other is soft and round, like a cloud. One is called “kiki” and the other “bouba”. Which one is “kiki”?", options:["The spiky one","The round one","People pick each one about half the time"], answer:0,
     reveal:"**Most people say the spiky one.** The psychologist Wolfgang Köhler first tested this in 1929 with two other made-up words, and later researchers named it the bouba/kiki effect. In a 2022 study, speakers of 25 languages took the test, and most of them matched the spiky shape with “kiki”. The effect was clear in 17 of the 25 languages, but not in every group. So shapes carry feelings before anyone reads a word. This lesson starts with the simplest parts of any design: point, line and shape."},
   goals:[
     "Make a starting poster in the Design Lab, to compare with at the end of the unit",
     "Tell the elements of design apart from the principles",
     "Use a point to pull the eye, and lines to connect, separate, lead and express",
     "Build pictures and icons from simple geometric and organic shapes"
   ],
   learn:[
    {h:"Elements and principles", body:[
      {lead:"Every design, from a bus ticket to a film poster, is made of a few simple parts arranged in a few useful ways."},
      "Designers call the parts **[[design-element|elements]]**: the things you can see and put on a page. They call the ways of arranging them **[[design-principle|principles]]**. Elements are like words, and principles are like grammar. You need both to say something clearly.",
      {table:[["Elements: what you use","Principles: how you arrange it"],["Point, line, shape","Balance"],["Space","Contrast and emphasis"],["Value (light and dark)","Hierarchy"],["Texture","Alignment and proximity"],["Color (Unit 4) and type (Units 5 and 6)","Repetition, rhythm, unity and scale"]]},
      "This unit takes them one or two at a time. Near the end, you meet the **Gestalt principles**, ideas from psychology that explain why many of the design principles work. Every later unit uses the words you learn here.",
      {tip:"Different books list slightly different elements and principles. That’s normal. The lists are tools for seeing and talking about design, not laws."}
    ]},
    {h:"Your starting poster", body:[
      "Before you learn anything new, make one design. In lesson 13 you will do the same task again, and the Design Lab will put the two versions on top of each other with a handle you drag to wipe from one to the other. Don’t study first. Do what feels right to you today.",
      "**How to use the lab:** add things with the buttons under the page: **＋ Heading**, **＋ Text**, **＋ Shape** and **＋ Symbol** (simple pictures such as a moon or a music note). Tap a block to select it, and drag it to move it. If you get stuck, tap the **?** button for “How to use this studio”. When you finish, tap **☆ Save version**, then check only the rubric points that are really true.",
      {lab:"design", tool:"poster", task:"d1u3-l1-s0", start:"poster-blank", textLabel:"Your brief", t:"Starting task: a night market poster",
       prompt:"Make an A4 poster for a summer night market. Put every fact from the brief on it, and arrange them so people notice the poster and find the day, time and place quickly. Work quickly and don’t polish. Then save.",
       text:"**Starting task: a night market poster.**\n\nImagine a town that holds a night market by the harbor every Friday in August. Make an A4 poster for it, to put up in stores and cafés.\n\n**Title:** “Night Market”\n**Subtitle:** “Street food, live music and local crafts”\n**When:** “Every Friday in August, 6–11 p.m.”\n**Where:** “Harbor Square, by the old ferry pier”\n**Extra:** “Free entry · Bring your own cup”\n\n**Your task:** the lab opens a blank poster. Add the facts, and arrange them so people notice the poster and can find the day, time and place quickly. You may use any fonts, colors, shapes and symbols.\n\nThere is no wrong answer. In lesson 13 you will make the same poster again and compare the two.",
       rubric:["Every fact from the brief is on my poster","One thing clearly stands out first","The day, time and place are easy to find together","Related facts are grouped, and edges line up","I saved my poster in the lab"]},
      "Keep this poster as it is. Don’t fix it later: it’s your “before”."
    ]},
    {h:"Point", body:[
      "A **[[point-element|point]]** is the smallest element: a dot, a mark, or any small thing that the eye reads as one spot. A point has a position, and very little else.",
      "Small as it is, a point is powerful. On an empty page, the eye goes straight to it. Put several points in a row and the eye joins them into a line. Put many points together and they become a pattern or a texture.",
      {fig:'<svg viewBox="0 0 340 160"><rect class="d-panel" x="6" y="8" width="104" height="104" rx="4" stroke-width="2"/><circle class="d-inkf" cx="80" cy="38" r="6"/><rect class="d-panel" x="118" y="8" width="104" height="104" rx="4" stroke-width="2"/><circle class="d-inkf" cx="132" cy="94" r="4"/><circle class="d-inkf" cx="142" cy="80" r="4"/><circle class="d-inkf" cx="153" cy="68" r="4"/><circle class="d-inkf" cx="165" cy="58" r="4"/><circle class="d-inkf" cx="178" cy="51" r="4"/><circle class="d-inkf" cx="192" cy="47" r="4"/><circle class="d-inkf" cx="207" cy="46" r="4"/><rect class="d-panel" x="230" y="8" width="104" height="104" rx="4" stroke-width="2"/><path class="d-lup" d="M248 60 C248 26 274 26 274 46 C274 26 290 26 290 46 C290 26 316 26 316 60 C316 94 290 94 290 74 C290 94 274 94 274 74 C274 94 248 94 248 60 Z" stroke-width="2.5"/><circle class="d-inkf" cx="262" cy="46" r="3"/><circle class="d-inkf" cx="282" cy="46" r="3"/><circle class="d-inkf" cx="302" cy="46" r="3"/><circle class="d-inkf" cx="262" cy="74" r="3"/><circle class="d-inkf" cx="282" cy="74" r="3"/><circle class="d-inkf" cx="302" cy="74" r="3"/><text x="58" y="132" text-anchor="middle" font-weight="bold">One point</text><text class="s" x="58" y="150" text-anchor="middle">pulls the eye</text><text x="170" y="132" text-anchor="middle" font-weight="bold">Points in a row</text><text class="s" x="170" y="150" text-anchor="middle">read as a line</text><text x="282" y="132" text-anchor="middle" font-weight="bold">Dots and a line</text><text class="s" x="282" y="150" text-anchor="middle">as in a kolam</text></svg>', alt:"Three square panels. Left: one small dark dot near the top right of an empty panel. Middle: seven dots in a rising curve, which the eye reads as a curved line. Right: six dots in two rows with one continuous looping line drawn around them.", cap:"What a point can do. The right panel is a simple drawing in the spirit of a kolam, made for this lesson."},
      "In South India, many families draw a **kolam** at the front door in the morning, often with rice flour. The maker first sets out a grid of dots, then draws lines that loop around them. Points become a framework for line and pattern.",
      "In design work, points appear as bullets in a list, a dot on a map, a small logo in a corner, or a single star in a night sky. Use one point when you want one place to look. Use many when you want rhythm or texture."
    ]},
    {h:"Line", body:[
      "A **[[line-element|line]]** is a point that moves. It has length and direction, and it can be thick or thin, straight or curved, smooth or rough. The painter Paul Klee, who taught at the [[bauhaus|Bauhaus]], wrote about “an active line on a walk” in his *Pedagogical Sketchbook* (1925). His colleague Wassily Kandinsky wrote a whole book, *Point and Line to Plane* (1926).",
      {fig:'<svg viewBox="0 0 340 300"><path class="d-ink" d="M14 24 H150" stroke-width="2"/><text x="164" y="22" font-weight="bold">Thin and straight</text><text class="s" x="164" y="38">calm, exact</text><path class="d-ink" d="M14 74 L31 56 L48 74 L65 56 L82 74 L99 56 L116 74 L133 56 L150 74" stroke-width="4" stroke-linejoin="miter"/><text x="164" y="62" font-weight="bold">Zigzag</text><text class="s" x="164" y="78">energy, alarm</text><path class="d-ink" d="M14 110 Q30 94 46 110 T78 110 T110 110 T142 110" stroke-width="3"/><text x="164" y="104" font-weight="bold">Wave</text><text class="s" x="164" y="120">gentle movement</text><path class="d-ink" d="M14 150 H150" stroke-width="2" stroke-dasharray="8 6"/><text x="164" y="146" font-weight="bold">Dashed</text><text class="s" x="164" y="162">a path, or “cut here”</text><path class="d-ink" d="M14 192 H150" stroke-width="9"/><text x="164" y="188" font-weight="bold">Thick rule</text><text class="s" x="164" y="204">separates, frames</text><circle class="d-lup" cx="24" cy="282" r="8" stroke-width="2"/><circle class="d-lup" cx="64" cy="264" r="8" stroke-width="2"/><circle class="d-lup" cx="104" cy="246" r="8" stroke-width="2"/><circle class="d-lup" cx="144" cy="228" r="8" stroke-width="2"/><text x="164" y="252" font-weight="bold">Implied line</text><text class="s" x="164" y="268">no line is drawn, but</text><text class="s" x="164" y="283">the eye joins the dots</text></svg>', alt:"Five drawn lines, each with a label. A thin straight line: calm and exact. A thick zigzag: energy or alarm. A wave: gentle movement. A dashed line: a path, or cut here. A very thick rule: separates and frames. At the bottom, four circles in a rising diagonal with no line between them, labeled implied line: the eye joins them.", cap:"Lines have character, and some lines are not drawn at all."},
      "Lines do five main jobs in a design:",
      {list:[
        "**Separate:** a thin rule between two parts of a menu.",
        "**Connect:** a line from a label to the thing it names, as in the diagrams in these lessons.",
        "**Lead the eye:** an arrow, a road in a photo, or a row of dots on a menu from a dish to its price.",
        "**Outline:** the edge of a shape, a box around a notice.",
        "**Express a feeling:** calm, nervous, fast, soft."
      ]},
      "Some lines are never drawn. A row of things that line up, the edge of a text block, or the direction a person in a photo is looking can all make an **[[implied-line|implied line]]**. The eye follows it anyway. You will use implied lines a lot when you learn alignment in lesson 7."
    ]},
    {h:"Lines with feelings", body:[
      {h:"Your turn 1"},
      "Find out how much a single line can say. You need paper and a pen or pencil. A phone drawing app such as ibisPaint X works too.",
      {ol:[
        "Draw six boxes, each about the size of a playing card.",
        "Under the boxes, write these words: **calm, angry, fast, tired, happy, lost**.",
        "In each box, draw **one line** that shows the word. No pictures, faces or letters. Just one line, of any shape and thickness.",
        "Show the boxes to someone without the words. Can they match three or more? **Alone?** Cover the words, put the page away for an hour or more, then try to match the boxes yourself. Lines you can’t match after a break are the weak ones.",
        "Photograph the page for your design notebook."
      ]},
      "What you might draw is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**What you might draw in Your turn 1.** Your lines will be your own. Here are some possible choices:",
      {table:[["Word","A common line"],["Calm","Long, thin, straight and level, or a slow, low wave"],["Angry","Thick, sharp zigzags with jagged points"],["Fast","Long diagonal strokes, sometimes with speed lines"],["Tired","A line that starts level and droops down"],["Happy","A rising curve or bouncy loops"],["Lost","A wandering line that loops back and stops"]]},
      "If your tester (or you, after the break) matched three or more, your lines carry feeling. If they matched fewer, compare your strongest and weakest boxes. Usually the strong ones use **direction** (rising, falling, level) and **edge** (smooth or sharp) on purpose."
    ]},
    {h:"Shape", body:[
      "A **[[shape-element|shape]]** is an area with an edge. A line that closes makes a shape, and so does a patch of color or texture. Kandinsky called the flat surface a “plane”, and many textbooks still use that word.",
      {fig:'<svg viewBox="0 0 340 160"><rect class="d-panel" x="6" y="8" width="104" height="104" rx="4" stroke-width="2"/><rect class="d-lup" x="18" y="58" width="36" height="36" stroke-width="2"/><circle class="d-rose" cx="78" cy="40" r="20" stroke-width="2"/><path class="d-gold" d="M62 96 L80 62 L98 96 Z" stroke-width="2"/><rect class="d-panel" x="118" y="8" width="104" height="104" rx="4" stroke-width="2"/><path class="d-sage" d="M134 60 C130 30 170 22 180 40 C192 22 214 40 204 62 C216 84 188 104 170 92 C150 104 126 88 134 60 Z" stroke-width="2"/><path class="d-rose" d="M150 70 C160 54 180 54 190 70 C180 86 160 86 150 70 Z" stroke-width="2"/><rect class="d-panel" x="230" y="8" width="104" height="104" rx="4" stroke-width="2"/><path class="d-gold" d="M250 60 L282 30 L314 60 Z" stroke-width="2"/><rect class="d-gold" x="258" y="60" width="48" height="40" stroke-width="2"/><rect class="d-inkf" x="276" y="76" width="12" height="24"/><text x="58" y="132" text-anchor="middle" font-weight="bold">Geometric</text><text class="s" x="58" y="150" text-anchor="middle">exact, built, ordered</text><text x="170" y="132" text-anchor="middle" font-weight="bold">Organic</text><text class="s" x="170" y="150" text-anchor="middle">natural, soft, free</text><text x="282" y="132" text-anchor="middle" font-weight="bold">Combined</text><text class="s" x="282" y="150" text-anchor="middle">a house from two</text></svg>', alt:"Three panels. Left: a square, a circle and a triangle with exact edges. Middle: a soft blob like a cloud, with a leaf-like shape inside it. Right: a triangle placed on a square, with a small dark rectangle for a door, which together read as a house.", cap:"Geometric and organic shapes, and a simple symbol built from two geometric shapes."},
      "Designers sort shapes in two broad groups:",
      {list:[
        "**[[geometric-shape|Geometric shapes]]:** circles, squares, triangles and other shapes with exact, regular edges. They feel built, ordered and precise. Most icons, buttons and signs use them.",
        "**[[organic-shape|Organic shapes]]:** free, irregular shapes like leaves, stones, puddles and clouds. They feel natural, soft or hand-made."
      ]},
      "When you put simple shapes together, they can stand for real things: a triangle on a square becomes a house, two circles and three lines become a bicycle. This is how icons and pictograms are made. Unit 9 goes further, and the Design Lab’s **＋ Symbol** button gives you a set of ready-made ones."
    ]},
    {h:"Shapes carry feeling", body:[
      "Go back to the question at the start of this lesson. Shapes, like lines, carry feelings before anyone reads a word.",
      {fig:'<svg viewBox="0 0 340 170"><path class="d-rose" d="M80 14 L92 52 L132 40 L104 72 L136 100 L96 98 L86 138 L70 104 L32 122 L54 86 L20 60 L60 56 Z" stroke-width="2.5" stroke-linejoin="miter"/><path class="d-lup" d="M222 40 C236 10 284 14 292 40 C326 42 330 92 302 104 C304 136 252 144 240 120 C208 136 180 110 194 86 C172 70 190 34 222 40 Z" stroke-width="2.5"/><text x="78" y="160" text-anchor="middle" font-weight="bold">Sharp: “kiki”</text><text x="258" y="160" text-anchor="middle" font-weight="bold">Round: “bouba”</text></svg>', alt:"Two made-up shapes. On the left, a spiky star-like shape with sharp points. On the right, a soft cloud-like shape with round bumps. Most people call the spiky one kiki and the round one bouba.", cap:"The two kinds of shape from the bouba/kiki test, drawn for this lesson."},
      "The bouba/kiki effect is a real, well-tested finding, but be careful how far you take it. It tells you that sharp and round shapes **feel different** to most people. It doesn’t give every shape a fixed meaning. A circle is not “always friendly”, and a triangle is not “always dangerous”. Context decides: a red triangle on a road sign says “warning”, while a triangle on a music player’s button says “play”.",
      {key:"Choose sharp or round, geometric or organic, for the feeling the job needs. Then check the result with real people."}
    ]},
    {h:"Build with shapes", body:[
      {h:"Your turn 2"},
      "Build a picture from simple shapes. Use paper, or **ibisPaint X**, the free drawing app this track uses. In ibisPaint X, look for the shape or ruler tools to draw clean circles, rectangles and straight lines. If your version looks different, draw by hand on a new layer.",
      {ol:[
        "Choose one thing: **a cup of tea, a bicycle, a tree or a bus**.",
        "Draw it with **only** circles, rectangles, triangles and straight lines. Use at most 8 shapes.",
        "Now draw it again with **at most 4** shapes. What can you leave out and still recognize the thing?",
        "Write one sentence: which shapes did you keep in the second version, and why?"
      ]},
      "Two models are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {fig:'<svg viewBox="0 0 340 190"><rect class="d-panel" x="6" y="8" width="160" height="140" rx="4" stroke-width="2"/><path class="d-lup" d="M40 70 H104 V112 A12 12 0 0 1 92 124 H52 A12 12 0 0 1 40 112 Z" stroke-width="2.5"/><path class="d-ink" d="M104 80 C124 80 124 108 104 108" stroke-width="5"/><path class="d-ink" d="M56 58 C50 48 62 42 56 32 M72 58 C66 48 78 42 72 32 M88 58 C82 48 94 42 88 32" stroke-width="3"/><path class="d-ink" d="M28 132 H120" stroke-width="3"/><rect class="d-gold" x="58" y="84" width="28" height="14" stroke-width="1.5"/><rect class="d-panel" x="174" y="8" width="160" height="140" rx="4" stroke-width="2"/><path class="d-inkf" d="M216 70 H280 V112 A12 12 0 0 1 268 124 H228 A12 12 0 0 1 216 112 Z"/><path class="d-ink" d="M280 80 C300 80 300 108 280 108" stroke-width="7"/><path class="d-ink" d="M248 58 C242 48 254 42 248 32" stroke-width="4"/><text x="86" y="170" text-anchor="middle" font-weight="bold">7 shapes</text><text x="254" y="170" text-anchor="middle" font-weight="bold">3 shapes</text></svg>', alt:"Two drawings of a cup of tea. Left: a light cup with a handle, three wavy lines of steam, a label on the cup and a line for the table, seven shapes in all. Right: a solid dark cup, a thick handle and one wavy line of steam, three shapes in all, still clearly a hot drink.", cap:"Model for Your turn 2: a cup of tea in seven shapes and in three."},
      "**What to notice in Your turn 2.** The second version keeps the shapes that make the thing **recognizable**: for the cup, the body, the handle and one line of steam. The label and the table line were extras. In a bicycle, the two circles matter most. In a tree, a circle or a triangle on a thin rectangle is enough.",
      "This is the start of good icon design: say the most with the fewest shapes. If your 4-shape version was hard to recognize, you probably removed the shape with the strongest outline, such as a handle or a wheel. Put it back and remove a detail instead."
    ]},
    {h:"A night sky poster", body:[
      "Now use all three elements on purpose in the Design Lab. You can make dots and planets with **＋ Shape** (choose the ellipse), and lines with **Line** (↔ Across or ↕ Up and down, then set Length and Thickness). Change the page background in **Page and grid**.",
      {tip:"**To join stars on a slant,** select the line and use the **Rotate** slider (it moves in 15° steps), or type any angle in the **Angle °** box. Then drag the line so its ends touch the two stars. Dragging a corner only makes a line longer; it doesn’t tilt it. **⧉ Duplicate** makes many stars quickly."},
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u3-l1-s1", start:"poster-blank", textLabel:"Your brief", t:"Your turn 3: a night sky poster",
       prompt:"Make a poster for a free stargazing evening using only points, lines and shapes, with no photos. Small dots can be stars, a line can join some of them into a star pattern, and a large circle can be a planet. Keep the facts easy to read.",
       text:"**A night sky poster.**\n\nImagine that the Hilltop Astronomy Club invites everyone to look at Saturn through its telescopes.\n\n**Must include:** Stargazing Night · Look at Saturn through a telescope · Saturday, October 10 · 8 p.m. · Hilltop Park, upper field · Free · Telescopes provided\n\n**Element rules:** use only points (small circles), lines and shapes. No photos or ready-made symbols this time. Give each line a job: connect stars, separate the facts, or lead the eye to the title. Choose geometric or organic shapes on purpose.\n\n**Tip:** a dark blue page with light text and light dots looks like a night sky. Check that the facts are still easy to read.",
       rubric:["Small dots (points) are used on purpose, for example as stars","At least one line has a clear job: it connects, separates or leads the eye","Every shape is clearly geometric or clearly organic, by choice","The title is easy to notice","The day, time and place are grouped and easy to read"]},
      "When you finish, zoom out with **Fit** and look at the whole page. A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Background: dark navy.\nTop right: a large pale-gold circle (Saturn), with a thin ellipse across it as the ring.\nAcross the top half: about 25 small white dots of two sizes (stars). Five larger dots are joined by thin straight lines into a simple star pattern that points down toward the title.\nMiddle left: “Stargazing Night”, large and bold, in white.\nBelow: “Look at Saturn through a telescope”, smaller.\nA thin white rule separates the title from the facts.\nBottom left: “Saturday, October 10 · 8 p.m.” in bold, then “Hilltop Park, upper field” and “Free · Telescopes provided”.", label:"Model answer to Your turn 3"},
      "Each element has a job. The many small points make texture (a starry sky). The joined points make a line that leads the eye to the title. The big circle is the one shape that stands out. The rule separates the mood above from the facts below."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Adding lines and boxes around everything","Give each line one job; remove lines that do nothing"],["Using many shapes of every kind","Choose geometric or organic for the feeling you need, and repeat it"],["Drawing icons with too much detail","Keep the few shapes that make the thing recognizable"],["Believing each shape has one fixed meaning","Shapes carry feelings, but context decides the meaning"],["Ignoring implied lines","Notice where edges and rows lead the eye, and use them"]]}
    ]},
    {h:"Key words", body:[
      {terms:["design-element","design-principle","point-element","line-element"]}
    ]},
    {h:"More key words", body:[
      {terms:["implied-line","shape-element","geometric-shape","organic-shape"]},
      "Read more: [section 3.2 of the BCcampus textbook](https://opentextbc.ca/graphicdesign/chapter/3-2-visual-elements-basic-things-that-can-be-seen/), on point, line and plane."
    ]}
   ],
   try:[
    {id:"d1u3-l1-x1", after:0, type:"mcq", q:"Which of these is a **principle** (a way of arranging), not an element?", options:[
      {t:"Line", why:"A line is something you can see and place on the page, so it is an element."},
      {t:"Value (light and dark)", why:"Value means how light or dark something is. You can see it on the page, so it’s an element."},
      {t:"Balance", ok:true, why:"Balance describes how elements are arranged, so it is a principle."},
      {t:"Shape", why:"A shape is an area with an edge. It’s one of the basic elements."}
    ]},
    {id:"d1u3-l1-x2", after:2, type:"mcq", q:"A white poster is completely empty except for one small red dot near the top right corner. What will most people do first?", options:[
      {t:"Look at the dot, because one point on an empty page pulls the eye", ok:true, why:"There’s nothing else to look at, so the single dot becomes the focus."},
      {t:"Miss the dot completely, because something that small can’t be seen on a large sheet", why:"Even a small thing stands out strongly when the space around it is empty."},
      {t:"See the dot as a line", why:"One dot alone looks like a point. You’d need several in a row to see a line."},
      {t:"See the dot as a texture", why:"You only see a texture when many small marks repeat over an area."}
    ]},
    {id:"d1u3-l1-x3", after:3, type:"match", q:"Match each line to the job it does.", pairs:[
      ["A thin rule between the starters and the main dishes on a menu","Separates","The thin rule divides the starters from the main dishes, so you see two groups."],
      ["A line from a label to part of a diagram","Connects","The line joins the label to the part of the diagram that it names."],
      ["A row of dots from a dish name to its price","Leads the eye","Your eye follows the dots across the menu to the price."],
      ["A thick, sharp zigzag behind the word SALE","Expresses a feeling","The sharp angles of the zigzag add energy and urgency."]
    ]},
    {id:"d1u3-l1-x4", after:3, type:"mcq", q:"In a photo on a poster, a girl is looking toward the right edge, where the event name is. No line is drawn. Why might people’s eyes move toward the name?", options:[
      {t:"Her gaze makes an implied line that the eye follows", ok:true, why:"When a person in a picture looks somewhere, our eyes tend to go there too. It’s a classic implied line."},
      {t:"Because people always read from right to left on a poster, whatever language it is in", why:"Reading direction depends on the language, and it isn’t the reason here."},
      {t:"The photo contains a hidden drawn line", why:"No line is drawn in the photo. People’s eyes make the connection themselves."},
      {t:"The name must be the biggest thing on the poster", why:"The question doesn’t say how big the name is. The girl’s gaze can lead the eye without any help from size."}
    ]},
    {id:"d1u3-l1-x5", after:6, type:"sort", q:"Is each shape geometric or organic?", buckets:["Geometric","Organic"], items:[
      {t:"A perfectly round badge", b:0, why:"A circle has an exact, regular edge."},
      {t:"A leaf outline", b:1, why:"Leaves grow in nature, and their shapes are irregular."},
      {t:"An ink splash", b:1, why:"A splash of ink spreads freely, so its shape is irregular."},
      {t:"A square app icon", b:0, why:"A square is regular, with exact sides and corners."},
      {t:"A triangle on a warning sign", b:0, why:"A triangle with straight, equal sides is geometric."},
      {t:"A puddle-shaped speech bubble", b:1, why:"The speech bubble has a soft, uneven edge like a puddle, so it’s organic."}
    ]},
    {id:"d1u3-l1-x6", after:6, type:"order", q:"Put these in order, from the simplest element to what is built from it.", items:[
      {t:"A single point", why:"A point is the simplest element because it only marks a position."},
      {t:"A point that moves, making a line", why:"When a point moves, it leaves a line behind it."},
      {t:"A line that closes, making a shape", why:"When a line closes, it encloses an area, and that area is a shape."},
      {t:"Several shapes arranged on a page", why:"When you arrange several shapes using the principles, you get a composition."}
    ]},
    {id:"d1u3-l1-x7", after:7, type:"mcq", q:"What did the 2022 bouba/kiki study with speakers of 25 languages find?", options:[
      {t:"Every person in every language matched the shapes in exactly the same way, with no exceptions", why:"The effect was strong but not universal. Some groups didn’t show it clearly."},
      {t:"Most matched the spiky shape with “kiki”, but the effect was not clear in every language", ok:true, why:"The effect was clear in 17 of the 25 languages."},
      {t:"Only English speakers showed the effect", why:"The study tested many languages and writing systems, and it found the effect in most of them."},
      {t:"The effect disappeared when people were tested carefully", why:"The effect didn’t disappear. The study found that it held up across cultures."}
    ]},
    {id:"d1u3-l1-x8", after:9, type:"mcq", q:"You need an icon for “bicycle parking” that must work at a small size on a sign. Which drawing is best?", options:[
      {t:"A detailed bicycle with spokes, a chain, pedals and a bell", why:"The spokes and the chain disappear at a small size, and they make the icon harder to read."},
      {t:"A photo of a real bicycle against a busy street", why:"With a busy street behind it, the bicycle is hard to make out at a small size."},
      {t:"Two circles and a few thick straight lines", ok:true, why:"A small icon is easiest to read when it has only the few shapes you need to recognize the thing."},
      {t:"The word “Bicycle” in a curly script", why:"Curly script takes longer to read, and a word isn’t an icon."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Element hunt", how:["On a walk or at home, photograph three examples each of point, line and shape doing a job. For example: a dot on a map, a rule on a receipt, a round button.","For each photo, write the job in two or three words: “leads the eye”, “separates”, “stands out”."]},
     {t:"Redraw a sign", how:["Choose a sign or icon you see often.","Redraw it on paper with at most five geometric shapes. Is it still recognizable?"]},
     {t:"Reflect", how:["Which line from Your turn 1 surprised you most?","Where could one point or one line improve something you make, such as a list, a note or a slide?"]}
   ], proof:"A page of six feeling lines, two shape drawings of the same thing, a saved starting poster and a night sky poster in the Design Lab."},
   read:[{book:"gdppf", where:"Chapter 3, Section 3.2 “Visual Elements — Basic Things That Can be Seen”", note:"Optional. Read the first part, on point, line and plane."}],
   sources:[
     {t:"Ćwiek et al. (2022), The bouba/kiki effect is robust across cultures and writing systems (Phil. Trans. R. Soc. B, open access)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC8591387"},
     {t:"Graphic Design and Print Production Fundamentals, 3.2 Visual Elements (BCcampus, CC BY 4.0)", url:"https://opentextbc.ca/graphicdesign/chapter/3-2-visual-elements-basic-things-that-can-be-seen/"}
   ]
  },
  /* ===================== LESSON 2 · Space and figure–ground ===================== */
  {id:"d1u3-l2", title:"Space and figure–ground", minutes:75,
   hook:{q:"A designer makes a crowded flyer calmer and easier to read without removing a single word. What did she most likely add?", options:["More empty space","More decoration","A thicker border","A second typeface"], answer:0,
     reveal:"**More empty space.** Wider margins and bigger gaps between groups let each part breathe, so the eye can find its way. Empty space is not wasted space. It is an element you design, just like a line or a shape. This lesson shows how to use it, and how the eye decides what is a shape and what is the background."},
   goals:[
     "Explain positive and negative space, and why empty space is part of a design",
     "Find and fix crowded areas in a real layout",
     "Describe figure–ground and its three kinds: stable, reversible and ambiguous",
     "Give a crowded flyer room to breathe in the Design Lab"
   ],
   learn:[
    {h:"Space is an element too", body:[
      {lead:"Beginners often fill every corner of a page. Experienced designers leave parts of it empty on purpose."},
      "**Space** is the area around and between the things on a page. It is easy to ignore because it looks like “nothing”. But the eye reads space as strongly as ink. Space tells the reader where one group ends and the next begins, and it makes important things stand out.",
      {fig:'<svg viewBox="0 0 340 236"><rect class="d-panel" x="6" y="8" width="156" height="196" stroke-width="2"/><rect class="d-inkf" x="8" y="10" width="152" height="18"/><path class="d-softf" d="M8 32 H160 V36 H8 Z M8 40 H160 V44 H8 Z M8 48 H160 V52 H8 Z M8 56 H160 V60 H8 Z"/><rect class="d-lup" x="8" y="64" width="152" height="60" stroke-width="0"/><path class="d-softf" d="M8 128 H160 V132 H8 Z M8 136 H160 V140 H8 Z M8 144 H160 V148 H8 Z M8 152 H160 V156 H8 Z M8 160 H160 V164 H8 Z M8 168 H160 V172 H8 Z M8 176 H160 V180 H8 Z M8 184 H160 V188 H8 Z M8 192 H160 V196 H8 Z"/><rect class="d-panel" x="178" y="8" width="156" height="196" stroke-width="2"/><rect class="d-inkf" x="194" y="24" width="96" height="16"/><path class="d-softf" d="M194 48 H300 V52 H194 Z M194 56 H286 V60 H194 Z"/><rect class="d-lup" x="194" y="76" width="124" height="56" stroke-width="0"/><path class="d-softf" d="M194 148 H318 V152 H194 Z M194 156 H312 V160 H194 Z M194 164 H306 V168 H194 Z M194 180 H260 V184 H194 Z M194 188 H250 V192 H194 Z"/><text x="84" y="224" text-anchor="middle" font-weight="bold">A: crowded</text><text x="256" y="224" text-anchor="middle" font-weight="bold">B: room to breathe</text></svg>', alt:"Two page sketches with the same parts: a dark title bar, a few lines of text, a picture and more text. In A, everything touches the edges and the gaps are tiny, so it reads as one gray mass. In B, there are wide margins, a smaller title, a gap before and after the picture, and the text is split into two groups with space between them.", cap:"The same content twice. B removes nothing; it adds space."},
      "Page B is not emptier because it says less. It says the same things, but the space shows how they are organized: title, picture, main text, extra details.",
      {tip:"Designers often call empty space **[[white-space|white space]]**, even when the background is blue or black. The name comes from white paper."}
    ]},
    {h:"Positive and negative space", body:[
      "The shapes you place are the **[[positive-space|positive space]]**. The area around and between them is the **[[negative-space|negative space]]**. Negative space has a shape too, and good designers look at both.",
      {fig:'<svg viewBox="0 0 340 170"><rect class="d-panel" x="20" y="8" width="130" height="130" stroke-width="2"/><path class="d-inkf" d="M85 24 C118 40 124 92 85 126 C46 92 52 40 85 24 Z"/><path class="d-panel" d="M85 36 V118" stroke-width="3"/><rect class="d-lup" x="190" y="8" width="130" height="130" stroke-width="2"/><path class="d-panel" d="M255 24 C288 40 294 92 255 126 C216 92 222 40 255 24 Z" stroke-width="2"/><text x="85" y="158" text-anchor="middle" font-weight="bold">Positive: the leaf</text><text x="255" y="158" text-anchor="middle" font-weight="bold">Negative: the rest</text></svg>', alt:"Two squares. In the first, a dark leaf shape is the positive space. In the second, the same leaf is left plain and the space around it is tinted, showing that the leftover area also has a shape.", cap:"The same picture seen two ways. The tinted area on the right is the negative space."},
      "You meet negative space in small places too. The hole inside an **o** or an **e** is negative space, and so are the gaps between letters and lines of text. When they are too small, words become hard to read.",
      "Some famous logos hide a second picture in the negative space. The FedEx logo, designed by Lindon Leader in 1994, is a well-known example: there is a white arrow between the **E** and the **x**. Many people see it only after someone points it out, which shows how easily the eye ignores the background."
    ]},
    {h:"Crowded or calm?", body:[
      {h:"Your turn 1"},
      "Do a space check on something real. Find a crowded printed thing at home or work: a notice, a receipt, a menu, a form or a product label.",
      {ol:[
        "Take a photo of it.",
        "In ibisPaint X, open the photo and add a new layer. Or print it, or draw a quick copy on paper.",
        "With a red pen or brush, circle every place where things **touch** or nearly touch. Look for text against an edge, a picture against text, or two groups with no gap.",
        "With a green pen, shade one place where there is **useful** empty space, if there is one.",
        "In your notes, write three changes that would give it more room, without removing any information."
      ]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Thing: a gym’s class schedule taped to a door.\nRed circles: the title touches the top edge. The class names run into the times. The phone number is squeezed under the last row. The logo touches the table.\nGreen: none. Every gap is about the same tiny size.\nThree changes: 1) a margin on all four sides, the same width as the logo; 2) a bigger gap between days than between classes in one day; 3) move the phone number to the bottom, with space above it.", label:"Model answer to Your turn 1"},
      "Your thing will be different. The pattern is usually the same: crowded designs have **no margins** and **equal small gaps everywhere**. Space works best when it is unequal: small inside a group, larger between groups, and largest around the edges. Lesson 7 looks closely at this idea, called proximity."
    ]},
    {h:"Figure and ground", body:[
      "When you look at a scene, your eye splits it into **figure** (the thing you look at) and **ground** (what is behind it). This split is called **[[figure-ground|figure–ground]]**. Text on a page is figure; the paper is ground. A person in a photo is figure; the wall behind them is ground.",
      "The Danish psychologist **Edgar Rubin** studied figure–ground in 1915. His best-known example is a picture that can be seen as a vase or as two faces looking at each other. You can’t see both at once: when the vase is the figure, the faces become ground, and the other way around.",
      "Figures usually look **closer**, **more solid** and **more important** than the ground. The ground seems to continue behind them. Several things help a shape become the figure: it is smaller, it is enclosed, it has a strong contrast with its background, or it is in the lower part of the picture."
    ]},
    {h:"Three kinds of figure–ground", body:[
      {fig:'<svg viewBox="0 0 340 160"><rect class="d-panel" x="6" y="8" width="104" height="104" stroke-width="2"/><circle class="d-inkf" cx="58" cy="60" r="28"/><rect class="d-inkf" x="118" y="8" width="104" height="104"/><path class="d-panel" d="M140 8 L140 14 C143 26 146 36 146 40 L156 54 L148 62 L152 68 L149 72 L152 77 L153 86 C150 92 144 96 140 106 L140 112 L200 112 L200 106 C196 96 190 92 187 86 L188 77 L191 72 L188 68 L192 62 L184 54 L194 40 C194 36 197 26 200 14 L200 8 Z" stroke-width="0"/><rect class="d-panel" x="230" y="8" width="104" height="104" stroke-width="2"/><path class="d-inkf" d="M230 8 H256 V34 H230 Z M282 8 H308 V34 H282 Z M256 34 H282 V60 H256 Z M308 34 H334 V60 H308 Z M230 60 H256 V86 H230 Z M282 60 H308 V86 H282 Z M256 86 H282 V112 H256 Z M308 86 H334 V112 H308 Z"/><text x="58" y="132" text-anchor="middle" font-weight="bold">Stable</text><text class="s" x="58" y="150" text-anchor="middle">a clear figure</text><text x="170" y="132" text-anchor="middle" font-weight="bold">Reversible</text><text class="s" x="170" y="150" text-anchor="middle">vase, or two faces?</text><text x="282" y="132" text-anchor="middle" font-weight="bold">Ambiguous</text><text class="s" x="282" y="150" text-anchor="middle">no clear figure</text></svg>', alt:"Three panels. Stable: a dark circle on a plain background; the circle is clearly the figure. Reversible: a light vase shape in the middle of a dark square; the dark sides can also be seen as two face profiles looking at each other. Ambiguous: a checkerboard of equal dark and light squares, where neither color is clearly the figure.", cap:"Three kinds of figure–ground. The middle panel is an original drawing in the manner of Rubin’s vase."},
      {list:[
        "**Stable:** one shape is clearly the figure. Most text, signs and forms should be stable, so nothing distracts from reading.",
        "**Reversible:** figure and ground can swap, as in the vase and faces. This makes clever logos and posters, because the viewer discovers two images.",
        "**Ambiguous:** neither is clearly the figure, as in a checkerboard. This suits patterns and backgrounds, but not information."
      ]},
      {warn:"Figure–ground fails when text is placed on a busy photo or pattern. The letters and the background fight to be the figure. Put text on a calm area, add a plain panel behind it, or darken the photo."}
    ]},
    {h:"A vase and two faces", body:[
      {h:"Your turn 2"},
      "Make your own reversible figure. You need paper, scissors, and a piece of dark paper or a dark surface. In ibisPaint X, you can draw half and use the symmetry ruler, if your version has one.",
      {ol:[
        "Fold a sheet of light paper in half.",
        "Along the fold, draw **half a face in profile**: forehead, nose, lips and chin, with the fold as the back of the head.",
        "Cut along your line, through both layers, and unfold. You now have a symmetrical vase shape.",
        "Put it on the dark paper. Look at the vase, then at the dark shapes on each side. Can you see two faces?",
        "Photograph it. Then make the nose and chin bigger or smaller, and test again. In which version is it easiest to switch between the vase and the faces?"
      ]},
      "What to notice is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**What to notice in Your turn 2.**",
      {list:[
        "The faces appear in the **dark** paper beside the vase, not in the vase itself. You designed one shape and got two.",
        "With clear features, it’s easier to switch between the two pictures. A strong nose and chin make the faces obvious. A gentle, wavy edge looks only like a vase.",
        "If the vase is much narrower than the dark sides, the vase becomes the stable figure. When the two areas are similar in size, it’s easier to switch between the two pictures."
      ]},
      "Designers use this in logos and posters to make people look twice. Use it carefully: a reversible figure is a puzzle, and a puzzle is wrong for a fire exit sign."
    ]},
    {h:"How much space?", body:[
      "There is no fixed amount of empty space that is “right”. It depends on the job and the audience:",
      {list:[
        "A perfume advertisement may show one bottle in a large empty page, because calm and luxury are the message.",
        "A train schedule or a market price list holds a lot of information. It needs space mainly **between groups**, so people can find their line or their item.",
        "A newspaper front page is busy on purpose, because readers expect many stories at once."
      ]},
      "Different traditions value empty space in different ways. Chinese ink painting often leaves large areas of paper blank; painters call this “leaving white” (*liúbái*). Japanese has the word *ma*, often translated as “gap” or “interval”, and design writers often connect it with empty space. Be careful with such words, though. They describe ideas inside a rich tradition, and that tradition also has busy, crowded and colorful work. No culture is “minimal” by nature.",
      {key:"Use space to show structure: small gaps inside groups, larger gaps between groups, the largest around the edges."}
    ]},
    {h:"Give the flyer room", body:[
      "Now fix a crowded design in the Design Lab. The plain flyer from Unit 1 opens. If blocks overlap, they get a **red dashed outline**; select the upper one and tap **↧ Make room below**, or drag it away. **↧ Make room below** pushes down everything under the block, the picture too, so check the bottom of the page afterward and move anything that went past the edge back up.",
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u3-l2-s1", start:"flyer-plain", textLabel:"Your brief", t:"Your turn 3: give the flyer room",
       prompt:"Use space to make the plain garden flyer calmer and easier to read. Keep every word. Add margins, group the facts, and leave at least one calm empty area. Check with the Squint test.",
       text:"**Give the flyer room.**\n\nThe Community Garden Open Day flyer is crowded: everything is the same size, centered, and close together.\n\n**Your job:** use space only. You may move, resize and regroup the blocks, and change text sizes and line breaks. Don’t delete any words.\n\n**Do this:**\n1. Give the page clear margins on all four sides.\n2. Make three groups: the title, the facts (day, time and place), and the details.\n3. Put more space between the groups than inside them.\n4. Use the whole page. The flyer starts with everything squeezed into the top part and a big empty area left over at the bottom. Spread the groups down the page, and choose where one calm empty area goes.\n5. Turn on **Squint test** above the page. Do you see three clear groups?",
       rubric:["Nothing touches the page edges; the margins are clear on all four sides","The words are in three clear groups","The gaps between groups are larger than the gaps inside them","The groups use the whole page; the calm empty area is one I chose, not the leftover space at the bottom","With the Squint test on, the groups are easy to see"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Margins: about the width of a thumb on the printed page, on all four sides.\nTop third: “Community Garden Open Day” on two lines, larger, flush left.\nA clear gap, then the facts group: “Saturday, May 16, 10 a.m. to 3 p.m.” and “Riverside Community Garden, 42 Mill Lane”, close together.\nAnother clear gap, then the details paragraph, and below it the plot sign-up line.\nThe leaf picture is larger, at the bottom right, with empty space around it.\nThe right side of the top third is left empty.", label:"Model answer to Your turn 3"},
      "With the Squint test on, this version shows three gray groups and a picture, separated by clear gaps. The original showed one long gray column. Nothing was removed, and only the space changed."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Filling every empty area with clip art or text","Leave some space empty; it helps the important parts stand out"],["Putting text right against the page edge","Keep clear margins on all sides"],["Using the same small gap everywhere","Small gaps inside groups, bigger gaps between groups"],["Placing text on a busy photo","Use a calm area, a plain panel, or a darker photo"],["Thinking empty space must be white","Any unused area of any color is white space"]]}
    ]},
    {h:"Key words", body:[
      {terms:["positive-space","negative-space","white-space","figure-ground"]},
      "Read more: [section 3.2 of the BCcampus textbook](https://opentextbc.ca/graphicdesign/chapter/3-2-visual-elements-basic-things-that-can-be-seen/), the part “Negative Space”, which also describes stable, reversible and ambiguous figure–ground."
    ]}
   ],
   try:[
    {id:"d1u3-l2-x1", after:1, type:"mcq", q:"What is negative space?", options:[
      {t:"The shapes, text and pictures you place on a page", why:"The things you place on a page are called positive space."},
      {t:"The area around and between the things on the page", ok:true, why:"Negative space is the area left over around and between things, and it has a shape too."},
      {t:"Any dark area of a design", why:"Negative space can be any color. What matters is that the area is empty, not how dark it is."},
      {t:"A mistake that should always be filled with text or pictures", why:"Empty space isn’t a mistake. Designers use it as a tool."}
    ]},
    {id:"d1u3-l2-x2", after:1, type:"mcq", q:"A poster has a dark navy background. The title and facts take up the left half, and the right half is empty navy. Is the right half white space?", options:[
      {t:"No, because white space must be white", why:"The name comes from white paper, but any empty area counts, whatever its color."},
      {t:"Yes: white space means unused space of any color", ok:true, why:"The empty navy area works in the same way as empty white paper."},
      {t:"No, because only space between letters counts", why:"The space between letters is one kind of white space, but large empty areas count too."},
      {t:"Only if the poster is printed rather than shown on a screen", why:"White space works the same way on screens and on paper."}
    ]},
    {id:"d1u3-l2-x3", after:3, type:"sort", q:"Does each change help the space in a crowded notice, or make it worse?", buckets:["Helps","Makes it worse"], items:[
      {t:"Adding margins on all four sides", b:0, why:"Margins frame the content and stop it from touching the edges."},
      {t:"More space between groups than inside them", b:0, why:"When the gaps between groups are bigger, people can see which things belong together."},
      {t:"Filling the empty corners with stars and clip art", b:1, why:"If every gap is filled with decoration, the page looks even busier."},
      {t:"Moving the phone number right against the bottom edge", b:1, why:"Text against an edge looks cramped and may be cut off."},
      {t:"Leaving one calm area beside the photo", b:0, why:"With a calm area beside them, the photo and the title stand out."},
      {t:"Making every gap the same tiny size", b:1, why:"If all the gaps are equally small, people can’t see how the notice is organized."}
    ]},
    {id:"d1u3-l2-x4", after:5, type:"match", q:"Match each kind of figure–ground to an example.", pairs:[
      ["Stable","Black text on a plain white page","The black text is clearly the figure, and the white page is clearly the ground."],
      ["Reversible","A shape that is a vase, or two faces, depending on how you look","You can see the vase as the figure or the two faces, so figure and ground can swap."],
      ["Ambiguous","A checkerboard of equal light and dark squares","There’s as much light as dark on the checkerboard, so neither color is clearly the figure."]
    ]},
    {id:"d1u3-l2-x5", after:5, type:"mcq", q:"White text is placed over a busy photo of a crowded market, and it is hard to read. In figure–ground terms, what is wrong?", options:[
      {t:"The text and the busy background compete to be the figure", ok:true, why:"The text needs a calm ground behind it. Then people see it as a stable figure."},
      {t:"The text has become the ground", why:"The text is still meant to be the figure. The trouble comes from the busy ground behind it."},
      {t:"There is too much negative space around the text", why:"The area around the text isn’t empty. It’s full of a busy photo."},
      {t:"White text never works on any kind of photo, however calm it is", why:"White text can work well on a calm, dark area of a photo."}
    ]},
    {id:"d1u3-l2-x6", after:7, type:"mcq", q:"Where is a reversible figure, like the vase and faces, a good choice?", options:[
      {t:"On a fire exit sign", why:"People must understand an emergency sign instantly, so it can’t be a puzzle."},
      {t:"On a medicine label", why:"A medicine label must be clear, and a hidden second image could confuse people."},
      {t:"In a logo or poster where people may enjoy discovering two images", ok:true, why:"People can take a longer look at a logo or a poster. Finding the second image is a small reward, and it helps them remember."},
      {t:"Behind the text of a long article, as a background pattern", why:"A background that keeps flipping would distract people from reading the article."}
    ]},
    {id:"d1u3-l2-x7", after:8, type:"mcq", q:"A blog says: “Japanese design is always minimal because of the idea of ma.” What is the most accurate response?", options:[
      {t:"Agree: Japanese designers always leave most of the page empty, whatever the job", why:"Not all Japanese design is empty. Japan also has dense, busy and colorful design traditions."},
      {t:"Ma is a real idea, but one word can’t explain a whole culture’s design", ok:true, why:"Ma is often linked with empty space, but the blog’s claim turns the idea into a stereotype."},
      {t:"Ma is a modern marketing word with no history", why:"Ma isn’t a modern invention. It’s an older Japanese word for a gap or an interval."},
      {t:"Only Japanese designers can use empty space well", why:"Designers in every culture use empty space."}
    ]},
    {id:"d1u3-l2-x8", after:10, type:"spot", q:"Tap the parts of this flyer description that show a problem with space.", ask:"a space problem", parts:[
      "The title is ",{t:"pressed against the top edge", flag:true, why:"Text needs a margin, so it shouldn’t be pressed against the top edge."},
      ". The photo has ",{t:"a clear gap around it", flag:false, why:"A clear gap around a photo helps it, so there’s no problem here."},
      ". The day and the place are ",{t:"at opposite corners", flag:true, why:"Facts that belong together should be close, not in opposite corners."},
      ", and the details are ",{t:"grouped in one paragraph", flag:false, why:"It helps people when the details are grouped in one place."},
      ". Every gap is ",{t:"the same small size", flag:true, why:"If all the gaps are equally small, people can’t see which things belong together."},
      "."
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Space walk", how:["Find one sign or notice that feels calm and one that feels crowded.","Photograph both. For each, describe the margins and the gaps between groups."]},
     {t:"Give something room", how:["Choose something you make often: a shopping list, a message, a slide or a note on the fridge.","Redo it with margins and clear gaps between groups. Is it quicker to read?"]},
     {t:"Reflect", how:["Where do you tend to fill space? Where could you leave more?"]}
   ], proof:"A marked-up photo of a crowded design, a paper vase and faces, and a calmer garden flyer in the Design Lab."},
   read:[{book:"gdppf", where:"Chapter 3, Section 3.2 “Visual Elements — Basic Things That Can be Seen”", note:"Optional. The part “Negative Space” explains stable, reversible and ambiguous figure–ground."}],
   sources:[
     {t:"Graphic Design and Print Production Fundamentals, 3.2 Visual Elements (BCcampus, CC BY 4.0)", url:"https://opentextbc.ca/graphicdesign/chapter/3-2-visual-elements-basic-things-that-can-be-seen/"},
     {t:"Wagemans et al. (2012), A century of Gestalt psychology in visual perception I: perceptual grouping and figure–ground organization", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC3482144"}
   ]
  },
  /* ===================== LESSON 3 · Value and texture ===================== */
  {id:"d1u3-l3", title:"Value and texture", minutes:80,
   hook:{q:"A poster uses red text on a green background. The two colors look very different. When it is photocopied in black and white, what is most likely to happen to the text?", options:["It nearly disappears","It becomes easier to read","It stays exactly as clear as before"], answer:0,
     reveal:"**It nearly disappears**, if the red and the green are about equally light or dark. A photocopier keeps only lightness. Someone who can’t tell red from green also has to rely mostly on lightness to tell these two colors apart. Designers call lightness **value**. This lesson shows why value matters more for reading than the colors themselves, and how to use texture without losing clarity."},
   goals:[
     "Explain value and value contrast, and why value matters for reading",
     "Check a design with a grayscale test and a contrast checker",
     "Plan a design in two or three values with a notan sketch",
     "Use visual and tactile texture without hurting readability"
   ],
   learn:[
    {h:"Light and dark", body:[
      {lead:"Every color has a lightness, from near white to near black. Painters and designers call this its value."},
      "**[[visual-value|Value]]** is how light or dark something is. Pale yellow has a light value; navy blue has a dark value. A black-and-white photo shows only values, and it can still tell a whole story.",
      "The difference in value between two things is **[[value-contrast|value contrast]]**. It is the main reason text is readable. Strong value contrast, such as black on white or white on dark green, is easy to read. Weak value contrast, such as light gray on white, is hard.",
      {fig:'<svg viewBox="0 0 340 126"><rect class="d-panel" x="6" y="8" width="62" height="62" stroke-width="1.5"/><rect class="d-inkf" x="6" y="8" width="62" height="62" opacity="0.06"/><rect class="d-inkf" x="74" y="8" width="62" height="62" opacity="0.25"/><rect class="d-inkf" x="142" y="8" width="62" height="62" opacity="0.45"/><rect class="d-inkf" x="210" y="8" width="62" height="62" opacity="0.66"/><rect class="d-inkf" x="278" y="8" width="62" height="62" opacity="0.88"/><text x="37" y="44" text-anchor="middle" font-weight="bold">Read</text><text x="105" y="44" text-anchor="middle" font-weight="bold">Read</text><text x="173" y="44" text-anchor="middle" font-weight="bold">Read</text><text x="241" y="44" text-anchor="middle" font-weight="bold">Read</text><text x="309" y="44" text-anchor="middle" font-weight="bold">Read</text><path class="d-ink" d="M10 90 H330" stroke-width="1.5"/><path class="d-ink" d="M10 84 V96 M330 84 V96" stroke-width="1.5"/><text class="s" x="10" y="116">strong contrast: easy</text><text class="s" x="330" y="116" text-anchor="end">weak contrast: hard</text></svg>', alt:"Five squares in a row, each with the word Read in the same text color. From left to right the square’s background moves closer to the text’s value. On the left the word is easy to read; on the right it almost disappears into the background.", cap:"The same text on five backgrounds. As the background’s value gets closer to the text’s, reading gets harder."},
      "Value also creates depth and focus. The eye goes first to the place with the strongest value contrast. A pale moon in a dark sky is noticed before anything else."
    ]},
    {h:"The grayscale test", body:[
      "Colors that look very different can have almost the same value. Red and green, or blue and purple, often do. Turned into gray, they become the same gray, and anything written in one on the other disappears.",
      "This matters for real people. The US National Eye Institute says about 1 in 12 men have a [[color-vision-deficiency|color vision deficiency]], most often difficulty telling red from green. It is much less common in women. Many people also print in black and white, read in bright sunlight, or use a dimmed phone screen. Value contrast helps in all these cases.",
      "So check value with a **grayscale test**: look at your design with all color removed. Then check the exact numbers with a contrast checker, such as the one in the Design Lab’s Color Studio. It measures the [[contrast-ratio|contrast ratio]], from 1:1 (no difference) to 21:1 (black on white).",
      {table:[["What","WCAG 2.2 minimum (level AA)"],["Normal text","4.5:1"],["Large text (about 24 px, or 19 px bold)","3:1"],["Icons, and the parts of controls and graphics that people need to see","3:1"]]},
      {tip:"WCAG, the Web Content Accessibility Guidelines, is the international standard for accessible web content. Its contrast numbers are useful for print too."}
    ]},
    {h:"Test with gray", body:[
      {h:"Your turn 1"},
      "Run a grayscale test on two real designs. Use a poster, a food package, a sign, a website, or your starting night market poster from lesson 1.",
      {ol:[
        "Take a photo or a screenshot of each design.",
        "Open it in your phone’s photo editor, or in ibisPaint X. Find the **saturation** setting and turn it all the way down, or choose a black-and-white filter. If your version looks different, look for “Adjust” or “Filters”.",
        "Compare the color and gray versions. What is still easy to read? What fades away?",
        "For anything that fades, write which two colors it uses."
      ]},
      "What you might find is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**What you might find in Your turn 1.**",
      {list:[
        "Black, white and very dark colors keep their contrast in gray.",
        "Yellow text on white and orange on red often fade, because their values are close.",
        "Red on green and blue on purple may surprise you: they look bold in color and flat in gray.",
        "Text on a photo may pass in one place and fail in another, where the photo is lighter or darker."
      ]},
      "If something faded, the fix is usually to change the **value** of one color, not the hue: make the text much lighter or much darker than its background. Then check the exact ratio in the Color Studio."
    ]},
    {h:"Plan in light and dark", body:[
      "Before choosing colors, many designers plan a picture in two or three values only. The American art teacher **Arthur Wesley Dow**, who studied Japanese art, used the Japanese word **[[notan|notan]]** (“dark–light”) for this in his book *Composition* (1899). A notan sketch shows where the big light and dark shapes go, and whether the design reads from far away.",
      {fig:'<svg viewBox="0 0 340 170"><rect class="d-inkf" x="6" y="8" width="156" height="124"/><circle class="d-panel" cx="120" cy="40" r="16" stroke-width="0"/><path class="d-panel" d="M6 132 V100 C40 80 70 84 100 98 C124 88 146 86 162 92 V132 Z" stroke-width="0"/><path class="d-inkf" d="M44 98 L56 88 L68 98 V112 H44 Z"/><rect class="d-softf" x="178" y="8" width="156" height="124"/><circle class="d-panel" cx="292" cy="40" r="16" stroke-width="0"/><path class="d-inkf" d="M178 104 C210 74 250 70 282 88 C300 80 320 80 334 86 V132 H178 Z"/><path class="d-panel" d="M178 132 V114 C220 100 260 104 334 118 V132 Z" stroke-width="0"/><path class="d-inkf" d="M216 112 L228 102 L240 112 V124 H216 Z"/><text x="84" y="158" text-anchor="middle" font-weight="bold">Two values</text><text x="256" y="158" text-anchor="middle" font-weight="bold">Three values</text></svg>', alt:"Two small landscape sketches. Left, in two values: a dark sky, a light moon, a light hill and a small dark house. Right, in three values: a mid-gray sky, a light moon, a dark far hill, a light near hill and a dark house.", cap:"Notan sketches of the same scene. A third value adds depth; the moon stays the strongest contrast."},
      "Notice that the eye goes to the moon in both. It has the strongest value contrast with what surrounds it. In a poster, put your strongest value contrast where you want people to look first."
    ]},
    {h:"Three-value sketches", body:[
      {h:"Your turn 2"},
      "Plan a poster in value only. Use paper and a pencil, pressing lightly, medium and hard. Or use three gray markers. In ibisPaint X, pick three grays: light, middle and dark.",
      {ol:[
        "Draw three small rectangles, the shape of a poster, about the size of a phone.",
        "In each, sketch the night market poster from lesson 1 as big blocks: a block for the title, a block for a picture or shape, a block for the facts. No real words.",
        "Fill every area with one of three values only: light, middle or dark.",
        "Make each sketch different: put the strongest contrast on the title in one, on the picture in another, and spread it evenly in the third.",
        "Hold them at arm’s length, or squint. Which one shows a clear first place to look?"
      ]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Sketch 1: dark page, light title block across the top, middle-gray strip for the facts. The title jumps out.\nSketch 2: light page, one big dark circle (a lantern) in the middle, title in middle gray. The circle jumps out; the title is second.\nSketch 3: stripes of light, middle and dark of equal size. Nothing jumps out.", label:"Model answer to Your turn 2"},
      "Sketches 1 and 2 each have **one** place of strongest contrast, so they have a clear first place to look. Sketch 3 spreads contrast evenly, so everything competes. Keep the sketch that puts the strongest contrast where the brief needs it. Usually that is the title or one strong image."
    ]},
    {h:"Texture", body:[
      "**Texture** is the surface quality of something: rough, smooth, soft, grainy, shiny. In design there are two kinds:",
      {list:[
        "**[[tactile-texture|Tactile texture]]** is real: you can feel it with your fingers. Thick handmade paper, raised (embossed) letters on an invitation, a fabric label.",
        "**[[visual-texture|Visual texture]]** is only seen: a photo of tree bark, a pattern of dots, a scan of crumpled paper. Screens have only visual texture."
      ]},
      {fig:'<svg viewBox="0 0 340 236"><rect class="d-panel" x="6" y="8" width="76" height="76" stroke-width="1.5"/><path class="d-ink" d="M14 16 H76 M14 26 H76 M14 36 H76 M14 46 H76 M14 56 H76 M14 66 H76 M14 76 H76" stroke-width="3.5" stroke-dasharray="0 9" stroke-linecap="round"/><rect class="d-panel" x="90" y="8" width="76" height="76" stroke-width="1.5"/><path class="d-ink" d="M90 22 L104 8 M90 36 L118 8 M90 50 L132 8 M90 64 L146 8 M90 78 L160 8 M96 84 L166 14 M110 84 L166 28 M124 84 L166 42 M138 84 L166 56 M152 84 L166 70" stroke-width="1.5"/><rect class="d-panel" x="174" y="8" width="76" height="76" stroke-width="1.5"/><path class="d-ink" d="M174 16 H250 M174 24 H250 M174 32 H250 M174 40 H250 M174 48 H250 M174 56 H250 M174 64 H250 M174 72 H250 M182 8 V84 M190 8 V84 M198 8 V84 M206 8 V84 M214 8 V84 M222 8 V84 M230 8 V84 M238 8 V84" stroke-width="1"/><rect class="d-panel" x="258" y="8" width="76" height="76" stroke-width="1.5"/><path class="d-ink" d="M262 18 Q272 12 282 18 T302 18 T322 18 T332 16 M262 30 Q272 24 282 30 T302 30 T322 30 T332 28 M262 42 Q272 36 282 42 T302 42 T322 42 T332 40 M262 54 Q272 48 282 54 T302 54 T322 54 T332 52 M262 66 Q272 60 282 66 T302 66 T322 66 T332 64 M262 78 Q272 72 282 78 T302 78 T322 78 T332 76" stroke-width="1.5"/><text class="s" x="44" y="102" text-anchor="middle">dots</text><text class="s" x="128" y="102" text-anchor="middle">diagonal lines</text><text class="s" x="212" y="102" text-anchor="middle">grid</text><text class="s" x="296" y="102" text-anchor="middle">grain</text><rect class="d-panel" x="6" y="118" width="160" height="80" stroke-width="1.5"/><path class="d-ink" d="M6 126 H166 M6 134 H166 M6 142 H166 M6 150 H166 M6 158 H166 M6 166 H166 M6 174 H166 M6 182 H166 M6 190 H166 M14 118 V198 M22 118 V198 M30 118 V198 M38 118 V198 M46 118 V198 M54 118 V198 M62 118 V198 M70 118 V198 M78 118 V198 M86 118 V198 M94 118 V198 M102 118 V198 M110 118 V198 M118 118 V198 M126 118 V198 M134 118 V198 M142 118 V198 M150 118 V198 M158 118 V198" stroke-width="1.2"/><text x="86" y="164" text-anchor="middle" font-weight="bold">Night Market</text><rect class="d-panel" x="174" y="118" width="160" height="80" stroke-width="1.5"/><text x="254" y="164" text-anchor="middle" font-weight="bold">Night Market</text><text x="86" y="222" text-anchor="middle" font-weight="bold">Text on texture</text><text x="254" y="222" text-anchor="middle" font-weight="bold">Text on calm ground</text></svg>', alt:"Top row: four small texture swatches made of dots, diagonal lines, a grid and wavy grain lines. Bottom row: the words Night Market on a dense grid, where the letters are hard to pick out, and the same words on a plain area, where they are easy to read.", cap:"Visual textures built from points and lines. Texture adds richness, but not behind words."},
      "Look closely at the swatches: every visual texture is made of the elements from lesson 1, points and lines, repeated many times. Texture adds richness, warmth and a sense of material. But texture also lowers figure–ground contrast, so keep it away from small text."
    ]},
    {h:"Texture from craft", body:[
      "Many textile traditions are masters of texture. Indonesian **batik** and Yoruba **adire** cloth from Nigeria use resist-dyeing: wax, starch paste, tying or stitching stops the dye in some places, which leaves fine lines, crackles and dots. Designers today often scan paper, cloth or stone to add a similar feeling of material to a screen design.",
      "Do you want to borrow texture from a craft tradition? Then remember Unit 2’s advice on [[cultural-appropriation|cultural appropriation]]. Learn what the patterns mean, credit the tradition, and don’t copy sacred or family designs.",
      {list:[
        "**Good places for texture:** large background areas, big shapes, a band at the edge of a page, the inside of a large title.",
        "**Bad places for texture:** behind small text, behind forms and buttons, behind numbers people must read."
      ]},
      {key:"Value carries the message; texture adds the feeling. When they fight, value wins."}
    ]},
    {h:"A poster in grays", body:[
      "In the Design Lab, every color choice offers **Basic colors** and **Custom color**. For this task, use only grays, black and white. For texture, tap **＋ Image**, choose a pattern, and then under **Pattern colors** tap **Grays only**. (A new pattern starts in your Color Studio palette, so always do this step.) You can also make texture from many small dots or lines with **⧉ Duplicate**.",
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u3-l3-s1", start:"poster-blank", textLabel:"Your brief", t:"Your turn 3: a poster in grays",
       prompt:"Make a poster for a late opening at a library using only black, white and grays. Plan three values, put the strongest value contrast on the title, and use texture only where it doesn’t touch small text. Select each fact to check its contrast.",
       text:"**A poster in grays.**\n\nSuppose the Eastside Library stays open late once a month, with quiet reading, a book swap and hot drinks.\n\n**Must include:** Late Night at the Library · Quiet reading, a book swap and hot drinks · Last Wednesday of every month · 7–10 p.m. · Eastside Library, 3 Park Road · Free\n\n**Value rules:** black, white and grays only. Use at least three clearly different values. The title has the strongest value contrast on the page.\n\n**Texture rule:** use one texture in a large area: a ＋ Image pattern set to **Grays only**, or many small dots or lines. Keep it away from small text.\n\n**Check:** select each fact. Under Color, the lab shows “Contrast with what’s behind it”. Aim for 4.5:1 or more.",
       rubric:["Only black, white and grays are used","There are at least three clearly different values","The strongest value contrast is on the title","Texture fills a large area and is never behind small text","The facts reach at least 4.5:1 contrast with their background"]},
      "Turn on **Squint test** above the page when you finish. Does the title still stand out? A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Background: very dark gray (about #222222).\nTop half: a large ＋ Image pattern with Pattern colors set to Grays only, like the texture of book pages.\nOver the lower edge of the texture, a plain white panel with “Late Night at the Library” in large, bold black type: the strongest contrast on the page.\nBottom: “Quiet reading, a book swap and hot drinks” in light gray (about #DDDDDD) on the dark background, then “Last Wednesday of every month · 7–10 p.m.” and “Eastside Library, 3 Park Road · Free” in white.\nContrast: white on #222222 is about 16:1; #DDDDDD on #222222 is about 11.7:1.", label:"Model answer to Your turn 3"},
      "The texture gives a feeling of paper and books, but no small text is placed on it. The white title panel is the lightest area and the black title the darkest, so the eye goes there first. Your poster can be very different. Check it against the rubric."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Choosing two colors that differ in hue but not in value","Check in gray; make one much lighter or darker"],["Trusting your eyes for contrast","Measure it with a contrast checker"],["Spreading strong contrast everywhere","Put the strongest contrast where people should look first"],["Putting small text on a texture or busy photo","Keep text on a calm area, or add a plain panel behind it"],["Using texture because the page feels empty","Use texture for a feeling or a material, in large areas only"]]}
    ]},
    {h:"Key words", body:[
      {terms:["visual-value","value-contrast","contrast-ratio","notan","visual-texture","tactile-texture"]},
      "Read more: the W3C page [on minimum contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum). Also [section 3.3 of the BCcampus textbook](https://opentextbc.ca/graphicdesign/chapter/3-3-compositional-principles-strategies-for-arranging-things-better/), the part on light–dark contrast."
    ]}
   ],
   try:[
    {id:"d1u3-l3-x1", after:0, type:"mcq", q:"In design, what does **value** mean?", options:[
      {t:"How much a design costs to print", why:"In design and art, value has nothing to do with price. It’s about how something looks."},
      {t:"How light or dark a color or area is", ok:true, why:"Value is lightness, and it runs from near white to near black."},
      {t:"How bright and strong a color is", why:"How bright and strong a color is, is called saturation."},
      {t:"Which color family a color belongs to, such as red or blue", why:"The color family, such as red or blue, is called hue."}
    ]},
    {id:"d1u3-l3-x2", after:1, type:"mcq", q:"A poster has red text on a green background, and both colors are about equally dark. Who is likely to have trouble reading it?", options:[
      {t:"Only people reading it in a hurry", why:"The trouble comes from the values of the two colors, not from how fast somebody reads."},
      {t:"People with red–green color blindness, and anyone with a gray copy", ok:true, why:"A gray copy shows only value, and people with red–green color blindness must rely mostly on value to tell these colors apart. Here the two values are almost the same."},
      {t:"Nobody, because red and green are opposite colors on the color wheel", why:"Different hues can still have the same value, and then the contrast is weak."},
      {t:"Only people who read it on a phone screen", why:"The two colors cause the same trouble in print and on screens."}
    ]},
    {id:"d1u3-l3-x3", after:1, type:"mcq", q:"Four gray text colors are tested on a white background for normal-size body text. Which one meets WCAG level AA?", options:[
      {t:"A gray with a ratio of 4.6:1", ok:true, why:"WCAG level AA asks for at least 4.5:1 for normal text, and 4.6:1 is just above that."},
      {t:"A gray with a ratio of 3.2:1", why:"A ratio of 3:1 is enough only for large text, not for normal body text."},
      {t:"A light gray with a ratio of 2.8:1", why:"A ratio of 2.8:1 is too low both for normal text and for large text."},
      {t:"A very pale gray with a ratio of 1.6:1", why:"At 1.6:1 there’s hardly any contrast at all."}
    ]},
    {id:"d1u3-l3-x4", after:3, type:"sort", q:"Sort each pair by its value contrast.", buckets:["Strong value contrast","Weak value contrast"], items:[
      {t:"Black text on white", b:0, why:"Black is the darkest value and white is the lightest, so the contrast is as strong as it can be."},
      {t:"Yellow text on white", b:1, why:"Yellow is a very light color, close to white."},
      {t:"White text on dark green", b:0, why:"White is very light and dark green is very dark, so the text stands out."},
      {t:"Red text on a green of the same darkness", b:1, why:"Red and green are different hues, but these two have the same value."},
      {t:"Mid-gray text on a slightly darker gray", b:1, why:"The text is only a little lighter than its background, so the two values are close."},
      {t:"Navy text on pale cream", b:0, why:"Navy is dark and pale cream is light, so the text stands out."}
    ]},
    {id:"d1u3-l3-x5", after:6, type:"mcq", q:"What is a notan sketch for?", options:[
      {t:"Choosing the exact colors and inks for a print job at the shop", why:"A notan sketch uses only two or three values, and you make it before you think about colors."},
      {t:"Planning where the big light and dark shapes go", ok:true, why:"A notan sketch shows you the value plan, and whether people could read the design from a distance."},
      {t:"Writing the words of the poster", why:"A notan sketch is made of shapes, not words."},
      {t:"Measuring the contrast ratio of text", why:"To measure a contrast ratio, you use a contrast checker."}
    ]},
    {id:"d1u3-l3-x6", after:7, type:"match", q:"Match each example to the kind of texture.", pairs:[
      ["Raised letters you can feel on an invitation","Tactile texture","You can feel the raised letters with your fingers, so the texture is tactile."],
      ["A photo of rough stone shown on a phone","Visual texture","The phone screen is smooth. You can see the rough stone, but you can’t feel it."],
      ["Thin diagonal lines repeated to shade an area","Texture built from lines","When thin lines are repeated, the area starts to look like a surface."],
      ["Small text printed over a busy wood-grain pattern","Texture that hurts reading","The wood grain competes with the small letters, so they’re hard to read."]
    ]},
    {id:"d1u3-l3-x7", after:8, type:"mcq", q:"You want a poster for a pottery class to feel hand-made. Where should the clay texture go?", options:[
      {t:"Behind the date, time and address", why:"If there’s texture behind the date, time and address, these small facts are hard to read."},
      {t:"In a large band or shape, away from the small text", ok:true, why:"In a large shape, the clay texture adds the hand-made feeling and doesn’t get in the way of the text."},
      {t:"Inside the letters of the small print at the bottom", why:"Small letters are easier to read in a calm, solid color."},
      {t:"Nowhere, because texture always looks unprofessional", why:"Texture is useful when it’s in the right place, and it can look very professional."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Gray check", how:["Before you share your next slide, poster or social post, take a screenshot and remove the color.","Fix anything that fades."]},
     {t:"Texture collection", how:["Photograph five textures around you: a wall, a leaf, fabric, paper, a road.","Note which could work behind a big title, and which would be too busy for any text."]},
     {t:"Reflect", how:["Which pair of colors surprised you most in the grayscale test?"]}
   ], proof:"A color and gray version of two designs, three notan sketches, and a gray poster saved in the Design Lab."},
   read:[{book:"gdppf", where:"Chapter 3, Section 3.3 “Compositional Principles — Strategies for Arranging Things Better”", note:"Optional. The part “Contrast” includes light–dark contrast."}],
   sources:[
     {t:"W3C: Understanding WCAG 2.2, SC 1.4.3 Contrast (Minimum)", url:"https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum"},
     {t:"W3C: Understanding WCAG 2.2, SC 1.4.11 Non-text Contrast", url:"https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast"},
     {t:"National Eye Institute: Color blindness", url:"https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/color-blindness"}
   ]
  },
  /* ===================== LESSON 4 · Balance ===================== */
  {id:"d1u3-l4", title:"Balance", minutes:80,
   hook:{q:"On one side of a poster there is a large, pale photo. Which of these could balance it on the other side?", options:["A much smaller block of dark, bold text","Nothing: only an equally large photo can balance it","A thin, pale line"], answer:0,
     reveal:"**A smaller, darker block can balance it.** Things on a page have **visual weight**, and size is only one part of it. Dark, strong or busy things feel heavier than pale, calm ones. Balance is about weight, not about making both sides the same. This lesson shows three ways to balance a design and how to choose between them."},
   goals:[
     "Explain visual weight and the things that make an element look heavy",
     "Tell symmetrical, asymmetrical and radial balance apart",
     "Choose a kind of balance that fits the job",
     "Balance the same poster in two different ways in the Design Lab"
   ],
   learn:[
    {h:"What balance is", body:[
      {lead:"A design feels balanced when no part seems about to tip over, slide off or float away."},
      "**[[visual-balance|Visual balance]]** is the even spread of visual weight across a design. **[[visual-weight|Visual weight]]** is how strongly an element pulls the eye, and how “heavy” it feels on the page.",
      "Think of a seesaw. A heavy child near the middle can balance a light child far out on the other side. Pages work in a similar way: weight and distance from the center both count.",
      {fig:'<svg viewBox="0 0 340 176"><path class="d-gold" d="M170 124 L150 156 H190 Z" stroke-width="2"/><path class="d-ink" d="M24 122 H316" stroke-width="5" stroke-linecap="round"/><rect class="d-panel" x="66" y="46" width="72" height="72" stroke-width="2"/><rect class="d-inkf" x="266" y="88" width="30" height="30"/><path class="d-soft" d="M170 20 V118" stroke-width="1.5" stroke-dasharray="4 4"/><text x="102" y="38" text-anchor="middle" font-weight="bold">big, pale</text><text x="281" y="78" text-anchor="middle" font-weight="bold">small, dark</text><text class="s" x="102" y="170" text-anchor="middle">near the center</text><text class="s" x="281" y="170" text-anchor="middle">far from the center</text></svg>', alt:"A seesaw on a triangle. On the left, near the middle, a large pale square. On the right, far out at the end, a small solid dark square. The seesaw is level.", cap:"Weight and distance both count. A small, dark shape far from the center can balance a big, pale one."},
      "Unbalanced designs feel uneasy, as if something is wrong. That can be useful when a design should feel tense, but usually it just looks unplanned."
    ]},
    {h:"What makes something heavy", body:[
      "Several things add visual weight. Each one makes an element pull the eye more:",
      {table:[["Heavier","Lighter"],["Large","Small"],["Dark, or strong contrast with the background","Pale, or close to the background"],["Strong, saturated color, such as bright red","Soft, grayish color"],["Busy: detail, texture, pattern","Plain and simple"],["Alone in empty space","In a crowd of similar things"],["A face or a person","An object or a plain shape"]]},
      "People’s faces carry a lot of weight. Studies that track where people look, called eye-tracking studies, often find that faces in pictures attract attention quickly. A small photo of a face can balance a much larger area of text.",
      {tip:"These are tendencies, not exact numbers. You judge balance by looking, squinting and testing with people, not with a calculator."}
    ]},
    {h:"Feel visual weight with paper", body:[
      {h:"Your turn 1"},
      "Feel visual weight with your hands. You need a sheet of white paper, and scraps of paper in a pale color and in black or a dark color. You can also draw the shapes in ibisPaint X on separate layers and move the layers around.",
      {ol:[
        "Cut one **large pale** square, about a quarter of your sheet’s width.",
        "Cut three **small dark** squares, about a fifth of the size of the big one.",
        "Put the large pale square on the left half of the sheet.",
        "Place the small dark squares on the right half until the page feels balanced. Try them close to the center, then far from it, then together, then spread out.",
        "Photograph the arrangement that feels most balanced. Write how many dark squares you needed, and where they are."
      ]},
      "What you might find is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**What you might find in Your turn 1.**",
      {list:[
        "One or two small dark squares, placed **far from the center** near the right edge, can balance the big pale one.",
        "Three dark squares close together near the middle often feel **too heavy**. The page tips to the right.",
        "Small squares spread out feel lighter than the same squares in one tight group."
      ]},
      "There is no single right answer. Different people place the squares a little differently. The point is that **darkness and position** count as much as size. You may need fewer dark squares than you expected."
    ]},
    {h:"Three kinds of balance", body:[
      {fig:'<svg viewBox="0 0 340 168"><rect class="d-panel" x="6" y="8" width="104" height="124" stroke-width="2"/><path class="d-soft" d="M58 8 V132" stroke-width="1" stroke-dasharray="3 4"/><rect class="d-inkf" x="26" y="20" width="64" height="12"/><circle class="d-rose" cx="58" cy="66" r="22" stroke-width="0"/><rect class="d-lup" x="18" y="98" width="24" height="24" stroke-width="0"/><rect class="d-lup" x="74" y="98" width="24" height="24" stroke-width="0"/><rect class="d-panel" x="118" y="8" width="104" height="124" stroke-width="2"/><circle class="d-rose" cx="152" cy="50" r="32" stroke-width="0"/><rect class="d-inkf" x="194" y="104" width="18" height="18"/><path class="d-softf" d="M160 100 H186 V104 H160 Z M160 110 H182 V114 H160 Z M160 120 H178 V124 H160 Z"/><rect class="d-panel" x="230" y="8" width="104" height="124" stroke-width="2"/><g transform="translate(282 70)"><ellipse class="d-gold" cx="0" cy="-30" rx="9" ry="20" stroke-width="0"/><ellipse class="d-gold" cx="0" cy="30" rx="9" ry="20" stroke-width="0"/><ellipse class="d-gold" cx="-30" cy="0" rx="20" ry="9" stroke-width="0"/><ellipse class="d-gold" cx="30" cy="0" rx="20" ry="9" stroke-width="0"/><ellipse class="d-lup" cx="21" cy="21" rx="7" ry="16" transform="rotate(-45 21 21)" stroke-width="0"/><ellipse class="d-lup" cx="-21" cy="-21" rx="7" ry="16" transform="rotate(-45 -21 -21)" stroke-width="0"/><ellipse class="d-lup" cx="21" cy="-21" rx="7" ry="16" transform="rotate(45 21 -21)" stroke-width="0"/><ellipse class="d-lup" cx="-21" cy="21" rx="7" ry="16" transform="rotate(45 -21 21)" stroke-width="0"/><circle class="d-inkf" cx="0" cy="0" r="10"/></g><text x="58" y="152" text-anchor="middle" font-weight="bold">Symmetrical</text><text x="170" y="152" text-anchor="middle" font-weight="bold">Asymmetrical</text><text x="282" y="152" text-anchor="middle" font-weight="bold">Radial</text></svg>', alt:"Three small layouts. Symmetrical: a dashed line down the middle, with a centered title bar, a centered circle and two equal squares mirrored on each side. Asymmetrical: a large circle at the top left, balanced by a small dark square and a few lines of text at the bottom right. Radial: eight petal shapes spreading out from a dark circle in the center.", cap:"Three kinds of balance, drawn for this lesson."},
      {list:[
        "**[[symmetrical-balance|Symmetrical balance]]:** one side mirrors the other across a center line. It feels calm, formal and stable. Wedding invitations, certificates and many book covers use it.",
        "**[[asymmetrical-balance|Asymmetrical balance]]:** the two sides are different, but their weights balance, like the seesaw. It feels modern, active and interesting. Swiss Style used it with [[asymmetric-typography|asymmetric typography]] on a [[design-grid|grid]].",
        "**[[radial-balance|Radial balance]]:** elements spread out from a center point, like a flower, a clock or a wheel. It pulls the eye to the middle."
      ]},
      "All three appear in many traditions. Garden plans in Mughal India often divided the ground into four mirrored parts. Japanese family crests (*kamon*), which you met in Unit 2, often use radial and mirror symmetry. Islamic star patterns, rose windows in cathedrals, and many Hindu and Buddhist mandalas grow outward from a center. Asymmetric layouts are common in many ink paintings of China and Japan, where the main subject is often placed to one side."
    ]},
    {h:"Which balance for which job?", body:[
      {table:[["Balance","Feels","Good for"],["Symmetrical","Calm, formal, trustworthy","Invitations, certificates, memorial notices, official forms"],["Asymmetrical","Lively, modern, moving","Festivals, sports, music, apps, most websites"],["Radial","Focused, celebratory, complete","Badges, seals, logos, a single big announcement"]]},
      "Symmetry is not boring, and asymmetry is not always better. A symmetrical layout with strong contrast can be very striking. The question is what feeling the job needs.",
      "Sometimes a designer avoids balance on purpose. A poster about stress, danger or change might put all the weight in one corner, so it feels like it is falling. Do it only when the feeling is part of the message."
    ]},
    {h:"The rule of thirds", body:[
      "You may hear of the **rule of thirds**: divide a picture into three by three equal parts, and place important things on the lines or where they cross. The English artist John Thomas Smith gave it its name in 1797, in a book on landscape painting, long before photography.",
      "It is a useful starting habit, especially for placing a focal point off-center in an asymmetrical layout. But it is a guideline, not a law. Many great designs and photographs ignore it. The Design Lab has a **Thirds** button above the page that shows the lines. Unit 8 uses it for photos, and the Articulation track uses a similar idea for [[camera-framing|framing yourself on camera]]."
    ]},
    {h:"Choose and sketch", body:[
      {h:"Your turn 2"},
      "Choose a balance for each job, then sketch it. Use paper, or ibisPaint X.",
      {ol:[
        "Read the three jobs. **(a)** A notice for a memorial gathering for a much-loved local teacher. **(b)** A poster for a skateboarding contest. **(c)** A round badge for a choir’s 10th anniversary.",
        "For each, write which kind of balance you would use, and one reason.",
        "Sketch one small thumbnail for each, with blocks for the title, any picture, and the facts.",
        "Squint at your three sketches. Does each one feel balanced in its own way?"
      ]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"(a) Memorial notice: symmetrical. It feels calm and respectful. A centered name, a small centered photo or simple shape above it, and the date, time and place centered below, with generous space.\n\n(b) Skateboarding contest: asymmetrical. It feels active. A large diagonal shape or photo on one side, the title in bold across the other, and the facts in a small dark block in the lower corner to balance the picture.\n\n(c) Anniversary badge: radial. A round seal, with “10” large in the center and the choir’s name curving around it, and small stars spaced evenly around the edge.", label:"Model answers to Your turn 2"},
      "Other choices can work if your reason fits the job. For example, a calm asymmetrical memorial notice can work well. A chaotic, off-balance memorial notice would feel wrong to most people."
    ]},
    {h:"One poster, two balances", body:[
      "Now make the same poster twice. The lab keeps your saved versions for each task: tap **☆ Save version** after each one, and type a name in the version list, like *Symmetrical* and *Asymmetrical*. Each saved version shows a small picture. To see two together, choose **Compare with…** under one version and pick the other: the lab lays them on top of each other with a handle you drag. The **Thirds** and **Squint test** buttons are above the page.",
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u3-l4-s1", start:"poster-blank", textLabel:"Your brief", t:"Your turn 3: one poster, two balances",
       prompt:"Make a concert poster twice: first with symmetrical balance, then with asymmetrical balance. Keep the same words and one shape or image in both. Save each version, then compare them with the Squint test.",
       text:"**One poster, two balances.**\n\nOur practice client is the Harbor Choir. It needs a poster for its spring concert.\n\n**Must include:** Harbor Choir · Spring Concert · Songs from five continents · Sunday, April 19 · 4 p.m. · Old Mill Hall · Tickets at the door\n\n**Also use:** one large shape or image, such as a circle, a music note symbol or a pattern.\n\n**Version 1, symmetrical:** center everything on an imaginary vertical line. Save it with **☆ Save version** and name it *Symmetrical*.\n\n**Version 2, asymmetrical:** move the large shape to one side and balance it with a smaller, darker block of text on the other side. Save again and name it *Asymmetrical*.\n\n**Then compare:** use **Compare with…** to see the two together. Turn on **Squint test** for each. Does either version tip to one side?",
       rubric:["Version 1 is symmetrical: everything is centered on one vertical line","Version 2 is asymmetrical: a large element on one side is balanced by smaller, darker ones","Both versions keep all the facts","With the Squint test on, neither version tips to one side or corner","I saved and named both versions"]},
      "Which version suits a choir that sings “songs from five continents”? There is no single answer; write your reason. Models are at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Version 1: a cream page. A large gold circle in the center of the upper half, with a music note symbol inside. “Harbor Choir” centered above it; “Spring Concert” large and bold, centered below; then the other facts, centered, in two short lines.\n\nVersion 2: the same gold circle, now larger and partly off the left edge. “Spring Concert” bold on the right, flush left, starting on a column line. Under it, a compact dark block: “Sunday, April 19 · 4 p.m.”, “Old Mill Hall”, “Tickets at the door”. The dark block balances the big pale circle.", label:"Model answers to Your turn 3"},
      "Version 1 feels calm and traditional. Version 2 feels more lively and modern. Either can be right: a choir concert in an old hall might suit the first, and a choir that wants to attract young people might choose the second."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Thinking balance means both sides must match","Balance weight, not shapes; asymmetry can balance too"],["Judging weight by size only","Darkness, strong color, detail, faces and isolation add weight"],["Putting everything heavy in one corner by accident","Squint, and move or lighten what tips the page"],["Choosing symmetry for everything because it feels safe","Choose the balance that fits the feeling of the job"],["Treating the rule of thirds as a law","Use it as a starting habit, not a rule"]]}
    ]},
    {h:"Key words", body:[
      {terms:["visual-balance","visual-weight","symmetrical-balance","asymmetrical-balance","radial-balance"]},
      "Read more: [section 3.3 of the BCcampus textbook](https://opentextbc.ca/graphicdesign/chapter/3-3-compositional-principles-strategies-for-arranging-things-better/), the part “Balance”."
    ]}
   ],
   try:[
    {id:"d1u3-l4-x1", after:0, type:"mcq", q:"What is visual weight?", options:[
      {t:"How much the printed poster weighs", why:"Visual weight is about how things look on the page, not about what they weigh on a scale."},
      {t:"How strongly an element pulls the eye on the page", ok:true, why:"The more strongly something pulls the eye, the more visual weight it has. Designers balance these weights."},
      {t:"The thickness and weight of the paper the design is printed on", why:"Paper thickness is something you choose for printing. It has nothing to do with visual weight."},
      {t:"The number of words in a block of text", why:"The number of words alone doesn’t decide how heavy a block looks."}
    ]},
    {id:"d1u3-l4-x2", after:1, type:"sort", q:"Does each change usually make a shape look heavier or lighter?", buckets:["Heavier","Lighter"], items:[
      {t:"Making it darker", b:0, why:"Dark things usually look heavier than light ones."},
      {t:"Making it smaller", b:1, why:"A smaller shape usually looks lighter than a big one."},
      {t:"Giving it a strong, saturated red", b:0, why:"A strong, saturated red pulls the eye, so the shape looks heavier."},
      {t:"Placing it alone in empty space", b:0, why:"A shape that stands alone gets all the attention, so it looks heavier."},
      {t:"Making it pale and close to the background color", b:1, why:"The shape hardly differs from the background, so it looks lighter."},
      {t:"Filling it with fine detail", b:0, why:"Areas with a lot of detail attract the eye, so they look heavier."}
    ]},
    {id:"d1u3-l4-x3", after:3, type:"mcq", q:"A poster has a large, pale photo on the left half. The right half feels empty and the poster tips to the left. What is the best fix?", options:[
      {t:"Add a smaller, darker block of text on the right, toward the edge", ok:true, why:"A small, dark element far from the center can balance a big, pale one."},
      {t:"Make the photo even larger", why:"A larger photo makes the left side even heavier, and that side is too heavy already."},
      {t:"Add a pale, thin line on the right", why:"A thin, pale line has too little weight to balance the photo."},
      {t:"Move the photo to the right half of the poster and leave the left side completely empty", why:"The poster would tip to the right instead, so you’d have the same problem on the other side."}
    ]},
    {id:"d1u3-l4-x4", after:4, type:"match", q:"Match each design to its kind of balance.", pairs:[
      ["A wedding invitation with everything centered","Symmetrical","With everything centered, the left side mirrors the right side."],
      ["A poster with a big photo on the left and a small dark text block on the right","Asymmetrical","The two sides are different, but the small dark text balances the big photo."],
      ["A round seal with stars spaced evenly around a center","Radial","The stars are spread out around the center of the seal, so the balance is radial."]
    ]},
    {id:"d1u3-l4-x5", after:5, type:"mcq", q:"Which kind of balance is usually the best starting point for a notice about a memorial gathering?", options:[
      {t:"Symmetrical, because it feels calm, formal and respectful", ok:true, why:"A memorial is a calm and serious occasion, and a symmetrical design feels like that too."},
      {t:"Off-balance, with everything in one corner", why:"An off-balance design feels tense, and that would be wrong for most memorial notices."},
      {t:"Radial, with words spinning around a center", why:"Radial balance would feel busy and festive on a memorial notice."},
      {t:"Asymmetrical with diagonal shapes, to feel energetic and full of movement", why:"Most memorial notices should feel quiet, so energy and movement don’t suit them."}
    ]},
    {id:"d1u3-l4-x6", after:6, type:"mcq", q:"What is the most accurate description of the rule of thirds?", options:[
      {t:"A scientific law that every good picture follows", why:"The rule of thirds isn’t a law. Many good pictures ignore it."},
      {t:"A useful habit for placing a focal point off-center", ok:true, why:"The rule of thirds is a guideline from painting and photography, and you can break it."},
      {t:"A rule that text must take up exactly one third of the page", why:"The rule of thirds tells you where to place things, not how much space the text takes."},
      {t:"A printing rule about cutting paper into three equal parts", why:"The rule of thirds helps you compose a picture. It has nothing to do with cutting paper."}
    ]},
    {id:"d1u3-l4-x7", after:8, type:"mcq", q:"When does putting all the weight in one corner on purpose make sense?", options:[
      {t:"For a clear, calm bus schedule", why:"People need to find a time quickly, so a bus schedule should be calm and orderly."},
      {t:"When the design should feel tense, as in a poster about stress", ok:true, why:"A poster about stress should feel tense, and an off-balance design helps people feel it."},
      {t:"Whenever the designer runs out of time", why:"Imbalance only makes sense if you choose it for a reason, not if it happens by accident."},
      {t:"Never, because every design must be perfectly balanced, whatever its message", why:"A design can be off balance on purpose if that fits its message."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Balance spotting", how:["Find one symmetrical, one asymmetrical and one radial design: a sign, a package, a logo, a plate, a building.","Photograph them and label each one."]},
     {t:"Rebalance something", how:["Arrange a shelf, a desk, or the notes on your fridge door so they feel balanced.","Try one symmetrical and one asymmetrical arrangement. Which feels better for that place?"]},
     {t:"Reflect", how:["Which kind of balance do you choose most often without thinking? When might another kind work better?"]}
   ], proof:"A photo of your paper balance test, three thumbnails for three jobs, and two concert poster versions saved in the Design Lab."},
   read:[{book:"gdppf", where:"Chapter 3, Section 3.3 “Compositional Principles — Strategies for Arranging Things Better”", note:"Optional. Read the part “Balance”."}],
   sources:[
     {t:"Graphic Design and Print Production Fundamentals, 3.3 Compositional Principles (BCcampus, CC BY 4.0)", url:"https://opentextbc.ca/graphicdesign/chapter/3-3-compositional-principles-strategies-for-arranging-things-better/"}
   ]
  },
  /* ===================== LESSON 5 · Contrast and emphasis ===================== */
  {id:"d1u3-l5", title:"Contrast and emphasis", minutes:75,
   hook:{q:"A store notice has six different lines in bold red capital letters. What happens to the reader?", options:["Nothing stands out, because everything shouts","They read all six lines carefully","They notice the most important line first"], answer:0,
     reveal:"**Nothing stands out.** Emphasis works only by difference. When six lines shout, the reader can’t tell which one matters, and often reads none of them. This lesson is about **contrast**, the difference that makes something stand out, and **emphasis**, using contrast to make one thing the focus."},
   goals:[
     "Name the main kinds of contrast: size, value, color, shape, weight, texture, direction and position",
     "Create one clear focal point with strong contrast",
     "Avoid too much emphasis, and emphasis that relies on color alone",
     "Make the main action on an app screen stand out in the Design Lab"
   ],
   learn:[
    {h:"Difference gets attention", body:[
      {lead:"Our eyes are built to notice what is different: a red apple among green leaves, a moving bird in a still tree."},
      "In design, **[[design-contrast|contrast]]** is any clear difference between elements: big and small, dark and light, round and sharp. In lesson 3 you met **value contrast**, which is also what the contrast checker measures. Contrast in this lesson is broader: it means any kind of difference.",
      {fig:'<svg viewBox="0 0 340 152"><rect class="d-panel" x="6" y="8" width="104" height="104" stroke-width="2"/><circle class="d-lup" cx="30" cy="32" r="8" stroke-width="2"/><circle class="d-lup" cx="58" cy="32" r="8" stroke-width="2"/><circle class="d-lup" cx="86" cy="32" r="8" stroke-width="2"/><circle class="d-lup" cx="30" cy="60" r="8" stroke-width="2"/><circle class="d-lup" cx="58" cy="60" r="16" stroke-width="2"/><circle class="d-lup" cx="86" cy="60" r="8" stroke-width="2"/><circle class="d-lup" cx="30" cy="88" r="8" stroke-width="2"/><circle class="d-lup" cx="58" cy="88" r="8" stroke-width="2"/><circle class="d-lup" cx="86" cy="88" r="8" stroke-width="2"/><rect class="d-panel" x="118" y="8" width="104" height="104" stroke-width="2"/><circle class="d-lup" cx="142" cy="32" r="8" stroke-width="2"/><circle class="d-lup" cx="170" cy="32" r="8" stroke-width="2"/><circle class="d-lup" cx="198" cy="32" r="8" stroke-width="2"/><circle class="d-lup" cx="142" cy="60" r="8" stroke-width="2"/><circle class="d-lup" cx="170" cy="60" r="8" stroke-width="2"/><circle class="d-lup" cx="198" cy="60" r="8" stroke-width="2"/><circle class="d-lup" cx="142" cy="88" r="8" stroke-width="2"/><circle class="d-inkf" cx="170" cy="88" r="9"/><circle class="d-lup" cx="198" cy="88" r="8" stroke-width="2"/><rect class="d-panel" x="230" y="8" width="104" height="104" stroke-width="2"/><circle class="d-lup" cx="254" cy="32" r="8" stroke-width="2"/><circle class="d-lup" cx="282" cy="32" r="8" stroke-width="2"/><rect class="d-lup" x="302" y="24" width="16" height="16" stroke-width="2"/><circle class="d-lup" cx="254" cy="60" r="8" stroke-width="2"/><circle class="d-lup" cx="282" cy="60" r="8" stroke-width="2"/><circle class="d-lup" cx="310" cy="60" r="8" stroke-width="2"/><circle class="d-lup" cx="254" cy="88" r="8" stroke-width="2"/><circle class="d-lup" cx="282" cy="88" r="8" stroke-width="2"/><circle class="d-lup" cx="310" cy="88" r="8" stroke-width="2"/><text x="58" y="134" text-anchor="middle" font-weight="bold">Size</text><text x="170" y="134" text-anchor="middle" font-weight="bold">Value</text><text x="282" y="134" text-anchor="middle" font-weight="bold">Shape</text></svg>', alt:"Three grids of nine small circles. In the first, the middle circle is twice as big. In the second, the bottom middle circle is solid dark. In the third, the top right shape is a square instead of a circle. In each grid, the different one is found at once.", cap:"Odd one out. One difference is enough to make an element stand out."},
      "You found the different shape in each grid without searching. Psychologists call this “pop-out”: a single strong difference is noticed almost at once, even among many similar things."
    ]},
    {h:"Kinds of contrast", body:[
      {table:[["Contrast of…","Example"],["Size","A huge title above small text"],["Value","A white box on a dark page"],["Color","One orange button on a blue-gray screen"],["Shape","One circle among squares"],["Weight (of type)","Bold words in a regular paragraph"],["Texture","A smooth panel on a rough background"],["Direction","One tilted word among level lines"],["Position and isolation","One small item alone in a big empty space"]]},
      "Most strong designs combine two or three kinds of contrast on the most important element. A title that is larger, bolder **and** darker than the rest stands out much more than one that is only a little larger.",
      "**Isolation** is easy to forget: an element with empty space all around it stands out even when it is small. A single line of text in the middle of an empty page is very hard to miss."
    ]},
    {h:"Emphasis and the focal point", body:[
      "**[[emphasis|Emphasis]]** means using contrast to make one thing more important than the rest. The place the eye goes first is the **[[focal-point|focal point]]**.",
      "Good designs usually have **one** main focal point. It should be the thing the brief says matters most: often the title, sometimes one photo, a price, a date or a button.",
      {key:"If everything is emphasized, nothing is. Choose one focal point, and keep everything else calmer."},
      "Emphasis is relative. A medium-sized title can be the focal point on a quiet page, and a very large one can be lost on a page full of large things. You create emphasis by making the focal point different **and** by keeping the rest similar."
    ]},
    {h:"Odd one out", body:[
      {h:"Your turn 1"},
      "Make your own “odd one out” grids. Use paper and a pen, or ibisPaint X.",
      {ol:[
        "Draw four small grids of nine identical shapes, such as nine small squares.",
        "In each grid, change **one** shape with a different kind of contrast. Use **size** in the first grid and **value** in the second. In the third, use **direction**: tilt it. In the fourth, use **isolation**: move it far from the others.",
        "Show the four grids to someone, one at a time, and ask them to point to the odd one out as fast as they can. **Alone?** Draw the grids, put them away for an hour or more, then look at each one quickly, or view a photo of them at 50% zoom. Which odd one do you find at once?",
        "Write which grid was fastest and which was slowest."
      ]},
      "What you might find is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**What you might find in Your turn 1.**",
      {list:[
        "**Value** and **isolation** are often the fastest when the difference is strong. Think of a solid black square among white ones, or one square far away from the group.",
        "**Size** is fast when the change is big (twice the size or more), and slow when it is small.",
        "**Direction** is often slower. A slight tilt is easy to miss, and a 45-degree tilt is easier to see."
      ]},
      "Your results may differ, because how big you made each difference matters a lot. That is the lesson: **small differences are weak**. If something should stand out, make the difference large and clear."
    ]},
    {h:"Strong contrast, not timid", body:[
      "Watch out for timid contrast: a title that is only a little bigger than the text, or two grays that are almost the same. A timid difference looks like a mistake, not a choice. Robin Williams gives this advice in *The Non-Designer’s Design Book* (first published in 1994): if two things are not the same, make them **very** different.",
      {fig:'<svg viewBox="0 0 340 214"><rect class="d-panel" x="6" y="8" width="156" height="170" stroke-width="2"/><rect class="d-softf" x="20" y="24" width="96" height="9"/><path class="d-softf" d="M20 44 H146 V50 H20 Z M20 58 H140 V64 H20 Z M20 72 H146 V78 H20 Z M20 86 H134 V92 H20 Z M20 100 H146 V106 H20 Z M20 114 H128 V120 H20 Z M20 128 H142 V134 H20 Z M20 142 H118 V148 H20 Z"/><rect class="d-panel" x="178" y="8" width="156" height="170" stroke-width="2"/><rect class="d-inkf" x="192" y="22" width="126" height="34"/><rect class="d-inkf" x="192" y="62" width="80" height="34"/><path class="d-softf" d="M192 118 H308 V122 H192 Z M192 128 H300 V132 H192 Z M192 138 H306 V142 H192 Z M192 148 H290 V152 H192 Z M192 158 H260 V162 H192 Z"/><text x="84" y="202" text-anchor="middle" font-weight="bold">A: timid</text><text x="256" y="202" text-anchor="middle" font-weight="bold">B: strong</text></svg>', alt:"Two page sketches. In A, the title is a gray bar only a little thicker and darker than the gray lines of text below it, so it barely stands out. In B, the title is two very large dark blocks, the text below is small and light, and there is a clear gap between them.", cap:"A looks unsure. B makes the difference obvious."},
      "In page A, a reader might not even notice which line is the title. In page B, there is no doubt. B also uses more than one kind of contrast: size, value **and** space."
    ]},
    {h:"Contrast with care", body:[
      "Emphasis can fail people in two ways.",
      {list:[
        "**Too much emphasis.** Bold, italic, underline, capital letters and red, all on the same words, look like shouting. Choose one or two ways to emphasize, and use them for the same job every time.",
        "**Color alone.** If the only difference is color, people with color vision deficiency, people with a black-and-white printout, and screen reader users may miss it. WCAG 2.2 has a rule for this (Success Criterion 1.4.1, Use of Color): color must not be the only way to show information. Add a second signal: bold, an icon, a label or an underline."
      ]},
      {warn:"Flashing and fast-blinking emphasis can be dangerous. WCAG asks that nothing flashes more than three times per second, because flashing can trigger seizures in some people. Unit 13 covers motion in more detail."},
      "A form that marks required fields only in red is a common example. Add the word “required” or a star with a note that explains it."
    ]},
    {h:"One thing only", body:[
      {h:"Your turn 2"},
      "Here is a realistic notice where everything shouts. On paper, or in a notes app, plan a calmer version with **one** focal point.",
      {ex:"PLEASE NOTE!!! (red, bold, underlined)\nTHE PHARMACY WILL BE CLOSED (red, bold)\nON MONDAY, JUNE 1 (bold, italic)\nFOR STAFF TRAINING (bold)\nFOR URGENT MEDICINES (red)\nPLEASE VISIT GREEN STREET PHARMACY, 12 GREEN STREET (bold, underlined)\nTHANK YOU FOR YOUR UNDERSTANDING!!! (red, italic)", label:"The notice now"},
      {ol:[
        "Decide what a passer-by must notice first. Write it down.",
        "Decide what they must find second, and what can be small.",
        "Rewrite the notice in sentence case (capital letter only at the start). Mark **one** line for strong emphasis and at most **one** more for medium emphasis. Everything else is plain.",
        "Sketch it as a thumbnail, with sizes."
      ]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Focal point (very large, bold): Closed on Monday, June 1\nSecond (medium, bold): For urgent medicines, go to Green Street Pharmacy, 12 Green Street\nPlain, small: We are closed for staff training. Thank you for your understanding.\nRemoved: “PLEASE NOTE!!!” (the big size already says “notice this”), the exclamation marks, the underlines and most of the red.\nColor: one color, used only for the date line, which is also the largest and boldest, so it doesn’t rely on color alone.", label:"Model answer to Your turn 2"},
      "The most important fact, closed on June 1, is now the focal point. The second most useful fact, where to go instead, is easy to find. The rest is calm. Nothing was lost except the shouting."
    ]},
    {h:"Make the main button stand out", body:[
      "App screens need emphasis too. The **main action**, the thing most people come to do, should be the focal point of the screen. The Design Lab’s app screen has a booking button that hardly stands out, and a large, colorful photo at the top that pulls the eye first. You will need to calm the photo as well as strengthen the button.",
      {tip:"**To calm the photo,** select it and make it shorter, or lower its opacity, or set **Pattern colors** to **Custom** with two pale colors. **To check the button,** select the Reserve text: under Color, the lab shows its contrast with the button. On a white page, a dark button with white text has the same ratio against the page, so if the text passes 4.5:1, the button shape passes 3:1 too."},
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u3-l5-s1", start:"app-screen", textLabel:"Your brief", t:"Your turn 3: make the main button stand out",
       prompt:"Use contrast to make Reserve the clear focal point of this booking screen, and Cancel clearly less important. Use at least two kinds of contrast, don’t rely on color alone, calm the big photo, and check the button’s text contrast.",
       text:"**Make the main button stand out.**\n\nOur practice restaurant is the Lantern Noodle Bar. On its booking screen, the **Reserve** button is pale gray with pale text, and **Cancel** looks almost the same. The bright photo at the top is the loudest thing on the screen. People hesitate.\n\n**Your job:**\n1. Make **Reserve** the focal point, using at least two kinds of contrast: value, color, size, weight or position.\n2. Make **Cancel** clearly secondary, for example plain text with no button shape.\n3. Don’t rely on color alone: the main button should differ in value and shape too.\n4. Select the Reserve text and read its contrast under Color: it needs at least 4.5:1 against the button. Also aim for at least 3:1 between the button and the white page, so its shape is easy to see.\n5. Calm everything that competes: the photo (make it smaller, lower its opacity, or give its pattern paler colors) and the dark header. Don’t add new emphasis elsewhere.",
       rubric:["Reserve is the first thing I notice on the screen","Reserve differs from the rest in at least two ways, not only color","Cancel is clearly less important than Reserve","The button text reaches at least 4.5:1, and the button shape at least 3:1 against the page","Nothing else on the screen competes with Reserve"]},
      "Turn on **Squint test**: is Reserve the strongest shape? A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Reserve button: dark teal (#1D5C63), full width, with white bold text, 18 px. Contrast: white on #1D5C63 is about 7.6:1, and the button against the white page is the same, about 7.6:1.\nCancel: no button shape. Gray text (#5F5F5F, about 6.4:1 on white), regular weight, below Reserve.\nHeader bar: changed from dark gray to a pale background with dark text, so it no longer competes with the button.\nPhoto: shorter (about 120 px tall instead of 190), with its opacity at about 40%, so it reads as a soft picture, not a loud block. (Pattern colors set to Custom, with two pale colors, works too.)\nThe text below the photo moved up to close the gap.\nWith the Squint test on, the dark Reserve button is now the strongest shape on the screen.", label:"Model answer to Your turn 3"},
      "Reserve now has three kinds of contrast: value (dark among light), color (the only strong color on the screen) and weight (bold text). Making the header and the photo calmer was as important as making the button stronger. If you skipped the photo, turn on Squint test again: the photo probably still wins. Emphasis is about the difference between the focal point and the rest."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Emphasizing many things","Choose one focal point; keep the rest calmer"],["Timid differences in size or value","Make the difference large, so it looks like a choice"],["Using bold, italic, underline, caps and color at once","Use one or two kinds of emphasis, the same way every time"],["Showing meaning with color alone","Add a word, an icon, bold or an underline"],["Making the focal point stronger but leaving loud things nearby","Also calm down the things that compete with it"]]}
    ]},
    {h:"Key words", body:[
      {terms:["design-contrast","emphasis","focal-point","value-contrast"]},
      "Read more: [section 3.3 of the BCcampus textbook](https://opentextbc.ca/graphicdesign/chapter/3-3-compositional-principles-strategies-for-arranging-things-better/), the parts “Contrast” and “Emphasis”. Also the W3C page [on use of color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color)."
    ]}
   ],
   try:[
    {id:"d1u3-l5-x1", after:0, type:"mcq", q:"In this lesson, what does **contrast** mean?", options:[
      {t:"Only the brightness difference between text and its background", why:"The brightness difference is called value contrast, and it’s only one kind. In this lesson, contrast is wider than that."},
      {t:"Any clear difference between elements, such as size or shape", ok:true, why:"Two elements can differ in size, shape, color or anything else you can see, and all of that is contrast."},
      {t:"Making every element on the page the same, so the design looks tidy", why:"If every element looks the same, there’s no contrast at all."},
      {t:"A setting on a computer screen", why:"Many screens do have a contrast setting, but the lesson is about a design principle."}
    ]},
    {id:"d1u3-l5-x2", after:1, type:"match", q:"Match each example to its kind of contrast.", pairs:[
      ["One orange button on a gray-blue screen","Color","The orange button has a different hue from the gray-blue screen."],
      ["A word set in bold inside a normal paragraph","Weight","Bold letters have thicker strokes than the rest of the paragraph."],
      ["One line of text alone in a big empty area","Isolation","The line of text stands out because there’s only empty space around it."],
      ["A tilted word among level lines of text","Direction","The tilted word sits at a different angle from the level lines."],
      ["A huge title over small body text","Size","The title is much bigger than the body text."]
    ]},
    {id:"d1u3-l5-x3", after:2, type:"mcq", q:"A flyer puts the title, the date, the price, the address, the phone number and the website all in bold red capitals. What is the result?", options:[
      {t:"Every fact stands out equally well", why:"When everything is emphasized, nothing stands out."},
      {t:"There is no focal point, and readers don’t know where to look", ok:true, why:"Emphasis only works when something is different from the rest, and here all six facts look the same."},
      {t:"The flyer becomes calm, orderly and easy to scan from far away", why:"Six lines in bold red capitals make the flyer loud, not calm."},
      {t:"The website becomes the focal point", why:"The website looks just like the other facts, so nobody’s eye goes there first."}
    ]},
    {id:"d1u3-l5-x4", after:4, type:"mcq", q:"In the odd-one-out test, a tester took a long time to find a square that was only slightly larger than the others. What is the lesson?", options:[
      {t:"Size contrast never works", why:"Size contrast works well when the difference is large."},
      {t:"Small differences are weak; make the difference large and clear", ok:true, why:"A square that’s only slightly larger is easy to miss."},
      {t:"The tester wasn’t paying attention, so the result tells you nothing", why:"The slow search does tell you something. Testers often take long, and that’s a useful result."},
      {t:"Use a different shape for every item in the grid", why:"If every item had a different shape, nothing would stand out at all."}
    ]},
    {id:"d1u3-l5-x5", after:5, type:"mcq", q:"A report’s headings are 13 pt and its body text is 12 pt, in the same weight and color. What is the best change?", options:[
      {t:"Make the headings clearly larger and bolder, and add space above them", ok:true, why:"With a strong contrast in two or three ways, anyone can see what is a heading."},
      {t:"Make the headings 12.5 pt", why:"At 12.5 pt, the headings would be even closer to the 12 pt body text."},
      {t:"Underline every heading and color it red, and also put it in italic capital letters", why:"So much emphasis at once looks like shouting."},
      {t:"Keep it as it is, because subtle is always elegant", why:"With only one point of difference, the headings look like a mistake, not a choice."}
    ]},
    {id:"d1u3-l5-x6", after:6, type:"mcq", q:"An online form shows required fields only by making their labels red. What does WCAG 2.2 say about this?", options:[
      {t:"It is fine if the red is bright enough", why:"Even a very bright red is still only a color, and here color is the only signal."},
      {t:"Color can’t be the only signal; add a word or a symbol", ok:true, why:"This rule is Success Criterion 1.4.1, Use of Color. You could add the word “required”, or a star with a note."},
      {t:"Required fields must always be green", why:"WCAG doesn’t say which colors you must use for required fields."},
      {t:"WCAG has no rules about forms", why:"Several WCAG rules apply to forms, and one of them is about this problem."}
    ]},
    {id:"d1u3-l5-x7", after:6, type:"sort", q:"Is each one good emphasis, or too much?", buckets:["Good emphasis","Too much"], items:[
      {t:"One key date in bold", b:0, why:"Only one thing is in bold, so the date is easy to find."},
      {t:"A whole paragraph in capital letters", b:1, why:"Long text in capitals is hard to read and feels like shouting."},
      {t:"One word in bold, italic, underlined and red", b:1, why:"Bold, italic, underlined and red are four signals for one word, and that feels like shouting."},
      {t:"One strong color for the main button only", b:0, why:"Only the main button has the strong color, so people see the main action at once."},
      {t:"Three different highlight colors on one page", b:1, why:"With three highlight colors, readers can’t tell which one matters."},
      {t:"A larger size for the title only", b:0, why:"The title is the most important element, and it’s the only one that is larger."}
    ]},
    {id:"d1u3-l5-x8", after:10, type:"mcq", q:"A dark teal button with white text is on a white page. Which two contrast checks are most useful?", options:[
      {t:"The text on the button (4.5:1), and the button on the page (3:1)", ok:true, why:"WCAG requires 4.5:1 for the text on the button. It doesn’t always require 3:1 for the button’s shape, but that contrast helps people see the button."},
      {t:"Only the white text against the white page around the button", why:"The white text sits on the button, so its contrast with the page doesn’t matter."},
      {t:"The button’s color must be red or green", why:"WCAG doesn’t require any particular colors for buttons."},
      {t:"None, because buttons are images", why:"A button is part of the interface, and contrast rules apply to it."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Find the focal point", how:["Look at three posters, packages or app screens.","For each, write what you saw first and how it was made different: size, value, color, shape or isolation."]},
     {t:"Calm a loud message", how:["Find a message you wrote with lots of capital letters, exclamation marks or bold, or one you received.","Rewrite it with one point of emphasis only."]},
     {t:"Reflect", how:["Do you tend to emphasize too much or too little? What will you do differently?"]}
   ], proof:"Four odd-one-out grids with your test results, a calmer pharmacy notice, and a booking screen saved in the Design Lab."},
   read:[{book:"gdppf", where:"Chapter 3, Section 3.3 “Compositional Principles — Strategies for Arranging Things Better”", note:"Optional. Read the parts “Contrast” and “Emphasis”."}],
   sources:[
     {t:"W3C: Understanding WCAG 2.2, SC 1.4.1 Use of Color", url:"https://www.w3.org/WAI/WCAG22/Understanding/use-of-color"},
     {t:"W3C: Understanding WCAG 2.2, SC 2.3.1 Three Flashes or Below Threshold", url:"https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold"},
     {t:"W3C: Understanding WCAG 2.2, SC 1.4.11 Non-text Contrast", url:"https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast"}
   ]
  },
  /* ===================== LESSON 6 · Hierarchy ===================== */
  {id:"d1u3-l6", title:"Hierarchy", minutes:75,
   hook:{q:"You walk past a poster. On average, how much of it do you think most passers-by read?", options:["A few words, unless something makes them stop","Every word, top to bottom","About half of the text"], answer:0,
     reveal:"**Usually just a few words.** Most people glance, catch one or two things, and decide whether to look longer. So a design must say the most important thing first, the next most important thing second, and leave the details for people who stop. That ordering is called **hierarchy**, and it is the subject of this lesson."},
   goals:[
     "Explain visual hierarchy and its levels",
     "Build hierarchy with size, weight, value, position and space",
     "Check hierarchy with the squint test and with real readers",
     "Rank the facts of a brief and build a three-level poster in the Design Lab"
   ],
   learn:[
    {h:"An order of reading", body:[
      {lead:"A good design tells the reader where to look first, second and third, without words like “first” or “next”."},
      "**[[visual-hierarchy|Visual hierarchy]]** is the order in which people notice and read the parts of a design. The designer decides that order and makes it visible. Lesson 5 gave you the tool, contrast. Hierarchy uses contrast in steps. Instead of one focal point and “the rest”, there is a clear first, second and third.",
      {fig:'<svg viewBox="0 0 340 228"><rect class="d-panel" x="10" y="8" width="150" height="212" stroke-width="2"/><rect class="d-inkf" x="24" y="24" width="122" height="22"/><rect class="d-inkf" x="24" y="52" width="84" height="22"/><path class="d-inkf" d="M24 98 H128 V108 H24 Z M24 114 H112 V124 H24 Z"/><path class="d-softf" d="M24 168 H140 V172 H24 Z M24 178 H134 V182 H24 Z M24 188 H138 V192 H24 Z M24 198 H110 V202 H24 Z"/><circle class="d-gold" cx="184" cy="46" r="12" stroke-width="2"/><text x="184" y="51" text-anchor="middle" font-weight="bold">1</text><circle class="d-gold" cx="184" cy="111" r="12" stroke-width="2"/><text x="184" y="116" text-anchor="middle" font-weight="bold">2</text><circle class="d-gold" cx="184" cy="185" r="12" stroke-width="2"/><text x="184" y="190" text-anchor="middle" font-weight="bold">3</text><text x="204" y="44" font-weight="bold">Title</text><text class="s" x="204" y="60">seen from far away</text><text x="204" y="108" font-weight="bold">Key facts</text><text class="s" x="204" y="124">day, time, place</text><text x="204" y="182" font-weight="bold">Details</text><text class="s" x="204" y="198">for people who stop</text></svg>', alt:"A poster sketch with three levels. At the top, a very large dark title on two lines, marked 1: seen from far away. In the middle, two medium bold lines, marked 2: key facts such as day, time and place. At the bottom, four small light lines, marked 3: details for people who stop.", cap:"Three levels of hierarchy. Each level is clearly different from the next."},
      "The textbook *Graphic Design and Print Production Fundamentals* suggests three levels for most text. A **title** draws the reader in. A **subtitle**, or middle level, helps people find the kind of information they want. The **text block** is for reading. Many good designs use exactly three levels. Some need four. Very few need more."
    ]},
    {h:"Tools for hierarchy", body:[
      "You build each level with the kinds of contrast from lesson 5. The most useful ones:",
      {list:[
        "**Size:** bigger is seen first. The steps between levels must be big enough to notice.",
        "**Weight:** bold comes before regular.",
        "**Value and color:** darker or stronger on a light page comes first; paler comes later.",
        "**Position:** in languages read from left to right, people usually start near the top left. In Arabic and Hebrew, which are read from right to left, they usually start near the top right.",
        "**Space:** an element with more space around it is noticed earlier.",
        "**Grouping:** facts that belong together form one unit at one level."
      ]},
      {tip:"Use as few tools as you need. Often size plus weight is enough. If every level uses a new color, a new typeface and a new alignment, the design starts to look like a collage."},
      "Hierarchy is not only about type. A large photo can be level 1, with the title at level 2. That works when the picture says more than words, for example for a lost cat or a food stall."
    ]},
    {h:"The squint test", body:[
      "How can you check hierarchy? The simplest way is the **[[squint-test|squint test]]**: half-close your eyes, or step back, until you can’t read the words. You see only shapes and dark and light areas. Whatever you notice first is your real level 1. That place is the design’s **[[entry-point|entry point]]**: where the eye enters.",
      {fig:'<svg viewBox="0 0 340 210"><defs><filter id="d1u3-sq6" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="3.5"/></filter></defs><rect class="d-panel" x="6" y="8" width="156" height="170" stroke-width="2"/><g filter="url(#d1u3-sq6)"><path class="d-softf" d="M20 24 H146 V34 H20 Z M20 44 H140 V54 H20 Z M20 64 H146 V74 H20 Z M20 84 H136 V94 H20 Z M20 104 H146 V114 H20 Z M20 124 H130 V134 H20 Z M20 144 H142 V154 H20 Z"/></g><rect class="d-panel" x="178" y="8" width="156" height="170" stroke-width="2"/><g filter="url(#d1u3-sq6)"><rect class="d-inkf" x="192" y="22" width="126" height="44"/><path class="d-inkf" d="M192 88 H290 V98 H192 Z M192 104 H276 V114 H192 Z"/><path class="d-softf" d="M192 140 H312 V144 H192 Z M192 150 H306 V154 H192 Z M192 160 H284 V164 H192 Z"/></g><text x="84" y="200" text-anchor="middle" font-weight="bold">Flat: no entry point</text><text x="256" y="200" text-anchor="middle" font-weight="bold">Clear: three levels</text></svg>', alt:"Two blurred page sketches, as in a squint test. On the left, seven gray lines of the same size and value blur into an even gray block with no clear starting place. On the right, a large dark block at the top, two medium dark lines below and three faint lines at the bottom remain clearly different even when blurred.", cap:"A squint test. Hierarchy that survives blurring is strong."},
      "The Design Lab has a **Squint test** button above the page that blurs your design for you. Unit 1’s [[five-second-test|five-second test]] checks hierarchy with people: show the design for five seconds, hide it, and ask what they remember. If they remember the right things in the right order, the hierarchy works."
    ]},
    {h:"Number it", body:[
      {h:"Your turn 1"},
      "Test the hierarchy of two real designs. Choose a poster, a product package, a menu, or a web page.",
      {ol:[
        "Photograph or screenshot each design.",
        "Squint at it, or blur it in ibisPaint X with a blur filter (if your version looks different, look under “Filter”). Write the numbers 1, 2, 3 on the photo for what you see first, second and third.",
        "Ask another person to do the same without seeing your numbers. **Alone?** Put the photos away for an hour or more. Then open each one for five seconds only, close it, and write what you remember, in order. Compare this with your first numbers.",
        "For each design, write: does the order match what the design needs people to know first? If not, what should be level 1?"
      ]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Design: a cereal box front.\nMy order: 1 the bowl photo, 2 the brand name, 3 the words “high fiber”.\nMy friend’s order: 1 the photo, 2 a bright yellow “NEW” starburst, 3 the brand name.\nJudgment: the photo first works for a food product. The starburst steals level 2 from the brand name; it is small but very bright and isolated. For a product people buy by brand, the name should be level 2.", label:"Model answer to Your turn 1"},
      "Two people often agree on level 1 and disagree after that. Disagreement is useful information: it means levels 2 and 3 are not different enough. Small, bright, isolated things often jump up the hierarchy, as the starburst did."
    ]},
    {h:"How people scan", body:[
      "On screens, many people scan instead of reading every word. Eye-tracking studies by the Nielsen Norman Group found a common scanning shape they named the **F-pattern**: two quick sweeps across the top, then a look down the left side. Their 2017 report explains when it appears: the text gives people little help (no clear headings, no bold keywords, no lists), the reader wants to be quick, and the reader is not interested enough to read every word. NN/g calls the pattern bad for users, because people miss what is not on those paths.",
      "So the F-pattern is not a layout to copy. It is a warning sign. Good hierarchy gives scanners something to hold on to: clear headings, short groups, and the key word at the start of each line. Unit 7 looks at reading paths and what eye-tracking does and doesn’t show.",
      "Reading direction also matters. Arabic and Hebrew readers usually scan from the right. Japanese and Chinese can be set vertically, read from top to bottom and right to left, and then the entry point moves too. Hierarchy follows the reader’s habits, not one fixed shape."
    ]},
    {h:"Rank the facts", body:[
      {h:"Your turn 2"},
      "Before you design, decide the order. Here are the facts for a poster:",
      {list:["Riverside Clean-up Day","Help clear the riverbank of litter","Saturday, September 19","9 a.m. to noon","Meet at the boathouse, River Road","Gloves, bags and grabbers provided","Free lunch for all volunteers","Children welcome with an adult","Organized by Friends of the River · friendsoftheriver.example"]},
      {ol:[
        "Sort the facts into **level 1** (one item), **level 2** (two or three items) and **level 3** (the rest).",
        "For each level, write one reason.",
        "Decide which facts should be **grouped** together inside a level.",
        "Sketch a thumbnail with three clearly different sizes."
      ]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Level 1: Riverside Clean-up Day. It says what the event is, in a few words.\nLevel 2: Saturday, September 19 · 9 a.m. to noon (grouped as one line), and Meet at the boathouse, River Road. People need the when and where to come.\nLevel 3: Help clear the riverbank of litter · Gloves, bags and grabbers provided · Free lunch for all volunteers · Children welcome with an adult · Organized by Friends of the River · friendsoftheriver.example", label:"Model answer to Your turn 2"},
      "You might move “Free lunch for all volunteers” up to level 2 if the organizers think it will bring people. That is a fair choice, if you can explain it. What matters is that you **decided** the order before choosing sizes. The organizer’s name and website rarely belong above level 3."
    ]},
    {h:"Build three levels", body:[
      "Now build the clean-up poster in the Design Lab, using your ranking.",
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u3-l6-s1", start:"poster-blank", textLabel:"Your brief", t:"Your turn 3: build three levels",
       prompt:"Make the Riverside Clean-up Day poster with three clear levels of hierarchy. Use your ranking from Your turn 2. Build the levels with size, weight and space, check with the Squint test, then do a five-second test with someone, or with yourself after a break.",
       text:"**Build three levels.**\n\n**The facts:** Riverside Clean-up Day · Help clear the riverbank of litter · Saturday, September 19 · 9 a.m. to noon · Meet at the boathouse, River Road · Gloves, bags and grabbers provided · Free lunch for all volunteers · Children welcome with an adult · Organized by Friends of the River · friendsoftheriver.example\n\n**Your job:**\n1. Level 1: one item, very large.\n2. Level 2: two or three items, clearly smaller than level 1 but clearly bigger or bolder than level 3.\n3. Level 3: everything else, small and calm, grouped.\n4. Use at most one typeface family and at most two colors.\n5. Turn on **Squint test**. You should see three different levels.\n6. Show the poster to someone for five seconds, then hide it. Ask what they remember. **Alone?** Save, close the lab, and do something else for an hour or more. Then open the poster at 50% zoom (Zoom −), look for five seconds, close it, and write what you remember.",
       rubric:["Level 1 is one item and it is noticed first","The day, time and place are at level 2 and easy to find together","Level 3 is small, calm and grouped","With the Squint test on, three levels are clearly different","In a five-second test (with a tester, or with me after a break), the event and the day were remembered"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Background: white, with a wide band of pale blue-green across the bottom third.\nLevel 1: “Riverside Clean-up Day” in bold Inter, very large, on three lines at the top left.\nLevel 2: “Saturday, September 19 · 9 a.m. to noon” and “Meet at the boathouse, River Road”, bold, at about a third of the title’s size, with clear space above.\nLevel 3, in the pale band: “Help clear the riverbank of litter.” Then a short list: gloves, bags and grabbers provided; free lunch for all volunteers; children welcome with an adult. At the very bottom, small: “Organized by Friends of the River · friendsoftheriver.example”.\nFive-second test: my tester remembered “clean-up”, “river” and “Saturday”.", label:"Model answer to Your turn 3"},
      "The steps between levels are big: the title is about three times the size of level 2, and level 2 is bold while level 3 is regular. The pale band groups all level-3 details into one calm area."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Designing before deciding the order","Rank the facts first, then design"],["Too many levels (six sizes of text)","Use three, or four at most"],["Steps that are too small between levels","Make each level clearly different, often in two ways"],["Letting a small bright badge steal level 2","Squint, and calm anything that jumps the order"],["Copying the F-pattern as a layout","Give scanners clear headings and groups instead"]]}
    ]},
    {h:"Key words", body:[
      {terms:["visual-hierarchy","squint-test","entry-point","focal-point","five-second-test"]},
      "Read more: [section 3.3 of the BCcampus textbook](https://opentextbc.ca/graphicdesign/chapter/3-3-compositional-principles-strategies-for-arranging-things-better/), the part “Hierarchy: Dominance and Emphasis”."
    ]}
   ],
   try:[
    {id:"d1u3-l6-x1", after:0, type:"mcq", q:"What is visual hierarchy?", options:[
      {t:"A list of the most famous designers", why:"Visual hierarchy is about the parts of a design, not about people."},
      {t:"The order in which people notice and read the parts of a design", ok:true, why:"The designer decides what people should see first, second and third, and makes that order visible."},
      {t:"Putting the most important text at the very bottom of the page, where it is read last", why:"Text at the very bottom is easy to miss. A design usually starts with the most important part."},
      {t:"Using as many font sizes as possible", why:"With too many sizes, people can’t see which part comes first."}
    ]},
    {id:"d1u3-l6-x2", after:0, type:"order", q:"For a typical concert poster, put these in a sensible order of hierarchy, from first seen to last.", items:[
      {t:"The band’s name", why:"Most people decide by the band whether the concert interests them."},
      {t:"The date and the place", why:"If you like the band, you next want to know when and where it plays."},
      {t:"Ticket price and website", why:"The price and the website are useful for people who have stopped to read more."},
      {t:"Sponsors’ logos", why:"The logos are usually the least important part for the reader."}
    ]},
    {id:"d1u3-l6-x3", after:1, type:"mcq", q:"On a poster, the date is lost among the small details. You want it at level 2, but not bigger than the title. What is the best change?", options:[
      {t:"Make it bold, a bit larger, and move it under the title", ok:true, why:"Weight, size, position and space work together here, and they lift the date by one level."},
      {t:"Make it larger than the title", why:"If the date is larger than the title, it moves up to level 1, and you want it at level 2."},
      {t:"Put it in a new decorative typeface", why:"A new typeface adds noise, and people still can’t see how important the date is."},
      {t:"Underline it, put it in red italic, and add a star", why:"So much emphasis on one line looks like shouting."}
    ]},
    {id:"d1u3-l6-x4", after:2, type:"mcq", q:"What does the squint test show you?", options:[
      {t:"Whether the spelling is correct", why:"When you squint, the letters blur, so you can’t check the spelling."},
      {t:"Which shapes and areas stand out when the words can’t be read", ok:true, why:"With blurred words, you see where the eye really enters the design and which levels it has."},
      {t:"The exact contrast ratio of the text", why:"Squinting can’t give you a number. For the exact ratio, use a contrast checker."},
      {t:"Whether the poster will print well on the paper you have chosen", why:"For printing, you need other checks, such as resolution and bleed."}
    ]},
    {id:"d1u3-l6-x5", after:5, type:"mcq", q:"Which statement about the F-pattern is most accurate?", options:[
      {t:"It is the best layout, so every web page should be designed in an F shape", why:"The F-pattern describes how some people scan a page. It isn’t a layout to copy."},
      {t:"A scanning habit, seen mainly on pages without clear headings", ok:true, why:"You mostly see it when people skim poorly formatted text in a hurry. A good hierarchy gives them better paths."},
      {t:"It is a rule of Swiss Style typography", why:"The F-pattern wasn’t invented by a design style. Researchers found it in eye-tracking studies of web pages."},
      {t:"It shows that nobody reads anything online", why:"People do read online, especially once something has caught their attention."}
    ]},
    {id:"d1u3-l6-x6", after:5, type:"mcq", q:"A poster is entirely in Arabic. Where is the reader’s entry point most likely to be, if nothing else stands out?", options:[
      {t:"Near the top right", ok:true, why:"Arabic is read from right to left, so readers usually start at the right."},
      {t:"Near the bottom left", why:"The bottom left is usually where readers of Arabic finish, not where they start."},
      {t:"Always in the exact center", why:"The center is the entry point only if something there stands out, and here nothing does."},
      {t:"Near the top left, as in every language in the world", why:"Not every language starts at the top left. Reading direction depends on the language."}
    ]},
    {id:"d1u3-l6-x7", after:7, type:"sort", q:"You’re making a poster for a river clean-up day. Which level of the hierarchy does each fact belong to? Level 1 is what people see first.", buckets:["Level 1","Level 2","Level 3"], items:[
      {t:"Riverside Clean-up Day", b:0, why:"The name tells people what the event is, so it comes first."},
      {t:"Saturday, September 19 · 9 a.m. to noon", b:1, why:"People can only come if they know when it is."},
      {t:"Meet at the boathouse, River Road", b:1, why:"People can only come if they know where to meet."},
      {t:"Gloves, bags and grabbers provided", b:2, why:"It’s a useful detail for people who have already stopped to read."},
      {t:"Organized by Friends of the River", b:2, why:"This line gives credit to the organizer, and a credit is rarely above level 3."},
      {t:"Children welcome with an adult", b:2, why:"Families who are already interested will look for this detail."}
    ]},
    {id:"d1u3-l6-x8", after:9, type:"mcq", q:"Your poster uses six different text sizes, and testers remember different things. What should you try first?", options:[
      {t:"Reduce to three sizes, with clear steps between them", ok:true, why:"When there are fewer sizes and the steps between them are clear, the order is easy to see."},
      {t:"Add a seventh size for the most important line", why:"Another size would make the order even harder to see."},
      {t:"Make all the text the same size", why:"If all the text had the same size, there would be no hierarchy at all."},
      {t:"Ask different testers until someone remembers the right things", why:"Your design should work for most people, not only for a few lucky testers."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Rank before you write", how:["Next time you write a notice, an email or a slide, first write its facts as a list.","Mark each one 1, 2 or 3, then write or design it in that order."]},
     {t:"Five-second test at home", how:["Show someone something you made for five seconds.","Ask what they remember. Does it match your level 1 and 2?"]},
     {t:"Reflect", how:["Which design that you use every day has the clearest hierarchy? Which has the worst?"]}
   ], proof:"Two numbered photos of real designs, a ranked list of facts, and a three-level clean-up poster saved in the Design Lab."},
   read:[{book:"gdppf", where:"Chapter 3, Section 3.3 “Compositional Principles — Strategies for Arranging Things Better”", note:"Optional. Read the part “Hierarchy: Dominance and Emphasis”."}],
   sources:[
     {t:"Graphic Design and Print Production Fundamentals, 3.3 Compositional Principles (BCcampus, CC BY 4.0)", url:"https://opentextbc.ca/graphicdesign/chapter/3-3-compositional-principles-strategies-for-arranging-things-better/"},
     {t:"Nielsen Norman Group: F-Shaped Pattern of Reading on the Web: Misunderstood, But Still Relevant", url:"https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/"}
   ]
  },
  /* ===================== LESSON 7 · Alignment and proximity ===================== */
  {id:"d1u3-l7", title:"Alignment and proximity", minutes:75,
   hook:{q:"Two flyers have exactly the same words, sizes and colors. One looks tidy and professional, the other messy. What is most likely to be different?", options:["Where things line up and how they are grouped","The paper they are printed on","The number of words"], answer:0,
     reveal:"**Alignment and grouping.** When edges line up and related things are close together, a design looks planned, even when it is very simple. When edges wander and gaps are random, it looks messy, even with the best photos and fonts. These two principles, **alignment** and **proximity**, are the quickest way to improve almost any beginner’s design."},
   goals:[
     "Line up elements on shared edges, centers and grid lines",
     "Choose one main alignment, and know when optical alignment is needed",
     "Group related things with proximity, using space inside and between groups",
     "Realign and regroup a business card in the Design Lab"
   ],
   learn:[
    {h:"Invisible lines", body:[
      {lead:"Look at any well-designed page and you will find invisible lines that many things share."},
      "**[[design-alignment|Alignment]]** means placing elements so that their edges or centers line up along shared lines. In lesson 1 you met implied lines; alignment creates them on purpose. The eye follows these lines and sees order.",
      {fig:'<svg viewBox="0 0 340 214"><rect class="d-panel" x="6" y="8" width="156" height="176" stroke-width="2"/><rect class="d-inkf" x="30" y="22" width="90" height="16"/><path class="d-softf" d="M18 50 H110 V56 H18 Z M18 62 H96 V68 H18 Z"/><rect class="d-lup" x="58" y="80" width="90" height="46" stroke-width="0"/><path class="d-softf" d="M40 138 H130 V144 H40 Z M24 154 H104 V160 H24 Z M70 168 H150 V174 H70 Z"/><rect class="d-panel" x="178" y="8" width="156" height="176" stroke-width="2"/><path class="d-rose" d="M194 14 V178" stroke-width="1.5" stroke-dasharray="4 4"/><rect class="d-inkf" x="194" y="22" width="90" height="16"/><path class="d-softf" d="M194 50 H290 V56 H194 Z M194 62 H278 V68 H194 Z"/><rect class="d-lup" x="194" y="80" width="124" height="46" stroke-width="0"/><path class="d-softf" d="M194 138 H290 V144 H194 Z M194 150 H276 V156 H194 Z M194 162 H284 V168 H194 Z"/><text x="84" y="204" text-anchor="middle" font-weight="bold">A: edges wander</text><text x="256" y="204" text-anchor="middle" font-weight="bold">B: one shared edge</text></svg>', alt:"Two page sketches with the same title, two short lines, a picture and three lines of text. In A, each element starts at a different distance from the left, so the left side looks ragged. In B, all of them start on one dashed vertical line, so the page looks ordered.", cap:"The same parts. In B, everything starts on one line (shown dashed)."},
      "Page B has not gained anything except one shared edge. That is enough to make it look intentional. A [[design-grid|grid]], which you met in Unit 2, is simply a set of these shared lines planned in advance."
    ]},
    {h:"Edges, centers and the grid", body:[
      "Text and objects can line up in several ways:",
      {table:[["Alignment","What lines up","Feels"],["Left ([[flush-left|flush left]])","Left edges","Clear and easy to read in left-to-right languages"],["Right (flush right)","Right edges","Unusual in English; natural in Arabic and Hebrew"],["Center","Centers","Formal, calm; weaker edges"],["Justified","Both edges (text only)","Neat blocks, but can leave uneven gaps between words"]]},
      "A **left edge** is the strongest kind of alignment in left-to-right languages, because the eye returns to the same place for every line. Centered text has no shared edge, so it works best for short things: a title, an invitation, a quote."
    ]},
    {h:"One main alignment", body:[
      {key:"Choose one main alignment for a page, and break it only on purpose."},
      "Beginners often mix alignments by accident. A title is centered, a paragraph is on the left, a date is on the right, and a logo floats somewhere else. Each choice may look fine alone, but together they share no lines.",
      {tip:"In the Design Lab, turn on **Grid** and **Snap** above the page. Blocks then jump to the column lines, so lining things up is quick."}
    ]},
    {h:"Optical alignment", body:[
      "Sometimes measuring is not enough. The eye judges some shapes differently from a ruler. Designers then adjust by eye, which is called **[[optical-alignment|optical alignment]]**.",
      {fig:'<svg viewBox="0 0 340 214"><path class="d-soft" d="M10 30 H160 M10 90 H160" stroke-width="1" stroke-dasharray="3 3"/><rect class="d-lup" x="24" y="30" width="60" height="60" stroke-width="0"/><circle class="d-lup" cx="124" cy="60" r="30" stroke-width="0"/><path class="d-soft" d="M180 26 H330 M180 94 H330" stroke-width="1" stroke-dasharray="3 3"/><rect class="d-lup" x="194" y="30" width="60" height="60" stroke-width="0"/><circle class="d-lup" cx="294" cy="60" r="33" stroke-width="0"/><text x="85" y="114" text-anchor="middle" font-weight="bold">Measured</text><text class="s" x="85" y="130" text-anchor="middle">circle looks smaller</text><text x="255" y="114" text-anchor="middle" font-weight="bold">Optical</text><text class="s" x="255" y="130" text-anchor="middle">circle a little bigger</text><circle class="d-panel" cx="85" cy="172" r="26" stroke-width="2"/><path class="d-inkf" d="M76 158 L100 172 L76 186 Z"/><circle class="d-panel" cx="255" cy="172" r="26" stroke-width="2"/><path class="d-inkf" d="M249 158 L273 172 L249 186 Z"/><text class="s" x="85" y="210" text-anchor="middle">box centered: looks left</text><text class="s" x="255" y="210" text-anchor="middle">nudged right: looks centered</text></svg>', alt:"Top: a square and a circle of exactly the same height between two dashed lines; the circle looks smaller. Next to them, the circle is made slightly larger so it goes a little past the lines, and the two now look the same size. Bottom: a play triangle centered in a circle by its bounding box looks too far left; the same triangle nudged right looks centered.", cap:"Two classic optical adjustments: round shapes go a little past the lines, and a triangle is nudged toward its point."},
      "Type designers do this too: round letters like **O** and **S** are drawn a little taller than **H**, so they look the same height. You don’t need to measure these adjustments. Just know that “lined up by the numbers” and “looks lined up” can differ, and trust a careful look at the end."
    ]},
    {h:"Find the edges", body:[
      {h:"Your turn 1"},
      "Count the edges in a real design. Choose a form, a receipt, a printed notice, or a screenshot of an app.",
      {ol:[
        "Photograph it, or take a screenshot.",
        "In ibisPaint X, add a new layer over the photo. Or use a printout and a ruler.",
        "Draw a straight vertical line along every left edge that two or more things share.",
        "Circle every element that lines up with **nothing** else.",
        "Write: how many different left edges are there? How many could you remove by lining things up?"
      ]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Design: a printed sign-up form for a sports club.\nShared left edges: 4 (the title, the labels, the boxes, and the small print).\nThings that line up with nothing: the logo (centered), the date (right), and a note in a box that starts a little in from the labels.\nPlan: move the logo and title to the labels’ edge; move the date under the title; line up the note with the labels. That leaves 2 edges: one for labels and text, one for the boxes.", label:"Model answer to Your turn 1"},
      "Most real designs have more edges than they need. Each extra edge makes the eye restart. Reducing them to two or three is one of the quickest improvements you can make."
    ]},
    {h:"Proximity: near means related", body:[
      "The second principle in this lesson is about distance. **[[proximity-principle|Proximity]]** means that things close together are seen as a group, and things far apart are seen as separate. The eye does this automatically.",
      {fig:'<svg viewBox="0 0 340 142"><rect class="d-panel" x="6" y="8" width="156" height="96" stroke-width="2"/><g class="d-inkf"><circle cx="30" cy="34" r="6"/><circle cx="54" cy="34" r="6"/><circle cx="78" cy="34" r="6"/><circle cx="102" cy="34" r="6"/><circle cx="126" cy="34" r="6"/><circle cx="30" cy="58" r="6"/><circle cx="54" cy="58" r="6"/><circle cx="78" cy="58" r="6"/><circle cx="102" cy="58" r="6"/><circle cx="126" cy="58" r="6"/><circle cx="30" cy="82" r="6"/><circle cx="54" cy="82" r="6"/><circle cx="78" cy="82" r="6"/><circle cx="102" cy="82" r="6"/><circle cx="126" cy="82" r="6"/></g><rect class="d-panel" x="178" y="8" width="156" height="96" stroke-width="2"/><g class="d-inkf"><circle cx="196" cy="34" r="6"/><circle cx="212" cy="34" r="6"/><circle cx="196" cy="58" r="6"/><circle cx="212" cy="58" r="6"/><circle cx="196" cy="82" r="6"/><circle cx="212" cy="82" r="6"/><circle cx="246" cy="34" r="6"/><circle cx="262" cy="34" r="6"/><circle cx="246" cy="58" r="6"/><circle cx="262" cy="58" r="6"/><circle cx="246" cy="82" r="6"/><circle cx="262" cy="82" r="6"/><circle cx="300" cy="34" r="6"/><circle cx="300" cy="58" r="6"/><circle cx="300" cy="82" r="6"/></g><text x="84" y="128" text-anchor="middle" font-weight="bold">Equal gaps: one group</text><text x="256" y="128" text-anchor="middle" font-weight="bold">Unequal gaps: three</text></svg>', alt:"Left: fifteen dots in an even grid, seen as one block. Right: the same fifteen dots, but with wider gaps after the second and fourth columns, so they are seen as three groups of columns.", cap:"Nothing changed but the gaps. The right side reads as three groups."},
      "You already used this idea in lesson 2: small gaps inside groups, bigger gaps between groups. Proximity explains why it works. In lesson 10 you will see that proximity is one of the Gestalt principles of grouping.",
      "Proximity is very practical:",
      {list:[
        "A **caption** belongs right under its photo, not halfway to the next paragraph.",
        "A **form label** must be closer to its own box than to the box above or below.",
        "A **price** belongs next to its dish. If it must be far away, a line of dots leads the eye across.",
        "The **day, time and place** of an event belong together, as one group."
      ]}
    ]},
    {h:"Headings and their text", body:[
      "One spacing rule fixes many documents: **a heading belongs to the text below it**, so it should be closer to that text than to the text above.",
      {fig:'<svg viewBox="0 0 340 196"><rect class="d-panel" x="6" y="8" width="156" height="158" stroke-width="2"/><path class="d-softf" d="M20 22 H146 V27 H20 Z M20 33 H140 V38 H20 Z M20 44 H120 V49 H20 Z"/><rect class="d-inkf" x="20" y="80" width="70" height="10"/><path class="d-softf" d="M20 122 H146 V127 H20 Z M20 133 H140 V138 H20 Z M20 144 H110 V149 H20 Z"/><rect class="d-panel" x="178" y="8" width="156" height="158" stroke-width="2"/><path class="d-softf" d="M192 22 H318 V27 H192 Z M192 33 H312 V38 H192 Z M192 44 H292 V49 H192 Z"/><rect class="d-inkf" x="192" y="94" width="70" height="10"/><path class="d-softf" d="M192 114 H318 V119 H192 Z M192 125 H312 V130 H192 Z M192 136 H282 V141 H192 Z"/><text x="84" y="188" text-anchor="middle" font-weight="bold">A: heading floats</text><text x="256" y="188" text-anchor="middle" font-weight="bold">B: heading joins</text></svg>', alt:"Two text sketches. In A, a dark heading is exactly halfway between the paragraph above and the paragraph below, so it is unclear which it belongs to. In B, the heading has a large gap above and a small gap below, so it clearly belongs to the paragraph under it.", cap:"In B, the heading is clearly the start of the next section."},
      "Many word processors and websites put equal space above and below headings by default. Changing that one setting makes a long document much easier to scan."
    ]},
    {h:"Regroup a menu", body:[
      {h:"Your turn 2"},
      "Feel proximity with your hands. Write these nine items on small pieces of paper, or as separate text layers in ibisPaint X:",
      {ex:"Tea · Coffee · Hot chocolate · Lemon cake · Banana bread · Grilled cheese sandwich · Soup of the day · Hummus wrap · Open 8 a.m. to 4 p.m.", label:"The items"},
      {ol:[
        "Lay them out once with **equal gaps** between all of them, in one column.",
        "Now regroup them: drinks together, cakes together, savory food together, and the opening hours on their own. Use small gaps inside a group and bigger gaps between groups.",
        "Line all of them up on **one left edge**.",
        "Photograph both versions. In which one can a friend find “Soup of the day” faster? **Alone?** Look at each photo at 50% zoom, or after a short break, and count how long it takes you to find it."
      ]},
      "What to notice is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**What to notice in Your turn 2.** In the grouped version, people find an item faster, because they first find the right group, then the item inside it. You didn’t need headings like “Drinks” or boxes or lines: the gaps alone made the groups. Adding small headings would make it even clearer.",
      {list:[
        "If two groups still look like one, make the gap between them bigger, about twice the gap inside a group.",
        "If the opening hours get lost, give them more space, or move them to the top or the bottom where they are separate from the food.",
        "If the items didn’t start on one left edge, the groups look messy even with good spacing. Alignment and proximity work together."
      ]}
    ]},
    {h:"Realign a business card", body:[
      "A business card is small, so every gap and edge shows. The Design Lab opens a messy card for a bicycle repair business. Look at it for a moment before you change anything. The name is centered, the job is set to the right, the address floats in the middle, the email is jammed into the bottom-left corner, and the phone number is alone at the bottom right. Five different typefaces make it worse.",
      "Make sure **Grid** is on, and turn **Snap** on. Select a block and drag it until its left edge is on the first grid line, or type its X. Set each block’s alignment to the same choice (left is easiest).",
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u3-l7-s1", start:"card-messy", textLabel:"Your brief", t:"Your turn 3: realign a business card",
       prompt:"Use alignment and proximity to make Rosa Delgado’s business card clear. The card starts messy. Choose one main alignment, group the name with the job and the contact details together, and leave clear space between the groups. You may add one symbol.",
       text:"**Realign a business card.**\n\nOur practice client, Rosa Delgado, repairs and restores bicycles in her shop, Spoke & Chain. Her card was put together in a hurry: mixed alignments, uneven gaps, text against the edges and five typefaces.\n\n**The words:** Rosa Delgado · Bicycle repair and restoration · Spoke & Chain, 18 Harbor Street · +1 555 0142 · rosa@example.com\n\n**Your job:**\n1. Choose one main alignment (left is easiest) and line every text block up on it.\n2. Make two groups: name and job together; shop, address, phone and email together.\n3. Leave a clear gap between the two groups, bigger than the gaps inside them.\n4. Move everything inside the margins: nothing should touch the card’s edge.\n5. Use one typeface (or two at most) for all the text.\n6. You may add one symbol, such as the bicycle or the wrench, lined up with the text or placed on its own as a third group.\n\nMake sure **Grid** is on, and turn **Snap** on to line things up.",
       rubric:["All text lines up on one main edge","The name and job form one group","The address, phone and email form another group","The gap between groups is clearly bigger than the gaps inside them","Nothing touches the edge of the card, nothing overlaps, and I use one or two typefaces"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Typeface: Inter for everything, in two weights.\nAlignment: every block set to left, with its left edge on the card’s left margin (X 14).\nTop left: “Rosa Delgado” in bold, and right under it, close: “Bicycle repair and restoration” in regular, smaller.\nTop right: the bicycle symbol, in the same dark color as the name, its top lined up with the top of the name.\nBottom left: “Spoke & Chain, 18 Harbor Street”, then “+1 555 0142”, then “rosa@example.com”, all the same small size, with even, small gaps. The last line ends well above the bottom edge.\nMiddle: an empty band between the two groups.", label:"Model answer to Your turn 3"},
      "The card has two groups and one strong left edge. The symbol lines up with the name, so it belongs to the same system. If the phone and email were on the top half, people would have to hunt for them; proximity keeps all the ways to contact Rosa together."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Mixing left, center and right by accident","Choose one main alignment"],["Things that line up with nothing","Snap them to a shared edge or a grid line"],["Equal gaps everywhere","Small gaps inside groups, bigger gaps between them"],["A heading halfway between two paragraphs","Put it closer to the text it introduces"],["A form label as close to the wrong box as to the right one","Put each label right next to its own box"]]}
    ]},
    {h:"Key words", body:[
      {terms:["design-alignment","flush-left","optical-alignment","proximity-principle","design-grid"]},
      "Read more: [section 3.3 of the BCcampus textbook](https://opentextbc.ca/graphicdesign/chapter/3-3-compositional-principles-strategies-for-arranging-things-better/), the parts “Alignment” and “Proximity and the Gestalt Theory of Visual Relationships”."
    ]}
   ],
   try:[
    {id:"d1u3-l7-x1", after:0, type:"mcq", q:"What does alignment do in a design?", options:[
      {t:"It makes every element the same size", why:"Alignment is about where things are, not how big they are."},
      {t:"It lines up edges or centers on shared lines", ok:true, why:"When edges or centers share a line, a layout looks planned."},
      {t:"It puts everything in the exact center of the page", why:"Centering is one kind of alignment, but there are others."},
      {t:"It adds a frame or border around each element", why:"A frame is made of lines or shapes. It isn’t alignment."}
    ]},
    {id:"d1u3-l7-x2", after:2, type:"mcq", q:"A flyer has a centered title, a left-aligned paragraph, a right-aligned date and a logo placed in the middle of the right side. What is the main problem?", options:[
      {t:"Too many alignments, so nothing shares a line", ok:true, why:"Each choice might be fine alone, but together they leave the flyer without any order."},
      {t:"The title should be in capital letters so that people can see it from far away", why:"Capitals might be easier to see, but the parts of the flyer would still be scattered."},
      {t:"The logo should be bigger", why:"The logo’s size isn’t the problem. Look at where things are placed."},
      {t:"Nothing: mixing alignments always looks lively", why:"When alignments are mixed by accident, the flyer looks messy, not lively."}
    ]},
    {id:"d1u3-l7-x3", after:1, type:"mcq", q:"For a long paragraph in English, which alignment usually gives the easiest reading?", options:[
      {t:"Centered", why:"In centered text, each line starts in a different place, so your eye has to search for it."},
      {t:"Flush left", ok:true, why:"Every line starts at the same edge, so your eye finds the next one easily."},
      {t:"Flush right", why:"English is read from left to right. In flush right text, each line starts in a different place."},
      {t:"Each line aligned differently, for interest", why:"If every line is aligned differently, the paragraph is very hard to read."}
    ]},
    {id:"d1u3-l7-x4", after:3, type:"mcq", q:"A play triangle is placed in a round button by centering its box, but it looks too far to the left. What should you do?", options:[
      {t:"Nudge it a little to the right, toward its point", ok:true, why:"This is optical alignment. Most of the triangle’s area is near its flat side, so centering its box makes it look too far left."},
      {t:"Leave it, because the numbers say it is centered", why:"The numbers may be right, but people see the button, and to them it looks wrong."},
      {t:"Make the button square instead of round", why:"In a square button, the triangle would still look off-center."},
      {t:"Replace the triangle with the word “Play”", why:"The triangle is a good symbol for “play”. Only its position looks wrong."}
    ]},
    {id:"d1u3-l7-x5", after:6, type:"mcq", q:"On a paper form, the label “Phone” is exactly halfway between the phone box and the email box. What is the problem?", options:[
      {t:"People can’t tell which box the label belongs to", ok:true, why:"The spacing breaks the rule of proximity. A label must be clearly closer to its own box than to any other."},
      {t:"The label should be in capital letters so that it stands out more clearly from the boxes", why:"Even in capitals, the label would still be halfway between the two boxes."},
      {t:"The boxes should be larger", why:"With larger boxes, people still couldn’t tell where the label belongs."},
      {t:"There is no problem, because people can guess", why:"When people have to guess on a form, they make mistakes."}
    ]},
    {id:"d1u3-l7-x6", after:7, type:"mcq", q:"How should the space around a heading be set?", options:[
      {t:"Equal space above and below it", why:"With equal space, the heading floats between two paragraphs."},
      {t:"More space above it than below it", ok:true, why:"The heading is then close to the text that it introduces."},
      {t:"More space below it than above it", why:"With more space below, the heading looks as if it belonged to the paragraph before it."},
      {t:"No space at all on either side, so the page holds more text", why:"Without any space, people don’t see at once that the line is a heading."}
    ]},
    {id:"d1u3-l7-x7", after:7, type:"spot", q:"Tap the parts of this business card description that break alignment or proximity.", ask:"a problem", parts:[
      "The name and job title are ",{t:"close together at the top left", flag:false, why:"These parts are close together, so they make a good group."},
      ". The phone number is ",{t:"at the top right, away from the email", flag:true, why:"The phone number and the email are both contact details, so they belong together."},
      ". The address ",{t:"starts on the same left edge as the name", flag:false, why:"It’s good when two parts of the card start on the same edge."},
      ", but the email is ",{t:"centered at the bottom", flag:true, why:"The rest of the card is aligned on the left, and a centered line breaks that."},
      ". There is ",{t:"a clear gap between the two groups", flag:false, why:"The clear gap helps people see that there are two groups."},
      "."
    ]},
    {id:"d1u3-l7-x8", after:9, type:"sort", q:"Does each one use proximity well or badly?", buckets:["Well","Badly"], items:[
      {t:"A caption right under its photo", b:0, why:"The caption is close to its photo, so it’s clear that they belong together."},
      {t:"An event’s date in one corner and its time in another", b:1, why:"The date and the time belong together, but here they’re in different corners."},
      {t:"Phone and email in one block", b:0, why:"All the contact details are in one place, so they’re easy to find."},
      {t:"Every item on a long menu the same distance apart", b:1, why:"If all the gaps are equal, people can’t see which dishes form a group."},
      {t:"The ingredients of a recipe in one list", b:0, why:"The ingredients belong together, and one list shows them as a group."},
      {t:"A price at the far side of the page with nothing leading to it", b:1, why:"The price is far from its dish. A line of dots between them would help."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Fix your headings", how:["Open a document you wrote with headings.","Change the spacing so each heading has more space above than below. Compare before and after."]},
     {t:"One edge", how:["Redo a notice, slide or social post so that everything starts on one left edge.","Group related facts with space instead of lines or boxes."]},
     {t:"Reflect", how:["Which was harder for you: alignment or proximity? Why?"]}
   ], proof:"A photo with a design’s edges marked, a regrouped menu, and a saved business card."},
   read:[{book:"gdppf", where:"Chapter 3, Section 3.3 “Compositional Principles — Strategies for Arranging Things Better”", note:"Optional. Read the parts “Alignment” and “Proximity and the Gestalt Theory of Visual Relationships”."}],
   sources:[
     {t:"Graphic Design and Print Production Fundamentals, 3.3 Compositional Principles (BCcampus, CC BY 4.0)", url:"https://opentextbc.ca/graphicdesign/chapter/3-3-compositional-principles-strategies-for-arranging-things-better/"}
   ]
  },
  /* ===================== LESSON 8 · Repetition, rhythm and unity ===================== */
  {id:"d1u3-l8", title:"Repetition, rhythm and unity", minutes:80,
   hook:{q:"You see a bus stop sign, a schedule and a ticket machine in a city you don’t know. How can you tell at once that they belong to the same transit company?", options:["They repeat the same colors, typeface and shapes","They are all made of metal","They are all near each other"], answer:0,
     reveal:"**They repeat the same colors, typeface and shapes.** Repetition ties separate things into one family, so people recognize it and trust it. Repeat with timing and you get **rhythm**. Get the mix of sameness and difference right and you get **unity**. This lesson shows all three."},
   goals:[
     "Use repetition to connect the parts of a design or a set of designs",
     "Make regular, alternating, progressive and flowing rhythm",
     "Balance unity and variety, avoiding both monotony and chaos",
     "Build a repeatable template for a series of social posts in the Design Lab"
   ],
   learn:[
    {h:"Repeat to connect", body:[
      {lead:"When something appears again and again, the eye connects every appearance. Designers use this on purpose."},
      "**[[design-repetition|Repetition]]** means using the same color, typeface, shape, size, spacing or alignment more than once. It makes a page feel planned, and it makes a set of pages feel like a family.",
      {fig:'<svg viewBox="0 0 340 196"><rect class="d-panel" x="6" y="8" width="104" height="62" rx="2" stroke-width="2"/><rect class="d-inkf" x="14" y="16" width="60" height="9"/><rect class="d-lup" x="14" y="34" width="40" height="28" stroke-width="0"/><rect class="d-panel" x="118" y="8" width="104" height="62" rx="12" stroke-width="2"/><rect class="d-rose" x="140" y="18" width="60" height="12" stroke-width="0"/><circle class="d-gold" cx="200" cy="50" r="14" stroke-width="0"/><rect class="d-panel" x="230" y="8" width="104" height="62" rx="2" stroke-width="2"/><rect class="d-softf" x="262" y="52" width="62" height="10"/><path class="d-sage" d="M240 20 L262 44 L284 20 Z" stroke-width="0"/><rect class="d-panel" x="6" y="104" width="104" height="62" rx="6" stroke-width="2"/><rect class="d-inkf" x="14" y="112" width="60" height="9"/><rect class="d-lup" x="14" y="128" width="88" height="6" stroke-width="0"/><circle class="d-rose" cx="94" cy="152" r="8" stroke-width="0"/><rect class="d-panel" x="118" y="104" width="104" height="62" rx="6" stroke-width="2"/><rect class="d-inkf" x="126" y="112" width="48" height="9"/><rect class="d-lup" x="126" y="128" width="88" height="6" stroke-width="0"/><circle class="d-rose" cx="206" cy="152" r="8" stroke-width="0"/><rect class="d-panel" x="230" y="104" width="104" height="62" rx="6" stroke-width="2"/><rect class="d-inkf" x="238" y="112" width="70" height="9"/><rect class="d-lup" x="238" y="128" width="88" height="6" stroke-width="0"/><circle class="d-rose" cx="318" cy="152" r="8" stroke-width="0"/><text x="170" y="90" text-anchor="middle" font-weight="bold">A: each slide different</text><text x="170" y="188" text-anchor="middle" font-weight="bold">B: one system, repeated</text></svg>', alt:"Two rows of three small slides. In row A, every slide has a different corner shape, title position, color and shape, so they look unrelated. In row B, every slide has the same rounded corners, a dark title at the top left, a colored bar under it and a small round dot at the bottom right; only the title length changes.", cap:"Row B repeats the same layout, colors and shapes, so the three slides belong together."},
      "Repetition is what makes a [[design-system|design system]], which you met in Unit 2, work: the same buttons, colors and spacing on every screen. It also helps people learn. Once they know what a blue underlined word does, they know it everywhere."
    ]},
    {h:"Rhythm", body:[
      "**[[visual-rhythm|Rhythm]]** is repetition with timing: the spacing between repeated things, like beats in music. Changing the spacing or the size changes the feeling.",
      {fig:'<svg viewBox="0 0 340 196"><text x="6" y="34" font-weight="bold">Regular</text><g class="d-lup"><rect x="116" y="18" width="20" height="20" stroke-width="0"/><rect x="160" y="18" width="20" height="20" stroke-width="0"/><rect x="204" y="18" width="20" height="20" stroke-width="0"/><rect x="248" y="18" width="20" height="20" stroke-width="0"/><rect x="292" y="18" width="20" height="20" stroke-width="0"/></g><text x="6" y="80" font-weight="bold">Alternating</text><circle class="d-rose" cx="126" cy="74" r="10" stroke-width="0"/><rect class="d-gold" x="160" y="64" width="20" height="20" stroke-width="0"/><circle class="d-rose" cx="214" cy="74" r="10" stroke-width="0"/><rect class="d-gold" x="248" y="64" width="20" height="20" stroke-width="0"/><circle class="d-rose" cx="302" cy="74" r="10" stroke-width="0"/><text x="6" y="126" font-weight="bold">Progressive</text><g class="d-sage"><circle cx="122" cy="120" r="4" stroke-width="0"/><circle cx="148" cy="120" r="7" stroke-width="0"/><circle cx="182" cy="120" r="10" stroke-width="0"/><circle cx="224" cy="120" r="13" stroke-width="0"/><circle cx="276" cy="120" r="17" stroke-width="0"/></g><text x="6" y="174" font-weight="bold">Flowing</text><g class="d-inkf"><circle cx="118" cy="176" r="5"/><circle cx="140" cy="164" r="5"/><circle cx="162" cy="158" r="5"/><circle cx="184" cy="164" r="5"/><circle cx="206" cy="176" r="5"/><circle cx="228" cy="182" r="5"/><circle cx="250" cy="176" r="5"/><circle cx="272" cy="164" r="5"/><circle cx="294" cy="158" r="5"/><circle cx="316" cy="164" r="5"/></g></svg>', alt:"Four rows. Regular: five equal squares with equal gaps. Alternating: circle, square, circle, square, circle. Progressive: five circles growing from small to large. Flowing: ten dots following a gentle wave.", cap:"Four kinds of rhythm, made from simple shapes."},
      {list:[
        "**Regular:** the same element at the same spacing. Calm and steady, like a fence or a list.",
        "**Alternating:** two elements take turns. Lively but orderly, like a striped awning.",
        "**Progressive:** each step grows or shrinks. It suggests movement, growth or distance.",
        "**Flowing:** the repeats follow a curve. It feels natural, like waves or wind."
      ]},
      "Textile traditions are full of rhythm. In **kente** cloth from Ghana, narrow woven strips with blocks of pattern are sewn side by side, so the blocks form a rhythm across the whole cloth. Stamped [[adinkra|adinkra]] cloth repeats symbols in a grid. [[islamic-geometric-pattern|Islamic geometric patterns]] repeat one star or rosette across a whole wall."
    ]},
    {h:"Four rhythms from one shape", body:[
      {h:"Your turn 1"},
      "Make four rhythms with one simple shape. Use paper and a pen, a potato or eraser stamp, or ibisPaint X (copy and paste one shape on a layer).",
      {ol:[
        "Choose one shape: a small circle, a leaf, a triangle or a short line.",
        "Make four rows across your page: **regular**, **alternating** (use two sizes or two colors of the same shape), **progressive** and **flowing**.",
        "Under each row, write one word for its feeling.",
        "Photograph the page."
      ]},
      "What to notice is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**What to notice in Your turn 1.**",
      {list:[
        "**Regular** rows often feel calm, steady or strict.",
        "**Alternating** rows feel lively or playful, but still ordered.",
        "**Progressive** rows seem to move toward the bigger end, or away into the distance.",
        "**Flowing** rows feel natural and relaxed."
      ]},
      "If two rows feel the same, the change was probably too small. As with contrast in lesson 5, make the difference clear: a progressive row should grow a lot from start to end, and a flowing row should curve clearly."
    ]},
    {h:"Unity and variety", body:[
      "**[[design-unity|Unity]]** is the feeling that every part of a design belongs together. **[[design-variety|Variety]]** is the amount of difference that keeps it interesting. Good designs need both.",
      {fig:'<svg viewBox="0 0 340 162"><rect class="d-panel" x="6" y="8" width="104" height="104" stroke-width="2"/><g class="d-lup"><rect x="20" y="22" width="18" height="18" stroke-width="0"/><rect x="49" y="22" width="18" height="18" stroke-width="0"/><rect x="78" y="22" width="18" height="18" stroke-width="0"/><rect x="20" y="51" width="18" height="18" stroke-width="0"/><rect x="49" y="51" width="18" height="18" stroke-width="0"/><rect x="78" y="51" width="18" height="18" stroke-width="0"/><rect x="20" y="80" width="18" height="18" stroke-width="0"/><rect x="49" y="80" width="18" height="18" stroke-width="0"/><rect x="78" y="80" width="18" height="18" stroke-width="0"/></g><rect class="d-panel" x="118" y="8" width="104" height="104" stroke-width="2"/><circle class="d-rose" cx="140" cy="30" r="12" stroke-width="0"/><path class="d-gold" d="M168 70 L190 22 L204 64 Z" stroke-width="0"/><rect class="d-sage" x="128" y="62" width="30" height="16" transform="rotate(-20 143 70)" stroke-width="0"/><path class="d-ink" d="M170 98 C186 76 200 110 214 86" stroke-width="3"/><rect class="d-inkf" x="130" y="90" width="12" height="12"/><circle class="d-lup" cx="206" cy="30" r="6" stroke-width="0"/><rect class="d-panel" x="230" y="8" width="104" height="104" stroke-width="2"/><g class="d-lup"><circle cx="256" cy="34" r="16" stroke-width="0"/><circle cx="296" cy="30" r="9" stroke-width="0"/><circle cx="318" cy="52" r="6" stroke-width="0"/><circle cx="252" cy="82" r="8" stroke-width="0"/><circle cx="286" cy="84" r="12" stroke-width="0"/></g><circle class="d-rose" cx="316" cy="90" r="9" stroke-width="0"/><text x="58" y="134" text-anchor="middle" font-weight="bold">Monotony</text><text class="s" x="58" y="152" text-anchor="middle">all the same</text><text x="170" y="134" text-anchor="middle" font-weight="bold">Chaos</text><text class="s" x="170" y="152" text-anchor="middle">nothing shared</text><text x="282" y="134" text-anchor="middle" font-weight="bold">Unity + variety</text><text class="s" x="282" y="152" text-anchor="middle">one family, varied</text></svg>', alt:"Three panels. Monotony: nine identical squares in a grid. Chaos: a circle, a triangle, a tilted rectangle, a wavy line, a dark square and a dot, all different colors and sizes. Unity with variety: circles of five different sizes in one color, plus one circle in an accent color.", cap:"Too little difference is dull; too much is chaotic. Unity with variety repeats one idea and varies it."},
      "Think of a choir. If everyone sings the same note, it is dull. If everyone sings a different song, it is noise. A good choir sings one song in several voices."
    ]},
    {h:"How to build unity", body:[
      "Practical ways to make a design, or a set of designs, feel unified:",
      {list:[
        "Use one or two typeface families, and the same sizes for the same job.",
        "Use a small palette: one main color, one or two accents.",
        "Repeat one kind of shape or corner: all rounded, or all sharp.",
        "Keep margins and gaps the same from page to page.",
        "Use one alignment and, if you can, one grid.",
        "Give photos or drawings one consistent style."
      ]},
      "Then use variety where it helps: different sizes, a different photo, an accent color in one place. **Breaking** a repetition is also a strong way to emphasize something. In a row of gray icons, the one orange icon is noticed at once. Apps use this, usually with a bold label or a bar as well, to show which page you are on.",
      {key:"Repeat to unify, vary to keep interest, break the pattern once to point at something."}
    ]},
    {h:"Find the system", body:[
      {h:"Your turn 2"},
      "Investigate a real visual system. Choose three things from one organization. For example: three screens of one app, a café’s menu, cup and bag, or three signs in one station.",
      {ol:[
        "Photograph or screenshot all three.",
        "List what **repeats**: colors, typefaces, shapes, corners, spacing, image style, the position of the logo.",
        "List what **changes** from one to the next.",
        "Find one thing that **breaks** the system. Is it on purpose (emphasis) or a mistake?"
      ]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Three things: a bakery’s paper bag, its price board and its loyalty card.\nRepeats: dark brown and cream colors; one rounded sans-serif typeface; a small wheat symbol; lots of cream space; the name always at the top.\nChanges: the size of the name; the bag has a large wheat pattern, the card a small one.\nBreaks: the price board has a red “Today’s special” sticker. On purpose: it is the one thing that should stand out, and it changes each day.", label:"Model answer to Your turn 2"},
      "Most organizations repeat three to five things very strictly and let the rest vary. If you found many breaks that seem accidental, such as a different typeface on one sign, you found a weak system. Note it when you critique work, including your own."
    ]},
    {h:"A series of three posts", body:[
      "A series is where repetition matters most. The Design Lab opens a square post for a repair café. Turn it into a template you can reuse every week. Tap **☆ Save version** after each post and name it in the version list (*Week 1*, *Week 2*, *Week 3*); the lab keeps your versions for this task, each with a small picture.",
      {tip:"**To change the band’s color,** select the picture at the top. Under **Pattern colors**, tap **Custom** and choose two shades of the week’s color. Or delete the picture and draw a ＋ Shape box in its place, then change the box’s color each week. Also check the orange line at the bottom: select it and read its contrast under Color. It starts below 4.5:1, so make it darker."},
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u3-l8-s1", start:"social-square", textLabel:"Your brief", t:"Your turn 3: a series of three posts",
       prompt:"Turn the repair café post into a weekly template, then make three posts with it. Keep the layout, typeface, sizes and colors the same, and change only the week’s topic, its symbol and one accent. Save each post as a version.",
       text:"**A series of three posts.**\n\nOur practice client, the Repair Café, posts every week about what volunteers can fix.\n\n**Every post keeps:** Repair Café · Sunday · 1 to 4 p.m. · Library hall\n\n**Week 1:** “This week: lamps and radios”, with the light bulb symbol.\n**Week 2:** “This week: bicycles”, with the bicycle symbol.\n**Week 3:** “This week: clothes and bags”, with the shopping bag symbol.\n\n**Your job:**\n1. Design week 1. Decide where the title, the topic, the symbol and the facts go, and keep that layout for all three.\n2. Use **＋ Symbol** for the symbol, in the same size and position every week.\n3. Change only the topic line, the symbol, and one accent color if you like (for example the band: select the picture, and under **Pattern colors** tap **Custom**).\n4. Tap **☆ Save version** after each week, and name it *Week 1*, *Week 2* or *Week 3*.\n5. Compare: under one version, choose **Compare with…** and pick another. Do they look like one family? For all three at once, look at the small pictures in the version list, or tap **Export PNG** for each week and view them together in your phone’s gallery.",
       rubric:["All three posts use the same layout, typeface and sizes","The title and facts stay in the same places every week","The symbol is the same size and in the same place every week","Only the topic, the symbol and at most one accent color change","I saved all three posts as versions"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Template: cream background. A wide color band across the top half, with a large white symbol in a circle on the right of the band. “Repair Café” in bold, dark, below the band on the left. Under it: “This week: …” in a medium size. At the bottom: “Sunday · 1 to 4 p.m. · Library hall” in bold dark teal (#1D3B3A), which passes 4.5:1 on cream.\nThe band is the starting picture with Pattern colors set to Custom: two shades of one color.\nWeek 1: band in teals, light bulb symbol.\nWeek 2: band in oranges, bicycle symbol.\nWeek 3: band in deep greens, shopping bag symbol.\nEverything else is identical.", label:"Model answer to Your turn 3"},
      "Seen together, in the version list or in your gallery, the three posts are clearly one family. A follower can recognize the series before reading a word. The changing band color and symbol give variety, and a regular rhythm across the weeks."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Changing fonts, colors and layout on every page","Repeat a few things strictly; vary the rest"],["Repeating everything with no variation","Vary size, image or one accent to keep interest"],["Breaking a repetition by accident","Break it only to point at something"],["Rhythm changes that are too small to notice","Make the steps of a progression or the curve of a flow clear"],["Thinking a template means nothing can ever change","Use it as a starting point; change content, not the system"]]}
    ]},
    {h:"Key words", body:[
      {terms:["design-repetition","visual-rhythm","design-unity","design-variety","design-system"]},
      "Read more: [section 3.3 of the BCcampus textbook](https://opentextbc.ca/graphicdesign/chapter/3-3-compositional-principles-strategies-for-arranging-things-better/), the parts “Rhythm” and “Repetition”."
    ]}
   ],
   try:[
    {id:"d1u3-l8-x1", after:0, type:"mcq", q:"Why does a transit company use the same colors, typeface and shapes on every sign?", options:[
      {t:"To save money on paint", why:"Saving money isn’t the main reason. Think about what the signs do for passengers."},
      {t:"So people recognize every sign as part of one system", ok:true, why:"When signs repeat the same look, people see that they belong together, and they learn the system faster."},
      {t:"Because laws require every sign in the world to look the same", why:"There’s no such law. Sign systems differ between companies and countries."},
      {t:"So the signs are harder to copy", why:"The company repeats its design to help passengers, not to stop people from copying the signs."}
    ]},
    {id:"d1u3-l8-x2", after:1, type:"match", q:"Match each rhythm to an example.", pairs:[
      ["Regular","Fence posts the same distance apart","The same post repeats, and the space between the posts never changes."],
      ["Alternating","A striped awning in two colors","The two colors take turns across the awning."],
      ["Progressive","Circles that grow from small to large across a poster","Each circle is bigger than the one before it."],
      ["Flowing","Dots that follow the curve of a wave","The dots repeat along the curve of the wave."]
    ]},
    {id:"d1u3-l8-x3", after:1, type:"mcq", q:"In kente cloth, narrow woven strips with blocks of pattern are sewn side by side. Which principles does this show most clearly?", options:[
      {t:"Repetition and rhythm", ok:true, why:"The blocks of pattern repeat from strip to strip, and that creates a rhythm over the whole cloth."},
      {t:"Figure–ground reversal, like a vase that can also be seen as two faces", why:"Kente isn’t mainly about figure and ground trading places. Look at what happens from strip to strip."},
      {t:"Radial balance", why:"In kente, the pattern runs in strips. It doesn’t spread out from a center."},
      {t:"Optical alignment", why:"Optical alignment means moving something a little until it looks right to the eye."}
    ]},
    {id:"d1u3-l8-x4", after:4, type:"mcq", q:"Which description fits “unity with variety”?", options:[
      {t:"Nine identical squares in a grid", why:"Nine identical squares have unity but no variety, so the result is monotony."},
      {t:"Circles of several sizes in one color, with one accent", ok:true, why:"All the circles belong to one family, their sizes vary, and one accent breaks the pattern."},
      {t:"A circle, a triangle, a wavy line and a star, each in a different color and at a different angle", why:"These four shapes have nothing in common, so together they look chaotic."},
      {t:"A blank page", why:"A blank page has nothing on it, so you can’t judge its unity or its variety."}
    ]},
    {id:"d1u3-l8-x5", after:5, type:"sort", q:"Does each choice help a slide deck feel unified, or break its unity?", buckets:["Helps unity","Breaks unity"], items:[
      {t:"The same typeface for every heading", b:0, why:"When every heading has the same typeface, the slides look like one family."},
      {t:"A new color for each slide’s title", b:1, why:"If the title color changes on each slide, the slides have one less thing in common."},
      {t:"The same margins on every slide", b:0, why:"The margins are repeated on every slide too, and that holds the deck together."},
      {t:"Photos in three different filter styles", b:1, why:"With three filter styles, the photos look as if they came from different sources."},
      {t:"Rounded corners on every box and button", b:0, why:"The rounded corners are a small detail, but they repeat everywhere and tie the slides together."},
      {t:"Five different typefaces", b:1, why:"A deck with five typefaces looks chaotic."}
    ]},
    {id:"d1u3-l8-x6", after:5, type:"mcq", q:"In an app’s menu bar, four icons are gray and one is orange, showing the page you are on. Which idea is this?", options:[
      {t:"Breaking a repetition to emphasize one item", ok:true, why:"Four icons repeat the same gray, so the single orange one stands out."},
      {t:"Radial balance", why:"The icons are in a row. They aren’t arranged around a center."},
      {t:"Progressive rhythm", why:"Nothing grows or shrinks from one icon to the next."},
      {t:"A mistake in the design system that should be fixed in the next update", why:"The orange icon is there on purpose. Many apps use this signal."}
    ]},
    {id:"d1u3-l8-x7", after:7, type:"mcq", q:"While studying a café’s cup, bag and menu, you find that the menu uses a different typeface from everything else, for no clear reason. What is the most useful way to describe this?", options:[
      {t:"An accidental break that weakens the system", ok:true, why:"The different typeface doesn’t point to anything. It only breaks the repetition."},
      {t:"A clever use of emphasis", why:"Emphasis would point to something important, and the menu’s typeface doesn’t."},
      {t:"Proof that the café has no design at all, so the cup and bag must be accidents too", why:"The cup and the bag clearly share a system, and one break doesn’t erase it."},
      {t:"Progressive rhythm", why:"Rhythm comes from repeated elements and spacing. One odd typeface doesn’t make a rhythm."}
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"A personal template", how:["Choose something you make often: a weekly message, a slide, a label.","Decide three things that will always repeat, such as one typeface, one color and one layout. Use them next time."]},
     {t:"Rhythm spotting", how:["Find one example each of regular, alternating, progressive and flowing rhythm around you: buildings, fabric, plants, stairs.","Photograph and label them."]},
     {t:"Reflect", how:["Which do you lean toward: too much sameness, or too much variety?"]}
   ], proof:"A page of four rhythms, notes on a real visual system, and three repair café posts saved as versions in the Design Lab."},
   read:[{book:"gdppf", where:"Chapter 3, Section 3.3 “Compositional Principles — Strategies for Arranging Things Better”", note:"Optional. Read the parts “Rhythm” and “Repetition”."}],
   sources:[
     {t:"Graphic Design and Print Production Fundamentals, 3.3 Compositional Principles (BCcampus, CC BY 4.0)", url:"https://opentextbc.ca/graphicdesign/chapter/3-3-compositional-principles-strategies-for-arranging-things-better/"}
   ]
  },
  /* ===================== LESSON 9 · Scale ===================== */
  {id:"d1u3-l9", title:"Scale", minutes:70,
   hook:{q:"A photo shows a tall, plain tree on an empty hill. Then a tiny person is added at the bottom of the trunk. What changes for most viewers?", options:["The tree suddenly looks enormous","Nothing, because the tree is the same size in the photo","The person becomes the main subject and the tree disappears"], answer:0,
     reveal:"**The tree suddenly looks enormous.** We judge size by comparing things with something we know, and we all know how big a person is. Designers use this all the time. This lesson is about **scale**: how big things are compared with each other and with the viewer, and how to use it for drama, clarity and honesty."},
   goals:[
     "Explain scale and proportion, and how scale contrast creates drama and depth",
     "Use a known object to show size, and design for the real size and viewing distance",
     "Calculate a simple size scale using a ratio",
     "Avoid misleading scale in pictures and pictograms, and use dramatic scale in a poster"
   ],
   learn:[
    {h:"Big and small", body:[
      {lead:"Size on its own means little. What matters is how big something is compared with everything around it."},
      "**[[design-scale|Scale]]** is the size of an element compared with other elements, with the page, and with the viewer. **[[proportion|Proportion]]** is the size relationship between the parts of one whole: how wide a title is compared with the page, or how tall a head is compared with a body.",
      {fig:'<svg viewBox="0 0 340 176"><rect class="d-panel" x="6" y="8" width="156" height="136" stroke-width="2"/><circle class="d-rose" cx="54" cy="76" r="26" stroke-width="0"/><rect class="d-lup" x="92" y="50" width="52" height="52" stroke-width="0"/><rect class="d-panel" x="178" y="8" width="156" height="136" stroke-width="2"/><path class="d-rose" d="M207.5 8 A70 70 0 1 0 296.5 8 Z" stroke-width="0"/><rect class="d-lup" x="306" y="118" width="14" height="14" stroke-width="0"/><text x="84" y="166" text-anchor="middle" font-weight="bold">Similar sizes: flat</text><text x="256" y="166" text-anchor="middle" font-weight="bold">Big contrast: drama</text></svg>', alt:"Two panels with a circle and a square. In the left panel, the circle and the square are about the same size, side by side, and the picture feels flat. In the right panel, the circle is huge and runs past the top edge, and a tiny square is in the bottom right corner. The picture feels dramatic and deep.", cap:"The same two shapes. Strong scale contrast adds drama and a sense of depth."},
      "When things are about the same size, the eye has no reason to choose, and the design feels flat. When one thing is much bigger, it becomes the focal point, and the small things seem farther away. A big shape that runs off the edge of the page also feels even bigger, because the eye imagines the part it can’t see."
    ]},
    {h:"Scale tells a story", body:[
      "People judge size by comparing with things they know. A person, a hand, a coin, a door or a car works as a **[[scale-reference|scale reference]]**.",
      {fig:'<svg viewBox="0 0 340 176"><rect class="d-panel" x="6" y="8" width="156" height="136" stroke-width="2"/><path class="d-sage" d="M84 22 C110 26 124 50 116 72 C130 86 120 110 96 108 H72 C48 110 38 86 52 72 C44 50 58 26 84 22 Z" stroke-width="0"/><rect class="d-inkf" x="78" y="104" width="12" height="32"/><path class="d-soft" d="M6 136 H162" stroke-width="2"/><rect class="d-panel" x="178" y="8" width="156" height="136" stroke-width="2"/><path class="d-sage" d="M256 22 C282 26 296 50 288 72 C302 86 292 110 268 108 H244 C220 110 210 86 224 72 C216 50 230 26 256 22 Z" stroke-width="0"/><rect class="d-inkf" x="250" y="104" width="12" height="32"/><path class="d-soft" d="M178 136 H334" stroke-width="2"/><circle class="d-inkf" cx="274" cy="124" r="2"/><path class="d-ink" d="M274 126 V132 M274 132 L272 136 M274 132 L276 136" stroke-width="1.2"/><text x="84" y="166" text-anchor="middle" font-weight="bold">How big is it?</text><text x="256" y="166" text-anchor="middle" font-weight="bold">Now we know</text></svg>', alt:"Two identical drawings of a round tree on flat ground. In the left one, nothing else is shown, so its size is unclear. In the right one, a tiny stick figure stands beside the trunk, and the tree now reads as very large.", cap:"A scale reference: one small person makes the tree huge."},
      "Designers use scale to tell stories:",
      {list:[
        "**Huge** suggests important, powerful, close or loud.",
        "**Tiny** suggests far away, delicate, precious or quiet.",
        "**Unexpected** scale surprises: a strawberry as big as a bus, a person standing on a teacup. Surrealist artists and many advertisements use this to make people look twice."
      ]},
      "Unexpected scale is memorable, but it must still make sense for the message. A giant strawberry suits a fruit festival. It doesn’t suit a notice about a water outage."
    ]},
    {h:"Design for the real size", body:[
      "The same design is seen at very different sizes: an app icon on a phone, a poster across a room, a sign across a road. What works at one size may fail at another.",
      {list:[
        "**Fine details disappear when small.** Thin lines and small text in a logo vanish on a phone icon.",
        "**Big things need fewer words.** People pass a billboard in seconds, so it carries a few large words.",
        "**Distance changes everything.** A title that is huge on your screen may be too small on a poster read from a few steps away."
      ]},
      "So check your design at its **real size**. In the Design Lab, the zoom row under the page (**Zoom − 100% + Fit**) shows the page at full size, or fits it to your screen. Better still, print it at its real size, or hold your phone at the distance people will read from.",
      {tip:"For print, a rough check: stand as far from your printed poster as people will, and see if you can read the title and the key facts."}
    ]},
    {h:"Change one size", body:[
      {h:"Your turn 1"},
      "See what scale does to a simple composition. Use paper, or ibisPaint X.",
      {ol:[
        "Draw three small rectangles, the shape of a poster.",
        "In each, draw the same three things: a circle (a sun or a ball), a small figure of a person, and a block of lines for a title.",
        "**Version A:** make all three about the same size.",
        "**Version B:** make the circle enormous, running off the page, and the person tiny.",
        "**Version C:** make the person large in the front and the circle tiny and far away, high in the sky.",
        "For each version, write one word for the feeling."
      ]},
      "What to notice is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      "**What to notice in Your turn 1.**",
      {list:[
        "**A** usually feels flat and undecided, like a list of items. Nothing leads.",
        "**B** feels dramatic: the circle is powerful, close, maybe hot, and the person feels small, alone or brave.",
        "**C** feels personal: the person is the subject, and the tiny sun suggests distance and space behind them."
      ]},
      "Notice that you changed nothing except size, and the story changed each time. Size is one of the strongest kinds of contrast you have."
    ]},
    {h:"Steps of size", body:[
      "A design often has several sizes, for example three levels of text. The steps between them can follow a **ratio**: each size is the one below it times the same number.",
      {ex:"Body text: 16 px\nRatio: 1.5\nStep 1: 16 × 1.5 = 24 px (subtitle)\nStep 2: 24 × 1.5 = 36 px (title)\n\nWith a ratio of 1.25 instead:\n16 × 1.25 = 20 px, then 20 × 1.25 = 25 px", label:"Example: a size scale"},
      "A bigger ratio gives bolder, more dramatic steps, which suit posters. A smaller one gives gentle steps, which suit long documents and apps. The Design Lab’s Type Studio has a **Hierarchy** section that builds these scales for you, with ratios from 1.2 to 1.618.",
      {warn:"You may read that 1.618, the golden ratio, is the one “perfect” ratio. As Unit 2 showed, many claims about the golden ratio don’t survive careful measurement. It is one possible ratio among many. Choose the steps that make your levels clearly different for your job."},
      "Proportion matters beyond type too. Think of a photo that fills half a page, a title that spans the full width, or a margin a quarter of the page wide. These relationships set the feeling of the whole."
    ]},
    {h:"Honest scale", body:[
      "Scale can mislead. In pictures that show amounts, such as pictogram charts, the eye judges the **area** of a shape, not just its height.",
      {fig:'<svg viewBox="0 0 340 214"><rect class="d-panel" x="6" y="8" width="156" height="166" stroke-width="2"/><circle class="d-gold" cx="44" cy="126" r="20" stroke-width="2"/><circle class="d-gold" cx="110" cy="118" r="28.3" stroke-width="2"/><text class="s" x="44" y="166" text-anchor="middle">10</text><text class="s" x="110" y="166" text-anchor="middle">20</text><rect class="d-panel" x="178" y="8" width="156" height="166" stroke-width="2"/><circle class="d-gold" cx="210" cy="126" r="20" stroke-width="2"/><circle class="d-gold" cx="282" cy="106" r="40" stroke-width="2"/><text class="s" x="210" y="166" text-anchor="middle">10</text><text class="s" x="282" y="166" text-anchor="middle">20</text><text x="84" y="196" text-anchor="middle" font-weight="bold">Honest: area doubles</text><text x="256" y="196" text-anchor="middle" font-weight="bold">Misleading: width doubles</text></svg>', alt:"Two panels comparing a value of 10 with a value of 20 using coins. On the left, the coin for 20 has twice the area of the coin for 10, so it looks about twice as big. On the right, the coin for 20 is twice as wide and twice as tall, so its area is four times larger and it looks far more than double.", cap:"Twenty is twice ten. On the right, doubling the width also doubles the height, so the area becomes four times bigger."},
      "If a value doubles and you double a picture’s width **and** height, its area becomes four times bigger, and readers see “four times more”. The Data Literacy track calls the rule to follow the [[proportional-ink|principle of proportional ink]]: the amount of ink must match the amount it shows. For honest charts, bars of equal width are safer than growing pictures.",
      {key:"Use scale for drama in pictures, and for honesty in numbers."}
    ]},
    {h:"Calculate a scale", body:[
      {h:"Your turn 2"},
      "Plan the text sizes for a poster with a size scale. In your notes:",
      {ol:[
        "Start with small text of **12 pt** and a ratio of **1.5**. Calculate three steps up.",
        "Do the same with a ratio of **1.25**.",
        "Which scale would you choose for a bold festival poster, and which for a calm museum guide? Write one reason each.",
        "Check: in the 1.5 scale, is the largest size more than three times the smallest?"
      ]},
      "The answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Ratio 1.5: 12, 18, 27 and 40.5 pt\nRatio 1.25: 12, 15, 18.75 and about 23.4 pt\n\nCheck: 40.5 ÷ 12 = 3.375, so yes, more than three times.", label:"Answers to Your turn 2"},
      "The 1.5 scale suits a festival poster, with bold steps that work from a distance. The 1.25 scale suits a museum guide, which people read up close and where calm matters more than drama. If you got 18, 24 and 30 for the first scale, you **added** 6 each time instead of **multiplying** by 1.5. A ratio multiplies, so the steps grow as the sizes grow. In practice you round to easy numbers, such as 40 instead of 40.5."
    ]},
    {h:"Scale for drama", body:[
      "Now use one dramatic change of scale in the Design Lab. A symbol can be resized like a shape: select it and drag a corner handle. Let it run off the edge of the page if you like.",
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u3-l9-s1", start:"poster-blank", textLabel:"Your brief", t:"Your turn 3: scale for drama",
       prompt:"Make a poster for a small-plants fair where scale is the main idea: one leaf or plant symbol huge, running off the page, and everything else small and calm. Keep the facts readable at 100% zoom.",
       text:"**Scale for drama.**\n\nPicture the Tiny Plants Fair, which sells cactus, moss, succulents and miniature gardens.\n\n**Must include:** Tiny Plants Fair · Cactus, moss, succulents and miniature gardens · Sunday, May 3 · 10 a.m.–3 p.m. · Glasshouse Hall, Botanic Gardens · Free entry\n\n**Scale rules:**\n1. One element is huge: the leaf, flower or tree symbol, at least four times bigger than anything else, running off at least one edge.\n2. The title is the second biggest thing.\n3. Everything else is small, grouped, and in calm colors.\n4. Use a size scale for the text (for example ratio 1.5).\n5. Check at **100%** zoom: can you still read the smallest text comfortably?\n\n**The idea:** a huge plant for a fair about tiny plants is unexpected scale. Make it feel playful.",
       rubric:["One element is at least four times bigger than anything else","The huge element runs off at least one edge of the page","The title is clearly the second biggest thing","The text sizes follow clear steps","At 100% zoom, the smallest text is comfortable to read"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Background: pale cream.\nA huge green leaf symbol, about two thirds of the page wide, cut off by the right and top edges.\nLeft side, lower half: “Tiny Plants Fair” in bold, 40 pt, on two lines.\nBelow it, 18 pt: “Cactus, moss, succulents and miniature gardens”.\nBottom left, 12 pt, grouped: “Sunday, May 3 · 10 a.m.–3 p.m.”, “Glasshouse Hall, Botanic Gardens”, “Free entry”.\nOne very small leaf symbol, the size of the small text, next to the date: a tiny joke that contrasts with the huge leaf.", label:"Model answer to Your turn 3"},
      "The scale contrast does three jobs. It makes the leaf the focal point. It tells a playful story: a huge leaf for tiny plants. And the cut-off edge makes the leaf feel even bigger. The text uses three sizes from a 1.5 scale (12, 18, 27, 40): 40 for the title, 18 for the subtitle and 12 for the facts. Skipping 27 makes the jump to the title even bigger, so the levels are clear."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Making everything about the same size","Make one thing much bigger"],["Checking only at a zoomed-in size on screen","Check at real size and real viewing distance"],["Fine detail in something that will be seen small","Simplify for small sizes"],["Growing a picture in width and height to show double","Match the area to the value, or use bars"],["Adding the same amount to each size step","Multiply by a ratio, so the steps stay clear"]]}
    ]},
    {h:"Key words", body:[
      {terms:["design-scale","proportion","scale-reference","proportional-ink"]},
      "Read more: [section 3.3 of the BCcampus textbook](https://opentextbc.ca/graphicdesign/chapter/3-3-compositional-principles-strategies-for-arranging-things-better/), the part “Scale”."
    ]}
   ],
   try:[
    {id:"d1u3-l9-x1", after:0, type:"mcq", q:"Which sentence is about **proportion** rather than scale?", options:[
      {t:"The title is twice as wide as the photo below it", ok:true, why:"The sentence compares two parts of the same design, and that’s what proportion means."},
      {t:"The poster must be readable from across the street", why:"The sentence compares the poster with the viewer and the distance, so it’s about scale."},
      {t:"The logo is too small to see on a phone icon", why:"The sentence is about how big the logo looks when it’s used, so it’s about scale."},
      {t:"The billboard is six meters wide", why:"Six meters is the real size of the whole billboard. The sentence doesn’t compare its parts."}
    ]},
    {id:"d1u3-l9-x2", after:1, type:"mcq", q:"An advertisement for hiking boots shows a mountain with a tiny hiker on the path. Why add the hiker?", options:[
      {t:"To fill an empty part of the photo", why:"The hiker does more than fill space. Think about what changes when you see a person there."},
      {t:"As a scale reference, so viewers feel how huge the mountain is", ok:true, why:"We judge size against things we know, and everybody knows how big a person is."},
      {t:"Because the rule of thirds requires a person in every landscape", why:"The rule of thirds doesn’t require a person in a picture."},
      {t:"To make the mountain look smaller and less frightening to people who might want to buy the boots", why:"Next to a tiny person, the mountain looks bigger, not smaller."}
    ]},
    {id:"d1u3-l9-x3", after:2, type:"mcq", q:"A logo made of thin, detailed lines looks beautiful on a poster but turns into a blur as a phone app icon. What is the main lesson?", options:[
      {t:"Check it at its real size, and simplify for small sizes", ok:true, why:"Thin details disappear when a logo is small, so test it at its real size."},
      {t:"Phone screens can’t show logos", why:"Phone screens can show logos if the shapes are simple enough."},
      {t:"Make the lines even thinner", why:"Even thinner lines would disappear sooner, so the blur would get worse."},
      {t:"Use more colors in the logo so that people notice it on the screen", why:"More color can’t bring back details that are too small to see."}
    ]},
    {id:"d1u3-l9-x4", after:5, type:"number", q:"Your body text is 16 px and you use a ratio of 1.25. What size is the heading **two steps** up? Give the number of pixels.", answer:25, tol:0.1, unit:"px", why:"Step 1: 16 × 1.25 = 20. Step 2: 20 × 1.25 = 25 px.", wrongs:[{v:20, tol:0.1, why:"You went only one step up. Multiply by 1.25 again."},{v:24, tol:0.1, why:"You added 4 twice. Multiply by 1.25 twice instead."},{v:36, tol:0.1, why:"You used a ratio of 1.5. The ratio here is 1.25."}]},
    {id:"d1u3-l9-x5", after:6, type:"mcq", q:"A poster compares two towns’ recycling. Town B recycles twice as much as town A, so the designer drew B’s bin twice as tall **and** twice as wide. What is the problem?", options:[
      {t:"B’s bin has four times the area, so it looks like four times as much", ok:true, why:"The eye judges area, and if you double both sides, the area is four times as big."},
      {t:"There is no problem, because twice as tall shows twice as much", why:"The bin is also twice as wide, so the picture exaggerates the difference."},
      {t:"The bins should be different colors", why:"Different colors don’t change the size, and the size is what exaggerates."},
      {t:"Town A’s bin should also be made larger so the two bins look more alike", why:"Town B really does recycle twice as much, and a larger bin for town A would hide that."}
    ]},
    {id:"d1u3-l9-x6", after:6, type:"mcq", q:"A colleague says your text sizes must follow the golden ratio, 1.618, or they won’t look good. What is the best answer?", options:[
      {t:"It is one ratio among many; choose clear steps for the job", ok:true, why:"You don’t need any special ratio. Many claims about the golden ratio fail when somebody measures."},
      {t:"Agree, because all good designs in history have used the golden ratio", why:"Many good designs don’t use the golden ratio, and many claims about it fail when somebody measures."},
      {t:"Never use any ratio for text sizes", why:"A ratio is helpful because it gives you clear steps between sizes."},
      {t:"Use 1.618 for print and 1.0 for screens", why:"With a ratio of 1.0, every size would be the same."}
    ]},
    {id:"d1u3-l9-x7", after:8, type:"match", q:"Match each design to what it needs for its size and viewing distance.", pairs:[
      ["A billboard seen from a moving car","Very few words, very large","The people in the car are far away and have only a few seconds to read."],
      ["A poster on a bulletin board","A title readable from a few steps away","People walk past a bulletin board a few steps away."],
      ["A phone app icon","One simple shape with no fine detail","The icon is tiny on the screen, so fine details would disappear."],
      ["A museum label read up close","Longer text at a normal reading size","Visitors stand close to the label and have time to read."]
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Distance check", how:["Print something you made, or show it on a screen at its real size.","Read it from the distance people will. Change any size that fails."]},
     {t:"Scale around you", how:["Find three designs that use dramatic scale: a huge word, a tiny figure, an object much bigger than life.","Write what story the scale tells."]},
     {t:"Reflect", how:["Do you tend to make things too similar in size? Where could one big change help?"]}
   ], proof:"Three scale sketches, two calculated size scales, and a tiny plants poster saved in the Design Lab."},
   read:[{book:"gdppf", where:"Chapter 3, Section 3.3 “Compositional Principles — Strategies for Arranging Things Better”", note:"Optional. Read the part “Scale”."}],
   sources:[
     {t:"Graphic Design and Print Production Fundamentals, 3.3 Compositional Principles (BCcampus, CC BY 4.0)", url:"https://opentextbc.ca/graphicdesign/chapter/3-3-compositional-principles-strategies-for-arranging-things-better/"}
   ]
  },
  /* ===================== LESSON 10 · Gestalt principles ===================== */
  {id:"d1u3-l10", title:"Gestalt principles", minutes:70,
   hook:{q:"A famous saying about Gestalt psychology is “The whole is greater than the sum of its parts.” What did Kurt Koffka, one of its founders, actually write?", options:["That the whole is something else than the sum of its parts","Exactly that: the whole is greater than the sum of its parts","That only the parts matter"], answer:0,
     reveal:"**“Something else.”** In his book *Principles of Gestalt Psychology* (1935), Koffka mentions the popular saying that the whole is more than the sum of its parts, and says it is more correct to say that the whole is **something else**. A whole is not just bigger; it has its own character. This lesson tells the real story of Gestalt psychology, and how designers use its ideas, carefully."},
   goals:[
     "Explain what Gestalt psychology is, who founded it and when",
     "Recognize the main grouping principles, such as similarity, closure and continuity, in real designs",
     "Use closure to draw a shape with gaps",
     "Group a flat poster in the Design Lab with proximity, similarity and common region"
   ],
   learn:[
    {h:"Seeing wholes", body:[
      {lead:"Look at three dots in a triangle. Most people see a triangle, not three separate dots. The mind organizes what the eyes take in."},
      "**[[gestalt-psychology|Gestalt psychology]]** is a school of psychology that studied how people see whole forms and groups, rather than separate pieces. **Gestalt** is a German word for shape or form, or the way something is put together. There is no exact English word for it, so English uses the German one.",
      "You have already used three Gestalt ideas in this unit: **figure–ground** in lesson 2, **proximity** in lesson 7, and **similarity** in lesson 8. (There, repeating the same color, shape or style made things look like one family.) This lesson explains where they come from and adds the rest of the main principles. The next lesson shows what the research does and doesn’t say, and what to do when principles compete."
    ]},
    {h:"Where the ideas come from", body:[
      "Gestalt psychology began in Germany in the early 1900s. Three psychologists are usually named as its founders: **Max Wertheimer**, **Wolfgang Köhler** and **Kurt Koffka**.",
      {fig:'<svg viewBox="0 0 340 336"><path class="d-ink" d="M44 14 V326" stroke-width="2"/><circle class="d-rose" cx="44" cy="24" r="7" stroke-width="2"/><text x="62" y="22" font-weight="bold">1912 · Frankfurt</text><text class="s" x="62" y="38">Wertheimer studies apparent movement;</text><text class="s" x="62" y="53">Köhler and Koffka take part</text><circle class="d-sage" cx="44" cy="74" r="7" stroke-width="2"/><text x="62" y="72" font-weight="bold">1915 · Copenhagen</text><text class="s" x="62" y="88">Edgar Rubin studies figure and ground</text><circle class="d-rose" cx="44" cy="118" r="7" stroke-width="2"/><text x="62" y="116" font-weight="bold">1923</text><text class="s" x="62" y="132">Wertheimer’s paper on grouping</text><circle class="d-gold" cx="44" cy="162" r="7" stroke-width="2"/><text x="62" y="160" font-weight="bold">1933–1935</text><text class="s" x="62" y="176">Wertheimer and Köhler leave Nazi</text><text class="s" x="62" y="191">Germany for the United States</text><circle class="d-rose" cx="44" cy="216" r="7" stroke-width="2"/><text x="62" y="214" font-weight="bold">1935</text><text class="s" x="62" y="230">Koffka: Principles of Gestalt Psychology</text><circle class="d-lup" cx="44" cy="260" r="7" stroke-width="2"/><text x="62" y="258" font-weight="bold">1944 and 1954</text><text class="s" x="62" y="274">Kepes and Arnheim bring the ideas</text><text class="s" x="62" y="289">into art and design teaching</text><circle class="d-sage" cx="44" cy="314" r="7" stroke-width="2"/><text x="62" y="312" font-weight="bold">1992 and 1994</text><text class="s" x="62" y="328">Palmer adds two grouping principles</text></svg>', alt:"A vertical timeline. In 1912, in Frankfurt, Wertheimer studies apparent movement, with Köhler and Koffka taking part. In 1915, in Copenhagen, Edgar Rubin studies figure and ground. In 1923, Wertheimer writes his paper on grouping. From 1933 to 1935, Wertheimer and Köhler leave Nazi Germany for the United States. In 1935, Koffka publishes Principles of Gestalt Psychology. In 1944 and 1954, Kepes and Arnheim bring the ideas into art and design teaching. In 1992 and 1994, Stephen Palmer and colleagues add two grouping principles.", cap:"Some key dates. The ideas came from psychology labs, and only later reached design schools."}
    ]},
    {h:"Three founders", body:[
      {list:[
        "**1912:** in Frankfurt, Wertheimer published a study of **[[apparent-movement|apparent movement]]**: when two lights flash one after the other, people see one light moving. Köhler and Koffka took part as observers. This paper is usually seen as the start of the school.",
        "**1923:** Wertheimer published a paper on how we group things we see. It described tendencies such as proximity, similarity, common fate, good continuation and closure.",
        "**1930s:** Koffka had already moved to the United States, and from 1927 taught at Smith College. After the Nazis took power, Wertheimer, who was Jewish, left Germany in 1933, and Köhler, who had publicly criticized the treatment of Jewish colleagues, left in 1935. By the mid-1930s all three worked in the United States."
      ]},
      "The Danish psychologist Edgar Rubin, whose figure–ground work you met in lesson 2, was not one of the founders, but his work became part of the same research. Design teachers took up the ideas later, for example György Kepes in *Language of Vision* (1944) and Rudolf Arnheim in *Art and Visual Perception* (1954)."
    ]},
    {h:"Similarity and closure", body:[
      "The **[[gestalt-principles|Gestalt principles]]** (also called the principles of grouping) describe how people tend to group what they see. Here are two more, beyond proximity and figure–ground.",
      {fig:'<svg viewBox="0 0 340 176"><rect class="d-panel" x="6" y="8" width="156" height="130" stroke-width="2"/><g class="d-inkf"><circle cx="34" cy="34" r="8"/><circle cx="34" cy="62" r="8"/><circle cx="34" cy="90" r="8"/><circle cx="34" cy="118" r="8"/><circle cx="98" cy="34" r="8"/><circle cx="98" cy="62" r="8"/><circle cx="98" cy="90" r="8"/><circle cx="98" cy="118" r="8"/></g><g class="d-lup"><circle cx="66" cy="34" r="8" stroke-width="2"/><circle cx="66" cy="62" r="8" stroke-width="2"/><circle cx="66" cy="90" r="8" stroke-width="2"/><circle cx="66" cy="118" r="8" stroke-width="2"/><circle cx="130" cy="34" r="8" stroke-width="2"/><circle cx="130" cy="62" r="8" stroke-width="2"/><circle cx="130" cy="90" r="8" stroke-width="2"/><circle cx="130" cy="118" r="8" stroke-width="2"/></g><rect class="d-panel" x="178" y="8" width="156" height="130" stroke-width="2"/><circle class="d-inkf" cx="256" cy="30" r="16"/><circle class="d-inkf" cx="212" cy="112" r="16"/><circle class="d-inkf" cx="300" cy="112" r="16"/><path class="d-panel" d="M256 34 L216 108 L296 108 Z" stroke-width="0"/><text x="84" y="160" text-anchor="middle" font-weight="bold">Similarity</text><text x="256" y="160" text-anchor="middle" font-weight="bold">Closure</text></svg>', alt:"Left: a grid of circles with equal spacing. The first and third columns are solid dark, the second and fourth are outlined, so people see four columns rather than rows. Right: three dark discs, each with a wedge cut out; the cut-outs line up so that people see a pale triangle lying on top of the discs, although no triangle is drawn.", cap:"Left: similarity makes columns. Right: closure makes a triangle that isn’t there."},
      {list:[
        "**[[similarity-principle|Similarity]]:** things that look alike, in color, shape, size or style, are seen as a group. In the figure, the spacing is equal, but the dark and light circles form columns. In design, every link in the same color, or every price in the same bold style, is read as one family.",
        "**[[closure-principle|Closure]]:** people tend to see complete shapes even when parts are missing. The triangle in the figure is not drawn at all. Many logos use this: a panda or a letter drawn with gaps, which the viewer completes."
      ]}
    ]},
    {h:"Continuity, connection and movement", body:[
      {fig:'<svg viewBox="0 0 340 176"><rect class="d-panel" x="6" y="8" width="104" height="120" stroke-width="2"/><path class="d-ink" d="M14 112 C40 112 76 24 102 24" stroke-width="4"/><path class="d-lup" d="M14 40 C46 60 70 90 102 110" stroke-width="4"/><rect class="d-panel" x="118" y="8" width="104" height="120" stroke-width="2"/><rect class="d-sage" x="124" y="48" width="44" height="40" rx="8" stroke-width="1.5"/><rect class="d-sage" x="172" y="48" width="44" height="40" rx="8" stroke-width="1.5"/><g class="d-inkf"><circle cx="136" cy="68" r="5"/><circle cx="156" cy="68" r="5"/><circle cx="184" cy="68" r="5"/><circle cx="204" cy="68" r="5"/></g><rect class="d-panel" x="230" y="8" width="104" height="120" stroke-width="2"/><path class="d-ink" d="M250 68 H270 M298 68 H318" stroke-width="3"/><g class="d-inkf"><circle cx="250" cy="68" r="6"/><circle cx="270" cy="68" r="6"/><circle cx="298" cy="68" r="6"/><circle cx="318" cy="68" r="6"/></g><text x="58" y="150" text-anchor="middle" font-weight="bold">Continuity</text><text x="170" y="150" text-anchor="middle" font-weight="bold">Common region</text><text x="282" y="150" text-anchor="middle" font-weight="bold">Connectedness</text></svg>', alt:"Three panels. Continuity: two smooth lines cross; people see two continuous lines, not four pieces meeting in the middle. Common region: four equally spaced dots, with a rounded box around the first two and another around the last two, so people see two pairs. Connectedness: four dots, where the first two and the last two are joined by short lines, so people see two pairs.", cap:"Three more ways the eye groups things."},
      {list:[
        "**[[continuity-principle|Continuity]]** (or good continuation): the eye follows smooth lines and curves, and prefers them to sudden turns. Transit maps, timelines and arrows depend on it.",
        "**[[common-region|Common region]]:** things inside the same boundary, such as a box, a card or a colored panel, are seen as a group. The psychologist Stephen Palmer described this in 1992. Cards in apps and boxes on forms use it.",
        "**[[connectedness-principle|Connectedness]]:** things joined by a line are seen as a group. Palmer and Irvin Rock described this in 1994. Step diagrams and family trees use it.",
        "**[[common-fate|Common fate]]:** things that move together, in the same direction and at the same speed, are seen as a group. In apps and slides, items that slide in together are read as one set."
      ]},
      "Behind them all is the idea of **[[pragnanz|Prägnanz]]** (German for being concise): people tend to see the simplest, most stable form that fits what they see. Five overlapping circles are seen as five circles, not as many strange shapes."
    ]},
    {h:"Gestalt hunt", body:[
      {h:"Your turn 1"},
      "Find the principles in real designs. You have a week’s worth of examples around you already.",
      {ol:[
        "Find and photograph four designs, each using a different principle: for example a logo (closure), a form or app with cards (common region), a transit map (continuity), and a list or menu (similarity or proximity).",
        "On each photo, in ibisPaint X or on a printout, circle the groups you see.",
        "Label each photo with the principle and one sentence: what does the grouping help people do?"
      ]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"1. A weather app: each day is a rounded card (common region), so the day, its icon and its temperatures belong together.\n2. A city transit map: each line keeps one color and runs in smooth curves (similarity and continuity), so I can follow my line through the crossings.\n3. A recycling logo: three arrows with gaps between them, seen as one loop (closure).\n4. A restaurant menu: all prices in the same bold style on the right (similarity), so I can scan prices quickly.", label:"Model answer to Your turn 1"},
      "Most real designs use several principles at once. The transit map uses similarity, continuity and proximity together. If you found the same principle in all four photos, look again for common region (boxes and cards) and connectedness (lines between things). They are everywhere in apps."
    ]},
    {h:"Draw with gaps", body:[
      {h:"Your turn 2"},
      "Test closure with your own hand. Use paper and a pen, or ibisPaint X.",
      {ol:[
        "Choose one simple thing: **a house, a fish, a cat’s face or a cup**.",
        "Draw its outline once, complete, with one line.",
        "Draw it again, but leave **gaps** in the outline, for example at every corner.",
        "Draw it a third time with even bigger gaps. Keep going until it no longer reads as the thing.",
        "Look at all your versions at arm’s length. Which is the version with the most gaps that still works? Circle it.",
        "**Alone?** That’s fine for this task. To check yourself, put the page away for an hour, then look again for two seconds only."
      ]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {fig:'<svg viewBox="0 0 340 170"><rect class="d-panel" x="6" y="8" width="104" height="120" rx="4" stroke-width="2"/><path class="d-ink" d="M30 60 L58 32 L86 60 V108 H30 Z" stroke-width="3" stroke-linejoin="round"/><rect class="d-panel" x="118" y="8" width="104" height="120" rx="4" stroke-width="2"/><path class="d-ink" d="M146 56 L164 38 M176 38 L194 56 M142 68 V100 M198 68 V100 M152 108 H188" stroke-width="3" stroke-linecap="round"/><rect class="d-panel" x="230" y="8" width="104" height="120" rx="4" stroke-width="2"/><path class="d-ink" d="M262 52 L270 44 M298 44 L306 52 M254 86 V92 M314 86 V92 M278 108 H290" stroke-width="3" stroke-linecap="round"/><text x="58" y="148" text-anchor="middle" font-weight="bold">Complete</text><text x="170" y="148" text-anchor="middle" font-weight="bold">Gaps: still a house</text><text x="282" y="148" text-anchor="middle" font-weight="bold">Too little left</text></svg>', alt:"Three drawings of a house. Left: a complete outline with a pointed roof. Middle: the same house with gaps at every corner; it still reads clearly as a house. Right: only five short pieces of the outline are left, and it no longer reads as anything.", cap:"Model for Your turn 2: closure works until too much is missing."},
      "**What to notice in Your turn 2.** The middle version works because the pieces that are left keep the **direction** of every side, so the eye can complete them. The right version fails because most sides are gone. Closure needs enough clues.",
      "Gaps at the corners usually work better than gaps in the middle of a side, because the eye can extend a straight line easily. Many logos and icons use this: an outline with gaps looks lighter and more open, and the viewer does the last bit of work."
    ]},
    {h:"Group a flat poster", body:[
      "Now use grouping on a real layout. The Design Lab opens a flat poster: seven lines, all the same size, all centered, with even gaps. The task is to group them **without** changing any sizes. Make sure **Grid** is on.",
      {tip:"To put a panel behind text, add a **＋ Shape** box, select it and tap **Send backward** until it is behind the words. To give lines the same style, select each one and set the same color or weight under its settings."},
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u3-l10-s2", start:"poster-messy", textLabel:"Your brief", t:"Your turn 3: group a flat poster",
       prompt:"Make the flat night market poster readable by grouping alone. Keep every text at 18 pt. Use proximity, similarity and common region to show three groups: the name, the when and where, and what’s on.",
       text:"**Group a flat poster.**\n\nImagine a night market in a riverside park. Every line of its poster is the same size and the same distance apart, so it reads as one long list.\n\n**The groups to show:**\n1. The name: Night Market by the River.\n2. When and where: Friday, August 21 · 6 p.m. to 11 p.m. · Riverside Park, East Gate.\n3. What’s on: Street food from 30 stalls · Live music and a lantern walk · Free entry · Everyone welcome.\n\n**Rule:** keep every text at 18 pt. This task is about grouping, not size.\n\n**Use:**\n- **Proximity:** small gaps inside a group, big gaps between groups.\n- **Similarity:** give the lines of one group the same style (for example bold, or one color), different from the other group.\n- **Common region:** put one group on a pale panel.\n\nYou may move the moon symbol and change the alignment. Check with **Squint test**.",
       rubric:["Every text is still 18 pt","The gaps between groups are clearly bigger than the gaps inside them","The lines in each group share a style that the other group doesn’t have","At least one group is on its own panel","With the Squint test on, I see three groups"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Alignment: everything flush left on the left margin.\nTop: “Night Market by the River” alone, with the moon symbol just above it.\nA big gap.\nA pale gold panel holding “Friday, August 21”, “6 p.m. to 11 p.m.” and “Riverside Park, East Gate”, close together, all bold and dark.\nA big gap.\n“Street food from 30 stalls”, “Live music and a lantern walk” and “Free entry · Everyone welcome”, close together, regular weight, in dark gray.\nEvery text: still 18 pt.", label:"Model answer to Your turn 3"},
      "Nothing changed size, yet the poster now has three clear groups. Proximity makes the groups, similarity (bold against regular) tells them apart, and the panel (common region) marks the most useful group: when and where. Lesson 6 showed that size builds hierarchy; this task shows how much grouping can do even without it."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Quoting “greater than the sum of its parts” as Koffka’s words","Koffka wrote that the whole is “something else”"],["Using equal gaps everywhere","Small gaps inside groups, big gaps between them"],["Drawing boxes and lines around everything","Use the simplest tool that makes the group clear: often space"],["Leaving out so much of a shape that closure fails","Keep enough of each side for the eye to complete it"],["Confusing Gestalt psychology with Gestalt therapy","They are different fields that share a word"]]}
    ]},
    {h:"Key words", body:[
      {terms:["gestalt-psychology","gestalt-principles","apparent-movement","pragnanz"]}
    ]},
    {h:"Key words: the principles", body:[
      {terms:["similarity-principle","closure-principle","continuity-principle","common-region"]}
    ]},
    {h:"Key words: more principles", body:[
      {terms:["connectedness-principle","common-fate","proximity-principle","figure-ground"]},
      "Read more: [section 3.3 of the BCcampus textbook](https://opentextbc.ca/graphicdesign/chapter/3-3-compositional-principles-strategies-for-arranging-things-better/), the part “Proximity and the Gestalt Theory of Visual Relationships”. For the research, see the [open review by Wagemans and others](https://pmc.ncbi.nlm.nih.gov/articles/PMC3482144) (2012). It is long, but parts are readable."
    ]}
   ],
   try:[
    {id:"d1u3-l10-x1", after:0, type:"mcq", q:"What does the German word **Gestalt** mean?", options:[
      {t:"Shape or form: the way something is put together", ok:true, why:"No English word means quite the same, so English borrows the German one."},
      {t:"Color", why:"The German word for color is “Farbe”."},
      {t:"A school of art from the 1920s", why:"Gestalt psychology is a school of psychology, not a school of art."},
      {t:"Simple and minimal design with lots of white space", why:"Gestalt isn’t a style. The word is used for wholes and groups."}
    ]},
    {id:"d1u3-l10-x2", after:2, type:"order", q:"Put these events in time order, earliest first.", items:[
      {t:"Wertheimer’s study of apparent movement", why:"Wertheimer did this study in Frankfurt in 1912."},
      {t:"Rubin’s study of figure and ground", why:"Rubin’s study appeared in Copenhagen in 1915."},
      {t:"Wertheimer’s paper on grouping", why:"Wertheimer’s paper on grouping came out in 1923."},
      {t:"Koffka’s book Principles of Gestalt Psychology", why:"Koffka’s book came out in 1935."},
      {t:"Arnheim’s Art and Visual Perception", why:"Arnheim’s book came out in 1954."}
    ]},
    {id:"d1u3-l10-x3", after:2, type:"mcq", q:"Which three psychologists are usually named as the founders of Gestalt psychology?", options:[
      {t:"Max Wertheimer, Wolfgang Köhler and Kurt Koffka", ok:true, why:"They came together through the 1912 study on apparent movement."},
      {t:"Wassily Kandinsky, Paul Klee and Johannes Itten of the Bauhaus", why:"Kandinsky, Klee and Itten were artists who taught at the Bauhaus."},
      {t:"Edgar Rubin, Rudolf Arnheim and György Kepes", why:"These three used Gestalt ideas or spread them, but they didn’t found the school."},
      {t:"Sigmund Freud, Carl Jung and Alfred Adler", why:"Freud, Jung and Adler are known for psychoanalysis, which is a different field."}
    ]},
    {id:"d1u3-l10-x4", after:4, type:"match", q:"Match each principle to an example.", pairs:[
      ["Similarity","Every link on a page is blue and underlined","The links look alike, so people see them as one family."],
      ["Closure","A logo of a circle drawn with three gaps still reads as a circle","The circle has gaps, but the viewer fills in the missing parts."],
      ["Continuity","On a transit map, you follow your line smoothly through a crossing","The eye prefers smooth paths, so you stay on your line where another one crosses it."],
      ["Common region","Each day in a weather app is on its own card","Each card has a boundary, and people see the things inside it as a group."],
      ["Common fate","Three menu items slide in together when you tap","The three items move together, so people see them as a group."]
    ]},
    {id:"d1u3-l10-x5", after:4, type:"mcq", q:"On a sign-up form, the name, email and phone boxes are inside one pale panel, and the payment boxes inside another. Which principle is used most directly?", options:[
      {t:"Common region", ok:true, why:"Each panel has an edge, and people see the boxes inside it as a group."},
      {t:"Closure", why:"Closure is when you complete something unfinished in your mind, and these shapes are all complete."},
      {t:"Common fate", why:"Common fate is about things that move together, and nothing on this form is moving."},
      {t:"Continuity, because the eye follows the boxes in a smooth line down the page", why:"The boxes may be in a line, but the panels do more here to group them."}
    ]},
    {id:"d1u3-l10-x9", after:8, type:"mcq", q:"In which panel do most people see a square that isn’t drawn?", fig:'<svg viewBox="0 0 340 150"><rect class="d-panel" x="20" y="8" width="130" height="110" rx="4" stroke-width="2"/><path class="d-ink" d="M50 48 V30 H68 M102 30 H120 V48 M120 78 V96 H102 M68 96 H50 V78" stroke-width="4" stroke-linecap="round"/><rect class="d-panel" x="190" y="8" width="130" height="110" rx="4" stroke-width="2"/><path class="d-ink" d="M212 40 L228 26 M290 30 H306 V46 M236 98 L254 86 M282 76 L296 96" stroke-width="4" stroke-linecap="round"/><text x="85" y="140" text-anchor="middle" font-weight="bold">A</text><text x="255" y="140" text-anchor="middle" font-weight="bold">B</text></svg>', alt:"Panel A: four right-angle corner pieces placed at the corners of an imaginary square. Panel B: four short lines at random angles in random places.", cap:"Two sets of four short lines.", options:[
      {t:"A", ok:true, why:"The corners keep the direction of each side, so your eye completes the square. The principle is called closure."},
      {t:"B", why:"The lines in panel B point in random directions, so there’s no shape for the eye to complete."}
    ]},
    {id:"d1u3-l10-x10", after:10, type:"match", q:"A night market poster has all its text in one size. Match each change to the principle it uses.", pairs:[
      ["A big gap above and below the date and place","Proximity","The distance shows people which lines belong together."],
      ["The when-and-where lines are all bold","Similarity","The bold lines look alike, so people read them as one group."],
      ["A pale panel behind the date and place","Common region","The panel puts one boundary around both lines, so they look like a group."],
      ["A thin line joins the moon symbol to the name","Connectedness","A line joins the moon to the name, so people see the two together."]
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Explain a design", how:["Choose an app screen or a sign you use often.","Explain to a friend, in a few sentences, which Gestalt principles it uses and why they help."]},
     {t:"Spot closure", how:["Look for a logo, icon or sign drawn with gaps or broken lines.","Photograph it and write which parts your eye completes."]},
     {t:"Reflect", how:["Which principle had you already been using without knowing its name?"]}
   ], proof:"Four labeled photos of Gestalt principles, your shapes with gaps, and a saved grouped poster."},
   read:[{book:"gdppf", where:"Chapter 3, Section 3.3 “Compositional Principles — Strategies for Arranging Things Better”", note:"Optional. Read the part “Proximity and the Gestalt Theory of Visual Relationships”."}],
   sources:[
     {t:"Wagemans et al. (2012), A century of Gestalt psychology in visual perception I (Psychological Bulletin, open access)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC3482144"},
     {t:"Britannica: Gestalt psychology", url:"https://www.britannica.com/science/Gestalt-psychology"},
     {t:"Wikiquote: Kurt Koffka (the “something else” passage, Principles of Gestalt Psychology, 1935, p. 176)", url:"https://en.wikiquote.org/wiki/Kurt_Koffka"}
   ]
  },
  /* ===================== LESSON 12 · Gestalt in use: when principles compete ===================== */
  {id:"d1u3-l12", title:"Gestalt in use: when principles compete", minutes:70,
   hook:{q:"Sixteen dots: the columns are close together in pairs, and the rows are in two very different colors. What do most people see first?", options:["Pairs of columns, because spacing always wins","Rows, because color always wins","It depends on how strong each difference is"], answer:2,
     reveal:"**It depends.** Proximity and similarity both group things, and when they point different ways, the stronger difference usually wins. Make the color difference stronger and more people see rows; make the gaps more unequal and more people see columns. This lesson is about using that on purpose."},
   goals:[
     "Say what the Gestalt principles can and can’t claim, and correct common myths",
     "Predict which grouping wins when two principles compete, and test it",
     "Use several principles together to organize a program poster in the Design Lab"
   ],
   learn:[
    {h:"What Gestalt does and doesn’t say", body:[
      "The Gestalt principles are among the best-known ideas from psychology, and they are often stretched. Keep these points in mind:",
      {list:[
        "**They are tendencies, not exact laws.** Wertheimer called them “factors”, and many later books called them laws, but they don’t predict exactly what each person will see. Today researchers usually call them principles of grouping.",
        "**They compete.** In the figure below, proximity and similarity point in different directions. Which one wins depends on how strong each difference is.",
        "**The list keeps changing.** Wertheimer’s 1923 paper had its own list. Common region and connectedness were added in the 1990s. Design books list anything from five to a dozen principles, often simplified.",
        "**Not every early idea survived.** Köhler proposed that the brain works like an electrical field that takes the shape of what we see. Experiments in the 1950s did not support that theory. The grouping effects themselves are still studied and well supported.",
        "**Gestalt therapy is a different thing.** It is a kind of psychotherapy from the 1940s and 1950s that borrowed the word. It is not the source of these design principles."
      ]},
      {fig:'<svg viewBox="0 0 340 150"><rect class="d-panel" x="70" y="8" width="200" height="110" stroke-width="2"/><g class="d-inkf"><circle cx="101" cy="30" r="7"/><circle cx="119" cy="30" r="7"/><circle cx="161" cy="30" r="7"/><circle cx="179" cy="30" r="7"/><circle cx="221" cy="30" r="7"/><circle cx="239" cy="30" r="7"/><circle cx="101" cy="86" r="7"/><circle cx="119" cy="86" r="7"/><circle cx="161" cy="86" r="7"/><circle cx="179" cy="86" r="7"/><circle cx="221" cy="86" r="7"/><circle cx="239" cy="86" r="7"/></g><g class="d-gold"><circle cx="101" cy="58" r="7" stroke-width="2"/><circle cx="119" cy="58" r="7" stroke-width="2"/><circle cx="161" cy="58" r="7" stroke-width="2"/><circle cx="179" cy="58" r="7" stroke-width="2"/><circle cx="221" cy="58" r="7" stroke-width="2"/><circle cx="239" cy="58" r="7" stroke-width="2"/></g><text class="s" x="170" y="140" text-anchor="middle">spacing says pairs of columns; color says rows</text></svg>', alt:"Eighteen dots in three rows. The columns are spaced in pairs, so proximity suggests pairs of columns. The middle row is a different color from the top and bottom rows, so similarity suggests rows.", cap:"Two principles in conflict. What do you see first: pairs of columns, or rows?"},
      {key:"Use the principles as reasons for your choices and as checks, not as guarantees. Then test with real people."}
    ]},
    {h:"Check a claim", body:[
      {h:"Your turn 1"},
      "Gestalt ideas are popular online, and they are often stretched. Here are three claims of the kind you will find on design blogs. In your notes, write for each one: **true**, **false** or **overstated**, and then a corrected sentence.",
      {ex:"1. “The Gestalt laws guarantee that every viewer will see your logo the way you intend.”\n2. “As Koffka said, the whole is greater than the sum of its parts.”\n3. “Gestalt design principles come from Gestalt therapy.”", label:"The claims"},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"1. Overstated. The principles are well-supported tendencies, but they compete and vary between people. Better: “Gestalt principles help predict how most people will group your logo, so test it with real viewers.”\n2. False as a quote. Koffka wrote that the whole is “something else” than the sum of its parts. Better: “Koffka said the whole is something else than the sum of its parts.”\n3. False. Gestalt therapy is a later kind of psychotherapy that borrowed the word. Better: “Gestalt design principles come from research on perception that began in Germany in 1912.”", label:"Model answer to Your turn 1"},
      "A good corrected sentence keeps the useful part of the claim and removes what goes too far. That is also how you should use the principles in your own work: as reasons and checks, not as promises."
    ]},
    {h:"Which one wins?", body:[
      {h:"Your turn 2"},
      "In the first part of this lesson, proximity and similarity pulled against each other. Make your own conflict and test it. Use paper and two colored pens, or ibisPaint X.",
      {ol:[
        "Draw 16 dots in 4 rows and 4 columns. Put the columns in **pairs**: a small gap inside each pair, a bigger gap between pairs.",
        "Color the **rows** differently: rows 1 and 3 in one color, rows 2 and 4 in another.",
        "Make two versions. In version A, the two colors are **similar**, for example two blues. In version B, they are **very different**, for example black and yellow.",
        "Show each version to three people. Ask: “Do you see columns or rows first?” **Alone?** Put the drawings away until tomorrow. Then glance at each one for two seconds, or squint at it, and write what you saw first: columns or rows."
      ]},
      "What you might find is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**What you might find in Your turn 2.**",
      {list:[
        "With **similar** colors (version A), you will probably see **pairs of columns**. Proximity wins because the color difference is weak.",
        "With **very different** colors (version B), you are more likely to see **rows**. Similarity gets stronger as the color difference grows.",
        "Results vary from person to person, and from one look to the next. That is normal for grouping, and it is why the principles are tendencies."
      ]},
      "For design, the lesson is practical: when two principles fight, decide which grouping you want, then **strengthen** that one and **weaken** the other. If rows matter, make the row spacing smaller, or put each row in a band (common region)."
    ]},
    {h:"Organize a program", body:[
      "A schedule is a perfect job for Gestalt principles: the reader must see which sessions belong together, and in what order.",
      {h:"Your turn 3"},
      {lab:"design", tool:"poster", task:"d1u3-l10-s1", start:"poster-blank", textLabel:"Your brief", t:"Your turn 3: organize a program",
       prompt:"Make a program poster for a community science day. Use at least four Gestalt principles on purpose. Group the morning and the afternoon with panels and space. Style all the times alike. Join the sessions in order with a line.",
       text:"**Organize a program.**\n\n**Title:** Community Science Day · Saturday, March 21 · Northside School · Free for all ages\n\n**Morning:** 10:00 Rocket launch (Field) · 10:30 Microscope corner (Room 4) · 11:30 Kitchen chemistry (Hall)\n\n**Afternoon:** 1:00 Star show (Gym) · 2:00 Robot race (Hall) · 3:00 Prize draw (Field)\n\n**Use at least four principles on purpose:**\n- **Common region:** a panel or box behind the morning, another behind the afternoon.\n- **Proximity:** sessions close together inside each group; a bigger gap between morning and afternoon.\n- **Similarity:** every time in the same style; every place in another style.\n- **Connectedness or continuity:** a line, or a row of dots, that joins the sessions in time order.\n\nAdd a symbol for each session if you like, all the same size and color.\n\n**To save time:** in each panel, put all three times in one text block (one per line), all three names in a second block, and all three places in a third. Give them the same size and line spacing, so the rows line up. That is about a dozen blocks instead of forty. You can save and come back later.",
       rubric:["Morning and afternoon are each inside their own panel or box","The gap between the two groups is bigger than the gaps inside them","Every time looks the same, and every place looks the same","A line or row of dots connects the sessions in order","With the Squint test on, two clear groups are visible"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Top: “Community Science Day” large and bold; under it “Saturday, March 21 · Northside School · Free for all ages”.\nMiddle: a pale blue rounded panel labeled “Morning”, with the three morning sessions. Below it, after a clear gap, a pale yellow panel labeled “Afternoon”, with the three afternoon sessions.\nInside each panel: a thin vertical line on the left with a dot at each session (a timeline). Each session: the time in bold in the same dark blue, then the session name in regular weight, then the place in small gray text.\nSymbols: a flag for the rocket launch, a camera for the microscope corner, a cup, a moon, a bolt for the robot race, and a gift, all the same size and color, at the right edge of each row.", label:"Model answer to Your turn 3"},
      "Common region and proximity make two groups. Similarity makes times, names and places easy to scan. The timeline dots use connectedness and continuity to show order. The matching symbols are similarity again. Without the panels and the line, the same words would read as one long list."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Calling the principles laws that always work","They are tendencies; test with real people"],["Letting two principles fight by accident","Decide which grouping you want and strengthen it"],["Weakening the grouping you want","Strengthen one principle and weaken the other"],["Adding a new style for every item in a schedule","Style all items of one kind alike"],["Believing every popular Gestalt claim","Check the source; many claims are stretched"]]}
    ]},
    {h:"Key words", body:[
      {terms:["gestalt-principles","proximity-principle","similarity-principle","common-region","connectedness-principle","continuity-principle"]},
      "Read more: the [open review by Wagemans and others](https://pmc.ncbi.nlm.nih.gov/articles/PMC3482144) (2012), the parts on grouping. It is long, but parts are readable."
    ]}
   ],
   try:[
    {id:"d1u3-l10-x6", after:0, type:"mcq", q:"Which statement about the saying “The whole is greater than the sum of its parts” is most accurate?", options:[
      {t:"Koffka corrected it: the whole is “something else”", ok:true, why:"Koffka corrected the popular saying in his 1935 book."},
      {t:"It is an exact quote from Wertheimer’s 1912 paper", why:"The saying is popular, but it isn’t a quote from Wertheimer’s 1912 paper."},
      {t:"It means a design should always have more parts", why:"The saying is about how the parts relate to each other, not about how many there are."},
      {t:"Gestalt psychologists believed only the parts matter", why:"They argued the opposite. For them, a whole has its own character."}
    ]},
    {id:"d1u3-l10-x7", after:0, type:"mcq", q:"Which statement about the Gestalt principles is most accurate today?", options:[
      {t:"They are exact laws that predict what every person will see", why:"They aren’t laws. They can compete with each other, and people differ."},
      {t:"They were all disproved by brain experiments in the 1950s", why:"The evidence didn’t support Köhler’s brain-field theory, but it still supports the grouping effects well."},
      {t:"They are well-supported tendencies that can compete", ok:true, why:"Researchers today describe the principles in this way."},
      {t:"They come from Gestalt therapy", why:"Gestalt therapy is a different field that only borrowed the word."}
    ]},
    {id:"d1u3-l12-x1", after:0, type:"mcq", q:"Here the rows differ strongly in color, and the extra gap between the two pairs of columns is small. Following this lesson, which grouping is most likely to win?", fig:'<svg viewBox="0 0 340 150"><rect class="d-panel" x="70" y="8" width="200" height="116" stroke-width="2"/><g class="d-inkf"><circle cx="124" cy="30" r="8"/><circle cx="150" cy="30" r="8"/><circle cx="190" cy="30" r="8"/><circle cx="216" cy="30" r="8"/><circle cx="124" cy="82" r="8"/><circle cx="150" cy="82" r="8"/><circle cx="190" cy="82" r="8"/><circle cx="216" cy="82" r="8"/></g><g class="d-gold"><circle cx="124" cy="56" r="8" stroke-width="2"/><circle cx="150" cy="56" r="8" stroke-width="2"/><circle cx="190" cy="56" r="8" stroke-width="2"/><circle cx="216" cy="56" r="8" stroke-width="2"/><circle cx="124" cy="108" r="8" stroke-width="2"/><circle cx="150" cy="108" r="8" stroke-width="2"/><circle cx="190" cy="108" r="8" stroke-width="2"/><circle cx="216" cy="108" r="8" stroke-width="2"/></g><text class="s" x="170" y="144" text-anchor="middle">dark and gold rows, columns in pairs</text></svg>', alt:"Sixteen dots in four rows. The columns are in two pairs, and the gap between the pairs is only a little wider than the other gaps. Rows one and three are solid dark, rows two and four are gold outlines.", cap:"Proximity and similarity point different ways.", options:[
      {t:"Rows, because the color difference is the stronger one", ok:true, why:"When one difference is strong and the other is weak, the strong one usually wins. Here the strong one is color, so similarity wins."},
      {t:"Pairs of columns, because spacing always wins", why:"Spacing wins only when the other difference is weaker, and here the extra gap is small."},
      {t:"Nothing at all, because the two principles cancel out", why:"People still see groups, because the stronger difference usually wins."},
      {t:"Diagonal lines running from corner to corner", why:"Nothing in the figure lines up on a diagonal."}
    ]},
    {id:"d1u3-l12-x2", after:2, type:"mcq", q:"Which sentence about the Gestalt principles is the most accurate?", options:[
      {t:"The principles describe how most people tend to group what they see", ok:true, why:"Researchers see the principles as tendencies. They don’t work for everyone every time."},
      {t:"The principles were proven wrong, so designers shouldn’t use them", why:"Only Köhler’s brain-field theory was not supported. The grouping effects still are."},
      {t:"The principles work the same way for every person, every time", why:"People differ, and the principles can compete with each other."},
      {t:"The principles come from Gestalt therapy in the 1950s", why:"The principles come from research on perception, and that began in 1912."}
    ]},
    {id:"d1u3-l10-x8", after:4, type:"mcq", q:"In a price table, you want people to read across the **rows**, but the columns are close together and the rows are far apart, so people read down the columns. What is the best fix?", options:[
      {t:"Bring the rows closer together, or put each row in a pale band", ok:true, why:"Use proximity or common region to make the rows stronger than the columns."},
      {t:"Make the columns even closer together so the table looks tidier", why:"People already read down the columns, and this would make it worse."},
      {t:"Add more colors to every cell so that the table looks more lively", why:"Extra colors add noise, and people would still read down the columns."},
      {t:"Write “read across” at the top of the table in large letters", why:"A line of instructions can’t fix a layout that groups things the wrong way."}
    ]},
    {id:"d1u3-l12-x3", after:6, type:"match", q:"A poster shows the program of a one-day event. Match each choice to the principle it uses.", pairs:[
      ["A pale panel behind all the morning sessions","Common region","The panel puts one boundary around the morning sessions, so they look like a group."],
      ["A thin line with a dot at each session","Connectedness","The thin line joins the sessions, so people see them together."],
      ["Every time in the same bold blue","Similarity","The times look alike, so people see that they’re the same kind of information."],
      ["A big gap between morning and afternoon","Proximity","The big gap separates the morning from the afternoon, so people see two groups."]
    ]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Fix a grouping", how:["Find a table, form or list in your life that groups things the wrong way.","Sketch a better version: strengthen the grouping you want with proximity, common region or similarity."]},
     {t:"Check a real claim", how:["Find one sentence about Gestalt on a website or in a video.","Decide if it is true, false or overstated, and write a corrected version."]},
     {t:"Reflect", how:["When did two principles fight in something you made? Which one won?"]}
   ], proof:"Three corrected claims, two test grids with your test results, and a saved program poster."},
   read:[{book:"gdppf", where:"Chapter 3, Section 3.3 “Compositional Principles — Strategies for Arranging Things Better”", note:"Optional. Read the part “Proximity and the Gestalt Theory of Visual Relationships”."}],
   sources:[
     {t:"Wagemans et al. (2012), A century of Gestalt psychology in visual perception I (Psychological Bulletin, open access)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC3482144"},
     {t:"Britannica: Gestalt psychology", url:"https://www.britannica.com/science/Gestalt-psychology"},
     {t:"Wikiquote: Kurt Koffka (the “something else” passage, Principles of Gestalt Psychology, 1935, p. 176)", url:"https://en.wikiquote.org/wiki/Kurt_Koffka"}
   ]
  },
  /* ===================== LESSON 11 · Practice: one message, three compositions ===================== */
  {id:"d1u3-l11", title:"Practice: one message, three compositions", minutes:70,
   hook:{q:"A designer has a good first idea for a poster. What do experienced designers usually do next?", options:["Try two or three very different arrangements before choosing","Polish the first idea until it is perfect","Ask the client to choose colors"], answer:0,
     reveal:"**Try several arrangements first.** The first idea is often the most obvious one. Making two or three really different versions, then comparing them, usually leads to a stronger design than polishing the first one. In this practice lesson you do exactly that with one message. In the next lesson, you redo the night market poster from lesson 1."},
   goals:[
     "Use the elements and principles of this unit as a checklist",
     "Make three different compositions of the same message, each led by different principles",
     "Compare compositions with the squint test, a five-second test and a rubric"
   ],
   learn:[
    {h:"The unit as a toolbox", body:[
      {lead:"You now have a word, and a question, for each part of a design."},
      {table:[["Tool","Ask yourself"],["Point, line, shape","Does each line and shape have a job?"],["Space, figure–ground","Is there room to breathe? Is the figure clear?"],["Value, texture","Does it pass the gray test? Is texture away from small text?"],["Balance","Does the page tip? Is the kind of balance right for the job?"],["Contrast, emphasis","Is there one clear focal point?"],["Hierarchy","Is the order 1, 2, 3 obvious when I squint?"],["Alignment, proximity","Do edges line up? Are related things grouped together?"],["Repetition, rhythm, unity","Does everything look like one family?"],["Scale","Is one thing much bigger? Is the smallest text readable?"],["Gestalt principles","Do the groups people see match the groups I mean?"]]},
      "You don’t need to use every tool in every design. But you can use this table as a checklist when something feels wrong and you don’t know why."
    ]},
    {h:"One message, many compositions", body:[
      "A **[[visual-composition|composition]]** is the arrangement of all the elements in a design. The same words and pictures can make very different compositions. Each one gives the message a different feeling.",
      {fig:'<svg viewBox="0 0 340 178"><rect class="d-panel" x="6" y="8" width="104" height="140" stroke-width="2"/><rect class="d-inkf" x="24" y="20" width="68" height="12"/><rect class="d-lup" x="40" y="42" width="36" height="52" rx="5" stroke-width="2"/><path class="d-lup" d="M40 62 H76" stroke-width="2"/><path class="d-softf" d="M26 106 H90 V110 H26 Z M32 116 H84 V120 H32 Z M36 130 H80 V134 H36 Z"/><rect class="d-panel" x="118" y="8" width="104" height="140" stroke-width="2"/><rect class="d-lup" x="118" y="24" width="58" height="110" rx="8" stroke-width="2"/><path class="d-lup" d="M118 64 H176" stroke-width="2"/><rect class="d-inkf" x="184" y="30" width="32" height="10"/><rect class="d-inkf" x="184" y="44" width="28" height="10"/><path class="d-softf" d="M184 100 H214 V104 H184 Z M184 110 H210 V114 H184 Z M184 120 H212 V124 H184 Z"/><rect class="d-panel" x="230" y="8" width="104" height="140" stroke-width="2"/><rect class="d-inkf" x="240" y="18" width="84" height="26"/><rect class="d-soft" x="240" y="52" width="84" height="26" stroke-width="2"/><path class="d-softf" d="M240 104 H300 V108 H240 Z M240 114 H292 V118 H240 Z M240 124 H296 V128 H240 Z"/><text x="58" y="170" text-anchor="middle" font-weight="bold">A: calm</text><text x="170" y="170" text-anchor="middle" font-weight="bold">B: bold scale</text><text x="282" y="170" text-anchor="middle" font-weight="bold">C: type only</text></svg>', alt:"Three thumbnails of the same message. A, calm: a centered title, a centered small fridge drawing, and centered lines of text below, in symmetrical balance. B, bold scale: a huge fridge shape cut off by the left edge, with a short title and the facts in a narrow column on the right. C, type only: two very large words stacked, one solid and one outlined, with small facts below, flush left.", cap:"Three compositions of one message. Each is led by different principles."},
      {list:[
        "**A, calm:** symmetrical balance, a centered [[focal-point|focal point]], generous space. It feels safe and friendly.",
        "**B, bold scale:** asymmetrical balance, one huge shape running off the edge, strong scale contrast. It feels confident and modern.",
        "**C, type only:** no picture; the words become the image, with contrast of value and a strong left edge. It feels direct and graphic."
      ]},
      "None is “the right one”. Making all three lets you compare real options instead of guessing. It is the same habit as the [[thumbnail-sketch|thumbnail sketches]] from Unit 1."
    ]},
    {h:"Step 1: three thumbnails", body:[
      "Here is the message for this practice. A neighborhood group runs a community fridge where anyone can leave or take food.",
      {ex:"Community Fridge\nTake what you need. Leave what you can.\nOpen day and night\nCorner of Elm Street and 5th Avenue\nPlease: no alcohol, no raw meat, and write the date on everything you leave.", label:"The message"},
      {h:"Your turn 1"},
      "On paper or in ibisPaint X, draw three thumbnails, each the shape of an A4 poster and about the size of a playing card.",
      {ol:[
        "**Thumbnail A:** lead with **symmetrical balance** and calm space.",
        "**Thumbnail B:** lead with **scale**: one element huge, running off an edge, balanced asymmetrically.",
        "**Thumbnail C:** lead with **type and contrast** only: no pictures, the words are the image.",
        "In all three, decide the hierarchy first: what is level 1, 2 and 3?",
        "Under each thumbnail, write two principles it uses and one word for its feeling."
      ]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Hierarchy for all three: level 1 “Take what you need. Leave what you can.”; level 2 “Community Fridge” and the place; level 3 the hours and the rules.\n\nA: “Community Fridge” small and centered at the top; a simple fridge drawing in the center; the slogan centered under it on two lines; place and rules centered at the bottom. Principles: symmetrical balance, space. Feeling: friendly.\n\nB: a huge green rounded rectangle (the fridge) on the left, cut off by the edge, with a small heart on its door. The slogan in bold, flush left, in the right column; the facts below it. Principles: scale, asymmetrical balance. Feeling: confident.\n\nC: “Take what you need.” very large and dark; “Leave what you can.” equally large, in a lighter value (for example mid-gray); the facts small, flush left, at the bottom. Principles: contrast, alignment, repetition (two lines with the same structure). Feeling: direct.", label:"Models for Your turn 1"},
      "Notice that the hierarchy stays the same in all three. Only the composition changes. If your three thumbnails look alike, push them further apart: make B’s big shape bigger, and remove every picture from C."
    ]},
    {h:"Step 2: build and compare", body:[
      "Now build your thumbnails in the Design Lab. All three go in **one task**: build A, tap **☆ Save version**, then rearrange the same blocks into B and save, then into C and save. The lab keeps your versions, and you can tap **☆ Mark best** on the strongest one.",
      {h:"Your turn 2"},
      {lab:"design", tool:"poster", task:"d1u3-l11-s1", start:"poster-blank", textLabel:"Your brief", t:"Your turn 2: one message, three compositions",
       prompt:"Build three compositions of the community fridge poster from your thumbnails: calm and symmetrical, bold scale, and type only. Save each as a version. Then compare them with the Squint test, star the strongest, and write why in your notes.",
       text:"**One message, three compositions.**\n\n**The words:** Community Fridge · Take what you need. Leave what you can. · Open day and night · Corner of Elm Street and 5th Avenue · Please: no alcohol, no raw meat, and write the date on everything you leave.\n\n**Version A, calm:** symmetrical balance and generous space.\n**Version B, bold scale:** one huge shape or symbol running off an edge, asymmetrical balance.\n**Version C, type only:** no shapes or symbols; contrast of size and value; one strong left edge.\n\n**In every version:** the same three levels of hierarchy; at most two typefaces; all text readable at 100% zoom; text contrast of at least 4.5:1.\n\n**Then:** save each version, compare them with the **Squint test**, tap **☆ Mark best** on the strongest, and write one sentence about why in your notes (the lab has no place for it).\n\n**Tip:** name each version in the version list (*A calm*, *B scale*, *C type*), and use **Compare with…** to see two of them together.",
       rubric:["I saved three clearly different versions: calm, bold scale and type only","All three keep the same three levels of hierarchy","In every version, edges line up and related facts are grouped","All text is readable at 100% zoom, with at least 4.5:1 contrast","I marked one version as best and wrote in my notes why it is the strongest for this job"]},
      "How to compare is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "**How to compare your three versions.** Use three quick tests, in this order:",
      {ol:[
        "**Squint test:** with the blur on, is level 1 the first thing you see in each version?",
        "**Five-second test:** show each version to someone for five seconds. What do they remember? The slogan and the place are what matter here. **Alone?** Take a break of an hour or more, then open each version at 50% zoom for five seconds and write what you remember.",
        "**Rubric and toolbox:** go through the toolbox table at the top of this lesson for each version."
      ]},
      "Then judge, as in Unit 1’s [[design-critique|critique]] method: describe, analyze, then judge **against the job**. A community fridge must feel welcoming to everyone, including people who may feel shy about taking food. You might choose A or B for that reason, because a friendly picture helps. C can win if it feels warm rather than shouting. There is no single right answer, but there must be a reason.",
      {ex:"Starred: B. In the five-second test, two of three people remembered “take what you need” and the green fridge. The big fridge shape makes it friendly and easy to spot from across the street. A felt calm but plain; C felt a bit like an order.", label:"Example of a written reason"}
    ]},
    {h:"Step 3: judge three compositions", body:[
      {h:"Your turn 3"},
      "Judging other people’s versions helps you judge your own. A bike workshop made three compositions of the same poster: “Fix Your Bike · Free repair workshop · Saturday, 10 a.m. · Green Lane Library”.",
      {fig:'<svg viewBox="0 0 340 176"><rect class="d-panel" x="6" y="8" width="104" height="140" stroke-width="2"/><rect class="d-inkf" x="30" y="22" width="56" height="8"/><circle class="d-lup" cx="58" cy="66" r="20" stroke-width="3"/><path class="d-softf" d="M34 100 H82 V105 H34 Z M38 112 H78 V117 H38 Z M40 124 H76 V129 H40 Z"/><rect class="d-panel" x="118" y="8" width="104" height="140" stroke-width="2"/><circle class="d-lup" cx="126" cy="64" r="46" stroke-width="6"/><rect class="d-inkf" x="176" y="30" width="38" height="14"/><rect class="d-inkf" x="176" y="50" width="30" height="14"/><path class="d-softf" d="M176 108 H214 V112 H176 Z M176 118 H208 V122 H176 Z M176 128 H212 V132 H176 Z"/><rect class="d-panel" x="230" y="8" width="104" height="140" stroke-width="2"/><path class="d-softf" d="M244 24 H320 V30 H244 Z M248 44 H316 V50 H248 Z M240 64 H324 V70 H240 Z M252 84 H312 V90 H252 Z M246 104 H318 V110 H246 Z M250 124 H314 V130 H250 Z"/><text x="58" y="168" text-anchor="middle" font-weight="bold">A</text><text x="170" y="168" text-anchor="middle" font-weight="bold">B</text><text x="282" y="168" text-anchor="middle" font-weight="bold">C</text></svg>', alt:"Three poster thumbnails. A: a small dark title centered at the top, a wheel shape in the middle, three short centered lines below. B: a huge wheel cut off by the left edge, a bold two-line title on the right, three small lines at the bottom right. C: six gray lines of the same size and weight, centered, with equal gaps.", cap:"Three compositions of a bike workshop poster."},
      {ol:[
        "**Describe** each one in a sentence: what is biggest, and where are the facts?",
        "**Analyze:** for each one, what do you see first? Squint at the figure, or view it at 50% zoom.",
        "**Judge:** the workshop wants teenagers to come. Which version would you star, and why? Which one fails for any job, and why?"
      ]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Describe: A is calm and centered, with a small wheel. B has a huge wheel running off the left edge and a bold title on the right. C is six equal gray lines.\nAnalyze: in A, the wheel comes first and the title is small. In B, the wheel and then the title. In C, nothing comes first.\nJudge: B for teenagers. The big wheel is bold and easy to spot from across a room, and the title is level 2 right next to it. C fails for any job: it has no hierarchy, so no entry point.", label:"Model answer to Your turn 3"},
      "A could work for a quieter audience, but its title is too small to be level 1 or 2. Your judgment may differ from the model, as long as your reason is about the job and what people see first."
    ]},
    {h:"Common mistakes in practice", body:[
      {table:[["Mistake","Better"],["Polishing the first idea","Make three different versions, then choose"],["Three versions that look almost the same","Lead each with a different principle"],["Choosing the version you like best","Choose the one that does the job best, with a reason"],["Changing the hierarchy between versions","Keep the same levels; change the composition"],["Skipping the tests","Squint, do a five-second test, check the rubric"]]}
    ]},
    {h:"Key words", body:[
      {terms:["visual-composition","design-element","design-principle","visual-hierarchy","thumbnail-sketch","design-critique"]},
      "Read more: [section 3.3 of the BCcampus textbook](https://opentextbc.ca/graphicdesign/chapter/3-3-compositional-principles-strategies-for-arranging-things-better/), as a review of all the principles in this unit."
    ]}
   ],
   try:[
    {id:"d1u3-l11-x1", after:0, type:"match", q:"Match each problem to the principle that most directly fixes it.", pairs:[
      ["Everything touches the edges and feels cramped","Space","With margins and gaps, the design has room to breathe."],
      ["Nothing stands out; every line is the same","Contrast and emphasis","Make one line clearly different, and it will stand out."],
      ["Every block starts at a different place on the left","Alignment","Line up the left edges of the blocks on one shared line."],
      ["The date is at the top and the time at the bottom","Proximity","The date and the time belong together, so put them next to each other."],
      ["The slides in a deck don’t look related","Repetition","When type, colors and layout repeat, the slides look related."]
    ]},
    {id:"d1u3-l11-x2", after:1, type:"mcq", q:"Why make three different compositions before choosing one?", options:[
      {t:"To compare real options instead of polishing the first idea", ok:true, why:"When you compare different versions, you usually end up with a stronger design."},
      {t:"Because clients always want three designs", why:"Clients don’t always want three designs. The habit helps you as the designer, whatever the client asks for."},
      {t:"To make sure every principle appears in every single version", why:"Each version is led by different principles, so no version has to show them all."},
      {t:"So the final poster can combine all three versions on one page", why:"You choose one version and improve it. You don’t paste all three together."}
    ]},
    {id:"d1u3-l11-x3", after:1, type:"sort", q:"Review: is each one an element or a principle?", buckets:["Element","Principle"], items:[
      {t:"Texture", b:0, why:"Texture is a surface quality you can see or feel, so it is an element."},
      {t:"Hierarchy", b:1, why:"Hierarchy is an order of importance that arranges elements, so it is a principle."},
      {t:"Shape", b:0, why:"A shape is an area with an edge, so it is an element."},
      {t:"Proximity", b:1, why:"Proximity is a way of grouping by distance, so it is a principle."},
      {t:"Value", b:0, why:"Value is how light or dark something is, so it is an element."},
      {t:"Rhythm", b:1, why:"Rhythm is repetition with timing that arranges elements, so it is a principle."}
    ]},
    {id:"d1u3-l11-x4", after:3, type:"mcq", q:"A library needs a notice about its new rules. Which kind of composition usually suits it best?", options:[
      {t:"Calm and symmetrical, with clear hierarchy", ok:true, why:"People need to read rules easily and trust them, and a calm layout helps with both."},
      {t:"Bold scale, with a huge shape cut off by the edge so that the notice feels exciting", why:"People come to a rules notice for information, so it doesn’t need drama."},
      {t:"Type only, with words in four colors at different angles", why:"With mixed angles and four colors, the rules would be hard to read."},
      {t:"None: rules notices don’t need composition", why:"Every design has a composition, whether somebody planned it or not."}
    ]},
    {id:"d1u3-l11-x5", after:5, type:"order", q:"Put these steps for comparing your three versions in a sensible order.", items:[
      {t:"Squint test each version", why:"You can do the squint test quickly and alone, and it shows you what stands out."},
      {t:"Five-second test with another person", why:"Next, find out what another person really remembers."},
      {t:"Go through the rubric and the toolbox table", why:"Now you check the details, row by row."},
      {t:"Star the strongest and write why", why:"You judge last. Think about the job of the design, and give a reason for your choice."}
    ]},
    {id:"d1u3-l11-x6", after:5, type:"mcq", q:"In a five-second test, your tester remembers “Community Fridge” but not “Take what you need”, which you meant as level 1. What should you do?", options:[
      {t:"Make the slogan clearly bigger or stronger than the name, then test again", ok:true, why:"The slogan is level 1, so people should see it first. Fix the hierarchy, then test again."},
      {t:"Nothing; the tester read it wrong", why:"The tester didn’t do anything wrong. The test shows what people really notice."},
      {t:"Add a third typeface to the slogan, and also an underline and a star, to make it special", why:"Extra styles add noise. Size and value are clearer tools."},
      {t:"Remove the name completely", why:"The name is still useful at level 2. Only the order needs fixing."}
    ]},
    {id:"d1u3-l11-x8", after:8, type:"mcq", q:"Six lines of text are the same size, weight and color, centered, with equal gaps. What is the main problem?", options:[
      {t:"There is no hierarchy, so the eye has no entry point", ok:true, why:"All six lines look equally important, so the eye doesn’t know where to start."},
      {t:"Centered text can never be used on a poster", why:"Centered text can work on a poster. The trouble here is that all the lines are equal."},
      {t:"Six lines is too few for a poster", why:"A poster can work well with only a few lines if their levels are clear."},
      {t:"The gray color should be replaced with a texture", why:"Texture behind the text would make it harder to read, and the lines would still all be equal."}
    ]}
   ],
   apply:{intro:"Use this practice in your own life. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Three ways for a real job", how:["Choose a real message: a notice for your building, an invitation, a sign for a club.","Make three quick compositions, test them, and use the strongest."]},
     {t:"Judge in the street", how:["Find two posters for similar events near you.","Describe, analyze and judge them against their job, as in Your turn 3."]},
     {t:"Reflect", how:["Which principle will you check first in everything you make?"]}
   ], proof:"Three thumbnails and three saved compositions, with a reason for your favorite, and a written judgment of three compositions."},
   read:[{book:"gdppf", where:"Chapter 3 “Design Elements, Design Principles, and Compositional Organization”", note:"Optional. The whole chapter, as a review of this unit."}],
   sources:[
     {t:"Graphic Design and Print Production Fundamentals, 3.3 Compositional Principles (BCcampus, CC BY 4.0)", url:"https://opentextbc.ca/graphicdesign/chapter/3-3-compositional-principles-strategies-for-arranging-things-better/"}
   ]
  },
  /* ===================== LESSON 13 · Practice: the night market again ===================== */
  {id:"d1u3-l13", title:"Practice: the night market again", minutes:65,
   hook:{q:"You will compare your lesson 1 poster with a new one. What is the most useful way to compare them?", options:["Describe each, analyze what people see first, then judge against the job","Ask which one looks prettier","Count how many colors and fonts each uses"], answer:0,
     reveal:"**Describe, analyze, then judge against the job.** Taste and counting tell you little. What matters is whether people walking past notice the poster and find the day, time and place. In this lesson you plan, build and then compare, and you will see how much the unit has changed the way you see design."},
   goals:[
     "Plan a poster by ranking facts and sketching thumbnails",
     "Redo your starting night market poster in the Design Lab",
     "Compare your two versions by describing, analyzing and judging them against the job"
   ],
   learn:[
    {h:"Back to the start", body:[
      {lead:"In lesson 1 you made a night market poster before learning anything. Now you make it again, with the whole unit behind you."},
      "This lesson has three steps. First, plan on paper: rank the facts and sketch. Then build the poster in the Design Lab. Last, compare it with your first version, using the describe, analyze and judge method from Unit 1’s [[design-critique|critique]].",
      "Keep the toolbox table from lesson 12 open beside you. It is a checklist of everything you learned in this unit: point, line and shape, space, value, balance, contrast, hierarchy, alignment and proximity, repetition, scale and grouping.",
      {tip:"Don’t open your lesson 1 poster yet. Plan the new one first, then compare at the end."}
    ]},
    {h:"Plan the poster", body:[
      {h:"Your turn 1"},
      "Plan before you build. Use paper and a pencil.",
      {ex:"Title: Night Market\nSubtitle: Street food, live music and local crafts\nWhen: Every Friday in August, 6–11 p.m.\nWhere: Harbor Square, by the old ferry pier\nExtra: Free entry · Bring your own cup", label:"The facts (the same as in lesson 1)"},
      {ol:[
        "Sort the facts into three levels. Level 1 is one item.",
        "Decide which facts form groups.",
        "Draw two or three thumbnails, each led by a different principle: for example balance, scale or type only.",
        "Star the thumbnail you will build, and write one reason."
      ]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Level 1: Night Market.\nLevel 2, as one group: Every Friday in August, 6–11 p.m. · Harbor Square, by the old ferry pier.\nLevel 3, as one group: Street food, live music and local crafts · Free entry · Bring your own cup.\nThumbnails: A calm and centered; B a row of lanterns growing in size, the biggest off the right edge; C type only, “Night Market” huge on two lines.\nStarred: B, because lanterns say “night” and “market” at once, and the size change pulls the eye to the title.", label:"Model answer to Your turn 1"},
      "Some people put the subtitle at level 2, because food and music are what bring people. That is a fair choice. What matters is that the day, time and place stay together and are easy to find."
    ]},
    {h:"Build it in the lab", body:[
      "Now build the thumbnail you starred. Use anything you learned in this unit. The lab will lay your starting version over this one, with a handle you drag to wipe between them.",
      {h:"Your turn 2"},
      {lab:"design", tool:"poster", task:"d1u3-l1-s0-after", start:"poster-blank", textLabel:"Your brief", t:"Final task: a night market poster",
       prompt:"Make the A4 night market poster again, using what you learned in this unit. Put every fact from the brief on it, and arrange them so people notice the poster and find the day, time and place quickly. Then save, and compare it with your starting version.",
       text:"**Final task: a night market poster.**\n\nThis is the same task as in lesson 1: imagine that your town holds this market.\n\n**Title:** “Night Market”\n**Subtitle:** “Street food, live music and local crafts”\n**When:** “Every Friday in August, 6–11 p.m.”\n**Where:** “Harbor Square, by the old ferry pier”\n**Extra:** “Free entry · Bring your own cup”\n\n**Ideas from this unit:** rank the facts into three levels; choose one focal point; use space, alignment and proximity to group the facts; pick a kind of balance; use scale for drama; check value with the Squint test, and select each text to read its contrast under Color. A few quick thumbnails first will help.\n\nWhen you save, the lab shows your starting version and this one together, with a wipe handle to drag.",
       rubric:["Every fact from the brief is on my poster","One thing clearly stands out first","The day, time and place are easy to find together","Related facts are grouped, and edges line up","I saved my poster in the lab"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Built from thumbnail B in the model for Your turn 1.\nBackground: deep navy (#1B2A4A).\nTop half: a row of seven paper lanterns made from gold circles of growing size (progressive rhythm), the biggest cut off by the right edge (scale).\nLevel 1: “Night Market” in very large, bold white type, flush left on the left margin, over the lower half.\nLevel 2: “Every Friday in August, 6–11 p.m.” and “Harbor Square, by the old ferry pier”, bold, light gold (#F2D492), grouped right under the title.\nLevel 3: “Street food, live music and local crafts” and “Free entry · Bring your own cup”, small, regular weight, at the bottom left.\nEverything starts on the same left edge. Contrast: white on navy about 14:1; light gold on navy about 10:1.", label:"Model answer to Your turn 2"},
      "This model uses most of the toolbox. The lanterns give shape and rhythm. Light on dark gives value contrast. The big lantern and title give scale. One left edge gives alignment, two fact groups show proximity, and there are three levels of hierarchy. Your poster can look very different and be just as strong. Check it against the rubric."
    ]},
    {h:"Compare your two posters", body:[
      {h:"Your turn 3"},
      "Open the comparison in the Design Lab and drag the wipe slider, or tap **Export PNG** and look at the two pictures side by side in your gallery. In your notes, describe, analyze and judge **each** version:",
      {ol:["**Describe:** what is biggest? Where are the day, time and place? What is the balance?","**Analyze:** what do people see first, second and third? Which principles from this unit can you name?","**Judge:** which does the job better for people walking past a store window? Why?"]},
      "Then answer two more questions: **which principle made the biggest difference?** And **which one do you still find hard?**",
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Start: the title was centered at the top, medium size. All the facts were in one centered list, the same size, with equal gaps. With the Squint test on, it was one gray block.\nFinal: three levels, one left edge, two fact groups, a big lantern shape for scale and a dark background for contrast. My tester remembered “Night Market”, “Fridays” and “harbor”.\nBiggest difference: hierarchy and proximity.\nStill hard: balance. My first version tipped to the left until I moved the big lantern to the right.", label:"Example comparison"},
      "Your comparison will be different. A strong one names what people see first in each version, links it to the job, and names the principles that made the difference."
    ]},
    {h:"Keep going", body:[
      "You now have a visual grammar: elements to work with, principles to arrange them, and the Gestalt ideas that explain why many of them work. Every later unit in this track uses these words.",
      "Next, Unit 4 is about **color**: how we see it, how to choose palettes, what colors mean in different cultures, and how to make color accessible. You already know one of its most important ideas from lesson 3: value often matters more than hue.",
      {tip:"Keep the toolbox table from lesson 12. When a design feels wrong, go through it one row at a time."}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Building right away, without a plan","Rank the facts and sketch thumbnails first"],["Copying your first poster and polishing it","Start fresh, then compare"],["Judging only by taste: “I like the blue one”","Judge against the job: what do people see first?"],["Changing everything at once","Name the one or two principles that made the biggest difference"],["Stopping at the comparison","Note what you still find hard, and practice it in the next unit"]]}
    ]},
    {h:"Key words", body:[
      {terms:["visual-hierarchy","visual-composition","design-critique","focal-point"]},
      "Read more: [section 3.3 of the BCcampus textbook](https://opentextbc.ca/graphicdesign/chapter/3-3-compositional-principles-strategies-for-arranging-things-better/), as a review of the principles you used."
    ]}
   ],
   try:[
    {id:"d1u3-l13-x1", after:0, type:"order", q:"Put the steps of this lesson in a sensible order.", items:[
      {t:"Rank the facts into three levels", why:"Before you draw anything, decide which facts matter most."},
      {t:"Sketch two or three thumbnails", why:"Sketching on paper is quick, so you can try several ideas."},
      {t:"Build the starred thumbnail in the lab", why:"You only build the option that you chose."},
      {t:"Compare with your first poster", why:"You judge at the end, when you can see both versions side by side."}
    ]},
    {id:"d1u3-l13-x2", after:2, type:"mcq", q:"Which fact from the night market brief belongs at level 1?", options:[
      {t:"Night Market", ok:true, why:"These two words say what the event is, so people notice the poster."},
      {t:"Free entry · Bring your own cup", why:"These facts are useful, but first people need to know what the event is."},
      {t:"Harbor Square, by the old ferry pier", why:"The place belongs at level 2, together with the day and the time."},
      {t:"Street food, live music and local crafts", why:"This line explains what happens at the event, so it supports the title."}
    ]},
    {id:"d1u3-l13-x3", after:2, type:"mcq", q:"Which poster thumbnail has a clear entry point?", fig:'<svg viewBox="0 0 340 170"><rect class="d-panel" x="40" y="8" width="104" height="134" stroke-width="2"/><path class="d-softf" d="M56 26 H128 V32 H56 Z M60 46 H124 V52 H60 Z M54 66 H130 V72 H54 Z M62 86 H122 V92 H62 Z M58 106 H126 V112 H58 Z"/><rect class="d-panel" x="196" y="8" width="104" height="134" stroke-width="2"/><rect class="d-inkf" x="208" y="22" width="80" height="22"/><rect class="d-inkf" x="208" y="48" width="56" height="22"/><path class="d-inkf" d="M208 88 H276 V94 H208 Z M208 100 H264 V106 H208 Z"/><path class="d-softf" d="M208 122 H270 V125 H208 Z M208 130 H254 V133 H208 Z"/><text x="92" y="162" text-anchor="middle" font-weight="bold">A</text><text x="248" y="162" text-anchor="middle" font-weight="bold">B</text></svg>', alt:"Two poster thumbnails. A: five centered gray lines of the same size. B: a very large dark title on two lines, two bold medium lines below it, and two small light lines at the bottom, all flush left.", cap:"Two plans for the night market poster.", options:[
      {t:"A", why:"All the lines in A are equal, so nothing comes first."},
      {t:"B", ok:true, why:"The large title is level 1. The eye starts there and then moves to the bold facts."}
    ]},
    {id:"d1u3-l13-x4", after:4, type:"mcq", q:"In the model poster, gold lanterns grow in size along a row, and the biggest is cut off by the edge. Which two ideas from this unit does that use?", options:[
      {t:"Progressive rhythm and scale", ok:true, why:"The lanterns grow step by step, which is a progressive rhythm. The huge lantern that is cut off uses scale."},
      {t:"Closure and common fate", why:"The lanterns don’t move, and you don’t have to complete a shape in your mind."},
      {t:"Symmetrical balance and figure–ground", why:"The row gets bigger toward one end, so it’s asymmetrical. Figure and ground aren’t the main idea here either."},
      {t:"Texture and optical alignment", why:"The lanterns are separate shapes, so you don’t see them as a texture."}
    ]},
    {id:"d1u3-l11-x7", after:6, type:"mcq", q:"Which sentence from a before-and-after comparison is a judgment linked to the job?", options:[
      {t:"“I like the navy one more, because navy has always been my favorite color of all.”", why:"The sentence is only about taste. It gives no reason linked to the job."},
      {t:"“The final version uses a navy background.”", why:"The sentence describes the poster, but it doesn’t judge it."},
      {t:"“In the final one, people find the day and place first, as the job needs.”", ok:true, why:"The sentence links what people see to the purpose of the poster."},
      {t:"“The first one is bad.”", why:"The sentence is a judgment, but it gives no reason, so nobody can learn from it."}
    ]},
    {id:"d1u3-l13-x5", after:6, type:"sort", q:"Sort these comparison sentences: describe, analyze or judge?", buckets:["Describe","Analyze","Judge"], items:[
      {t:"“The first poster has a centered title in medium size.”", b:0, why:"The sentence only says what is on the poster."},
      {t:"“In the new one, the eye goes to the title, then to the date.”", b:1, why:"The sentence says how the design guides the viewer’s eye."},
      {t:"“The new one does the job better: people find the day and place at once.”", b:2, why:"The sentence says which poster does the job better, and it gives a reason."},
      {t:"“The new poster has a navy background and gold lanterns.”", b:0, why:"The sentence lists what you can see."},
      {t:"“With the Squint test on, the first poster is one gray block.”", b:1, why:"The sentence explains why nothing on the first poster stands out."}
    ]}
   ],
   apply:{intro:"Use this practice in your own life. You can do it at any time and come back to the lesson later.", tasks:[
     {t:"Redo something old", how:["Find something you made before this unit: a flyer, a slide, a sign.","Make a new version, then compare the two as you did in Your turn 3."]},
     {t:"Teach someone", how:["Show a friend your two night market posters.","Explain the three principles that made the biggest difference."]},
     {t:"Reflect", how:["Which principle do you still find hard? Write one way to practice it."]}
   ], proof:"A ranked plan with thumbnails, a final night market poster saved in the Design Lab, and a written comparison of your two versions."},
   read:[{book:"gdppf", where:"Chapter 3 “Design Elements, Design Principles, and Compositional Organization”", note:"Optional. The whole chapter, as a review of this unit."}],
   sources:[
     {t:"Graphic Design and Print Production Fundamentals, 3.3 Compositional Principles (BCcampus, CC BY 4.0)", url:"https://opentextbc.ca/graphicdesign/chapter/3-3-compositional-principles-strategies-for-arranging-things-better/"}
   ]
  }
  ],
  cpBank:[
   {id:"d1u3-cp01", lesson:"d1u3-l1", level:2, q:"A menu lists dishes on the left and prices on the right, far apart. Which small addition helps the eye travel from each dish to its price?", options:[
     {t:"A row of dots between each dish and its price", ok:true, why:"The dots make a line, and the eye follows it from the dish to the price."},
     {t:"A thick box around the whole menu", why:"A box frames the whole menu, but it doesn’t lead from a dish to its price."},
     {t:"A large organic shape behind the prices", why:"A shape makes the prices look heavier, but it doesn’t connect each one to its dish."},
     {t:"A bigger title at the top", why:"A bigger title doesn’t help anyone read across a row."}
   ]},
   {id:"d1u3-cp02", lesson:"d1u3-l2", level:2, q:"White text is hard to read on a busy photo of a crowded street. Which fix uses figure–ground best?", options:[
     {t:"Put the text on a plain panel or a calm, dark part of the photo", ok:true, why:"On a calm ground, the text becomes a stable figure."},
     {t:"Make the letters thinner and lighter so they look more elegant", why:"Thin letters get lost on a busy photo even more easily."},
     {t:"Add a second busy photo behind the first one", why:"A second photo makes the ground even busier."},
     {t:"Use five colors for the letters", why:"Letters in many colors are harder to separate from the photo."}
   ]},
   {id:"d1u3-cp03", lesson:"d1u3-l3", level:2, q:"Orange text on a red background looks bold on screen, but nearly disappears on a black-and-white copy. What is the cause?", options:[
     {t:"The two colors have almost the same value", ok:true, why:"A gray copy keeps only the values. If two values are almost the same, the text and the background merge."},
     {t:"Orange is not a real color", why:"Orange is a real color. Think about what a gray copy keeps and what it loses."},
     {t:"The copier is broken", why:"The copier works fine. Any gray copy would show the same problem."},
     {t:"The text is too large", why:"Large text can disappear too if there’s too little value contrast."}
   ]},
   {id:"d1u3-cp04", lesson:"d1u3-l4", level:3, q:"A poster has a large photo on the left and nothing on the right, so it tips left. The photo must stay on the left, and the designer can’t add another photo. What is a good fix?", options:[
     {t:"Place a compact, dark block of text toward the right edge", ok:true, why:"A smaller dark element far from the center can balance a big pale one."},
     {t:"Make the photo bigger so that it fills more of the left side", why:"A bigger photo makes the left side even heavier, and it’s too heavy already."},
     {t:"Add a thin pale line on the right", why:"A thin, pale line is too light to balance the photo."},
     {t:"Center the photo and leave both sides empty", why:"The brief says that the photo must stay on the left."}
   ]},
   {id:"d1u3-cp05", lesson:"d1u3-l5", level:2, q:"An app screen has a gray “Pay now” button that looks just like the gray “Back” button. What should change first?", options:[
     {t:"Make “Pay now” stronger in several ways, and “Back” quieter", ok:true, why:"“Pay now” is the main action, so it should be the focal point. Use more than one kind of contrast."},
     {t:"Make both buttons bright red so that people notice them quickly", why:"If both buttons are bright red, neither one stands out."},
     {t:"Make “Pay now” a slightly darker gray", why:"A slightly darker gray is easy to miss."},
     {t:"Remove the “Back” button", why:"Some people may still need to go back, so keep the button."}
   ]},
   {id:"d1u3-cp06", lesson:"d1u3-l6", level:2, q:"In a five-second test, people remember the sponsor’s logo but not the event name. What does this tell you?", options:[
     {t:"The hierarchy is wrong: the logo is acting as level 1", ok:true, why:"The test shows what people really see first, and here that’s the logo."},
     {t:"The test failed and should be ignored", why:"The test didn’t fail. It told you something useful about your poster."},
     {t:"The event name should be removed", why:"People need the event name, so make it stronger. Don’t remove it."},
     {t:"The poster needs more text so the event name is explained", why:"With more text, the order would be even less clear."}
   ]},
   {id:"d1u3-cp07", lesson:"d1u3-l7", level:2, q:"In a report, each heading is exactly halfway between two paragraphs. What is the simplest improvement?", options:[
     {t:"Put more space above each heading than below it", ok:true, why:"The heading is then close to the text that it introduces."},
     {t:"Center all the headings", why:"A centered heading is still halfway between the two paragraphs, so people can’t tell where it belongs."},
     {t:"Make the headings red", why:"A red heading is still halfway between the two paragraphs."},
     {t:"Remove all the space above and below each heading", why:"Without any space around them, the headings no longer stand out."}
   ]},
   {id:"d1u3-cp08", lesson:"d1u3-l8", level:2, q:"A club’s posters each use a different typeface, color and layout, and people don’t recognize them as the club’s. What would help most?", options:[
     {t:"Repeat a few features on every poster", ok:true, why:"When a few features repeat, people recognize the posters as one series."},
     {t:"Make each poster even more different", why:"If the posters differ even more, they’re harder to recognize."},
     {t:"Add more decoration to every poster", why:"Decoration alone doesn’t make the posters look like a family."},
     {t:"Use a new symbol and a new slogan for every poster", why:"If everything changes each time, people have nothing to recognize."}
   ]},
   {id:"d1u3-cp09", lesson:"d1u3-l9", level:2, q:"Town B has twice as many trees as town A. Which picture is honest?", options:[
     {t:"Two bars of the same width, B’s twice as tall as A’s", ok:true, why:"The bars have the same width, so the bar for B has twice the height and twice the area."},
     {t:"A tree for B drawn twice as tall and twice as wide as A’s", why:"A tree twice as tall and twice as wide has four times the area, so it exaggerates."},
     {t:"A tree for B three times as tall as A’s", why:"Town B has twice as many trees, not three times as many."},
     {t:"Two trees the same size, labeled with different numbers", why:"If the trees are the same size, the picture hides the difference."}
   ]},
   {id:"d1u3-cp10", lesson:"d1u3-l10", level:2, q:"On a form, each section is on its own pale card. Which Gestalt principle makes the sections read as groups?", options:[
     {t:"Common region", ok:true, why:"Each card has an edge around it, and people see the things inside as a group."},
     {t:"Closure", why:"Closure is when you complete something unfinished in your mind, and the cards are complete."},
     {t:"Common fate", why:"Common fate is about things that move together, and nothing here is moving."},
     {t:"Apparent movement", why:"Apparent movement is about seeing motion, not about seeing groups."}
   ]},
   {id:"d1u3-cp11", lesson:"d1u3-l12", level:3, q:"A blog says: “Gestalt laws prove that every viewer will see your logo exactly the way you intend.” What is the best response?", options:[
     {t:"They are tendencies that vary between people; test with viewers", ok:true, why:"Researchers today describe the principles as tendencies."},
     {t:"Agree: the laws are exact", why:"The principles can’t predict exactly what each person will see."},
     {t:"Gestalt ideas were completely disproved by brain research in the 1950s", why:"Only Köhler’s brain-field theory was not supported. The grouping effects are well supported."},
     {t:"Gestalt principles only apply to therapy", why:"Gestalt therapy is a different field that only borrowed the word."}
   ]},
   {id:"d1u3-cp12", lesson:"d1u3-l11", level:2, q:"You made three compositions of one message. How should you choose?", options:[
     {t:"Test them and choose the best for the job, with a reason", ok:true, why:"Think about the job of the design, and use what your tests showed."},
     {t:"Choose the one you made last", why:"The version you made last isn’t better just because it’s the last one."},
     {t:"Choose the one with the most colors", why:"A design doesn’t get stronger just because it has more colors."},
     {t:"Combine the best parts of all three versions into one new page", why:"If you paste parts of three versions together, the design usually gets weaker."}
   ]},
   {id:"d1u3-cp13", lesson:"d1u3-l13", level:2, q:"You compare your first and final posters. Which sentence is a judgment linked to the job?", options:[
     {t:"“In the final one, people find the day and place first, as the job needs.”", ok:true, why:"The sentence links what people see to the purpose of the poster."},
     {t:"“The final one has a navy background.”", why:"The sentence describes the poster, but it doesn’t judge it."},
     {t:"“I like the final one more.”", why:"The sentence is only about taste, and it gives no reason."},
     {t:"“The first one uses four lines of text.”", why:"The sentence describes the poster, but it doesn’t judge it."}
   ]}
  ],
  codex:[
   {id:"elements-point-line-shape", title:"Elements of design: point, line and shape", aka:["design elements","visual elements","point line plane","geometric and organic shapes"], tags:["design basics","elements"],
    summary:"The simplest parts of any design, what each one does, and how they build on each other.",
    levels:{
     starter:[
      "Designers separate **elements**, the things you can see and place (point, line, shape, space, value, texture, color and type), from **principles**, the ways of arranging them (balance, contrast, hierarchy, alignment, proximity, repetition, scale). Elements are like words; principles are like grammar.",
      "A **point** is a dot or small mark. Alone on an empty page it pulls the eye; in a row it reads as a line; in large numbers it becomes texture. A **line** is a point that moves: it separates, connects, leads the eye, outlines and expresses feeling. A **shape** is an area with an edge. **Geometric** shapes (circle, square, triangle) feel built and ordered; **organic** shapes (leaf, cloud, stone) feel natural.",
      {key:"Give every point, line and shape a job."}
     ],
     builder:[
      "Lines carry feeling through direction and edge. Level lines feel calm, diagonals feel active, zigzags feel tense, soft waves feel gentle. Some lines are never drawn: a row of aligned edges, a person’s gaze or a path in a photo makes an **implied line** that the eye still follows.",
      "Simple shapes combine into symbols. A triangle on a square reads as a house; two circles and a few lines read as a bicycle. Good icons keep only the shapes that make the thing recognizable, because fine detail disappears at small sizes.",
      "Shapes also carry feeling before anyone reads a word. In the bouba/kiki test, first run by Wolfgang Köhler in 1929 with other made-up words, most people match a spiky shape with “kiki” and a round one with “bouba”. A 2022 study with speakers of 25 languages found the effect clearly in 17 of them, so it is widespread but not universal."
     ],
     pro:[
      "Bauhaus teachers wrote about these elements directly. Wassily Kandinsky’s *Point and Line to Plane* (1926) treated the point, the line and the plane (the flat surface) as the basic grammar of a picture; Paul Klee’s *Pedagogical Sketchbook* (1925) described “an active line on a walk”. Textbooks today still use “plane” and “shape” almost as synonyms.",
      "Be careful with fixed meanings. Sharp and round shapes reliably feel different, but a shape’s meaning depends on context and culture: a triangle is “warning” on a road sign and “play” on a media player. Use the feeling a shape carries, then test with real people from the audience.",
      "Lists of elements differ between books. Some add form (three-dimensional shape), some separate color and type, some count space as a principle. The lists are tools for seeing and talking, not a fixed theory."
     ]
    },
    related:["space-figure-ground","value-and-texture","composition-practice"],
    read:[{book:"gdppf", where:"Chapter 3, Section 3.2 “Visual Elements — Basic Things That Can be Seen”"}],
    sources:[{t:"Graphic Design and Print Production Fundamentals, 3.2 Visual Elements (BCcampus)", url:"https://opentextbc.ca/graphicdesign/chapter/3-2-visual-elements-basic-things-that-can-be-seen/"},{t:"Ćwiek et al. (2022), The bouba/kiki effect is robust across cultures and writing systems", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC8591387"}],
    checked:"2026-12"},
   {id:"space-figure-ground", title:"Space and figure–ground", aka:["white space","negative space","positive space","figure and ground","Rubin vase"], tags:["design basics","space","perception"],
    summary:"Empty space as a designed element, and how the eye splits a scene into figure and background.",
    levels:{
     starter:[
      "**Space** is the area around and between things. The things you place are **positive space**; the area around them is **negative space**, often called white space even when it isn’t white. Negative space has a shape too.",
      "Space shows structure. Small gaps inside a group, larger gaps between groups and clear margins around the edges let the eye find its way. A crowded design is often fixed without removing a word, just by adding space.",
      {key:"Empty space is not wasted space."}
     ],
     builder:[
      "**Figure–ground** is how the eye separates what it looks at (the figure) from what lies behind it (the ground). The Danish psychologist Edgar Rubin studied it in 1915; his best-known example can be seen as a vase or as two faces, but not both at once.",
      "There are three kinds. **Stable**: one shape is clearly the figure, as with text on plain paper. **Reversible**: figure and ground can swap, which suits clever logos and posters. **Ambiguous**: neither is clearly the figure, as in a checkerboard, which suits patterns but not information.",
      "Shapes become the figure more easily when they are smaller, enclosed, strongly contrasting with the background, or lower in the picture. Text on a busy photo fails because the letters and the background compete to be the figure: use a calm area, a plain panel or a darker image."
     ],
     pro:[
      "Logos often hide a second image in negative space. The FedEx logo by Lindon Leader (1994) has an arrow between the E and the x, and many people notice it only when someone points it out, which shows how easily the eye ignores ground.",
      "The right amount of space depends on the job. A luxury advertisement may be mostly empty; a schedule needs space mainly between groups; a newspaper front page is dense on purpose. Different traditions also think about emptiness: Chinese ink painting speaks of “leaving white” (*liúbái*), and Japanese *ma* is often linked with intervals and empty space. Avoid turning such words into claims that a whole culture is “minimal”."
     ]
    },
    related:["elements-point-line-shape","alignment-and-proximity","gestalt-in-design"],
    read:[{book:"gdppf", where:"Chapter 3, Section 3.2 “Visual Elements — Basic Things That Can be Seen”"}],
    sources:[{t:"Graphic Design and Print Production Fundamentals, 3.2 Visual Elements (BCcampus)", url:"https://opentextbc.ca/graphicdesign/chapter/3-2-visual-elements-basic-things-that-can-be-seen/"},{t:"Wagemans et al. (2012), A century of Gestalt psychology in visual perception I", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC3482144"}],
    checked:"2026-12"},
   {id:"value-and-texture", title:"Value and texture", aka:["lightness","tone","grayscale test","notan","visual texture","tactile texture"], tags:["design basics","value","accessibility"],
    summary:"Light and dark as the basis of readability, and how to use texture without hurting it.",
    levels:{
     starter:[
      "**Value** is how light or dark something is. The difference in value between text and its background, **value contrast**, is the main reason text is readable. Two colors that look very different, such as red and green, can have almost the same value, and then text in one on the other nearly disappears in gray.",
      "Check with a **grayscale test**: remove the color and look again. Then measure with a contrast checker. WCAG 2.2 asks for 4.5:1 for normal text and 3:1 for large text and important graphics.",
      {key:"Value carries the message; color adds the feeling."}
     ],
     builder:[
      "Value contrast matters for many people: the US National Eye Institute says about 1 in 12 men have a color vision deficiency, and many more people read printouts in black and white, in bright sun or on dim screens.",
      "Plan in value first. A **notan** sketch uses only two or three values to place the big light and dark shapes. The American teacher Arthur Wesley Dow used the Japanese word in *Composition* (1899). Put the strongest value contrast where you want people to look first.",
      "**Texture** is surface quality. **Tactile** texture can be felt (thick paper, embossing); **visual** texture is only seen (a photo of bark, a dot pattern). Visual textures are built from repeated points and lines."
     ],
     pro:[
      "Texture lowers figure–ground contrast, so keep it to large areas: backgrounds, big shapes, the inside of a large title, a band at the edge. Never put small text, form fields or numbers people must read on a texture.",
      "Craft traditions are rich sources: Indonesian batik and Yoruba adire cloth use resist-dyeing to leave lines, crackles and dots. Borrow with knowledge and credit, and avoid sacred or family designs.",
      "The contrast ratio is calculated from relative luminance, not from how “different” colors feel. That is why a measured check beats a visual guess, especially with saturated colors such as red, orange and blue."
     ]
    },
    related:["contrast-and-emphasis","design-ethics-accessibility","space-figure-ground"],
    read:[{book:"gdppf", where:"Chapter 3, Section 3.3 “Compositional Principles — Strategies for Arranging Things Better”"}],
    sources:[{t:"W3C: Understanding WCAG 2.2, SC 1.4.3 Contrast (Minimum)", url:"https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum"},{t:"W3C: Understanding WCAG 2.2, SC 1.4.11 Non-text Contrast", url:"https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast"},{t:"National Eye Institute: Color blindness", url:"https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/color-blindness"}],
    checked:"2026-12"},
   {id:"visual-balance-guide", title:"Visual balance", aka:["balance","visual weight","symmetry","asymmetry","radial balance","rule of thirds"], tags:["design principles","balance"],
    summary:"How visual weight works, the three kinds of balance, and when to choose each.",
    levels:{
     starter:[
      "A design feels **balanced** when no part seems about to tip over. Every element has **visual weight**: how strongly it pulls the eye. Large, dark, strongly colored, busy and isolated things are heavy; faces are heavy too. Like a seesaw, a small dark shape far from the center can balance a big pale one near it.",
      "There are three kinds of balance: **symmetrical** (one side mirrors the other), **asymmetrical** (different sides, equal weights) and **radial** (elements spread from a center).",
      {key:"Balance weight, not shapes."}
     ],
     builder:[
      "Choose balance for the feeling the job needs. Symmetry feels calm, formal and trustworthy: invitations, certificates, memorial notices. Asymmetry feels lively and modern: festivals, sports, apps; Swiss Style used it on a grid. Radial balance feels focused and complete: badges, seals, single big announcements.",
      "All three appear in many traditions: four-part mirrored garden plans in Mughal India, radial Japanese family crests, Islamic star rosettes, rose windows and mandalas, and off-center subjects in Chinese and Japanese ink painting.",
      "Check balance by squinting or blurring. If the page tips, move, lighten or shrink what is too heavy, or add weight on the other side."
     ],
     pro:[
      "Weight cues combine and compete: a small saturated red shape can outweigh a large gray one; a photo of a face can outweigh a block of text several times its size. Treat the cues as tendencies and judge by eye and by testing.",
      "The **rule of thirds**, described by John Thomas Smith in 1797, places important things on lines that divide the frame into thirds. It is a useful habit for off-center focal points, not a law; many strong images ignore it.",
      "Deliberate imbalance can express tension or instability when that is the message. Use it on purpose, never by accident."
     ]
    },
    related:["contrast-and-emphasis","swiss-style-grid","scale-and-proportion"],
    read:[{book:"gdppf", where:"Chapter 3, Section 3.3 “Compositional Principles — Strategies for Arranging Things Better”"}],
    sources:[{t:"Graphic Design and Print Production Fundamentals, 3.3 Compositional Principles (BCcampus)", url:"https://opentextbc.ca/graphicdesign/chapter/3-3-compositional-principles-strategies-for-arranging-things-better/"}],
    checked:"2026-12"},
   {id:"contrast-and-emphasis", title:"Contrast and emphasis", aka:["contrast","emphasis","focal point","pop-out","use of color"], tags:["design principles","contrast","accessibility"],
    summary:"Using clear differences to make one thing stand out, without shouting or relying on color alone.",
    levels:{
     starter:[
      "**Contrast** is any clear difference between elements: size, value, color, shape, weight, texture, direction or position. **Emphasis** uses contrast to make one thing more important. The place the eye goes first is the **focal point**.",
      "Most designs need one clear focal point. If everything is emphasized, nothing is: six lines in bold red capitals give the reader no place to start.",
      {key:"If two things are not the same, make them very different."}
     ],
     builder:[
      "Strong emphasis usually combines two or three kinds of contrast on the most important element, and keeps everything else calmer. A title that is bigger, bolder and darker stands out much more than one that is only slightly bigger. Timid differences look like mistakes; Robin Williams makes this point in *The Non-Designer’s Design Book* (first published 1994).",
      "Isolation is easy to forget: a small item alone in empty space is hard to miss. And emphasis is relative: calming the things near a focal point strengthens it as much as making the focal point louder."
     ],
     pro:[
      "Emphasis must be accessible. WCAG 2.2 Success Criterion 1.4.1 says color must not be the only way to show information, so add a word, an icon, bold or an underline. For controls such as buttons, text needs 4.5:1 against the button. SC 1.4.11 asks for 3:1 for the parts people need in order to see a control and its state; giving a button’s shape 3:1 against the page is good practice. Avoid flashing: SC 2.3.1 limits flashes to three per second.",
      "On interface screens, the main action should be the focal point and secondary actions visibly quieter, for example a solid button for “Reserve” and plain text for “Cancel”."
     ]
    },
    related:["visual-hierarchy-guide","value-and-texture","visual-balance-guide"],
    read:[{book:"gdppf", where:"Chapter 3, Section 3.3 “Compositional Principles — Strategies for Arranging Things Better”"}],
    sources:[{t:"W3C: Understanding WCAG 2.2, SC 1.4.1 Use of Color", url:"https://www.w3.org/WAI/WCAG22/Understanding/use-of-color"},{t:"W3C: Understanding WCAG 2.2, SC 1.4.11 Non-text Contrast", url:"https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast"}],
    checked:"2026-12"},
   {id:"visual-hierarchy-guide", title:"Visual hierarchy", aka:["hierarchy","levels","squint test","entry point","F-pattern","scanning"], tags:["design principles","hierarchy","layout"],
    summary:"Making the order of reading obvious: what people see first, second and third.",
    levels:{
     starter:[
      "**Visual hierarchy** is the order in which people notice and read the parts of a design. Most people only glance at a poster or a screen, so the design must show the most important thing first.",
      "Three levels work for most jobs: a **title** that draws people in, a middle level with the key facts, and **details** for people who stop. Decide the order before you design: rank the facts 1, 2, 3.",
      {key:"Rank first, then design."}
     ],
     builder:[
      "Build levels with size, weight, value and color, position, space and grouping. In left-to-right languages people usually start near the top left; in Arabic and Hebrew near the top right; vertical Japanese and Chinese change the entry point again. Keep the steps between levels clearly different, often in two ways at once.",
      "Check hierarchy with the **squint test**: blur the design until you can’t read it and see what stands out. Then check with people using a five-second test: show the design, hide it, ask what they remember."
     ],
     pro:[
      "Eye-tracking studies by the Nielsen Norman Group describe an **F-shaped** scanning pattern on web pages, which their 2017 report says appears when three things come together: text with little formatting (no clear headings, highlighted keywords or lists), a reader who wants to be quick, and a reader who is not committed to reading every word. It is a sign of weak hierarchy, not a layout to copy.",
      "Small, bright, isolated elements often jump the hierarchy, such as a “NEW” starburst stealing attention from a brand name. A picture can be level 1 with the title at level 2 when the picture says more than words. More than four levels usually blur the order."
     ]
    },
    related:["contrast-and-emphasis","alignment-and-proximity","design-critique-method"],
    read:[{book:"gdppf", where:"Chapter 3, Section 3.3 “Compositional Principles — Strategies for Arranging Things Better”"}],
    sources:[{t:"Graphic Design and Print Production Fundamentals, 3.3 Compositional Principles (BCcampus)", url:"https://opentextbc.ca/graphicdesign/chapter/3-3-compositional-principles-strategies-for-arranging-things-better/"},{t:"Nielsen Norman Group: F-Shaped Pattern of Reading on the Web", url:"https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/"}],
    checked:"2026-12"},
   {id:"alignment-and-proximity", title:"Alignment and proximity", aka:["alignment","flush left","optical alignment","proximity","grouping","spacing"], tags:["design principles","layout"],
    summary:"Lining things up on shared edges and grouping related things with space.",
    levels:{
     starter:[
      "**Alignment** places elements so their edges or centers line up along shared lines. **Proximity** means things close together are seen as a group. Together they are the quickest way to make a simple design look planned.",
      "Choose one main alignment per page; a left edge is strongest for left-to-right reading. Put small gaps inside groups and larger gaps between them.",
      {key:"Line it up, group it up."}
     ],
     builder:[
      "Common alignments: left (flush left), right, center and justified. Centered text has no shared edge, so keep it for short things. Arabic and Hebrew usually align on the right. It is easy to mix alignments by accident.",
      "Proximity in practice: a caption right under its photo; a form label closer to its own box than to the next; the day, time and place in one group; a heading closer to the paragraph below it than to the one above. A grid is a set of shared lines planned in advance, and turning on a grid with snap makes alignment easy."
     ],
     pro:[
      "**Optical alignment** corrects what measuring gets wrong. Round and pointed shapes look smaller than square ones of the same height, so they are drawn slightly larger, as type designers do with O and S. A play triangle centered by its box looks too far left, so it is nudged toward its point. Hanging punctuation, such as quote marks set just outside the text edge, is another optical fix.",
      "Proximity is also one of the Gestalt principles of grouping. When it competes with similarity or common region, strengthen the grouping you want and weaken the other."
     ]
    },
    related:["space-figure-ground","gestalt-in-design","swiss-style-grid"],
    read:[{book:"gdppf", where:"Chapter 3, Section 3.3 “Compositional Principles — Strategies for Arranging Things Better”"}],
    sources:[{t:"Graphic Design and Print Production Fundamentals, 3.3 Compositional Principles (BCcampus)", url:"https://opentextbc.ca/graphicdesign/chapter/3-3-compositional-principles-strategies-for-arranging-things-better/"}],
    checked:"2026-12"},
   {id:"repetition-rhythm-unity", title:"Repetition, rhythm and unity", aka:["repetition","consistency","rhythm","unity","variety","templates"], tags:["design principles","systems"],
    summary:"Repeating features to make one family, timing repeats into rhythm, and balancing unity with variety.",
    levels:{
     starter:[
      "**Repetition** reuses the same colors, typefaces, shapes, spacing and alignment, so parts of a design, or a set of designs, belong together. **Rhythm** is repetition with timing. **Unity** is the feeling that everything belongs; **variety** is the difference that keeps it interesting.",
      "A transit company’s signs, schedules and tickets are recognized as one family because they repeat a few features strictly.",
      {key:"Repeat to unify, vary to keep interest, break the pattern once to point."}
     ],
     builder:[
      "Four kinds of rhythm: **regular** (same element, same spacing), **alternating** (two elements take turns), **progressive** (each step grows or shrinks) and **flowing** (repeats follow a curve). Textile traditions are full of them, from kente strips in Ghana to stamped adinkra cloth and Islamic geometric patterns.",
      "To build unity: one or two typeface families, a small palette, one kind of corner or shape, the same margins and gaps, one alignment, one image style. Then add variety with size, a changing image or one accent color."
     ],
     pro:[
      "Too little variety is monotony; too much is chaos. Breaking a repetition is a strong form of emphasis, as when one icon in a gray row is colored to show the current page, but accidental breaks weaken a system.",
      "A design system or template turns repetition into rules: fixed positions, sizes and styles, with slots for changing content. A good series is recognized before anyone reads it."
     ]
    },
    related:["contrast-and-emphasis","world-design-traditions","digital-design-history"],
    read:[{book:"gdppf", where:"Chapter 3, Section 3.3 “Compositional Principles — Strategies for Arranging Things Better”"}],
    sources:[{t:"Graphic Design and Print Production Fundamentals, 3.3 Compositional Principles (BCcampus)", url:"https://opentextbc.ca/graphicdesign/chapter/3-3-compositional-principles-strategies-for-arranging-things-better/"}],
    checked:"2026-12"},
   {id:"scale-and-proportion", title:"Scale and proportion", aka:["scale","proportion","size contrast","type scale","scale reference","proportional ink"], tags:["design principles","scale"],
    summary:"How size relationships create drama and depth, and how to keep scale honest and readable.",
    levels:{
     starter:[
      "**Scale** is the size of something compared with other things, the page and the viewer. **Proportion** is the size relationship between the parts of one whole. When everything is about the same size, a design feels flat; when one thing is much bigger, it becomes the focal point and adds depth.",
      "People judge size by comparing with things they know. A small person beside a tree, a **scale reference**, makes the tree look huge.",
      {key:"Make one thing much bigger, and check everything at its real size."}
     ],
     builder:[
      "Huge suggests important, close or loud; tiny suggests far, delicate or quiet; unexpected scale surprises. A shape that runs off the page edge feels even bigger.",
      "Design for real size and distance: fine details disappear on a phone icon, billboards carry a few huge words, and poster titles must be readable from a few steps away. Check at 100% zoom or print at real size.",
      "Size steps can follow a ratio: with 16 px text and a ratio of 1.25, the steps are 20 and 25 px; with 1.5, they are 24 and 36 px. Multiply, don’t add."
     ],
     pro:[
      "No single ratio is required. The golden ratio (about 1.618) is one option, but many claims that it underlies famous designs have not survived careful measurement.",
      "Scale can mislead. The eye judges area, so a picture drawn twice as wide and twice as tall to show “twice as much” has four times the area. Follow the principle of proportional ink: the amount of ink must match the value. Bars of equal width are safer than growing pictures."
     ]
    },
    related:["visual-hierarchy-guide","visual-balance-guide","axes-baselines"],
    read:[{book:"gdppf", where:"Chapter 3, Section 3.3 “Compositional Principles — Strategies for Arranging Things Better”"}],
    sources:[{t:"Graphic Design and Print Production Fundamentals, 3.3 Compositional Principles (BCcampus)", url:"https://opentextbc.ca/graphicdesign/chapter/3-3-compositional-principles-strategies-for-arranging-things-better/"}],
    checked:"2026-12"},
   {id:"gestalt-in-design", title:"Gestalt principles in design", aka:["Gestalt","Gestalt psychology","principles of grouping","Wertheimer","Köhler","Koffka","closure","similarity","continuity","common region","common fate","Prägnanz"], tags:["perception","psychology","design principles"],
    summary:"Where the Gestalt principles come from, what they describe, and what they can and can’t claim.",
    levels:{
     starter:[
      "**Gestalt psychology** studied how people see wholes and groups, rather than pieces. It began in Germany with Max Wertheimer’s 1912 study of apparent movement in Frankfurt, in which Wolfgang Köhler and Kurt Koffka took part. *Gestalt* is German for shape or form.",
      "Its **principles of grouping** describe how we tend to group what we see: **proximity** (near things group), **similarity** (alike things group), **closure** (we complete gaps), **continuity** (we follow smooth paths), **common region** (things in one boundary group), **connectedness** (joined things group) and **common fate** (things moving together group). **Figure–ground** and **Prägnanz** (seeing the simplest form) belong to the same family.",
      {key:"Use the principles as reasons and checks, then test with people."}
     ],
     builder:[
      "Wertheimer’s 1923 paper set out many of the grouping tendencies. Koffka moved to the United States in the 1920s; Wertheimer left Nazi Germany in 1933 and Köhler in 1935. Koffka’s *Principles of Gestalt Psychology* (1935) corrects the popular saying: the whole is not “more than” but “something else than” the sum of its parts. Design teaching took up the ideas later, through books such as György Kepes’s *Language of Vision* (1944) and Rudolf Arnheim’s *Art and Visual Perception* (1954).",
      "In design: cards and panels use common region; links in one color use similarity; transit maps use continuity; logos with gaps use closure; step diagrams use connectedness; items that animate together use common fate."
     ],
     pro:[
      "The principles are tendencies, not exact laws. They compete: when proximity and similarity point to different groupings, the stronger difference usually wins, and people vary. Researchers have criticized early demonstrations for simple stimuli and for adding new “laws” without explaining mechanisms. Köhler’s idea that the brain works like an electrical field was not supported by experiments in the 1950s. The grouping effects themselves remain well supported and are still studied; Stephen Palmer added common region (1992) and, with Irvin Rock, uniform connectedness (1994).",
      "Design books list five to a dozen principles, often simplified. Gestalt therapy is a different field that borrowed the word."
     ]
    },
    related:["alignment-and-proximity","space-figure-ground","repetition-rhythm-unity"],
    read:[{book:"gdppf", where:"Chapter 3, Section 3.3 “Compositional Principles — Strategies for Arranging Things Better”"}],
    sources:[{t:"Wagemans et al. (2012), A century of Gestalt psychology in visual perception I (Psychological Bulletin)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC3482144"},{t:"Britannica: Gestalt psychology", url:"https://www.britannica.com/science/Gestalt-psychology"},{t:"Wikiquote: Kurt Koffka", url:"https://en.wikiquote.org/wiki/Kurt_Koffka"}],
    checked:"2026-12"},
   {id:"composition-practice", title:"Composition: one message, many arrangements", aka:["composition","layout options","thumbnails","design comparison"], tags:["design process","practice"],
    summary:"Making several different compositions of one message, then choosing with tests and reasons.",
    levels:{
     starter:[
      "A **composition** is the arrangement of all the elements in a design. The same words and pictures can be arranged in very different ways, each with its own feeling.",
      "Before polishing a first idea, make two or three really different versions: for example one calm and symmetrical, one led by a big change of scale, and one using type only. Keep the same hierarchy in all of them.",
      {key:"Compare real options; choose with a reason."}
     ],
     builder:[
      "Compare versions in three steps: the **squint test** (what stands out?), a **five-second test** with another person (what do they remember?), and a row-by-row check with a toolbox: space, value, balance, focal point, hierarchy, alignment, proximity, repetition, scale and grouping.",
      "Then judge against the job, as in describe–analyze–judge critique. The strongest version is the one that does the job best for its audience, not the one you like most."
     ],
     pro:[
      "Lead each version with a different principle so they really differ. If they look alike, push them apart: make the big shape bigger, remove every picture from the type version. Combine only with care; pasting the best parts of three versions together often produces a fourth, weaker design. Save versions as you go, so you can return to an earlier idea."
     ]
    },
    related:["design-sketching","design-critique-method","visual-hierarchy-guide"],
    read:[{book:"gdppf", where:"Chapter 3 “Design Elements, Design Principles, and Compositional Organization”"}],
    sources:[{t:"Graphic Design and Print Production Fundamentals, 3.3 Compositional Principles (BCcampus)", url:"https://opentextbc.ca/graphicdesign/chapter/3-3-compositional-principles-strategies-for-arranging-things-better/"}],
    checked:"2026-12"}
  ],
  terms:[
   {id:"design-element", term:"Element (of design)", def:"One of the basic things a design is made of and that you can see: point, line, shape, space, value, texture, and also color and type.", codex:"elements-point-line-shape"},
   {id:"design-principle", term:"Principle (of design)", def:"A way of arranging elements so a design works, such as balance, contrast, hierarchy, alignment, proximity, repetition or scale.", codex:"elements-point-line-shape"},
   {id:"point-element", term:"Point", def:"The smallest element: a dot or any small mark that the eye reads as one spot. One point on an empty page pulls the eye.", codex:"elements-point-line-shape"},
   {id:"line-element", term:"Line", def:"A mark with length and direction, like a moving point. Lines separate, connect, lead the eye, outline shapes and express feelings.", codex:"elements-point-line-shape"},
   {id:"implied-line", term:"Implied line", def:"A line the eye sees although none is drawn, for example a row of things that line up, or the direction a person is looking.", codex:"elements-point-line-shape"},
   {id:"shape-element", term:"Shape", def:"An area with an edge, made by a closed line or a patch of color or texture. Kandinsky called the flat surface a “plane”.", codex:"elements-point-line-shape"},
   {id:"geometric-shape", term:"Geometric shape", def:"A shape with exact, regular edges, such as a circle, square or triangle. It feels built and ordered.", codex:"elements-point-line-shape"},
   {id:"organic-shape", term:"Organic shape", def:"A free, irregular shape like a leaf, stone or cloud. It feels natural, soft or hand-made.", codex:"elements-point-line-shape"},
   {id:"positive-space", term:"Positive space", def:"The shapes, text and pictures placed in a design: what you put on the page.", codex:"space-figure-ground"},
   {id:"negative-space", term:"Negative space", def:"The area around and between the things on a page. It has a shape of its own and is part of the design. Often called white space.", codex:"space-figure-ground"},
   {id:"figure-ground", term:"Figure–ground", def:"How the eye separates what it looks at (the figure) from what is behind it (the ground). It can be stable, reversible or ambiguous.", codex:"space-figure-ground"},
   {id:"visual-value", term:"Value (lightness)", def:"How light or dark a color or area is, from near white to near black. A black-and-white photo shows only values.", codex:"value-and-texture"},
   {id:"value-contrast", term:"Value contrast", def:"The difference in lightness between two things, such as text and its background. It is the main reason text is readable.", codex:"value-and-texture"},
   {id:"notan", term:"Notan", def:"Japanese for “dark–light”: planning a picture in two or three values only. The art teacher Arthur Wesley Dow used the word in his book Composition (1899).", codex:"value-and-texture"},
   {id:"visual-texture", term:"Visual texture", def:"Texture you can only see, such as a photo of bark or a pattern of dots. Screens have only visual texture.", codex:"value-and-texture"},
   {id:"tactile-texture", term:"Tactile texture", def:"Real texture you can feel, such as thick paper, fabric or raised (embossed) letters.", codex:"value-and-texture"},
   {id:"visual-balance", term:"Visual balance", def:"The even spread of visual weight in a design, so no part seems to tip over. It can be symmetrical, asymmetrical or radial.", codex:"visual-balance-guide"},
   {id:"visual-weight", term:"Visual weight", def:"How strongly an element pulls the eye and how heavy it feels. Size, darkness, strong color, detail, faces and isolation all add weight.", codex:"visual-balance-guide"},
   {id:"symmetrical-balance", term:"Symmetrical balance", def:"Balance in which one side mirrors the other across a center line. It feels calm and formal.", codex:"visual-balance-guide"},
   {id:"asymmetrical-balance", term:"Asymmetrical balance", def:"Balance in which the two sides are different but their visual weights even out, like a seesaw. It feels lively and modern.", codex:"visual-balance-guide"},
   {id:"radial-balance", term:"Radial balance", def:"Balance in which elements spread out from a center point, like a flower or a clock. It pulls the eye to the middle.", codex:"visual-balance-guide"},
   {id:"design-contrast", term:"Contrast (design principle)", def:"Any clear difference between elements: size, value, color, shape, weight, texture, direction or position. Value contrast is one kind.", codex:"contrast-and-emphasis"},
   {id:"emphasis", term:"Emphasis", def:"Using contrast to make one thing more important than the rest. If everything is emphasized, nothing is.", codex:"contrast-and-emphasis"},
   {id:"focal-point", term:"Focal point", def:"The place in a design where the eye goes first. Most designs need one clear focal point.", codex:"contrast-and-emphasis"},
   {id:"visual-hierarchy", term:"Visual hierarchy", def:"The order in which people notice and read the parts of a design, usually in three clear levels: first, second and third.", codex:"visual-hierarchy-guide"},
   {id:"squint-test", term:"Squint test", def:"Half-closing your eyes or blurring a design until you can’t read the words, to see which shapes and areas stand out first.", codex:"visual-hierarchy-guide"},
   {id:"entry-point", term:"Entry point", def:"The place where the eye enters a design: the first thing people look at, usually the focal point.", codex:"visual-hierarchy-guide"},
   {id:"design-alignment", term:"Alignment", def:"Placing elements so their edges or centers line up along shared lines. It makes a layout look planned.", codex:"alignment-and-proximity"},
   {id:"optical-alignment", term:"Optical alignment", def:"Adjusting by eye when measured alignment looks wrong, for example making a circle slightly bigger than a square so they look the same size.", codex:"alignment-and-proximity"},
   {id:"proximity-principle", term:"Proximity", def:"Things close together are seen as a group, and things far apart as separate. It is one of the Gestalt principles of grouping.", codex:"alignment-and-proximity"},
   {id:"design-repetition", term:"Repetition", def:"Using the same color, typeface, shape, spacing or alignment more than once, so parts of a design, or a set of designs, belong together.", codex:"repetition-rhythm-unity"},
   {id:"visual-rhythm", term:"Rhythm", def:"Repetition with timing: the spacing and size of repeated elements. It can be regular, alternating, progressive or flowing.", codex:"repetition-rhythm-unity"},
   {id:"design-unity", term:"Unity", def:"The feeling that all parts of a design belong together, usually built by repetition of a few features.", codex:"repetition-rhythm-unity"},
   {id:"design-variety", term:"Variety", def:"The amount of difference in a design that keeps it interesting. Too little feels dull; too much feels chaotic.", codex:"repetition-rhythm-unity"},
   {id:"design-scale", term:"Scale", def:"The size of an element compared with other elements, with the page and with the viewer. Strong scale contrast adds drama and depth.", codex:"scale-and-proportion"},
   {id:"proportion", term:"Proportion", def:"The size relationship between the parts of one whole, such as a title’s width compared with the page.", codex:"scale-and-proportion"},
   {id:"scale-reference", term:"Scale reference", def:"Something of known size, such as a person, a hand or a coin, placed in a picture so viewers can judge how big other things are.", codex:"scale-and-proportion"},
   {id:"gestalt-psychology", term:"Gestalt psychology", def:"A school of psychology founded in Germany by Max Wertheimer, Wolfgang Köhler and Kurt Koffka from 1912, which studied how people see wholes and groups.", codex:"gestalt-in-design"},
   {id:"gestalt-principles", term:"Gestalt principles", def:"Tendencies in how people group what they see, such as proximity, similarity, closure, continuity, common region, connectedness and common fate. They are tendencies, not exact laws.", codex:"gestalt-in-design"},
   {id:"apparent-movement", term:"Apparent movement", def:"Seeing movement that isn’t there, for example when two lights flash one after the other. Wertheimer’s 1912 study of it is seen as the start of Gestalt psychology.", codex:"gestalt-in-design"},
   {id:"similarity-principle", term:"Similarity (Gestalt)", def:"Things that look alike, in color, shape, size or style, tend to be seen as a group.", codex:"gestalt-in-design"},
   {id:"closure-principle", term:"Closure (Gestalt)", def:"People tend to see complete shapes even when parts are missing, filling the gaps themselves.", codex:"gestalt-in-design"},
   {id:"continuity-principle", term:"Continuity (Gestalt)", def:"Also called good continuation: the eye follows smooth lines and curves, and prefers them to sudden turns.", codex:"gestalt-in-design"},
   {id:"common-region", term:"Common region", def:"Things inside the same boundary, such as a box, card or colored panel, tend to be seen as a group. Described by Stephen Palmer in 1992.", codex:"gestalt-in-design"},
   {id:"connectedness-principle", term:"Connectedness (Gestalt)", def:"Things joined by a line tend to be seen as a group. Stephen Palmer and Irvin Rock described it in 1994, in the paper where they also proposed uniform connectedness.", codex:"gestalt-in-design"},
   {id:"common-fate", term:"Common fate", def:"Things that move together, in the same direction and at the same speed, tend to be seen as a group.", codex:"gestalt-in-design"},
   {id:"pragnanz", term:"Prägnanz", def:"German for being concise: the tendency to see the simplest, most stable form that fits what we see. Koffka and later writers treated it as the general idea behind the other principles.", codex:"gestalt-in-design"},
   {id:"visual-composition", term:"Composition", def:"The arrangement of all the elements in a design. The same content can make many different compositions.", codex:"composition-practice"}
  ],
  bank:[
   /* ---- Lesson 1 ---- */
   {id:"d1u3-q01", lesson:"d1u3-l1", level:1, q:"Which list contains only elements of design?", options:[
     {t:"Point, line, shape, texture", ok:true, why:"You can see all four of these and place them on a page."},
     {t:"Balance, contrast, hierarchy, scale", why:"All four of these are ways of arranging things, so they’re principles."},
     {t:"Point, balance, shape, alignment", why:"Point and shape are elements, but balance and alignment are principles."},
     {t:"Brief, audience, message, deadline", why:"You need these four when you plan a design, but they aren’t visual elements."}
   ]},
   {id:"d1u3-q02", lesson:"d1u3-l1", level:2, q:"Several small circles are placed one after another in a gentle curve across a poster. What will most viewers see?", options:[
     {t:"A curved line that leads the eye", ok:true, why:"When points are in a row, people see them as a line."},
     {t:"A random scatter with no direction", why:"The circles follow each other in order, so people don’t see a random scatter."},
     {t:"A large solid shape", why:"To look like one shape, the circles would have to be much closer together and filled in."},
     {t:"Nothing, because small circles are invisible from a distance", why:"People still see small points, especially when they’re in a row."}
   ]},
   {id:"d1u3-q03", lesson:"d1u3-l1", level:1, q:"What is an implied line?", options:[
     {t:"A line the eye sees though none is drawn", ok:true, why:"When things line up or point the same way, your eye joins them into a line."},
     {t:"A very thin line drawn with a fine pen or brush", why:"However thin the line is, somebody has drawn it."},
     {t:"A dashed line", why:"A dashed line is drawn too, only in pieces."},
     {t:"A line made only with a ruler", why:"A line made with a ruler is still a drawn line."}
   ]},
   {id:"d1u3-q04", lesson:"d1u3-l1", level:2, q:"A children’s nursery wants its sign to feel soft and friendly. Which shapes are the better starting point?", options:[
     {t:"Organic, rounded shapes like clouds and leaves", ok:true, why:"Round, organic shapes tend to feel soft and natural."},
     {t:"Sharp zigzags and spiky stars", why:"Sharp shapes tend to feel tense or energetic, not soft."},
     {t:"Thin, exact squares in a strict grid", why:"Exact squares in a grid feel ordered and precise, not soft."},
     {t:"Shape doesn’t affect feeling at all", why:"Shapes do carry feeling, as the bouba/kiki test shows."}
   ]},
   {id:"d1u3-q05", lesson:"d1u3-l1", level:3, q:"Joon designs an icon for “recycling bin” that must work at 24 pixels on a phone. His first version has a bin with handles, a lid hinge, ribbed sides and three arrows. What is the best advice?", options:[
     {t:"Keep only the few shapes that make it recognizable", ok:true, why:"Fine details vanish at a small size, so simple shapes are easiest to read."},
     {t:"Add a drop shadow so the details stand out", why:"A shadow is one more detail, and it blurs at a small size."},
     {t:"Make the lines thinner so that all of the details still fit in", why:"Thinner lines disappear even sooner when the icon is small."},
     {t:"Replace it with a photo of a real bin", why:"Photos are hard to read when they’re tiny."}
   ]},
   {id:"d1u3-q06", lesson:"d1u3-l1", level:2, q:"Someone says a triangle always means danger. What is the most accurate reply?", options:[
     {t:"Shapes carry feelings, but context decides meaning", ok:true, why:"The meaning of a shape depends on where and how somebody uses it."},
     {t:"Agree: every culture reads triangles as a sign of danger or warning", why:"A shape can mean different things in different places and cultures."},
     {t:"Shapes have no feeling or meaning at all", why:"Shapes do carry feeling. Sharp and round shapes reliably feel different."},
     {t:"Only circles have fixed meanings", why:"No shape has one meaning that is the same everywhere, and that includes circles."}
   ]},
   /* ---- Lesson 2 ---- */
   {id:"d1u3-q07", lesson:"d1u3-l2", level:1, q:"What is positive space?", options:[
     {t:"The shapes, text and pictures placed on the page", ok:true, why:"Everything that you put on the page is positive space."},
     {t:"The empty area around everything", why:"The empty area is called negative space."},
     {t:"Any bright, cheerful color used anywhere in the design", why:"Positive space has nothing to do with mood or color. Think about what is placed on the page."},
     {t:"The margins only", why:"The margins are empty, so they’re part of the negative space."}
   ]},
   {id:"d1u3-q08", lesson:"d1u3-l2", level:2, q:"A notice has every line the same small distance apart, and text right up to the edges. Which change helps most, without removing any words?", options:[
     {t:"Add margins and put bigger gaps between groups than inside them", ok:true, why:"Bigger gaps between groups show how the notice is organized, and margins let the page breathe."},
     {t:"Make all the gaps even smaller", why:"With smaller gaps, the notice would be even more crowded."},
     {t:"Add a thick, dark border around the edge to hold everything together", why:"A border goes around the page, but it doesn’t put any space between the groups."},
     {t:"Fill the corners with pictures", why:"Pictures in the corners make the page even busier."}
   ]},
   {id:"d1u3-q09", lesson:"d1u3-l2", level:1, q:"Who studied figure–ground and made the vase-or-faces example famous?", options:[
     {t:"Edgar Rubin, a Danish psychologist, in 1915", ok:true, why:"Rubin’s work on figure and ground dates from 1915."},
     {t:"William Morris, in the 1890s", why:"Morris was a designer in the Arts and Crafts movement."},
     {t:"Josef Müller-Brockmann, in 1960", why:"Müller-Brockmann was a Swiss graphic designer who is known for grids."},
     {t:"Max Wertheimer, in 1912", why:"Wertheimer’s 1912 study was about apparent movement."}
   ]},
   {id:"d1u3-q10", lesson:"d1u3-l2", level:2, q:"Which design should have a stable figure–ground, not a reversible one?", options:[
     {t:"A fire exit sign", ok:true, why:"People must understand an emergency sign instantly, so it can’t be a puzzle."},
     {t:"A logo for a puzzle café", why:"People who like puzzles might enjoy a reversible figure, so it could suit this café."},
     {t:"A poster for an art show about illusions", why:"The show is about illusions, so a reversible figure fits the subject."},
     {t:"A pattern for wrapping paper", why:"A pattern may be ambiguous on purpose, because nobody has to read it."}
   ]},
   {id:"d1u3-q11", lesson:"d1u3-l2", level:3, q:"Amaru says empty space is wasted money on a printed flyer and wants to fill it. What is the best reply?", options:[
     {t:"Space helps people find the important parts, so the flyer works better", ok:true, why:"Empty space isn’t wasted. It’s part of the design."},
     {t:"Agree, and add as much text and as many pictures as will fit on the page", why:"A crowded flyer is harder to read, and people ignore it more easily."},
     {t:"Space only matters on screens", why:"Space works in the same way in print and on screens."},
     {t:"Fill the space with a background photo instead", why:"A busy photo behind the text can make the flyer hard to read."}
   ]},
   {id:"d1u3-q12", lesson:"d1u3-l2", level:2, q:"Which statement about cultures and empty space is most accurate?", options:[
     {t:"Many traditions value emptiness; no culture is minimal by nature", ok:true, why:"Traditions that value empty space have busy, colorful work too."},
     {t:"Only Japanese designers use empty space", why:"Designers everywhere use empty space, not only in Japan."},
     {t:"Chinese painting never leaves paper blank", why:"Leaving areas of the paper blank is a known practice, and it’s called “leaving white”."},
     {t:"Empty space is a modern Western invention", why:"People used empty space long before that, in many parts of the world."}
   ]},
   /* ---- Lesson 3 ---- */
   {id:"d1u3-q13", lesson:"d1u3-l3", level:1, q:"What is value contrast?", options:[
     {t:"The difference in lightness between two things", ok:true, why:"You can see value contrast between text and its background, for example."},
     {t:"The difference in price between two print jobs", why:"In design, value means lightness. It has nothing to do with price."},
     {t:"The difference between two hues of the same lightness", why:"Two hues of the same lightness have hue contrast, but little value contrast."},
     {t:"How shiny a surface is", why:"How shiny a surface is belongs more to texture."}
   ]},
   {id:"d1u3-q14", lesson:"d1u3-l3", level:2, q:"Light gray body text on a white page measures 2.9:1. Does it meet WCAG 2.2 level AA for normal text?", options:[
     {t:"No: normal text needs at least 4.5:1", ok:true, why:"At 2.9:1, the text is below the minimum for normal text."},
     {t:"Yes: anything above 2:1 passes", why:"A ratio of 2:1 isn’t enough. The minimum for normal text is 4.5:1."},
     {t:"Yes, because gray on white always passes", why:"Gray on white doesn’t always pass. Light grays often fail."},
     {t:"It passes if the text is in italics", why:"Text in italics needs the same contrast as other text."}
   ]},
   {id:"d1u3-q15", lesson:"d1u3-l3", level:2, q:"What does a grayscale test help you find?", options:[
     {t:"Colors that differ in hue but are close in value", ok:true, why:"Without color, you see only the values. Colors that looked different can turn out to be almost the same."},
     {t:"Spelling mistakes", why:"A gray version doesn’t help you check the spelling."},
     {t:"The exact print cost", why:"You use the test to check how the design looks, not what it costs."},
     {t:"Which typeface and which font size are used in the design", why:"The test shows how light or dark things are. It doesn’t tell you about typefaces."}
   ]},
   {id:"d1u3-q16", lesson:"d1u3-l3", level:1, q:"Which is an example of tactile texture?", options:[
     {t:"Raised letters on a wedding invitation", ok:true, why:"You can feel the raised letters with your fingers."},
     {t:"A photo of tree bark on a website", why:"You can see the bark on the screen, but you can’t feel it, so it’s only visual texture."},
     {t:"A dot pattern printed flat on smooth paper", why:"You can see the dots, but the paper feels smooth."},
     {t:"A gradient from light to dark", why:"In a gradient, the value changes. There’s no texture that you can feel."}
   ]},
   {id:"d1u3-q17", lesson:"d1u3-l3", level:3, q:"Priya’s café menu prints the prices over a photo of rough wood grain, and customers ask her to read prices aloud. What should she change?", options:[
     {t:"Put the prices on a calm, plain area and keep the wood for a border", ok:true, why:"Texture lowers the contrast, so keep it away from small text."},
     {t:"Make the wood grain darker so the prices look more serious and stand out", why:"Dark wood grain is still busy, and it still fights with the prices."},
     {t:"Print the prices in a thinner font", why:"Thin letters are even harder to read on a texture."},
     {t:"Add more texture to the rest of the menu", why:"With more texture, the whole menu would be harder to read."}
   ]},
   {id:"d1u3-q18", lesson:"d1u3-l3", level:2, q:"What is a notan sketch?", options:[
     {t:"A plan in two or three values, made before choosing colors", ok:true, why:"The sketch shows you where the big light and dark shapes go."},
     {t:"A Japanese typeface", why:"Notan means “dark–light”. It’s a way of planning, not a typeface."},
     {t:"A finished color poster", why:"You make a notan sketch before you add any color."},
     {t:"A tool that measures the exact contrast ratio between two colors", why:"A contrast checker measures ratios. A notan sketch helps you plan shapes."}
   ]},
   /* ---- Lesson 4 ---- */
   {id:"d1u3-q19", lesson:"d1u3-l4", level:1, q:"Which kind of balance mirrors one side of a design on the other?", options:[
     {t:"Symmetrical", ok:true, why:"In symmetrical balance, one side is a mirror image of the other."},
     {t:"Asymmetrical", why:"In asymmetrical balance, the two sides are different but have equal weight."},
     {t:"Radial", why:"In radial balance, things spread out from a center."},
     {t:"Progressive", why:"“Progressive” describes a kind of rhythm, not a kind of balance."}
   ]},
   {id:"d1u3-q20", lesson:"d1u3-l4", level:2, q:"Which element would usually carry the most visual weight on a white poster?", options:[
     {t:"A small photo of a smiling face", ok:true, why:"Faces attract a lot of attention, even when they’re small."},
     {t:"A large, very pale gray rectangle", why:"The rectangle is large, but it’s almost as pale as the background, so it feels light."},
     {t:"A thin light line", why:"A thin, pale line has little visual weight."},
     {t:"A wide empty margin", why:"An empty margin has no visual weight of its own."}
   ]},
   {id:"d1u3-q21", lesson:"d1u3-l4", level:2, q:"A badge for a 25th anniversary places “25” in the center with stars evenly spaced around the edge. What kind of balance is this?", options:[
     {t:"Radial", ok:true, why:"The stars are spread out evenly around the center."},
     {t:"Asymmetrical", why:"The stars go evenly all around, so no side is different from the others."},
     {t:"Off-balance on purpose", why:"The stars are evenly spaced, so the badge looks very stable."},
     {t:"No balance at all", why:"The badge does have balance. Everything is arranged around its center."}
   ]},
   {id:"d1u3-q22", lesson:"d1u3-l4", level:3, q:"Diego is designing a poster for a youth skateboarding contest. His centered, symmetrical draft feels too calm. What should he try?", options:[
     {t:"Asymmetry: a big diagonal image balanced by a small dark text block", ok:true, why:"An asymmetrical layout feels active, and that suits a skateboarding contest."},
     {t:"Make everything smaller and add more space", why:"Smaller elements and more space would make the poster even calmer."},
     {t:"A radial layout like a seal", why:"A radial layout feels complete and focused, not energetic."},
     {t:"Keep it symmetrical but change the text to a lighter gray so it feels softer", why:"Lighter text would make the poster even quieter."}
   ]},
   {id:"d1u3-q23", lesson:"d1u3-l4", level:1, q:"You are placing one large photo of a singer on an asymmetrical poster. How can the rule of thirds help?", options:[
     {t:"Put the singer’s face near where a third-line crosses another, off-center", ok:true, why:"The rule of thirds is a quick way to start when you want an off-center focal point."},
     {t:"Put the face exactly in the center, because thirds only apply to landscapes", why:"In the center, the face would make the poster symmetrical. The rule of thirds is for off-center placement, in any kind of picture."},
     {t:"Cut the photo into three equal strips and spread them across the page", why:"You only imagine the lines on the picture. You don’t cut the photo up."},
     {t:"Make the photo exactly one third of the page wide", why:"The rule of thirds helps you decide where things go, not how big they are."}
   ]},
   {id:"d1u3-q24", lesson:"d1u3-l4", level:2, q:"How do two small dark squares far from the center balance one big pale square near it?", options:[
     {t:"Darkness and distance from the center add weight, as on a seesaw", ok:true, why:"Dark things look heavier, and things far from the center count for more, as on a seesaw."},
     {t:"They can’t; only shapes of exactly equal size can ever balance each other", why:"Visual weight depends on more than size, so different shapes can balance each other."},
     {t:"Two of anything always outweigh one, whatever its size or value", why:"The number of shapes alone doesn’t decide it. Darkness, size and position count too."},
     {t:"Because the eye ignores pale shapes completely", why:"Pale shapes are lighter, but they still have some weight."}
   ]},
   /* ---- Lesson 5 ---- */
   {id:"d1u3-q25", lesson:"d1u3-l5", level:1, q:"What is a focal point?", options:[
     {t:"The place in a design where the eye goes first", ok:true, why:"You create a focal point with emphasis."},
     {t:"The exact center of the page", why:"A focal point can be anywhere on the page."},
     {t:"The camera lens setting used for a photo", why:"A lens setting belongs to photography. In design, a focal point is where the eye goes first."},
     {t:"The last thing people read", why:"People see the focal point first, not last."}
   ]},
   {id:"d1u3-q26", lesson:"d1u3-l5", level:2, q:"A poster’s title is 18 pt and its text is 16 pt, same weight and color. Why does the title not stand out?", options:[
     {t:"The difference is too small; timid contrast looks like a mistake", ok:true, why:"The difference should be large and clear, and it often helps to use two kinds of contrast."},
     {t:"Titles should always be smaller than the text, so they don’t distract readers", why:"Titles are usually larger than the text, not smaller."},
     {t:"Titles need a different typeface from the text before they can stand out", why:"A new typeface can help, but you don’t need one. A big step in size or weight is enough."},
     {t:"Because the poster needs a border", why:"A border doesn’t make the title look different from the text."}
   ]},
   {id:"d1u3-q27", lesson:"d1u3-l5", level:1, q:"Which is an example of contrast by isolation?", options:[
     {t:"One short line of text alone in a large empty area", ok:true, why:"The line stands out because there’s empty space all around it."},
     {t:"A word in bold in a paragraph", why:"The bold word differs in weight."},
     {t:"A single red button on a gray screen in a shopping app", why:"The button stands out by its color."},
     {t:"A huge title over small text", why:"The title stands out by its size."}
   ]},
   {id:"d1u3-q28", lesson:"d1u3-l5", level:3, q:"A school’s online form marks errors only by turning the field border red. A parent with red–green color vision deficiency can’t find the errors. What is the best fix?", options:[
     {t:"Add an error message in words and an icon next to each field", ok:true, why:"Color must not be the only signal (WCAG 1.4.1). Words and an icon work for the parent too."},
     {t:"Use a brighter, more saturated red for the borders of fields with errors", why:"Even a brighter red is still only a color, so the parent might miss it."},
     {t:"Turn the whole page red when there is an error", why:"A red page is still only a color signal, and it doesn’t show which field has the error."},
     {t:"Ask the parent to use another device", why:"A new device won’t help. The form should work for everyone."}
   ]},
   {id:"d1u3-q29", lesson:"d1u3-l5", level:2, q:"Which emphasis plan is best for a short notice?", options:[
     {t:"One line very large and bold; one line medium bold; the rest plain", ok:true, why:"The notice has clear levels and one focal point."},
     {t:"Every line in bold capitals", why:"If every line is loud, nothing stands out."},
     {t:"Bold, italic, underline and red on the most important line", why:"Four signals on one line look like shouting."},
     {t:"No emphasis at all, so it looks calm", why:"Without any emphasis, readers don’t know where to start."}
   ]},
   {id:"d1u3-q30", lesson:"d1u3-l5", level:2, q:"What does WCAG 2.2 say about flashing content?", options:[
     {t:"Nothing should flash more than three times in any one second", ok:true, why:"Flashing can cause seizures in some people, so WCAG limits it (SC 2.3.1)."},
     {t:"Flashing is the best way to show emphasis", why:"Flashing can be dangerous, so WCAG limits it."},
     {t:"Flashing is allowed as long as the flashing color is red or orange", why:"Red flashes aren’t an exception. They’re a particular risk."},
     {t:"WCAG has no rules about flashing", why:"WCAG does have a rule about flashing."}
   ]},
   /* ---- Lesson 6 ---- */
   {id:"d1u3-q31", lesson:"d1u3-l6", level:1, q:"How many levels of hierarchy does the BCcampus textbook suggest for most text?", options:[
     {t:"Three: title, a middle level, and the text block", ok:true, why:"Three clear levels are enough for most jobs."},
     {t:"One: everything the same", why:"If everything looks the same, there’s no hierarchy."},
     {t:"Seven, one for each day", why:"With so many levels, people can’t see which part comes first."},
     {t:"As many as there are lines of text", why:"Not every line can have a level of its own."}
   ]},
   {id:"d1u3-q32", lesson:"d1u3-l6", level:2, q:"Before choosing any sizes for a poster, what should you do first?", options:[
     {t:"Rank the facts into levels 1, 2 and 3", ok:true, why:"First decide on the order, and then make it visible with sizes."},
     {t:"Choose the background color", why:"You can choose colors later, when you know the order."},
     {t:"Pick the most decorative typeface", why:"Choose the typeface later. It should help people see the order."},
     {t:"Add a border", why:"A border doesn’t help you decide what is most important."}
   ]},
   {id:"d1u3-q33", lesson:"d1u3-l6", level:2, q:"In a squint test, your poster looks like an even gray block. What does that mean?", options:[
     {t:"There is no clear entry point; the levels are too similar", ok:true, why:"If the hierarchy is strong, you still see it when the poster is blurred."},
     {t:"The poster is perfectly balanced, so nothing needs to change", why:"An even gray block doesn’t show good balance. It shows that nothing stands out."},
     {t:"The text is too large", why:"Large text would show up as a dark shape in the blur."},
     {t:"The squint test only works on photos", why:"You can use the squint test on any design."}
   ]},
   {id:"d1u3-q34", lesson:"d1u3-l6", level:3, q:"Fatima’s cereal box shows a large bowl photo, the brand name and a small, bright yellow “NEW” starburst. Testers see the photo, then the starburst, then the brand. She wants the brand second. What should she do?", options:[
     {t:"Make the starburst calmer or smaller, and the brand name stronger", ok:true, why:"The starburst is small, but it’s bright and stands alone, so it jumps ahead of the brand."},
     {t:"Remove the photo", why:"A photo of the food works well as level 1 on a cereal box."},
     {t:"Make the starburst even brighter", why:"A brighter starburst would push the brand even further down."},
     {t:"Move the brand name to the bottom of the box, away from the photo", why:"At the bottom of the box, people would notice the brand even later."}
   ]},
   {id:"d1u3-q35", lesson:"d1u3-l6", level:2, q:"Where do readers of a Hebrew poster usually start, if nothing else stands out?", options:[
     {t:"Near the top right", ok:true, why:"Hebrew is read from right to left."},
     {t:"Near the top left", why:"The top left is where readers usually start in languages that are read from left to right."},
     {t:"At the bottom", why:"Readers rarely start at the bottom of a poster."},
     {t:"In the middle, always", why:"Readers start in the middle only if something there stands out."}
   ]},
   {id:"d1u3-q36", lesson:"d1u3-l6", level:2, q:"A web page has long paragraphs with no headings, and eye-tracking shows people only scan the top and the left side. What is the best response?", options:[
     {t:"Add clear headings, short groups and key words at the start of lines", ok:true, why:"With a good hierarchy, people who scan can quickly find what they need."},
     {t:"Put all the text in one even longer paragraph", why:"One long paragraph is even harder to scan."},
     {t:"Copy the F shape as the page layout, since that is how people read anyway", why:"The F-pattern is a warning sign that the page is hard to scan. It isn’t a layout to copy."},
     {t:"Make all the text bold", why:"When all the text is bold, nothing stands out."}
   ]},
   /* ---- Lesson 7 ---- */
   {id:"d1u3-q37", lesson:"d1u3-l7", level:1, q:"Which alignment usually works best for a long paragraph in English?", options:[
     {t:"Flush left", ok:true, why:"Every line starts at the same edge, so the eye finds it easily."},
     {t:"Centered", why:"In centered text, each line starts in a different place."},
     {t:"Flush right", why:"In flush right text, the left edge is ragged, and that makes English hard to read."},
     {t:"Each line on a slant", why:"Slanted lines are very hard to read."}
   ]},
   {id:"d1u3-q38", lesson:"d1u3-l7", level:2, q:"On a paper form, each label is placed halfway between two boxes. What principle is being broken?", options:[
     {t:"Proximity: a label should be clearly closer to its own box", ok:true, why:"When things are near each other, people think that they’re related."},
     {t:"Radial balance, because the form has no clear center point", why:"The form’s balance may be fine. Look at where the labels are."},
     {t:"Texture", why:"The problem has nothing to do with texture."},
     {t:"Scale", why:"The labels and boxes may have good sizes. Look at where they are."}
   ]},
   {id:"d1u3-q39", lesson:"d1u3-l7", level:1, q:"What is optical alignment?", options:[
     {t:"Adjusting by eye where measured alignment looks wrong", ok:true, why:"You might nudge a triangle a little, for example, or make a circle slightly larger."},
     {t:"Aligning text and images by looking at them through a camera", why:"“Optical” means how things look to the eye. You don’t need a camera."},
     {t:"Centering everything on the page", why:"Centering is one kind of alignment. Optical alignment is a correction that you add."},
     {t:"Lining up things only on screens", why:"You can use optical alignment in print too."}
   ]},
   {id:"d1u3-q40", lesson:"d1u3-l7", level:3, q:"Kenji’s club newsletter has a centered title, a left-aligned article, a right-aligned date and a photo placed in the middle of the page. It looks messy. What is the best first step?", options:[
     {t:"Choose one main alignment, such as left, and move every block to it", ok:true, why:"When the blocks share an edge, the page looks orderly."},
     {t:"Add a decorative border around each block so that they look like a set", why:"With borders, the edges of the blocks would still be scattered."},
     {t:"Use a different typeface for each block", why:"Different typefaces would make the page look even messier."},
     {t:"Make the photo smaller", why:"The page would still look messy with a smaller photo, because size isn’t the main problem."}
   ]},
   {id:"d1u3-q41", lesson:"d1u3-l7", level:2, q:"A round logo and a square logo of the same measured height are side by side, and the round one looks smaller. Why?", options:[
     {t:"Round shapes look smaller than squares of the same height", ok:true, why:"It’s a classic optical effect: at the same height, a circle looks smaller than a square."},
     {t:"The measurements must be wrong", why:"The two heights can be equal, and the logos can still look different."},
     {t:"Circles always print smaller", why:"Circles don’t shrink when they’re printed."},
     {t:"The square must be printed in a darker color than the circle", why:"The circle looks smaller even if both logos have the same color."}
   ]},
   {id:"d1u3-q42", lesson:"d1u3-l7", level:2, q:"Which use of space best groups a café menu?", options:[
     {t:"Small gaps inside a group, and about twice as big between groups", ok:true, why:"The gaps have different sizes, so people can see the groups."},
     {t:"The same gap between every item", why:"If all the gaps are equal, people can’t see the groups."},
     {t:"No gaps at all", why:"Without any gaps, everything runs together."},
     {t:"Random gaps of different sizes, so the menu looks relaxed and friendly", why:"With random gaps, people see groups that don’t exist."}
   ]},
   /* ---- Lesson 8 ---- */
   {id:"d1u3-q43", lesson:"d1u3-l8", level:1, q:"What is rhythm in design?", options:[
     {t:"Repetition with timing: the spacing and size of repeated elements", ok:true, why:"Repeated elements work like beats in music."},
     {t:"Music played with a design", why:"Visual rhythm comes from elements that repeat, so you don’t need any music."},
     {t:"Using each element only once, so that nothing on the page ever repeats", why:"There’s no rhythm if nothing repeats."},
     {t:"A random scatter of shapes", why:"Rhythm is organized, and a random scatter isn’t."}
   ]},
   {id:"d1u3-q44", lesson:"d1u3-l8", level:2, q:"Circles grow steadily from small to large across a poster. Which rhythm is this?", options:[
     {t:"Progressive", ok:true, why:"Each circle is bigger than the one before it."},
     {t:"Regular", why:"In a regular rhythm, the elements all have the same size."},
     {t:"Alternating", why:"An alternating rhythm switches between two elements."},
     {t:"Flowing", why:"A flowing rhythm follows a curve."}
   ]},
   {id:"d1u3-q45", lesson:"d1u3-l8", level:2, q:"A slide deck uses one typeface, one color for headings and the same margins on every slide. What does this create?", options:[
     {t:"Unity", ok:true, why:"The repeated features make the slides look like one family."},
     {t:"Chaos", why:"A deck looks chaotic when the slides share nothing, and these share a lot."},
     {t:"Radial balance", why:"Balance is about visual weight, not about consistency."},
     {t:"Closure", why:"Closure is about completing shapes that have missing parts."}
   ]},
   {id:"d1u3-q46", lesson:"d1u3-l8", level:3, q:"Lucía makes a weekly post series. Every post is identical except the date, and followers say they scroll past without noticing a new one. What should she change?", options:[
     {t:"Keep the template, but vary one strong feature each week", ok:true, why:"A series needs unity, but also some variety, or people lose interest."},
     {t:"Change the typeface, the layout and all the colors every single week", why:"If everything changes every week, people no longer see a series."},
     {t:"Make the date smaller", why:"With a smaller date, new posts would be even harder to notice."},
     {t:"Stop using a template", why:"The template is good, so she should keep it."}
   ]},
   {id:"d1u3-q47", lesson:"d1u3-l8", level:2, q:"In a row of five gray icons, one is orange to show where you are. Why does it work?", options:[
     {t:"The repetition of gray makes the one break stand out", ok:true, why:"When one thing breaks a pattern, it gets a lot of emphasis."},
     {t:"Orange is always the most important color in any interface", why:"Orange isn’t special. The icon stands out because it’s different from the others."},
     {t:"Five is a lucky number", why:"The effect has nothing to do with the number of icons."},
     {t:"Gray icons are invisible", why:"People can see the gray icons too. They’re just calmer."}
   ]},
   {id:"d1u3-q48", lesson:"d1u3-l8", level:1, q:"Which pair describes the two dangers of unity and variety?", options:[
     {t:"Too little variety is monotony; too much is chaos", ok:true, why:"A good design has some of both, so it’s neither boring nor chaotic."},
     {t:"Too much unity is chaos; too much variety is monotony", why:"You’ve mixed them up. Try them the other way around."},
     {t:"Unity and variety can’t both exist in one design", why:"Good designs have both unity and variety."},
     {t:"Only variety matters", why:"Without unity, a design falls apart."}
   ]},
   /* ---- Lesson 9 ---- */
   {id:"d1u3-q49", lesson:"d1u3-l9", level:1, q:"What is a scale reference?", options:[
     {t:"Something of known size that helps viewers judge other sizes", ok:true, why:"Designers often use a person, a hand or a coin for this."},
     {t:"A ruler printed on the edge of a poster", why:"A scale reference is something familiar in the picture, not a ruler."},
     {t:"The list of text sizes in a type scale, such as 12, 18 and 27 pt", why:"A list of text sizes is a size scale. A scale reference is something else."},
     {t:"The largest element on the page", why:"A scale reference doesn’t have to be large. People just have to know how big it is."}
   ]},
   {id:"d1u3-q50", lesson:"d1u3-l9", level:2, q:"Small text is 12 pt and you use a ratio of 1.5. What is the next size up?", options:[
     {t:"18 pt", ok:true, why:"12 × 1.5 = 18."},
     {t:"13.5 pt", why:"You added 1.5. A ratio means that you multiply."},
     {t:"24 pt", why:"You doubled the size, but the ratio is only 1.5."},
     {t:"15 pt", why:"You used a ratio of 1.25. The ratio here is 1.5."}
   ]},
   {id:"d1u3-q51", lesson:"d1u3-l9", level:2, q:"A poster looked great zoomed in on a laptop, but from three steps away its date can’t be read. What habit would have caught this?", options:[
     {t:"Checking at real size and real viewing distance", ok:true, why:"When you’re zoomed in, you don’t notice that something is too small."},
     {t:"Adding more colors", why:"If the text is too small, more colors won’t fix it."},
     {t:"Using the golden ratio", why:"No ratio can tell you whether people can read the date from three steps away."},
     {t:"Making the title smaller", why:"A smaller title doesn’t make the date easier to read."}
   ]},
   {id:"d1u3-q52", lesson:"d1u3-l9", level:3, q:"Tomás draws coins to show that savings tripled. He makes the second coin three times as wide and three times as tall. What is wrong?", options:[
     {t:"Its area is nine times bigger, so it exaggerates the change", ok:true, why:"The eye judges area. If both sides are 3 times as long, the area is 9 times as big."},
     {t:"Nothing: three times wider and taller simply means three times more", why:"The coin grew in width and in height, so its area is nine times as big."},
     {t:"Coins should never be used in pictures", why:"Coins are fine in a picture if their sizes show the true difference."},
     {t:"It should be four times as wide", why:"A coin four times as wide would exaggerate even more."}
   ]},
   {id:"d1u3-q53", lesson:"d1u3-l9", level:1, q:"Which describes proportion?", options:[
     {t:"The size relationship between parts of one whole", ok:true, why:"You can compare the width of a title with the width of the page, for example."},
     {t:"The total size of a printed poster", why:"The total size of a poster is its format, or its real size."},
     {t:"How fast a viewer reads", why:"Proportion is about sizes, not about how fast somebody reads."},
     {t:"The number of colors used", why:"Proportion is about how sizes relate to each other, not about colors."}
   ]},
   {id:"d1u3-q54", lesson:"d1u3-l9", level:2, q:"A huge strawberry beside a tiny bus appears on a fruit festival poster. What is this an example of?", options:[
     {t:"Unexpected scale, used to surprise and be remembered", ok:true, why:"The surprise suits a playful fruit festival."},
     {t:"Symmetrical balance", why:"The poster doesn’t depend on two mirrored sides. What surprises you is the size."},
     {t:"Optical alignment", why:"Optical alignment moves things a little so that they look lined up, and here nothing is adjusted like that."},
     {t:"A printing error where one image was enlarged by mistake", why:"The designer chose these sizes on purpose."}
   ]},
   /* ---- Lesson 10 ---- */
   {id:"d1u3-q55", lesson:"d1u3-l10", level:1, q:"What did Wertheimer’s 1912 study of apparent movement show?", options:[
     {t:"Two lights flashing one after the other are seen as one moving light", ok:true, why:"The lights don’t move. The mind builds a whole, the movement, that isn’t in the pieces."},
     {t:"People always look at the top left of a page first", why:"The 1912 study wasn’t about how people read a page."},
     {t:"Sharp shapes are matched with the word “kiki”", why:"“Kiki” comes from Köhler’s bouba/kiki test, and that was later."},
     {t:"A vase and two faces can’t be seen at the same time", why:"The vase and the faces come from Rubin’s work on figure and ground."}
   ]},
   {id:"d1u3-q56", lesson:"d1u3-l10", level:2, q:"A circle is drawn with three small gaps, yet everyone reads it as a circle. Which principle explains this?", options:[
     {t:"Closure", ok:true, why:"When a shape has missing parts, people complete it in their minds."},
     {t:"Common fate", why:"Common fate is about things that move together, and the circle isn’t moving."},
     {t:"Proximity", why:"Proximity is about the distance between things. Here, parts of one shape are missing."},
     {t:"Common region", why:"Common region needs a boundary around separate items, and there isn’t one here."}
   ]},
   {id:"d1u3-q57", lesson:"d1u3-l10", level:2, q:"On a transit map, you can follow your line through a busy crossing because it keeps one color and runs in smooth curves. Which two principles help?", options:[
     {t:"Similarity and continuity", ok:true, why:"The same color holds your line together, and a smooth path is easy to follow."},
     {t:"Closure and common fate", why:"Your line isn’t broken, and nothing on the map is moving."},
     {t:"Radial balance and scale", why:"Radial balance and scale don’t explain how we group things."},
     {t:"Figure–ground and texture", why:"Figure–ground and texture don’t explain how you can follow one line."}
   ]},
   {id:"d1u3-q58", lesson:"d1u3-l10", level:1, q:"Which principles did Stephen Palmer and colleagues add in the 1990s?", options:[
     {t:"Common region and connectedness", ok:true, why:"Palmer described common region in 1992, and Palmer and Rock described connectedness in 1994."},
     {t:"Proximity and similarity", why:"Wertheimer had already described proximity and similarity in 1923."},
     {t:"Figure and ground", why:"Rubin had already studied figure and ground in 1915."},
     {t:"Balance and rhythm", why:"Balance and rhythm are design principles, but they don’t explain how we group things."}
   ]},
   {id:"d1u3-q59", lesson:"d1u3-l12", level:3, q:"Mei’s price table has columns close together and rows far apart, but she wants people to read across rows. Which fix uses the Gestalt principles best?", options:[
     {t:"Put each row on a pale band and reduce the gaps between rows", ok:true, why:"Common region and proximity both strengthen the rows, so Mei’s customers will read across."},
     {t:"Move the columns even closer", why:"People already read down the columns, and this would make it worse."},
     {t:"Use a different color for every cell", why:"Random colors only add noise to the table."},
     {t:"Center all the text in every cell so that the rows look more even", why:"The rows would still be far apart, so people would still read down."}
   ]},
   {id:"d1u3-q60", lesson:"d1u3-l12", level:2, q:"Which statement about Köhler’s idea that the brain works like an electrical field is accurate?", options:[
     {t:"1950s experiments didn’t support it, but grouping effects are real", ok:true, why:"The theory failed, but the things that Köhler and others observed are still well supported."},
     {t:"It was proved true in the 1950s", why:"The experiments by Lashley and Sperry did not support the theory."},
     {t:"It is the basis of every design rule today", why:"The design principles don’t depend on this theory."},
     {t:"Köhler never worked on perception; he studied only animal learning", why:"Köhler did work on perception. He was one of the founders of Gestalt psychology."}
   ]},
   /* ---- Lesson 11 ---- */
   {id:"d1u3-q61", lesson:"d1u3-l11", level:1, q:"What is a composition?", options:[
     {t:"The arrangement of all the elements in a design", ok:true, why:"You can arrange the same content in many different compositions."},
     {t:"A piece of music", why:"In music, a composition is a piece. In design, the word has another meaning."},
     {t:"The written text of the brief that the client sends", why:"The brief describes the job. It doesn’t show how things are placed on the page."},
     {t:"The printing paper", why:"Paper is a material that you print the design on."}
   ]},
   {id:"d1u3-q62", lesson:"d1u3-l11", level:2, q:"Your three compositions of one message should differ in what way?", options:[
     {t:"Each is led by different principles, with the same hierarchy", ok:true, why:"The arrangement changes each time, but the order of importance stays the same."},
     {t:"Each has a different message", why:"The message stays the same in all three compositions."},
     {t:"Each uses a different brief", why:"There’s only one brief, and you arrange it in three ways."},
     {t:"Only the colors change, so that each version has its own palette", why:"If only the colors change, you rarely get three real options."}
   ]},
   {id:"d1u3-q63", lesson:"d1u3-l11", level:2, q:"A design “feels wrong” but you don’t know why. What is a good method?", options:[
     {t:"Check it against a list of principles, one at a time", ok:true, why:"With a checklist, you can turn a vague feeling into something that you can fix."},
     {t:"Start again from the beginning with a completely new typeface", why:"A new typeface may not solve the real problem, and you’d have to start again."},
     {t:"Add more decoration", why:"If the structure is weak, decoration rarely helps."},
     {t:"Make everything bigger", why:"If everything is bigger, there’s less contrast between the parts."}
   ]},
   {id:"d1u3-q64", lesson:"d1u3-l11", level:3, q:"Oluwaseun’s three compositions for a community fridge look almost the same. What should he do?", options:[
     {t:"Push them apart, leading each with a different principle", ok:true, why:"If a different principle leads each version, he has three real options."},
     {t:"Choose any one, since they are the same", why:"If he stops here, he may miss better options."},
     {t:"Change the hierarchy in each one so that a different fact comes first", why:"The order of the facts should stay the same in all the versions."},
     {t:"Add a fourth version that is also similar", why:"One more similar version doesn’t give him a new option."}
   ]},
   {id:"d1u3-q65", lesson:"d1u3-l11", level:2, q:"You have three versions of a poster. Which is the strongest reason to choose one as the best?", options:[
     {t:"“People remembered the slogan and the place, which the job needs.”", ok:true, why:"The reason uses what people remembered, and links it to the job."},
     {t:"“It was the quickest to make.”", why:"A design that was quick to make may still not work."},
     {t:"“It uses my favorite color.”", why:"A favorite color is a matter of taste. It isn’t linked to the job."},
     {t:"“It has the most elements, colors and shapes of the three versions.”", why:"A design isn’t better just because it has more in it."}
   ]},
   {id:"d1u3-q66", lesson:"d1u3-l13", level:1, q:"When you compare two versions of a design, what does “describe” mean?", options:[
     {t:"Say what you see, without judging", ok:true, why:"You describe first. Analyzing and judging come later."},
     {t:"Say which one you like", why:"When you say which one you like, you’re judging, and that comes last."},
     {t:"Explain why one version is better than the other", why:"When you explain why one is better, you’re already analyzing and judging."},
     {t:"Redesign it", why:"To describe a poster, you only look at it. You don’t change it."}
   ]},
   {id:"d1u3-q67", lesson:"d1u3-l10", level:2, q:"You draw a house with gaps at every corner, and it still reads as a house. Which principle is at work?", options:[
     {t:"Closure", ok:true, why:"The eye completes the missing parts of a familiar shape."},
     {t:"Common region", why:"Common region needs a boundary around several things, and there isn’t one here."},
     {t:"Common fate", why:"Common fate is about things that move together, and the house isn’t moving."},
     {t:"Proximity", why:"Proximity groups separate things that are close together. Here you complete a single shape."}
   ]},
   {id:"d1u3-q68", lesson:"d1u3-l10", level:3, q:"Every line of a poster is the same size, and you may not change sizes. How can you still show three groups?", options:[
     {t:"Use gaps, shared styles and a panel behind one group", ok:true, why:"Proximity, similarity and common region all work without any change of size."},
     {t:"You can’t; only size can show groups", why:"Size isn’t the only way. The grouping principles work without it."},
     {t:"Put every line in a different color", why:"Random colors break groups apart, so people wouldn’t see three groups."},
     {t:"Add a box around every single line", why:"With a box around every line, each line becomes a group of its own, so you’d have more than three."}
   ]},
   {id:"d1u3-q69", lesson:"d1u3-l12", level:2, q:"Two principles point in different directions in your layout. Which one usually wins?", options:[
     {t:"The one with the stronger difference", ok:true, why:"A strong color difference can beat a weak spacing difference, and it also works the other way round."},
     {t:"Always proximity", why:"Proximity wins only when the other difference is weaker."},
     {t:"Always similarity", why:"Similarity wins only when its difference is stronger."},
     {t:"The one that was described first, in 1923", why:"It doesn’t matter when a principle was described. That has no effect on what people see."}
   ]},
   {id:"d1u3-q70", lesson:"d1u3-l12", level:2, q:"A blog says: “Koffka said the whole is greater than the sum of its parts.” What is the best correction?", options:[
     {t:"Koffka wrote that the whole is “something else” than the sum of its parts", ok:true, why:"Koffka corrected the popular saying in his 1935 book."},
     {t:"Koffka said the parts are greater than the whole", why:"Koffka didn’t say anything like that."},
     {t:"The saying is an exact quote from Wertheimer instead", why:"The saying is popular, but it isn’t a quote from Wertheimer."},
     {t:"No correction is needed", why:"The blog needs a correction, because Koffka used different words."}
   ]},
   {id:"d1u3-q71", lesson:"d1u3-l12", level:2, q:"In a program poster, a thin line with a dot at each session joins them in time order. Which principles does the line use?", options:[
     {t:"Connectedness and continuity", ok:true, why:"The line joins the sessions into a group, and the eye follows its smooth path."},
     {t:"Closure and figure–ground", why:"Closure is about shapes with missing parts, and nothing is missing here."},
     {t:"Common fate and apparent movement", why:"Both of these are about movement, and nothing moves on a printed poster."},
     {t:"Symmetrical balance", why:"Balance is about visual weight, not about joining things."}
   ]},
   {id:"d1u3-q72", lesson:"d1u3-l12", level:3, q:"A photo app shows one row of photos per day, but all the gaps are equal, so people can’t see where one day ends. Which change shows the days best?", options:[
     {t:"A bigger gap between days, with a small date label above each row", ok:true, why:"The bigger gap separates the days by proximity, and the label names each group."},
     {t:"A thin frame around every single photo", why:"A frame around every photo makes many small groups, not one group per day."},
     {t:"Smaller gaps everywhere, so more photos fit on the screen", why:"The gaps would be smaller but still equal, so people still couldn’t see where a day ends."},
     {t:"A different color frame for every photo", why:"With random colors, the photos of one day no longer look like a group."}
   ]},
   {id:"d1u3-q73", lesson:"d1u3-l11", level:2, q:"When you judge three compositions of one poster, what should your judgment be based on?", options:[
     {t:"What people see first, and whether that fits the job", ok:true, why:"Think about what the poster has to do, and give a reason for your judgment."},
     {t:"Which colors you personally like best", why:"Your taste alone doesn’t tell you whether the poster works."},
     {t:"Which version took the longest to make", why:"A version that took a lot of work may still not be the best one."},
     {t:"Which version uses the most principles", why:"A design isn’t better just because it uses more principles."}
   ]},
   {id:"d1u3-q74", lesson:"d1u3-l13", level:2, q:"You are about to redo a poster you made weeks ago. What should you do first?", options:[
     {t:"Rank the facts into levels and sketch a few thumbnails", ok:true, why:"Plan first, and then build only the option you chose."},
     {t:"Open the old poster and polish it", why:"Start fresh, and compare the new poster with the old one later."},
     {t:"Choose the colors before anything else", why:"Hierarchy and composition come before colors."},
     {t:"Add every design principle you know at once", why:"You don’t need every principle. Use the ones that help with this job."}
   ]},
   {id:"d1u3-q75", lesson:"d1u3-l13", level:1, q:"When you compare two versions of a design, what does “judge” mean?", options:[
     {t:"Say which version does the job better, and why", ok:true, why:"A judgment links what people see to the purpose of the poster."},
     {t:"List what is on each poster", why:"When you list what is there, you’re describing."},
     {t:"Explain what the eye sees first", why:"When you explain what the eye sees first, you’re analyzing."},
     {t:"Say which version you like more", why:"Liking a version isn’t enough. A judgment needs a reason linked to the job."}
   ]},
   {id:"d1u3-q76", lesson:"d1u3-l13", level:2, q:"In a squint test, your first poster is one even gray block. What does this show?", options:[
     {t:"It has no clear hierarchy or groups", ok:true, why:"Strong levels and groups are still visible when a poster is blurred. In an even block, everything is equal."},
     {t:"Its colors are too bright", why:"The Squint test shows light, dark and shapes. It doesn’t show how bright the colors are."},
     {t:"It has too much empty space", why:"If there were a lot of empty space, you’d see clear gaps in the blur."},
     {t:"The Squint test is not working", why:"The test is working. An even gray block is a real result."}
   ]},
   {id:"d1u3-q77", lesson:"d1u3-l13", level:2, q:"In your final night market poster, the day, time and place are right under the title, close together. Which principle groups them?", options:[
     {t:"Proximity", ok:true, why:"Things placed close together are seen as a group."},
     {t:"Closure", why:"Closure is about shapes with missing parts, and nothing is missing here."},
     {t:"Radial balance", why:"The lines don’t spread out from a center."},
     {t:"Texture", why:"Texture is a quality of a surface. It doesn’t group things."}
   ]},
   {id:"d1u3-q78", lesson:"d1u3-l13", level:3, q:"A poster has light gold text on deep navy, with a contrast of about 10:1. What can you say?", options:[
     {t:"It passes the 4.5:1 that WCAG asks for normal text", ok:true, why:"10:1 is well above 4.5:1."},
     {t:"It fails, because gold and navy are different hues", why:"Contrast depends on how light or dark the colors are, not on their hues."},
     {t:"It passes only if the text is very large", why:"A ratio of 10:1 is high enough for text of any size."},
     {t:"Contrast numbers don’t apply to posters", why:"Contrast numbers are useful for print too."}
   ]}
  ]
});
