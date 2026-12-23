/* =====================================================================
   IH TRAINING · CODE & GAME LEVEL 2 — CONTENT (English draft, unlocked)
   Engine: ../assets/engine.js (Mini-courses engine + unlocked steps, stages, hero)
   - Translate ONLY the text inside quotes. Keep keys, ids, {placeholders}, links,
     file names, HTML tags and the numbers after  a:  (0 = first option).
   - Source: "EM courses – expected outcomes L1–L6" (tab L1–L6 outcomes, with the
     Product comments), the old C&G 2 mini-training (student projects) and the BO copy.
   - Module checks: the tutor answers ALL the questions, then checks. Only the score is
     shown, never which answer is right. 70% to pass, 3 tries.
   - unlocked: true → every step is open from the start; the checks still have to be
     passed for the training to be complete (LMS 'completed').
   - ?region=latam|brazil changes the course ID in the BO (2237 Spanish · 2197 Portuguese).
   ===================================================================== */
(function(){
  function intro(n){ return n + " Answer all of them, then check: you’ll see how many are correct and how many are incorrect. You need {pct}% and you have 3 tries."; }

window.EM2 = {
  id: "ih-code-game-2",               // LMS training id
  lang: "en",
  title: "Code & Game Level 2 · Tutor Training",
  chip: "Tutor training · Code & Game 2",
  footer: "kodland · Internal hiring · Code & Game Level 2",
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
    kicker: "Code & Game · Level 2 · ages 10–12",
    title: "Get ready to teach Code & Game Level 2",
    lead: "You already know how a lesson in the BO works and how Kodland Sparks works: you learned it in the EM core training. Here you get to know <b>Code & Game Level 2</b>: what your students build, what happens in the first six lessons, and how to lead them from a ready game to a game that is truly theirs.",
    meta: ["⏱ About 45 min", "7 steps", "5 checks + 1 practice", "1 final survey", "After the EM core training"],
    outcomes: [
      "Know what Code & Game 2 is about and what your students build",
      "Know what happens in the first six lessons and what each student leaves with",
      "Know how to lead a lesson: demo first, step and test, guide instead of giving the solution",
      "Have Lesson 1 prepared: MakeCode Arcade, the publish loop and the usual problems"
    ]
  },

  /* ================= THE COURSE (timeline of the first six lessons) ================= */
  courses: {
    cg2: {
      icon: "🕹️", name: "Code & Game 2",
      bo: { latam: "2237", brazil: "2197" },
      lessons: [
        { title: "Let’s start our story", meta: "Module 1 · 90 min · homework",
          happens: "The first lesson of the course. You welcome the group, every student introduces themselves, and you tell the story of the course: <b>Spark</b>, the <b>Erased World</b>, the <b>Glitch</b> and the <b>Creators team</b>. Then your students open a ready-made game in <b>MakeCode Arcade</b>, click <b>Edit Code</b>, run it, give it a name and draw their own hero to replace the grey square. They publish their first project in Kodland Sparks and show it to the group.",
          goal: "Open, run and personalise the starter game, and complete the first publish loop.",
          result: "A game with their own name and their own hero, the MakeCode <b>Share</b> link added to a project published in Sparks, and the Sparks link handed in before the showcase (around minute 67)." },
        { title: "Points Hunt", meta: "Module 1 · 90 min · homework",
          happens: "Back to the same game. Your students give their hero a goal: collect items and count points. They meet <b>variables</b> (the score is a number the game remembers) and <b>events</b> (touching an item), working in short steps and testing with <b>Play</b> after each one: first the score, then the item, then the touch.",
          goal: "Link variables and events to something they can see: the score goes up.",
          result: "A score that starts at 0, items that appear and move, and a touch that adds a point and removes the item. Published in Sparks and link handed in during the lesson (around minute 70)." },
        { title: "New Challenges", meta: "Module 1 · 90 min · homework",
          happens: "Your students give their game a clear ending: they choose a <b>win condition</b> (points, time, survival or their own rule) and make the game end on a collision with an obstacle. They try to code the collision themselves first, and they test <b>both</b> outcomes by playing.",
          goal: "Understand how a condition in the code decides how the game ends.",
          result: "A game that ends correctly on a win and on a collision, with a win condition that can really be reached. Published and link handed in before the showcase." },
        { title: "Getting ready for launch", meta: "Module 1 · 90 min · homework",
          happens: "The last lesson of the module. Each student adds <b>one unique mechanic</b> (the AI suggests, the student decides), then they test each other’s games in pairs with clear criteria: does it start, is the goal clear, are the controls comfortable, can you see everything? They launch the game in Sparks and present it.",
          goal: "Turn a big idea into one clear mechanic, and learn from a real tester.",
          result: "Their own mechanic working, the game tested by a classmate, published in Kodland Sparks (around minutes 58–65), and a short explanation of their solution." },
        { title: "The first spark", meta: "Module 2 · 90 min · homework",
          happens: "Module 2, <b>Spark Clicker</b>, begins. You show the difference between a silent tap and a tap with life in it. Your students create their own <b>core</b> with AI (three separate prompts: idea, image, name), bring the image into the game with a converter, and make the tap (button <b>A</b>) come alive with 1–2 reactions, while the energy grows by the strength they choose.",
          goal: "One event can have several actions: make the game feel alive.",
          result: "Their own AI-made core in the game, a reaction on button A, and energy that grows with each tap. They show the live tap and hand in the Share link. Publishing in Sparks starts in the next lesson." },
        { title: "Call an ally", meta: "Module 2 · 90 min · homework",
          happens: "You start with a check that last lesson’s project opens. Then you show it on screen: you leave the game for a minute without tapping, and the energy still rises. Your students add <b>automatic income</b> with a timer (an event every second) and their first <b>purchase</b>: a helper they can buy only when there is enough energy.",
          goal: "Use a timer event and a condition with a subtraction (check, then pay).",
          result: "Energy that grows on its own, and a helper that can be bought only with enough energy. Share link handed in during the lesson. At home: the first beta version published in Kodland Sparks." }
      ]
    }
  },

  steps: [
    /* ================= 1 · MEET THE COURSE ================= */
    { id: "meet", g: "🕹️ The course", t: "Meet Code & Game 2", k: "6 min",
      bridge: "Let’s meet <b>Code & Game Level 2</b>: who it’s for, what your students build, and what makes it special.",
      exp: [
        { t: "idBox", c: "cg2", name: "🕹️ Code & Game Level 2" },
        { t: "callout", kind: "warn", e: "⚠️", html: "<b>Complete every activity carefully.</b> If the tasks of the training are not completed properly, you will be asked to retake the training." },
        { t: "hero", img: "media/course-cover.png", alt: "Code & Game Level 2 course cover", html: "Code & Game 2 is for <b>10–12 year olds</b>. They start with a ready game made of blocks in <b>MakeCode Arcade</b> and turn it, lesson by lesson, into a game of their own. Later they move on to text code, an app, a website and a real game engine, and everything goes into their portfolio in Kodland Sparks." },
        { t: "facts", items: ["Ages 10–12", "40 lessons × 90 min", "10 modules", "Group lessons, led by you", "MakeCode Arcade in Module 1", "Kodland AI as a creator’s tool", "Published in Kodland Sparks"] },
        { t: "html", html: "<p>The course has a story: <b>Spark</b>, the <b>Erased World</b> and the <b>Glitch</b>, and your students are the <b>Creators team</b> that brings the world back to life. Every module ends with a <b>project showcase</b>, and the course ends with a <b>Demo Day</b>.</p><p><b>Three ideas run through the whole course:</b></p>" },
        { t: "qa", cols: 2, items: [
          ["🧱 From blocks to a real engine", "The first games are built with blocks, and the result appears in the very first lesson. Each step is a little higher than the one before."],
          ["🤖 AI is a creator’s tool", "The AI gives ideas, art and hints. <b>The student sets the task, checks the answer and decides</b> what goes into the project, instead of copying it."],
          ["🌐 A portfolio they can open", "Every project is published and opens with a link, so it’s easy to show to friends. It grows module by module."],
          ["🗣 They explain their choices", "In every showcase the student shows the game, explains how it works and why they made it that way."]
        ]}
      ],
      ex: [
        { t: "html", html: "<p><b>What your students build:</b> here are two games published in Kodland Sparks, with the kind of result the course aims for: menus, levels, coins and their own style. Open them and play them.</p>" },
        { t: "projects", items: [
          { title: "Game 3 Web", img: "media/cg2-game3web.webp", desc: "A game with clear, well-organised menus, and even support for several languages.", href: "https://portfolio.kodland.org/DeBohpodast/cmrn7ywpd007yqv3fvuanrprs" },
          { title: "Crystal Dash — 16-bit Runner", img: "media/cg2-crystal-dash.webp", desc: "Run, collect coins, dodge obstacles, choose the difficulty and unlock new worlds.", href: "https://portfolio.kodland.org/DeBohpodast/cmrn729cf004mqv3fp20b1em3" }
        ]},
        { t: "callout", kind: "tip", e: "🤖", html: "Both projects got an <b>AI tutor review</b>, which the student published on the project page. It shows the student what already works well." }
      ],
      sub: { ex: "What your students build" },
      you: [
        { t: "check", id: "cg2-meet", title: "Module check: meet the course",
          intro: intro("Four questions about the course."),
          questions: [
            { q: "Who is Code & Game 2 for?",
              o: ["Students aged 8 to 9, in 60-minute lessons",
                  "Students aged 13 to 17 who already know Python",
                  "Students aged 10 to 12, in 90-minute group lessons",
                  "Only students who finished Code & Game 1"],
              a: 2 },
            { q: "Which tool do your students use in Module 1?",
              o: ["MakeCode Arcade, with blocks",
                  "Python, in a text editor",
                  "Scratch, inside Kodland Sparks",
                  "A real game engine, with C#"],
              a: 0 },
            { q: "How is the AI used in this course?",
              o: ["The AI writes the whole game, the student publishes it",
                  "The AI is only used by the tutor to prepare lessons",
                  "The AI is not allowed in any module of the course",
                  "The student sets the task, checks the answer and decides"],
              a: 3 },
            { q: "How does every module end?",
              o: ["With a written exam about variables and events",
                  "With a project showcase: show it, explain it, say why",
                  "With the tutor choosing the best game of the group",
                  "With a printed certificate for each student"],
              a: 1 }
          ]}
      ],
      key: "From a ready game in blocks to a game of their own: the AI is a tool, the student decides, and every module ends with a showcase." },

    /* ================= 2 · THE FIRST LESSONS ================= */
    { id: "lessons", g: "🕹️ The course", t: "The first lessons, one by one", k: "12 min",
      bridge: "Now walk through the first six lessons, so you always know where your students are and where they’re going.",
      exp: [
        { t: "html", html: "<p><b>Module 1</b> takes your students from a ready racing game with a grey hero to <b>their own game</b>: their own hero, a score, win and lose rules, and a unique mechanic. <b>Module 2</b>, <b>Spark Clicker</b>, is a new game where energy grows with every tap.</p>" },
        { t: "steps", items: [
          ["Module 1 · The first game", "Hero → points → win and lose → one unique mechanic and the launch."],
          ["Module 2 · Spark Clicker", "A core that reacts to taps, then automatic income and the first purchase, then a shop."],
          ["Modules 3 to 10", "Text code in a 3D game, an app, their own website, a real game engine and a game from zero, until Demo Day."]
        ]},
        { t: "timeline", c: "cg2" },
        { t: "callout", kind: "tip", e: "⏱", html: "<b>The minutes in the notes are a guide, not a deadline.</b> For example, in Lesson 2 the checkpoints (minute 12, 27, 62 and 70) are references for you, not hard limits. Being 3–5 minutes earlier or later is normal. In Lesson 1, card 8 is the main homework and card 9 is an <b>optional</b> extra challenge." }
      ],
      ex: [
        { t: "html", html: "<p>Open <b>Code & Game 2</b> in the BO and find <b>Lesson 1, Let’s start our story</b>. Go through it card by card, as your students will see it, and read the Teacher notes of every card. The BO opens in full screen: close it with the <b>✕</b> on the right to come back.</p>" },
        { t: "boLink", c: "cg2", sim: "https://agathiceras.github.io/BO_Simulation_EM_Courses/#/course/{id}", btn: "Open Code & Game 2 in the BO · course {id}", note: "The lesson is in the language of your region’s course (Spanish for LATAM, Portuguese for Brazil)." }
      ],
      sub: { ex: "Lesson 1 in the BO" },
      you: [
        { t: "check", id: "cg2-lessons", title: "Module check: the first lessons",
          intro: intro("Four questions about the lessons."),
          questions: [
            { q: "What replaces the grey square in Lesson 1?",
              o: ["A hero the student draws in the sprite editor",
                  "A hero the tutor draws and shares with the group",
                  "A photo of the student taken with the webcam",
                  "Nothing: the grey square stays until Module 2"],
              a: 0 },
            { q: "In Lesson 2, how do your students build the points mechanic?",
              o: ["All at once, then they test it at the end",
                  "By copying the full code from the tutor’s screen",
                  "In short steps, testing with Play after each one",
                  "By asking the AI to write the whole mechanic"],
              a: 2 },
            { q: "In Lesson 3, which outcomes do your students test by playing?",
              o: ["Only the win, because the loss is automatic",
                  "Only the loss, because the win is too slow",
                  "Neither: the tutor tests the games after class",
                  "Both: the win and the collision with an obstacle"],
              a: 3 },
            { q: "In Lesson 6, when is the first beta published in Kodland Sparks?",
              o: ["Before the lesson, by the tutor",
                  "At home, as homework",
                  "In the first 10 minutes of the lesson",
                  "Only at the end of the course"],
              a: 1 }
          ]}
      ],
      key: "One game that becomes theirs in Module 1, a new game in Module 2, and a clear result at the end of every lesson." },

    /* ================= 3 · TOOLS AND PLATFORM ================= */
    { id: "tools", g: "🛠 Tools", t: "Tools and platform", k: "6 min",
      bridge: "A quick, friendly reminder of what you already know from the EM core training, and the tools of this course.",
      exp: [
        { t: "callout", kind: "tip", e: "📘", html: "<b>Remember:</b> lessons are not in the Wiki. Your guide is in the <b>Teacher notes</b> of each card in the BO, and the first card of each lesson has the whole plan." },
        { t: "qa", cols: 2, items: [
          ["🕹️ MakeCode Arcade", "The starter game opens with a link. To get into the project, students click <b>Edit Code</b>; <b>Play</b> runs the game. The hero is drawn in the <b>sprite editor</b>."],
          ["🔗 Share link", "In MakeCode, <b>Share</b> creates a link to the game. That link goes into the project the student publishes in Kodland Sparks."],
          ["🤖 Kodland AI", "It gives ideas for a hero or an item, and in Module 2 it makes images. The AI suggests, <b>the author decides</b>. No personal data in prompts."],
          ["↩️ Undo", "If the game stops working after a change, students undo the last steps and go back to the version that worked. If a project won’t open, give them the ready project link from the Teacher notes."]
        ]},
        { t: "html", html: "<p><b>The publish loop of this course.</b> Publishing in Sparks and handing in the link are <b>different steps</b>:</p>" },
        { t: "steps", items: [
          ["Share in MakeCode", "The student clicks Share and checks that the link opens a game that works."],
          ["Publish in Sparks", "The student adds the MakeCode link to a project in Kodland Sparks and clicks <b>Publish project</b>."],
          ["Hand in the Sparks link", "The student pastes the link of the <b>published Sparks project</b> (not the MakeCode link) in the answer field of the card and clicks <b>Submit</b>."]
        ]},
        { t: "html", html: "<p>Below are two short videos from the EM core training. Feeling confident that you remember how to find the content and how Sparks works? Go straight to the module check.</p>" },
        { t: "video", src: "https://drive.google.com/file/d/15FygE2GD1DvcpDvNTQdJsFP9LQry-q15/preview", title: "How to find the material and read the Teacher notes", open: "https://drive.google.com/file/d/15FygE2GD1DvcpDvNTQdJsFP9LQry-q15/view" },
        { t: "video", src: "https://drive.google.com/file/d/1u5o_igOwtIGBLedXGWH4eNktCBqx7Onf/preview", title: "Kodland Sparks", open: "https://drive.google.com/file/d/1u5o_igOwtIGBLedXGWH4eNktCBqx7Onf/view" },
        { t: "callout", kind: "ok", e: "🤝", html: "Sometimes the look of Sparks or of the Teacher notes changes from one lesson to another. Don’t worry: read the lesson goal, adapt to the new layout, and ask your regional mentor whenever you need help." }
      ],
      you: [
        { t: "check", id: "cg2-tools", title: "Module check: tools and platform",
          intro: intro("Four questions about the tools."),
          questions: [
            { q: "How does a student get into the code of the starter game?",
              o: ["They download it and open it with a double click",
                  "They ask the tutor to send the code in the chat",
                  "They open the link and click Edit Code",
                  "They copy the game into Scratch first"],
              a: 2 },
            { q: "Which link goes in the answer field of the card?",
              o: ["The link of the published project in Sparks",
                  "The MakeCode Share link, on its own",
                  "The link of the lesson in the BO",
                  "A link to a video of the game"],
              a: 0 },
            { q: "After a change, a student’s game stops working. What do you suggest first?",
              o: ["Starting a brand-new project from zero",
                  "Asking the AI to rewrite the whole game",
                  "Leaving it broken until the next lesson",
                  "Undoing the last steps to the version that worked"],
              a: 3 },
            { q: "A student can’t think of a hero. What can they do?",
              o: ["Copy the hero of the student next to them",
                  "Ask Kodland AI for ideas or pick a gallery sprite",
                  "Wait until the tutor draws one for them",
                  "Skip the hero and keep the grey square"],
              a: 1 }
          ]}
      ],
      key: "MakeCode for building, Share for the game link, Sparks for publishing, and the Sparks link in the card at the end of every lesson." },

    /* ================= 4 · TEACHING IT WELL ================= */
    { id: "teach", g: "🧑‍🏫 How you teach", t: "Teaching it well", k: "10 min",
      bridge: "This is how you lead a Code & Game 2 lesson, and the habits that make your lessons great.",
      exp: [
        { t: "html", html: "<p><b>You lead the whole group.</b> You demo first on your screen (open the starter, the editor, run the game, find the hero sprite), then your students do it on their own game. The name, the look and the story of the hero are <b>their</b> choice.</p><p><b>Lesson 1 in stages.</b> Each stage is as wide as its minutes. Tap a stage to see what happens.</p>" },
        { t: "stages", items: [
          { t: "👋 Welcome & story", time: "0–15", min: 15, html: "<p>A warm welcome. Introduce yourself, Spark, the Erased World and the Glitch. <b>Every student speaks</b>, with the microphone or in the chat, and you connect their interests. Talk about teamwork as a way for everyone to feel good, not as a list of rules.</p>" },
          { t: "🌍 A new world awaits", time: "15–30", min: 15, html: "<p>Demo on screen: open the starter game, click Edit Code, run it, find the hero sprite. By the end of this stage everyone has the game open and running.</p>" },
          { t: "🦸 Bring a hero back", time: "30–55", min: 25, html: "<p><b>The main practice.</b> Students rename the game and draw their own hero. Mistakes are part of creating. The AI can give ideas, the author decides. <b>Don’t judge the artistic quality</b>: what matters is that the game works.</p>" },
          { t: "📤 First publication", time: "55–67", min: 12, html: "<p>Share in MakeCode, publish in Sparks, hand in the Sparks link. Check the publications and the links before the showcase.</p>" },
          { t: "🎉 Showcase & wrap-up", time: "67–90", min: 23, html: "<p>Students share their screen and run their own game. Positive, specific feedback. <b>Don’t shorten the showcase</b> in this lesson. Then a reflection (the most interesting moment, ideas to improve), the homework and a teaser of the next lesson.</p>" }
        ]},
        { t: "qa", cols: 2, items: [
          ["👀 Demo first", "Show each step on your screen, then let them do it on their own game."],
          ["🧪 Step and test", "Short steps, and <b>Play</b> after each one. Link every concept to something they can see: the score is a number the game remembers."],
          ["🧭 Guide, don’t give", "Let them try first, for example the collision in Lesson 3. Show the solution only if they are stuck after trying."],
          ["🎯 One clear mechanic", "If an idea is too big, help narrow it to <b>one mechanic</b> they can describe in one sentence and finish in time."],
          ["🤖 The AI suggests, the author decides", "Students choose the item, the hero, the mechanic. They check what the AI says before using it."],
          ["🔁 New vs review", "In Module 2 don’t re-explain variables and events: they know them. Explain only what’s new, like a timer or a purchase."]
        ]},
        { t: "callout", kind: "warn", e: "🚫", html: "<b>Never cut:</b> the main practice of the day, the publication with the link, the showcase, the reflection and the homework explanation. In the showcase, how many students present depends on the lesson and on the size of your group: a student can also share the project link in the chat." },
        { t: "callout", kind: "tip", e: "⏱", html: "<b>Start on time</b>, and use the minutes as a guide: 3–5 minutes earlier or later is normal. Ask testers and classmates for specific, technical feedback (does it start, is the goal clear, are the controls comfortable), not just “nice game”." }
      ],
      you: [
        { t: "check", id: "cg2-teach", title: "Module check: leading your lesson",
          intro: intro("Four situations from your own lessons."),
          questions: [
            { q: "A student’s hero looks very simple. What do you say?",
              o: ["I ask them to draw it again so it looks better",
                  "I focus on whether the game works, not on the art",
                  "I draw a nicer hero for them in their project",
                  "I show the group a better hero as an example"],
              a: 1 },
            { q: "In Lesson 3, a student hasn’t tried the collision yet and asks for the code. What do you do?",
              o: ["I give them the code so the group keeps the pace",
                  "I tell them to copy the code of a faster classmate",
                  "I ask the AI to write the collision for them",
                  "I ask guiding questions and let them try first"],
              a: 3 },
            { q: "A student wants a game with lives, levels, a shop and a boss. What do you do?",
              o: ["I help them choose one mechanic they can finish",
                  "I let them try everything at once",
                  "I tell them the idea isn’t allowed",
                  "I build the mechanics for them after class"],
              a: 0 },
            { q: "In the peer test, which feedback do you ask the testers for?",
              o: ["Whether they like the colours of the game",
                  "A score from 1 to 10 for the whole game",
                  "Start, clear goal, comfortable controls, visibility",
                  "Which game of the group is the best one"],
              a: 2 }
          ]}
      ],
      key: "Demo first, step and test, guide before you give, one clear mechanic, and a showcase where every choice is explained." },

    /* ================= 5 · PREPARE LESSON 1 ================= */
    { id: "prep", g: "🧑‍🏫 How you teach", t: "Prepare Lesson 1", k: "10 min",
      bridge: "Lesson 1 is where students feel whether this course is for them. Let’s prepare it well.",
      exp: [
        { t: "html", html: "<p><b>Lesson 1 goal:</b> every student opens and runs the starter game, gives it their own name and their own hero, and completes the first publish loop.</p><p><b>Each student leaves with:</b> the MakeCode Share link added to a project <b>published</b> in Kodland Sparks, and the Sparks link handed in in the card before the showcase (around minute 67).</p><p><b>Before the lesson</b>, do these steps yourself:</p>" },
        { t: "steps", items: [
          ["Read every Teacher note", "Card 1 first (the whole plan and the video briefing), then the notes of every card."],
          ["Watch the preparation video", "It’s in the Teacher notes of card 1. You can watch it below, too."],
          ["Do the student path", "Open the starter game, Edit Code, run it, change the hero, Share, publish in Sparks and copy the link."],
          ["Know the homework", "Card 8 is the main homework; card 9 is an optional extra challenge."]
        ]},
        { t: "video", title: "Lesson 1 preparation video (from the Teacher notes)",
          srcBy: { latam: "https://drive.google.com/file/d/1MwmGtJ8Sd3kdxO6GnslzN8WXffz-GxAm/preview", brazil: "https://drive.google.com/file/d/1V03hT1Hiaxk2PsYb6uLLHo6J8N9bKWry/preview" },
          noteBy: { latam: "in Spanish, as the course of your region", brazil: "in Portuguese, as the course of your region" } },
        { t: "html", html: "<p><b>A real Lesson 1.</b> Watch how a tutor leads this lesson with a real group: the welcome, the main practice, the moments where students get stuck and the end of the lesson. Notice what the tutor does at each stage: the questions in the module check below are about the same moments.</p>" },
        { t: "video", src: "https://drive.google.com/file/d/1J6RWp9obxksu8oXvaomIgiNurKQfLEIX/preview", title: "A real Lesson 1 of Code & Game 2", open: "https://drive.google.com/file/d/1J6RWp9obxksu8oXvaomIgiNurKQfLEIX/view" },
        { t: "html", html: "<p><b>What might go wrong, and what to do.</b> Tap each one.</p>" },
        { t: "acc", items: [
          ["🚪", "The starter game doesn’t open or run", "Check that the student opened the right link, clicked <b>Edit Code</b> and pressed Play. Check each student before you move on."],
          ["↩️", "The game breaks after a change", "Help the student undo the last steps and go back to the version that worked."],
          ["🎨", "The student is stuck drawing the hero", "They can ask Kodland AI for ideas or pick a ready sprite from the MakeCode gallery."],
          ["🔗", "The Share link doesn’t open a working game", "Ask the student to run the game, Share again and check the link before adding it to Sparks."],
          ["📋", "The wrong link was handed in", "The answer field needs the link of the <b>published Sparks project</b>, not the MakeCode link. Help them copy it and resubmit."]
        ]},
        { t: "callout", kind: "tip", e: "😊", html: "<b>Make the first lesson warm.</b> Use names, connect shared interests, celebrate every hero, and keep the whole showcase: it builds authorship and a culture of positive feedback." }
      ],
      you: [
        { t: "check", id: "cg2-prep", title: "Module check: prepare Lesson 1",
          intro: intro("Four questions about Lesson 1."),
          questions: [
            { q: "What does every student have at the end of Lesson 1?",
              o: ["A finished game with points, levels and a shop",
                  "A drawing of a hero saved on their computer",
                  "Their named game with their hero, published, link handed in",
                  "The tutor’s game, copied into their own account"],
              a: 2 },
            { q: "What is part of your preparation for Lesson 1?",
              o: ["Doing the student path: open, edit, run, share, publish",
                  "Reading only the title of each card before class",
                  "Preparing a finished hero for each student to copy",
                  "Asking students to install MakeCode at home"],
              a: 0 },
            { q: "Which homework card is optional in Lesson 1?",
              o: ["Card 8, the main homework",
                  "Both cards are optional",
                  "Neither card is optional",
                  "Card 9, the extra challenge"],
              a: 3 },
            { q: "The showcase is coming and some links are missing. What do you do?",
              o: ["I skip the showcase so there’s time for links",
                  "I check publications and links before the showcase",
                  "I leave the links for homework and start the showcase",
                  "I publish the games myself from my account"],
              a: 1 }
          ]}
      ],
      key: "Read every note, do the student path yourself, know the usual problems, and keep the whole showcase in Lesson 1." },

    /* ================= 6 · QUALITY ================= */
    { id: "quality", g: "🧑‍🏫 How you teach", t: "Your quality list", k: "4 min",
      bridge: "Almost done! This is the routine that keeps the quality of your lessons high, in every one of them.",
      exp: [
        { t: "html", html: "<p>Before and during <b>every</b> lesson, not only the first one, follow the same routine. These are also the things a mentor looks for when they watch one of your lessons.</p>" }
      ],
      you: [
        { t: "check", id: "cg2-quality", sort: true, practice: true, title: "Is it part of your quality routine?",
          intro: "This is a practice, not an evaluation. Sort each action: do you do it in your lessons, or not? Answer all of them, then check: you’ll see the right answers, so your routine is clear.",
          o: ["✅ I do it", "❌ I don’t do it"],
          questions: [
            { q: "🔎 I check that the course ID is the one of my group", a: 0 },
            { q: "📚 I read card 1 and the Teacher notes of every card before I teach", a: 0 },
            { q: "🎯 At the start I tell the group what they will have at the end of the lesson", a: 0 },
            { q: "👀 I demo on my screen before the students start", a: 0 },
            { q: "🧾 I let students copy my blocks so they don’t make mistakes", a: 1 },
            { q: "🧪 I ask students to test with Play after each step", a: 0 },
            { q: "🧩 I give the solution before the students have tried", a: 1 },
            { q: "🤖 I let the AI decide the mechanic so the game is better", a: 1 },
            { q: "⏱ I use the minutes as a guide: a few minutes earlier or later is fine", a: 0 },
            { q: "📤 Every student hands in the link of the published Sparks project", a: 0 },
            { q: "🎨 I comment on how beautiful each hero is", a: 1 },
            { q: "⏳ If we are late, I cut the showcase", a: 1 },
            { q: "🏁 I close with a reflection, the homework and the next lesson", a: 0 }
          ]}
      ],
      key: "Same routine, every lesson: goal, demo first, step and test, publish and hand in, showcase and reflection." },

    /* ================= 7 · FINAL SURVEY → Google Sheet ================= */
    { id: "survey", g: "🧑‍🏫 How you teach", t: "Your opinion", k: "3 min",
      bridge: "Before you finish, tell us how it went. Your answers help us improve the training and the support tutors get.",
      you: [
        { t: "survey", id: "final", tab: "IH Code & Game 2 · final", e: "💬",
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
    lead: "You know Code & Game 2 lesson by lesson, and Lesson 1 is prepared. Before every next lesson: check the course ID, read card 1 and every Teacher note, and do the student path yourself. Now go back to the <b>LMS</b> to complete the training."
  }
};
})();
