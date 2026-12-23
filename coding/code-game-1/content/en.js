/* =====================================================================
   IH TRAINING · CODE & GAME LEVEL 1 — CONTENT (English draft, unlocked)
   Engine: ../assets/engine.js (Mini-courses engine + unlocked steps, stages, hero)
   - Translate ONLY the text inside quotes. Keep keys, ids, {placeholders}, links,
     file names, HTML tags and the numbers after  a:  (0 = first option).
   - Source: "EM courses – expected outcomes L1–L6" (tab L1–L6 outcomes, with the
     Product comments), the old C&G 1 mini-training (student projects) and the BO copy.
   - Module checks: the tutor answers ALL the questions, then checks. Only the score is
     shown, never which answer is right. 70% to pass, 3 tries.
   - unlocked: true → every step is open from the start; the checks still have to be
     passed for the training to be complete (LMS 'completed').
   - ?region=latam|brazil changes the course ID in the BO (2238 Spanish · 2196 Portuguese).
   ===================================================================== */
(function(){
  function intro(n){ return n + " Answer all of them, then check: you’ll see how many are correct and how many are incorrect. You need {pct}% and you have 3 tries."; }

window.EM2 = {
  id: "ih-code-game-1",               // LMS training id
  lang: "en",
  title: "Code & Game Level 1 · Tutor Training",
  chip: "Tutor training · Code & Game 1",
  footer: "kodland · Internal hiring · Code & Game Level 1",
  passPct: 70,
  maxTries: 3,
  unlocked: true,
  answerKey: true,            // review version: the right answers of every check are listed on the last page (Done)
  // Final survey → Google Sheet (same Apps Script as the other trainings; it creates the tab named in "tab")
  surveyUrl: "https://script.google.com/macros/s/AKfycbyz59venGaOX2Vh-XcC67yHGAOTv4VoUZIMEXjo1tC5uQGt8fkSJR4ieuwUJbIU5gXpcQ/exec",

  regions: {
    latam:  { badge: "LATAM", name: "Latin America · Spanish" },
    brazil: { badge: "BR", name: "Brazil · Portuguese" }
  },

  ui: {
    stepOf: "Step {n} of {total}",
    nextUp: "Next up",
    finish: "Finish the training",
    back: "← Back",
    next: "Continue →",
    start: "Let’s start →",
    welcome: "Welcome",
    done: "Done",
    menu: "Menu",
    menuHide: "Hide the menu: the content uses the whole screen",
    menuShow: "Show the menu",
    reviewMode: "Review mode",
    reviewTip: "Every step is open and every check is already completed, so you can review the content freely. Nothing is saved or sent to the LMS.",
    keyTakeaway: "Key takeaway:",
    howTitle: "Every step works the same way",
    outcomesTitle: "By the end you will:",
    secs: {
      exp: ["💡", "Explanation", "What you need to know"],
      ex:  ["👀", "Example", "See it in the real course"],
      you: ["✍️", "Your turn", "Try it yourself"]
    },
    regionLine: "{badge} · {name}",
    changeVersion: "Change version",
    tnLabel: "Teacher notes",
    cardN: "Card {n}",
    lessonN: "Lesson {n}",
    bonus: "Bonus lesson",
    timelineHint: "Tap a lesson to see what it’s about, its goal and what every student leaves with.",
    happens: "What it’s about",
    goal: "Lesson goal",
    result: "Each student leaves with",
    openProject: "Open the project",
    fileBox: "Drop a file here or click to upload",
    choose: "Choose…",
    openBo: "Open {name} in the BO · course {id}",
    idSoon: "ID coming soon",
    idBoxLabel: "Course ID in the BO",
    idBoxAll: "All regions",
    idBoxNote: "This is the course ID of your version. Always compare it with the course ID of your group.",
    boRegion: "Course ID for your version ({badge} · {region}): {id}. Compare it with the course ID of your group.",
    videoSoon: "Video coming soon: the link will be added here.",
    quizRight: "✅ Correct! ",
    quizWrong: "❌ Incorrect. Review the content above and try again.",
    wrongMark: "❌ Incorrect",
    checkAnswers: "Check my answers",
    answered: "{n}/{total} answered",
    retry: "↺ Try again",
    checkPass: "✅ {right} correct · {wrong} incorrect. Well done, you passed!",
    checkFail: "❌ {right} correct · {wrong} incorrect. You need {pct}%. Review the content above.",
    triesLeft: "Tries left: {n}.",
    noTries: "🔒 You’ve used your 3 tries. Write to your coordinator so they can review your case.",
    checkLocked: "🔒 Complete the step above first.",
    checksHint: "Tick every line to continue.",
    surveyTag: "Your opinion · no wrong answers",
    practiceDone: "✅ {right} of {total} sorted correctly. Above you see in green what you do in every lesson, and in pink what you chose that doesn’t belong. Go over the list again: this is your quality routine.",
    surveySend: "Send my answers",
    surveyThanks: "✅ <b>Thank you!</b> Your answers have been sent.",
    surveyMissing: "Answer all the marked questions to send.",
    surveyMulti: "You can choose more than one option.",
    surveyWrite: "Write your answer…",
    surveyOptional: "optional",
    surveyEmail: "Your Kodland corporate e-mail",
    surveyEmailPh: "name.surname@kodland.org",
    surveyEmailError: "Write your Kodland corporate e-mail (it ends in @kodland…).",
    surveyRegion: "Your region",
    surveyRegionPh: "Choose your region…",
    surveyRegionError: "Choose your region.",
    lockRule: "Every step is open: move through them freely. To complete the training, pass every module check.",
    lockedNext: "Complete this step to open the next one.",
    lockedStep: "🔒 This step opens when you complete the step before.",
    startLocked: "",
    finalTitle: "You’ve completed this part of the training! 🎉",
    finalText: "Now go back to the <b>LMS</b> to complete the training: the next step is waiting for you there. Good luck!",
    close: "Close",
    videoOpen: "Open in a new tab ↗",
    zoom: "Zoom",
    devLink: "🛠 Developer",
    devAll: "Mark all done",
    answerKeyTitle: "Answer key",
    answerKeyNote: "Review version: the right answers of every module check. Tap a check to open it."
  },

  intro: {
    kicker: "Code & Game · Level 1 · ages 8–9",
    title: "Get ready to teach Code & Game Level 1",
    lead: "You already know how a lesson in the BO works and how Kodland Sparks works: you learned it in the EM core training. Here you get to know <b>Code & Game Level 1</b>: what your students build, what happens in the first six lessons, and how to lead them so every child leaves with a game that works.",
    meta: ["⏱ About 45 min", "7 steps", "5 checks + 1 practice", "1 final survey", "After the EM core training"],
    outcomes: [
      "Know what Code & Game 1 is about and what your students build",
      "Know what happens in the first six lessons and what each student leaves with",
      "Know how to lead a lesson: show first, ask instead of fixing, protect the showcase",
      "Have Lesson 1 prepared: the starter project, Sparks, Robby and the usual problems"
    ]
  },

  /* ================= THE COURSE (timeline of the first six lessons) ================= */
  courses: {
    cg1: {
      icon: "🧩", name: "Code & Game 1",
      bo: { latam: "2238", brazil: "2196" },
      lessons: [
        { title: "Dance Party", meta: "Module 1 · 60 min · homework",
          happens: "The first lesson of the course. Your students meet the group and the world of the course, open a ready-made <b>Dance Party</b> project in Scratch inside Kodland Sparks, choose a character and build its dance. Then they ask <b>Robby</b>, the AI assistant, for a hint, add music and lights to the stage, and test, publish and share their show.",
          goal: "Understand <b>event → action → result</b>: pressing Space makes the character dance.",
          result: "Their own dance show: the character dances when Space is pressed, with music and a colour change on the stage. Published in Kodland Sparks, with the link handed in in the lesson card." },
        { title: "Portal Guardian: the hero and the crystals", meta: "Module 1 · 60 min · homework",
          happens: "A new game starts: <b>Portal Guardian</b>. The hero moves with the arrow keys, and your students build the crystal mechanic with growing independence: the first crystal from ready parts, the second by placing <i>show</i> and <i>hide</i>, the third by building the rule alone. The score goes 0 → 1 → 2 → 3, and the green flag resets everything.",
          goal: "Meet a <b>variable</b> (the score) and a <b>condition</b> (if touching the hero) through their own game.",
          result: "A hero that collects 3 crystals, each worth exactly 1 point, and a clean restart on the green flag. Game published, link handed in. At home: their own crystal costume made with AI." },
        { title: "Portal Guardian: dangers and the key", meta: "Module 1 · 60 min · homework",
          happens: "Same game, next level. Your students add a trap the hero reacts to, a key that appears only after the 3 crystals, and a portal that opens when the key is collected. The key tells the portal with a <b>message</b> (a broadcast), and touching the open portal shows the <b>WIN</b> screen.",
          goal: "Connect sprites with a message: <b>key → portal → WIN</b>.",
          result: "The full chain works: trap, key after 3 crystals, open portal, WIN screen. The level is still playable. Published and link handed in." },
        { title: "Portal Guardian: your own level and the finale", meta: "Module 1 · 60 min · homework",
          happens: "Launch day! The game already works, so today it gets their personality: a win screen made with AI (prompt → download → upload → rename → match the name in the portal block), a congratulations message (text <b>or</b> voice) and <b>one</b> personal touch. Then they publish, present their games and reflect on the module. You close with a teaser of the Magic Lab.",
          goal: "Finish, launch and present their first complete game.",
          result: "A game that runs from start to win, with their own win screen and one personal touch. Published, link handed in, presented to the group. End of Module 1." },
        { title: "Magic Lab: bringing the flask to life", meta: "Module 2 · 60 min · homework",
          happens: "A <b>new project</b> starts, not the crystal game. You show a GIF of the result first: Space makes the flask pulse, a click changes its colour and plays a sound. The blocks are already on the sprite, so your students connect them following the example, add one AI image and present their lab.",
          goal: "One event, one effect: explain what Space and a click do.",
          result: "A flask that pulses on Space and comes back to its normal size, and changes colour with the ‘Wand’ sound on click, plus one AI image. Published, with the link in the answer field of card 11." },
        { title: "Magic Lab: mixing ingredients", meta: "Module 2 · 60 min · homework",
          happens: "Same lab, same project. Crystal and Fire join the Flask, and your students build 2–3 <b>recipes</b> with <i>if … touching</i>, so each effect happens only with the right mix. For one recipe the AI gives an idea <b>in words</b>, and the student turns it into blocks.",
          goal: "Use conditions as recipes: “If … and …, then …”.",
          result: "2–3 working recipes, one of them from an AI text idea. Published and link handed in during the lesson, before the short presentation." }
      ]
    }
  },

  steps: [
    /* ================= 1 · MEET THE COURSE ================= */
    { id: "meet", g: "🧩 The course", t: "Meet Code & Game 1", k: "6 min",
      bridge: "Let’s meet <b>Code & Game Level 1</b>: who it’s for, what your students build, and what makes it special.",
      exp: [
        { t: "idBox", c: "cg1", name: "🧩 Code & Game Level 1" },
        { t: "callout", kind: "warn", e: "⚠️", html: "<b>Complete every activity carefully.</b> If the tasks of the training are not completed properly, you will be asked to retake the training." },
        { t: "hero", img: "media/course-cover.png", alt: "Code & Game Level 1 course cover", html: "Code & Game 1 is for <b>8–9 year olds</b> who want to make their own games. They start from a ready prototype in Scratch, see a result in the very first minutes, and step by step take more decisions themselves, until they present a project of their own at the end of the course." },
        { t: "facts", items: ["Ages 8–9", "40 lessons × 60 min", "9 modules", "Group lessons, led by you", "Scratch inside Kodland Sparks", "Robby, the AI assistant", "A published project every lesson"] },
        { t: "html", html: "<p>Your students build games in Scratch first, and later a book, apps and other projects, always inside <b>Kodland Sparks</b>. Every project is published and can be shown with a link, so their portfolio grows module by module.</p><p><b>Three ideas run through the whole course:</b></p>" },
        { t: "qa", cols: 2, items: [
          ["🧩 From prototype to their own project", "The first lessons start from a ready project, so the result appears straight away. Then the choices grow: tests, reasons, their own rules. By the last module the student works on their own."],
          ["🤖 The AI helps, the child decides", "Robby suggests a next step, gives ideas and helps to find errors. But it doesn’t program the game for the child: <b>the student builds and tests</b>."],
          ["🔍 Mistakes are part of making", "When something doesn’t work, ask: <i>“What should happen? What happened?”</i> One check at a time, so the child finds the cause instead of moving blocks around."],
          ["📣 Every lesson ends with a result", "The project is saved, published in Sparks and handed in with a link. At the end of each module the children present their games."]
        ]}
      ],
      ex: [
        { t: "html", html: "<p><b>What your students build:</b> here are two real projects published by Code & Game 1 students in Kodland Sparks. Open them, play them and get a feel for what a child of this age makes.</p>" },
        { t: "projects", items: [
          { title: "posion", img: "media/cg1-posion.webp", desc: "A Scratch project in a magic lab, with potions and a glowing portal.", href: "https://portfolio.kodland.org/sonia55667/cmva7brdz06mont01k3fsw4zb" },
          { title: "hamster scratch", img: "media/cg1-hamster.webp", desc: "“The Scratch hamster… yes, like the cat, but instead of a cat it’s a HAMSTERRRR” (translated from Spanish).", href: "https://portfolio.kodland.org/juanavalentina78262/cmv8vx5p50hb0qp2tg720knef" }
        ]},
        { t: "callout", kind: "tip", e: "💬", html: "Look for the <b>Feedback wanted</b> label on a project: the student turned on <b>Request feedback</b> when publishing. A short review in three parts (overall impression, strengths, one thing to improve) means a lot to a child." }
      ],
      sub: { ex: "What your students build" },
      you: [
        { t: "check", id: "cg1-meet", title: "Module check: meet the course",
          intro: intro("Four questions about the course."),
          questions: [
            { q: "Who is Code & Game 1 for?",
              o: ["Students aged 6 to 7, who are learning to read",
                  "Students aged 8 to 9, in 60-minute group lessons",
                  "Students aged 13 to 17, in 90-minute lessons",
                  "Only students who already code in Python"],
              a: 1 },
            { q: "What is Robby’s role in the lesson?",
              o: ["Robby builds the whole game so nobody falls behind",
                  "Robby grades the projects at the end of each module",
                  "Robby replaces the tutor when the group is very large",
                  "Robby suggests a next step; the student builds and tests"],
              a: 3 },
            { q: "A child’s game doesn’t work. Which question fits this course best?",
              o: ["“What should happen? What happened?”",
                  "“Why didn’t you copy my blocks exactly?”",
                  "“Do you want me to fix it for you quickly?”",
                  "“Shall we start a new project from zero?”"],
              a: 0 },
            { q: "How does every lesson end for the student?",
              o: ["With a written test about the blocks of the day",
                  "With the project saved on the tutor’s computer",
                  "With the project published in Sparks and the link handed in",
                  "With a printed screenshot of the game for the parents"],
              a: 2 }
          ]}
      ],
      key: "A ready prototype first, then more and more of their own choices: Robby suggests, the child decides, and every lesson ends with a published project." },

    /* ================= 2 · THE FIRST LESSONS ================= */
    { id: "lessons", g: "🧩 The course", t: "The first lessons, one by one", k: "12 min",
      bridge: "Now walk through the first six lessons, so you always know where your students are and where they’re going.",
      exp: [
        { t: "html", html: "<p><b>The first two modules</b> are about games in Scratch. In <b>Module 1</b> your students make a dance show and then one complete game, <b>Portal Guardian</b>, that grows lesson by lesson. In <b>Module 2</b>, the <b>Magic Lab</b>, they start a new project. After that come Space Collector, Lost Stories (a book) and more modules, all published in Sparks.</p>" },
        { t: "steps", items: [
          ["Module 1 · Creator Lab: games and AI", "Dance Party, then Portal Guardian over three lessons: crystals, then dangers and the key, then their own level and the finale."],
          ["Module 2 · Magic Lab", "A new project: a flask that comes to life, then ingredients that mix into recipes."],
          ["Modules 3 to 9", "Space Collector, Lost Stories and more projects, until each child presents a project of their own at the end of the course."]
        ]},
        { t: "timeline", c: "cg1" },
        { t: "callout", kind: "tip", e: "⏱", html: "<b>The minutes in the notes are a guide, not a deadline.</b> For example, in Lesson 1 the dance should work by about minute 37 and publishing happens around minutes 47–54. Being 3–5 minutes earlier or later is normal. From Module 2 on, the group already knows the format, so <b>all the planned activities are done in the lesson</b>: no card is optional." }
      ],
      ex: [
        { t: "html", html: "<p>Open <b>Code & Game 1</b> in the BO and find <b>Lesson 1, Dance Party</b>. Go through it card by card, as your students will see it, and read the Teacher notes of every card. The BO opens in full screen: close it with the <b>✕</b> on the right to come back.</p>" },
        { t: "boLink", c: "cg1", sim: "https://agathiceras.github.io/BO_Simulation_EM_Courses/#/course/{id}", btn: "Open Code & Game 1 in the BO · course {id}", note: "The lesson is in the language of your region’s course (Spanish for LATAM, Portuguese for Brazil)." }
      ],
      sub: { ex: "Lesson 1 in the BO" },
      you: [
        { t: "check", id: "cg1-lessons", title: "Module check: the first lessons",
          intro: intro("Four questions about the lessons."),
          questions: [
            { q: "In Lesson 1, what makes the character dance?",
              o: ["The green flag, every time the project starts",
                  "Robby, when the student asks it to dance",
                  "Pressing Space: the event starts the dance",
                  "A click on the stage with the right mouse button"],
              a: 2 },
            { q: "In Lesson 2, how does the work on the three crystals change?",
              o: ["Crystal 1 from ready parts, crystal 3 built alone",
                  "All three crystals are built alone from the start",
                  "The tutor builds the crystals and students watch",
                  "Robby builds crystal 1, the student builds crystal 2"],
              a: 0 },
            { q: "In Lesson 3, how does the portal know the key was collected?",
              o: ["The portal checks the score every second",
                  "The key sends a message (broadcast) to the portal",
                  "The student opens the portal by hand with a click",
                  "Robby tells the portal when the key disappears"],
              a: 1 },
            { q: "What is different at the start of Lesson 5?",
              o: ["Students continue the crystal game of Module 1",
                  "Students only present the games of Module 1",
                  "Students write the code of the game in Python",
                  "Students open a new project: the Magic Lab"],
              a: 3 }
          ]}
      ],
      key: "One game that grows lesson by lesson in Module 1, a new project in Module 2, and a published result at the end of every lesson." },

    /* ================= 3 · TOOLS AND PLATFORM ================= */
    { id: "tools", g: "🛠 Tools", t: "Tools and platform", k: "6 min",
      bridge: "A quick, friendly reminder of what you already know from the EM core training, and the tools of this course.",
      exp: [
        { t: "callout", kind: "tip", e: "📘", html: "<b>Remember:</b> lessons are not in the Wiki. Your guide is in the <b>Teacher notes</b> of each card in the BO, and the first card of each lesson has the whole plan." },
        { t: "qa", cols: 2, items: [
          ["🧩 Scratch inside Kodland Sparks", "Students open the project from the button in the lesson card. Each character (<b>sprite</b>) has its own blocks: click a sprite to see them. The <b>Stage</b> has its own scripts too."],
          ["🤖 Robby, the AI assistant", "It sits next to the editor. It suggests a next step, gives ideas and helps find errors. Collect the children’s ideas <b>before</b> asking Robby, then ask: “Does the hint fit?”"],
          ["🖼 AI images", "In some lessons students make an image with AI (a crystal, a trap, a win screen). If it fails or is slow, they use a ready costume or a backdrop from the Scratch library."],
          ["🔒 Safety with AI", "<b>No personal data in prompts</b>: no names, addresses, phone numbers or photos of themselves. Remind your students every time they use AI."]
        ]},
        { t: "html", html: "<p><b>Publish and hand in, every lesson.</b> Publishing in Sparks and handing in the link are <b>two different steps</b>:</p>" },
        { t: "steps", items: [
          ["Publish in Sparks", "The student gives the project a title and a description, chooses the visibility and publishes."],
          ["Check the visibility", "<b>Public is not mandatory.</b> What matters is that <b>you can open the link</b>. A project saved as <i>Only me</i> doesn’t open for anyone else."],
          ["Copy the link and hand it in", "The student opens the published project and copies the link from the browser’s address bar, pastes it in the answer field of the card and clicks <b>Submit</b>."]
        ]},
        { t: "html", html: "<p>Below are two short videos from the EM core training. Feeling confident that you remember how to find the content and how Sparks works? Go straight to the module check.</p>" },
        { t: "video", src: "https://drive.google.com/file/d/15FygE2GD1DvcpDvNTQdJsFP9LQry-q15/preview", title: "How to find the material and read the Teacher notes", open: "https://drive.google.com/file/d/15FygE2GD1DvcpDvNTQdJsFP9LQry-q15/view" },
        { t: "video", src: "https://drive.google.com/file/d/1u5o_igOwtIGBLedXGWH4eNktCBqx7Onf/preview", title: "Kodland Sparks", open: "https://drive.google.com/file/d/1u5o_igOwtIGBLedXGWH4eNktCBqx7Onf/view" },
        { t: "callout", kind: "ok", e: "🤝", html: "Sometimes the look of Sparks or of the Teacher notes changes from one lesson to another. Don’t worry: read the lesson goal, adapt to the new layout, and ask your regional mentor whenever you need help." }
      ],
      you: [
        { t: "check", id: "cg1-tools", title: "Module check: tools and platform",
          intro: intro("Four questions about the tools."),
          questions: [
            { q: "Where is the guide for each lesson?",
              o: ["In the Wiki, in the page of the course",
                  "In the message the parents receive",
                  "In the chat of the group, after the lesson",
                  "In the Teacher notes of each card in the BO"],
              a: 3 },
            { q: "A student published the project. Is the work handed in?",
              o: ["Yes: publishing in Sparks also hands it in",
                  "No: they still paste the link in the card and Submit",
                  "Yes, if Robby has already seen the project",
                  "No: they have to send a screenshot to the tutor"],
              a: 1 },
            { q: "Which visibility should a student choose when publishing?",
              o: ["Any visibility that lets the tutor open the link",
                  "Always Public, or the work doesn’t count",
                  "Always Only me, so nobody copies the game",
                  "No visibility: the project stays unpublished"],
              a: 0 },
            { q: "A student wants to use AI to make an image. What do you remind them?",
              o: ["To add their full name so the image is unique",
                  "To use another AI tool if Robby is busy",
                  "Never to put personal data in the prompt",
                  "To ask the tutor to write the prompt for them"],
              a: 2 }
          ]}
      ],
      key: "Teacher notes in the BO, Scratch and Robby in Sparks, and two steps at the end of every lesson: publish, then hand in the link." },

    /* ================= 4 · TEACHING IT WELL ================= */
    { id: "teach", g: "🧑‍🏫 How you teach", t: "Teaching it well", k: "10 min",
      bridge: "This is how you lead a Code & Game 1 lesson, and the habits that make your lessons great.",
      exp: [
        { t: "html", html: "<p><b>You lead the whole group.</b> You explain mostly by <b>showing and doing on your screen</b>: choose a character, find its blocks, connect them, press the key, look at the result. Then the children try it alone on their own project, and you guide them on <b>their</b> character, not on yours.</p><p><b>Lesson 1 in stages.</b> Each stage is as wide as its minutes. Tap a stage to see what happens.</p>" },
        { t: "stages", items: [
          { t: "👋 Welcome", time: "0–10", min: 10, html: "<p><b>Course intro (about 4 min)</b>: “Welcome to the park”, the world of the course in a few words and an example of the show. <b>Getting to know each other (about 6 min)</b>: every child says a few words; use their names from now on. Keep it fast: the first 10 minutes are about the group, not about tools.</p>" },
          { t: "🔍 Open and explore", time: "10–17", min: 7, html: "<p>Everybody opens the Dance Party project from the button in the lesson card. Show where the sprites and their blocks are, and let the children click around.</p>" },
          { t: "💃 Create your dance", time: "17–37", min: 20, html: "<p><b>The main practice.</b> About 3 min to explain, 10 min to build and fix, 4 min to compare two pauses and choose one, 3 min to test. Show first, then they do it. When something fails, ask: <i>“What should happen? What happened?”</i> and wait for them to run it again.</p>" },
          { t: "🎵 Robby + music & lights", time: "37–47", min: 10, html: "<p>Collect the children’s ideas first, then ask Robby. “Does the hint fit?” The student builds and tests the music and the colour change on the stage.</p>" },
          { t: "📤 Test & share", time: "47–54", min: 7, html: "<p>Test, save, publish in Sparks and hand in the link in the card. <b>Never cut this.</b></p>" },
          { t: "🎉 Show", time: "54–60", min: 6, html: "<p>2–3 volunteers show their dance. Classmates name one detail they liked or ask the author a question. Then a short reflection and the homework: a second dancer, test, save, send the link (a third dancer is extra).</p>" }
        ]},
        { t: "qa", cols: 2, items: [
          ["👀 Show first, then they do it", "Explain by doing on your screen, one action at a time. Then let them try alone before you guide."],
          ["❓ Ask instead of fixing", "“What should happen? What happened?” Suggest one check and wait for a re-run. Don’t move the blocks for them."],
          ["🪜 More guidance early, more freedom later", "In Lesson 2: crystal 1 from ready parts, crystal 2 they place <i>show/hide</i>, crystal 3 they build the rule alone."],
          ["🤖 Ideas first, then Robby", "Collect the children’s ideas before asking Robby. The AI suggests; the child decides, builds and tests."],
          ["💬 Feedback in the show", "<b>Name + what worked + one tip</b>: “Lia, your robot dances with a very clear rhythm. Tip: try a shorter pause.” Never compare children."],
          ["🧠 Check the idea on their project", "Ask the child to point to the block that starts the dance and say what happens after pressing the key: <b>event → action → result</b>."]
        ]},
        { t: "callout", kind: "warn", e: "🚫", html: "<b>Never cut:</b> the main practice of the day, testing, saving, publishing and handing in the link, the short showcase with reflection, and the homework explanation." },
        { t: "callout", kind: "tip", e: "⏱", html: "<b>Start on time</b>, and use the minutes as a guide: 3–5 minutes earlier or later is normal. How many children present depends on the lesson and on the size of your group; you see every project through the link they hand in." }
      ],
      you: [
        { t: "check", id: "cg1-teach", title: "Module check: leading your lesson",
          intro: intro("Four situations from your own lessons."),
          questions: [
            { q: "A child says: “My character doesn’t dance!” What do you do first?",
              o: ["I share my screen and fix the blocks in their project",
                  "I ask what should happen and what happens, then they re-run it",
                  "I tell them to start the project again from the beginning",
                  "I ask Robby to write the correct script for the child"],
              a: 1 },
            { q: "It’s time to use Robby for the music. How do you start?",
              o: ["I collect the children’s ideas first, then we ask Robby",
                  "I ask Robby myself and read the answer to the group",
                  "I let Robby choose the music for every child",
                  "I skip Robby: the children could get confused"],
              a: 0 },
            { q: "At minute 40 your group is about 4 minutes behind the plan. What do you do?",
              o: ["I skip publishing today and leave it for homework",
                  "I cancel the showcase so everybody can finish",
                  "I end the lesson when the dances work, without a showcase",
                  "It’s normal: I keep going and protect publishing and the show"],
              a: 3 },
            { q: "In the show, Tom plays his dance. Which feedback follows the rule?",
              o: ["“Great job, everybody did really well today.”",
                  "“Your dance is better than Ana’s, well done.”",
                  "“Tom, the jump is very clear. Tip: try a shorter pause.”",
                  "“It’s fine, but there were some mistakes in it.”"],
              a: 2 }
          ]}
      ],
      key: "Show first, let them try, ask instead of fixing, and protect publishing and the showcase in every lesson." },

    /* ================= 5 · PREPARE LESSON 1 ================= */
    { id: "prep", g: "🧑‍🏫 How you teach", t: "Prepare Lesson 1", k: "10 min",
      bridge: "Lesson 1 is where children feel whether this course is for them. Let’s prepare it well.",
      exp: [
        { t: "html", html: "<p><b>Lesson 1 goal:</b> every child’s chosen character dances when Space is pressed, and the child can point to the event block and explain what happens.</p><p><b>Each student leaves with:</b> their own dance show with music and a colour change on the stage, <b>published</b> in Sparks with a visibility you can open, and the link handed in in the card.</p><p><b>Before the lesson</b>, do these steps yourself:</p>" },
        { t: "steps", items: [
          ["Read every Teacher note", "Card 1 first (the whole plan), then the notes of every card, at least one day before."],
          ["Watch the preparation video", "It’s in the Teacher notes of card 1. You can watch it below, too."],
          ["Open the starter project", "Open Dance Party from the lesson button, as your students will."],
          ["Check Sparks end to end", "Sign in, check that Robby answers, save, publish, and make sure the changes are saved in the student’s own project."]
        ]},
        { t: "video", title: "Lesson 1 preparation video (from the Teacher notes)",
          srcBy: { latam: "https://drive.google.com/file/d/1TvL__aHHIlrd1S1k6laoY1O_ABJy4dpp/preview", brazil: "https://drive.google.com/file/d/1j2d9qRKMes3ex7JhIGG4Mt3k4m-J_7IG/preview" },
          noteBy: { latam: "in Spanish, as the course of your region", brazil: "in Portuguese, as the course of your region" } },
        { t: "html", html: "<p><b>A real Lesson 1.</b> Watch how a tutor leads this lesson with a real group: the welcome, the main practice, the moments where students get stuck and the end of the lesson. Notice what the tutor does at each stage: the questions in the module check below are about the same moments.</p>" },
        { t: "video", src: "https://drive.google.com/file/d/1sVpql1J4iSdtMwcdZxMftPjk95b2rkcU/preview", title: "A real Lesson 1 of Code & Game 1", open: "https://drive.google.com/file/d/1sVpql1J4iSdtMwcdZxMftPjk95b2rkcU/view" },
        { t: "html", html: "<p><b>What might go wrong, and what to do.</b> Tap each one.</p>" },
        { t: "acc", items: [
          ["💃", "Space doesn’t start the dance", "Ask the child to click on the stage first, then check that the commands are attached to the event block and that the actions are inside the <b>repeat</b>."],
          ["🧱", "A block came off", "In the Robot, the ‘bounce on edge’ block can get detached; in the Hero, the ‘switch costume to hero-idle’ block. Look for loose blocks and attach them again."],
          ["🎵", "Music and colour don’t work together", "The Stage needs <b>two separate scripts</b>: one for the music and one for the colour, each with its own green flag and its own <b>forever</b>."],
          ["🤖", "Robby suggests something else", "If Robby answers about another improvement, help the child make the question about the music clearer, then ask again."],
          ["🔗", "The link doesn’t open", "Check that publishing finished. If it still doesn’t open, the project is probably saved as <i>Only me</i>: the child changes the visibility and publishes again. The link stays the same."],
          ["📋", "The wrong link was handed in", "The link must be the page of the <b>published project</b>, copied from the address bar. Help the child copy it again and resubmit."]
        ]},
        { t: "callout", kind: "tip", e: "😊", html: "<b>Make the first lesson safe and fun.</b> Adapt your language and pace to 8–9 year olds, celebrate the first dance out loud, and keep the last minutes for the show." }
      ],
      you: [
        { t: "check", id: "cg1-prep", title: "Module check: prepare Lesson 1",
          intro: intro("Four questions about Lesson 1."),
          questions: [
            { q: "Space doesn’t start a child’s dance. What do you check first?",
              o: ["That the child clicked the stage and the blocks are attached",
                  "That the child has written the right code in Python",
                  "That Robby is switched on for the whole group",
                  "That the project is published as Public"],
              a: 0 },
            { q: "Music and the colour change don’t work together on the Stage. Why?",
              o: ["The Stage can only run one effect in each lesson",
                  "The child has to ask Robby to join the two effects",
                  "The music must be added to the character, not the Stage",
                  "The Stage needs two scripts, each with a flag and forever"],
              a: 3 },
            { q: "What does every child have at the end of Lesson 1?",
              o: ["A complete Portal Guardian game with three crystals",
                  "A dance show on Space with music and lights, published",
                  "A drawing of a character, saved on their computer",
                  "A list of Scratch blocks copied into a notebook"],
              a: 1 },
            { q: "What is part of your preparation for Lesson 1?",
              o: ["Reading only the title of each card before class",
                  "Preparing a finished dance for each child to copy",
                  "Opening the starter project and testing Robby, saving and publishing",
                  "Asking the children to install Scratch at home first"],
              a: 2 }
          ]}
      ],
      key: "Read every note, open the starter project, test Sparks and Robby end to end, and know the usual problems before the children meet them." },

    /* ================= 6 · QUALITY ================= */
    { id: "quality", g: "🧑‍🏫 How you teach", t: "Your quality list", k: "4 min",
      bridge: "Almost done! This is the routine that keeps the quality of your lessons high, in every one of them.",
      exp: [
        { t: "html", html: "<p>Before and during <b>every</b> lesson, not only the first one, follow the same routine. These are also the things a mentor looks for when they watch one of your lessons.</p>" }
      ],
      you: [
        { t: "check", id: "cg1-quality", sort: true, practice: true, title: "Is it part of your quality routine?",
          intro: "This is a practice, not an evaluation. Sort each action: do you do it in your lessons, or not? Answer all of them, then check: you’ll see the right answers, so your routine is clear.",
          o: ["✅ I do it", "❌ I don’t do it"],
          questions: [
            { q: "🔎 I check that the course ID is the one of my group", a: 0 },
            { q: "📚 I read card 1 and the Teacher notes of every card before I teach", a: 0 },
            { q: "🎯 At the start I tell the group what they will have at the end of the lesson", a: 0 },
            { q: "📖 I explain every block in detail before I show the result", a: 1 },
            { q: "👀 I show it on my screen first, then the children do it on their project", a: 0 },
            { q: "🛠 When a child is stuck, I move the blocks in their project myself", a: 1 },
            { q: "❓ I ask “What should happen? What happened?” and wait for a re-run", a: 0 },
            { q: "🤖 I let Robby build the game so the slower children keep up", a: 1 },
            { q: "⏱ I use the minutes as a guide: a few minutes earlier or later is fine", a: 0 },
            { q: "⏳ If we are late, I leave publishing for homework", a: 1 },
            { q: "🔒 I ask every child to publish as Public, or the work doesn’t count", a: 1 },
            { q: "📤 Every child publishes, pastes the link in the card and clicks Submit", a: 0 },
            { q: "🏆 In the show I say which game is the best one", a: 1 },
            { q: "🏁 I close with a recap, a reflection question, the homework and the next lesson", a: 0 }
          ]}
      ],
      key: "Same routine, every lesson: goal, show first, ask instead of fixing, publish and hand in, show and reflect." },

    /* ================= 7 · FINAL SURVEY → Google Sheet ================= */
    { id: "survey", g: "🧑‍🏫 How you teach", t: "Your opinion", k: "3 min",
      bridge: "Before you finish, tell us how it went. Your answers help us improve the training and the support tutors get.",
      you: [
        { t: "survey", id: "final", tab: "IH Code & Game 1 · final", e: "💬",
          identity: true, region: "latam",
          regions: [["latam","LATAM (incl. Spain)"],["brazil","Brazil"],["uk","UK"],["usa","USA"],["apac","APAC"],["italy","Italy"],["poland","Poland"],["mena","MENA"],["indonesia","Indonesia"],["gcc","GCC"],["cis","CIS"]],
          title: "Satisfaction survey",
          intro: "It isn’t a test: there are no right or wrong answers. Send it to finish this part of the training.",
          questions: [
            { id: "confidence", type: "choice", q: "How confident do you feel about teaching this course after completing the training?",
              o: ["Very confident", "Confident", "Somewhat confident", "Not very confident", "Not confident at all"] },
            { id: "support_needed", type: "multi", other: true, q: "What additional resources or support would help you feel more confident teaching this course?",
              o: ["Additional lesson explanations or examples", "More practical demonstrations", "Video tutorials or lesson recordings", "Additional teaching materials or resources", "More information about the course content", "More guidance on how to conduct the lessons", "More opportunities to practice", "I don't need any additional support", "Other"],
              otherPh: "Tell us what other support would help…" },
            { id: "usefulness", type: "choice", q: "Overall, how useful did you find the training?",
              o: ["Very useful", "Useful", "Somewhat useful", "Not very useful", "Not useful at all"] },
            { id: "quality_guidance", type: "choice", q: "How would you rate the guidance and information about the expected teaching quality and how to conduct the lessons?",
              o: ["Excellent", "Good", "Fair", "Poor", "Very poor"] },
            { id: "suggestions", type: "open", q: "What suggestions or recommendations would you give us to improve this training?" },
            { id: "course_comments", type: "open", optional: true, q: "Do you have any other comments about the course content or its lessons?" }
          ]}
      ],
      key: "Now go back to the LMS to complete the training. Good luck!" }
  ],

  end: {
    title: "You’ve finished this part! 🎉",
    lead: "You know Code & Game 1 lesson by lesson, and Lesson 1 is prepared. Before every next lesson: check the course ID, read card 1 and every Teacher note, and test Sparks and Robby. Now go back to the <b>LMS</b> to complete the training."
  }
};
})();
