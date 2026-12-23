/* =====================================================================
   IH TRAINING · CODE & GAME LEVEL 3 — CONTENT (English draft, unlocked)
   Engine: ../assets/engine.js (Mini-courses engine + unlocked steps, stages, hero)
   - Translate ONLY the text inside quotes. Keep keys, ids, {placeholders}, links,
     file names, HTML tags and the numbers after  a:  (0 = first option).
   - Source: "EM courses – expected outcomes L1–L6" (tab L1–L6 outcomes, with the
     Product comments), the old C&G 3 mini-training (student projects) and the BO copy.
   - Module checks: the tutor answers ALL the questions, then checks. Only the score is
     shown, never which answer is right. 70% to pass, 3 tries.
   - unlocked: true → every step is open from the start; the checks still have to be
     passed for the training to be complete (LMS 'completed').
   - ?region=latam|brazil changes the course ID in the BO (2236 Spanish · 2198 Portuguese).
   ===================================================================== */
(function(){
  function intro(n){ return n + " Answer all of them, then check: you’ll see how many are correct and how many are incorrect. You need {pct}% and you have 3 tries."; }

window.EM2 = {
  id: "ih-code-game-3",               // LMS training id
  lang: "en",
  title: "Code & Game Level 3 · Tutor Training",
  chip: "Tutor training · Code & Game 3",
  footer: "kodland · Internal hiring · Code & Game Level 3",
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
    kicker: "Code & Game · Level 3 · ages 13–17",
    title: "Get ready to teach Code & Game Level 3",
    lead: "You already know how a lesson in the BO works and how Kodland Sparks works: you learned it in the EM core training. Here you get to know <b>Code & Game Level 3</b>: what your students build, what happens in the first six lessons, and how to coach teenagers who create with AI and learn to understand, test and own their code.",
    meta: ["⏱ About 45 min", "7 steps", "5 checks + 1 practice", "1 final survey", "After the EM core training"],
    outcomes: [
      "Know what Code & Game 3 is about and what your students build",
      "Know what happens in the first six lessons and what each student leaves with",
      "Know how to coach: check the AI’s answer, expected vs observed, one change at a time",
      "Have Lesson 1 prepared: the AI Helper, the Sparks Studio, the backup project and the usual problems"
    ]
  },

  /* ================= THE COURSE (timeline of the first six lessons) ================= */
  courses: {
    cg3: {
      icon: "💻", name: "Code & Game 3",
      bo: { latam: "2236", brazil: "2198" },
      lessons: [
        { title: "First game prototype", meta: "Module 1 · 90 min · homework",
          happens: "The first lesson of the course. The group meets and makes a quick map of their interests, then moves fast to the game. Each student writes a prompt for the <b>Kodland AI Helper</b>, checks its answer (one complete HTML file, the game elements they asked for, no external files), pastes it in the Sparks Studio, runs it in the <b>live preview</b>, saves it in a slot, tests it and publishes it.",
          goal: "Create a working game prototype with AI, and learn to check what the AI gives back.",
          result: "A working arcade game prototype saved in a Sparks slot: game area, character and objects visible, controls that respond, a main action that changes the score. Tested and published with a visibility you can open (Public is not required)." },
        { title: "How the game works", meta: "Module 1 · 90 min · homework",
          happens: "From a ready prototype to understanding how it’s made. Your students split the code into <b>HTML, CSS and JavaScript</b> sections with the AI, and the game must look and behave as before. Then they find the movement parameter in the JavaScript and run an experiment: the starting speed and two new values, a prediction before each run, and a comparison after it.",
          goal: "Understand what HTML, CSS and JS each do, and run a controlled experiment: predict → change → run → compare → conclude.",
          result: "The same working game, now in three sections, with a speed value they chose and re-tested. Saved and published. <b>Every student</b> shows the project and explains one change and its effect." },
        { title: "Visual representation of the game", meta: "Module 1 · 90 min · homework",
          happens: "Your students give the game their own look. A short shared Whiteboard for ideas (theme, character, scene or object), then they create two images with Pixel Art or the AI Helper and connect them in the code: first the character, then a background or an item. They run the game after every change, so controls, speed and rules stay the same.",
          goal: "Connect their own images to the code without breaking the game.",
          result: "A game with 2 images they made or chose, controls and rules unchanged, one connection point they can show in the code, published with the images visible (around minute 80)." },
        { title: "Object interaction", meta: "Module 1 · 90 min · homework",
          happens: "The Module 1 final. Each student changes <b>one interaction rule</b> or adds a simple bonus, and explains it as <b>event → condition → reaction</b>. They test it with the interaction, without it, and after a re-run. Then they publish, share the link in the chat, write a self-assessment, and <b>every student presents</b> in the showroom.",
          goal: "Change the logic of the game and test it properly: the positive case, the negative case, and a re-run.",
          result: "One changed rule or bonus that works, the related code lines explained, the final version published in Kodland Sparks with the link in the chat (around minute 57), and a presentation in the showroom." },
        { title: "First interactive prototype", meta: "Module 2 · 90 min · homework",
          happens: "Module 2, <b>My Universe</b>, begins: an interactive website. You show the finished site first, then its parts, then the students build their own. They write a specific prompt (the type of product, the blocks it needs, an action and its reaction), run the result and check it: find the three parts, try the action, ask about one block they don’t understand.",
          goal: "HTML = structure, CSS = look, JS = behaviour: see it in their own working site.",
          result: "A first interactive website running in the live preview, without critical errors, with its main blocks visible and at least one element reacting to a user action. Published, with the link in the answer field of card 11." },
        { title: "Concept and architecture", meta: "Module 2 · 90 min · homework",
          happens: "Your students turn their prototype into a project with a clear concept: who it’s for and what it’s for, four architecture models, a section map, a check with the AI (“Suggest structure options”, “Check my plan”), and then the main practice, <b>Restructure your prototype</b> (23 min), one change at a time.",
          goal: "Plan the structure of a digital product, and use the AI to plan and check, not to write the whole code.",
          result: "A restructured project whose sections match the theme and the audience, with navigation that leads to the planned parts, one architecture decision they can explain, and the link of the published project in the card." }
      ]
    }
  },

  steps: [
    /* ================= 1 · MEET THE COURSE ================= */
    { id: "meet", g: "💻 The course", t: "Meet Code & Game 3", k: "6 min",
      bridge: "Let’s meet <b>Code & Game Level 3</b>: who it’s for, what your students build, and what makes it special.",
      exp: [
        { t: "idBox", c: "cg3", name: "💻 Code & Game Level 3" },
        { t: "callout", kind: "warn", e: "⚠️", html: "<b>Complete every activity carefully.</b> If the tasks of the training are not completed properly, you will be asked to retake the training." },
        { t: "hero", img: "media/course-cover.png", alt: "Code & Game Level 3 course cover", html: "Code & Game 3 is for <b>13–17 year olds</b>. They start from a prototype that already works, created with AI, and turn it step by step into a product of their own: a browser game, an interactive website, an AI character, a detective game and more, all published in Kodland Sparks." },
        { t: "facts", items: ["Ages 13–17", "40 lessons × 90 min", "7 modules", "Group lessons, led by you", "Kodland Sparks Studio", "AI Helper + AI Tutor", "HTML · CSS · JavaScript · Python"] },
        { t: "callout", kind: "warn", e: "⚠️", html: "<b>This is not a syntax course.</b> Students don’t write large amounts of code. They find the right block in HTML, CSS, JavaScript or Python, make a change, and explain how it affects the product. Errors and failed generations are a normal part of development." },
        { t: "qa", cols: 2, items: [
          ["🧩 From prototype to their own solution", "In the first modules the student starts from a prototype: studies the code, changes data and functions, checks the result. In the final project they choose the idea, the base and the scope of their MVP (the smallest version that works)."],
          ["🤖 Two AIs, two jobs", "The <b>AI Helper</b> writes starter code (and later images). The <b>AI Tutor</b> helps to understand the code and find the cause of a problem. The student checks, adapts and decides."],
          ["🔒 Safe with AI", "<b>No personal data, passwords or API keys</b> in prompts, in the code or in the assets."],
          ["🌐 A portfolio that grows", "Every module ends with a published project. At the end, the student presents their own project and explains what they built on their own."]
        ]}
      ],
      ex: [
        { t: "html", html: "<p><b>What your students build:</b> here are two browser games published by students in Kodland Sparks. Open them and play them.</p>" },
        { t: "projects", items: [
          { title: "Neon Collector", img: "media/cg3-neon-collector.webp", desc: "A neon browser game, published with Request feedback turned on to hear from the community.", href: "https://portfolio.kodland.org/C.Bermudez/cmtgq8unc1c8gny2tc2gbmd0p" },
          { title: "Escapa del laboratorio de neón", img: "media/cg3-neon-lab.png", desc: "An escape game from a neon lab (the title is in Spanish: “Escape from the neon lab”).", href: "https://portfolio.kodland.org/teststudentilfi.ilfi/cmtjkrt8m0fqtpa2t90sq4u9i" }
        ]},
        { t: "callout", kind: "tip", e: "💬", html: "Look for the <b>Feedback wanted</b> label: the student turned on <b>Request feedback</b> when publishing. Feedback in three parts (overall impression, strengths, what to improve) is part of this course from Module 1." }
      ],
      sub: { ex: "What your students build" },
      you: [
        { t: "check", id: "cg3-meet", title: "Module check: meet the course",
          intro: intro("Four questions about the course."),
          questions: [
            { q: "Who is Code & Game 3 for?",
              o: ["Students aged 8 to 9, in 60-minute lessons",
                  "Students aged 10 to 12, with block coding only",
                  "Only students who already work as developers",
                  "Students aged 13 to 17, in 90-minute group lessons"],
              a: 3 },
            { q: "What do your students mostly do with code in this course?",
              o: ["Find the right block, change it and explain the effect",
                  "Memorise the syntax and write every line from zero",
                  "Copy the code from the tutor’s screen, line by line",
                  "Only read code, without ever changing anything"],
              a: 0 },
            { q: "What is the difference between the AI Helper and the AI Tutor?",
              o: ["The AI Tutor writes the code; the Helper only grades it",
                  "They are the same AI with two different names",
                  "The Helper writes starter code; the Tutor helps understand it",
                  "The Helper is for the tutor; the Tutor is for parents"],
              a: 2 },
            { q: "Which of these can go into a prompt?",
              o: ["The student’s password, so the AI can save the game",
                  "A description of the game and the rules it needs",
                  "An API key, so the game can use another service",
                  "The student’s home address, for a map in the game"],
              a: 1 }
          ]}
      ],
      key: "Not a syntax course: students create with AI, find the right block, change it, test it and explain it, and the project becomes theirs." },

    /* ================= 2 · THE FIRST LESSONS ================= */
    { id: "lessons", g: "💻 The course", t: "The first lessons, one by one", k: "12 min",
      bridge: "Now walk through the first six lessons, so you always know where your students are and where they’re going.",
      exp: [
        { t: "html", html: "<p><b>Module 1</b> is an arcade game: it goes from a first prototype made with AI to a game with its own look and its own logic, published. <b>Module 2</b>, <b>My Universe</b>, is an interactive website.</p>" },
        { t: "steps", items: [
          ["Module 1 · Arcade game", "Prototype → how it works (HTML, CSS, JS) → its own look → its own logic and the launch."],
          ["Module 2 · My Universe", "An interactive website: prototype, concept and architecture, interactivity, content and data, user experience, final version."],
          ["Modules 3 to 7", "An AI character in Python, a detective game, a recommendation service, a 2D world generator and, at the end, their own project."]
        ]},
        { t: "timeline", c: "cg3" },
        { t: "callout", kind: "tip", e: "⏱", html: "<b>The minutes in the notes are a guide, not a deadline.</b> Being 3–5 minutes earlier or later is normal. In Lesson 1, if the group runs late you may shorten the testing and debugging stage, but keep the <b>publication, the showcase and the reflection</b>." }
      ],
      ex: [
        { t: "html", html: "<p>Open <b>Code & Game 3</b> in the BO and find <b>Lesson 1, First game prototype</b>. Go through it card by card, as your students will see it, and read the Teacher notes of every card. The BO opens in full screen: close it with the <b>✕</b> on the right to come back.</p>" },
        { t: "boLink", c: "cg3", sim: "https://agathiceras.github.io/BO_Simulation_EM_Courses/#/course/{id}", btn: "Open Code & Game 3 in the BO · course {id}", note: "The lesson is in the language of your region’s course (Spanish for LATAM, Portuguese for Brazil)." }
      ],
      sub: { ex: "Lesson 1 in the BO" },
      you: [
        { t: "check", id: "cg3-lessons", title: "Module check: the first lessons",
          intro: intro("Four questions about the lessons."),
          questions: [
            { q: "In Lesson 1, what should a good answer from the AI Helper look like?",
              o: ["One complete HTML file, with no external files",
                  "Several files that the student joins by hand",
                  "Half of the code, so the student writes the rest",
                  "A link to a game that someone else published"],
              a: 0 },
            { q: "In Lesson 2, what is the speed experiment about?",
              o: ["Finding the one correct speed the tutor has in mind",
                  "Making the game as fast as possible to win",
                  "Predict, change the value, run, compare, conclude",
                  "Asking the AI which speed is the best one"],
              a: 2 },
            { q: "In Lesson 4, who presents in the showroom?",
              o: ["Only the students who finished early",
                  "Two or three volunteers chosen by the tutor",
                  "Nobody: the links are enough in this lesson",
                  "Every student presents their game"],
              a: 3 },
            { q: "How do you start Lesson 5, My Universe?",
              o: ["With a long explanation of every HTML tag",
                  "By showing the finished site first, then its parts",
                  "By asking students to write the site from zero",
                  "With a quiz about the arcade game of Module 1"],
              a: 1 }
          ]}
      ],
      key: "One game that becomes theirs in Module 1, an interactive website in Module 2, and a published, explained result at the end of every lesson." },

    /* ================= 3 · TOOLS AND PLATFORM ================= */
    { id: "tools", g: "🛠 Tools", t: "Tools and platform", k: "6 min",
      bridge: "A quick, friendly reminder of what you already know from the EM core training, and the tools of this course.",
      exp: [
        { t: "callout", kind: "tip", e: "📘", html: "<b>Remember:</b> lessons are not in the Wiki. Your guide is in the <b>Teacher notes</b> of each card in the BO, and the first card of each lesson has the whole plan." },
        { t: "qa", cols: 2, items: [
          ["💻 Sparks Studio (WEB_JS)", "Students paste the code in the editor of their project, run it in the <b>live preview</b>, save it in a slot and reopen it in the next lesson."],
          ["🤖 Kodland AI Helper", "It writes the starter code from the student’s prompt, and later it creates images and returns updated code. The student always checks the answer before using it."],
          ["🧑‍🏫 AI Tutor", "Inside the project. It helps to understand the code, find the right lines and the cause of an error. It doesn’t write the solution for the student."],
          ["🛟 Backup project", "Every lesson has a prepared backup project in the Teacher notes. Use it calmly when a student’s code is lost or the AI step takes too long."]
        ]},
        { t: "html", html: "<p><b>Publish and hand in, every lesson.</b> Publishing in Sparks and handing in the link are <b>two different steps</b>:</p>" },
        { t: "steps", items: [
          ["Publish in Sparks", "The student publishes the project with a title, a description and the visibility they choose."],
          ["Check that you can open it", "<b>Public is not required.</b> What matters is that you can open the link. If a private link doesn’t open, the student shows the game on their own screen."],
          ["Hand in the link", "The student copies the link of the published project and pastes it in the answer field of the card (or in the chat, when the lesson asks for it)."]
        ]},
        { t: "html", html: "<p>Below are two short videos from the EM core training. Feeling confident that you remember how to find the content and how Sparks works? Go straight to the module check.</p>" },
        { t: "video", src: "https://drive.google.com/file/d/15FygE2GD1DvcpDvNTQdJsFP9LQry-q15/preview", title: "How to find the material and read the Teacher notes", open: "https://drive.google.com/file/d/15FygE2GD1DvcpDvNTQdJsFP9LQry-q15/view" },
        { t: "video", src: "https://drive.google.com/file/d/1u5o_igOwtIGBLedXGWH4eNktCBqx7Onf/preview", title: "Kodland Sparks", open: "https://drive.google.com/file/d/1u5o_igOwtIGBLedXGWH4eNktCBqx7Onf/view" },
        { t: "callout", kind: "ok", e: "🤝", html: "If publishing itself is technically unavailable, the student shows the working result from the Studio and you record the issue: don’t mark it as published. Your regional mentor is always there to help." }
      ],
      you: [
        { t: "check", id: "cg3-tools", title: "Module check: tools and platform",
          intro: intro("Four questions about the tools."),
          questions: [
            { q: "Where does a student run the game after pasting the code?",
              o: ["In a new browser tab, from the downloads folder",
                  "In the live preview of the Sparks Studio",
                  "In the AI Helper chat window",
                  "In the BO, in the lesson card"],
              a: 1 },
            { q: "A student’s code is lost and the fix would take too long. What do you do?",
              o: ["The student uses the backup project and goes on",
                  "The student waits until the next lesson",
                  "I write the whole game again for the student",
                  "The student watches a classmate’s screen"],
              a: 0 },
            { q: "A student published the game but the private link doesn’t open for you. What now?",
              o: ["The work doesn’t count: they must publish it as Public",
                  "I mark it as published anyway and move on",
                  "The student deletes the project and starts again",
                  "The student shows the game running on their own screen"],
              a: 3 },
            { q: "What does the AI Tutor do?",
              o: ["It writes the full solution for the student",
                  "It publishes the project in Sparks",
                  "It helps to understand the code and find the error",
                  "It chooses the theme of the game"],
              a: 2 }
          ]}
      ],
      key: "Studio for building, AI Helper for starter code, AI Tutor for understanding, a backup when you need it, and a link you can open at the end of every lesson." },

    /* ================= 4 · TEACHING IT WELL ================= */
    { id: "teach", g: "🧑‍🏫 How you teach", t: "Teaching it well", k: "10 min",
      bridge: "This is how you lead a Code & Game 3 lesson, and the habits that make your lessons great.",
      exp: [
        { t: "html", html: "<p><b>You lead the whole group</b>, and you coach more than you explain. A quick demo, then independent work. You help students phrase their prompts, check what the AI gives back, and find the cause of a problem themselves.</p><p><b>Lesson 1 in stages.</b> Each stage is as wide as its minutes. Tap a stage to see what happens.</p>" },
        { t: "stages", items: [
          { t: "🚀 Course intro", time: "0–5", min: 5, html: "<p>Five minutes at most: what they can create in this course. No syntax and no list of every lesson topic.</p>" },
          { t: "🤝 Team intro", time: "5–15", min: 10, html: "<p>Build a map of the group’s interests, then move fast to the game.</p>" },
          { t: "🎮 Prototype with the AI Helper", time: "15–60", min: 45, html: "<p><b>The main practice.</b> Help each student phrase the prompt and check the answer: one complete HTML file, the game elements they asked for, no external dependencies. Paste, run in the live preview, save in a slot. When something breaks: expected vs observed, one check at a time, re-run. After a few tries, look at the student’s screen; if the fix takes long, use the backup project.</p>" },
          { t: "📤 Test & publish", time: "60–76", min: 16, html: "<p>Test the controls and the main action, save, reopen, publish with a visibility you can open. If the group is late, you may shorten testing and debugging, but not the publication.</p>" },
          { t: "🎉 Showcase", time: "76–84", min: 8, html: "<p>Three volunteers show their own game. Feedback that is specific, not generic.</p>" },
          { t: "💭 Reflection & homework", time: "84–90", min: 6, html: "<p>A reflection question and the homework: change one number or text, compare the result, save and republish.</p>" }
        ]},
        { t: "qa", cols: 2, items: [
          ["✅ Check the AI’s answer", "Ask students to check concrete signs before using it: one file, the elements they asked for, no external files. They run it and see."],
          ["🔍 Expected vs observed", "“What should happen? What happens? What will you check first?” One check at a time, then run it again."],
          ["🧪 Predict, change, run, compare", "In experiments, a prediction comes before the change. There is no single “correct” value: the student decides with evidence."],
          ["🪜 One change at a time", "Run the game after every change, and keep the last working version. If something breaks, go back and repeat the changes one by one."],
          ["✂️ Reduce the task", "If an idea needs several new systems, narrow it to one event and one reaction. After two unsuccessful attempts, help them make it smaller."],
          ["🗣 Every student presents", "In lessons like 2 and 4 everyone presents. Plan the time from the start (about 1 minute per project) and run the showroom from a list."]
        ]},
        { t: "callout", kind: "warn", e: "🚫", html: "<b>Never cut:</b> the main practice of the day, the publication with the link, the showcase or showroom, the reflection and the homework explanation. How many students present depends on the lesson: some lessons ask for every student, others for a few volunteers. Follow the Teacher notes." },
        { t: "callout", kind: "tip", e: "⏱", html: "<b>Start on time</b>, and use the minutes as a guide: 3–5 minutes earlier or later is normal. Don’t judge the theme or the style of a project: the choices are theirs." }
      ],
      you: [
        { t: "check", id: "cg3-teach", title: "Module check: leading your lesson",
          intro: intro("Four situations from your own lessons."),
          questions: [
            { q: "A student says: “The AI gave me code and nothing shows on the screen.” What do you ask first?",
              o: ["Whether they want me to write a new prompt for them",
                  "Whether they pasted all the code, and what they expected",
                  "Whether they can use another AI tool at home",
                  "Whether they want to skip the game this lesson"],
              a: 1 },
            { q: "In the speed experiment, a student asks: “Which speed is correct?” What do you say?",
              o: ["“Use 5: that’s the right one.”",
                  "“Ask the AI Tutor which value to keep.”",
                  "“Copy the value your classmate chose.”",
                  "“Predict, try it, compare, and choose with evidence.”"],
              a: 3 },
            { q: "A student wants lives, a shop and three enemies in Lesson 4. What do you do?",
              o: ["I help them reduce it to one event and one reaction",
                  "I let them try it all and see what happens",
                  "I ask the AI Helper to build it all for them",
                  "I tell them the idea is too hard for them"],
              a: 0 },
            { q: "Lesson 4 is running late and the showroom is next. What do you protect?",
              o: ["The extra experiment, then a few presentations",
                  "The discussion of examples, then the links",
                  "The full showroom: every student presents",
                  "The homework checklist only"],
              a: 2 }
          ]}
      ],
      key: "Quick demo, independent work, check the AI’s answer, expected vs observed, one change at a time, and time for every presentation." },

    /* ================= 5 · PREPARE LESSON 1 ================= */
    { id: "prep", g: "🧑‍🏫 How you teach", t: "Prepare Lesson 1", k: "10 min",
      bridge: "Lesson 1 is where students feel whether this course is for them. Let’s prepare it well.",
      exp: [
        { t: "html", html: "<p><b>Lesson 1 goal:</b> every student creates a working game prototype with the Kodland AI Helper and learns to check what the AI gives back.</p><p><b>Each student leaves with:</b> a game saved in a Sparks slot and running in the live preview (game area, character, objects, working controls, a main action that changes the score), tested and <b>published</b> with a visibility you can open. The lesson has 7 cards: 6 in class (5, 10, 45, 16, 8 and 6 minutes) and 1 homework card.</p><p><b>Before the lesson</b>, do these steps yourself:</p>" },
        { t: "steps", items: [
          ["Read every Teacher note", "Card 1 first (the whole plan), then the notes of every card."],
          ["Check your access", "Sign in to Kodland Sparks, open the AI Helper and the <b>WEB_JS</b> project mode."],
          ["Do the student path", "Prompt → full HTML → paste in the editor → live preview → save in a slot → reopen → publish."],
          ["Prepare the backup", "Have a working example ready, and open the prepared backup project from the Teacher notes to check it works."]
        ]},
        { t: "video", title: "Lesson 1 preparation video (from the Teacher notes)",
          srcBy: { latam: "https://drive.google.com/file/d/1O7M1wSpKEHC-us7uN0UoIFo0qjYEqd2v/preview", brazil: "https://drive.google.com/file/d/1XkEZSsAx2GNINhnvLM8U1tFNuXT3wYOe/preview" },
          noteBy: { latam: "in Spanish, as the course of your region", brazil: "in Portuguese, as the course of your region" } },
        { t: "html", html: "<p><b>A real Lesson 1.</b> Watch how a tutor leads this lesson with a real group: the welcome, the main practice, the moments where students get stuck and the end of the lesson. Notice what the tutor does at each stage: the questions in the module check below are about the same moments.</p>" },
        { t: "video", src: "https://drive.google.com/file/d/1TvQr6S80e73JEYRrYXqiAU27byEWjJfs/preview", title: "A real Lesson 1 of Code & Game 3", open: "https://drive.google.com/file/d/1TvQr6S80e73JEYRrYXqiAU27byEWjJfs/view" },
        { t: "html", html: "<p><b>What might go wrong, and what to do.</b> Tap each one.</p>" },
        { t: "acc", items: [
          ["📄", "The AI returns several files or incomplete code", "Help the student ask again for <b>one standalone HTML file</b>. If there’s still no progress, use the backup project."],
          ["⬜", "Blank screen", "Check first that the student pasted <b>all</b> the code."],
          ["⌨️", "The keys don’t respond", "The game area isn’t active: the student clicks inside the game and tries again."],
          ["🔒", "The private link doesn’t open for you", "Public isn’t required: the student shows the game running on their own screen."],
          ["⏳", "The group is running late", "You may shorten the testing and debugging stage; keep the publication, the showcase and the reflection."],
          ["🚫", "Publishing is technically unavailable", "The student shows the working result from the Studio, and you record the issue. Don’t report it as published."]
        ]},
        { t: "callout", kind: "tip", e: "😊", html: "<b>Make the first lesson feel like a studio.</b> Use names, connect the game to their interests, and remind everyone: no personal data, passwords or API keys in prompts." }
      ],
      you: [
        { t: "check", id: "cg3-prep", title: "Module check: prepare Lesson 1",
          intro: intro("Four questions about Lesson 1."),
          questions: [
            { q: "What is part of your preparation for Lesson 1?",
              o: ["Writing a finished game for each student to copy",
                  "Reading only card 1 and skipping the other notes",
                  "Asking students to install a code editor at home",
                  "Doing the student path and checking the backup project"],
              a: 3 },
            { q: "A student’s game shows a blank screen. What do you check first?",
              o: ["Whether all the code was pasted",
                  "Whether the project is Public",
                  "Whether the AI Tutor is switched on",
                  "Whether the student is in the right group"],
              a: 0 },
            { q: "Your group is late in Lesson 1. What may you shorten?",
              o: ["The publication of the project",
                  "The testing and debugging stage",
                  "The showcase with the volunteers",
                  "The reflection at the end"],
              a: 1 },
            { q: "What does every student have at the end of Lesson 1?",
              o: ["A detective game with clues and suspects",
                  "A website with a home page and a menu",
                  "A working prototype saved in a slot and published",
                  "A list of prompts saved in a document"],
              a: 2 }
          ]}
      ],
      key: "Check your access, do the student path yourself, have the backup ready, and know what to shorten (and what never to cut) if time runs short." },

    /* ================= 6 · QUALITY ================= */
    { id: "quality", g: "🧑‍🏫 How you teach", t: "Your quality list", k: "4 min",
      bridge: "Almost done! This is the routine that keeps the quality of your lessons high, in every one of them.",
      exp: [
        { t: "html", html: "<p>Before and during <b>every</b> lesson, not only the first one, follow the same routine. These are also the things a mentor looks for when they watch one of your lessons.</p>" }
      ],
      you: [
        { t: "check", id: "cg3-quality", sort: true, practice: true, title: "Is it part of your quality routine?",
          intro: "This is a practice, not an evaluation. Sort each action: do you do it in your lessons, or not? Answer all of them, then check: you’ll see the right answers, so your routine is clear.",
          o: ["✅ I do it", "❌ I don’t do it"],
          questions: [
            { q: "🔎 I check that the course ID is the one of my group", a: 0 },
            { q: "📚 I read card 1 and the Teacher notes of every card before I teach", a: 0 },
            { q: "🎯 At the start I tell the group what they will have at the end of the lesson", a: 0 },
            { q: "📖 I spend the first half of the lesson explaining syntax", a: 1 },
            { q: "✅ I ask students to check the AI’s answer before they use it", a: 0 },
            { q: "🛠 When a student’s code breaks, I fix it myself on their screen", a: 1 },
            { q: "🔍 I ask “What did you expect? What happened?” and suggest one check", a: 0 },
            { q: "🤖 I let students ask the AI for a whole new project when they’re stuck", a: 1 },
            { q: "🛟 I switch to the backup project when a fix takes too long", a: 0 },
            { q: "🔒 I ask every student to publish as Public, or the work doesn’t count", a: 1 },
            { q: "📤 Every student publishes and hands in a link I can open", a: 0 },
            { q: "🎨 I tell students which theme or style is better", a: 1 },
            { q: "🏁 I close with a reflection, the homework and the next lesson", a: 0 }
          ]}
      ],
      key: "Same routine, every lesson: goal, quick demo, check the AI, coach instead of fixing, publish and hand in, present and reflect." },

    /* ================= 7 · FINAL SURVEY → Google Sheet ================= */
    { id: "survey", g: "🧑‍🏫 How you teach", t: "Your opinion", k: "3 min",
      bridge: "Before you finish, tell us how it went. Your answers help us improve the training and the support tutors get.",
      you: [
        { t: "survey", id: "final", tab: "IH Code & Game 3 · final", e: "💬",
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
    lead: "You know Code & Game 3 lesson by lesson, and Lesson 1 is prepared. Before every next lesson: check the course ID, read card 1 and every Teacher note, and do the student path yourself. Now go back to the <b>LMS</b> to complete the training."
  }
};
})();
