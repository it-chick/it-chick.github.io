/* Track 2 · Unit 1 · How websites work */
ICA.addUnit({
  id:"t2u1", track:"t2", n:1, title:"How websites work", icon:"🌐",
  blurb:"What happens between pressing Enter and seeing a page, seen by someone who is about to build one. In nine short lessons you write and change real HTML from the first lesson, on a phone or a computer. You learn the files a server sends and the three languages browsers understand. You see how folders and paths hold a site together. You choose where to write code, and you learn to look inside any page.",
  goals:[
    "Describe how a browser requests the files of a page and builds the page from them, and read the status codes that come back",
    "Write and change a tiny page in HTML, CSS and JavaScript, and say what each language does",
    "Predict what happens when one of the three is missing or has a mistake: HTML guesses, CSS skips, JavaScript stops",
    "Set up a tidy project folder with safe file names, and write relative paths that keep links and images working",
    "Choose a suitable editor on a computer, a Chromebook or a phone, and avoid the hidden changes word processors make to code",
    "Use view source, the Inspector, the Console and the Network panel on a computer, and know the phone alternatives"
  ],
  read:[
    {book:"mdn", where:"Getting started modules → Web standards: “How the web works”, “The web standards model” and “How browsers load websites”", note:"The background to Lessons 1 to 4, written by the people who document the browsers."},
    {book:"mdn", where:"Getting started modules → Environment setup: “Installing basic software”, “Code editors” and “Dealing with files”", note:"Lessons 5 to 7. MDN assumes a computer; the lessons here add phone and Chromebook routes."},
    {book:"mdn", where:"How to solve common problems → Tools and setup: “What are browser developer tools?”", note:"Lessons 8 and 9."}
  ],
  lessons:[
  /* ===================== LESSON 1 · A web page is a set of files ===================== */
  {id:"t2u1-l1", title:"A web page is a set of files", minutes:60,
   hook:{q:"You type a web address and press Enter. What does the web server usually send back first?", options:["A finished picture of the page","A text file of HTML code","Every file of the website at once","A small app that installs itself"], answer:1, reveal:"**A text file of HTML code.** The server doesn’t send a picture of the page: it sends instructions, and your browser builds the page itself. While reading that HTML, the browser finds that it needs more files (a style sheet, scripts, images) and asks for each one. In this lesson you read a tiny HTML file, then write and change one yourself."},
   goals:[
     "Say what a server sends and what the browser does with it",
     "Read a tiny piece of HTML: tags, text, opening and closing",
     "Write a two-line page in the Web Lab and change it",
     "Count the files a small page needs"
   ],
   learn:[
    {h:"You make files; the browser makes the page", body:[
      {lead:"When you build a website, you aren’t making a picture. You’re writing instructions that someone else’s browser will fetch and follow."},
      "As a visitor, you see the web from one side: a [[browser]] asks, a [[web-server|web server]] answers (see {{how-the-web-works}}). This unit looks at the same conversation from the other side. You are now the person who writes what the server sends.",
      "Think of a recipe sent by mail. The server sends the recipe and the ingredients, and the cake is baked in the visitor’s own kitchen. A web page works the same way. The server sends files: text files of code, plus pictures and other files. The visitor’s browser puts them together into the page.",
      {table:[
        ["Word","In this unit it means"],
        ["[[client|Client]]","The device and app that asks: usually a browser on a phone or computer"],
        ["Server","The computer that stores the site’s files and answers"],
        ["[[request|Request]]","A message from the browser asking for **one** file"],
        ["[[response|Response]]","The server’s reply to one request, usually with the file"]
      ]},
      {fig:'<svg viewBox="0 0 340 362"><defs><marker id="t2u1a9" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-sage" x="10" y="8" width="320" height="98" rx="8" stroke-width="2"/><text x="170" y="30" text-anchor="middle">Web server</text><text class="s" x="170" y="47" text-anchor="middle">stores the site’s files</text><rect class="d-panel" x="20" y="60" width="94" height="32" rx="6" stroke-width="1.5"/><text x="67" y="81" text-anchor="middle">index.html</text><rect class="d-panel" x="123" y="60" width="94" height="32" rx="6" stroke-width="1.5"/><text x="170" y="81" text-anchor="middle">style.css</text><rect class="d-panel" x="226" y="60" width="94" height="32" rx="6" stroke-width="1.5"/><text x="273" y="81" text-anchor="middle">photo.jpg</text><path class="d-ink" d="M67 94 L67 136" stroke-width="2" marker-end="url(#t2u1a9)"/><path class="d-ink" d="M170 94 L170 136" stroke-width="2" marker-end="url(#t2u1a9)"/><path class="d-ink" d="M273 94 L273 136" stroke-width="2" marker-end="url(#t2u1a9)"/><text class="s" x="170" y="158" text-anchor="middle">one request and one response per file</text><rect class="d-lup" x="10" y="170" width="320" height="184" rx="8" stroke-width="2"/><text x="170" y="192" text-anchor="middle">Your browser builds the page</text><rect class="d-panel" x="40" y="204" width="260" height="138" rx="6" stroke-width="1.5"/><rect class="d-gold" x="56" y="216" width="170" height="20" rx="3" stroke-width="1.5"/><rect class="d-softf" x="56" y="246" width="226" height="7" rx="3"/><rect class="d-softf" x="56" y="261" width="196" height="7" rx="3"/><rect class="d-sage" x="56" y="278" width="120" height="52" rx="4" stroke-width="1.5"/><text class="s" x="116" y="309" text-anchor="middle">photo</text><text class="s" x="240" y="300" text-anchor="middle">heading,</text><text class="s" x="240" y="316" text-anchor="middle">text, photo</text></svg>', alt:"At the top, a web server stores three files: index.html, style.css and photo.jpg. An arrow leads down from each file, labeled one request and one response per file. At the bottom, your browser builds the page: a heading, two lines of text and a photo.", cap:"The server sends separate files. The browser puts them together on the visitor’s device."},
      "This explains things that puzzle beginners. The same page can look different on a phone and a laptop, because each browser lays it out for its own screen. And a mistake in your code shows up only when a browser tries to follow it.",
      {key:"A web page isn’t sent as a page. It’s sent as files, and the browser builds the page from them."}
    ]},
    {h:"Your first look at HTML", body:[
      "The first file the server sends is written in [[html|HTML]]. HTML is a way of marking text so a browser knows what each part **is**. Here is a complete, tiny piece of HTML for our practice site, a community garden. It has two lines:",
      {code:'<h1>Green Corner Garden</h1>\n<p>We grow vegetables together every weekend.</p>', lang:"html", label:"Two lines of HTML", weblab:"wl-first-page"},
      "The words in angle brackets `< >` are **[[tag|tags]]**. They are instructions for the browser, and visitors never see them. Read line 1 from left to right:",
      {ol:[
        "`<h1>` is an **opening tag**. `h1` means “the main heading of the page”.",
        "`Green Corner Garden` is the text that visitors see.",
        "`</h1>` is a **closing tag**. It is the same word with a slash `/` in front. It says “the heading ends here”."
      ]},
      "Line 2 works the same way. `<p>` opens a **paragraph**, an ordinary block of text, and `</p>` closes it. An opening tag, its text and its closing tag together make one **[[element]]**. So this page has two elements: a heading and a paragraph.",
      "The browser shows the heading in large, bold letters and the paragraph in normal text. Notice that the HTML never says “large” or “bold”. It only says what each part is. The browser has its own default look for each kind of part.",
      {tip:"Unit 2 teaches HTML properly, with many more tags. In this unit, you only need to recognize `<h1>` and `<p>`, and the idea of opening and closing tags."}
    ]},
    {h:"Your turn: write and change a page", body:[
      "The **Web Lab** in this app runs HTML in a real browser page and shows the result under your code. You find it under **Labs**, or with the **Try in Web Lab** link above a code sample.",
      {tip:"**Typing code on a phone.** Under the Web Lab’s editor there is a row of keys for the symbols code needs: `< > / = \" { } : ; ( ) . # ' $` and **⇥** (indent). Use them: they are quicker than your keyboard’s symbol pages, and the Lab’s `\"` key always types a straight quote."},
      {h:"Your turn 1"},
      {ol:[
        "Open the Web Lab challenge **Your first page** (the **Try in Web Lab** link above the two lines of HTML, or the Practice link below).",
        "The editor shows one line that starts with `<!--`. It is a note for you, and the browser ignores it. Leave it there.",
        "Under that line, type the two lines of HTML from the box above. Use the Lab’s symbol keys for `<`, `>` and `/`.",
        "Look at the **Preview** under the editor. It updates as you type. You should see **Green Corner Garden** in large, bold letters, and the sentence under it in normal text.",
        "Press **Check**. You should see “✓ It works!” and four green check marks. If a check mark is missing, read the message under it: it says what to change."
      ]},
      {lab:"wl-first-page", t:"Challenge: Your first page"},
      {h:"Your turn 2"},
      "Stay in **Your first page**. Now change the page, one thing at a time, and watch the Preview after each change.",
      {ol:[
        "In line 1, change `Green` to `Sunny`. The heading in the Preview should now say **Sunny Corner Garden**.",
        "At the end of the paragraph, add a few words of your own, before `</p>`. They should appear in the Preview in normal text.",
        "Add a third line: `<p>Everyone is welcome.</p>`. A second paragraph should appear under the first one."
      ]},
      "Your page no longer says Green Corner Garden, so **Check** would now complain. That’s fine: your ✓ for the challenge stays. To try other code from now on, use the Web Lab’s **Blank page**. It has a tab each for HTML, CSS and JavaScript, a live Preview, a Console, and nothing to pass or grade. Whatever you write there stays on this device until you change it. **Start again** brings back its starting example."
    ]},
    {h:"One page, many files", body:[
      "Most pages need more than one file. While the browser reads the HTML, it finds lines that name **other** files, and it asks the server for each one. MDN sorts the files of a website into two groups:",
      {list:[
        "**Code** is what the browser reads and follows: HTML, [[css|CSS]] files (the look of the page) and [[javascript|JavaScript]] files (what the page does). Lesson 3 shows all three.",
        "**Assets** are everything else that the page shows or offers: images, fonts, videos, sound files, PDFs."
      ]},
      "Here is one element that names another file. It shows a photo:",
      {code:'<img src="tomatoes.jpg" alt="Ripe tomatoes on the vine">', lang:"html", label:"An image element", weblab:"wl-scratch"},
      {list:[
        "`img` means image. This element has no closing tag, because it holds no text.",
        "`src=\"tomatoes.jpg\"` names the file to fetch. `src` is short for source.",
        "`alt=\"…\"` gives words to show or read aloud when the photo can’t be seen."
      ]},
      "When the browser reaches this line, it sends a **new request**: “please send tomatoes.jpg”. Every file is a separate request with its own response. So a page with one HTML file and three photos needs at least four requests. A CSS file can name more files in turn, such as fonts. Real news and shopping pages often need dozens.",
      {h:"Your turn 3"},
      {ol:[
        "Open the Web Lab **Blank page** from **Labs**, so that its starting example is still there. In the **HTML** tab, add the image line from the box above at the end, on a new line.",
        "Look at the Preview. The Web Lab has no file called tomatoes.jpg. So the browser asks for it and gets nothing back.",
        "You should see the words **Ripe tomatoes on the vine** where the photo would be. Some browsers also show a small broken-picture icon.",
        "Notice that the heading, the paragraph and the button are still there. A missing file breaks only its own part of the page."
      ]},
      {key:"Every file is its own request. The HTML comes first and tells the browser what else to fetch."}
    ]},
    {h:"From files to pixels", body:[
      "Turning code into a page on the screen is called [[rendering]]. Browsers differ in the details, but MDN describes the same main stages:",
      {ol:[
        "**Read the HTML into a tree.** The browser turns the HTML into a tree of parts in its memory: the page contains a heading, a paragraph and a photo, and so on.",
        "**Match the CSS.** It works out which style rules apply to each part, such as “this heading is dark green”.",
        "**Lay out.** It calculates the size and position of every part for **this** screen. That is why the same page can look different on a phone and a laptop.",
        "**Paint.** It draws the result as pixels.",
        "**Run the JavaScript.** Scripts can change the page at any moment, for example when someone taps a button. The browser then redoes the layout and painting that changed."
      ]},
      {fig:'<svg viewBox="0 0 340 420"><defs><marker id="t2u1a2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-lup" x="40" y="8" width="136" height="40" rx="8" stroke-width="2"/><text x="108" y="33" text-anchor="middle">HTML file</text><rect class="d-sage" x="196" y="8" width="136" height="40" rx="8" stroke-width="2"/><text x="264" y="33" text-anchor="middle">CSS file</text><path class="d-ink" d="M108 48 L108 74" stroke-width="2" marker-end="url(#t2u1a2)"/><path class="d-ink" d="M264 48 L264 74" stroke-width="2" marker-end="url(#t2u1a2)"/><rect class="d-panel" x="40" y="78" width="136" height="44" rx="8" stroke-width="1.5"/><text x="108" y="97" text-anchor="middle">Tree of parts</text><text class="s" x="108" y="114" text-anchor="middle">what the page has</text><rect class="d-panel" x="196" y="78" width="136" height="44" rx="8" stroke-width="1.5"/><text x="264" y="97" text-anchor="middle">Style rules</text><text class="s" x="264" y="114" text-anchor="middle">how parts look</text><path class="d-ink" d="M108 122 L160 150" stroke-width="2" marker-end="url(#t2u1a2)"/><path class="d-ink" d="M264 122 L212 150" stroke-width="2" marker-end="url(#t2u1a2)"/><rect class="d-gold" x="40" y="154" width="292" height="40" rx="8" stroke-width="2"/><text x="186" y="179" text-anchor="middle">1. Style: match rules to parts</text><path class="d-ink" d="M186 194 L186 214" stroke-width="2" marker-end="url(#t2u1a2)"/><rect class="d-gold" x="40" y="218" width="292" height="48" rx="8" stroke-width="2"/><text x="186" y="238" text-anchor="middle">2. Layout: sizes and positions</text><text class="s" x="186" y="256" text-anchor="middle">depends on the screen width</text><path class="d-ink" d="M186 266 L186 286" stroke-width="2" marker-end="url(#t2u1a2)"/><rect class="d-gold" x="40" y="290" width="292" height="40" rx="8" stroke-width="2"/><text x="186" y="315" text-anchor="middle">3. Paint: draw the pixels</text><rect class="d-rose" x="40" y="352" width="292" height="56" rx="8" stroke-width="2"/><text x="186" y="374" text-anchor="middle">JavaScript runs and can change</text><text class="s" x="186" y="394" text-anchor="middle">the tree or styles, so steps 1–3 repeat</text><path class="d-ink" d="M40 380 L18 380 L18 100 L36 100" stroke-width="2" fill="none" marker-end="url(#t2u1a2)"/></svg>', alt:"A flow diagram. The HTML file becomes a tree of parts: what the page has. The CSS file becomes style rules: how parts look. Both feed step 1, Style: match rules to parts. Then step 2, Layout: sizes and positions, which depend on the screen width. Then step 3, Paint: draw the pixels. At the bottom, a box says JavaScript runs and can change the tree or styles, so steps 1 to 3 repeat. An arrow leads from it back up to the tree.", cap:"Rendering, simplified. Real browsers overlap these steps to show something as early as possible."},
      "A slow, old phone may show a page later than a new laptop. The reason is that the visitor’s own device does the building, and a slow device builds slowly."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“The server sends a finished page.”** It sends files. The visitor’s browser builds the page from them.",
        "**“A page is one file.”** Even a tiny page is often an HTML file plus a style sheet, a script and images, each requested separately.",
        "**“HTML decides how big things are.”** HTML says what each part is. The browser has a default look for headings and paragraphs, and CSS can change it.",
        "**“The page looks the same everywhere.”** Each browser lays it out for its own screen, fonts and settings. Good pages are written to adapt.",
        "**“I need to install something to write HTML.”** You just wrote some in the Web Lab, in a browser."
      ]}
    ]}
   ],
   try:[
    {id:"t2u1-l1-x8", type:"spot", q:"Here is one line of HTML. Tap every **tag**: the instructions for the browser that visitors never see.", ask:"a tag", mono:true, after:1, parts:[
      {t:"<h1>", flag:true, why:"`<h1>` is the opening tag. It tells the browser that a main heading starts here."},
      {t:"Spring", flag:false, why:"Visitors see the word “Spring” on the page. It’s part of the heading’s text."},
      " ",
      {t:"plant", flag:false, why:"“plant” is ordinary text that visitors read on the page."},
      " ",
      {t:"swap", flag:false, why:"“swap” is part of the heading’s text, so visitors see it."},
      {t:"</h1>", flag:true, why:"`</h1>` is the closing tag. It has the same word with a slash in front, and it ends the heading."}
    ]},
    {id:"t2u1-l1-x9", type:"mcq", q:"Ana types `<p>Open every Saturday.<p>` and the page doesn’t look the way she expected. What is wrong with the second `<p>`?", after:1, options:[
      {t:"It needs a slash, `</p>`, to close the paragraph", ok:true, why:"A closing tag is the same word with a slash in front. Without the slash, `<p>` opens a second, empty paragraph instead of closing the first."},
      {t:"It should be `<h1>`, because every line needs a heading", why:"A page can have many paragraphs but only one main heading, so this line is fine as a paragraph. The problem is the missing slash."},
      {t:"Tags must be written in capitals, `<P>`", why:"HTML tags are usually written in lowercase, and capitals wouldn’t change their meaning. What’s missing is the slash."},
      {t:"Nothing: an opening and a closing tag are written the same way", why:"The two tags differ by one character: the closing tag has a `/` after the `<`."}
    ]},
    {id:"t2u1-l1-x4", type:"sort", q:"MDN divides a website’s files into code, which the browser reads and follows, and assets, which it shows or offers. Sort these files.", buckets:["Code","Asset"], after:3, items:[
      {t:"index.html", b:0, why:"The browser reads HTML to build the page’s structure, so this file is code."},
      {t:"style.css", b:0, why:"The browser follows the rules in a CSS file to decide how things look, so it’s code."},
      {t:"menu.js", b:0, why:"The browser runs JavaScript, so this file is code."},
      {t:"cake.jpg", b:1, why:"The browser shows a photo on the page but doesn’t follow it as instructions, so it’s an asset."},
      {t:"opening-hours.pdf", b:1, why:"The page links to a PDF or shows it, so it’s an asset."},
      {t:"title-font.woff2", b:1, why:"A font file is an asset. The CSS, which is code, tells the browser to fetch the font and use it."}
    ]},
    {id:"t2u1-l1-x5", type:"number", q:"A page’s HTML links one style sheet and two script files, and contains five images. The style sheet asks for two font files. On a first visit with nothing saved from before, how many files does the browser request in total? (Ignore the small site icon many browsers ask for automatically.)", answer:11, tol:0, unit:"files", after:3, why:"Add them up: 1 HTML file + 1 style sheet + 2 scripts + 5 images + 2 fonts = **11**. Every file is a separate request, including the HTML itself and the files named inside other files.", wrongs:[
      {v:10, tol:0, why:"You’re missing one file. It’s most likely the HTML page itself, which is the first request of all."},
      {v:9, tol:0, why:"You left out the two fonts. Files named inside the CSS need their own requests too."},
      {v:8, tol:0, why:"You counted only the files named in the HTML (1 + 2 + 5). Add the HTML itself and the two fonts that the CSS asks for."}
    ], hint2:"Count the HTML too, and the files that the CSS file asks for."},
    {id:"t2u1-l1-x10", type:"mcq", q:"Kenji’s page has a heading, two paragraphs and `<img src=\"band.jpg\" alt=\"Our band on stage\">`. He forgot to put band.jpg on the server. What do visitors see?", after:3, options:[
      {t:"The heading and paragraphs, and the words “Our band on stage” where the photo should be", ok:true, why:"Each file is a separate request, and here only the photo’s request fails. The rest of the page still shows, and the browser puts the alt words where the photo should be."},
      {t:"A blank page, because one file is missing", why:"The HTML arrived, so its heading and paragraphs still show. A missing photo only affects the spot where it should be."},
      {t:"An error message in place of the whole page", why:"Browsers don’t replace a whole page because one image is missing. They show everything they did receive."},
      {t:"An old photo that the server picks instead", why:"The server can’t guess a different file. The browser shows the alt text where the photo should be."}
    ]},
    {id:"t2u1-l1-x2", type:"mcq", q:"Lucía’s café page shows the menu in two columns on her laptop and one column on her phone. She didn’t make two versions. What explains it?", after:4, options:[
      {t:"Each browser lays out the same files for its own screen width", ok:true, why:"The server sends the same HTML and CSS to both devices. Each browser does its own layout, so the CSS can adapt to the space available."},
      {t:"The server sends a different picture of the page to each device", why:"Servers send files of code and assets, not pictures of pages. Both of her devices got the same files."},
      {t:"Her phone is showing an old copy that it saved earlier", why:"An old copy would contain the same files, and her phone would lay them out in the same way. The difference comes from the screen width."},
      {t:"Phones can’t display two columns", why:"Phones can show columns perfectly well. Lucía’s CSS chose one column because the screen is narrow."}
    ]},
    {id:"t2u1-l1-x7", type:"explain", q:"Explain why the same web page can look different on a phone and on a laptop, using what the server actually sends.", hint:"Think of a recipe sent by mail: where is the cake actually baked?", model:"The server doesn’t send a finished page. It sends files. These are the HTML, plus the CSS, JavaScript, images and fonts that the HTML names. Each file has its own request. The visitor’s browser then builds the page itself. This process is called rendering. It is like a cake baked from a mailed recipe in the visitor’s own kitchen. Each browser lays out the page for its own screen size, fonts and settings. So a narrow phone and a wide laptop show different layouts from the very same files.", points:["Says the server sends files, not a finished page","Says the browser fetches the other files the HTML names","Says the browser builds (renders) the page on the visitor’s device","Links the difference to each device’s screen, fonts or settings"]}
   ],
   apply:{intro:"Make the Blank page your own, and see that a photo on a real page is a file of its own.", tasks:[
     {t:"A page about something you like", how:[
       "Open the Web Lab **Blank page**.",
       "In the **HTML** tab, delete everything that is there. Write a page about something you like: a recipe, a team, a place.",
       "Use one `<h1>` for the title and at least two `<p>` paragraphs.",
       "Check the Preview: one large heading and two paragraphs of normal text. If the second paragraph is large and bold too, look for a `</h1>` without its slash."
     ], write:"Paste your HTML."},
     {t:"See that a photo is a file of its own (on Android or a computer; not on iPhone)", how:{
       win:["In Chrome, Edge or Firefox, right-click any photo on a web page and choose **Open image in new tab** (Firefox: **Open Image in New Tab**).","Look at the new tab’s address: the photo has an address of its own, usually ending in .jpg, .png, .webp or similar.","If the option is missing, the picture may be drawn by CSS or protected by the site. Try another photo."],
       mac:["In Safari, Chrome or Firefox, Control-click (or two-finger click) a photo and choose **Open Image in New Tab**.","Look at the new tab’s address: the photo has its own address, usually ending in .jpg, .png, .webp or similar.","If the option is missing, try another photo."],
       chromeos:["In Chrome, right-click a photo (Alt + click, or a two-finger tap on the touchpad) and choose **Open image in new tab**.","Look at the new tab’s address: the photo has its own address."],
       phone:["**Android (Chrome):** touch and hold a photo and choose **Open image in new tab**. Switch to that tab and read its address. It usually ends in .jpg, .png, .webp or similar.","**iPhone (Safari):** the touch-and-hold menu offers saving, copying or sharing the image, but usually not a tab of its own. Skip this task, or try it later on a computer."]
     }, write:"The address of one photo (or a note that your browser didn’t offer it)."}
   ], proof:"Your own small page with one heading and two paragraphs. The separate address of one photo, or a note that your browser didn’t offer it."},
   read:[
     {book:"mdn", where:"Getting started modules → Web standards → “How the web works”", note:"The client–server picture, with MDN’s comparison of a house and a store."},
     {book:"mdn", where:"Getting started modules → Web standards → “How browsers load websites”", note:"The rendering stages from this lesson, with an example."}
   ]
  },
  /* ===================== LESSON 2 · Requests, responses and status codes ===================== */
  {id:"t2u1-l6", title:"Requests, responses and status codes", minutes:65,
   hook:{q:"You open `https://garden.example/events/`. Which file on the server does a simple web server most likely send?", options:["A file called events.html","The file index.html inside the events folder","A list of every file in the events folder","The site’s home page"], answer:1, reveal:"**The file index.html inside the events folder.** When an address ends in a folder, most servers send the file called index.html in that folder. This lesson follows a request from the browser to the server and back, and shows the short codes that tell you whether it worked."},
   goals:[
     "Put the steps of a page request in order, from the address to the first file",
     "Say which file a simple server sends for an address, including folder addresses",
     "Explain what the content type of a file is for",
     "Read the status codes you’ll meet when building: 200, 304, 301, 404 and 500"
   ],
   learn:[
    {h:"The journey, step by step", body:[
      {lead:"A page arrives through a short conversation between the browser and the server. Each step has a job."},
      "One optional step later in this lesson **needs a computer**.",
      "Here is what happens when Amara types `https://cafe-luna.example/menu/` and presses Enter. For the first three steps, you only need the idea. The links open short reference pages if you want more.",
      {ol:[
        "**Read the address.** The browser splits the URL into its parts: the scheme `https`, the domain `cafe-luna.example` and the path `/menu/` (see {{url-anatomy}}).",
        "**Find the server.** It looks up the server’s IP address with [[dns|DNS]], the internet’s address book, unless it remembers it already (see {{dns}}).",
        "**Connect securely.** It opens an encrypted HTTPS connection to that server (see {{public-wifi-https}}).",
        "**Request the page.** It sends a request: “GET /menu/, please”. **GET** is the word a browser uses to ask for a file.",
        "**Receive the HTML.** The server replies with a short status, some details about the file, and the page’s HTML.",
        "**Discover more files.** While reading the HTML, the browser finds a style sheet, a script and photos, and requests each one.",
        "**Build and draw.** As the files arrive, the browser builds the page and paints it on the screen."
      ]},
      {fig:'<svg viewBox="0 0 340 420"><defs><marker id="t2u1a1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-lup" x="6" y="6" width="112" height="46" rx="8" stroke-width="2"/><text x="62" y="26" text-anchor="middle">Browser</text><text class="s" x="62" y="44" text-anchor="middle">the client</text><rect class="d-sage" x="222" y="6" width="112" height="46" rx="8" stroke-width="2"/><text x="278" y="26" text-anchor="middle">Web server</text><text class="s" x="278" y="44" text-anchor="middle">cafe-luna.example</text><path class="d-ink" d="M62 52 L62 334" stroke-width="1" stroke-dasharray="4 4"/><path class="d-ink" d="M278 52 L278 334" stroke-width="1" stroke-dasharray="4 4"/><text x="170" y="76" text-anchor="middle">1. GET /menu/</text><path class="d-ink" d="M64 86 L274 86" stroke-width="2" marker-end="url(#t2u1a1)"/><text class="s" x="170" y="102" text-anchor="middle">“please send the menu page”</text><text x="170" y="130" text-anchor="middle">2. 200 OK + index.html</text><path class="d-ink" d="M276 140 L66 140" stroke-width="2" marker-end="url(#t2u1a1)"/><text class="s" x="170" y="156" text-anchor="middle">a text file of HTML code</text><text class="s" x="170" y="182" text-anchor="middle">The browser reads it and finds</text><text class="s" x="170" y="198" text-anchor="middle">three more files it needs.</text><text x="170" y="226" text-anchor="middle">3. GET each of those files</text><path class="d-ink" d="M64 236 L274 236" stroke-width="2" marker-end="url(#t2u1a1)"/><text class="s" x="170" y="252" text-anchor="middle">style.css, menu.js, cake.jpg, side by side</text><text x="170" y="280" text-anchor="middle">4. 200 OK + each file</text><path class="d-ink" d="M276 290 L66 290" stroke-width="2" marker-end="url(#t2u1a1)"/><text class="s" x="170" y="306" text-anchor="middle">each labeled with its type</text><rect class="d-gold" x="6" y="344" width="328" height="66" rx="8" stroke-width="2"/><text x="170" y="368" text-anchor="middle">5. The browser builds the page</text><text class="s" x="170" y="388" text-anchor="middle">HTML gives the structure, CSS the look,</text><text class="s" x="170" y="403" text-anchor="middle">JavaScript the behavior</text></svg>', alt:"A browser on the left and a web server on the right exchange messages. 1: the browser sends GET /menu/. 2: the server replies 200 OK with index.html, a text file of HTML code. The browser reads it and finds three more files it needs. 3: it requests style.css, menu.js and cake.jpg side by side. 4: the server sends each file, labeled with its type. 5: the browser builds the page.", cap:"One page, several round trips. The HTML arrives first and tells the browser what else to fetch."},
      "With only the main lines, the first request and its response look like this. Real ones carry more lines.",
      {code:'GET /menu/ HTTP/1.1\nHost: cafe-luna.example\nAccept-Language: es, en\n\nHTTP/1.1 200 OK\nContent-Type: text/html; charset=utf-8\nContent-Length: 1532\n\n<!doctype html>\n<html lang="en">\n…', lang:"txt", label:"A request, then its response", cap:"Above the blank line: the request. Below it: the response, with its status line, two headers, a blank line, then the start of the HTML file itself."},
      {list:[
        "**The request** says what it wants (`GET /menu/`), which site it is for (`Host`), and which languages Amara prefers.",
        "**The response** starts with a **status line**: `200 OK` means “here it is”. Then come **headers**, lines of details about the file, such as its type and size in bytes. Then the file itself."
      ]},
      "`HTTP/1.1` is the version of [[http|HTTP]], the rules for these messages. Newer versions send the same parts in a more compact way, so you don’t need to worry about which one a site uses."
    ]},
    {h:"What a simple server does", body:[
      "For a simple site, a web server is mostly a very fast file finder. You give it a folder of files, and it turns each address into a file in that folder.",
      {ex:"Site folder on the server:  cafe-luna/\n\ncafe-luna.example/about.html\n  → cafe-luna/about.html\n\ncafe-luna.example/images/cake.jpg\n  → cafe-luna/images/cake.jpg\n\ncafe-luna.example/menu/\n  → cafe-luna/menu/index.html", label:"Example: addresses become file paths", mono:true},
      "Look at the last line. When an address ends in a folder name and a `/`, most servers send the file called [[index-html|index.html]] inside that folder. That’s why the home page of a simple site is a file called `index.html`: the bare address `cafe-luna.example/` means “the index.html at the top”.",
      {h:"Your turn 1"},
      "The same café site has these four addresses. On paper or in your notes, write the file that a simple server sends for each one. Then compare with the answers on the next card.",
      {ex:"a) cafe-luna.example/contact.html\nb) cafe-luna.example/events/\nc) cafe-luna.example/\nd) cafe-luna.example/images/logo.png", label:"Which file?", mono:true},
      {h:"Answers to Your turn 1"},
      {table:[
        ["Address","File the server sends"],
        ["a) …/contact.html","`cafe-luna/contact.html`"],
        ["b) …/events/","`cafe-luna/events/index.html`"],
        ["c) …/ (the bare address)","`cafe-luna/index.html`"],
        ["d) …/images/logo.png","`cafe-luna/images/logo.png`"]
      ]},
      "If you wrote `events.html` for b), look again at the slash at the end: it points **into** a folder called events."
    ]},
    {h:"What kind of file is it?", body:[
      "The server also labels each file with a **content type**, sent in the `Content-Type` header. It is also called a [[mime-type|media type]] or MIME type. Some common ones:",
      {table:[
        ["File","Content type"],
        ["index.html","`text/html`"],
        ["style.css","`text/css`"],
        ["script.js","`text/javascript`"],
        ["cake.jpg","`image/jpeg`"]
      ]},
      "The browser trusts this label to decide what to do with the file. Hosting services set it for you from the file’s **extension**, the letters after the last dot (see {{file-extensions}}). So a file called `menu` with no extension may be labeled as unknown, and the browser downloads it instead of showing it. Keep extensions correct.",
      "Sites that only hand out ready-made files like this are called **[[static-site|static]]** sites. On **[[dynamic-site|dynamic]]** sites, a program on the server builds each page when it is requested, such as an online store that shows your cart. To the browser, both look the same: requests go out, files come back. Unit 5 returns to this when you publish your own site."
    ]},
    {h:"Status codes a maker meets", body:[
      "Every response starts with a three-digit [[http-status|status code]]. Visitors mostly notice them as error pages. As a maker, you’ll see them in your browser’s tools (Lesson 9), next to every file your page asked for.",
      {table:[
        ["Code","Meaning","What it usually means for you"],
        ["`200 OK`","Here’s the file","Working as intended"],
        ["`304 Not Modified`","Your saved copy is still current","The browser reused a copy it saved earlier, in its [[cache]] (see {{cookies-cache}}). Not an error"],
        ["`301 Moved Permanently`","It is at a new address now","The browser follows the new address by itself. Update your link if it’s yours"],
        ["`404 Not Found`","No file at that address","A wrong path, a misspelled or wrongly capitalized name, or a file you forgot to upload"],
        ["`500 Internal Server Error`","Something broke on the server","A server program failed. On a simple static site this is rare"]
      ]},
      "The codes come in families. The first digit tells you which: **2**xx means success, **3**xx a redirect (go somewhere else), **4**xx a problem with the request (often the address) and **5**xx a problem on the server.",
      "When you build sites, **404 is the one you’ll meet most**. It almost always means that an address in your code doesn’t match a real file. Lessons 5 and 6 are about preventing it.",
      {tip:"A 404 on your own page isn’t a disaster or a sign of hacking. It’s the server saying, precisely, “I looked where you told me and found nothing.” Compare the address with the real file name, letter by letter."},
      {h:"Your turn 2"},
      {ol:[
        "Open a website you know in your phone’s browser, such as a news site or a store.",
        "Tap the address bar. At the end of the address, add `/no-such-page-2026` and go.",
        "You should see that site’s own “not found” page. It may say **Page not found**, **404** or something friendlier."
      ]},
      "The page you see is only part of the answer. The server usually also sends the status code 404 with it. Visitors don’t see the code, but browsers and search engines read it. (A few sites wrongly send 200 with their not-found page.)",
      {tip:"**Optional, needs a computer:** on a computer, open the same address, then press [[kbd:F12]] (Windows) or [[kbd:Cmd]] + [[kbd:Option]] + [[kbd:I]] (Mac). Choose **Network**, and reload the page. The first row shows **404** in the **Status** column. Lesson 9 explains this panel."}
    ]},
    {h:"Count the requests", body:[
      "Here is a small page. Each line that names another file makes one more request. Lesson 4 explains the `link` and `script` lines; for now, notice that each one names a file.",
      {code:'<!doctype html>\n<html lang="en">\n<head>\n  <title>Community garden</title>\n  <link rel="stylesheet" href="style.css">\n  <script src="main.js" defer><\/script>\n</head>\n<body>\n  <h1>Community garden</h1>\n  <img src="tomatoes.jpg" alt="Ripe tomatoes">\n  <img src="beans.jpg" alt="Green beans">\n</body>\n</html>', lang:"html", label:"index.html"},
      {h:"Your turn 3"},
      "Count the requests the browser makes for this page on a first visit, with nothing saved from before. Write down your number and which files it includes. Then read on.",
      {h:"Answer to Your turn 3"},
      {table:[
        ["Request","Why"],
        ["1. `index.html`","The page itself: the first request of all"],
        ["2. `style.css`","Named by the `link` line"],
        ["3. `main.js`","Named by the `script` line"],
        ["4. `tomatoes.jpg`","Named by the first `img`"],
        ["5. `beans.jpg`","Named by the second `img`"]
      ]},
      "**Five requests.** If you got four, you probably forgot the HTML file itself."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“404 means the website is broken.”** It means one address didn’t match a file. On your own site, it usually points straight at a typo or a wrong folder.",
        "**“304 is an error.”** It means the browser’s saved copy is still good, so nothing had to be downloaded again.",
        "**“The server picks which files the page needs.”** The browser decides, by reading the HTML and asking for each file it names.",
        "**“The home page can have any name.”** On most hosts, the bare address works only if the top-level home page is called `index.html`.",
        "**“The file extension doesn’t matter online.”** Hosts choose the content type from it, and the browser trusts that label."
      ]}
    ]}
   ],
   try:[
    {id:"t2u1-l1-x1", type:"order", q:"Put these steps in the order they happen when Kenji opens `https://garden.example/events/` for the first time.", after:0, items:[
      {t:"The browser looks up the IP address of garden.example", why:"The browser needs the server’s address before it can send anything. DNS turns the name garden.example into that address."},
      {t:"The browser sends GET /events/ to the server", why:"Once a secure connection is open, the browser asks for the page at that path."},
      {t:"The server replies 200 OK with the HTML of events/index.html", why:"Kenji’s address ends in a folder, so the server sends that folder’s index.html."},
      {t:"The browser reads the HTML and requests the style sheet and photos it names", why:"The browser only finds out which other files the page needs by reading the HTML."},
      {t:"The browser lays out and paints the page", why:"The browser needs the HTML and the CSS for the layout, so it draws the page after they’ve arrived. (Browsers start as early as they can, but this is the final step.)"}
    ]},
    {id:"t2u1-l1-x6", type:"mcq", q:"Tomás publishes his site’s folder as it is on his laptop. Which file does a simple web server send for `https://tomas-art.example/gallery/`?", after:1, options:[
      {t:"gallery/index.html", ok:true, why:"When an address ends in a folder, most servers send that folder’s index.html."},
      {t:"gallery.html at the top of the site", why:"That file would have the address /gallery.html. The slash at the end of Tomás’s address points into a folder called gallery."},
      {t:"A list of every file in the gallery folder", why:"Some servers can show a list of the files, but they normally send index.html when it exists. Many hosts never show lists."},
      {t:"The site’s home page, index.html at the top", why:"The home page is the index.html at the top of the site. The address /gallery/ asks for the one inside the gallery folder."}
    ]},
    {id:"t2u1-l6-x1", type:"mcq", q:"Zainab uploads her price list as `prices`, with no extension. Visitors who open its address get a download instead of a page. Why?", after:2, options:[
      {t:"Without `.html`, the host doesn’t label it as `text/html`", ok:true, why:"Hosts choose the content type from the extension. Zainab’s file has none, so its label is unknown and the browser downloads it. She should rename it `prices.html`."},
      {t:"The file is too large to show in a browser", why:"A large file can still open as a page. Her file has the wrong label because its extension is missing."},
      {t:"Her HTML has a mistake in the first line", why:"Mistakes in the HTML can change how a page looks, but they don’t turn it into a download. The browser never read this file as HTML."},
      {t:"Browsers only show files called index.html", why:"Browsers show any file that’s labeled `text/html`, whatever its name is."}
    ]},
    {id:"t2u1-l1-x3", type:"match", q:"Priya opens her browser’s tools and sees these status codes next to files from her own site. Match each code to what it most likely means.", after:3, pairs:[
      ["`200`","The file was found and sent","200 OK is the normal answer when everything worked."],
      ["`304`","The browser’s saved copy is still current","304 Not Modified tells the browser to reuse the copy it saved earlier. It isn’t an error."],
      ["`404`","Her code points to a file that isn’t there","404 means Not Found. The address in Priya’s HTML or CSS doesn’t match a real file name or folder."],
      ["`301`","The file has moved to a new address","301 means Moved Permanently. The browser goes to the new address by itself, but Priya should still update her link."],
      ["`500`","A program on the server failed","Codes that start with 5 mean that something went wrong on the server. A mistake in a path wouldn’t cause them."]
    ]},
    {id:"t2u1-l6-x2", type:"sort", q:"Which family does each status code belong to? Use the first digit.", buckets:["Success (2xx)","Redirect (3xx)","Request problem (4xx)","Server problem (5xx)"], after:3, items:[
      {t:"200", b:0, why:"200 starts with 2, so the request was a success."},
      {t:"301", b:1, why:"301 starts with 3. The file is now at another address, so the browser is redirected there."},
      {t:"304", b:1, why:"304 starts with 3. The browser is sent to its own saved copy and doesn’t need a new download."},
      {t:"404", b:2, why:"404 starts with 4, so the problem is in the request. Here, there’s no file at the address it asked for."},
      {t:"403", b:2, why:"403 starts with 4. It means Forbidden: the server doesn’t allow this request. You don’t need to learn this code, only its family."},
      {t:"503", b:3, why:"503 starts with 5, so the problem is on the server. Here, the server is too busy or down for maintenance."}
    ]},
    {id:"t2u1-l6-x3", type:"number", q:"A page’s HTML names one style sheet, one script and four images. How many requests does the browser make on a first visit with nothing saved from before?", answer:7, tol:0, unit:"requests", after:4, why:"Count 1 for the HTML itself + 1 style sheet + 1 script + 4 images = **7**.", wrongs:[
      {v:6, tol:0, why:"You counted only the files that the HTML names. The HTML page is a request too, and it’s the first one."},
      {v:4, tol:0, why:"You counted only the images. The style sheet, the script and the HTML each need a request too."}
    ], hint2:"Start with 1 for the HTML file, then add one for each file it names."},
    {id:"t2u1-l6-x4", type:"explain", q:"Sione’s page shows a photo of his club’s logo on his laptop, but online the logo is missing. His browser’s tools show `404` next to `Logo.png`. Explain what 404 means and how he should start looking for the cause.", size:"2–3 sentences", hint:"What is the server saying with 404? What should he compare?", model:"404 Not Found means the server looked at the address the browser asked for and found no file there. It is the server answering correctly, not the site being broken or hacked. Sione should compare the address in his code, letter by letter, with the real file name and folder on the server, including capital letters and the extension. He should also check that he uploaded the file.", points:["Says 404 means no file at that address","Says it is not a broken or hacked site","Says to compare the address in the code with the real file name and folder","Mentions capital letters, the extension, or checking the upload"]}
   ],
   apply:{intro:"Read real addresses like a maker, and meet a real 404 page.", tasks:[
     {t:"Read three addresses like a maker", how:[
       "Open three different pages you use: a news article, a page of a store or club, and a home page.",
       "For each, tap or click the address bar and copy the full address into your notes.",
       "Mark the scheme (`https`), the domain, and the path after the first single `/`.",
       "Guess which file on the server each path points to. For a path ending in `/`, the answer is usually an index.html in that folder. Many big sites build pages with programs, so treat it as a guess."
     ], write:"The three addresses and your guess at the file behind each."},
     {t:"Compare two not-found pages", how:[
       "Pick two different sites you know. On each, add `/no-such-page-2026` to the end of the home page’s address.",
       "Compare the two not-found pages. Does each one say 404? Does it offer a search box or a link back home?",
       "Optional, needs a computer: open the Network panel (Your turn 2’s tip) and check the status code of each not-found page. Most say 404; a few sites send 200."
     ], write:"What each not-found page said, and which one was more helpful."}
   ], proof:"Three annotated addresses with your guess at the file behind each. Notes on two not-found pages."},
   read:[
     {book:"mdn", where:"Getting started modules → Web standards → “How the web works”", note:"DNS, HTTP and the 200 OK message, with MDN’s comparison of a house and a store."},
     {book:"mdn", where:"HTTP → Reference → “HTTP response status codes”", note:"The full list. You only need the five codes from this lesson."}
   ]
  },
  /* ===================== LESSON 3 · HTML, CSS and JavaScript ===================== */
  {id:"t2u1-l2", title:"HTML, CSS and JavaScript", minutes:70,
   hook:{q:"On a café’s web page, you tap a button and the words under it change. Which language makes that happen?", options:["HTML","CSS","JavaScript","The café’s server"], answer:2, reveal:"**JavaScript.** HTML says what each part of the page is, and CSS says how it looks. Only JavaScript can **do** things after the page has loaded, such as react to a tap. In this lesson you write a few lines of each of the three, and change them to see what each one controls."},
   goals:[
     "Explain the separate jobs of HTML, CSS and JavaScript",
     "Read the parts of a CSS rule: selector, property and value",
     "Change the color of a heading with CSS, on a phone or a computer",
     "Run a short script that changes text when a button is tapped, and change what it does"
   ],
   learn:[
    {h:"Three languages, three jobs", body:[
      {lead:"Every web page you’ve ever seen was built from the same three languages, each with its own job."},
      "Picture a café. There’s **what** it offers (the menu, the opening hours), **how** it looks (paint, signs, lighting) and **what happens** when you interact (you order, a bell rings, coffee appears). A web page splits the same way:",
      {table:[
        ["Language","Its job","File ends in"],
        ["[[html|HTML]]","Content and structure: what each part **is**","`.html`"],
        ["[[css|CSS]]","Presentation: how each part **looks**","`.css`"],
        ["[[javascript|JavaScript]]","Behavior: what **happens** when people interact","`.js`"]
      ]},
      "HTML stands for HyperText Markup Language. It isn’t a programming language: it can’t calculate or decide anything. It **marks up** content, which means it labels each part: this is a heading, this is a paragraph, this is a button. CSS stands for Cascading Style Sheets. It is a list of rules about appearance. JavaScript **is** a programming language: it can calculate, make decisions, remember things and change the page while it’s open.",
      "All three are [[web-standard|web standards]]: open, published rules that every browser follows. That is why one page works in Chrome, Safari, Firefox and the others (see {{web-standards}}).",
      {tip:"Despite the name, JavaScript has nothing to do with Java. They’re different languages that happen to share part of a name."},
      {fig:'<svg viewBox="0 0 340 458"><text class="s" x="10" y="18">1. HTML only</text><rect class="d-panel" x="10" y="26" width="320" height="104" rx="6" stroke-width="1.5"/><text x="22" y="56" font-weight="700">Café Luna</text><text x="22" y="82">Fresh bread every morning.</text><rect class="d-soft" x="22" y="96" width="172" height="24" rx="3" stroke-width="1.5"/><text x="108" y="113" text-anchor="middle">Say good morning</text><text class="s" x="10" y="158">2. HTML + CSS</text><rect class="d-panel" x="10" y="166" width="320" height="112" rx="6" stroke-width="1.5"/><rect class="d-rose" x="10" y="166" width="320" height="36" rx="6" stroke-width="1.5"/><text x="26" y="190" font-weight="700">Café Luna</text><text x="26" y="226">Fresh bread every morning.</text><rect class="d-lup" x="26" y="238" width="180" height="30" rx="12" stroke-width="2"/><text x="116" y="258" text-anchor="middle">Say good morning</text><text class="s" x="10" y="306">3. HTML + CSS + JavaScript, after a tap</text><rect class="d-panel" x="10" y="314" width="320" height="136" rx="6" stroke-width="1.5"/><rect class="d-rose" x="10" y="314" width="320" height="36" rx="6" stroke-width="1.5"/><text x="26" y="338" font-weight="700">Café Luna</text><text x="26" y="374">Fresh bread every morning.</text><rect class="d-lup" x="26" y="386" width="180" height="30" rx="12" stroke-width="2"/><text x="116" y="406" text-anchor="middle">Say good morning</text><rect class="d-gold" x="20" y="422" width="140" height="20" rx="4" stroke-width="1"/><text x="26" y="437">Good morning!</text></svg>', alt:"The same café page three times. 1, HTML only: a bold heading Café Luna, the line Fresh bread every morning, and a plain gray button saying Say good morning. 2, HTML plus CSS: the heading is in a colored band. The button is rounded and colored. 3, HTML plus CSS plus JavaScript after a tap: the same styled page. A new line under the button reads Good morning!, highlighted.", cap:"Each language adds something; none of them replaces the others."}
    ]},
    {h:"HTML: say what each part is", body:[
      "Imagine a tiny café. Here is the content of its page. You already know `<h1>` and `<p>` from Lesson 1.",
      {code:'<h1>Café Luna</h1>\n<p>Fresh bread every morning.</p>\n<p id="msg">Hello!</p>\n<button id="btn">Say good morning</button>', lang:"html", label:"The café page (HTML)", weblab:"wl-scratch"},
      {list:[
        "`<button>…</button>` makes a button. The words between the tags are its label.",
        "`id=\"msg\"` is extra information written **inside** an opening tag. Extra information like this is called an [[attribute]]. The `id` attribute gives an element a name, so that CSS and JavaScript can find it later. Here the second paragraph is called `msg` and the button is called `btn`."
      ]},
      {h:"Your turn 1"},
      {ol:[
        "Open the Web Lab **Blank page** (the **Try in Web Lab** link above the code).",
        "In the **HTML** tab, delete everything that is there.",
        "Type the four lines above, or tap **Copy** on the code box and paste them.",
        "The Preview should show the heading, two short paragraphs and a gray button. Tap the button. **Nothing happens**: so far there is no JavaScript to make it work."
      ]}
    ]},
    {h:"CSS: decide how it looks", body:[
      "CSS is a list of **[[rule|rules]]**. Here is one rule, with its parts named underneath:",
      {code:'h1 { color: teal; }', lang:"css", label:"One CSS rule"},
      {list:[
        "`h1` is the **[[selector]]**. It says which elements the rule applies to: here, every `h1` heading.",
        "The curly braces `{ }` hold what to do to them.",
        "`color: teal;` is a **[[declaration]]**. It has a **[[property]]** (`color`, what to change), a colon, a **[[css-value|value]]** (`teal`, what to change it to) and a semicolon at the end.",
        "In CSS, `color` means the text color. CSS uses the US spelling."
      ]},
      "One rule can hold several declarations, each ending with a semicolon: `button { background: gold; color: black; }`. Here, `background` is the color behind the button’s label.",
      {h:"Your turn 2"},
      "In a page made of one HTML file, CSS goes inside a `<style>` element. It holds CSS rules instead of text to show. Add it at the very top of the **HTML** tab on your Blank page, above the `<h1>` line. (The Blank page also has a CSS tab of its own; Unit 3 uses it. Here, practice the `<style>` way.)",
      {code:'<style>\n  h1 { color: teal; }\n</style>', lang:"html", label:"Add at the top of the HTML tab", weblab:"wl-scratch"},
      {ol:[
        "The heading **Café Luna** in the Preview should turn teal (a blue-green).",
        "Change `teal` to `purple`. The heading should turn purple.",
        "Add a second rule on a new line inside the style element: `button { background: gold; }`. The button should turn gold.",
        "If nothing changes, check each `{`, `}`, colon and semicolon. Use the Lab’s symbol keys to type them."
      ]},
      {h:"Your turn 3"},
      "Now a real challenge. The Web Lab challenge **Color a heading** gives you a café page called **Café Lumen** (a different café from ours), and a CSS box of its own, so you don’t need a `<style>` element there.",
      {ol:[
        "Open **Color a heading** (the Practice link below). Tap the **HTML (given)** tab to read the page, then go back to the **CSS** tab.",
        "Write one rule that makes the `h1` text the color `#8b3a3a`. This is a color written as a code: a `#` and six characters, here a warm brick red. Unit 3 explains color codes.",
        "Press **Check**. You should see “✓” and two green check marks."
      ]},
      {lab:"wl-color", t:"Challenge: Color a heading"}
    ]},
    {h:"JavaScript: make it respond", body:[
      "Finally, the behavior. Here is a short script for the café page. You don’t need to remember how to write it yet. Read what each line does:",
      {code:'const btn = document.querySelector("#btn");\nconst msg = document.querySelector("#msg");\n\nbtn.addEventListener("click", () => {\n  msg.textContent = "Good morning!";\n});', lang:"js", label:"The café script", weblab:"wl-js-hello"},
      {ol:[
        "Line 1 finds the element whose id is `btn` on the page. The `#` means “id”. `const btn =` keeps what it found under the name `btn`, so the next lines can use it.",
        "Line 2 finds the paragraph whose id is `msg`, and keeps it under the name `msg`.",
        "Line 3 is empty, to make the code easier to read.",
        "Line 4 says: listen to the button, and whenever it is clicked (or tapped), do the code between `{` and `}`. The `() =>` part is just how JavaScript writes “do this”.",
        "Line 5 replaces the text inside `msg` with **Good morning!**",
        "Line 6 closes what line 4 opened: first the `}`, then the `)` and a semicolon."
      ]},
      "That’s the basic pattern of most JavaScript on web pages: **find** something on the page, **wait** for something to happen, then **change** something. Unit 4 teaches the language step by step.",
      {h:"Your turn 4"},
      "The Web Lab challenge **Change text on click** has the same paragraph and button as our café page, with the same ids. You write the JavaScript.",
      {ol:[
        "Open **Change text on click** (the **Try in Web Lab** link above the script, or the Practice link below). Tap **HTML (given)** to see the paragraph `msg` and the button `btn`, then go back to the **JavaScript** tab.",
        "The first line, which starts with `//`, is a note for you; you can delete it. Type the six lines of the script, or tap **Copy** above the script and paste it.",
        "Tap the button in the Preview. The text **Hello!** should change to **Good morning!**",
        "Press **Check**. You should see “✓” and two green check marks.",
        "Now change `Good morning!` to `Good evening!` in line 5. Tap the Preview’s button again: it should now say **Good evening!** (Don’t press Check this time: the challenge expects “Good morning!”, and your ✓ stays.)"
      ]},
      {lab:"wl-js-hello", t:"Challenge: Change text on click"}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“HTML is a programming language.”** It labels content. It can’t calculate or decide; JavaScript does that.",
        "**“To make text bigger or colored, change the HTML.”** How things look belongs in CSS. Choose `<h1>` because it’s the main heading, not because it’s big.",
        "**“JavaScript and Java are the same.”** They are different languages with different uses.",
        "**“Every page needs JavaScript.”** Many good pages have none. Add it when you need behavior, and keep the content in the HTML.",
        "**“A rule without a semicolon at the end is broken.”** The last semicolon in a rule can be left out. But writing it every time means you never forget it when you add a line. Lesson 4 shows what a missing one in the middle does."
      ]}
    ]}
   ],
   try:[
    {id:"t2u1-l2-x1", type:"sort", q:"Ana is building a page for her community choir. Which language does each job?", buckets:["HTML","CSS","JavaScript"], after:0, items:[
      {t:"Mark “Spring concert” as the main heading", b:0, why:"HTML says what a piece of content **is**. Here it’s the main heading, so Ana marks it with `<h1>`."},
      {t:"Make every heading dark green", b:1, why:"Color is about how things look, so it belongs in a CSS rule."},
      {t:"Show the list of rehearsal dates as a list", b:0, why:"HTML gives the page its structure. It tells the browser that this is a list and that these are its items."},
      {t:"Use a larger font on wide screens", b:1, why:"CSS controls how a page looks, and it can also adapt the look to the size of the screen."},
      {t:"Show “Thanks!” when someone taps the Join button", b:2, why:"The page has to change when someone taps the button. That’s behavior, so it needs JavaScript."},
      {t:"Count how many tickets are in the cart and show the total", b:2, why:"Counting tickets and updating the total takes programming, and JavaScript is the only one of the three that can do it."}
    ]},
    {id:"t2u1-l2-x8", type:"spot", q:"Tap every **property** in these two CSS rules: the name of the thing a declaration changes.", ask:"a property", mono:true, after:2, parts:[
      {t:"h1", flag:false, why:"`h1` is the selector. It chooses which elements the rule styles."},
      " { ",
      {t:"color", flag:true, why:"`color` is a property. This declaration changes the text color."},
      ": ",
      {t:"teal", flag:false, why:"`teal` is a value. It says what the color changes to."},
      "; }\n",
      {t:"button", flag:false, why:"`button` is the selector of the second rule. It chooses the elements to style."},
      " { ",
      {t:"background", flag:true, why:"`background` is a property. It’s the color behind the button’s label."},
      ": ",
      {t:"gold", flag:false, why:"`gold` is a value. It says what the background changes to."},
      "; }"
    ]},
    {id:"t2u1-l2-x9", type:"match", q:"Match each part of the rule `p { color: navy; }` to its job.", after:2, pairs:[
      ["`p`","Chooses which elements to style","`p` is the selector. In this rule it chooses every paragraph."],
      ["`color`","Names what to change","`color` is the property. It comes before the colon and names what you want to change."],
      ["`navy`","Says what to change it to","`navy` is the value. It comes after the colon and says what the new color is."],
      ["`;`","Ends the declaration","The semicolon separates this declaration from the next one."]
    ]},
    {id:"t2u1-l2-x11", type:"mcq", q:"In `document.querySelector(\"#msg\")`, what does the `#` mean?", after:3, options:[
      {t:"Find the element whose id is msg", ok:true, why:"In `querySelector`, `#` means id, so this line finds the element with `id=\"msg\"`."},
      {t:"Turn msg into a number", why:"`#` can stand for a number in everyday writing, but here it means id."},
      {t:"Ignore the rest of the line", why:"`#` doesn’t switch anything off in JavaScript. Inside these quotes it means id."},
      {t:"Find every paragraph on the page", why:"To look for a paragraph you’d write `querySelector(\"p\")`, and even that finds only the first one. `#msg` finds the element with the id msg."}
    ]},
    {id:"t2u1-l2-x10", type:"mcq", q:"Hana’s page has `<p id=\"out\">…</p>` and `<button id=\"go\">Join</button>`, plus this script. What happens when a visitor taps **Join**?\n\n`const go = document.querySelector(\"#go\");`\n`const out = document.querySelector(\"#out\");`\n`go.addEventListener(\"click\", () => { out.textContent = \"Thanks!\"; });`", after:3, options:[
      {t:"The paragraph’s text changes to Thanks!", ok:true, why:"The script finds the button and the paragraph, then waits for a click. When the click comes, it replaces the paragraph’s text."},
      {t:"The button’s label changes to Thanks!", why:"The code changes `out`, which is the paragraph. The button only starts the change."},
      {t:"A new page called Thanks opens", why:"`textContent` changes text on the page that’s already open. It doesn’t open a new one."},
      {t:"Nothing, because the script runs only once when the page opens", why:"The script does run once when the page opens, but `addEventListener` makes the code between the braces run on every click."}
    ]},
    {id:"t2u1-l2-x12", type:"order", q:"Put the jobs of the café script in the order the script does them.", after:3, items:[
      {t:"Find the button with id btn", why:"The script has to find the button first, so that it can listen to it."},
      {t:"Find the paragraph with id msg", why:"The script also needs to find the paragraph that it’s going to change."},
      {t:"Wait for a click on the button", why:"`addEventListener` tells the script to wait for a click."},
      {t:"Change the paragraph’s text to Good morning!", why:"The text changes only after a click, so this step comes last."}
    ]}
   ],
   apply:{intro:"Build a tiny page of your own in all three languages. You can do all of it in the Web Lab.", tasks:[
     {t:"Your own three-language page", how:[
       "Open the Web Lab **Blank page**. In the **HTML** tab, delete everything that is there. Write all of this page in the HTML tab.",
       "Write a heading, one paragraph, an empty paragraph `<p id=\"out\"></p>` and a button `<button id=\"go\">…</button>` with a label of your choice.",
       "At the top, add a `<style>` element with two rules: one for `h1` and one for `button`. Choose your own colors (names such as `navy`, `tomato` or `seagreen` work).",
       "At the very bottom, add `<script>` and `<\/script>`. Between them, write the café script again, with three changes: `#btn` becomes `#go`, `#msg` becomes `#out`, and **Good morning!** becomes your own message.",
       "Tap your button in the Preview. Your message should appear in the empty paragraph. If it doesn’t, compare each line with the café script, symbol by symbol."
     ], write:"Paste your page, and say which language did which job."}
   ], proof:"A page of your own with a styled heading and button, and a button that shows a message when tapped."},
   read:[
     {book:"mdn", where:"Getting started modules → Your first website: “Creating the content”, “Styling the content” and “Adding interactivity”", note:"MDN builds a small site with the same three languages."},
     {book:"mdn", where:"Getting started modules → Web standards → “The web standards model”, section “Overview of modern web technologies”", note:"HTML, CSS and JavaScript, and why they’re kept separate."}
   ]
  },
  /* ===================== LESSON 4 · One page from three files ===================== */
  {id:"t2u1-l7", title:"One page from three files, and when one breaks", minutes:70,
   hook:{q:"A page’s style sheet (its CSS file) fails to load. What do visitors see?", options:["A blank white screen","An error message instead of the page","The content, in the browser’s plain default styles","Nothing, until they refresh"], answer:2, reveal:"**The content, in plain default styles:** black text in a basic font, big bold headings, blue underlined links. HTML carries the content and CSS only the look, so losing CSS makes a page plain, not empty. This lesson joins the three languages into one page, then breaks each one on purpose so you know what each kind of failure looks like."},
   goals:[
     "Connect a CSS file and a JavaScript file to an HTML page",
     "Predict what a page looks like and does when one of the three is missing",
     "Explain how each language reacts to a mistake: HTML guesses, CSS skips, JavaScript stops",
     "Find and fix a mistake in CSS and in JavaScript with the Web Lab’s messages"
   ],
   learn:[
    {h:"Three files, one page", body:[
      {lead:"On a real site, the three languages usually go in three separate files. Two lines in the HTML join them."},
      "In Lesson 3 you put CSS inside a `<style>` element and JavaScript inside a `<script>` element, all in one HTML file. That works, and it’s how the Web Lab joins its boxes. On a real site, the CSS and JavaScript usually go in files of their own, next to the HTML. Here is our practice café page again:",
      {code:'<!doctype html>\n<html lang="en">\n<head>\n  <meta charset="utf-8">\n  <title>Café Luna</title>\n  <link rel="stylesheet" href="style.css">\n  <script src="script.js" defer><\/script>\n</head>\n<body>\n  <h1>Café Luna</h1>\n  <p>Fresh bread every morning.</p>\n  <p id="msg">Hello!</p>\n  <button id="btn">Say good morning</button>\n</body>\n</html>', lang:"html", label:"index.html"},
      "The café content from Lesson 3 is now in the `<body>`, the part visitors see. The `<head>` above it holds information **about** the page: the page’s title on the browser tab, the text encoding, and the two lines that join the files. Unit 2 explains every line of the head. For now, look at lines 6 and 7:",
      {list:[
        "`<link rel=\"stylesheet\" href=\"style.css\">` says: “fetch the file style.css and use it to style this page”.",
        "`<script src=\"script.js\" defer><\/script>` says: “fetch the file script.js and run it”. The word **`defer`** means “wait until the whole HTML has been read before running it”."
      ]},
      "Why wait? The script in Lesson 3 looks for the button. Without `defer`, a script in the head runs **before** the browser has read the body, so the button doesn’t exist yet and the script finds nothing.",
      {fig:'<svg viewBox="0 0 340 290"><defs><marker id="t2u1a5" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-lup" x="30" y="8" width="280" height="74" rx="8" stroke-width="2"/><text x="170" y="32" text-anchor="middle">index.html</text><text class="s mono" x="170" y="52" text-anchor="middle">&lt;link … href="style.css"&gt;</text><text class="s mono" x="170" y="70" text-anchor="middle">&lt;script src="script.js" defer&gt;</text><path class="d-ink" d="M110 82 L78 132" stroke-width="2" marker-end="url(#t2u1a5)"/><path class="d-ink" d="M230 82 L262 132" stroke-width="2" marker-end="url(#t2u1a5)"/><rect class="d-sage" x="8" y="136" width="142" height="54" rx="8" stroke-width="2"/><text x="79" y="159" text-anchor="middle">style.css</text><text class="s" x="79" y="178" text-anchor="middle">how it looks</text><rect class="d-gold" x="190" y="136" width="142" height="54" rx="8" stroke-width="2"/><text x="261" y="159" text-anchor="middle">script.js</text><text class="s" x="261" y="178" text-anchor="middle">what it does</text><path class="d-ink" d="M170 82 L170 226" stroke-width="2" marker-end="url(#t2u1a5)"/><path class="d-ink" d="M79 190 L140 226" stroke-width="2" marker-end="url(#t2u1a5)"/><path class="d-ink" d="M261 190 L200 226" stroke-width="2" marker-end="url(#t2u1a5)"/><rect class="d-panel" x="8" y="230" width="324" height="50" rx="8" stroke-width="1.5"/><text x="170" y="252" text-anchor="middle">One page in the browser</text><text class="s" x="170" y="270" text-anchor="middle">content + look + behavior</text></svg>', alt:"At the top, index.html with two lines: a link to style.css and a script tag for script.js with defer. Arrows lead from it to two files, style.css (how it looks) and script.js (what it does). Arrows from all three lead down to one page in the browser: content plus look plus behavior.", cap:"Two lines in the HTML ask for the other two files. The browser joins all three into one page."},
      "Separate files are very useful on a real site. One CSS file can style every page, so changing a color means changing one line. The browser can also save the file and reuse it on the next page. Lesson 7 shows how to make these three files on a computer or a phone."
    ]},
    {h:"When a file is missing", body:[
      "Files fail to load more often than you’d think: a wrong file name, a slow connection, a blocked script. Because the three languages are separate, a page usually **degrades**: it gets worse, but it doesn’t disappear.",
      {table:[
        ["If this is missing…","Visitors get…"],
        ["CSS","All the content in the browser’s default styles: a basic font, large bold headings, blue underlined links, everything in one column"],
        ["JavaScript","All the content and the styling, but nothing responds: the button does nothing"],
        ["HTML","Nothing at all. The HTML **is** the page; CSS and JavaScript are attached to it"]
      ]},
      "This is why makers put **essential content in the HTML**, not only in JavaScript. MDN calls the idea [[progressive-enhancement|progressive enhancement]]: give everyone a working basic page, then add improvements on top for browsers that can use them. A café’s opening hours written in HTML reach every visitor. Hours that appear only after a script runs are lost for anyone whose script failed.",
      {key:"HTML is the page. CSS and JavaScript improve it. Make sure the page still makes sense without them."},
      {h:"Your turn 1"},
      {ol:[
        "Open the Web Lab challenge **Color a heading**, which you solved in Lesson 3. Its CSS box holds your rule.",
        "Tap in the CSS box, then select all of it (on a phone: touch and hold, then **Select all**) and **Cut**.",
        "Look at the Preview: the heading is back to the default color. The content is all still there.",
        "Tap in the empty CSS box, touch and hold, and **Paste**. The heading turns brick red again."
      ]},
      {lab:"wl-color", t:"Open: Color a heading"}
    ]},
    {h:"HTML guesses", body:[
      "The three languages react to mistakes in completely different ways. Knowing this saves hours of confusion.",
      "**HTML guesses.** Browsers never refuse to show a page because of an HTML mistake. They follow repair rules written in the HTML standard and carry on, but their guess may not be what you meant. Here the closing `</h1>` is missing:",
      {code:'<h1>Café Luna\n<p>Fresh bread every morning.</p>\n<p>Open 7 to 3.</p>', lang:"html", label:"Broken on purpose", weblab:"wl-scratch", cap:"The browser keeps the heading open until the end, so it puts both paragraphs **inside** the heading. Everything turns large and bold."},
      {h:"Your turn 2"},
      {ol:[
        "Open the Web Lab **Blank page** (the **Try in Web Lab** link above the code). In the **HTML** tab, delete everything that is there.",
        "Type the three lines above, or tap **Copy** on the code box and paste them.",
        "In the Preview, the two paragraphs should be large and bold, like the heading. The page shows no error message.",
        "Type `</h1>` at the end of line 1. The paragraphs return to normal text.",
        "Delete that `</h1>` again and press **Check my code**. The Web Lab points to line 1 and names the missing tag. A real browser never tells visitors this, so a checker like this one is useful."
      ]},
      {lab:"wl-scratch", t:"Web Lab: Blank page"}
    ]},
    {h:"CSS skips", body:[
      "**CSS skips.** When the browser meets a declaration it can’t understand, it ignores that declaration and carries on with the next one. A single missing semicolon can make it skip two:",
      {code:'h1 {\n  color: #8a3b12\n  font-size: 40px;\n}\np {\n  line-height: 1.5;\n}', lang:"css", label:"Broken on purpose", cap:"Without the semicolon after `#8a3b12`, the browser reads `color: #8a3b12 font-size: 40px` as one value. That value makes no sense, so it drops the whole thing: neither the color nor the size applies. The `p` rule still works."},
      "`font-size` sets the size of the text, and `40px` means 40 pixels. `line-height` sets the space between lines. You’ll meet both again in Unit 3.",
      {h:"Your turn 3"},
      "The Web Lab challenge **Fix it: three CSS typos** has a style sheet with three mistakes. It should make the heading dark green, give the note a thin gray border and some space inside it (`padding`), and make the menu items bold.",
      {ol:[
        "Open **Fix it: three CSS typos** (the Practice link below) and read the CSS slowly.",
        "Press **Check** first, before you change anything. The Web Lab lists messages with a line number, such as **CSS · line 2**. Tap a message to jump to that line.",
        "Fix the three mistakes: a British spelling of a property, a missing semicolon and a missing closing brace `}`.",
        "Press **Check** again. You should see “✓” and four green check marks."
      ]},
      {lab:"wl-fix-css", t:"Challenge: Fix it: three CSS typos"}
    ]},
    {h:"JavaScript stops", body:[
      "**JavaScript stops.** First, one new line of JavaScript that makers use all the time:",
      {code:'console.log("Done");', lang:"js", label:"A message for the maker"},
      "[[console-log|`console.log(…)`]] writes a message into the browser’s **Console**: a hidden panel for messages and errors, which visitors don’t see. Makers use it to leave notes for themselves, such as “this line ran”. Lesson 9 shows where to find the Console.",
      "Now suppose a script has a **[[syntax-error|syntax error]]**: a mistake in the grammar of the code, such as a missing bracket or quote. The browser can’t understand the file at all. So **none of that script runs**, not even the lines above the mistake:",
      {code:'const msg = document.querySelector("#msg");\nmsg.textContent = "Good morning!";\nconsole.log("Done"', lang:"js", label:"Broken on purpose", cap:"The closing `)` is missing on line 3, so lines 1 and 2 never run either. The Console reports a syntax error and points to the line."},
      "A different kind of JavaScript error happens while the code is running. Suppose the script from Lesson 3 is in the head **without** `defer`. Chrome’s Console then shows `Cannot read properties of null (reading 'addEventListener')`. The script looked for the button before the browser had read that far. `querySelector` found nothing, and JavaScript’s word for “nothing here” is [[null-value|`null`]]. You can’t listen to nothing, so the script stopped there. Other browsers word it differently. Adding `defer` fixes it.",
      {h:"Your turn 4"},
      {ol:[
        "Open **Change text on click**, which you solved in Lesson 3.",
        "In the last line, `});`, delete the `)`. The line is now `};`",
        "Tap the button in the Preview. **Nothing happens**: the whole script stopped, including the lines that were fine.",
        "Press **Check**. Under **JavaScript stopped with an error**, the Web Lab shows the browser’s own message and a line number. In Chrome it says `missing ) after argument list`; other browsers use other words.",
        "Put the `)` back and press **Check**: “✓” again."
      ]},
      {lab:"wl-js-hello", t:"Open: Change text on click"}
    ]},
    {h:"Guesses, skips, stops", body:[
      {table:[
        ["Language","On a mistake it…","So you notice…"],
        ["HTML","Guesses and carries on","Odd layout or nesting, never an error message"],
        ["CSS","Skips what it can’t read","A style that silently doesn’t apply"],
        ["JavaScript","Stops that script","Nothing happens, and an error appears in the Console"]
      ]},
      {h:"Common misconceptions"},
      {list:[
        "**“A page without CSS is broken.”** It’s plain, but if the HTML is well structured it still works, and it’s still readable with a screen reader.",
        "**“If there’s no error message, the code is right.”** HTML and CSS almost never show errors; they guess or skip. Look at the result, and use the tools in Lessons 8 and 9.",
        "**“A JavaScript mistake only breaks its own line.”** A syntax error stops the whole script, even the lines above it.",
        "**“`defer` makes a script slower.”** The script still downloads right away. It only waits to **run** until the HTML has been read."
      ]}
    ]}
   ],
   try:[
    {id:"t2u1-l2-x2", type:"match", q:"Match each line of code to what it does.", after:0, pairs:[
      ["`<h1>Café Luna</h1>`","Marks the page’s main heading","HTML tags say what each piece of content is, and `h1` is the top-level heading."],
      ["`h1 { color: teal; }`","Colors main headings teal","In this CSS rule, the selector `h1` comes first, and then a declaration sets the `color`."],
      ["`<link rel=\"stylesheet\" href=\"style.css\">`","Connects a CSS file to the page","The `link` element in the head of the page loads a style sheet."],
      ["`<script src=\"script.js\" defer><\/script>`","Loads JavaScript and runs it after the HTML is read","`src` names the file to load, and `defer` makes the script wait until the HTML has been read."],
      ["`button.addEventListener(\"click\", …)`","Runs code whenever the button is clicked","This line of JavaScript waits for an event, here a click, and then reacts to it."]
    ]},
    {id:"t2u1-l2-x3", type:"mcq", q:"Tomás opens his page and sees a plain serif font, blue underlined links and none of his colors, though the text is all there. What’s the most likely cause?", after:1, options:[
      {t:"The browser didn’t load his CSS file", ok:true, why:"If all the content is there but the styles are the browser’s default ones, the CSS is missing. The cause is often a wrong path or file name. Tomás should check the `href` in the `<link>` against the real file name and folder."},
      {t:"His JavaScript has a syntax error", why:"A broken script stops the page’s behavior, but it doesn’t remove the CSS. His colors would still show."},
      {t:"His HTML file is missing", why:"Without the HTML, Tomás wouldn’t see any text at all. The content is there, so the HTML loaded."},
      {t:"His internet connection is too slow for colors", why:"Colors aren’t downloaded separately, because they’re written in the CSS. If the CSS had arrived, his colors would appear."}
    ]},
    {id:"t2u1-l2-x4", type:"spot", q:"Mei’s heading is neither brown nor the size she set, but her paragraphs do have the right line spacing. Tap every declaration that the browser ignores.", ask:"ignored by the browser", mono:true, after:3, parts:[
      {t:"h1 {", flag:false, why:"This selector is fine. It chooses the main heading."}, "\n  ",
      {t:"color: #8a3b12", flag:true, why:"There’s no semicolon after the color, so the browser reads it together with the next line as one invalid value and ignores both."}, "\n  ",
      {t:"font-size: 40px;", flag:true, why:"This line is correct on its own. But the semicolon above it is missing, so the browser reads it as part of the broken `color` value and ignores it too."}, "\n}\n",
      {t:"p {", flag:false, why:"`p` is a valid selector for paragraphs."}, "\n  ",
      {t:"line-height: 1.5;", flag:false, why:"This declaration is valid and sits in its own rule, so the browser applies it. You can see that in Mei’s paragraphs, which look right."}, "\n}"
    ]},
    {id:"t2u1-l7-x1", type:"mcq", q:"What does `console.log(\"Saved\");` do?", after:4, options:[
      {t:"Writes the word Saved into the browser’s Console, for the maker to read", ok:true, why:"Visitors don’t normally see the Console. The people who make a page use `console.log` to check what their code is doing."},
      {t:"Shows Saved on the page for visitors", why:"To change the page, a script has to set something like `textContent`. `console.log` writes only to the Console."},
      {t:"Saves the page to the server", why:"`console.log` only writes a message. It doesn’t save anything anywhere, even though the message says “Saved”."},
      {t:"Stops the script", why:"`console.log` writes its message, and then the script carries on with the next line."}
    ]},
    {id:"t2u1-l2-x5", type:"mcq", q:"Kenji puts `<script src=\"script.js\"><\/script>` in his page’s `<head>`. The script should make a button react to clicks, but Chrome’s Console says: `Cannot read properties of null (reading 'addEventListener')`. What happened?", after:4, options:[
      {t:"The script ran before the browser had read the button", ok:true, why:"Without `defer`, a script in the head runs as soon as it arrives, before the browser reads the body. So `querySelector` found no button and returned `null`. Kenji can add `defer` or move the script to the end of the body."},
      {t:"The file script.js doesn’t exist, so the browser can’t find it", why:"If the file were missing, none of its code would run, and the Console would say that the file failed to load. This error came from code that did run."},
      {t:"Buttons can’t be used with JavaScript", why:"JavaScript works with buttons all the time. Kenji’s error has to do with timing."},
      {t:"There’s a missing semicolon in the CSS", why:"A CSS mistake never causes a JavaScript error. The browser skips the bad CSS without telling you."}
    ]},
    {id:"t2u1-l2-x6", type:"mcq", q:"Line 5 of a 20-line script is missing a closing bracket. Which lines run?", after:4, options:[
      {t:"None of them: a syntax error stops the whole script from running", ok:true, why:"The browser has to understand the whole file before it runs any of it. With a syntax error it can’t, so nothing in that script runs. Other, separate scripts on the page still run."},
      {t:"Lines 1 to 4, then it stops", why:"You’re thinking of an error that happens **while running**. The browser finds a syntax error before it starts, so even lines 1 to 4 don’t run."},
      {t:"All except line 5", why:"CSS skips a bad declaration and carries on, but JavaScript doesn’t skip a bad line like that."},
      {t:"All of them; the browser repairs the bracket", why:"Browsers repair broken HTML, but they don’t repair broken JavaScript."}
    ]},
    {id:"t2u1-l2-x7", type:"explain", q:"On a slow connection, a café’s CSS and JavaScript files fail to load, but the HTML arrives. Explain what visitors see, and why makers put essential content such as opening hours in the HTML.", hint:"What is each language’s job? Which one is the page itself?", model:"Each language has its own job. HTML says what the content is. CSS decides how it looks. JavaScript makes it respond. Because they are separate, the page degrades instead of disappearing. Without CSS, visitors still get all the content in the browser’s default styles: a basic font, big headings, blue underlined links, one long column. Without JavaScript, buttons don’t respond. That is why essential content goes in the HTML. Opening hours written there reach every visitor. Hours added only by a script are lost if the script fails. This is progressive enhancement.", points:["Names the three jobs: content (HTML), look (CSS), behavior (JavaScript)","Says the content still shows, plainly styled, without CSS","Says interactive parts stop working without JavaScript","Says essential content belongs in the HTML (progressive enhancement)"]}
   ],
   apply:{intro:"Break a page on purpose, three ways, so you’ll recognize each kind of failure later. You can do all of it in the Web Lab.", tasks:[
     {t:"Break it, three ways", how:[
       "In **Color a heading**, add a second declaration under the color, such as `font-size: 48px;`. Then delete the semicolon after the color. Which styles stop working? Put it back.",
       "On the Web Lab **Blank page**, in the **HTML** tab, write a paragraph with a word in **bold**: `<p>Open <b>every</b> day</p>`. `<b>` makes text bold. Now delete `</b>` and add a second paragraph under it. What happens to the second paragraph? Put `</b>` back.",
       "In **Change text on click**, delete the closing quote after `Good morning!`. Does anything still happen when you tap the button? Press **Check** and read the Web Lab’s message, then fix it."
     ], write:"For each break: what you changed, what you saw, and which rule it shows (guesses, skips or stops)."},
     {t:"Optional, needs a computer: switch off a real page’s CSS", how:{
       win:["In Firefox, open any article page. Press [[kbd:Alt]] to show the menu bar, then choose **View → Page Style → No Style**.","Scroll through. Is the content in a sensible order? Are the headings still headings?","Choose **View → Page Style → Basic Page Style** to switch styles back on (or reload)."],
       mac:["In Firefox, open any article page and choose **View → Page Style → No Style** from the menu bar.","Scroll through: is the content still in a sensible order?","Choose **View → Page Style → Basic Page Style**, or reload, to switch styles back on."],
       chromeos:["Chrome has no simple switch for this. Lesson 8 shows how the Inspector lets you switch off CSS declarations one by one, or try this on another computer with Firefox."],
       phone:["Phone browsers don’t offer this. You already did the phone version in Your turn 1: cutting all the CSS out of **Color a heading**."]
     }}
   ], proof:"Notes on three deliberate mistakes and how HTML, CSS and JavaScript each reacted. All three Web Lab challenges solved again after the breaks."},
   read:[
     {book:"mdn", where:"Getting started modules → Your first website: “Styling the content” and “Adding interactivity”", note:"How MDN links its CSS and JavaScript files to the page."},
     {book:"mdn", where:"Getting started modules → Web standards → “How browsers load websites”", note:"What happens to the page while scripts and style sheets load."}
   ]
  },
  /* ===================== LESSON 5 · Project folders and file names ===================== */
  {id:"t2u1-l3", title:"Project folders and file names", minutes:55,
   hook:{q:"On Sione’s laptop, his page shows the club logo. After he uploads the site, the logo is a broken image. The file is called `logo.png`; his HTML says `images/Logo.png`. Why does it work on one and not the other?", options:["The host doesn’t support PNG images","His laptop ignores capital letters in file names, but most web servers don’t","The image is too large to upload","Uploading renamed the file"], answer:1, reveal:"**Capital letters.** Windows and macOS normally treat `Logo.png` and `logo.png` as the same name, so the page works at home. Most web servers treat them as two different names, so online the browser asks for a file that doesn’t exist and gets a 404. This lesson gives you folder and naming habits that make that kind of bug impossible."},
   goals:[
     "Set up a project folder with index.html and sensible sub-folders",
     "Open a page from your own computer, and say who else can see it",
     "Name files and folders so they work everywhere: lowercase, hyphens, no spaces, the right extension",
     "Find and fix a hidden double extension such as index.html.txt"
   ],
   learn:[
    {h:"A website is a folder", body:[
      {lead:"Before it’s published, a website is nothing more mysterious than a folder of files on your computer."},
      "MDN’s advice is to keep **all the files for one site in one folder**, called the **project folder**. Keep all your project folders inside one main folder, such as `web-projects` in your Documents. Inside each project folder, most sites have the same few things:",
      {code:'garden-club/\n├── index.html\n├── about.html\n├── images/\n│   ├── logo.png\n│   └── tomatoes.jpg\n├── styles/\n│   └── style.css\n├── scripts/\n│   └── main.js\n└── events/\n    ├── index.html\n    └── spring.html', lang:"txt", label:"A project folder", cap:"Folders end in `/`. The lines show what’s inside what."},
      {list:[
        "`index.html` is the home page. You met this name in Lesson 2.",
        "`images/` holds pictures, `styles/` the CSS and `scripts/` the JavaScript.",
        "Other pages go next to `index.html`, or in their own folders once there are many (here, `events/`)."
      ]},
      "When the site is published, this folder becomes the top of the website. So `about.html` becomes `https://garden-club.example/about.html`. Every folder and file name ends up in a web address. That’s why naming matters much more here than for your everyday documents (see also {{folders-paths}} and {{file-naming}}).",
      {fig:'<svg viewBox="0 0 340 366"><defs><marker id="t2u1a6" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><text x="10" y="18">On your computer</text><rect class="d-panel" x="10" y="28" width="320" height="132" rx="8" stroke-width="1.5"/><text class="mono" x="24" y="52">garden-club/</text><text class="mono" x="40" y="74">index.html</text><text class="mono" x="40" y="96">about.html</text><text class="mono" x="40" y="118">images/logo.png</text><text class="mono" x="40" y="140">events/index.html</text><path class="d-ink" d="M170 164 L170 196" stroke-width="2" marker-end="url(#t2u1a6)"/><text class="s" x="182" y="185">publish</text><text x="10" y="218">On the web</text><rect class="d-sage" x="10" y="228" width="320" height="130" rx="8" stroke-width="1.5"/><text class="s mono" x="22" y="254">garden-club.example/</text><text class="s mono" x="22" y="280">garden-club.example/about.html</text><text class="s mono" x="22" y="306">garden-club.example/images/logo.png</text><text class="s mono" x="22" y="332">garden-club.example/events/</text></svg>', alt:"Top: on your computer, the folder garden-club holds index.html, about.html, images/logo.png and events/index.html. An arrow labeled publish leads down. Bottom: on the web, the same files have the addresses garden-club.example/, garden-club.example/about.html, garden-club.example/images/logo.png and garden-club.example/events/.", cap:"Each file in the project folder gets a web address that copies its folder and name."},
      {tip:"Keep project folders somewhere ordinary, such as Documents, not loose on the desktop or inside system folders. If your Documents folder syncs to a cloud service, that also keeps a copy off your computer."}
    ]},
    {h:"Your turn: make the project folder", body:[
      {h:"Your turn 1"},
      "Make the folder you’ll use for the rest of this track: a folder `web-projects`, with `my-first-site` inside it, and three empty folders `images`, `styles` and `scripts` inside that. Follow the steps for your device:",
      {table:[
        ["Device","Steps"],
        ["Windows 11","Open **File Explorer** → **Documents**. Choose **New → Folder** and name it `web-projects`. Open it and make the others the same way"],
        ["Windows 10","Open **File Explorer** → **Documents**. On the **Home** tab choose **New folder**, and name it `web-projects`. Open it and make the others the same way"],
        ["Mac","Open **Finder** → **Documents**. Choose **File → New Folder** ([[kbd:Shift]] + [[kbd:Cmd]] + [[kbd:N]]) and name it `web-projects`. Open it and make the others"],
        ["Chromebook","Open the **Files** app → **My files**. Press [[kbd:Ctrl]] + [[kbd:E]] for a new folder, name it `web-projects`, and so on"],
        ["iPhone","Open **Files** → **Browse** → **On My iPhone**. Tap the **More** button (three dots) → **New Folder**"],
        ["Android","Open your files app (Files by Google, My Files on Samsung, or another). Find a **+** or the menu **⋮** with **New folder**, **Add new folder** or **Create folder**"]
      ]},
      "When you finish, open `my-first-site`. You should see exactly three folders: `images`, `scripts` and `styles`. On a phone, this folder is practice in organizing for now: many phone browsers can’t open HTML files from storage, so you’ll write pages in the Web Lab or an online editor (Lesson 7)."
    ]},
    {h:"Opening a page from your own computer", body:[
      "On a computer, you’ll often open your page straight from your own drive by double-clicking `index.html`. The address bar then shows something like `file:///C:/Users/hana/garden/index.html` (Windows) or `file:///Users/hana/garden/index.html` (Mac). That’s a [[file-url|file URL]]: no web server is involved, and the browser reads the files directly from your drive.",
      "For the simple pages in this unit, that works almost exactly like a real site. A few things behave differently, and it helps to know them early:",
      {list:[
        "**Nobody else can see it.** A `file:///` address points into your own computer. Send it to a friend and it leads nowhere on their device. Publishing (Unit 5) puts the files on a server with a real address.",
        "**Double-clicking a folder** opens the folder, not its index.html. There’s no server to choose index.html for you, so open the file itself.",
        "**A path that starts with `/`** means “the top of the drive” here, not “the top of my site”, so it breaks (Lesson 6).",
        "**Some JavaScript features** are blocked on file URLs for security reasons. Later units show how to run a small test server when you need one."
      ]},
      {tip:"On a phone, opening an HTML file from storage is awkward or impossible in many browsers. That’s fine: the Web Lab runs your code directly, and Lesson 7 shows an online editor with separate boxes for the three files."}
    ]},
    {h:"Naming files so they never break", body:[
      "MDN’s rule of thumb: write folder and file names **in lowercase, with no spaces, and with words separated by hyphens**. Each part matters:",
      {table:[
        ["Instead of","Use","Why"],
        ["`Logo.PNG`","`logo.png`","Most web servers are **case-sensitive**: they treat capital and small letters as different. All lowercase means there’s nothing to match"],
        ["`spring fair.html`","`spring-fair.html`","A space becomes `%20` in an address, which is easy to get wrong and ugly to share"],
        ["`menu final (2).html`","`menu.html`","Spaces and parentheses again. Keep old versions somewhere else, not in the name"],
        ["`café.html`","`cafe.html`","Letters with accents are changed into codes in addresses (`caf%C3%A9.html`). Systems may also store them differently"],
        ["`q&a.html`, `notes#2.html`","`faq.html`, `notes-2.html`","`&`, `?`, `#` and `%` have special meanings in addresses"],
        ["`about`","`about.html`","Hosts use the extension to choose the content type (Lesson 2)"]
      ]},
      "That `#` row is a real trap. In an address, `#` starts a **[[url-fragment|fragment]]**: a jump to a place inside a page. A link to `notes#2.html` asks the server for `notes`, then looks for a place called `2.html` inside it. The file `notes#2.html` is never requested.",
      {key:"lowercase-words-with-hyphens.html: boring names never break."},
      {h:"Your turn 2"},
      "On paper or in your notes, write a safe name for each of these files. Then compare with the answers on the next card.",
      {ex:"1) Spring Fair Photos.JPG\n2) Contact Us.html\n3) résumé.html\n4) prices&hours.html\n5) news#1.html\n6) gallery", label:"Rename these", mono:true},
      {h:"Answers to Your turn 2"},
      {table:[
        ["Name","A safe name"],
        ["1) Spring Fair Photos.JPG","`spring-fair-photos.jpg`"],
        ["2) Contact Us.html","`contact-us.html` (or `contact.html`)"],
        ["3) résumé.html","`resume.html`"],
        ["4) prices&hours.html","`prices-and-hours.html`"],
        ["5) news#1.html","`news-1.html`"],
        ["6) gallery","`gallery.html`"]
      ]},
      "Other names are fine too, if they use only lowercase letters, digits and hyphens, plus the right extension."
    ]},
    {h:"Two traps: capital letters and hidden extensions", body:[
      "**Capital letters.** Windows and macOS normally treat `Logo.png` and `logo.png` as the same name. Most web servers don’t. So a page can work perfectly on your laptop and lose its logo online, as in the hook of this lesson. Lowercase everywhere avoids it.",
      {warn:"Watch for **hidden double extensions**. Windows hides extensions for known file types by default. A text file you renamed to `index.html` may really be `index.html.txt`. It looks right in File Explorer, but the browser shows your code as plain text. Turn extensions on: in Windows 11 File Explorer, **View → Show → File name extensions**; in Windows 10, the **View** tab → check **File name extensions**; on a Mac, **Finder → Settings → Advanced → Show all filename extensions**. See also {{file-extensions}}."},
      {h:"Your turn 3"},
      "See a fragment at work. In your phone’s browser, open this address:",
      {ex:"https://en.wikipedia.org/wiki/Tomato#History", label:"Type or copy this address", mono:true},
      "The article should open at its **History** section, not at the top. The part after `#` told the browser where to jump. The server only received `/wiki/Tomato`. (If the article no longer has a section called History, it simply opens at the top.)"
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“Capital letters don’t matter in file names.”** They don’t on most laptops, and they do on most web servers. Lowercase avoids the question.",
        "**“A space in a file name is harmless.”** It becomes `%20` in the address, and one forgotten `%20` is a broken link.",
        "**“I can send someone my file:/// address.”** It points into your own drive. They need a published address.",
        "**“The file is called index.html because File Explorer says so.”** With extensions hidden, it may be `index.html.txt`. Turn extensions on.",
        "**“The home page can be called Home.html.”** On most hosts, the bare address works only if it is called exactly `index.html`, in lowercase."
      ]}
    ]}
   ],
   try:[
    {id:"t2u1-l3-x1", type:"sort", q:"Rodrigo, who studied art and is putting his drawings online, is tidying his portfolio folder before publishing. Which names are safe as they are, and which should he rename?", buckets:["Safe as it is","Rename it"], after:3, items:[
      {t:"index.html", b:0, why:"`index.html` is the standard name for a home page. It’s in lowercase and has its extension."},
      {t:"Team Photo.JPG", b:1, why:"This name has a space and capital letters. Rodrigo could rename it to something like `team-photo.jpg`."},
      {t:"contact-us.html", b:0, why:"This name is in lowercase, a hyphen joins the words, and the extension is right."},
      {t:"café-menu.html", b:1, why:"In an address, the accented é is changed into a code, and different systems can store it differently. `cafe-menu.html` is safer."},
      {t:"spring-fair-2026.jpg", b:0, why:"Lowercase letters, digits and hyphens are all safe in addresses."},
      {t:"q&a.html", b:1, why:"`&` has a special meaning in URLs, so `faq.html` would be a better name."},
      {t:"about", b:1, why:"This name has no extension, so a host may not know that the file is HTML. Rodrigo should name it `about.html`."}
    ]},
    {id:"t2u1-l3-x9", type:"mcq", q:"Mei double-clicks `index.html` in her project folder. The address bar shows `file:///Users/mei/site/index.html`. She sends this address to her brother. What happens when he opens it?", after:2, options:[
      {t:"It doesn’t work: a file URL points into Mei’s own computer", ok:true, why:"A `file:///` address reads from the drive of the device you open it on. Her brother’s browser looks on his own device and finds nothing. Mei needs to publish the site first."},
      {t:"He sees the page, because it’s a valid address", why:"This address works only on Mei’s own computer, because it doesn’t lead to a server."},
      {t:"He sees it after Mei’s computer uploads it for him automatically", why:"Opening a file URL doesn’t upload anything, and there’s no server involved."},
      {t:"It works if they use the same browser", why:"Using the same browser doesn’t help, because the file isn’t on his device."}
    ]},
    {id:"t2u1-l3-x10", type:"match", q:"Each file name causes a different problem online. Match the name to its problem.", after:3, pairs:[
      ["`Banner.JPG` (HTML says `banner.jpg`)","The capitals don’t match, so most servers answer 404","Most web servers are case-sensitive, so they see `Banner.JPG` and `banner.jpg` as two different names."],
      ["`event photos.html`","The space turns into %20 in the address","Spaces are turned into a code in addresses, and that makes links easy to get wrong."],
      ["`tips#3.html`","Everything from # is treated as a place inside a page","The browser stops at the # and asks the server only for `tips`."],
      ["`contact`","The host can’t tell it’s an HTML page","This name has no extension, so the host doesn’t give it the content type `text/html`."]
    ]},
    {id:"t2u1-l3-x6", type:"mcq", q:"Oluwaseun right-clicked in File Explorer, chose **New → Text Document**, renamed it `index.html` and typed his page into it with Notepad. File Explorer shows `index.html`, but when he opens it, the browser shows his tags as plain text instead of a page. What’s the most likely cause?", after:4, options:[
      {t:"It’s really index.html.txt, with the .txt hidden", ok:true, why:"Windows hides known extensions by default. Oluwaseun renamed “New Text Document.txt”, but he only changed the part before the hidden .txt. The browser sees .txt and shows plain text. He should turn on file name extensions and rename it to index.html (or save from Notepad with Save as type set to All files)."},
      {t:"Notepad can’t write HTML", why:"Notepad saves plain text, and HTML is plain text, so Notepad is fine. The problem is the hidden extension."},
      {t:"He needs to upload it before it works", why:"HTML files open fine from your own computer. Here, the file’s real name is the problem."},
      {t:"The browser doesn’t support HTML files from Windows", why:"Every browser opens HTML files from your own computer. This one is shown as text because of its extension."}
    ]},
    {id:"t2u1-l3-x11", type:"mcq", q:"Kofi’s page works on his Mac. Online, the photo `Beach.jpg` is missing. His HTML says `<img src=\"beach.jpg\" alt=\"The beach at sunset\">`. What is the best fix?", after:4, options:[
      {t:"Rename the file to `beach.jpg`, all lowercase, and upload it again", ok:true, why:"On most servers, `Beach.jpg` and `beach.jpg` are different names. If Kofi always uses lowercase names, this can’t happen again."},
      {t:"Change the alt text to match the file name", why:"The alt text only describes the photo. The browser looks for the file that’s named in `src`."},
      {t:"Use a different browser to test the page", why:"Every visitor’s browser asks the server for `beach.jpg`, and the server doesn’t have a file with that name. A different browser would ask for the same thing."},
      {t:"Nothing: it works on his Mac, so the problem must be on the host’s side", why:"Kofi’s Mac ignores capital letters in file names, but most servers don’t. The two names in his own files don’t match."}
    ]}
   ],
   apply:{intro:"Make the project folder ready for real work, and practice safe names.", tasks:[
     {t:"Show file extensions (needs a computer)", how:{
       win:["**Windows 11:** in File Explorer, choose **View → Show → File name extensions**. Leave this on for good.","**Windows 10:** in File Explorer, open the **View** tab and check **File name extensions**.","Open your `web-projects` folder. Any file in it now shows its full name, such as `notes.txt`."],
       mac:["In Finder, choose **Finder → Settings → Advanced** (on older macOS, **Preferences**) and check **Show all filename extensions**.","Open your `web-projects` folder: file names now end in their extension."],
       chromeos:["The Files app on a Chromebook shows extensions already. Nothing to change."],
       phone:["Phone file apps usually show extensions. If yours doesn’t, nothing needs changing for this unit: you’ll write pages in the Web Lab."]
     }},
     {t:"Plan the names of a small site", how:[
       "Imagine a small site of your own: a home page, an about page, a page for each of two events, and three photos.",
       "Write the folder tree in the style of this lesson’s first code box, starting with your project folder.",
       "Use only lowercase letters, digits and hyphens, plus the right extension. Put the event pages in an `events` folder with its own `index.html`.",
       "Check each name against the table in this lesson."
     ], write:"Your folder tree."}
   ], proof:"A `web-projects/my-first-site` folder with `images`, `styles` and `scripts` inside (on a computer, with file extensions now visible). A folder tree for a small site with safe names."},
   read:[
     {book:"mdn", where:"Getting started modules → Environment setup → “Dealing with files”", note:"Folder structure and file naming, with the reasons."}
   ]
  },
  /* ===================== LESSON 6 · Paths ===================== */
  {id:"t2u1-l8", title:"Paths from one file to another", minutes:65,
   hook:{q:"A page inside a folder called `recipes` shows `<img src=\"images/soup.jpg\">`, but the `images` folder is at the top of the site, next to `recipes`. Where does the browser look for the photo?", options:["In images/ at the top of the site","In recipes/images/","Everywhere on the site until it finds it","On the visitor’s own computer"], answer:1, reveal:"**In recipes/images/.** A path like `images/soup.jpg` starts from the folder of the page it is written in. From `recipes/`, it leads to `recipes/images/soup.jpg`, which doesn’t exist, so the photo breaks. This lesson shows how to write directions that start from the right place."},
   goals:[
     "Write relative paths to files in the same folder, a sub-folder and a parent folder",
     "Tell relative paths, root-relative paths and absolute URLs apart, and choose the right one",
     "Write a working link and image in the Web Lab",
     "Find and fix a broken link or image with a checklist"
   ],
   learn:[
    {h:"Paths: directions from one file to another", body:[
      {lead:"When one file mentions another, it gives directions. Like real directions, they only make sense from a starting point."},
      "You have already seen two elements that name another file: `<img src=\"…\">` for an image, and `<link href=\"…\">` for a style sheet. This lesson adds a third, the link that visitors tap:",
      {code:'<a href="about.html">About us</a>', lang:"html", label:"A link"},
      "`<a>` makes a link. The words between the tags, **About us**, are what visitors see and tap. The `href` attribute says where the link goes. Unit 2 teaches links in full.",
      "The text inside `src=\"…\"` or `href=\"…\"` is a [[file-path|path]]: directions from where the current file is to where the other one is. “Second door on the left” is right from the front door and wrong from the kitchen. Paths work the same way.",
      "MDN’s rules for [[relative-path|relative paths]], which start from the folder of the current file:",
      {list:[
        "**Same folder:** just the file name. `about.html`",
        "**Down into a sub-folder:** the folder name, a forward slash, then the file. `images/logo.png`",
        "**Up to the folder above:** two dots and a slash. `../index.html`",
        "**Combine them:** `../images/logo.png` means “go up one folder, then into images, then logo.png”."
      ]},
      {fig:'<svg viewBox="0 0 340 312"><path class="d-soft" d="M19 40 L19 186 L34 186 M19 76 L34 76 M19 126 L34 126 M39 136 L39 156 L54 156 M39 196 L39 246 L54 246 M39 216 L54 216 M59 256 L59 276 L74 276" stroke-width="1.5" fill="none"/><rect class="d-gold" x="12" y="20" width="14" height="10" rx="2" stroke-width="1.5"/><text x="32" y="30">garden-club/</text><rect class="d-panel" x="37" y="66" width="10" height="13" rx="1" stroke-width="1.5"/><text x="54" y="78">index.html</text><rect class="d-gold" x="32" y="116" width="14" height="10" rx="2" stroke-width="1.5"/><text x="52" y="126">images/</text><rect class="d-panel" x="57" y="146" width="10" height="13" rx="1" stroke-width="1.5"/><text x="74" y="158">logo.png</text><rect class="d-gold" x="32" y="176" width="14" height="10" rx="2" stroke-width="1.5"/><text x="52" y="186">events/</text><rect class="d-lup" x="54" y="200" width="104" height="24" rx="4" stroke-width="2"/><rect class="d-panel" x="58" y="206" width="10" height="13" rx="1" stroke-width="1.5"/><text x="74" y="218">spring.html</text><rect class="d-gold" x="52" y="236" width="14" height="10" rx="2" stroke-width="1.5"/><text x="72" y="246">photos/</text><rect class="d-panel" x="77" y="266" width="10" height="13" rx="1" stroke-width="1.5"/><text x="94" y="278">stall.jpg</text><rect class="d-sage" x="180" y="62" width="150" height="24" rx="12" stroke-width="1.5"/><text x="255" y="79" text-anchor="middle">../index.html</text><rect class="d-sage" x="180" y="142" width="150" height="24" rx="12" stroke-width="1.5"/><text x="255" y="159" text-anchor="middle">../images/logo.png</text><rect class="d-lup" x="180" y="200" width="150" height="24" rx="12" stroke-width="2"/><text x="255" y="217" text-anchor="middle">you are here</text><rect class="d-sage" x="180" y="262" width="150" height="24" rx="12" stroke-width="1.5"/><text x="255" y="279" text-anchor="middle">photos/stall.jpg</text><text class="s" x="10" y="304">Paths written inside events/spring.html</text></svg>', alt:"A folder tree. garden-club contains index.html, an images folder with logo.png, and an events folder. The events folder has spring.html and a photos folder holding stall.jpg. spring.html is highlighted as ‘you are here’. Labels show the paths written inside spring.html: ../index.html for the home page, ../images/logo.png for the logo, and photos/stall.jpg for the photo.", cap:"From `events/spring.html`, `../` climbs to `garden-club/`; a folder name with no dots goes down."},
      "Here are those paths in the HTML of `events/spring.html`:",
      {code:'<link rel="stylesheet" href="../styles/style.css">\n<img src="../images/logo.png" alt="Garden club logo">\n<img src="photos/stall.jpg" alt="Our stall at the spring fair">\n<a href="../index.html">Home</a>', lang:"html", label:"Inside events/spring.html"},
      "Always use **forward slashes** `/` in web paths, even on Windows, where File Explorer shows backslashes such as `C:\\Users`. Many browsers turn a backslash into a forward slash, but other tools and servers don’t."
    ]},
    {h:"Your turn: write the paths", body:[
      {h:"Your turn 1"},
      "Use the garden-club folder from the drawing. On paper or in your notes, write the path for each of these. Then compare with the answers on the next card.",
      {ex:"From index.html (at the top):\n  a) to logo.png\n  b) to spring.html\n\nFrom events/spring.html:\n  c) to stall.jpg\n  d) to index.html\n  e) to logo.png", label:"Write the path", mono:true},
      {h:"Answers to Your turn 1"},
      {table:[
        ["Question","Path"],
        ["a) index.html → logo.png","`images/logo.png`"],
        ["b) index.html → spring.html","`events/spring.html`"],
        ["c) spring.html → stall.jpg","`photos/stall.jpg`"],
        ["d) spring.html → index.html","`../index.html`"],
        ["e) spring.html → logo.png","`../images/logo.png`"]
      ]},
      "Check your method as well as the answer: start in the folder of the page you are writing in, count each `../` as one step up, and each folder name as one step down."
    ]},
    {h:"Relative, root-relative and absolute", body:[
      "There are three ways to write an address in your code, and each starts from a different place:",
      {table:[
        ["Kind","Example","Starts from"],
        ["[[relative-path|Relative path]]","`images/logo.png`, `../index.html`","The folder of the file it’s written in"],
        ["[[root-relative-path|Root-relative path]]","`/images/logo.png`","The top of the domain (for a file URL, the top of your drive)"],
        ["[[absolute-url|Absolute URL]]","`https://example.org/seeds`","Nothing: it’s a complete address"]
      ]},
      {list:[
        "**Use relative paths for your own files.** The whole folder can move (to a USB stick, to a host, into a sub-folder), and every link still works. The files keep the same positions relative to each other.",
        "**Use absolute URLs for other websites.** `href=\"example.org\"` without `https://` is treated as a relative path: the browser looks for a file called example.org in your own folder.",
        "**Be careful with root-relative paths.** `/images/logo.png` breaks when you open the page from your drive, because `/` then means the top of the whole drive. It also breaks when a site is in a sub-folder of a domain."
      ]},
      "That last case is common. [[github-pages|GitHub Pages]], a free hosting service you’ll use in Unit 5, gives a project site an address such as `username.github.io/project/`. There, `/images/` points to `username.github.io/images/`, outside your project.",
      {warn:"Never put a path to your own computer in a page, such as `C:\\Users\\amara\\Pictures\\cake.jpg` or `file:///Users/amara/cake.jpg`. It works while you test on that computer and fails for everyone else, because their browsers look on **their** devices. Copy the image into your project’s `images/` folder and use a relative path."},
      {h:"Your turn 2"},
      {ol:[
        "Open the Web Lab challenge **Make a link** (the Practice link below).",
        "Turn the words **Wikipedia’s article on compost** into a link to the absolute URL `https://en.wikipedia.org/wiki/Compost`. Put `<a href=\"…\">` just before the words and `</a>` just after them.",
        "The words should turn blue and underlined in the Preview. (The Lab doesn’t follow links, so tapping them does nothing.)",
        "Press **Check**. You should see “✓”. Notice the link text says where it goes, instead of “click here”."
      ]},
      {lab:"wl-link", t:"Challenge: Make a link"}
    ]},
    {h:"Why links and images break", body:[
      "A broken image, or a link that leads to “Not Found”, almost always has one of a few causes. When something breaks, go down this list:",
      {ol:[
        "**Spelling, letter by letter.** Is it `logo.png` or `logos.png`? `image/` or `images/`?",
        "**Capitals.** Does the case match exactly? (Easiest fix: everything lowercase.)",
        "**Folder level.** Count the `../`: does the path start from the folder of the file it’s written in?",
        "**Extension.** `.jpg` or `.jpeg`? Is there a hidden `.txt` on the end?",
        "**Spaces and special characters** in the name.",
        "**Upload.** Is the file actually on the server, in the right folder?",
        "**Your own computer.** Does the path point to `C:\\`, `/Users/` or `file:///`?"
      ]},
      {ex:"Fatima’s recipe page at recipes/soup.html shows a broken image.\nHer code: <img src=\"images/soup.jpg\" alt=\"…\">\nHer files: recipes/soup.html and images/soup.jpg\n\nThe path starts from recipes/, so the browser asks for recipes/images/soup.jpg, which doesn’t exist.\nFix: go up first: src=\"../images/soup.jpg\"", label:"Example: one folder too deep", mono:true},
      "Lesson 9 shows a faster way to find the culprit on a computer: the browser’s Network panel lists every file the page asked for, and marks the one that failed.",
      {h:"Your turn 3"},
      {ol:[
        "Open the Web Lab challenge **Add an image with alt text** (the Practice link below).",
        "Under the heading, add the photo `tomatoes.jpg` with a short alt text that describes it: the photo shows a basket of red tomatoes. The Lab has no real photo file, so your alt text shows in its place.",
        "Press **Check**. You should see “✓”.",
        "Now change the `t` of `tomatoes.jpg` to a capital `T` and press **Check** again. The checker flags the mismatch, just as a case-sensitive server would. Change it back."
      ]},
      {lab:"wl-image", t:"Challenge: Add an image with alt text"}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“If it works on my computer, the paths are right.”** A path to your own drive or a capital-letter mismatch can work locally and fail online.",
        "**“Paths should start with `/`.”** For beginners, relative paths are safer; a leading `/` changes the starting point to the top of the domain.",
        "**“`../` means the home page.”** It means one folder up from the current file’s folder, whatever is there.",
        "**“A link to another site can leave out https://.”** Without it, the browser treats the address as a file in your own site.",
        "**“Backslashes work, because Windows uses them.”** Web paths use forward slashes. Some browsers forgive a backslash; servers and other tools may not."
      ]}
    ]}
   ],
   try:[
    {id:"t2u1-l3-x2", type:"match", q:"The garden club’s page `events/spring.html` needs to point at each of these files. Match each target to the path written in spring.html.", after:0, pairs:[
      ["The home page, `index.html` at the top of the site","`../index.html`","From events/, go up one folder to the top of the site. The home page is right there."],
      ["The logo, in `images/` at the top","`../images/logo.png`","Go up one folder from events/, and then down into images/."],
      ["A photo in `events/photos/`","`photos/stall.jpg`","The photos/ folder is inside events/, where spring.html already is, so you go straight down into it."],
      ["Another page in `events/`","`autumn.html`","Both pages are in the same folder, so the file name is enough."],
      ["A seed guide on another website","`https://example.org/seeds`","A link to another website needs the complete, absolute URL."]
    ]},
    {id:"t2u1-l3-x3", type:"number", q:"A page is at `site/events/2026/spring/index.html`. Its link to the home page `site/index.html` must start with `../` repeated how many times?", answer:3, tol:0, unit:"times", after:1, why:"Start in the page’s own folder, spring/. One `../` takes you to 2026/, two take you to events/, and three take you to site/. So the link is `../../../index.html`.", wrongs:[
      {v:4, tol:0, why:"You counted the file’s own name as a level. Paths start from the folder the file is in (spring/), so you need three steps to reach site/."},
      {v:2, tol:0, why:"Two steps up from spring/ only take you to events/. You need one more to reach site/."}
    ], hint2:"Count folders, starting from spring/: spring → 2026 → events → site."},
    {id:"t2u1-l3-x5", type:"mcq", q:"Kenji links his style sheet as `href=\"/styles/style.css\"`. It works on his test server, but on his GitHub Pages project site at `kenji.github.io/recipes/` the page has no styles. Why?", after:2, options:[
      {t:"The leading `/` points outside the recipes project", ok:true, why:"A root-relative path starts at the top of the domain. So the browser asks for kenji.github.io/styles/style.css, which doesn’t exist, because his site is in /recipes/. The relative path `styles/style.css` works in both places."},
      {t:"GitHub Pages doesn’t allow CSS files in project sites", why:"GitHub Pages serves CSS files like any other host. Kenji’s path pointed to the wrong place."},
      {t:"The file must be called index.css", why:"You can give a style sheet any sensible name. Only the home page has to be called index.html."},
      {t:"The browser reused an old saved copy", why:"With an old saved copy, Kenji would see old styles, but he sees none at all. When the whole style sheet is missing, check the path."}
    ]},
    {id:"t2u1-l3-x4", type:"spot", q:"This code is in `index.html` at the top of Amara’s site folder. Her folder holds `about.html`, `images/logo.png` and `images/cake.jpg`. Tap every path that will be broken once the site is online.", ask:"broken online", mono:true, after:3, parts:[
      "<a href=\"", {t:"about.html", flag:false, why:"about.html is in the same folder as index.html, so the file name alone is right."}, "\">About</a>\n<img src=\"",
      {t:"images/Logo.PNG", flag:true, why:"The real file is called `logo.png`. Most servers are case-sensitive, so `Logo.PNG` is a different name to them and gives a 404."}, "\" alt=\"Logo\">\n<img src=\"",
      {t:"file:///C:/Users/amara/site/images/cake.jpg", flag:true, why:"A file URL points into Amara’s own computer. Visitors’ browsers look on their own devices and find nothing. She should use `images/cake.jpg`."}, "\" alt=\"A cake\">\n<a href=\"",
      {t:"https://example.org/recipes", flag:false, why:"This link goes to another site and has the complete, absolute URL, so it works."}, "\">Recipes</a>\n<img src=\"",
      {t:"image/cake.jpg", flag:true, why:"Amara’s folder is called `images`, not `image`. One missing letter is enough to cause a 404."}, "\" alt=\"A cake\">"
    ]},
    {id:"t2u1-l3-x7", type:"order", q:"Lucía’s page `recipes/soup.html` shows a broken image. Put the steps of her fix in order.", after:3, items:[
      {t:"Read the img’s src in soup.html: it says images/soup.jpg", why:"Lucía starts by reading the path that’s written in the code, because the browser follows that path."},
      {t:"Work out where that leads from the recipes folder: an images folder inside recipes", why:"A relative path starts from the folder of the file it’s written in. For soup.html that’s recipes/, so the browser looks for recipes/images/soup.jpg."},
      {t:"Compare that with where the photo really is: in images/ at the top of the site", why:"Once Lucía knows where the path leads, she can compare the two places and see that it goes one folder too deep."},
      {t:"Add ../ to the start of the src, to go up one folder first", why:"`../images/soup.jpg` goes up from recipes/ to the top of the site, and then down into the real images folder."},
      {t:"Save, reload the page and check that the photo appears", why:"Lucía tests the page last, after the fix, to make sure that it worked."}
    ]},
    {id:"t2u1-l3-x8", type:"explain", q:"Explain why relative paths such as `images/logo.png` are the safest way to link your own files, compared with `C:\\Users\\amara\\Pictures\\logo.png` or `/images/logo.png`.", hint:"Where does each kind of path start from? What happens when the folder moves?", model:"A relative path gives directions from the folder of the file it is written in. The files keep the same positions relative to each other. So the whole project folder can move to a USB stick or a web host, and every link still works. A path to your own computer, such as `C:\\Users\\…`, only works on that computer. Each visitor’s browser looks on their own device. A root-relative path starting with `/` begins at the top of the domain. When you open the file locally, it begins at the top of the drive. So it can break while testing or in a sub-folder site.", points:["Says a relative path starts from the current file’s folder","Says the project folder can move and links still work","Says a path to your own computer fails for everyone else","Says a leading `/` starts from the top of the domain or drive, which can break"]}
   ],
   apply:{intro:"Write the paths for a site you design yourself.", tasks:[
     {t:"Paths for your own site plan", how:[
       "Use the folder tree you planned in Lesson 5, or sketch a new one: a home page, an about page, an events folder with one page, and an images folder with two pictures.",
       "Pick the page inside the events folder. Write the path from it to the home page, to each image and to the about page.",
       "Pick the home page. Write the path from it to the events page and to each image.",
       "Check each path by counting folders, as in Your turn 1."
     ], write:"Your folder tree and the paths from your two pages."}
   ], proof:"Correct relative paths for a site of your own design. A working link and image in the Web Lab."},
   read:[
     {book:"mdn", where:"Getting started modules → Environment setup → “Dealing with files”", note:"The rules for file paths, with VS Code steps."},
     {book:"mdn", where:"How to solve common problems → Web mechanics → “What is a URL?”", note:"Absolute and relative URLs in more detail."}
   ]
  },
  /* ===================== LESSON 7 · Where to write code ===================== */
  {id:"t2u1-l4", title:"Where to write code", minutes:80,
   hook:{q:"Which of these is the right **kind** of app for writing a web page’s code?", options:["Microsoft Word","Google Docs","Windows Notepad","None of them: you need expensive software"], answer:2, reveal:"**Notepad.** The plainest app wins, because it saves exactly the characters you type and nothing else. Word processors add hidden formatting and swap straight quotes for curly ones, which breaks code. You don’t need to pay for anything: the best-known code editor is free, and so is the Web Lab in this app. At the end of this lesson you build the café page from three real files."},
   goals:[
     "Explain what plain text is, and why word processors and some phone keyboards break code",
     "Recognize smart quotes, see the error they cause, and fix them",
     "Choose an editor that suits your computer, Chromebook or phone",
     "Make a page from three files (HTML, CSS and JavaScript) and open it"
   ],
   learn:[
    {h:"Code is plain text", body:[
      {lead:"An HTML, CSS or JavaScript file is just a sequence of characters: letters, digits, spaces, symbols and line breaks. Nothing else."},
      "Your turn 2 is for phones. Your turn 3 works on a computer **or** a phone, with different steps.",
      "A file that holds only characters is called [[plain-text|plain text]]. Any plain-text file can be opened by any text editor on any device and will show exactly the same characters. The file extension (`.html`, `.css`, `.js`, `.txt`) tells programs what the characters are **for**, but inside, they’re all the same kind of file.",
      "A word processor document is very different. A `.docx` file (see {{document-file-formats}}) is a zipped package of several files. They describe the text **and** its fonts, sizes, colors, page layout, comments and settings. Google Docs stores your document on Google’s servers in its own format. Both are built for documents people read, not instructions browsers follow.",
      {fig:'<svg viewBox="0 0 340 330"><defs><marker id="t2u1a4" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-panel" x="70" y="8" width="200" height="44" rx="8" stroke-width="1.5"/><text class="s" x="170" y="26" text-anchor="middle">You type:</text><text x="170" y="44" text-anchor="middle">&lt;a href="menu.html"&gt;</text><path class="d-ink" d="M120 52 L88 76" stroke-width="2" marker-end="url(#t2u1a4)"/><path class="d-ink" d="M220 52 L252 76" stroke-width="2" marker-end="url(#t2u1a4)"/><rect class="d-rose" x="8" y="80" width="158" height="240" rx="8" stroke-width="2"/><rect class="d-sage" x="174" y="80" width="158" height="240" rx="8" stroke-width="2"/><text x="87" y="104" text-anchor="middle">Word processor</text><text x="253" y="104" text-anchor="middle">Code editor</text><text class="s" x="87" y="128" text-anchor="middle">adds hidden formatting</text><text class="s" x="87" y="144" text-anchor="middle">and curls the quotes</text><text class="s" x="253" y="128" text-anchor="middle">saves only the</text><text class="s" x="253" y="144" text-anchor="middle">characters you typed</text><rect class="d-panel" x="16" y="160" width="142" height="30" rx="4" stroke-width="1"/><text x="87" y="180" text-anchor="middle">href=“menu.html”</text><rect class="d-panel" x="182" y="160" width="142" height="30" rx="4" stroke-width="1"/><text x="253" y="180" text-anchor="middle">href="menu.html"</text><text class="s" x="87" y="214" text-anchor="middle">saved as a .docx</text><text class="s" x="87" y="230" text-anchor="middle">package, not .html</text><text class="s" x="253" y="214" text-anchor="middle">saved as plain text</text><text class="s" x="253" y="230" text-anchor="middle">in a .html file</text><text x="87" y="270" text-anchor="middle">Browser:</text><text x="87" y="292" text-anchor="middle">link broken ✗</text><text x="253" y="270" text-anchor="middle">Browser:</text><text x="253" y="292" text-anchor="middle">link works ✓</text></svg>', alt:"At the top, the code a href equals menu.html in straight quotes, labeled You type. Two arrows lead to two columns. Left, Word processor: it adds hidden formatting and curls the quotes, so it becomes href with curly quotes. It is saved as a .docx package, not .html. The browser’s link is broken. Right, Code editor: it saves only the characters you typed, href with straight quotes. It is saved as plain text in a .html file. The link works.", cap:"Same keystrokes, two very different files."},
      {key:"Write code in a text editor or a code editor, never in a word processor."}
    ]},
    {h:"Smart quotes and other hidden changes", body:[
      "Word processors try to help in ways that wreck code. The worst is **smart quotes**. As you type, Word, Google Docs, Apple’s TextEdit and the iPhone keyboard replace straight quotes `\"` and `'` with curly ones “ ” and ‘ ’. These are [[smart-quote|smart quotes]]. They look nicer in an essay, but to a browser they’re completely different characters.",
      "Here is what happens when curly quotes reach a browser. This HTML was pasted from a document:",
      {code:'<a href=“menu.html”>Menu</a>\n<img src=“cake.jpg” alt=“A lemon cake”>', lang:"html", label:"Broken: curly quotes", cap:"The browser doesn’t see quotes at all. The link goes to an address that includes the curly characters, so it fails. The image’s description is cut to “A, and `lemon` and `cake”` are read as two meaningless extra words."},
      "In JavaScript it’s worse. This line is a syntax error, so it stops the whole script (Chrome reports `Invalid or unexpected token`):",
      {code:'console.log(“Hello”);', lang:"js", label:"Broken: curly quotes"},
      "Other automatic changes that break code:",
      {list:[
        "**Dashes:** two hyphens `--` become a dash —, which is a different character.",
        "**Capitals:** the first letter of a line becomes a capital, so `const` turns into `Const`, which JavaScript doesn’t recognize.",
        "**Invisible characters:** text copied from a document, a PDF, a slide or a chat app can carry characters that look like spaces but aren’t. The code looks perfect and still fails.",
        "**Wrong file type:** saving from Word gives a `.docx` package. Even its **Save as Web Page** option writes HTML full of Word’s own extras."
      ]},
      {h:"Your turn 1"},
      {ol:[
        "Open **Change text on click** in the Web Lab, which you solved in Lessons 3 and 4.",
        "Tap **Copy** on the curly-quote line above. In the JavaScript box, tap at the very end of your code, start a new line, and paste it.",
        "Tap the button in the Preview: **nothing happens**. One bad line stopped the whole script.",
        "Press **Check**. The Web Lab shows the browser’s message, such as `Invalid or unexpected token`, with a line number.",
        "Now delete the two curly quotes in that line and type them again with the Lab’s own `\"` key. Press **Check**: “✓” again. Under **Console output**, you should also see **Hello**: that is what `console.log` wrote."
      ]},
      {lab:"wl-js-hello", t:"Open: Change text on click"},
      {tip:"If code you copied doesn’t work and you can’t see why, retype the quotes. In a code editor, text after a curly quote isn’t colored as text, as it is after a straight one, so the problem is easier to spot."}
    ]},
    {h:"Plain-text editors you already have", body:[
      "Every computer comes with a basic [[text-editor|text editor]] that saves plain text. They have no colors or helpers, but they’re enough for your first pages:",
      {table:[
        ["Device","Built-in editor","Watch out for"],
        ["Windows","Notepad","When saving, set **Save as type** to **All files** and type the full name, such as `index.html`, so the name is saved exactly as typed"],
        ["Mac","TextEdit","It starts in rich-text mode. Choose **Format → Make Plain Text** before typing code. In **TextEdit → Settings → Open and Save**, check **Display HTML files as HTML code instead of formatted text**"],
        ["Chromebook","vscode.dev in Chrome (see below)","Some Chromebooks also have a simple Text app, but not all"]
      ]},
      "The TextEdit setting matters more than it sounds. Suppose you type `<h1>Hello</h1>` in rich-text mode and save it as a web page. TextEdit saves a page that **displays** the characters `<h1>Hello</h1>` as text, because it thinks you wanted to show them. Plain-text mode saves your code as code.",
      "Save code files as **UTF-8**, the standard way to store text on the web, which covers every writing system. It’s the default in current versions of Notepad, TextEdit’s plain-text mode and every code editor, so just don’t change it."
    ]},
    {h:"Code editors", body:[
      "A [[code-editor|code editor]] is a text editor built for code. It still saves plain text, but it understands what you’re writing, and it helps:",
      {list:[
        "**[[syntax-highlighting|Syntax highlighting]]:** tags, properties, text and numbers in different colors, so mistakes such as an unclosed quote stand out.",
        "**Completion:** type `<h` and it offers `<h1>`; type a CSS property and it suggests values.",
        "**Error hints:** wavy underlines under code it can tell is wrong.",
        "**A folder view:** your whole project in a sidebar, which makes paths easier to get right.",
        "**Extensions:** add-ons for formatting, checking and live previews."
      ]},
      "MDN recommends **Visual Studio Code** (VS Code), which is free and runs on Windows, macOS and Linux. It’s also what most tutorials show. There are good alternatives:",
      {table:[
        ["Editor","Runs on","Cost"],
        ["Visual Studio Code","Windows, macOS, Linux; on Chromebooks through Linux","Free"],
        ["VSCodium","Windows, macOS, Linux","Free; a community build of VS Code’s open-source code"],
        ["Notepad++","Windows","Free"],
        ["Sublime Text","Windows, macOS, Linux","Paid license"]
      ]},
      {warn:"Many code editors now include AI assistants that suggest whole blocks of code. While you’re learning, write the code yourself first, and treat any suggestion as a draft to check: it can be wrong, outdated or hard to use for people with disabilities. Never accept code you don’t understand."}
    ]},
    {h:"Editors in the browser, and coding on a phone", body:[
      "You don’t have to install anything. Several editors run in a web browser, including on a phone:",
      {list:[
        "**The Web Lab in this app:** boxes for HTML, CSS and JavaScript, a live preview, and a checker that explains problems with line numbers. Its row of symbol keys types `< > / = \" { } : ; ( ) . # ' $` for you, and its `\"` key always types a straight quote.",
        "**vscode.dev:** VS Code itself, running in your browser, free and with nothing to install. Microsoft’s documentation says it supports the latest Chrome, Edge, Firefox and Safari. Opening a whole **folder** from your device works in Chrome and Edge; other browsers can open single files. It has no terminal and only some extensions.",
        "**MDN Playground** (developer.mozilla.org/en-US/play): boxes for HTML, CSS and JavaScript with a live preview, from the makers of MDN.",
        "**Other online code playgrounds**, such as CodePen or JSFiddle, which add accounts and sharing."
      ]},
      {warn:"Some online editors make saved work public by default. Never paste passwords, keys, personal data or anything private into one."},
      "A few settings make coding on a phone much easier:",
      {list:[
        "**iPhone and iPad:** turn off **Settings → General → Keyboard → Smart Punctuation** while you code. Switch it back on later if you like it for messages.",
        "**Android:** most keyboards type straight quotes. If yours curls them, or adds a capital at the start of every line, look in its text-correction settings.",
        "**Turn the phone sideways** for wider lines, and think about a cheap Bluetooth keyboard if you’ll code often."
      ]},
      {h:"Your turn 2 · for phones"},
      {ol:[
        "**iPhone or iPad:** open **Settings → General → Keyboard** and switch off **Smart Punctuation**.",
        "**Any phone:** open a notes app and type `\"Hi\"` with your keyboard’s own quote key.",
        "Look closely. Straight quotes are two short, upright lines, the same at both ends. Curly quotes are shaped like small 6s and 9s. You should now see straight quotes. If you still see curly ones on Android, check your keyboard’s text-correction settings."
      ]}
    ]},
    {h:"Build it for real: three files", body:[
      "Time to make our practice café page from Lesson 4 as three real files, and see them work together. Here are the three files. Each code box has a **Copy** button.",
      {code:'<!doctype html>\n<html lang="en">\n<head>\n  <meta charset="utf-8">\n  <title>Café Luna</title>\n  <link rel="stylesheet" href="style.css">\n  <script src="script.js" defer><\/script>\n</head>\n<body>\n  <h1>Café Luna</h1>\n  <p>Fresh bread every morning.</p>\n  <p id="msg">Hello!</p>\n  <button id="btn">Say good morning</button>\n</body>\n</html>', lang:"html", label:"index.html"},
      {code:'h1 { color: #8a3b12; }\nbutton { background: gold; }', lang:"css", label:"style.css"},
      {code:'const btn = document.querySelector("#btn");\nconst msg = document.querySelector("#msg");\n\nbtn.addEventListener("click", () => {\n  msg.textContent = "Good morning!";\n});', lang:"js", label:"script.js"},
      {h:"Your turn 3 · needs a computer (or MDN Playground on a phone)"},
      {table:[
        ["Device","Steps"],
        ["Windows 11 or 10","Open **Notepad**. Paste the HTML. Choose **File → Save as**, open the `my-first-site` folder inside `web-projects`, set **Save as type** to **All files**, and save as `index.html`. Do the same for `style.css` and `script.js` (**File → New** for each). Then double-click `index.html` in File Explorer"],
        ["Mac","In **TextEdit**, choose **Format → Make Plain Text**, paste the HTML and save it in `my-first-site` as `index.html`. If TextEdit asks about the extension, choose **Use .html**. Do the same for the other two files. Then double-click `index.html` in Finder"],
        ["Chromebook","Go to **vscode.dev** in Chrome. Choose **Open Folder**, pick `my-first-site` and allow access. Make the three files with **File → New File**, paste, and save each with its name. Then open `index.html` from the **Files** app in Chrome"],
        ["Phone","Open **MDN Playground** at `developer.mozilla.org/en-US/play`. Paste only the four lines inside `<body>…</body>` into the HTML box, the CSS into the CSS box and the script into the JavaScript box. The playground joins them for you, so it needs no `link` or `script` lines"]
      ]},
      "**What you should see:** the heading **Café Luna** in brown, the two short paragraphs and a gold button. Tap or click the button: **Hello!** changes to **Good morning!** If the heading is black, the CSS didn’t load: check the file name `style.css` letter by letter, and check that all three files are in the same folder. If the button does nothing, check `script.js` the same way.",
      {tip:"On a computer, keep these three files. Lesson 9 opens them again to watch the browser request each one."}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“Real coders need expensive software.”** The most widely recommended editor is free, and a plain text editor is enough to start.",
        "**“Word can make web pages, so it’s fine for HTML.”** Its web-page export is bloated, and its smart quotes and automatic capitals break hand-written code.",
        "**“Code that looks right is right.”** Curly quotes and invisible characters look almost the same as the real thing. Retype when in doubt.",
        "**“You can’t code on a phone.”** You can learn and build small pages on one; a computer is faster for big projects.",
        "**“An AI assistant means I don’t need to understand the code.”** You need to understand it more, to catch its mistakes."
      ]}
    ]}
   ],
   try:[
    {id:"t2u1-l4-x1", type:"sort", q:"Which of these files are plain text that you could open and read in any text editor?", buckets:["Plain text","Not plain text"], after:0, items:[
      {t:"index.html", b:0, why:"An HTML file is plain text with the extension .html."},
      {t:"style.css", b:0, why:"A CSS file contains only plain text, so any text editor can open it."},
      {t:"members.csv", b:0, why:"A CSV is a table stored as plain text. Each row is on its own line, with commas between the values."},
      {t:"report.docx", b:1, why:"A .docx is a zipped package of files that describe the text and its formatting. In a text editor you’d see nonsense characters."},
      {t:"logo.png", b:1, why:"An image is binary data. It stores numbers for its pixels, not characters."},
      {t:"notes.txt", b:0, why:"A .txt file is the classic example of plain text."}
    ]},
    {id:"t2u1-l4-x2", type:"spot", q:"Mei copied this code from a shared document. Tap every part that will break because of a character change.", ask:"will break", mono:true, after:1, parts:[
      "<p class=", {t:"\"intro\"", flag:false, why:"These are straight double quotes, so this part is fine."}, ">Hi</p>\n<a href=",
      {t:"“menu.html”", flag:true, why:"These quotes are curly. The browser treats them as part of the address, so the link doesn’t lead anywhere."}, ">Menu</a>\n<script>\n",
      {t:"const name = ‘Amara’;", flag:true, why:"JavaScript doesn’t accept curly single quotes around a string. They cause a syntax error, and that stops the whole script."}, "\n",
      {t:"console.log(\"Hi \" + name);", flag:false, why:"The quotes are straight and the parentheses are correct, so this line would work if the line above were fixed."}, "\n<\/script>"
    ]},
    {id:"t2u1-l4-x3", type:"mcq", q:"Lucía typed her first page in TextEdit on her Mac, saved it as index.html, and opened it in a browser. The page shows her tags, like `<h1>`, as visible text. What went wrong?", after:2, options:[
      {t:"She typed in rich-text mode, so TextEdit saved her tags as text to display", ok:true, why:"In rich-text mode, TextEdit treats everything you type as words to show, so the saved page displays her code as text. Lucía should choose **Format → Make Plain Text** first, and then save."},
      {t:"Macs can’t create HTML files", why:"Macs can create HTML files. TextEdit in plain-text mode works well for it, and so does any code editor."},
      {t:"She needed to upload the file before the tags would work", why:"HTML files on your own computer work fine without uploading. Lucía’s file itself contains code that displays the tags."},
      {t:"Her browser doesn’t support the h1 tag", why:"Every browser supports h1. Her tags show up because they were saved as text and not as code."}
    ]},
    {id:"t2u1-l4-x4", type:"match", q:"Match each code-editor feature to how it helps.", after:3, pairs:[
      ["Syntax highlighting","Colors tags, properties and text differently so an unclosed quote stands out","When each kind of code has its own color, mistakes are easier to see."],
      ["Completion","Offers `<h1>` after you type `<h`","The editor finishes the tag for you, so you type less and make fewer spelling mistakes."],
      ["Error hints","Underlines code it can tell is wrong","The editor shows you some problems before you even open the browser."],
      ["Folder view","Shows the whole project in a sidebar","When you can see all the folders, it’s easier to understand the structure and get your paths right."],
      ["Extensions","Add formatting, checking or live previews","Extensions are add-ons that give the editor new features."]
    ]},
    {id:"t2u1-l4-x5", type:"mcq", q:"Dmitri’s school Chromebook is managed, and the Linux development environment is switched off. He wants to edit HTML files with a proper code editor. What can he do?", after:4, options:[
      {t:"Use an editor that runs in the browser, such as vscode.dev", ok:true, why:"Browser editors such as vscode.dev, or the Web Lab, run in Chrome with nothing to install. So Dmitri can use them even when Linux apps are blocked. In Chrome, vscode.dev can open folders too."},
      {t:"Write the code in Google Docs and download it as .html", why:"Google Docs makes quotes curly and adds its own formatting, so it isn’t a good tool for writing code."},
      {t:"Nothing: Chromebooks can’t be used for coding", why:"You can code on a Chromebook with a browser editor, or with Linux where it’s allowed."},
      {t:"Ask a friend to email him a copy of VS Code’s Windows installer", why:"Windows programs don’t run on ChromeOS. Most schools also don’t allow you to install unknown files on their devices."}
    ]},
    {id:"t2u1-l4-x6", type:"mcq", q:"Sione is practicing JavaScript in the Web Lab on his iPhone. He types quotes with his keyboard, and every string he types fails with a syntax error, although his code looks the same as the lesson’s. What’s the likeliest fix?", after:4, options:[
      {t:"Turn off Smart Punctuation in Settings → General → Keyboard, or use the Lab’s own quote key", ok:true, why:"Smart Punctuation turns Sione’s straight quotes into curly ones as he types. When it’s off, the keyboard types the quotes that JavaScript expects. The `\"` key in the Web Lab’s symbol row always types a straight quote."},
      {t:"Switch to a different browser", why:"Another browser would run the code the same way. The problem is the characters that the keyboard produces."},
      {t:"Add semicolons to every line", why:"Missing semicolons don’t usually cause errors in JavaScript. They also wouldn’t explain why every string fails."},
      {t:"Use single quotes instead of double quotes", why:"The keyboard would make single quotes curly too."}
    ]},
    {id:"t2u1-l4-x7", type:"explain", q:"Explain why HTML or JavaScript typed in a word processor often doesn’t work, even when it looks exactly right, and where to write it instead.", hint:"Look closely at the quotation marks. And what kind of file does a word processor save?", model:"Code has to be plain text: just the characters, nothing else. A word processor saves a package full of formatting. As you type, it “helps” by changing characters. The worst is smart quotes. Straight quotes become curly ones. They look similar, but they are completely different characters to a browser. So an `href` no longer works. A JavaScript line with curly quotes is a syntax error that stops the whole script. Dashes and automatic capitals, such as `const` becoming `Const`, break code too. So write code in a text editor or code editor, never a word processor.", points:["Says code must be plain text","Says word processors change characters automatically","Explains smart (curly) quotes are different characters that break code","Recommends a text or code editor"]}
   ],
   apply:{intro:"Set up somewhere to write code on the device you’ll use most.", tasks:[
     {t:"Set up your editor", how:{
       win:["These steps are for Windows 11 and Windows 10. **Quick start:** you already used Notepad in Your turn 3. Check that your three files show as `index.html`, `style.css` and `script.js` in File Explorer, with extensions visible (Lesson 5).","**Optional, recommended:** download VS Code from code.visualstudio.com. Use the official site and avoid look-alike download sites. Install it. Then choose **File → Open Folder** and open `my-first-site`. Your three files appear in the sidebar, in color."],
       mac:["**Quick start:** in **TextEdit → Settings**, under **New Document**, choose **Plain text**. Under **Open and Save**, check **Display HTML files as HTML code instead of formatted text**. Turning off **Smart quotes** under New Document helps too.","**Optional, recommended:** download VS Code from code.visualstudio.com and drag it into **Applications**. Open it, then choose **File → Open Folder** and open `my-first-site`."],
       chromeos:["**Quick start:** you already used vscode.dev in Your turn 3. Add it to your bookmarks.","**Optional:** if your Chromebook allows Linux, turn it on in **Settings → About ChromeOS → Developers → Linux development environment → Set up**. Then install the Linux .deb version of VS Code from code.visualstudio.com. Choose the ARM64 build if your Chromebook has an ARM chip. Managed school or work Chromebooks may not allow this."],
       phone:["Keep Smart Punctuation off on iPhone and iPad while you code (Your turn 2).","Use the Web Lab for this track. For bigger experiments, bookmark MDN Playground or vscode.dev; both work in a phone’s browser, with less space."]
     }, write:"Which editor you’ll use, and on which device."}
   ], proof:"An editor ready on your main device. The café page built from three files, with a button that says Good morning! when tapped. A note of the error that curly quotes caused in the Web Lab."},
   read:[
     {book:"mdn", where:"Getting started modules → Environment setup → “Code editors”", note:"Why word processors aren’t suitable, what code editors add, and a VS Code walkthrough with the Prettier extension."},
     {book:"mdn", where:"Getting started modules → Environment setup → “Installing basic software”", note:"Editors, browsers from more than one engine, and a simple local server."}
   ]
  },
  /* ===================== LESSON 8 · View source and the Inspector ===================== */
  {id:"t2u1-l5", title:"View source and the Inspector", minutes:60,
   hook:{q:"Can you read the HTML, CSS and JavaScript of any public web page you visit?", options:["No, it’s kept secret by the website","Only if you own the website","Yes: your browser had to receive it, so it can show it to you","Only with special hacking software"], answer:2, reveal:"**Yes.** To show you a page, your browser must download its HTML, CSS and JavaScript. So every browser on a computer can show you that code. It can also change your copy of it, with tools that are built in. What stays private is what never leaves the server: its programs, databases and passwords. This lesson shows two of those tools: view source and the Inspector."},
   goals:[
     "View the source of a page on a computer or an Android phone, and say what it does and doesn’t show",
     "Use the Inspector on a computer to see and temporarily change the HTML and CSS of any part of a page",
     "Explain why a screenshot of a web page proves nothing",
     "Check a layout at phone width on a computer"
   ],
   learn:[
    {h:"Every page is open to read", body:[
      {lead:"The quickest way to learn how the web is built is to look at how real pages are built. Browsers make that easy on purpose."},
      "Your turn 1 works on an **Android phone or a computer**. Your turns 2 and 5 **need a computer**.",
      "Everything that runs in your browser arrives as [[source-code|source code]]: HTML, CSS and JavaScript. Your browser can show you all of it. What you **can’t** see is anything that stays on the server: the programs that build pages, the databases behind a store, other people’s data, passwords. Reading a page’s code is normal, legal and how many web developers learned.",
      "Reading isn’t copying, though. A site’s text, images and design are protected by copyright like any other creative work (see {{copyright-basics}}). Learn techniques from what you see, but don’t take whole pages, designs or articles. Small code samples that are clearly offered for reuse are different. MDN, for example, releases its code samples under CC0, so anyone may reuse them freely.",
      "Browsers give you two ways in. **View source** shows the HTML file exactly as the server sent it. The [[devtools|developer tools]] (DevTools) show the page as it is **now**, with panels for its HTML and CSS, its JavaScript, and every file it loaded. The main browsers on computers have both, built in and free. This lesson covers view source and the Inspector; Lesson 9 covers the Console and the Network panel."
    ]},
    {h:"View source: the HTML as it arrived", body:[
      "[[view-source|View source]] opens the raw HTML of the current page in a new tab, with line numbers.",
      {table:[
        ["Browser","How to view source"],
        ["Chrome, Edge or Firefox on Windows; Chrome on ChromeOS","Right-click an empty part of the page → **View page source**, or press [[kbd:Ctrl]] + [[kbd:U]]"],
        ["Chrome on a Mac","**View → Developer → View Source**, or [[kbd:Cmd]] + [[kbd:Option]] + [[kbd:U]]"],
        ["Firefox on a Mac","Control-click the page → **View Page Source**, or [[kbd:Cmd]] + [[kbd:U]]"],
        ["Safari on a Mac","First turn on **Safari → Settings → Advanced → Show features for web developers**. Then **Develop → Show Page Source**"],
        ["Chrome on Android","Type `view-source:` in front of the address, as in `view-source:https://example.org`"],
        ["Safari on iPhone and iPad","Not available on the device itself"]
      ]},
      {h:"Your turn 1 · for an Android phone or a computer"},
      {ol:[
        "Open `https://example.org`, a tiny page kept for examples like this one.",
        "View its source. **Android (Chrome):** tap the address bar, move to the very start of the address, type `view-source:` and go. **Computer:** use the table above.",
        "Use Find (on Android: **⋮ → Find in page**) to look for `<title` and then `<h1`. The title is the text on the browser tab; the `h1` is the main heading on the page. At the time of writing, both say **Example Domain**.",
        "**iPhone:** Safari can’t show source, so skip to Your turn 3, which shows source and page side by side in the Web Lab."
      ]},
      "On big sites you’ll find very long lines with no spaces. The code has been **minified**: squashed to download faster. Some pages’ source looks nearly empty, perhaps a single `<div id=\"app\"></div>` and some scripts. On those pages, JavaScript builds the visible content after loading. To see that content, you need the Inspector."
    ]},
    {h:"DevTools and the Inspector", body:[
      "This part **needs a computer**: phone browsers have no built-in DevTools.",
      "Open the developer tools with [[kbd:F12]] or [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:I]] on Windows and ChromeOS. Chromebook keyboards have no F12 key, so use the second. On a Mac, use [[kbd:Cmd]] + [[kbd:Option]] + [[kbd:I]]. Or right-click any part of a page and choose **Inspect** (in Safari, **Inspect Element**, once developer features are on). A panel opens beside or below the page.",
      {fig:'<svg viewBox="0 0 340 452"><rect class="d-panel" x="8" y="8" width="324" height="406" rx="8" stroke-width="1.5"/><rect class="d-soft" x="20" y="18" width="300" height="22" rx="11" stroke-width="1"/><text class="s" x="34" y="34">garden-club.example</text><rect class="d-lup" x="26" y="58" width="180" height="32" rx="3" stroke-width="2" stroke-dasharray="5 3"/><text x="34" y="80" font-weight="700">Garden club</text><text class="s" x="34" y="110">Plots free this spring.</text><rect class="d-sage" x="34" y="122" width="80" height="40" rx="3" stroke-width="1.5"/><text class="s" x="74" y="146" text-anchor="middle">photo</text><path class="d-ink" d="M8 178 L332 178" stroke-width="2"/><rect class="d-gold" x="14" y="186" width="74" height="24" rx="4" stroke-width="1.5"/><text class="s" x="51" y="202" text-anchor="middle">Elements</text><text class="s" x="128" y="202" text-anchor="middle">Console</text><text class="s" x="200" y="202" text-anchor="middle">Sources</text><text class="s" x="274" y="202" text-anchor="middle">Network</text><path class="d-soft" d="M8 216 L332 216 M170 216 L170 414" stroke-width="1"/><text class="s" x="16" y="238">&lt;body&gt;</text><rect class="d-lup" x="20" y="248" width="146" height="22" rx="3" stroke-width="1.5"/><text class="s" x="26" y="264">&lt;h1&gt;Garden club&lt;/h1&gt;</text><text class="s" x="26" y="290">&lt;p&gt;Plots free…&lt;/p&gt;</text><text class="s" x="26" y="314">&lt;img src="…"&gt;</text><text class="s" x="16" y="338">&lt;/body&gt;</text><text class="s" x="178" y="238">h1 {</text><text class="s" x="190" y="260">color: darkgreen;</text><text class="s" x="190" y="282">font-family: serif;</text><text class="s" x="178" y="304">}</text><circle class="d-rose" cx="318" cy="198" r="9" stroke-width="1.5"/><text class="s" x="318" y="202" text-anchor="middle">1</text><circle class="d-rose" cx="92" cy="380" r="9" stroke-width="1.5"/><text class="s" x="92" y="384" text-anchor="middle">2</text><circle class="d-rose" cx="252" cy="380" r="9" stroke-width="1.5"/><text class="s" x="252" y="384" text-anchor="middle">3</text><text class="s" x="10" y="434">1 Tabs for each tool  2 The page’s HTML now</text><text class="s" x="10" y="450">3 CSS rules for the selected element</text></svg>', alt:"A browser window. At the top, the page shows a heading Garden club, a line Plots free this spring and a photo; the heading has a dashed highlight. Below, DevTools has tabs Elements (selected), Console, Sources and Network, marked 1. On the left, marked 2, the page’s HTML as a tree with the h1 line highlighted. On the right, marked 3, the CSS rule for h1: color darkgreen, font-family serif.", cap:"The Inspector: selecting a line of HTML highlights that part of the page, and shows the CSS rules that style it."},
      "The [[inspector|Inspector]] is called **Elements** in Chrome, Edge and Safari, and **Inspector** in Firefox. On one side is the page’s HTML as a tree that you can fold and unfold. Hover over a line, and that part of the page lights up. On the other side are the CSS rules for whatever you’ve selected, with the file and line each one comes from.",
      "This tree is the page **as the browser built it**, which is called the [[dom|DOM]] (Document Object Model). It’s the tree of parts from Lesson 1. It can differ from the source, as the next section shows.",
      "You can **change things**. Double-click text in the HTML to edit it. Uncheck a CSS declaration to switch it off. Or type a new value, such as a different color. The page updates at once. It’s the fastest way to answer “why is this heading purple?” or “what happens if I make this wider?”",
      {key:"Inspector changes affect only your own copy of the page, in your browser, until you reload. The real website doesn’t change, and nobody else sees it."},
      {h:"Your turn 2 · needs a computer"},
      {ol:[
        "Open `https://example.org` again. Right-click the main heading at the top (**Example Domain**) and choose **Inspect** (Safari: **Inspect Element**).",
        "The `<h1>` line is selected in the HTML tree. Double-click the heading’s words in that line, type **My test page**, and press [[kbd:Enter]]. The heading on the page changes.",
        "In the styles pane, click **element.style** (Firefox: **element**) at the top, type `color`, press [[kbd:Tab]], type `red` and press [[kbd:Enter]]. The heading turns red.",
        "Reload the page. Everything comes back: you only changed your own copy."
      ]}
    ]},
    {h:"View source versus the Inspector", body:[
      "They look similar, but they show different things:",
      {table:[
        ["","View source","Inspector"],
        ["Shows","The HTML file as it arrived from the server","The page as it is now: the DOM"],
        ["Includes changes by JavaScript","No","Yes"],
        ["Includes the browser’s repairs","No: you see the original mistakes","Yes: missing closing tags appear, filled in"],
        ["Can you edit it?","No","Yes, until you reload"],
        ["Best for","What did the server send?","What is the browser showing, and why?"]
      ]},
      "Remember the broken heading from Lesson 4, where `</h1>` was missing? View source shows the HTML exactly as written. The Inspector shows the paragraphs nested **inside** the `<h1>`, and the closing tag the browser added at the end. That explains at a glance why everything turned big and bold.",
      {h:"Your turn 3"},
      "The Web Lab shows the same difference. Its editor holds your source, and its Preview shows the page the browser built.",
      {ol:[
        "Open the Web Lab **Blank page**. In the **HTML** tab, add these two lines at the end: `<p>First` and `<p>Second`, with no closing tags.",
        "The Preview should show **two separate paragraphs**. The browser added the missing `</p>` tags while building the page.",
        "Your editor still shows your text without them. On a computer, the Inspector would show the added `</p>` tags.",
        "Delete the two lines again."
      ]},
      {lab:"wl-scratch", t:"Web Lab: Blank page"}
    ]},
    {h:"Why a screenshot proves nothing", body:[
      "Anyone can make a page **show** anything with the Inspector, then take a screenshot. Scammers edit bank balances, order confirmations and “payment sent” pages in exactly this way (see {{social-engineering}}).",
      {h:"Your turn 4"},
      {ol:[
        "Open the Web Lab **Blank page**.",
        "In the **HTML** tab, under what is there, add `<h1>Payment received</h1>` and `<p>Amount: 5,000 dollars</p>`.",
        "Look at the Preview: a convincing “payment” page, made with two lines of HTML.",
        "Delete the two lines again."
      ]},
      {lab:"wl-scratch", t:"Web Lab: Blank page"},
      "So when someone sends you a screenshot of a page as proof, it proves nothing. Visit the real site yourself, by typing its address, and check there."
    ]},
    {h:"Pretend to be a phone", body:[
      "A computer can also **pretend to be a phone**. Chrome and Edge have a device toolbar in DevTools: the phone-and-tablet button, or [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:M]] ([[kbd:Cmd]] + [[kbd:Shift]] + [[kbd:M]] on a Mac). Firefox has **Responsive Design Mode**, and Safari has **Develop → Enter Responsive Design Mode**. They resize the page to phone widths so you can check your layout. They’re very good, but not perfect: test on a real phone before you publish.",
      {h:"Your turn 5 · needs a computer"},
      {ol:[
        "Open any page you use often, then open DevTools.",
        "Turn on the device toolbar (Chrome and Edge) or Responsive Design Mode (Firefox, Safari).",
        "Choose a phone size, or type a width of **390**. The page should redraw at phone width. Does the layout change, for example from columns to one column?",
        "Turn the device toolbar off again."
      ]},
      {tip:"Browsers move menus around between versions. If a button isn’t where these steps say, search the browser’s own help for “developer tools”. Chrome, Firefox, Edge and Safari all document theirs."}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“Editing a page in the Inspector changes the website.”** Only your copy, until you reload.",
        "**“View source shows everything about a site.”** It shows the HTML the server sent. Server programs, databases and passwords stay on the server.",
        "**“View source and the Inspector show the same thing.”** Source is the original file; the Inspector shows the live page after repairs and JavaScript.",
        "**“Reading a site’s code is hacking.”** The browser had to receive it to show the page. Reading it is normal; copying whole designs or text is not."
      ]}
    ]}
   ],
   try:[
    {id:"t2u1-l5-x3", type:"mcq", q:"Tomás views the source of a busy news site and sees almost nothing: `<div id=\"app\"></div>` and a few script tags. The page itself is full of articles. Why?", after:1, options:[
      {t:"JavaScript adds the content after the page loads", ok:true, why:"View source shows the HTML file as it was sent. On this site, the scripts fetch the articles and add them afterwards. So the articles appear only in the live DOM, which the Inspector shows."},
      {t:"The site is hiding its code to keep it secret from visitors", why:"You can read everything that the browser runs, so a site can’t keep it secret. Here, scripts add the content later, and you can see those scripts too."},
      {t:"View source is broken in his browser", why:"View source is working. It shows what the server sent, which is a small file that relies on JavaScript."},
      {t:"News sites are made with images, not HTML", why:"The articles are HTML too, but JavaScript adds them after the page loads."}
    ]},
    {id:"t2u1-l5-x2", type:"mcq", q:"Hana uses the Inspector to change a store’s price from 40 to 1, then takes a screenshot. What has she changed?", after:2, options:[
      {t:"Only the copy of the page in her own browser, until she reloads", ok:true, why:"The store’s server and every other visitor still see the real price. This is also a good reason not to trust a screenshot of a web page as proof."},
      {t:"The price for everyone who visits the store", why:"The Inspector changes the page in Hana’s own browser. It doesn’t touch the files on the server."},
      {t:"The price for her own account, so that she can now buy the item at 1", why:"Prices are set on the store’s server, which never sees Hana’s change. At checkout she’d still pay the real price."},
      {t:"Nothing: you can’t edit pages in DevTools", why:"You can edit your own copy of a page in DevTools, and that’s useful for testing. The change just doesn’t reach the server."}
    ]},
    {id:"t2u1-l5-x10", type:"sort", q:"Which tool shows each of these: view source, or the Inspector?", buckets:["View source","Inspector"], after:3, items:[
      {t:"The HTML exactly as the server sent it", b:0, why:"View source shows the original file, before anything changed it."},
      {t:"Content that JavaScript added after loading", b:1, why:"Content added by scripts is only in the live page, the DOM, and the Inspector shows the DOM."},
      {t:"A closing tag the browser added while repairing a mistake", b:1, why:"The browser makes its repairs in the DOM and not in the file, so you see them in the Inspector."},
      {t:"Your original typing mistakes, unrepaired", b:0, why:"View source shows the file as you wrote it, with all its mistakes."},
      {t:"The CSS rules that style the selected heading", b:1, why:"The Inspector’s styles pane lists these rules, and also the file that each one comes from."}
    ]},
    {id:"t2u1-l5-x11", type:"mcq", q:"Ji-woo’s page has `<h1>Menu` with no `</h1>`, followed by two paragraphs. In the Inspector, where are the paragraphs?", after:3, options:[
      {t:"Inside the h1, with a closing tag the browser added", ok:true, why:"The browser has to guess where the heading ends. It keeps the heading open, puts the paragraphs inside it, and closes it at the end. The Inspector shows you this repaired version."},
      {t:"After the h1, exactly as she meant", why:"Ji-woo meant it that way, but the browser can’t know that. It followed its own repair rules."},
      {t:"Nowhere: the browser deleted them", why:"A mistake in the HTML doesn’t delete any content. The paragraphs are still there, but they’re inside the heading."},
      {t:"In a red error message", why:"HTML never shows error messages. The Inspector shows what the browser built from her code."}
    ]},
    {id:"t2u1-l5-x8", type:"explain", q:"Someone sends you a screenshot of a well-known website showing that you’ve “won a prize”. Explain, using what you know about the browser’s Inspector, why that screenshot proves nothing, and how to check instead.", size:"2–4 sentences", after:4, hint:"Whose copy of the page does the Inspector change?", model:"In the browser’s developer tools, the Inspector lets anyone edit the HTML and CSS of a page: change text, numbers or colors, and the page updates at once. Those changes affect only their own copy, in their own browser, until they reload; the real website doesn’t change and nobody else sees it. So anyone can make any page show anything and take a screenshot, which is why scammers fake balances and confirmations this way. To check, visit the real site yourself.", points:["Says the Inspector lets anyone edit a page’s HTML or CSS","Says the changes affect only their own copy until reload","Says the real website is unchanged","Suggests checking the real site directly"]}
   ],
   apply:{intro:"Take a real page apart. A small, simple page works best at first, such as `https://example.org`, a personal blog or a local club’s site. Then try one you use every day.", tasks:[
     {t:"Read the source of a page you use (on an Android phone or a computer)", how:{
       win:["In Chrome, Edge or Firefox, open the page and press [[kbd:Ctrl]] + [[kbd:U]].","Press [[kbd:Ctrl]] + [[kbd:F]] and search for `<title`, then `<h1`, then `<link`. Note what you find.","Count the lines that start with `<script`."],
       mac:["In Chrome: **View → Developer → View Source**. In Firefox: [[kbd:Cmd]] + [[kbd:U]]. In Safari: **Develop → Show Page Source** (after turning on developer features).","Press [[kbd:Cmd]] + [[kbd:F]] and search for `<title`, then `<h1`, then `<link`. Note what you find."],
       chromeos:["In Chrome, open the page and press [[kbd:Ctrl]] + [[kbd:U]].","Press [[kbd:Ctrl]] + [[kbd:F]] and search for `<title`, then `<h1`, then `<link`. Note what you find."],
       phone:["**Android (Chrome):** type `view-source:` in front of the page’s address and go. Use **⋮ → Find in page** to search for `<title`, then `<h1`.","**iPhone or iPad:** view source isn’t available. Skip this task."]
     }, write:"The page’s title, its first heading, and whether its source looked readable or minified."},
     {t:"Switch off a style with the Inspector (needs a computer)", how:[
       "Right-click the page’s main heading and choose **Inspect**.",
       "In the styles pane, find the rule that sets the heading’s color or size. Uncheck its box, or double-click its value and type a new one. Watch the page.",
       "Reload: everything comes back."
     ], write:"Which rule you switched off, and what changed."}
   ], proof:"Notes on one real page: its title, its first heading and what its source looked like. On a computer, a style you switched off in the Inspector."},
   read:[
     {book:"mdn", where:"How to solve common problems → Tools and setup → “What are browser developer tools?”", note:"Opening DevTools in each browser, and the Inspector."}
   ]
  },
  /* ===================== LESSON 9 · The Console and the Network panel ===================== */
  {id:"t2u1-l9", title:"The Console and the Network panel", minutes:65,
   hook:{q:"A button on your page does nothing when it’s tapped. Where does the browser report what went wrong?", options:["On the page, in red letters","In the Console, a panel that visitors don’t see","In an email to the site’s owner","Nowhere: browsers hide all errors"], answer:1, reveal:"**In the Console.** Browsers keep errors out of visitors’ way, in a developer panel called the Console. This lesson shows the two panels that tell a maker what went wrong: the Console for JavaScript, and the Network panel for files that failed to load. On a phone, the Web Lab plays the part of the Console."},
   goals:[
     "Read errors in the Console and run a line of JavaScript there safely",
     "Use the Network panel to list every file a page loads and find the one that failed",
     "Explain why a missing file on a page opened from your own drive shows “(failed)” instead of 404",
     "Use the Web Lab’s messages as a Console on a phone"
   ],
   learn:[
    {h:"The Console: where JavaScript sends you messages", body:[
      {lead:"The [[console|Console]] is where the browser reports JavaScript problems, and where you can talk to a page in JavaScript."},
      "Your turns 1, 3 and 4 **need a computer**.",
      "The Console tab does two jobs. It **reports problems**: JavaScript errors appear in red, with the file name and line number, and clicking the link jumps to the line. Failed file loads and warnings appear here too. And it lets you **run JavaScript** on the current page, one line at a time. The messages from `console.log(…)` (Lesson 4) also appear here.",
      "To open it, use [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:J]] in Chrome and Edge, or [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:K]] in Firefox. On a Mac, use [[kbd:Cmd]] + [[kbd:Option]] + [[kbd:J]] or [[kbd:K]]. In Safari, use **Develop → Show JavaScript Console**.",
      {code:'2 + 2\ndocument.title\ndocument.images.length\nlet h = document.querySelector("h1")\nh.textContent = "Hello!"', lang:"js", label:"Type in the Console, one line at a time"},
      {list:[
        "`2 + 2` answers **4**: the Console works out whatever you type.",
        "`document.title` answers with the page’s title, the words on the browser tab.",
        "`document.images.length` answers with the number of images on the page.",
        "`let h = …` finds the page’s main heading and keeps it under the name `h`. [[let|`let`]], like `const`, creates a name. The Console answers **undefined**. That is normal: making a name gives nothing back, and [[undefined|`undefined`]] is JavaScript’s word for “no value”.",
        "`h.textContent = \"Hello!\"` changes the heading’s text on the screen. On a page with no `h1`, this line gives an error instead; that’s fine."
      ]},
      {h:"Your turn 1 · needs a computer"},
      {ol:[
        "Open `https://example.org` and open the Console.",
        "Type the five lines above yourself, one at a time, pressing [[kbd:Enter]] after each. Don’t use **Copy** and paste them: Chrome blocks pasting into a new Console (the warning below explains why).",
        "You should see `4`, then the page’s title in quotes (such as `'Example Domain'`), then the number of images (`0` if the page has no photos), then `undefined`, and finally the heading changes to **Hello!**",
        "Reload the page: the heading comes back. The Console changes only your copy, just like the Inspector."
      ]},
      {warn:"**Never paste code someone sends you into the Console.** Scammers use messages like “paste this to unlock free credits” to make people run code that takes over their accounts on that site. If you haven’t used the Console much, Chrome stops a paste and asks you to type `allow pasting` first. If anyone asks you to do that, stop: it’s a scam."},
      "Don’t worry if you see red errors in the Console of big websites you didn’t make. Many sites have errors that visitors never notice. They’re the site’s problem, not your device’s."
    ]},
    {h:"On a phone: the Web Lab as your Console", body:[
      "Phone browsers have no Console. For your own code, the Web Lab’s **Blank page** has one: a **Console** box under the Preview. It shows the messages your code writes with `console.log` and any JavaScript errors, as they happen, with a plain explanation of each error. Its **Check my code** button adds the line number.",
      {h:"Your turn 2"},
      {ol:[
        "Open the Web Lab **Blank page** (the link below) and tap the **JavaScript** tab.",
        "Delete what is there and type `console.log(\"Script ran\");`",
        "Look at the **Console** under the Preview. You should see **Script ran**: the message your code wrote.",
        "Now delete the `)` near the end. The Console shows a red error, `SyntaxError: missing ) after argument list`, with a plain explanation under it. Press **Check my code** to see the line number.",
        "Type the `)` back. The error goes away, and **Script ran** comes back."
      ]},
      {lab:"wl-scratch", t:"Web Lab: Blank page"}
    ]},
    {h:"The Network panel: every file, one row each", body:[
      "The [[network-panel|Network panel]] lists every request the page makes. Open it, then **reload** the page, because it records only while it’s open. Each file gets a row. The row shows its **name**, **status** code, **type** (document, stylesheet, script, image, font), **size** and **time**. A **waterfall** chart shows when each file started and finished.",
      {fig:'<svg viewBox="0 0 340 236"><rect class="d-panel" x="6" y="6" width="328" height="34" rx="6" stroke-width="1.5"/><text x="14" y="28" font-weight="700">Name</text><text x="124" y="28" font-weight="700">Status</text><text x="180" y="28" font-weight="700">Type</text><text x="326" y="28" text-anchor="end" font-weight="700">Size</text><text x="14" y="66">index.html</text><text x="124" y="66">200</text><text x="180" y="66">document</text><text x="326" y="66" text-anchor="end">2 kB</text><text x="14" y="98">style.css</text><text x="124" y="98">200</text><text x="180" y="98">stylesheet</text><text x="326" y="98" text-anchor="end">4 kB</text><text x="14" y="130">script.js</text><text x="124" y="130">200</text><text x="180" y="130">script</text><text x="326" y="130" text-anchor="end">1 kB</text><rect class="d-rose" x="6" y="142" width="328" height="30" rx="4" stroke-width="1.5"/><text x="14" y="162">Logo.png</text><text x="124" y="162">404</text><text x="180" y="162">image</text><text x="326" y="162" text-anchor="end">0 kB</text><rect class="d-gold" x="6" y="178" width="328" height="30" rx="4" stroke-width="1.5"/><text x="14" y="198">hero.jpg</text><text x="124" y="198">200</text><text x="180" y="198">image</text><text x="326" y="198" text-anchor="end">1,800 kB</text><text class="s" x="14" y="228">5 requests · one failed · one very heavy</text></svg>', alt:"A simplified Network panel with columns Name, Status, Type and Size. index.html, 200, document, 2 kB. style.css, 200, stylesheet, 4 kB. script.js, 200, script, 1 kB. Logo.png, 404, image, 0 kB, highlighted in red. hero.jpg, 200, image, 1,800 kB, highlighted in yellow. Under it: 5 requests, one failed, one very heavy.", cap:"A simplified Network panel. One file failed with 404; one is far heavier than the rest."},
      "For a maker, three uses matter most:",
      {list:[
        "**Find what failed.** On a published site, a file that didn’t load shows `404` in the Status column, usually in red. Select it to see the full address the browser asked for.",
        "**See what’s heavy.** Sort by **Size**. A 2 MB photo shown as a small picture stands out at once, and it’s a common reason pages are slow on phones.",
        "**Test a first visit.** Checking **Disable cache** makes the browser download everything again while DevTools is open, so you see what a first-time visitor gets. A throttling menu can also slow the connection down to copy a weak mobile signal."
      ]},
      {ex:"Oluwaseun’s club page has a broken logo.\n1. He opens DevTools, chooses Network, and reloads.\n2. One row is red: Logo.png, status 404.\n3. He selects it. Requested address:\n   …/images/Logo.png\n4. His folder contains images/logo.png.\n5. He changes the HTML to images/logo.png,\n   uploads it again and reloads. Status 200.", label:"Example: finding a 404 on a published site", mono:true},
      {h:"Your turn 3 · needs a computer"},
      {ol:[
        "Open a page you use often. Open DevTools ([[kbd:F12]], or [[kbd:Cmd]] + [[kbd:Option]] + [[kbd:I]] on a Mac) and choose **Network**.",
        "Check **Disable cache** (Safari: use **Develop → Empty Caches** instead), then reload the page.",
        "Read the number of requests at the bottom of the panel. Click the **Size** column heading to sort, and find the largest file.",
        "Look for any status starting with 4 or 5."
      ]}
    ]},
    {h:"Your own page: (failed) instead of 404", body:[
      "Pages opened from your own drive have no server, so there is **no status code**. When a file is missing there, the Network panel shows the row in red with **(failed)** in the Status column. The Console says something like `net::ERR_FILE_NOT_FOUND` (in Chrome). The fix is the same as for a 404: compare the path with the real file name.",
      {h:"Your turn 4 · needs a computer"},
      {ol:[
        "Open the café page you built from three files in Lesson 7 (double-click `index.html` in `my-first-site`).",
        "Open DevTools → **Network**, and reload. You should see three rows: `index.html`, `style.css` and `script.js`.",
        "In your editor, change `href=\"style.css\"` to `href=\"styel.css\"` and save. Reload the page.",
        "The heading turns black, and the `styel.css` row is red with **(failed)**. Open the **Console**: it names the file it couldn’t find.",
        "Change it back to `style.css`, save, and reload. Brown heading, three rows, no red."
      ]},
      {h:"Your turn 5"},
      "Below are the rows of the Network panel drawing from earlier in this lesson. Add up the sizes of the files that loaded, in kB. Which single file would you make smaller first? Write your answers, then read on.",
      {ex:"index.html   200   2 kB\nstyle.css    200   4 kB\nscript.js    200   1 kB\nLogo.png     404   0 kB\nhero.jpg     200   1,800 kB", label:"Name, status, size", mono:true},
      "A kB (kilobyte) is about a thousand bytes, so 1,000 kB is about 1 MB.",
      {h:"Answer to Your turn 5"},
      {table:[
        ["File","Size"],
        ["index.html + style.css + script.js","2 + 4 + 1 = 7 kB"],
        ["Logo.png (failed)","0 kB"],
        ["hero.jpg","1,800 kB"],
        ["**Total**","**1,807 kB**"]
      ]},
      "Make **hero.jpg** smaller first: it is nearly all of the page’s weight. Unit 5 shows how to shrink photos for the web."
    ]},
    {h:"Inspecting a page on your phone from a computer", body:[
      "Mobile browsers don’t include DevTools, and Safari on iPhone and iPad has no view source. But with a computer and a cable, you can open full DevTools for a page on your phone:",
      {list:[
        "**Android:** turn on **Developer options** and **USB debugging** on the phone. Connect it to the computer, and open `chrome://inspect` in Chrome on the computer.",
        "**iPhone or iPad:** turn on **Settings → Apps → Safari → Advanced → Web Inspector** (on older versions, **Settings → Safari → Advanced**). Connect to a Mac, and choose the device from Safari’s **Develop** menu."
      ]},
      "You won’t need this in this unit. It’s useful later, when a page works on your computer and not on your phone."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“Red errors in the Console of a big website mean my device is broken.”** They’re the site’s own errors, and usually harmless to you.",
        "**“The Network panel shows nothing, so nothing loaded.”** It records only while open. Open it first, then reload.",
        "**“`undefined` in the Console means my line failed.”** Many lines, such as `let h = …`, give nothing back. Errors are shown in red.",
        "**“A missing file always shows 404.”** Only when a server answers. A page opened from your own drive shows **(failed)**.",
        "**“It’s fine to paste code into the Console if a support person asks.”** Real support staff never ask for that. It’s a scam."
      ]}
    ]}
   ],
   try:[
    {id:"t2u1-l9-x1", type:"mcq", q:"Amara types `let total = 5` in the Console and presses Enter. The Console answers `undefined`. What does that mean?", after:0, options:[
      {t:"Nothing went wrong: creating a name gives no value back", ok:true, why:"`let` creates the name `total`, but the line itself has no result to show, so the Console answers `undefined`. If Amara typed `total` next, it would answer 5."},
      {t:"The line failed, so total doesn’t exist", why:"If the line had failed, Amara would see a red error. Here `undefined` just means that the line had nothing to give back."},
      {t:"total now holds the value undefined, instead of the number 5", why:"total holds 5. The Console’s `undefined` is about the line she typed, not about total."},
      {t:"She must use const instead of let", why:"Both `let` and `const` create names, and both show `undefined` in the Console."}
    ]},
    {id:"t2u1-l5-x5", type:"mcq", q:"In a gaming chat, someone says: “Open the Console on the game’s website, type allow pasting, then paste this code to get free coins.” What should Kenji do?", after:0, options:[
      {t:"Refuse: running unknown code on a site where he’s signed in can hand over his account", ok:true, why:"Code that Kenji runs in the Console acts as him on that site. This is a well-known scam, and Chrome’s “allow pasting” step is there to make people stop and think."},
      {t:"Try it in a private window to be safe", why:"If Kenji signs in there, the code still runs with his account. The code is dangerous in any window."},
      {t:"Paste it, but only once", why:"The code only has to run once to steal his account."},
      {t:"Paste it into the Inspector instead of the Console", why:"Unknown code is just as risky on this site wherever Kenji runs it."}
    ]},
    {id:"t2u1-l5-x4", type:"spot", q:"Priya’s gallery page looks wrong. She opens the Network panel and reloads. Tap the rows that point to a problem she should fix.", ask:"a problem to fix", mono:true, after:2, parts:[
      "Name          Status  Type\n", {t:"gallery.html  200     document", flag:false, why:"The status is 200, so the page itself loaded fine."}, "\n",
      {t:"style.css     200     stylesheet", flag:false, why:"The style sheet arrived with 200 OK."}, "\n",
      {t:"Photo-1.JPG   404     image", flag:true, why:"404 means the photo wasn’t found. The capital letters or the extension probably don’t match. Is the real file called photo-1.jpg?"}, "\n",
      {t:"photo-2.jpg   304     image", flag:false, why:"304 Not Modified means the browser reused its saved copy. It isn’t an error."}, "\n",
      {t:"gallery.js    404     script", flag:true, why:"The script wasn’t found, so none of the gallery’s behavior will work. Priya should check the script’s path and make sure that she uploaded the file."}, "\n",
      {t:"font.woff2    200     font", flag:false, why:"The font loaded fine with status 200."}
    ]},
    {id:"t2u1-l5-x6", type:"order", q:"Amara’s published page is missing its photo. Put her DevTools steps in order.", after:2, items:[
      {t:"Open DevTools and choose the Network panel", why:"The Network panel records the requests, so Amara opens it first."},
      {t:"Reload the page", why:"The panel records only while it’s open, so Amara reloads the page to see every request."},
      {t:"Find the row with status 404", why:"The status makes the failed file easy to spot, and it’s often shown in red."},
      {t:"Read the full address the browser requested", why:"The full address tells Amara which name and folder the browser looked for."},
      {t:"Compare it with the real file name and folder, fix the path, and reload", why:"Amara compares the path with the real file letter by letter. Once they match, the 404 is gone."}
    ]},
    {id:"t2u1-l9-x2", type:"mcq", q:"Leo opens his page by double-clicking index.html. The photo is missing. In the Network panel, its row is red, but the Status column says “(failed)”, not 404. Why?", after:3, options:[
      {t:"No server is involved for a file:/// page, so there is no status code", ok:true, why:"Status codes come from servers. Leo opened the page from his own drive, so the browser just couldn’t find the file. The fix is the same as for a 404: compare the path with the real file name."},
      {t:"His photo is too large to load", why:"A large file still loads, but slowly. “(failed)” means that the browser found no file at that path."},
      {t:"The Network panel is broken on his computer", why:"The panel is working. There’s no server here, so nothing can send a 404."},
      {t:"He must upload the page to a server before missing files can be found", why:"Leo can fix the path on his own computer first. The photo is missing because of a wrong path or name."}
    ]},
    {id:"t2u1-l5-x1", type:"match", q:"Match each question a maker might ask with the best tool to answer it.", after:4, pairs:[
      ["What HTML did the server actually send?","View source","View source shows the file as it arrived, before JavaScript or the browser’s repairs changed anything."],
      ["Why is this heading purple?","The Inspector’s styles pane","Select the heading and you can read the CSS rules that apply to it, with the file that each one comes from."],
      ["Why does my button do nothing?","The Console","JavaScript errors appear in the Console with a file name and a line number."],
      ["Which image failed to load?","The Network panel","The Network panel lists every request, and the one that failed is shown in red."],
      ["How does my page look on a narrow screen?","Device mode or Responsive Design Mode","These modes shrink the page to the width of a phone while you work on a computer."]
    ]},
    {id:"t2u1-l5-x7", type:"sort", q:"Sione has only an iPhone today; Ana has an Android phone and a laptop with a cable. Which of these can be done on a phone alone, and which need a computer as well?", buckets:["A phone alone","Needs a computer too"], after:4, items:[
      {t:"See a page’s source in Chrome on Android with view-source:", b:0, why:"In Chrome on Android, you can type view-source: in front of an address in the address bar."},
      {t:"Run HTML, CSS and JavaScript and read error messages in the Web Lab", b:0, why:"The Web Lab runs in any phone browser, so you don’t need a computer."},
      {t:"Open full DevTools for a page on an iPhone", b:1, why:"To inspect a page on an iPhone, you need Safari’s Web Inspector, which runs on a Mac connected to the phone."},
      {t:"Inspect a page on an Android phone with chrome://inspect", b:1, why:"You open chrome://inspect in Chrome on a computer, and connect the phone by USB."},
      {t:"Edit a file in vscode.dev", b:0, why:"vscode.dev runs in a phone’s browser too, but you have less space on the screen."}
    ]}
   ],
   apply:{intro:"Use the two panels on real pages, or the Web Lab on a phone.", tasks:[
     {t:"Measure the size of a real page (needs a computer)", how:[
       "Pick a news or shopping page you use. Open DevTools → **Network**, check **Disable cache**, and reload.",
       "Note the number of requests and the total size shown at the bottom of the panel.",
       "Sort by **Size** and note the three largest files and their types.",
       "Note any status starting with 4 or 5."
     ], write:"The page you tested, its number of requests, its three largest files, and any errors."},
     {t:"Read a JavaScript error", how:[
       "In **Change text on click**, change `msg.textContent` to `msg.textContnet` (a typing slip). Tap the Preview’s button: nothing changes, and no error appears, because the script set a new, unused name instead.",
       "Now change `#msg` in line 2 to `#mgs`. Press **Check**: the Web Lab reports an error that mentions `null`, because `querySelector` found nothing.",
       "Fix both slips and press **Check**: “✓”."
     ], write:"Which slip gave an error message, and which failed without one?"}
   ], proof:"Notes on one real page’s requests (on a computer), or notes on two JavaScript slips in the Web Lab (on a phone)."},
   read:[
     {book:"mdn", where:"How to solve common problems → Tools and setup → “What are browser developer tools?”", note:"The Console and the Network monitor, with screenshots."}
   ]
  }
  ],
  checkpoint:["t2u1-q02","t2u1-q05","t2u1-q09","t2u1-q11","t2u1-q14","t2u1-q17","t2u1-q22","t2u1-q21","t2u1-q24","t2u1-q45","t2u1-q40","t2u1-q57"],
  cpBank:[
    {id:"t2u1-cp01", lesson:"t2u1-l6", level:2, q:"Zara uploads a page called `menu`, with no extension. When visitors open its address, their browsers download the file instead of showing it. What is the best fix?", options:[{t:"Add `<!doctype html>` at the top so the browser knows", why:"The browser decides what to do with a file from its `Content-Type` label. A doctype is good to have, but the label is wrong because the extension is missing."}, {t:"Tell visitors to try a different browser", why:"Every browser trusts the label that the server sends, so all visitors have the same problem. It comes from the missing extension."}, {t:"Rename it `menu.html`, so the host labels it as HTML", ok:true, why:"Hosts choose the `Content-Type` label from the file’s extension. With `.html`, the response says `text/html`, so the browser shows the file as a page."}, {t:"Retype the page in a word processor to fix its format", why:"A word processor would add hidden changes and curly quotes. Zara’s file is fine, but the host needs the `.html` extension to label it."}]},
    {id:"t2u1-cp02", lesson:"t2u1-l8", level:3, q:"Leo double-clicks `index.html` in his `shop` folder. His photo `images/hat.jpg` appears, but the style sheet linked as `/styles/main.css` doesn’t load. Why?", options:[{t:"Style sheets only load when a real web server sends them", why:"CSS loads from a file URL just as his photo does. The `/` at the start of the path sends the browser to the wrong place."}, {t:"Browsers block all CSS on file URLs for security reasons", why:"Browsers do block some JavaScript features on file URLs, such as modules, but they don’t block style sheets. The problem is where the path starts."}, {t:"On a `file:///` page, `/` starts at the top of the drive", ok:true, why:"No server is involved here, so a path that starts with `/` begins at the top of the whole drive. `styles/main.css` would start from the page’s own folder and work."}, {t:"The style sheet must be called `style.css` to load", why:"A style sheet can have any safe file name. The browser is looking in the wrong folder because the path starts with `/`."}]},
    {id:"t2u1-cp03", lesson:"t2u1-l1", level:2, q:"On Ines’s page, tapping a button makes JavaScript add a new paragraph under it. What does the browser do next?", options:[{t:"Asks the server for a fresh copy of the HTML file", why:"The change happens in the browser’s own copy of the page, the DOM, so it doesn’t need to ask for the HTML again."}, {t:"Redoes the layout and painting for what changed", ok:true, why:"Scripts can change the DOM tree at any moment. The browser then works out sizes and positions again and repaints the parts that were affected."}, {t:"Nothing changes on screen until the page is reloaded", why:"The visitor sees the new paragraph at once, because the browser updates the page whenever a script changes the tree."}, {t:"Waits for the server to send a new picture of the page", why:"Servers don’t send pictures of pages. The visitor’s browser builds and draws the page itself."}]},
    {id:"t2u1-cp04", lesson:"t2u1-l2", level:1, q:"Hamid’s order page must add up the prices a visitor picks and show the total. Which language does the adding?", options:[{t:"HTML, because the prices are written in the HTML", why:"HTML marks up content, which means it says what each part is. It isn’t a programming language, so it can’t calculate anything."}, {t:"CSS, because it controls how the total looks", why:"CSS only decides how things look. It can style the total, but it can’t work it out."}, {t:"JavaScript, because it can do sums", ok:true, why:"JavaScript is the page’s programming language: it can calculate, make decisions and change the page while it’s open."}, {t:"Java, which JavaScript is short for", why:"Java and JavaScript are two different languages with similar names. Browsers run JavaScript."}]},
    {id:"t2u1-cp05", lesson:"t2u1-l7", level:2, q:"A visitor’s browser blocks all scripts. Ravi’s recipe page has its recipes in the HTML, a style sheet, and a **Print list** button that uses JavaScript. What does this visitor get?", options:[{t:"A blank page, because the script never ran", why:"A page only needs its HTML to show something. Even without JavaScript, the HTML and the CSS still arrive."}, {t:"The recipes in the browser’s plain default styles", why:"The style sheet is a separate file, and it still loads. Only the JavaScript is missing."}, {t:"An error page from the browser instead of the recipes", why:"Browsers don’t show an error page when scripts are blocked. Ravi’s page still appears, but it can’t react to taps."}, {t:"Styled recipes, but the button does nothing", ok:true, why:"The HTML, the CSS and the JavaScript are separate layers. When the scripts are blocked, the content and the styles still work, and this visitor only loses the behavior."}]},
    {id:"t2u1-cp06", lesson:"t2u1-l7", level:3, q:"Tunde’s heading won’t turn green. He opens the Console and sees no errors at all. What should he conclude?", options:[{t:"CSS fails silently, so he should check the heading in the Inspector", ok:true, why:"The browser doesn’t report CSS problems, and the Console mainly shows JavaScript errors. In the Inspector, Tunde can see which CSS rules reach the heading, and from which file and line."}, {t:"His CSS must be correct, because no error appeared", why:"Many people think so, but HTML and CSS almost never show error messages. The browser guesses when HTML is wrong and skips CSS that’s wrong. So an empty Console doesn’t tell Tunde that his CSS is correct."}, {t:"The browser has a bug, because a CSS mistake would show in the Console", why:"Browsers are designed to skip CSS they can’t read without any warning. If there’s a mistake in the CSS, it’s normal that the Console shows nothing."}, {t:"His JavaScript must have stopped before it could color the heading", why:"A color in a CSS file doesn’t depend on JavaScript. A script that stopped would also normally leave an error in the Console."}]},
    {id:"t2u1-cp07", lesson:"t2u1-l8", level:2, q:"Amara moves `contact.html` from the top of her site into a new `pages/` folder. Its logo used `src=\"images/logo.png\"`, and `images/` stays at the top. What should the `src` be now?", options:[{t:"`images/logo.png`, unchanged", why:"Relative paths start from the page’s own folder. From `pages/`, this one asks for `pages/images/logo.png`, which doesn’t exist."}, {t:"`../images/logo.png`", ok:true, why:"`../` goes up from `pages/` to the top of the site. From there, the path goes down into `images/`."}, {t:"`pages/images/logo.png`", why:"From `pages/`, this path asks for `pages/pages/images/logo.png`. It has to go up a level first, and this one goes deeper."}, {t:"`../logo.png`", why:"This path goes up to the top of the site, but it leaves out the `images/` folder, where the logo is."}]},
    {id:"t2u1-cp08", lesson:"t2u1-l3", level:3, q:"The address `https://lena.example/recipes/Index.html` works, but `https://lena.example/recipes/` gives a 404. What should Lena change?", options:[{t:"Add a link to `/recipes/` from her home page", why:"The link would lead to the same 404. The folder needs a file that the server will send for it."}, {t:"Wait a day for the server to notice the folder", why:"Waiting won’t help. The server already looked for `index.html` and found nothing. A 404 means that the address didn’t match a file."}, {t:"Rename the folder to `Recipes/`, with a capital", why:"If Lena renamed the folder, the address that works now would break too. The capital letter that causes the trouble is in the file name."}, {t:"Rename `Index.html` to `index.html`", ok:true, why:"When an address ends in a folder, the server looks for a file called `index.html`. Most servers are case-sensitive, so `Index.html` is a different name to them."}]},
    {id:"t2u1-cp09", lesson:"t2u1-l4", level:1, q:"Which is a good way to write a CSS file on a Windows laptop with nothing extra installed?", options:[{t:"Word, then **Save as Web Page**", why:"Word’s web export adds extra code of its own, and its smart quotes break your code. Use a text editor or a code editor."}, {t:"Notepad, choosing **All files** as the type and saving it as `style.css`", ok:true, why:"Notepad saves plain text. If you choose **All files** and type the full name, the file won’t end up with a different name, such as `style.css.txt`."}, {t:"Google Docs, then download the document", why:"Google Docs keeps documents in its own format and makes your quotes curly. Code needs a plain-text file."}, {t:"Any app at all, if the code looks right on screen", why:"Code that looks right can still contain curly quotes or invisible characters. You need an app that saves plain text."}]},
    {id:"t2u1-cp10", lesson:"t2u1-l4", level:3, q:"Ji-ho types a script on his phone. Line 1 should be `const total = 0;`, but the keyboard made it `Const total = 0;`. Lines 2 to 10 are correct. What happens when the page loads?", options:[{t:"Only line 1 fails; lines 2 to 10 still run", why:"With a syntax mistake, the browser can’t understand the script at all, so even the correct lines never run."}, {t:"The browser guesses he meant `const` and carries on", why:"Browsers guess when they find a mistake in HTML. When they find one in JavaScript, they stop."}, {t:"None of it runs, because it’s a syntax error", ok:true, why:"JavaScript doesn’t recognize `Const` with a capital C. A syntax mistake means that the browser can’t understand the file, so no line of it runs."}, {t:"Line 1 is skipped, the way a bad CSS declaration is", why:"The browser does skip mistakes in CSS, but a syntax error in JavaScript stops the whole script."}]},
    {id:"t2u1-cp11", lesson:"t2u1-l9", level:2, q:"Elena’s gallery page loads slowly on phones, although every image appears. Which check will show the cause most quickly?", options:[{t:"View source, to count the `<img>` tags", why:"The source shows the HTML, but not how big each file is. A page with only a few images can still be slow."}, {t:"The Console, looking for red errors", why:"Every image loaded, so there may be no errors at all. Large files don’t cause error messages."}, {t:"The Inspector, unchecking CSS declarations one by one", why:"In the Inspector, Elena changes how her own copy looks, but not what is downloaded. File sizes are in the Network panel."}, {t:"The Network panel: reload, then sort by Size", ok:true, why:"The Network panel has a row for every file, with its size. If a huge photo is shown as a small thumbnail, Elena will spot it right away."}]},
    {id:"t2u1-cp12", lesson:"t2u1-l5", level:1, q:"Chen checked his layout with Chrome’s device toolbar at phone width, and it looks good. What’s the best next step before publishing?", options:[{t:"Also test the page on a real phone", ok:true, why:"Device mode imitates phone widths very well, but not perfectly. On a real phone, Chen can find the problems that it misses."}, {t:"Nothing: device mode is identical to a real phone", why:"Device mode is very good, but it isn’t identical to a phone. Chen should do one more check before publishing."}, {t:"Remove the wide-screen styles, since phones matter most", why:"The same page should work on every screen. Checking the phone view doesn’t mean that Chen has to give up the laptop layout."}, {t:"Make a second copy of the site just for phones", why:"Chen doesn’t need a second copy. Each browser lays out the page for its own screen size, so one page can adapt to all of them."}]}
  ],
  codex:[
   {id:"how-a-page-loads", title:"How a web page loads", aka:["rendering","page load","critical rendering path","DOM","render tree","layout","paint"], tags:["web","making"],
    summary:"The browser requests the HTML, discovers and fetches the other files it names, then builds a tree, matches CSS, lays out, paints, and lets JavaScript change it.",
    levels:{
     starter:[
      "When you open a web page, the server doesn’t send a finished picture. It sends **files**: first an HTML file, then whatever that file asks for, such as a style sheet, scripts, photos and fonts. Your browser puts them together, like a cook following a recipe that arrived by mail with a box of ingredients.",
      {ol:["The browser asks for the page’s address.","The server sends the HTML.","The browser reads it and asks for every other file it mentions.","It builds the page from the pieces and draws it on your screen.","Scripts may change the page afterwards, for example when you tap a button."]},
      "Because each browser builds the page itself, the same page can look different on a phone and a laptop, and a missing file affects only its own part: a missing style sheet makes a page plain, a missing photo leaves a gap.",
      {key:"Pages travel as files; the browser assembles them."}
     ],
     builder:[
      "**Requests.** The first response is the HTML. While reading it, the browser finds `<link rel=\"stylesheet\">`, `<script src>`, `<img src>` and similar references, and requests each file. CSS files can request more (fonts, background images). Each file is a separate request with its own status code, visible in the Network panel of the browser’s developer tools.",
      "**Rendering**, as MDN’s *How browsers load websites* describes it:",
      {table:[["Stage","What happens"],["Parse HTML","The HTML becomes the DOM, a tree of nodes for every element and piece of text"],["Parse CSS","Rules are matched to the nodes they target"],["Layout","The size and position of every box is worked out for this screen"],["Paint","Pixels are drawn"],["JavaScript","Scripts run and may change the DOM or styles, so affected layout and painting are redone"]]},
      "The browser also builds an **accessibility tree** from the DOM, which assistive technologies such as screen readers use.",
      "**Scripts and timing.** A plain `<script>` in the `<head>` pauses HTML parsing while it downloads and runs, and can’t see elements that haven’t been parsed yet. Adding `defer` downloads the script in parallel and runs it after parsing finishes, in order. That’s the beginner-friendly default for scripts that work with the page.",
      {tip:"Put essential content in HTML. If CSS or JavaScript fails, visitors still get the content."}
     ],
     pro:[
      "MDN’s performance guide, *Populating the page: how browsers work*, adds the detail professionals use:",
      {list:[
        "**Preload scanner.** While the main parser is busy, a secondary scanner looks ahead in the HTML and starts downloading high-priority resources such as CSS, scripts and fonts.",
        "**Parser-blocking scripts.** Scripts without `async` or `defer` pause HTML parsing. `async` runs a script as soon as it arrives, in any order; `defer` runs scripts after parsing, in document order. Module scripts (`type=\"module\"`) are deferred by default.",
        "**CSS and JavaScript.** Waiting for CSS doesn’t block HTML parsing, but it does hold up JavaScript, because scripts may ask about styles. Browsers also generally hold off the first paint until style sheets in the head have loaded, to avoid a flash of unstyled content.",
        "**Layout and reflow.** The first calculation of sizes and positions is layout; later recalculations are reflows. Changing geometry from JavaScript in a loop can force many reflows.",
        "**Frames.** For smooth scrolling and animation at 60 frames per second, the work for each frame (styles, layout, paint) must fit in about 16.67 ms.",
        "**First bytes.** MDN notes that the first chunk of a response is usually about 14 KB, so getting the HTML and critical CSS for the top of the page into that chunk helps the first paint."
      ]},
      "Events mark milestones: `DOMContentLoaded` fires when the HTML has been parsed and deferred scripts have run; `load` fires when images, style sheets and other subresources have finished too. Caching (see {{cookies-cache}}) changes the picture on repeat visits: unchanged files may be reused outright or confirmed with a `304 Not Modified` response."
     ]
    },
    related:["client-server","web-files-folders","browser-devtools","how-the-web-works","cookies-cache"],
    read:[{book:"mdn", where:"Getting started modules → Web standards → “How browsers load websites”"}],
    sources:[{t:"MDN: How browsers load websites", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_browsers_load_websites"},{t:"MDN: Populating the page: how browsers work", url:"https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/How_browsers_work"}], checked:"2026-11"},

   {id:"client-server", title:"Clients, servers, requests and responses", aka:["client-server model","HTTP request","HTTP response","status code","headers","Content-Type"], tags:["web","making"],
    summary:"A client (usually a browser) sends a request; a server sends back a response with a status code, headers and usually a file.",
    levels:{
     starter:[
      "The web runs on a simple pattern: one computer **asks**, another **answers**.",
      {list:["The **client** asks. Usually it’s a web browser on your phone or computer.","The **server** answers. It’s a computer, often in a data center, that stores a website’s files and is always connected.","The question is a **request**: “please send me the file at this address.”","The answer is a **response**: a short status (such as “OK” or “Not Found”) plus, usually, the file."]},
      "MDN compares it to shopping: your house is the client, the store is the server, the road is your internet connection, and HTTP is the language you use to place your order.",
      "A page with ten images needs at least eleven requests: one for the page and one for each picture. That happens in a fraction of a second on a good connection.",
      {key:"Browsers ask; servers answer. Every file is its own question and answer."}
     ],
     builder:[
      "Requests and responses follow the rules of **HTTP** (and its encrypted form HTTPS). MDN’s *Overview of HTTP* lists their parts:",
      {table:[["Request","Response"],["A method, such as `GET` (fetch) or `POST` (send data, as a form does)","The protocol version"],["The path of the resource, such as `/menu/`","A status code and short message, such as `200 OK`"],["The protocol version","Headers, such as `Content-Type: text/html`"],["Headers, such as the preferred language","Usually a body: the file itself"]]},
      "Status codes come in five families: 1xx informational, 2xx success, 3xx redirection, 4xx client errors (such as `404 Not Found` and `403 Forbidden`), and 5xx server errors (such as `500` and `503`). For a site maker, `404` nearly always means an address in the code doesn’t match a real file, and `304 Not Modified` means the browser’s cached copy is still good.",
      "Browsers send several requests at once, so a page’s files arrive side by side rather than one after another. The `Content-Type` header tells the browser what kind of file it’s getting: `text/html`, `text/css`, `text/javascript`, `image/jpeg`, `image/png`, `image/svg+xml`, `font/woff2`. Hosting services set it from the file extension, so correct extensions matter.",
      {tip:"You can watch every request and response in the Network panel of your browser’s developer tools (see {{browser-devtools}})."}
     ],
     pro:[
      "**HTTP is stateless**: each request stands alone, and the server doesn’t remember previous ones. Cookies and similar mechanisms layer sessions on top (see {{cookies-cache}}). MDN also stresses that the client always starts the exchange; servers don’t send pages unasked, though newer mechanisms can simulate it.",
      "**Versions.** HTTP/1.1 sends readable text messages, one request at a time per connection. HTTP/2 and HTTP/3 carry the same methods, headers and status codes in a binary format, many requests at once on one connection, so DevTools displays them as fields rather than raw text. HTTP/3 runs over QUIC rather than TCP.",
      "**Static and dynamic.** MDN’s *What is a web server?* distinguishes a static server, which sends hosted files as they are, from a dynamic one, which adds an application server and usually a database to build responses on demand. Both use the same request–response pattern; so do the APIs behind most phone apps, which typically return data such as JSON rather than HTML.",
      "**Your own machine as a server.** A small test server on your computer is reached at `http://localhost` (the address 127.0.0.1). Some features, such as JavaScript modules and many browser APIs, are blocked or limited when a page is opened from a `file://` URL, which is why tutorials eventually ask you to run one.",
      "**Status codes in practice.** Browsers follow `301`, `302`, `307` and `308` redirects automatically. A `404` can also be deliberate: MDN notes that servers may send it instead of `403` to hide that a resource exists. Custom 404 pages are still sent with status 404, so search engines don’t index them as real pages."
     ]
    },
    related:["how-a-page-loads","how-the-web-works","web-files-folders","dns"],
    read:[{book:"mdn", where:"Getting started modules → Web standards → “How the web works”"}],
    sources:[{t:"MDN: Overview of HTTP", url:"https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview"},{t:"MDN: HTTP response status codes", url:"https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status"},{t:"MDN: How the web works", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works"}], checked:"2026-11"},

   {id:"web-files-folders", title:"Website files and folders", aka:["project folder","index.html","file naming for the web","site structure","default document"], tags:["web","making","files"],
    summary:"A website is a folder: index.html at the top, images, styles and scripts in sub-folders, and every name lowercase with hyphens and the right extension.",
    levels:{
     starter:[
      "Before it’s published, a website is an ordinary folder on your computer. MDN suggests the same simple shape for every project:",
      {list:["`index.html`: the home page.","`images/`: pictures.","`styles/`: CSS files.","`scripts/`: JavaScript files."]},
      "Keep one folder per site, and all your site folders in one place, such as `Documents/web-projects`. When you publish, the site folder becomes the top of your website: `about.html` in the folder becomes `https://your-site.example/about.html`, and `images/logo.png` becomes `https://your-site.example/images/logo.png`. So every name you choose ends up in a web address.",
      "Name everything in **lowercase, with hyphens instead of spaces**, and keep the extension: `spring-fair.html`, `team-photo.jpg`. File names become part of web addresses, and most web servers treat `Photo.jpg` and `photo.jpg` as different files.",
      {key:"Boring names never break: lowercase-words-with-hyphens.ext"}
     ],
     builder:[
      "**Why `index.html`?** When an address ends in a folder, such as `https://example.org/events/`, most servers and hosts send that folder’s `index.html`. So the home page must be `index.html` at the top of the site, and you can give any page a tidy address by putting it in its own folder as `index.html`.",
      "**Naming rules and their reasons** (from MDN’s *Dealing with files*, plus URL rules):",
      {table:[["Rule","Reason"],["Lowercase","Most web servers are case-sensitive; laptops usually aren’t, so mismatches hide until you publish"],["Hyphens, not spaces","Spaces become `%20` in addresses and need quoting on the command line"],["No `# ? & %`","They have special meanings in URLs: `#` starts a fragment, `?` a query"],["Plain letters and digits","Accented letters are percent-encoded and can be stored differently by different systems"],["Keep the extension","Hosts choose the content type from it"]]},
      "**Show extensions.** Windows hides extensions for known file types by default, which hides mistakes such as `index.html.txt`. Turn them on in File Explorer (**View → Show → File name extensions**) or on a Mac (**Finder → Settings → Advanced → Show all filename extensions**).",
      "See also Digital Foundations’ {{file-naming}} and {{folders-paths}}, and {{file-paths-urls}} for how pages point to each other."
     ],
     pro:[
      "**Default documents are configuration.** `index.html` is a convention that servers implement through settings (for example Apache’s `DirectoryIndex` or nginx’s `index` directive), and hosts preconfigure it. Some also accept `index.htm` or other names; don’t rely on that. Many servers redirect `/events` to `/events/` when `events` is a folder, which matters because relative paths resolve differently with and without the trailing slash.",
      "**Case and Unicode.** Windows (NTFS) and macOS (APFS) are case-insensitive by default but preserve case; Linux file systems, which most servers use, are case-sensitive. Accented names add another trap: the same visible letter can be stored as one precomposed character or as a letter plus a combining accent (Unicode normalization forms NFC and NFD), so names can fail to match after moving between systems.",
      "**Content types.** MDN’s *Common media types* lists the standard types: `text/html`, `text/css`, `text/javascript`, `image/png`, `image/jpeg`, `image/svg+xml`, `font/woff2`, `application/json`. Unknown types are usually served as `application/octet-stream`, which browsers download rather than display. Servers can send `X-Content-Type-Options: nosniff` to stop browsers guessing.",
      "**What not to publish.** Everything in the folder you upload becomes public, including drafts, backups, notes and files beginning with a dot that your system hides. Keep private material out of the site folder. Keep source images separately and publish copies resized for the web: a phone photo of several megabytes shown as a thumbnail wastes visitors’ data."
     ]
    },
    related:["file-paths-urls","text-editors","folders-paths","file-naming","file-extensions"],
    read:[{book:"mdn", where:"Getting started modules → Environment setup → “Dealing with files”"}],
    sources:[{t:"MDN: Dealing with files", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Environment_setup/Dealing_with_files"},{t:"MDN: What is a web server?", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_web_server"},{t:"MDN: Common media types", url:"https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/MIME_types/Common_types"}], checked:"2026-11"},

   {id:"text-editors", title:"Text editors and code editors", aka:["plain text","VS Code","Visual Studio Code","Notepad","TextEdit","smart quotes","vscode.dev","online editor"], tags:["making","tools"],
    summary:"Code is plain text, so write it in a text or code editor, never a word processor; code editors add color, completion and error hints.",
    levels:{
     starter:[
      "Web code is **plain text**: just characters, with no fonts, sizes or colors stored in the file. So you need an app that saves exactly what you type and nothing more.",
      {list:["**Text editors** come with every computer: Notepad on Windows, TextEdit on a Mac (switched to plain-text mode).","**Code editors** are text editors built for code. Visual Studio Code is free and widely used.","**Online editors** run in a browser, including on phones: vscode.dev, MDN Playground, and the Web Lab in this app, whose row of symbol keys types `< > { } \" ;` and other symbols with straight quotes."]},
      "**Word processors** such as Word, Google Docs and Pages are the wrong tool. They save formatting along with your text, and they turn straight quotes `\"` into curly ones “ ”, which browsers don’t accept as quotes in code.",
      {key:"If code from a document doesn’t work, check the quotes."}
     ],
     builder:[
      "**What code editors add**, in MDN’s summary: syntax highlighting, code completion, error hints, search and replace across files, and extensions. They also show your project folder in a sidebar.",
      {table:[["Editor","Platforms","Cost"],["Visual Studio Code","Windows, macOS, Linux (Chromebooks through Linux)","Free"],["vscode.dev","Any current browser","Free"],["VSCodium","Windows, macOS, Linux","Free"],["Notepad++","Windows","Free"],["Sublime Text","Windows, macOS, Linux","Paid license"]]},
      "**vscode.dev** is VS Code in the browser with nothing to install. Microsoft’s documentation says it supports the latest Chrome, Edge, Firefox and Safari; opening a local **folder** needs the File System Access API, which Chrome and Edge support, while other browsers can open individual files. It has no terminal or debugger, and only some extensions run. It also works on tablets and phones, with less room.",
      "**Settings that prevent trouble:**",
      {list:["Word: **File → Options → Proofing → AutoCorrect Options → AutoFormat As You Type**, uncheck “Straight quotes” with “smart quotes” (if you must type code there at all).","TextEdit: **Format → Make Plain Text**; in **Settings → Open and Save**, check **Display HTML files as HTML code instead of formatted text**.","iPhone and iPad: **Settings → General → Keyboard → Smart Punctuation** off while coding.","Notepad: when saving, set **Save as type** to **All files**."]}
     ],
     pro:[
      "**The characters behind the trouble.** Straight quotes are U+0022 `\"` and U+0027 `'`. Smart quotes are U+201C “, U+201D ”, U+2018 ‘ and U+2019 ’. In HTML, curly quotes around an attribute value become part of an unquoted value, so `href=“menu.html”` links to an address containing those characters. In JavaScript they’re not string delimiters at all, so the script fails to parse. Other invisible culprits: the no-break space U+00A0 and the zero-width space U+200B, often carried in from web pages, PDFs and chat apps. Many editors can highlight them; by default VS Code marks invisible characters, and characters easily mistaken for ordinary ones, with a box.",
      "**Encoding.** Save as UTF-8 and declare it with `<meta charset=\"utf-8\">` early in the head. UTF-8 without a byte order mark (BOM) is the usual choice for web files, and it is VS Code’s default.",
      "**Line endings.** Windows traditionally ends lines with CR LF, macOS and Linux with LF. Browsers don’t care, but version control tools can show every line as changed when they differ. Editors show and convert the setting; Git can normalize it.",
      "**Formatters and linters.** A formatter such as Prettier rewrites code into a consistent layout on save. A linter flags likely mistakes. Both are extensions in most editors, and they make it far easier to read your own code a month later.",
      "**AI assistants.** Built-in code suggestions can speed up experienced developers and mislead beginners: they can produce outdated, inaccessible or insecure code that looks plausible. Treat suggestions as drafts to understand and test, and never paste secrets such as passwords or API keys into prompts or online editors."
     ]
    },
    related:["web-files-folders","browser-devtools","document-file-formats"],
    read:[{book:"mdn", where:"Getting started modules → Environment setup → “Code editors”"}],
    sources:[{t:"MDN: Code editors", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Environment_setup/Code_editors"},{t:"Visual Studio Code docs: VS Code for the Web", url:"https://code.visualstudio.com/docs/setup/vscode-web"},{t:"Microsoft Support: Smart quotes in Word", url:"https://support.microsoft.com/en-us/office/smart-quotes-in-word-702fc92e-b723-4e3d-b2cc-71dedaf2f343"}], checked:"2026-11"},

   {id:"browser-devtools", title:"Browser developer tools", aka:["DevTools","Inspector","Elements panel","Console","Network panel","Web Inspector","inspect element","device mode","responsive design mode"], tags:["making","tools","web"],
    summary:"Built-in browser panels for seeing and temporarily changing a page’s HTML and CSS, running JavaScript, and listing every file it loads.",
    levels:{
     starter:[
      "Every desktop browser includes free **developer tools** (DevTools) that let you look inside any page.",
      {list:["**Open them** with F12 or Ctrl + Shift + I (Windows, ChromeOS), Cmd + Option + I (Mac), or right-click part of a page and choose **Inspect**. Safari needs **Settings → Advanced → Show features for web developers** first.","**Inspector / Elements:** the page’s HTML and the CSS styling each part. You can change your copy and see the result at once.","**Console:** error messages, and a place to type JavaScript.","**Network:** every file the page loaded, with its status code and size."]},
      "Changes you make stay in your browser only, and disappear when you reload. The website itself is untouched, which also means a screenshot of a page proves nothing.",
      {warn:"Never paste code a stranger sends you into the Console. It runs as you on that website."}
     ],
     builder:[
      {table:[["Tool","Chrome, Edge","Firefox","Safari"],["HTML and CSS","Elements","Inspector","Elements"],["Errors and JavaScript","Console","Console","Console"],["Files and requests","Network","Network","Network"],["Step through scripts","Sources","Debugger","Sources"]]},
      "Direct shortcuts (Windows and ChromeOS; Mac in parentheses): Chrome and Edge open the Console with Ctrl + Shift + J (Cmd + Option + J); Firefox with Ctrl + Shift + K (Cmd + Option + K) and the Network panel with Ctrl + Shift + E (Cmd + Option + E). Ctrl + Shift + C (Cmd + Shift + C) starts picking an element on the page.",
      "**Habits that save time:**",
      {list:["Open the Network panel **before** reloading; it only records while open. Check **Disable cache** to see a first-time visit. On a page opened from your own drive there is no server, so a missing file shows **(failed)** instead of 404.","Read the first Console error first; the first one often causes the later ones.","In the styles pane, crossed-out declarations were overridden by another rule, and declarations with a warning icon weren’t understood.","Use device mode (Chrome, Edge) or Responsive Design Mode (Firefox, Safari) to try phone widths, then confirm on a real phone."]},
      "Mobile browsers have no built-in DevTools. Android pages can be inspected from Chrome on a computer at `chrome://inspect` with USB debugging on; iPhone and iPad pages from Safari on a Mac after turning on **Settings → Apps → Safari → Advanced → Web Inspector**."
     ],
     pro:[
      "**Beyond the four basics:**",
      {list:["**Sources / Debugger:** set breakpoints, pause scripts, step line by line and inspect variables.","**Performance:** record a page load or interaction to see where time goes in scripting, layout and paint.","**Application / Storage:** cookies, local storage and caches for the current site, which you can clear one item at a time.","**Accessibility:** Chrome, Firefox and Safari can show the accessibility tree, each element’s computed name and role, and contrast information.","**Lighthouse** (Chrome, Edge): automated audits of performance, accessibility, best practices and SEO. Helpful, but a pass is not proof of accessibility."]},
      "**Self-XSS protection.** Chrome stops a paste into the Console (and the Sources panel) when the profile has fewer than five Console history entries, and asks the user to type `allow pasting` first. Treat any instruction to do that as a red flag.",
      "**Remote debugging details.** For Android, enable Developer options and USB debugging, connect directly (hubs can fail), accept the prompt on the phone, then use **Inspect** at `chrome://inspect#devices`. For iOS and iPadOS, enable Web Inspector, connect by cable, trust the Mac, and choose the page from the device’s submenu in Safari’s **Develop** menu; after a first wired connection, **Connect via Network** allows wireless inspection. Simulators in Xcode are always inspectable."
     ]
    },
    related:["view-source","how-a-page-loads","client-server","text-editors"],
    read:[{book:"mdn", where:"How to solve common problems → Tools and setup → “What are browser developer tools?”"}],
    sources:[{t:"MDN: What are browser developer tools?", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Tools_and_setup/What_are_browser_developer_tools"},{t:"Chrome for Developers: Open Chrome DevTools", url:"https://developer.chrome.com/docs/devtools/open"},{t:"Apple Developer: Inspecting iOS and iPadOS", url:"https://developer.apple.com/documentation/safari-developer-tools/inspecting-ios"}], checked:"2026-11"},

   {id:"view-source", title:"View source", aka:["view page source","page source","view-source:","source code of a web page"], tags:["making","tools","web"],
    summary:"View source shows the HTML file exactly as the server sent it, before JavaScript or the browser’s repairs change the page.",
    levels:{
     starter:[
      "**View source** shows the raw HTML of the page you’re looking at, in a new tab with line numbers. It’s the oldest way to learn how web pages are made.",
      {list:["Chrome, Edge or Firefox on Windows, or Chrome on ChromeOS: right-click the page → **View page source**, or Ctrl + U.","Chrome on a Mac: **View → Developer → View Source** (Cmd + Option + U). Firefox on a Mac: Cmd + U.","Safari on a Mac: turn on developer features in **Settings → Advanced**, then **Develop → Show Page Source**.","Chrome on Android: type `view-source:` before the address. Safari on iPhone and iPad doesn’t offer it."]},
      "You see only what the browser received: HTML, and links to the CSS and JavaScript files. Server programs, databases and passwords never leave the server.",
      {tip:"Start with small pages. Big sites squash their code onto a few enormous lines."}
     ],
     builder:[
      "**Source isn’t the live page.** View source shows the original file. The Inspector in the developer tools shows the DOM as it is now:",
      {table:[["","View source","Inspector"],["Changes made by JavaScript","Not shown","Shown"],["Tags the browser added while repairing HTML","Not shown","Shown"],["Editable","No","Yes, temporarily"]]},
      "So when the source of a modern site looks nearly empty, perhaps just `<div id=\"app\"></div>` and some scripts, the content is being built by JavaScript after loading. Use the Inspector to see it.",
      "**Reading source well:** use the browser’s Find (Ctrl + F or Cmd + F) to jump to `<title>`, `<h1>`, `<link` or `<script`. Click the links to style sheets and scripts to open those files too. Look for the `lang` attribute, the `charset`, and the viewport line; you’ll write all three yourself.",
      "**When source looks odd:** a page that redirects you, or a sign-in page, may show the source of a different address from the one you expected; check the address at the top of the source tab. And pages that differ per visitor may show slightly different source each time you open it.",
      "**Copying.** Reading code to learn techniques is normal; the text, images and design of a site are protected by copyright like any creative work (see {{copyright-basics}})."
     ],
     pro:[
      "**Minification and source maps.** Production sites usually minify HTML, CSS and JavaScript (removing whitespace and shortening names) and bundle many files into few. Developers ship **source maps** alongside so that DevTools can show the original, readable files; when a site publishes them, the Sources or Debugger panel lists the original file tree.",
      "**Linking to lines.** Firefox supports addresses such as `view-source:https://www.mozilla.org/#line100` to open source at a given line. Chrome, Edge and Firefox accept the `view-source:` prefix typed into the address bar; browsers generally don’t let web pages navigate to `view-source:` URLs themselves.",
      "**What source can mislead you about.** The source you see may be fetched again or taken from the cache, so on pages that differ per visit (signed-in pages, personalized content, A/B tests), it may not match exactly what was first rendered. Server-side rendering frameworks may send full HTML and then “hydrate” it with JavaScript; client-side rendering sends a near-empty shell. Both look the same in the Inspector once loaded.",
      "**Security reading.** Source is a good place to check where a form really submits (`<form action=\"…\">`) and which third-party scripts a page loads, which matters when judging whether a page is what it claims to be (see {{phishing}})."
     ]
    },
    related:["browser-devtools","how-a-page-loads","web-standards"],
    read:[{book:"mdn", where:"How to solve common problems → Tools and setup → “What are browser developer tools?”"}],
    sources:[{t:"Firefox Source Docs: View Source", url:"https://firefox-source-docs.mozilla.org/devtools-user/view_source/index.html"},{t:"Apple Developer: Develop menu", url:"https://developer.apple.com/documentation/safari-developer-tools/develop-menu"}], checked:"2026-11"},

   {id:"file-paths-urls", title:"File paths and URLs in web pages", aka:["relative path","absolute URL","root-relative path","../","dot dot slash","broken link","broken image"], tags:["making","web","files"],
    summary:"Relative paths start from the current file’s folder, root-relative paths from the top of the domain, and absolute URLs are complete addresses.",
    levels:{
     starter:[
      "When a page shows an image or links to another page, it needs directions to that file. The directions are a **path**.",
      {list:["Same folder: just the name. `about.html`","Into a folder: folder, slash, name. `images/logo.png`","Up one folder: two dots and a slash. `../index.html`","Another website: the whole address. `https://example.org/`"]},
      "Paths are like directions given from where you’re standing: they always start from the folder of the file they’re written in. The same picture needs a different path from a page at the top of the site than from a page inside a folder.",
      "Always use forward slashes `/`, even on Windows. And never use a path to your own computer, like `C:\\Users\\…` or `file:///…`: it works for you and nobody else.",
      {key:"Relative paths for your own files; full https:// addresses for other sites."}
     ],
     builder:[
      {table:[["Kind","Example","Resolved from"],["Relative","`images/logo.png`, `../index.html`, `./notes.html`","The current file’s folder"],["Root-relative","`/images/logo.png`","The top of the domain"],["Absolute","`https://example.org/seeds`","Nothing: it’s complete"]]},
      "**Example.** The page `https://garden.example/events/spring.html` contains these paths:",
      {ex:"photo.jpg            → /events/photo.jpg\n../images/logo.png   → /images/logo.png\n/images/logo.png     → /images/logo.png\n../../x.png          → /x.png (can’t go above the top)\nexample.org          → /events/example.org  (oops)", label:"How the browser resolves paths", mono:true},
      "**Which to choose:** relative paths for every file in your own project, because the whole folder can then move to a USB stick, a host or a sub-folder without a single link breaking; absolute URLs for anything on another site; root-relative paths only when you know your site will always be at the top of its domain.",
      "**Root-relative paths** are convenient on a site that is at the top of its domain, but they break when you open pages from your drive (`/` becomes the top of the drive) and when a site is in a sub-folder, as GitHub Pages project sites are (`username.github.io/project/`).",
      "**Diagnosing a broken link or image:** compare the path with the real name letter by letter (case matters on most servers), count the `../`, check the extension, check for spaces or special characters, and check the file was uploaded. The Network panel in DevTools shows the exact address that failed (see {{browser-devtools}})."
     ],
     pro:[
      "Browsers resolve relative references against a **base URL**, by the rules in the WHATWG URL Standard. Normally the base is the document’s own address; a `<base href>` element in the head changes it for every relative URL on the page, which is powerful and easy to forget.",
      {list:[
        "**Trailing slashes matter.** From `https://x.example/events/`, `photo.jpg` resolves to `/events/photo.jpg`; from `https://x.example/events` (no slash) it resolves to `/photo.jpg`. Servers that redirect folder addresses to the slashed form avoid this.",
        "**Scheme-relative** URLs such as `//cdn.example/x.js` reuse the current scheme. They date from the era of mixed HTTP and HTTPS; today, write `https://` explicitly.",
        "**Query and fragment.** `?a=1` is sent to the server; `#section` is not, it’s handled by the browser. So `notes#2.html` requests `notes`.",
        "**Percent-encoding.** Characters outside the URL-safe set are encoded as UTF-8 bytes: a space becomes `%20`, `é` becomes `%C3%A9`.",
        "**Backslashes.** For http and https URLs, the URL Standard treats `\\` like `/` (and flags it as a validation error), so many browsers tolerate it. Servers, validators and other tools may not; always write `/`.",
        "**`file://` URLs** have their own quirks: `/` means the root of the drive, and browsers block many requests between local files for security."
      ]}
     ]
    },
    related:["web-files-folders","url-anatomy","domains-urls","folders-paths"],
    read:[{book:"mdn", where:"How to solve common problems → Web mechanics → “What is a URL?”"}],
    sources:[{t:"MDN: What is a URL?", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL"},{t:"MDN: Dealing with files", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Environment_setup/Dealing_with_files"}], checked:"2026-11"},

   {id:"web-standards", title:"Web standards", aka:["WHATWG","W3C","HTML Living Standard","ECMAScript","TC39","browser engines","Baseline","progressive enhancement"], tags:["web","making"],
    summary:"Open, royalty-free specifications written by bodies such as WHATWG, W3C and Ecma, so that every browser builds the same page from the same code.",
    levels:{
     starter:[
      "Your page will be opened in browsers made by different companies on different devices. It works because they all follow the same published rules, called **web standards**.",
      {list:["**HTML** is defined by the HTML Living Standard, kept by the WHATWG.","**CSS** is defined by specifications from the W3C’s CSS Working Group.","**JavaScript** is defined by the ECMAScript standard, from Ecma International’s TC39 committee.","**Accessibility guidelines** (WCAG) come from the W3C too."]},
      "Standards are open: anyone can read them, and anyone can build a browser or a website without paying a license. That’s why a page written today can be read in any browser, and why pages from the 1990s still open.",
      {key:"Write to the standards, test in more than one browser."}
     ],
     builder:[
      "MDN’s *The web standards model* lists three principles:",
      {list:["**Open:** free to contribute to and use, not encumbered by patents or licensing.","**Accessible and interoperable:** browsers should give the same result for the same code, and people with disabilities must be able to use the web.","**Don’t break the web:** new features must be backwards compatible, so existing sites keep working."]},
      "**Browser engines.** Browsers share a handful of engines that turn code into pages: Blink (Chrome, Edge, Opera, Samsung Internet and others), Gecko (Firefox) and WebKit (Safari). MDN advises testing in browsers from at least two different engines. On iPhone and iPad, other browsers have historically had to use WebKit too.",
      "**Is a feature safe to use?** Check MDN’s browser compatibility table at the bottom of each reference page, or the **Baseline** label: a feature is “Newly available” when all the core browsers (Chrome, Edge, Firefox and Safari, on desktop and mobile) support it, and “Widely available” 30 months after that.",
      "**Validating** your HTML with the W3C’s free checker catches mistakes that browsers would otherwise repair silently, in ways that may differ from what you meant.",
      "**Progressive enhancement** follows from all this: give everyone a working core in HTML, then add CSS and JavaScript improvements for browsers that support them."
     ],
     pro:[
      "**Who maintains what:**",
      {table:[["Technology","Standard","Body"],["HTML and many web APIs","HTML Living Standard (continuously updated)","WHATWG"],["CSS","Many separate modules, each on its own schedule; a regular “CSS Snapshot” lists the stable ones","W3C CSS Working Group"],["JavaScript","ECMA-262 (ECMAScript), a new edition each year since 2015","Ecma TC39"],["HTTP","RFC 9110 and related RFCs","IETF"],["Accessibility","WCAG 2.2 (2023)","W3C WAI"]]},
      "A feature being written into a specification doesn’t mean you can use it yet: engines ship features at different times, and some drafts change or are dropped. That’s why compatibility data matters more day to day than the specifications themselves.",
      "There’s no “HTML6” or “CSS4”: HTML is a living standard, CSS evolves module by module, and ECMAScript names editions by year (ES2025, ES2026). Older labels such as “HTML5” and “CSS3” survive mainly as marketing terms.",
      "**Interoperability work.** Browser makers jointly run cross-browser test suites (web-platform-tests) and the yearly Interop project to fix the areas where engines disagree most. Baseline is defined by the W3C WebDX Community Group from the same compatibility data MDN uses.",
      "**Practical consequences for makers:** validate HTML (the W3C’s Nu Html Checker) to catch the mistakes browsers silently repair; prefer standard features over browser-specific prefixes; use feature detection rather than guessing the browser from its user-agent string; and don’t teach yourself from old tutorials that use `<font>`, `<center>` or table layouts, which modern standards have dropped or discourage."
     ]
    },
    related:["how-a-page-loads","view-source","browser-devtools"],
    read:[{book:"mdn", where:"Getting started modules → Web standards → “The web standards model”"}],
    sources:[{t:"MDN: The web standards model", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/The_web_standards_model"},{t:"web.dev: Baseline", url:"https://web.dev/baseline"},{t:"MDN: Installing basic software (browsers and engines)", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Environment_setup/Installing_software"}], checked:"2026-11"}
  ],
  terms:[
   {id:"browser", term:"Browser", def:"The app that requests web pages and builds them from their HTML, CSS, JavaScript and other files, such as Chrome, Edge, Firefox, Safari or Samsung Internet.", codex:"how-a-page-loads"},
   {id:"client", term:"Client", def:"The device and app that asks for something over a network. On the web it’s usually a browser; the computer that answers is the server.", codex:"client-server"},
   {id:"request", term:"Request", def:"A message from a client asking a server for one thing, such as GET /menu/. Every file of a page needs its own request.", codex:"client-server"},
   {id:"response", term:"Response", def:"A server’s reply to a request: a status code, headers with details such as the content type, and usually the file itself.", codex:"client-server"},
   {id:"http-status", term:"HTTP status code", def:"The three-digit result at the start of every response: 2xx success, 3xx redirect, 4xx a problem with the request (such as 404 Not Found), 5xx a server problem.", codex:"client-server"},
   {id:"mime-type", term:"Content type (MIME type)", def:"A label such as text/html, text/css or image/jpeg that a server sends with a file so the browser knows what kind of file it is. Hosts set it from the file extension.", codex:"web-files-folders"},
   {id:"rendering", term:"Rendering", def:"How a browser turns code into a visible page: building a tree from the HTML, matching CSS, working out layout and painting pixels.", codex:"how-a-page-loads"},
   {id:"file-url", term:"File URL", def:"An address starting file:/// that opens a file straight from your own drive, with no web server. Only you can open it.", codex:"file-paths-urls"},
   {id:"html", term:"HTML", def:"HyperText Markup Language: the language that gives a web page its content and structure, marking each part as a heading, paragraph, link, image and so on.", codex:"web-standards"},
   {id:"css", term:"CSS", def:"Cascading Style Sheets: the language of rules that decide how HTML content looks, such as colors, fonts, spacing and layout.", codex:"web-standards"},
   {id:"javascript", term:"JavaScript", def:"The programming language that runs in browsers and gives pages behavior: reacting to clicks, changing content, checking input. Unrelated to Java.", codex:"web-standards"},
   {id:"progressive-enhancement", term:"Progressive enhancement", def:"Building a working basic page in HTML first, then adding CSS and JavaScript improvements on top for browsers that can use them.", codex:"web-standards"},
   {id:"web-standard", term:"Web standard", def:"An open, published specification that browsers follow, such as the HTML Living Standard (WHATWG), CSS specifications (W3C) and ECMAScript (Ecma TC39).", codex:"web-standards"},
   {id:"browser-engine", term:"Browser engine", def:"The part of a browser that turns code into pages. The main ones are Blink (Chrome, Edge and others), Gecko (Firefox) and WebKit (Safari).", codex:"web-standards"},
   {id:"index-html", term:"index.html", def:"The file name a web server sends when an address ends in a folder, so it’s the usual name for a site’s home page and for tidy folder addresses.", codex:"web-files-folders"},
   {id:"file-path", term:"File path (in a web page)", def:"Directions in your code from the current file to another one, such as images/logo.png or ../index.html.", codex:"file-paths-urls"},
   {id:"relative-path", term:"Relative path", def:"A path that starts from the folder of the file it’s written in, such as photo.jpg, images/logo.png or ../index.html. Best for your own site’s files.", codex:"file-paths-urls"},
   {id:"root-relative-path", term:"Root-relative path", def:"A path that starts with /, meaning the top of the domain, such as /images/logo.png. It breaks for pages opened from your drive and for sites in a sub-folder.", codex:"file-paths-urls"},
   {id:"absolute-url", term:"Absolute URL", def:"A complete address including the scheme, such as https://example.org/seeds. Needed for links to other websites.", codex:"file-paths-urls"},
   {id:"plain-text", term:"Plain text", def:"A file that holds only characters, with no fonts or formatting stored in it. HTML, CSS and JavaScript files are plain text.", codex:"text-editors"},
   {id:"smart-quote", term:"Smart quotes", def:"Curly quotation marks (“ ” ‘ ’) that word processors and some keyboards put in place of straight ones (\" '). They look nicer in prose but break code.", codex:"text-editors"},
   {id:"text-editor", term:"Text editor", def:"An app that edits plain text and saves exactly the characters you type, such as Notepad, or TextEdit in plain-text mode.", codex:"text-editors"},
   {id:"code-editor", term:"Code editor", def:"A text editor built for code, adding colors, completion, error hints and a project view. Visual Studio Code is a free, widely used example.", codex:"text-editors"},
   {id:"syntax-highlighting", term:"Syntax highlighting", def:"Showing different parts of code, such as tags, properties and text, in different colors so the structure and mistakes are easier to see.", codex:"text-editors"},
   {id:"source-code", term:"Source code", def:"The human-readable code that a program or web page is made from. For a web page, it’s the HTML, CSS and JavaScript the browser receives.", codex:"view-source"},
   {id:"view-source", term:"View source", def:"A browser feature that shows a page’s HTML exactly as the server sent it, before JavaScript changes it.", codex:"view-source"},
   {id:"devtools", term:"Developer tools (DevTools)", def:"Panels built into desktop browsers for inspecting and temporarily changing a page’s HTML and CSS, reading errors, running JavaScript and watching network requests.", codex:"browser-devtools"},
   {id:"inspector", term:"Inspector", def:"The DevTools panel that shows a page’s live HTML as a tree and the CSS applied to each part. Called Elements in Chrome, Edge and Safari.", codex:"browser-devtools"},
   {id:"console", term:"Console", def:"The DevTools panel that shows errors and messages from a page, and where you can type JavaScript to run on it.", codex:"browser-devtools"},
   {id:"network-panel", term:"Network panel", def:"The DevTools panel that lists every file a page requests, with its status code, type, size and timing.", codex:"browser-devtools"}
  ],
  bank:[
   /* ---- Lesson 1 · files ---- */
   {id:"t2u1-q01", lesson:"t2u1-l1", level:2, q:"Lena’s browser has received the HTML of a page, but no other file yet. What does it know at this point?", options:[
     {t:"Which other files the page needs, because the HTML names them", ok:true, why:"The HTML always arrives first. When the browser reads it, it learns which style sheets, scripts and images to request next."},
     {t:"Exactly how the finished page will look on every screen and device", why:"The layout depends on the CSS, which hasn’t arrived yet, and on each visitor’s screen."},
     {t:"Nothing at all, until every file has arrived", why:"The browser starts reading the HTML right away, and that’s how it finds out about the other files."},
     {t:"The contents of the site’s database", why:"Databases stay on the server. The browser only receives files such as HTML, CSS, JavaScript and images."}
   ]},
   {id:"t2u1-q02", lesson:"t2u1-l1", level:2, q:"A page’s HTML names one CSS file, one JavaScript file and three images. Nothing is cached. How many requests does the browser make, at minimum?", options:[
     {t:"6", ok:true, why:"The browser makes 1 request for the HTML, and then 1 + 1 + 3 for the files that it names."},
     {t:"5", why:"You forgot the request for the HTML page itself."},
     {t:"1", why:"Each file is fetched separately, so one request brings only the HTML."},
     {t:"3", why:"You counted only the images. The CSS, the JavaScript and the HTML each need a request too."}
   ]},
   {id:"t2u1-q07", lesson:"t2u1-l1", level:2, q:"Put simply, what’s the order of the browser’s main rendering steps after the files arrive?", options:[
     {t:"Build the tree from HTML, match CSS, lay out, paint", ok:true, why:"The browser builds the structure first, then adds the styles, works out sizes and positions, and finally paints the pixels. JavaScript can change things afterwards, and then the browser repeats the steps that are affected."},
     {t:"Paint, lay out, match CSS, build the tree", why:"This order is backwards. The browser can’t paint something before it has laid it out, and it can’t lay out something before it has built it."},
     {t:"Run JavaScript, then download the HTML", why:"The HTML has to come first, because it names the JavaScript file."},
     {t:"Match CSS, then download the HTML", why:"The browser doesn’t know which CSS to use until it has read the HTML."}
   ]},
   {id:"t2u1-q08", lesson:"t2u1-l1", level:3, q:"Kenji set his phone’s browser to show text larger. A page looks different on his phone than on his friend’s identical phone. His friend says the server must be sending Kenji a different page. What’s the better explanation?", options:[
     {t:"The same files arrive at both; each browser uses its own settings", ok:true, why:"Each browser lays out the page with its own screen and settings, so the same HTML and CSS can look different on two phones."},
     {t:"Kenji’s phone is showing an old copy from last week", why:"Kenji’s phone would lay out an old copy with the same settings. The difference comes from his larger text setting."},
     {t:"The server recognized Kenji and changed the HTML for him", why:"A simple server sends the same files to everyone, and the browser does the layout."},
     {t:"His phone downloaded a different style sheet automatically for big text", why:"The browser fetches the style sheet that the HTML names, and it’s the same one on both phones."}
   ]},
   {id:"t2u1-q46", lesson:"t2u1-l1", level:1, q:"Which line is a correctly written paragraph?", options:[
     {t:"`<p>Open on Sundays.</p>`", ok:true, why:"This line has an opening tag, then the text, and then a closing tag with a slash."},
     {t:"`<p>Open on Sundays.<p>`", why:"The second tag has no slash, so it opens a new paragraph and doesn’t close this one."},
     {t:"`</p>Open on Sundays.<p>`", why:"These tags are the wrong way around. The opening tag comes first, and the closing tag with the slash comes last."},
     {t:"`p>Open on Sundays.</p`", why:"Each tag needs both angle brackets, `<` and `>`."}
   ]},
   {id:"t2u1-q47", lesson:"t2u1-l1", level:1, q:"In `<img src=\"cake.jpg\" alt=\"A lemon cake\">`, what is the alt text for?", options:[
     {t:"Words to show or read aloud when the photo can’t be seen", ok:true, why:"If the file is missing, visitors see the alt words where the photo should be. A screen reader reads them aloud."},
     {t:"The name of the file to fetch", why:"The file name is in `src`, so the browser requests `cake.jpg`."},
     {t:"A caption shown under the photo for everyone", why:"Most visitors never see the alt text. It appears only when the photo can’t be seen, or a screen reader reads it aloud."},
     {t:"The size of the photo", why:"The alt text describes the photo in words and says nothing about its size."}
   ]},
   /* ---- Lesson 2 · requests ---- */
   {id:"t2u1-q03", lesson:"t2u1-l6", level:1, q:"Which status code means “there’s no file at that address”?", options:[
     {t:"404", ok:true, why:"404 means Not Found. The server looked at that path and there was no file."},
     {t:"200", why:"200 OK means success. The file was found and sent."},
     {t:"304", why:"304 Not Modified means that the browser’s cached copy is still current."},
     {t:"500", why:"500 is a server error. Something broke on the server, which is different from a missing file."}
   ]},
   {id:"t2u1-q04", lesson:"t2u1-l6", level:1, q:"What does the `Content-Type` header in a response do?", options:[
     {t:"Says what kind of file is being sent", ok:true, why:"`Content-Type` labels the file, for example as text/html or image/png, so the browser knows how to handle it. Hosts usually choose the label from the extension."},
     {t:"Lists the words that appear on the page", why:"Headers describe the response, but the content itself is in the body."},
     {t:"Sets the page’s font", why:"You set fonts in CSS, not in response headers."},
     {t:"Tells the server which browser is asking", why:"The browser sends that information in its request. `Content-Type` is part of the server’s response here."}
   ]},
   {id:"t2u1-q05", lesson:"t2u1-l6", level:2, q:"Which address makes a simple web server send the file `shop/index.html`?", options:[
     {t:"https://bea.example/shop/", ok:true, why:"When an address ends in a folder and a slash, most servers send that folder’s index.html."},
     {t:"https://bea.example/shop.html", why:"This address asks for a file called shop.html at the top of the site."},
     {t:"https://bea.example/index.html", why:"With this address you get the index.html at the top of the site, which is the home page."},
     {t:"https://bea.example/shop/index", why:"This address asks for a file inside shop that’s called index and has no extension."}
   ]},
   {id:"t2u1-q09", lesson:"t2u1-l6", level:3, q:"Priya sees `304` next to her logo in her browser’s tools after reloading. What should she do?", options:[
     {t:"Nothing: its cached copy is current and was reused", ok:true, why:"304 Not Modified means the browser confirmed that its cached copy is current and used it again. This is normal caching, so Priya has nothing to fix."},
     {t:"Re-upload the logo, because it’s broken", why:"If the server couldn’t find the logo, Priya would see 404. 304 means that the server confirmed the saved copy is still good."},
     {t:"Rename the logo file", why:"The logo’s name is fine, because the file was found."},
     {t:"Contact her host, because 304 means a server failure", why:"Codes for server failures start with 5. Priya will often see 304 when everything is working normally."}
   ]},
   {id:"t2u1-q26", lesson:"t2u1-l6", level:1, q:"Why is the home page of a simple site usually called `index.html`?", options:[
     {t:"Servers send it when an address ends in a folder", ok:true, why:"Servers look for this file name by default when an address ends in a folder, and the bare domain counts as one. So visitors to the domain get the index.html at the top of the site."},
     {t:"Browsers can only open files that are called index.html", why:"Browsers can open any HTML file. It’s servers that care about the name index.html."},
     {t:"It loads faster than other names", why:"A file’s name doesn’t change how fast it loads."},
     {t:"Search engines require it", why:"The name comes from a convention for servers. Search engines don’t require it."}
   ]},
   {id:"t2u1-q48", lesson:"t2u1-l6", level:2, q:"Before Amara’s browser can send `GET /menu/` to cafe-luna.example, what must it find out?", options:[
     {t:"The server’s IP address, using DNS", ok:true, why:"DNS works like the internet’s address book. It turns the domain name into the IP address of the server."},
     {t:"Which style sheet the page uses", why:"The browser learns that later, when it reads the HTML."},
     {t:"Whether the page has any images", why:"The browser can only know that after the HTML has arrived."},
     {t:"The status code of the page", why:"The status code comes back with the response, after the browser has sent its request."}
   ]},
   /* ---- Lesson 3 · three languages ---- */
   {id:"t2u1-q10", lesson:"t2u1-l2", level:1, q:"Which language gives a web page its content and structure?", options:[
     {t:"HTML", ok:true, why:"HTML marks up the content. It says that this is a heading, this is a paragraph and this is a link."},
     {t:"CSS", why:"CSS describes how the content looks, not what it is."},
     {t:"JavaScript", why:"JavaScript adds behavior to a page. The content and the structure come from a different language."},
     {t:"Java", why:"Java is a different programming language, and browsers don’t use it for pages."}
   ]},
   {id:"t2u1-q11", lesson:"t2u1-l2", level:2, q:"Lucía wants her café’s prices shown in bold red. Which language should she change?", options:[
     {t:"CSS", ok:true, why:"Color and bold text are part of how a page looks, and CSS controls that."},
     {t:"HTML", why:"HTML says what the content is, for example a price in a list. How it looks belongs in CSS."},
     {t:"JavaScript", why:"JavaScript could do it, but the look of a page belongs in CSS. That’s simpler, and it still works when scripts fail."},
     {t:"The server’s settings", why:"The browser decides how a page looks by reading its CSS. The server’s settings don’t change that."}
   ]},
   {id:"t2u1-q12", lesson:"t2u1-l2", level:1, q:"In the CSS rule `h1 { color: teal; }`, what is `h1`?", options:[
     {t:"The selector", ok:true, why:"`h1` says which elements the rule applies to. A selector picks parts of the page, and the declarations in the braces say what to do with them."},
     {t:"A property", why:"The property in this rule is `color`. `h1` picks the elements."},
     {t:"A value", why:"The value in this rule is `teal`."},
     {t:"A JavaScript variable", why:"This rule is CSS, not JavaScript, and `h1` picks every main heading."}
   ]},
   {id:"t2u1-q49", lesson:"t2u1-l2", level:1, q:"Which attribute gives an element a name that CSS and JavaScript can use to find it?", options:[
     {t:"`id`, as in `<p id=\"msg\">`", ok:true, why:"An id gives one element a name. JavaScript can then find it with `querySelector(\"#msg\")`."},
     {t:"`alt`, as in `<img alt=\"…\">`", why:"`alt` describes an image for people who can’t see it."},
     {t:"`src`, as in `<img src=\"…\">`", why:"`src` names a file to fetch. It doesn’t name the element itself."},
     {t:"`href`, as in `<a href=\"…\">`", why:"`href` says where a link goes."}
   ]},
   {id:"t2u1-q50", lesson:"t2u1-l2", level:2, q:"What does the CSS rule `p { color: navy; }` do?", options:[
     {t:"Makes the text of every paragraph navy", ok:true, why:"The selector `p` chooses every paragraph, and the declaration sets their text color to navy."},
     {t:"Makes only the first paragraph navy", why:"A selector like `p` applies to every matching element, not only to the first one."},
     {t:"Makes the page’s background navy", why:"`color` sets the color of the text. For a background, you’d use the `background` property."},
     {t:"Adds a new navy paragraph to the page", why:"CSS changes how existing elements look. It doesn’t add content."}
   ]},
   {id:"t2u1-q51", lesson:"t2u1-l2", level:2, q:"A page’s script uses `addEventListener(\"click\", …)` on a button. Inside it is the line `msg.textContent = \"Good morning!\";`. When does that line run?", options:[
     {t:"Each time the button is clicked or tapped", ok:true, why:"This line is inside the braces of `addEventListener(\"click\", …)`, so it runs on every click."},
     {t:"Once, as soon as the page opens", why:"The lines inside the click listener don’t run until someone clicks."},
     {t:"Only the first time the button is clicked", why:"The listener stays in place after the first click, so the code runs every time."},
     {t:"Never, because it is inside braces", why:"The braces group the code that should run on a click. They don’t switch it off."}
   ]},
   /* ---- Lesson 4 · three files ---- */
   {id:"t2u1-q13", lesson:"t2u1-l7", level:1, q:"What does `defer` do in `<script src=\"script.js\" defer><\/script>`?", options:[
     {t:"Runs the script after all the HTML has been read", ok:true, why:"The script starts downloading right away but waits to run. By then, it can find every element on the page."},
     {t:"Stops the script from running at all", why:"A script with `defer` still runs, only later."},
     {t:"Makes the script run before the HTML is read", why:"A plain script in the head runs before the body is read. `defer` does the opposite and makes the script wait."},
     {t:"Hides the script’s code from people who visit the page", why:"You can’t hide code that runs in a browser. `defer` only changes when it runs."}
   ]},
   {id:"t2u1-q14", lesson:"t2u1-l7", level:3, q:"Ana’s page shows all its content, but in plain default styles: a basic font, blue underlined links, none of her colors. Which line should she check first?", options:[
     {t:"`<link rel=\"stylesheet\" href=\"…\">` in the head", ok:true, why:"When a page has its content but only default styles, the style sheet probably didn’t load. Ana should compare the `href` with the real file name and folder."},
     {t:"`<script src=\"…\" defer><\/script>` in the head", why:"If a script is missing, the page loses its behavior but keeps its styles. Ana’s colors would still show."},
     {t:"The `<h1>` line", why:"A mistake in the heading changes the layout around it. It doesn’t remove every style on the page."},
     {t:"The page’s `<title>`", why:"The title appears on the browser tab and has nothing to do with styles."}
   ]},
   {id:"t2u1-q15", lesson:"t2u1-l7", level:2, q:"What happens when a CSS declaration contains a value the browser doesn’t understand?", options:[
     {t:"It ignores that declaration and carries on", ok:true, why:"The browser skips CSS that it can’t read and carries on with the rest. So if you make a typo, the style just doesn’t appear, and you get no warning."},
     {t:"The whole style sheet stops working", why:"The browser skips only the bad declaration. If a semicolon is missing, the next line becomes part of that declaration and is skipped too."},
     {t:"The page shows an error message", why:"Visitors never see a message about a CSS mistake."},
     {t:"The browser guesses the nearest valid value", why:"Browsers do repair broken HTML. When a CSS value is invalid, they ignore it and don’t guess."}
   ]},
   {id:"t2u1-q16", lesson:"t2u1-l7", level:3, q:"Tomás forgets the closing `</h1>` after his heading. What does the browser do?", options:[
     {t:"Shows the page anyway, guessing where the heading ends", ok:true, why:"Browsers never stop at an HTML error. They follow repair rules, and here the paragraphs after the heading end up inside it, so they turn big and bold."},
     {t:"Refuses to show the page", why:"Browsers always show HTML pages, and they repair mistakes as they go."},
     {t:"Shows an error in place of the heading", why:"HTML mistakes don’t cause error messages on the page. Tomás will just see something odd."},
     {t:"Removes the heading entirely", why:"The heading stays on the page. The browser just doesn’t know where it ends."}
   ]},
   {id:"t2u1-q17", lesson:"t2u1-l7", level:3, q:"Fatima adds `console.log(\"start\");` as line 1 of her 30-line script. The Console shows a syntax error on line 12, and no “start”. Why didn’t line 1 run?", options:[
     {t:"A syntax error stops the whole script before any line runs", ok:true, why:"The browser has to understand the whole file before it runs any of it. When Fatima fixes line 12, “start” will appear."},
     {t:"console.log only works on the last line", why:"`console.log` works on any line. Nothing in this script ran at all."},
     {t:"Lines 1 to 11 ran, but the Console hides messages from before an error", why:"That can happen with an error that comes up while a script is running. A syntax error stops the file before it starts."},
     {t:"The browser repaired line 12 and skipped line 1 instead", why:"Browsers repair broken HTML, but not JavaScript. When they find a syntax error, they report it and run nothing."}
   ]},
   {id:"t2u1-q18", lesson:"t2u1-l7", level:2, q:"Why should a café put its opening hours in the HTML rather than adding them only with JavaScript?", options:[
     {t:"Visitors still see it if a script fails or is blocked", ok:true, why:"This is called progressive enhancement. The essential content works for everyone, and scripts add extras."},
     {t:"JavaScript can’t show text", why:"JavaScript can show text. The question is whether visitors can rely on it."},
     {t:"HTML loads more slowly, so it should hold less", why:"The HTML arrives first, so anything you put in it appears sooner."},
     {t:"Search engines refuse to read sites built with JavaScript", why:"Many search engines can run JavaScript. HTML is still the most reliable place for your content."}
   ]},
   {id:"t2u1-q52", lesson:"t2u1-l7", level:1, q:"Inés adds `console.log(\"step 2\");` to her script. Where does “step 2” appear?", options:[
     {t:"In the browser’s Console, where only the maker looks", ok:true, why:"`console.log` writes to the Console, a panel that visitors don’t normally see. Inés can use it to check what her code is doing."},
     {t:"On the page itself, just under the last paragraph, for visitors", why:"To change the page, a script has to set something like `textContent`. `console.log` writes only to the Console."},
     {t:"In a pop-up box for every visitor", why:"`console.log` never shows anything to visitors."},
     {t:"In the server’s files", why:"`console.log` runs in the browser, so its message goes to the browser’s Console and not to the server."}
   ]},
   /* ---- Lesson 5 · folders and names ---- */
   {id:"t2u1-q06", lesson:"t2u1-l3", level:3, q:"Tariq built his page on his laptop and wants a friend in another city to see it. What does he need to do?", options:[
     {t:"Publish the files on a web server or host, then send that address", ok:true, why:"When Tariq opens the page from his drive, it has a `file:///` address that works only on his laptop. Once he publishes it, it has an address that anyone can open."},
     {t:"Send his friend the `file:///` address shown in his own address bar", why:"The `file:///` address points into Tariq’s own drive, so his friend’s device won’t find anything there."},
     {t:"Rename the page to index.html", why:"Servers do care about the name, but Tariq’s page isn’t on a server yet, so nobody else can reach it."},
     {t:"Open the page in a different browser first", why:"Every browser on Tariq’s laptop reads the same local file. Opening it in another one doesn’t make it public."}
   ]},
   {id:"t2u1-q19", lesson:"t2u1-l3", level:1, q:"Which file name is safest for a web page?", options:[
     {t:"spring-fair.html", ok:true, why:"This name is in lowercase, a hyphen joins the words, and the extension is right."},
     {t:"Spring Fair.html", why:"In an address, the space becomes %20. Everyone who types the address also has to get the capitals right."},
     {t:"spring fair final (2).html", why:"Spaces and parentheses cause trouble in addresses. Keep track of versions in your version history, not in the file name."},
     {t:"spring-fair", why:"This name has no extension, so a host may not send the file as HTML."}
   ]},
   {id:"t2u1-q22", lesson:"t2u1-l3", level:2, q:"Sione’s logo works on his laptop but is broken online, because of one capital letter. Which habit would have prevented this kind of bug?", options:[
     {t:"Naming every file and folder in lowercase", ok:true, why:"Most web servers treat capital and small letters as different. If every name is in lowercase, this kind of mismatch can’t happen."},
     {t:"Making the logo file smaller", why:"A smaller file loads faster, but that doesn’t help when the name doesn’t match."},
     {t:"Putting spaces between the words in file names", why:"Spaces in file names make things worse, because they turn into %20 in addresses."},
     {t:"Testing only on his own laptop", why:"Sione’s laptop ignores capital letters in file names, so he couldn’t notice the problem there."}
   ]},
   {id:"t2u1-q25", lesson:"t2u1-l3", level:2, q:"Why is `notes#2.html` a bad file name?", options:[
     {t:"In a URL, # starts a fragment", ok:true, why:"The browser treats everything after # as a place within a page and doesn’t send it to the server. So it requests `notes` and never gets the real file."},
     {t:"Numbers aren’t allowed in file names", why:"Digits are fine in file names. The # causes the problem."},
     {t:"It’s too short", why:"A short name is fine. The trouble comes from the special character."},
     {t:"It has no extension", why:"The name does end in .html, but the # cuts the address off before that."}
   ]},
   {id:"t2u1-q33", lesson:"t2u1-l3", level:3, q:"Yuki saves her page in Notepad as `index.html`, but leaves **Save as type** on **Text Documents (*.txt)**. File Explorer still hides extensions. What is the file’s real name likely to be?", options:[
     {t:"index.html.txt", ok:true, why:"When Text Documents is chosen, Notepad can add .txt to the name, and Yuki doesn’t see it because extensions are hidden. She should choose All files, or turn on file name extensions and rename the file."},
     {t:"index.html", why:"File Explorer shows this name, but it’s hiding extensions, so there may be another one that Yuki can’t see."},
     {t:"index.txt", why:"Notepad doesn’t remove the .html that Yuki typed. If it adds anything, it adds .txt at the end."},
     {t:"index", why:"Notepad keeps the name that Yuki typed. It might add an extension, but it won’t take one away."}
   ]},
   {id:"t2u1-q53", lesson:"t2u1-l3", level:2, q:"Elena names a page `crème-brûlée.html`. What will its web address look like?", options:[
     {t:"The accented letters are changed into codes, such as `cr%C3%A8me`", ok:true, why:"Letters outside the basic set are changed into codes in addresses. That makes links long and easy to get wrong. With `creme-brulee.html`, Elena avoids the problem."},
     {t:"Exactly `crème-brûlée.html`, with no change", why:"Some browsers display it that way, but the address that’s sent and shared has codes for the accents."},
     {t:"The accents are deleted", why:"The accents aren’t deleted. They’re turned into % codes."},
     {t:"The page can’t have an address at all", why:"The page can have an address, but the accents are turned into % codes. Plain letters are safer."}
   ]},
   /* ---- Lesson 6 · paths ---- */
   {id:"t2u1-q20", lesson:"t2u1-l8", level:1, q:"In a path, what does `../` mean?", options:[
     {t:"Go up one folder", ok:true, why:"The two dots stand for the parent folder, which is the one above the folder this file is in."},
     {t:"Go to the home page", why:"`../` goes up one folder, whatever is there. You only reach the home page’s folder if you were one level below it."},
     {t:"Go to the top of the domain", why:"To start at the top of the domain, you’d write a `/` at the beginning of the path."},
     {t:"Stay in the same folder", why:"To stay in the same folder, you’d write `./`, or just the file name."}
   ]},
   {id:"t2u1-q21", lesson:"t2u1-l8", level:2, q:"`about/team.html` needs to show `images/group.jpg`, where both `about` and `images` are at the top of the site. Which `src` works?", options:[
     {t:"../images/group.jpg", ok:true, why:"The path goes up one folder from about/ to the top of the site, and then into images/."},
     {t:"images/group.jpg", why:"The browser would look for about/images/group.jpg, which doesn’t exist."},
     {t:"group.jpg", why:"With only the file name, the browser looks for about/group.jpg."},
     {t:"C:/site/images/group.jpg", why:"This path leads to your own drive, so it fails for every visitor."}
   ]},
   {id:"t2u1-q23", lesson:"t2u1-l8", level:2, q:"Which link correctly points to another website?", options:[
     {t:"href=\"https://example.org/seeds\"", ok:true, why:"A link to another site needs the complete, absolute URL, including https://."},
     {t:"href=\"example.org/seeds\"", why:"Without https://, the browser treats this as a relative path and looks for a folder called example.org in your own site."},
     {t:"href=\"/example.org/seeds\"", why:"A slash at the start means the top of your own domain, so this link stays on your site."},
     {t:"href=\"../example.org/seeds\"", why:"This is a relative path, so it stays inside your own site."}
   ]},
   {id:"t2u1-q24", lesson:"t2u1-l8", level:3, q:"Ana’s site will be published inside a sub-folder, at `ana.github.io/portfolio/`. Which way of writing her photo’s path keeps working there and on her own computer?", options:[
     {t:"`images/me.jpg`", ok:true, why:"A relative path starts from the page’s own folder. It keeps working wherever Ana moves the whole project folder."},
     {t:"`/images/me.jpg`", why:"A `/` at the start means the top of the domain (or of her drive), and that’s outside Ana’s portfolio folder."},
     {t:"`C:/portfolio/images/me.jpg`", why:"This path leads to Ana’s own drive, so it fails for every visitor."},
     {t:"`file:///portfolio/images/me.jpg`", why:"A file URL points into a computer’s drive, never to the published site."}
   ]},
   {id:"t2u1-q27", lesson:"t2u1-l8", level:3, q:"Kenji’s page has `<img src=\"C:\\Users\\kenji\\Pictures\\cat.jpg\" alt=\"Our cat\">`. It works for him. What should he do before publishing?", options:[
     {t:"Copy the photo into the project and use a relative path", ok:true, why:"A path to Kenji’s own drive works only on his computer. If he puts the photo in the project’s images folder and writes `src=\"images/cat.jpg\"`, the photo goes online together with the site."},
     {t:"Nothing, since it works", why:"The page works for Kenji only because the photo is on his computer. Visitors’ browsers look on their own devices."},
     {t:"Change the backslashes to forward slashes, as the web uses", why:"The slashes aren’t the main problem. The path would still point to Kenji’s own drive."},
     {t:"Add file:/// in front", why:"With file:/// in front, the address still points to Kenji’s own computer."}
   ]},
   {id:"t2u1-q54", lesson:"t2u1-l8", level:2, q:"Kenji’s page is `blog/2026/post.html`. His photo is `images/cat.jpg`, where `images` is at the top of the site, next to `blog`. Which `src` works?", options:[
     {t:"`../../images/cat.jpg`", ok:true, why:"Go up from 2026/ to blog/, then up again to the top of the site, and then down into images/."},
     {t:"`../images/cat.jpg`", why:"One `../` only takes you up to blog/, so the browser looks for blog/images/cat.jpg."},
     {t:"`images/cat.jpg`", why:"From this page, the browser would look for blog/2026/images/cat.jpg."},
     {t:"`cat.jpg`", why:"The browser would look for the photo right next to the page, in blog/2026/."}
   ]},
   /* ---- Lesson 7 · editors ---- */
   {id:"t2u1-q28", lesson:"t2u1-l4", level:1, q:"Why is a word processor the wrong tool for writing HTML?", options:[
     {t:"It changes characters and adds formatting", ok:true, why:"Word processors change some characters, for example straight quotes into curly ones, and they save formatting with the text. Code has to be saved with the same characters that you typed."},
     {t:"It has no way to type the angle brackets of tags", why:"You can type angle brackets in a word processor. The trouble is what else it changes and how it saves the file."},
     {t:"It’s too slow", why:"A word processor may be fast enough, but the file that it saves is the problem."},
     {t:"HTML must be written in capital letters", why:"HTML is usually written in lowercase, and you can type small or capital letters in any editor."}
   ]},
   {id:"t2u1-q29", lesson:"t2u1-l4", level:1, q:"What does “plain text” mean?", options:[
     {t:"Only characters, with no fonts or formatting stored", ok:true, why:"HTML, CSS and JavaScript files are all plain text."},
     {t:"Text without any punctuation", why:"Plain text can include any characters, and that includes punctuation. It just doesn’t store any formatting."},
     {t:"Text written in a simple font, such as Arial or Verdana", why:"A plain-text file doesn’t store a font at all. The app that shows the file chooses one."},
     {t:"A file that only contains English", why:"Plain text in UTF-8 can hold every writing system."}
   ]},
   {id:"t2u1-q30", lesson:"t2u1-l4", level:3, q:"Mei pastes a line of JavaScript from a shared document into her editor: `console.log(“Hi”);`. It fails with “Invalid or unexpected token”. What’s wrong?", options:[
     {t:"The quotes are curly smart quotes, which JavaScript doesn’t accept", ok:true, why:"JavaScript strings need straight quotes. Mei should type the quotes again in her code editor."},
     {t:"console.log can’t print short words", why:"`console.log` can print a word of any length. The problem is the characters around the word."},
     {t:"The line needs to be in capitals", why:"JavaScript is case-sensitive, and `console.log` has to be in lowercase."},
     {t:"Her browser is out of date", why:"No browser accepts curly quotes around a JavaScript string, not even the newest one."}
   ]},
   {id:"t2u1-q31", lesson:"t2u1-l4", level:2, q:"What does syntax highlighting do?", options:[
     {t:"Colors parts of code to make mistakes easier to spot", ok:true, why:"Tags, properties, strings and numbers each get their own color. If you forget to close a quote, a long stretch of code has the wrong color and you notice it."},
     {t:"Fixes errors automatically", why:"Syntax highlighting helps you see the structure, but it doesn’t change your code."},
     {t:"Makes the website colorful", why:"You see these colors only in the editor, not on the page."},
     {t:"Translates your code into another programming language", why:"Syntax highlighting colors your code and leaves the language as it is."}
   ]},
   {id:"t2u1-q32", lesson:"t2u1-l4", level:2, q:"Which statement about vscode.dev is accurate?", options:[
     {t:"It runs VS Code in a browser with nothing to install", ok:true, why:"Microsoft describes it as a zero-install VS Code in the browser for lightweight editing. Some features are missing, like the terminal and the debugger."},
     {t:"It only works on Windows", why:"vscode.dev runs in current versions of Chrome, Edge, Firefox and Safari, and also on Chromebooks and tablets."},
     {t:"It’s a paid service", why:"vscode.dev is free. You don’t need to pay or subscribe."},
     {t:"It can open whole local folders in every browser, including Safari", why:"To open whole folders, vscode.dev needs the File System Access API, which Chrome and Edge support. In other browsers you can open single files."}
   ]},
   {id:"t2u1-q34", lesson:"t2u1-l4", level:2, q:"Every quote Sione types on his iPhone comes out curly, so his JavaScript keeps failing. Which setting should he change?", options:[
     {t:"Settings → General → Keyboard → Smart Punctuation, switched off", ok:true, why:"Smart Punctuation is the keyboard setting that makes quotes curly. When Sione turns it off, his keyboard types straight quotes. (The Web Lab’s own `\"` key always types a straight one.)"},
     {t:"Safari’s developer features", why:"Safari’s developer features add the Develop menu on a Mac. They don’t change what the keyboard types."},
     {t:"The phone’s text size", why:"The text size changes how big the letters look, not which characters Sione types."},
     {t:"Nothing can be changed: iPhones always curl quotes", why:"iPhones do this by default, but Sione can switch it off in the Keyboard settings."}
   ]},
   {id:"t2u1-q35", lesson:"t2u1-l4", level:3, q:"Priya wants to try an online code playground to share a demo. Which habit is most important?", options:[
     {t:"Never paste passwords, keys or private data into it", ok:true, why:"Other people may be able to see saved work, because some playgrounds make it public by default. Priya should assume that anything she pastes could be seen."},
     {t:"Always use the playground’s AI to write the code for you", why:"Priya learns more when she writes the code herself, and AI suggestions need checking either way."},
     {t:"Turn off HTTPS so the editor runs faster", why:"HTTPS protects your connection, so never turn it off."},
     {t:"Only use playgrounds on a phone", why:"Playgrounds work on any device, and using a phone doesn’t make them safer."}
   ]},
   {id:"t2u1-q45", lesson:"t2u1-l4", level:3, q:"Tomás copies the line `color: teal;` from a PDF into his CSS. It looks perfect, but the color doesn’t apply. When he retypes the line by hand, it works. What was most likely in the copied text?", options:[
     {t:"An invisible character, such as a non-breaking space", ok:true, why:"Text from PDFs, documents and chat apps can contain characters that look like spaces but aren’t. CSS doesn’t accept a non-breaking space as a space, so the value is invalid and the declaration is skipped. When Tomás retypes the line, he replaces it."},
     {t:"The PDF’s font, which CSS can’t read", why:"When you paste into a code editor, you get only the characters and never the font. One of these characters looks normal but isn’t."},
     {t:"Too many ordinary spaces between the words", why:"CSS ignores extra ordinary spaces and line breaks, so they couldn’t stop the rule from working."},
     {t:"A hidden lock copied from the PDF that makes the line read-only", why:"Once Tomás has pasted the text, it’s just characters in his own file. A PDF can’t lock it."}
   ]},
   /* ---- Lesson 8 · source and Inspector ---- */
   {id:"t2u1-q36", lesson:"t2u1-l5", level:1, q:"What does view source show?", options:[
     {t:"The HTML file as the server sent it", ok:true, why:"You see the original file, before JavaScript or the browser’s repairs change the page."},
     {t:"The website’s server programs and database", why:"The server’s programs and database never leave the server. The browser receives only HTML, CSS, JavaScript and assets."},
     {t:"The live page after JavaScript has changed it", why:"To see the live page, you’d open the Inspector."},
     {t:"The site’s passwords", why:"Passwords stay on the server and are never part of a page’s code."}
   ]},
   {id:"t2u1-q37", lesson:"t2u1-l5", level:1, q:"Mateo’s Chromebook keyboard has no F12 key. Which way opens the Inspector on a heading?", options:[
     {t:"Right-click the heading and choose Inspect", ok:true, why:"You can do this in Chrome, Edge and Firefox on every computer. DevTools opens with that heading selected. Ctrl + Shift + I also works."},
     {t:"Press Ctrl + U", why:"Ctrl + U opens view source, which shows the HTML as it arrived. Mateo wants the Inspector."},
     {t:"Press Ctrl + Alt + Delete", why:"Ctrl + Alt + Delete is a Windows system shortcut and has nothing to do with the browser."},
     {t:"It can’t be done on a Chromebook", why:"Chrome on a Chromebook has full DevTools, so Mateo can open the Inspector there too."}
   ]},
   {id:"t2u1-q39", lesson:"t2u1-l5", level:2, q:"Kofi unchecks a CSS declaration in the Inspector, and the heading on his screen changes color. His colleague then opens the same page on her laptop. What does she see?", options:[
     {t:"The original color, because Kofi changed only his own copy", ok:true, why:"Changes in the Inspector stay in that one browser tab and disappear when Kofi reloads. The files on the server are still the same."},
     {t:"The new color, because the Inspector saved the change to the site", why:"DevTools never edits the files on the server."},
     {t:"The new color, but only if she uses the same browser", why:"His colleague’s browser doesn’t matter, because Kofi’s change never left his computer."},
     {t:"A warning that the page was changed", why:"Kofi didn’t change the site itself, so there’s nothing to warn her about."}
   ]},
   {id:"t2u1-q40", lesson:"t2u1-l5", level:3, q:"Ana can see a product name on a store’s page. She searches the view-source tab for it and finds nothing. What is the most likely reason, and where should she look?", options:[
     {t:"JavaScript added it after loading; look in the Inspector", ok:true, why:"View source shows only the HTML file as it arrived. Content that scripts add later is only in the live page, the DOM, and the Inspector shows that."},
     {t:"The store has hidden it; it can’t be found anywhere", why:"If the browser shows something, Ana can find it in the live page with the Inspector."},
     {t:"View source needs a minute to update; search again later", why:"View source always shows the original file, however long Ana waits."},
     {t:"The product name is in the Network panel’s waterfall", why:"The waterfall shows the timing of requests, not the page’s current HTML."}
   ]},
   {id:"t2u1-q42", lesson:"t2u1-l5", level:2, q:"How can you view a page’s source in Chrome on an Android phone?", options:[
     {t:"Type view-source: in front of the page’s address", ok:true, why:"Chrome on Android understands view-source: when you type it in the address bar."},
     {t:"Press Ctrl + U", why:"Ctrl + U is a shortcut for computers, and phones have no Ctrl key."},
     {t:"Open Settings → Developer tools in Chrome", why:"Chrome on a phone has no built-in DevTools panel, so you won’t find it in the settings."},
     {t:"It’s impossible on Android", why:"Chrome on Android does have a way to show the source, and you use it in the address bar."}
   ]},
   {id:"t2u1-q55", lesson:"t2u1-l5", level:3, q:"A seller sends Hana a screenshot of a bank page that says her payment was received. What does the screenshot prove?", options:[
     {t:"Nothing: anyone can change their own copy of a page and take a screenshot", ok:true, why:"With the Inspector, or two lines of HTML, anyone can make a page show anything. Hana should type her bank’s address herself and check her own account."},
     {t:"That the payment arrived, because banks’ pages can’t be changed", why:"Nobody can change the bank’s files this way, but anyone can change their own copy of the page in their browser."},
     {t:"That the payment arrived, if the screenshot shows the bank’s logo and address", why:"The logo is part of the page, so it appears in an edited copy too."},
     {t:"That the seller hacked the bank", why:"The seller doesn’t have to hack anything. It’s easy to edit your own copy of a page, and nothing changes on the server."}
   ]},
   /* ---- Lesson 9 · Console and Network ---- */
   {id:"t2u1-q38", lesson:"t2u1-l9", level:1, q:"Which DevTools panel lists every file a page loaded, with status codes?", options:[
     {t:"Network", ok:true, why:"In the Network panel, each request has a row with its name, status, type, size and timing."},
     {t:"Console", why:"The Console shows messages and errors, and you can run JavaScript in it. The list of requests is in Network."},
     {t:"Elements / Inspector", why:"This panel shows the HTML and CSS, but not the list of downloads."},
     {t:"Sources / Debugger", why:"You use this panel to read scripts and go through them step by step."}
   ]},
   {id:"t2u1-q41", lesson:"t2u1-l9", level:3, q:"Why does Chrome ask you to type `allow pasting` before your first paste into the Console?", options:[
     {t:"To make you stop and think, because pasted code can act as you on that site", ok:true, why:"Scammers trick people into pasting code that takes over their accounts. This extra step is a warning. If someone tells you to type it, stop."},
     {t:"To check that you can spell", why:"Chrome isn’t testing your spelling. This step is there to keep you safe."},
     {t:"Because pasting is slower than typing", why:"Chrome doesn’t care how fast you are. This step protects you from running a stranger’s code."},
     {t:"To accept a license agreement", why:"You aren’t agreeing to any license here. The step warns you about a common scam."}
   ]},
   {id:"t2u1-q43", lesson:"t2u1-l9", level:3, q:"Kenji opens the Network panel on his page and sees no rows at all. What should he do?", options:[
     {t:"Reload the page with the panel open; it only records while open", ok:true, why:"The panel doesn’t list requests that were made before Kenji opened it."},
     {t:"Conclude that his page loaded no files", why:"Kenji’s page must have loaded at least its HTML. The panel just wasn’t recording at that moment."},
     {t:"Reinstall the browser", why:"The browser isn’t broken. Kenji only needs to reload the page with the panel open."},
     {t:"Switch to the Console to see the files", why:"The Console shows messages. Kenji will find the list of files in Network after a reload."}
   ]},
   {id:"t2u1-q44", lesson:"t2u1-l9", level:2, q:"Sione has only an iPhone. Which is the best way for him to practice reading errors in his own HTML, CSS and JavaScript today?", options:[
     {t:"Practice in the Web Lab", ok:true, why:"Safari on an iPhone has no DevTools or view source. In the Web Lab, Sione gets a live preview, and it explains errors with line numbers."},
     {t:"Open Safari’s Console on the iPhone", why:"Safari on an iPhone has no built-in Console. For Web Inspector, Sione would need a connected Mac."},
     {t:"Use view-source: in Safari", why:"Safari on an iPhone doesn’t support view source."},
     {t:"Wait until he buys a computer", why:"Sione doesn’t have to wait. He can already practice on his iPhone."}
   ]},
   {id:"t2u1-q56", lesson:"t2u1-l9", level:1, q:"Leo types `document.title` in the Console on a news site and presses Enter. What does he get?", options:[
     {t:"The page’s title: the words on the browser tab", ok:true, why:"The Console works out the value of what Leo typed and shows him the answer."},
     {t:"The main heading’s text, changed to “title”", why:"This line doesn’t change anything. It only asks for the title."},
     {t:"An error, because the Console can’t read pages", why:"The Console can read the current page and even change it."},
     {t:"The site’s password", why:"Passwords stay on the server, so the page doesn’t contain them."}
   ]},
   {id:"t2u1-q57", lesson:"t2u1-l9", level:3, q:"Elif opened her own page by double-clicking index.html. Its photo is missing, and the Network panel shows the photo’s row in red with “(failed)”. What should she do?", options:[
     {t:"Compare the photo’s path in the HTML with the real file name and folder", ok:true, why:"“(failed)” means that no file was found at that path, just like a 404 on a server. The cause is also the same: a wrong name, capital letter, folder or extension."},
     {t:"Upload the site first, so that the panel can show a real 404 status code", why:"Elif can find the problem now. If she uploads a wrong path, she’ll have the same problem online."},
     {t:"Ignore it, because it isn’t a 404", why:"“(failed)” is the same kind of problem as a 404. A page opened from a drive has no server, so there’s no status code."},
     {t:"Restart the browser", why:"The browser is fine. It looked in the place that the path gave and found nothing."}
   ]}
  ]
});
