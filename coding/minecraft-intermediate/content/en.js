/* =====================================================================
   MINECRAFT CRAFTFORGE INTERMEDIATE (ages 10–12) · TUTOR TRAINING — CONTENT (English, base version)
   Engine: ../assets/engine.js · simulation: ../minecraft-publish/Minecraft_Publish.html
   Sources: the course programme "Minecraft_CraftForge_Intermediate_10–12" and the Lesson 1
   Teacher Notes summary of the CraftForge EM course training.
   - Translate ONLY the text inside quotes. Keep keys, ids, {placeholders}, links,
     file names, HTML tags and the numbers after  a:  (0 = first option).
   - Module checks: the tutor answers every question first, then checks. Only the score
     is shown: no answer is marked right or wrong. Pass: passPct (80%).
   - Each step has three parts: exp (Explanation) · ex (Example) · you (Your turn).
     Each step opens only when "Your turn" of the step before is solved.
   - ?region=… changes the course ID (see courses.mccf.bo).
   - ?review=1 : review mode for the team (everything open, checks completed, nothing saved).
   ===================================================================== */
window.EM2 = {
  id: "craftforge-intermediate",
  lang: "en",
  title: "Minecraft CraftForge Intermediate",
  chip: "Tutor training · Minecraft CraftForge",
  footer: "kodland · Minecraft CraftForge Intermediate · Tutor training",
  passPct: 80,
  regions: {
    uk: { badge: "UK", name: "United Kingdom" },
    usa: { badge: "US", name: "United States" },
    latam: { badge: "LATAM", name: "Latin America" },
    br: { badge: "BR", name: "Brazil" },
    pl: { badge: "PL", name: "Poland" },
    tr: { badge: "TR", name: "Türkiye" },
    cis: { badge: "CIS", name: "CIS" },
    it: { badge: "IT", name: "Italy" },
    gcc: { badge: "GCC", name: "GCC" },
    id: { badge: "ID", name: "Indonesia" }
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
    keyTakeaway: "Key takeaway:",
    howTitle: "Every step works the same way",
    outcomesTitle: "We want your lessons to be excellent and everything to go well for you. By the end of this training:",
    secs: {
      exp: ["💡", "Explanation", "What you need to know"],
      ex: ["👀", "Example", "See it for real"],
      you: ["✍️", "Your turn", "Try it yourself"]
    },
    regionLine: "{badge} · {name}",
    changeVersion: "Change version",
    menu: "Menu",
    menuHide: "Hide the menu: the content uses the whole screen",
    menuShow: "Show the menu",
    reviewMode: "Review mode",
    reviewTip: "Every step is open and every check is already completed with its right answers, so you can review the content freely. Nothing is saved or sent to the LMS.",
    viewTutor: "👩‍🏫 What you see",
    viewStudent: "🧒 What the student sees",
    tnLabel: "Teacher notes",
    cardN: "Card {n}",
    lessonN: "Module {n}",
    bonus: "Bonus",
    timelineHint: "Tap a module to see its four lessons, its project and what every student leaves with.",
    happens: "The four lessons",
    goal: "What students learn",
    result: "Each student leaves with",
    openProject: "Open",
    fileBox: "Drop a file here or click to upload",
    choose: "Choose…",
    openBo: "Open {name} in the BO · course {id}",
    idSoon: "ID coming soon",
    boRegion: "Course ID for your version ({badge} · {region}): {id}. Compare it with the course ID of your group.",
    idsTitle: "Always use the course of your version.",
    idsText: "In your real lessons, use the course ID of your version ({region}):",
    idsNote: "🔎 Always compare it with the course ID of your group before you study a lesson.",
    videoSoon: "Video coming soon: the link will be added here.",
    quizRight: "✅ Correct! ",
    quizWrong: "❌ Not yet. Review the content above and try again.",
    wrongMark: "",
    checkAnswers: "Check my answers",
    answered: "{n}/{total} answered",
    retry: "↺ Try again",
    checkPass: "✅ {right}/{total} correct. Well done!",
    checkFail: "❌ {right}/{total} correct. You need {pct}%. Review the content above and try again.",
    checkLocked: "🔒 Complete the simulation above first.",
    checksHint: "Tick every line to finish the training.",
    surveyTag: "Your opinion · no wrong answer",
    lockRule: "Each step opens when you solve “Your turn” of the step before.",
    lockedNext: "Solve “Your turn” to open the next step.",
    lockedStep: "🔒 This step opens when you solve “Your turn” of the step before.",
    startLocked: "",
    simOpen: "▶ Open the simulation",
    simReopen: "↺ Open the simulation again",
    simDone: "✅ Simulation completed",
    simTodo: "○ Simulation pending: complete it to unlock the check",
    winTodo: "Follow the steps until the end",
    winDone: "✅ Done! Close the window to continue",
    finalTitle: "You’ve completed the training! 🎉",
    finalText: "Now go back to the <b>LMS platform</b> and continue with the next step.",
    close: "Close",
    videoOpen: "Open in a new tab ↗",
    zoom: "Zoom",
    devLink: "🛠 Developer",
    devAll: "Mark all done"
  },
  intro: {
    kicker: "EM course · Minecraft CraftForge",
    title: "Get ready to teach Minecraft CraftForge Intermediate",
    lead: "If you’re here, you already know how the new course format works: you’ve taught it before, or you’ve just finished the EM core training. In this training we get you ready to teach <b>Minecraft CraftForge Intermediate</b>, the course where students aged 10–12 write the laws of the Minecraft world with data packs and Python programs that build, so your first lesson is a wonderful one.",
    meta: [
      "⏱ About 155 min, with Lesson 1 self-study",
      "11 steps",
      "10 module checks + 1 simulation",
      "After the EM core training"
    ],
    outcomes: [
      "You’ll know what Minecraft CraftForge Intermediate is about and where each of its 10 modules takes your students",
      "You’ll have the Kodland Launcher ready, and you’ll know how students publish their work in Kodland Sparks",
      "You’ll be ready to teach your first lesson, and you’ll know exactly what to focus on to get an amazing quality score"
    ]
  },
  courses: {
    mccf: {
      icon: "⛏️",
      name: "Minecraft CraftForge Intermediate",
      bo: {
        uk: "2227",
        usa: "2247",
        latam: "2235",
        br: "2231",
        pl: "2229",
        tr: "2233",
        cis: "2205",
        it: "2241",
        gcc: "2244",
        id: "2242"
      },
      lessons: [
        {
          title: "Code of the World",
          meta: "Lessons 1–4 · Project “Code Monument”",
          happens: "<ol><li>Leaving the dark Nether, students enter the locked world of <b>CHORUS</b>, an ancient mind. They design an avatar and a base, and write their <b>first Law</b> into the world.</li><li>A custom set of rules: the world starts working by the rules the student wrote.</li><li>First <b>Python</b> programs: with one line of code, a building rises in front of the player. Sparks AI suggests ideas for improvement.</li><li>The Seal of the Ancients: a program of just a few commands builds a whole monument.</li></ol>",
          goal: "First programs and world laws: data packs and the first Python commands.",
          result: "Minecraft follows their rules, and their Python program builds a monument in a second."
        },
        {
          title: "A Signal from Beyond the Clouds",
          meta: "Lessons 5–8 · Project “A Bridge Across the Rift”",
          happens: "<ol><li><b>Variables</b>: a bridge across the Rift that splits a floating island, with its width changed by one number.</li><li>The <b>for loop</b>: colonnades and staircases appear in the canyon, without repeated lines.</li><li>Garden patterns: chequerboards, stripes and spirals from one program. Sparks AI suggests a new variable, and the student decides whether it’s needed.</li><li>Project demo: students change variables live and the builds reshape in front of everyone.</li></ol>",
          goal: "Variables and loops.",
          result: "Code that builds in seconds what would take hours by hand, where one number changes the whole build."
        },
        {
          title: "The Master’s Tools",
          meta: "Lessons 9–12 · Project “The Master’s Library”",
          happens: "<ol><li>A custom <b>function</b>: one command builds a whole tower.</li><li><b>Arguments</b>: the same function builds towers of different heights from different blocks.</li><li>Giving the AI a clear task: its <b>role, objective and constraints</b>. Then checking the result.</li><li>The Master’s Library: a personal set of building tools.</li></ol>",
          goal: "Functions and arguments.",
          result: "A personal library of functions they use to put builds together, like a professional with self-made tools."
        },
        {
          title: "The World Responds",
          meta: "Lessons 13–16 · Project “Smart Program”",
          happens: "<ol><li>The <b>if… then</b> condition: the program itself decides what to build.</li><li>Many paths: one program behaves in different ways.</li><li>Let chance decide: every run gives a new result. Sparks comes up with test scenarios, and the student hunts for bugs.</li><li>Project demo: everyone runs their programs and compares results.</li></ol>",
          goal: "Conditions and randomness.",
          result: "Code that makes its own decisions and produces something new every time."
        },
        {
          title: "The World Generator",
          meta: "Lessons 17–20 · Project “World Generator”",
          happens: "<ol><li>A forest of code: an <b>algorithm</b> plants a whole forest in one run.</li><li>A city of neighbourhoods: streets and houses rise by the algorithm’s plan.</li><li>The maze: the student compares their solution with the AI’s and improves their code.</li><li>Project demo: the worlds created by the group’s algorithms.</li></ol>",
          goal: "Algorithms.",
          result: "An algorithm that creates a forest, a city or a maze on its own: a large part of the world, made entirely by code."
        },
        {
          title: "The Laws of the World",
          meta: "Lessons 21–24 · Project “Turn a Place into a Game”",
          happens: "<ol><li><b>Events</b>: the world responds automatically to the player’s actions.</li><li><b>Timers</b> and a <b>scoreboard</b> that tracks points.</li><li>Together with Sparks, students design a game mechanic and check that the game can be completed.</li><li>Playing by the rules: an ordinary area becomes a game.</li></ol>",
          goal: "Game rules: events, timers and points.",
          result: "An ordinary area turned into a real game with events, timers and points."
        },
        {
          title: "Pixel Studio",
          meta: "Lessons 25–28 · Project “A House-Sized Artwork”",
          happens: "<ol><li>Pixel art: a picture drawn with lines of text, where each character turns into a coloured block.</li><li>The palette: change one line and the whole picture changes colour.</li><li><b>Code review with Sparks</b>: Sparks spots what could be improved, and the student decides which suggestions to use.</li><li>Project demo: an exhibition of the group’s giant artworks.</li></ol>",
          goal: "Art from code, and improving code with a review.",
          result: "A house-sized pixel artwork programmed from lines of text, and the habit of finding and fixing bugs with Sparks."
        },
        {
          title: "Your Own Mini-Game",
          meta: "Lessons 29–32 · Project “Python Mini-Game”",
          happens: "<ol><li>Students team up with Sparks to come up with a game and its rules.</li><li>Coding the game: Python builds the arena and the rules that run the game.</li><li>Testing and balancing: Sparks and classmates playtest the game.</li><li>Tournament: everyone plays each other’s games.</li></ol>",
          goal: "Designing, coding and balancing a game.",
          result: "An original mini-game written in Python, tested by classmates."
        },
        {
          title: "Missions and Optimisation",
          meta: "Lessons 33–36 · Project “Algorithm Championship”",
          happens: "<ol><li>Missions in training worlds: the code finds a path and completes the task.</li><li><b>Optimisation</b>: the same result, faster and with fewer lines of code.</li><li>Algorithm Championship: whose code handles the task best?</li><li>Sparks comes up with a new challenge, and the student writes a program that solves it.</li></ol>",
          goal: "Solving complex problems, and finding the shortest, smartest solution.",
          result: "Complex tasks solved with code, and the habit of looking for the smartest solution."
        },
        {
          title: "The Graduation Project",
          meta: "Lessons 37–40 · Original project",
          happens: "<ol><li>The concept: the student comes up with the idea, the plan and the tools. Sparks helps along the way.</li><li>Development: writing most of the code.</li><li>Debugging and testing: classmates and Sparks test the project.</li><li><b>Demo Day</b>: the world’s Core works again, and the student presents their project.</li></ol>",
          goal: "Taking a project from idea to Demo Day.",
          result: "An original project presented on Demo Day, and the confidence to explain how their code works."
        }
      ]
    }
  },
  steps: [
    {
      id: "mccf-meet",
      g: "⛏️ CraftForge Intermediate",
      t: "Meet the course",
      k: "6 min",
      bridge: "Let’s meet <b>Minecraft CraftForge Intermediate</b>: what it is about, who it’s for, and what every student has in their hands at the end.",
      exp: [
        {
          t: "html",
          html: "<div class=\"goal\">🏁 By the end: more than nine projects in their Kodland Sparks portfolio, plus an original graduation project presented on Demo Day.</div>"
        },
        {
          t: "facts",
          items: [
            "Ages 10–12",
            "40 lessons × 90 min",
            "10 modules · 4 lessons each",
            "Group lessons, led by you",
            "Python · data packs",
            "Kodland Launcher · Kodland Sparks",
            "Sparks AI as a helper"
          ]
        },
        {
          t: "html",
          html: "<p>In most games, a player follows the rules of the world. In CraftForge Intermediate the student <b>writes them</b>. Students aged <b>10 to 12</b> use <b>data packs</b> to set the laws of their Minecraft world, and write <b>Python programs</b> that make bridges, towers, patterns and whole worlds appear in the game.</p><p>The story starts in the locked world of <b>CHORUS</b>, an ancient mind, and ends on <b>Demo Day</b>, when the world’s Core works again and every student presents their own project.</p>"
        },
        {
          t: "qa",
          cols: 2,
          items: [
            [
              "🐍 Python that builds",
              "Commands, arguments, variables, data types, loops, conditions and functions become everyday tools. Change <b>one number</b> and the whole build reshapes itself."
            ],
            [
              "📜 The rules of the world",
              "With <b>data packs</b>, students set their own laws for Minecraft: new recipes, custom commands, timers, events and scoring."
            ],
            [
              "🌍 Generators and games",
              "Algorithms create whole chunks of the world, and students build mini-games for others to play."
            ],
            [
              "🚀 From idea to Demo Day",
              "The year ends with an original project the student takes from concept to a presentation in front of the group."
            ]
          ]
        }
      ],
      ex: [
        {
          t: "html",
          html: "<p>The same pedagogical model runs through every lesson of the course. Keep these three ideas in mind:</p>"
        },
        {
          t: "keys",
          items: [
            [
              "🎬",
              "The result first",
              "Every lesson opens by showing the finished result and saying the goal out loud. Then you show the path on your screen and guide students one step at a time."
            ],
            [
              "🛠️",
              "From player to creator",
              "Students don’t just play: they write recipes, commands and programs, and show the result to others."
            ],
            [
              "🔍",
              "Mistakes are part of the process",
              "When the world doesn’t respond: <i>What do I see? Why is that? What will I try? Did it work?</i> Lessons include planned checks so students find the cause themselves."
            ],
            [
              "⚡",
              "Sparks suggests, the student decides",
              "Sparks AI gives ideas, test scenarios and code reviews. Students evaluate them instead of copying them as they are."
            ]
          ]
        },
        {
          t: "callout",
          kind: "good",
          e: "🧠",
          html: "<b>Skills for life:</b> creativity (their own builds, rules and games), teamwork (testing each other’s projects and tournaments), communication (running code and explaining it in front of everyone) and critical thinking (finding bugs and judging what Sparks AI offers)."
        }
      ],
      sub: { ex: "How every lesson works" },
      you: [
        {
          t: "check",
          id: "mccf-course",
          title: "Module check: meet the course",
          intro: "Four quick questions about the course. Answer all of them, then check. You need {pct}%.",
          questions: [
            {
              q: "Who is Minecraft CraftForge Intermediate for, and how long is each lesson?",
              o: [
                "Students aged 8–9, in 60-minute lessons",
                "Students aged 10–12, in 90-minute group lessons",
                "Students aged 13–17, in 60-minute lessons",
                "Students aged 10–12, in 45-minute one-to-one lessons"
              ],
              a: 1
            },
            {
              q: "What are the two main tools students use to change the Minecraft world?",
              o: [
                "Lua scripts and Redstone circuits",
                "Scratch blocks and ready-made mods",
                "Data packs for the laws of the world, and Python programs that build",
                "JavaScript and HTML pages"
              ],
              a: 2
            },
            {
              q: "How should students use Sparks AI in this course?",
              o: [
                "They evaluate its ideas and suggestions, and decide what to take",
                "They copy its code as it is, so the build works faster",
                "They let it build and submit the project for them",
                "They never use it: AI is not allowed in the course"
              ],
              a: 0
            },
            {
              q: "What does every student leave the course with?",
              o: [
                "A written final exam about Python syntax",
                "Only the data pack from Lesson 1",
                "A certificate for playing Minecraft for 40 lessons",
                "More than nine projects in Kodland Sparks and an original project presented on Demo Day"
              ],
              a: 3
            }
          ]
        }
      ],
      key: "Students write the rules of the world and the code that builds it: from the first law to Demo Day."
    },
    {
      id: "mccf-modules",
      g: "⛏️ CraftForge Intermediate",
      t: "The course, module by module",
      k: "10 min",
      bridge: "Now walk through the 10 modules, so you always know where your students are and where they’re going. Each module has <b>4 lessons</b> and ends with a <b>project</b>.",
      exp: [
        {
          t: "callout",
          kind: "tip",
          e: "🧱",
          html: "Every module follows the same rhythm: <b>new ideas</b> in the first lessons, <b>practice</b> with Sparks AI, and a <b>project demo</b> at the end, where students run their code in front of everyone."
        },
        { t: "timeline", c: "mccf" }
      ],
      you: [
        {
          t: "check",
          id: "mccf-modules",
          title: "Module check: the journey of the course",
          intro: "Four questions about the journey of the course. Answer all of them, then check. You need {pct}%.",
          questions: [
            {
              q: "In Module 1, what do students do before their first Python programs?",
              o: [
                "They write their first Law into the world, and the world starts working by their rules",
                "They build a maze with an algorithm",
                "They play each other’s mini-games in a tournament",
                "They present their graduation project on Demo Day"
              ],
              a: 0
            },
            {
              q: "In Module 2, students build a bridge across the Rift. What do they learn with it?",
              o: [
                "Conditions: the program decides what to build",
                "Events and timers",
                "Variables and loops: one number changes the whole build",
                "Pixel art from lines of text"
              ],
              a: 2
            },
            {
              q: "In which module do students build “The Master’s Library”, a personal set of building tools?",
              o: [
                "Module 3: functions and arguments",
                "Module 5: algorithms",
                "Module 7: Pixel Studio",
                "Module 9: optimisation"
              ],
              a: 0
            },
            {
              q: "How does the course end?",
              o: [
                "With a written test on everything learned",
                "With an Algorithm Championship and no project",
                "With the tutor presenting the best projects of the group",
                "With an original project, tested by classmates and Sparks, and presented by the student on Demo Day"
              ],
              a: 3
            }
          ]
        }
      ],
      key: "Ten modules, one story: each module adds a new tool and ends with a project students show to the group."
    },
    {
      id: "mccf-sk-world",
      g: "⛏️ CraftForge Intermediate",
      t: "Immersion in Minecraft",
      k: "20 min",
      bridge: "Your students know Minecraft very well. This step gives you what you need to move, build and talk about it with them.",
      exp: [
        {
          t: "skill",
          items: [
            [
              "1",
              "Minecraft basics for tutors (hard skills)",
              "<div class=\"sk-card class\"><p>Minecraft is a world made of cubes called <strong>blocks</strong>. You can break them, collect them and place them to build anything. Children know this world very well — you need enough to move, build and follow what they do.</p></div><div class=\"sk-tbl\"><table><tbody><tr><th>Key / action</th><th>What it does</th></tr><tr><td><code>W A S D</code></td><td>Walk forward, left, back, right</td></tr><tr><td>Mouse</td><td>Look around</td></tr><tr><td><code>Space</code></td><td>Jump. In Creative mode, press twice to fly; hold to go up</td></tr><tr><td><code>Shift</code></td><td>Sneak: you won’t fall off edges. In flight, go down</td></tr><tr><td>Left click</td><td>Break a block / hit</td></tr><tr><td>Right click</td><td>Place a block / use (open a door, press a button, pull a lever)</td></tr><tr><td><code>1</code>–<code>9</code> or mouse wheel</td><td>Choose an item in the hotbar (the bar at the bottom)</td></tr><tr><td><code>E</code></td><td>Open the inventory</td></tr><tr><td><code>T</code> or <code>/</code></td><td>Open the chat / start typing a command</td></tr><tr><td><code>F3</code></td><td>Show coordinates and technical information</td></tr><tr><td><code>F5</code></td><td>Change the camera view</td></tr><tr><td><code>Esc</code></td><td>Pause menu and settings</td></tr></tbody></table></div><div class=\"sk-cols\"><div class=\"sk-card class\"><h4>Game modes</h4><ul><li><strong>Creative</strong>: unlimited blocks, flying, nothing can hurt you — best for building.</li><li><strong>Survival</strong>: you collect resources, have health and hunger, and monsters attack at night.</li></ul></div><div class=\"sk-card class\"><h4>Words children use</h4><ul><li><strong>Mob</strong>: any creature (a cow, a zombie, a Creeper).</li><li><strong>Spawn</strong>: the place where you appear.</li><li><strong>Biome</strong>: a type of land (desert, forest, snow).</li><li><strong>Skin</strong>: the look of your character. Steve and Alex are the default ones.</li></ul></div></div>"
            ],
            [
              "2",
              "The culture kids bring with them",
              "<div class=\"sk-card why\"><p>Minecraft has its own legends, memes, scary stories and inside jokes, and children know them well. You don't need to be an expert player, but you need to be \"in the know\". The fastest way in is a <strong>\"Minecraft Iceberg\"</strong> video: hidden facts, myths, cut content and legends, from the well-known at the top to the obscure at the bottom.</p></div><div class=\"sk-vid\"><iframe src=\"https://www.youtube.com/embed/AChmq4QfbK0\" title=\"Minecraft Iceberg video\" loading=\"lazy\" allowfullscreen=\"\"></iframe></div><div class=\"sk-tbl\"><table><tbody><tr><th>Name</th><th>What it is</th></tr><tr><td><strong>Herobrine</strong></td><td>The most famous Minecraft legend: a white-eyed figure who supposedly haunts worlds. He has never been in the game — for years Mojang's update notes jokingly listed \"Removed Herobrine\".</td></tr><tr><td><strong>Entity 303</strong></td><td>Another fan-made horror legend, about a vengeful hacker-like entity. Kids love to ask about it — knowing the name is enough to earn a smile.</td></tr><tr><td><strong>Notch</strong></td><td>Markus Persson, the original creator of Minecraft.</td></tr><tr><td><strong>The Creeper's origin</strong></td><td>A well-known story: it began as a failed pig model with the height and length swapped.</td></tr><tr><td><strong>The Far Lands</strong></td><td>A terrain glitch in old Java versions, millions of blocks from spawn, where the world broke into strange walls.</td></tr><tr><td><strong>Steve and Alex</strong></td><td>The default player characters.</td></tr></tbody></table></div><div class=\"sk-card class\"><p><strong>In class:</strong> a quick \"Yes, I know who Entity 303 is 😉\" builds trust in seconds. Then bring the conversation back to the build.</p></div>"
            ],
            [
              "3",
              "Coordinates: X, Y and Z",
              "<div class=\"sk-tbl\"><table><tbody><tr><th>Axis</th><th>Direction</th><th>Changes when the player…</th></tr><tr><td><strong>X</strong></td><td>East ↔ West</td><td>walks east or west</td></tr><tr><td><strong>Y</strong></td><td>Up ↕ Down (height)</td><td>jumps, climbs, falls, digs down, builds a tower</td></tr><tr><td><strong>Z</strong></td><td>South ↔ North</td><td>walks north or south</td></tr></tbody></table></div><div class=\"sk-card \"><p>X and Z are the position on the ground; <strong>Y is height</strong>. Any vertical movement — even a single jump — changes Y while it lasts. To see coordinates: <code>F3</code> in Java Edition, or turn on \"Show coordinates\" in the world settings in Bedrock. Teleporting uses the same order: <code>/tp X Y Z</code>.</p></div><div class=\"sk-card tip\"><p><strong>Memory trick:</strong> Y is the one that goes \"up\" in a graph at school — in Minecraft it is also the one that goes up.</p></div>"
            ],
            [
              "4",
              "Mobs every tutor should recognise",
              "<div class=\"sk-tbl\"><table><tbody><tr><th>Mob</th><th>What to know</th></tr><tr><td><strong>Creeper</strong></td><td>Walks up silently and <strong>hisses when its fuse is lit — it is about to explode</strong> (about 1.5 seconds). Running out of range can cancel the fuse. If lightning strikes near it, it becomes a <strong>Charged Creeper</strong> with a much bigger explosion.</td></tr><tr><td><strong>Zombie / Skeleton</strong></td><td>Spawn in the dark; burn in daylight unless shaded or wearing a helmet. Skeletons shoot arrows from a distance.</td></tr><tr><td><strong>Spider</strong></td><td>Climbs walls — a tree or a pillar does not keep you safe. Neutral in bright light, hostile in darkness.</td></tr><tr><td><strong>Enderman</strong></td><td>Neutral until you look at its face. Then it teleports and attacks.</td></tr><tr><td><strong>Phantom</strong></td><td>Appears in the sky if the player has not slept for three or more in-game days.</td></tr></tbody></table></div>"
            ],
            [
              "5",
              "Surviving the first night",
              "<div class=\"sk-card \"><p>Hostile mobs spawn in <strong>darkness</strong>. On the first night of Survival, with no bed and no gear, the safest plan is simple: <strong>build a small enclosed shelter and light it from the inside</strong>. Walls keep mobs out; light inside stops them spawning next to you. Digging into a hillside and blocking the entrance works well.</p></div><div class=\"sk-tbl\"><table><tbody><tr><th>Tempting idea</th><th>Why it fails</th></tr><tr><td>Holding a torch in your hand</td><td>In the standard game, a torch in your hand does not light the area or stop mobs from spawning around you.</td></tr><tr><td>Waiting on top of a tall tree</td><td>Spiders climb, skeletons shoot from below, and falling off hurts.</td></tr><tr><td>Exploring and dodging mobs</td><td>The dark is exactly where they spawn — more and more of them as the night goes on.</td></tr></tbody></table></div><div class=\"sk-card tip\"><p>A <strong>bed</strong> lets you skip the night and also sets your personal respawn point. You will need that in 1.6.</p></div>"
            ],
            [
              "6",
              "Tools, tiers and which pickaxe mines what",
              "<div class=\"sk-card \"><p>Pickaxes go up in tiers: <strong>Wood → Stone → Iron → Diamond → Netherite</strong>. <strong>Gold is the trap:</strong> it mines very fast, but its tier is as low as wood. If the tier is too low, the block still breaks — but it drops nothing.</p></div><div class=\"sk-tbl\"><table><tbody><tr><th>Pickaxe</th><th>Lowest tier that can mine…</th></tr><tr><td>Wood / Gold</td><td>Stone, coal ore</td></tr><tr><td>Stone</td><td>Iron ore, copper ore, lapis lazuli ore</td></tr><tr><td>Iron</td><td><strong>Diamond ore</strong>, gold ore, redstone ore, emerald ore</td></tr><tr><td>Diamond</td><td>Obsidian, ancient debris</td></tr></tbody></table></div><div class=\"sk-card class\"><p><strong>In class:</strong> \"My pickaxe broke the diamond and nothing came out!\" is a real pupil question. Now you know the answer: the tier was too low.</p></div>"
            ],
            [
              "7",
              "Spawn points, beds and compasses",
              "<div class=\"sk-cols\"><div class=\"sk-card \"><h4>World spawn</h4><p>The point where every player first appears in a new world. It never moves unless someone changes it with a command.</p></div><div class=\"sk-card \"><h4>Personal respawn point</h4><p>Set by sleeping in a bed (or using a respawn anchor in the Nether). You come back here after dying.</p></div></div><div class=\"sk-tbl\"><table><tbody><tr><th>Item</th><th>Points to</th></tr><tr><td><strong>Ordinary compass</strong></td><td>The <strong>world spawn point</strong> — not the bed, not north. It spins randomly in the Nether and the End.</td></tr><tr><td>Recovery compass</td><td>The place where the player last died.</td></tr><tr><td>Lodestone compass</td><td>The lodestone it was linked to. This is how players make a compass that points to their base.</td></tr></tbody></table></div><div class=\"sk-card warn\"><p><strong>Common confusion:</strong> setting a new bed changes where you <em>respawn</em>, but an ordinary compass keeps pointing to the original world spawn.</p></div>"
            ]
          ]
        }
      ],
      you: [
        {
          t: "check",
          id: "mccf-sk-world",
          title: "Immersion in Minecraft",
          intro: "Practice what you’ve just read. Answer every question, then check. You need {pct}%.",
          questions: [
            {
              q: "A player digs straight down for 10 blocks. Which coordinate changes?",
              o: ["X", "Y", "Z", "None of them"],
              a: 1
            },
            {
              q: "Which is the lowest-tier pickaxe that can mine Iron Ore and actually get the ore?",
              o: ["Wooden", "Stone", "Golden", "Any pickaxe works"],
              a: 1
            },
            {
              q: "A Creeper starts hissing right behind a player. What is the best reaction?",
              o: [
                "Attack it immediately — the hiss means it is weak",
                "Stand still so it loses interest",
                "Sprint away — the fuse is lit and moving out of range can cancel it",
                "Place a torch next to it"
              ],
              a: 2
            },
            {
              q: "Why does a first-night shelter need light on the inside, not only walls?",
              o: [
                "Light makes the walls stronger",
                "Hostile mobs spawn in darkness — light stops them spawning inside with you",
                "Torches heal the player",
                "Mobs are attracted to light outside"
              ],
              a: 1
            },
            {
              q: "A player wants a compass that always points to their base. What do they need?",
              o: [
                "Sleep in a bed at the base — the compass will follow",
                "Use the compass on a lodestone placed at the base",
                "An ordinary compass already points to the last bed",
                "A recovery compass"
              ],
              a: 1
            },
            {
              q: "A pupil says: \"Herobrine is in my world!\" Who is Herobrine?",
              o: [
                "A boss mob added in the Nether update",
                "A fan legend that has never been in the game — Mojang even joked \"Removed Herobrine\" in update notes",
                "The developer who created the Creeper",
                "Another name for the Enderman"
              ],
              a: 1
            },
            {
              q: "How does an ordinary Creeper become a Charged Creeper?",
              o: ["By exploding twice", "When lightning strikes near it", "When it is in water", "When a player names it"],
              a: 1
            }
          ]
        }
      ],
      key: "You don’t need to be an expert player: you need to move, build and understand what your students are talking about."
    },
    {
      id: "mccf-sk-logic",
      g: "⛏️ CraftForge Intermediate",
      t: "Programming logic",
      k: "20 min",
      bridge: "Before the code comes the logic: this is what helps you understand your students’ programs and guide them.",
      exp: [
        {
          t: "skill",
          items: [
            [
              "1",
              "Programming logic",
              "<div class=\"sk-card why\"><p>Programming is not only about knowing the syntax of a programming language. First and foremost, it is the ability to think sequentially, identify patterns, break a task down into steps and understand why an algorithm works the way it does.</p><p>During the studies, pupils will constantly ask questions, make mistakes, suggest unexpected solutions, and sometimes write code in a completely different way from what was intended. To help them, it is important not simply to know the correct command, but to understand the logic behind the program.</p><p>In this block, you do not need to know a specific programming language. Here we will see how comfortable you are working with algorithms, conditions, loops, and sequences of actions.</p></div><div class=\"sk-card \"><h4>The trace table method</h4><ol><li>Write <strong>every variable</strong> as a column, with its starting value.</li><li>Do <strong>one step at a time</strong>, in the order the rules are written.</li><li>Every condition is checked against the <strong>current</strong> value — the one you just wrote, not the old one.</li><li>Count the repetitions. \"Repeat 4 times\" means four rows, not three, not five.</li></ol></div><div class=\"tracer\" data-tr=\"robot\"></div>"
            ],
            [
              "2",
              "Turning rules into conditions",
              "<div class=\"sk-card \"><p>Rule questions are easiest when you list <strong>every possible case</strong> and check each one. Example rule set:</p><ul><li>To enter the portal room, a player needs <strong>flint or a fire charge</strong>.</li><li>If they have <strong>both</strong>, they must also be wearing gold armor.</li><li>If they have <strong>only one</strong>, no armor is needed.</li></ul></div><div class=\"sk-tbl\"><table><tbody><tr><th>Flint</th><th>Fire charge</th><th>Gold armor</th><th>Can enter?</th></tr><tr><td>✔</td><td>✘</td><td>—</td><td>Yes (only one item, no extra rule)</td></tr><tr><td>✘</td><td>✔</td><td>—</td><td>Yes</td></tr><tr><td>✔</td><td>✔</td><td>✔</td><td>Yes</td></tr><tr><td>✔</td><td>✔</td><td>✘</td><td><strong>No</strong> — the \"both\" case adds a requirement</td></tr><tr><td>✘</td><td>✘</td><td>—</td><td><strong>No</strong> — the first rule fails</td></tr></tbody></table></div><div class=\"sk-card warn\"><p><strong>Watch for details that don't matter.</strong> If the rules say no extra requirement applies to a player with one item, then whether they have armor, or a wrong password, is irrelevant for them. Questions often add such details to test whether you apply the rules exactly.</p></div>"
            ],
            [
              "3",
              "Loops with a condition inside",
              "<div class=\"sk-card \"><p>When each round has two steps — \"change the value, then check a condition\" — the check uses the value <strong>after</strong> the change. And once a threshold is crossed, the condition usually stays true in every following round.</p></div><div class=\"tracer\" data-tr=\"coins\"></div><div class=\"sk-card warn\"><h4>The two classic mistakes</h4><ul><li>Checking the condition on the value from <em>before</em> the change.</li><li>Applying the condition only once, as if it were outside the loop.</li></ul></div>"
            ],
            [
              "4",
              "Counters, flags and stop rules",
              "<div class=\"sk-card \"><p>A <strong>counter</strong> counts how many times something happened. A <strong>flag</strong> (on/off, True/False) remembers that something has already happened. A <strong>stop rule</strong> ends the algorithm early. When several rules apply to the same item, apply them in the order written — a flag switched on by one rule can be used by the next rule <strong>in the same step</strong>.</p></div><div class=\"tracer\" data-tr=\"flag\"></div><div class=\"sk-card tip\"><p>If the answer options include \"the algorithm will not stop\", check it seriously: trace to the very last item before choosing.</p></div>"
            ],
            [
              "5",
              "Is the algorithm actually correct?",
              "<div class=\"sk-card \"><p>To show that an algorithm is wrong, you only need <strong>one counterexample</strong>: an input where it gives the wrong answer. Test the cases people forget: a match that does <em>not</em> involve the first item, the last item, an item compared with itself, all items the same, a list of one.</p></div><div class=\"sk-card \"><h4>Example</h4><p>Task: decide whether all numbers in a list are different. Proposed algorithm: \"compare each number only with the next one; if any two are equal, answer No\".</p><p>Counterexample: <code>3, 5, 3</code>. The neighbours are 3–5 and 5–3, never equal, so it answers \"all different\" — wrong. The algorithm never compares numbers that are far apart.</p><p><strong>Fix:</strong> compare <em>every</em> number with <em>every</em> number after it. Two loops: the outer one picks each number in turn, not only the first; the inner one compares it with the rest.</p></div><div class=\"sk-card class\"><p><strong>In class:</strong> when a pupil's program \"works\", ask them for an input that could break it. Finding counterexamples is how programmers think.</p></div>"
            ]
          ]
        }
      ],
      you: [
        {
          t: "check",
          id: "mccf-sk-logic",
          title: "Programming logic",
          intro: "Practice what you’ve just read. Answer every question, then check. You need {pct}%.",
          questions: [
            {
              q: "A robot starts on cell 1 and follows this rule 4 times: if the cell number is odd, move 3 forward; if it is even, move 1 back. Where does it end?",
              o: ["4", "5", "6", "7"],
              a: 1
            },
            {
              q: "Arena rules: a player needs a sword OR a shield. If they have both, they must also be level 5 or higher. With only one, there is no level requirement. Who can NOT enter?",
              o: ["Only a sword, level 1", "Only a shield, level 3", "Sword and shield, level 7", "Sword and shield, level 2"],
              a: 3
            },
            {
              q: "The score starts at 1. Repeat 3 times: multiply the score by 2; then, if the result is greater than 5, subtract 3. What is the final score?",
              o: ["2", "5", "8", "13"],
              a: 1
            },
            {
              q: "Numbers: 3, 8, 5, 10, 1. counter = 0, alarm = off. For each number, in this order: if the number is greater than 4, add 1 to counter; when counter becomes 2, turn the alarm on; if the alarm is on and the number is odd, stop. At which number does it stop?",
              o: ["5", "10", "1", "It never stops"],
              a: 0
            },
            {
              q: "To check whether a list is sorted from smallest to largest, someone proposes: \"compare every number with the first one; if any is smaller than the first, answer Not sorted.\" What is the main problem?",
              o: [
                "It fails for negative numbers",
                "It would say \"Not sorted\" for every list",
                "It never compares neighbours after the first, so 1, 5, 3 counts as sorted",
                "It only works for lists with an even length"
              ],
              a: 2
            }
          ]
        }
      ],
      key: "Trace it step by step, with small values: that’s how you find any bug, in any language."
    },
    {
      id: "mccf-sk-python",
      g: "⛏️ CraftForge Intermediate",
      t: "Programming practice in Python",
      k: "25 min",
      bridge: "In this course you read your students’ Python in every lesson. Practise reading code, finding the mistake and guiding without fixing.",
      exp: [
        {
          t: "skill",
          items: [
            [
              "1",
              "Reading code like the computer",
              "<div class=\"sk-card why\"><p>A good tutor must be able not only to write their own program, but also to quickly make sense of someone else’s code. During lessons, you will have to read pupils’ solutions, figure out exactly what the program does, find the causes of errors and help correct them.</p><p>In this block, we will work with Python. The most important thing here is not to remember every command by heart, but to understand how the code is executed, how its parts interact, and why the program produces a particular result.</p><p>You will have to read several short programs, identify errors, and solve several practical tasks. Do not worry, there will be no complex algorithms here - we are only interested in confident grasp over of basic programming principles.</p></div><div class=\"sk-tbl\"><table><tbody><tr><th>Thing</th><th>What it means</th></tr><tr><td><code>range(4)</code></td><td>0, 1, 2, 3 — starts at 0, stops <strong>before</strong> 4</td></tr><tr><td><code>range(2, 6)</code></td><td>2, 3, 4, 5 — includes the start, excludes the end</td></tr><tr><td><code>total += x</code></td><td>Same as <code>total = total + x</code></td></tr><tr><td><code>a % b</code></td><td>Remainder. <code>n % 2 == 0</code> means n is even; <code>== 1</code> means odd</td></tr><tr><td><code>a // b</code></td><td>Whole-number division: <code>7 // 2</code> is 3</td></tr><tr><td><code>=</code> vs <code>==</code></td><td><code>=</code> stores a value; <code>==</code> compares two values</td></tr><tr><td><code>&gt;</code> vs <code>&gt;=</code></td><td>\"Greater than 10\" excludes 10; \"at least 10\" includes it. 0 is not positive.</td></tr></tbody></table></div><div class=\"tracer\" data-tr=\"pyloop\"></div>"
            ],
            [
              "2",
              "Lists and indexes",
              "<pre class=\"sk-code\">numbers = [4, 15, 7, 22]\n# index:    0   1  2   3\n\nnumbers[1]      # 15\nlen(numbers)    # 4\n\nfor n in numbers:              # n is each VALUE: 4, 15, 7, 22\n    ...\nfor i in range(len(numbers)):  # i is each INDEX: 0, 1, 2, 3\n    ...  numbers[i]  ...</pre><div class=\"sk-card warn\"><p>Indexes start at <strong>0</strong>. When a task asks for \"the index\", return <code>i</code>, not <code>numbers[i]</code>. Mixing up index and value is one of the most common wrong options.</p></div>"
            ],
            [
              "3",
              "return ends the function immediately",
              "<div class=\"sk-card \"><p>A function stops the moment it reaches <code>return</code> — even in the middle of a loop. The value after <code>return</code> is what the call gives back. <code>print</code> only shows something on screen; it does not return anything.</p><p>In Python, <strong>indentation decides what is inside what</strong>. Four spaces more means \"inside the loop\" or \"inside the if\". That is why the position of one <code>return</code> line can change the whole result.</p></div><div class=\"tracer\" data-tr=\"pyreturn\"></div>"
            ],
            [
              "4",
              "Pattern: \"are ALL items OK?\"",
              "<div class=\"sk-card \"><p>To check that <em>all</em> items meet a condition, look for <strong>one item that breaks it</strong>. As soon as you find one, <code>return False</code>. Only after the loop has checked everything can you <code>return True</code>.</p></div><pre class=\"sk-code good\">def all_below_100(numbers):\n    for n in numbers:\n        if n &gt;= 100:\n            return False   # one bad item is enough\n    return True            # after the loop: nothing was bad</pre><div class=\"sk-cols\"><div><pre class=\"sk-code bad\"># WRONG: decides after the first item\nfor n in numbers:\n    if n &lt; 100:\n        return True\n    else:\n        return False</pre></div><div><pre class=\"sk-code bad\"># WRONG: returns True as soon as\n# ONE item is OK\nfor n in numbers:\n    if n &lt; 100:\n        return True\nreturn False</pre></div></div><div class=\"sk-card tip\"><p>Check the condition boundary too: \"positive\" means <code>&gt; 0</code>, so a list containing 0 is not all positive.</p></div>"
            ],
            [
              "5",
              "Pattern: \"find the FIRST one\"",
              "<div class=\"sk-card \"><p>To return the index of the first item that matches: <code>return i</code> inside the <code>if</code>, so the function stops at the first match. The \"not found\" value (<code>-1</code>) goes <strong>after</strong> the loop, because you only know nothing matched once every item has been checked.</p></div><pre class=\"sk-code good\">def find_first_even(numbers):\n    for i in range(len(numbers)):\n        if numbers[i] % 2 == 0:\n            return i      # first match: stop here\n    return -1             # loop finished: no match\n\nfind_first_even([3, 7, 8, 10])   # 2</pre><div class=\"sk-tbl\"><table><tbody><tr><th>Wrong version</th><th>What goes wrong</th></tr><tr><td><code>else: return -1</code> inside the loop</td><td>Gives up after the first item if it doesn't match.</td></tr><tr><td><code>result = i</code> in the loop, <code>return result</code> after it</td><td>Keeps overwriting, so it returns the <strong>last</strong> match, not the first.</td></tr><tr><td><code>for n in numbers: … return n</code></td><td>Returns the <strong>value</strong>, not the index.</td></tr></tbody></table></div>"
            ],
            [
              "6",
              "Helping a pupil debug",
              "<div class=\"sk-card class\"><p>The same habits apply at both CraftForge levels when you read a pupil's code. Don't fix it for them — help them find it:</p><ul><li><strong>Read the error out loud together.</strong> \"Which line is this pointing to, and what do you expect to happen there?\"</li><li><strong>Isolate the last change.</strong> \"What was the last thing you changed before it broke?\"</li><li><strong>Trace with a small input</strong> — two or three items is enough to expose most bugs.</li><li>If the code came from AI: \"Before you add this — explain to me what this line does.\"</li></ul></div><div class=\"sk-tbl\"><table><tbody><tr><th>Error a pupil sees</th><th>Usual cause</th></tr><tr><td>IndentationError</td><td>Mixed or missing spaces at the start of a line</td></tr><tr><td>SyntaxError</td><td>Missing <code>:</code> after <code>for</code>/<code>if</code>/<code>def</code>, or <code>=</code> where <code>==</code> is needed</td></tr><tr><td>NameError</td><td>A typo in a variable name, or using it before it exists</td></tr><tr><td>Wrong result, no error</td><td>Logic: a <code>return</code> in the wrong place, <code>&gt;</code> vs <code>&gt;=</code>, the wrong starting value</td></tr></tbody></table></div>"
            ]
          ]
        }
      ],
      you: [
        {
          t: "check",
          id: "mccf-sk-python",
          title: "Programming practice in Python",
          intro: "Practice what you’ve just read. Answer every question, then check. You need {pct}%.",
          questions: [
            {
              q: "What will this program print?<pre class=\"sk-code\">total = 0\nfor i in range(1, 5):\n    total += i * 2\nprint(total)</pre>",
              o: ["10", "12", "20", "30"],
              a: 2
            },
            {
              q: "What does this call return?<pre class=\"sk-code\">def mystery(nums):\n    result = 0\n    for n in nums:\n        if n % 2 == 1:\n            result += n\n    return result\n\nmystery([3, 4, 7, 10])</pre>",
              o: ["2", "10", "14", "24"],
              a: 1
            },
            {
              q: "count_evens([2, 4, 6]) returns 1 instead of 3. Which change fixes it for any list?<pre class=\"sk-code\">def count_evens(numbers):\n    count = 0\n    for n in numbers:\n        if n % 2 == 0:\n            count += 1\n        return count</pre>",
              o: [
                "Start count at 1",
                "Move return count inside the if",
                "Move return count outside the for loop, after it",
                "Change == 0 to == 1"
              ],
              a: 2
            },
            {
              q: "all_even(numbers) must return True only if every number is even. Which version is correct?",
              o: [
                "A<pre class=\"sk-code\">for n in numbers:\n    if n % 2 == 0:\n        return True\nreturn False</pre>",
                "B<pre class=\"sk-code\">for n in numbers:\n    if n % 2 != 0:\n        return False\nreturn True</pre>",
                "C<pre class=\"sk-code\">for n in numbers:\n    if n % 2 != 0:\n        return False\n    else:\n        return True</pre>",
                "None of them"
              ],
              a: 1
            },
            {
              q: "find_first_negative(numbers) should return the index of the first negative number, or -1 if there is none. Which version works for any list?",
              o: [
                "A<pre class=\"sk-code\">for i in range(len(numbers)):\n    if numbers[i] &lt; 0:\n        return i\n    else:\n        return -1</pre>",
                "B<pre class=\"sk-code\">result = -1\nfor i in range(len(numbers)):\n    if numbers[i] &lt; 0:\n        result = i\nreturn result</pre>",
                "C<pre class=\"sk-code\">for i in range(len(numbers)):\n    if numbers[i] &lt; 0:\n        return i\nreturn -1</pre>",
                "D<pre class=\"sk-code\">for n in numbers:\n    if n &lt; 0:\n        return n\nreturn -1</pre>"
              ],
              a: 2
            },
            {
              q: "Which values does range(2, 6) produce?",
              o: ["2, 3, 4, 5, 6", "2, 3, 4, 5", "3, 4, 5, 6", "0, 1, 2, 3, 4, 5"],
              a: 1
            }
          ]
        }
      ],
      key: "Read the code like the computer does, and help students find the line themselves."
    },
    {
      id: "mccf-sk-datapacks",
      g: "⛏️ CraftForge Intermediate",
      t: "Data packs: the laws of the world",
      k: "15 min",
      bridge: "Data packs open the course and come back in Module 6. See how they work inside, so you can help when a law doesn’t fire.",
      exp: [
        {
          t: "skill",
          items: [
            [
              "1",
              "What a data pack is",
              "<div class=\"sk-card why\"><p>Data packs let the student set their own <strong>laws</strong> for Minecraft — new recipes, custom commands, timers, events and scoring — without changing the game itself. They open the year (module 01, \"the world starts working by the rules written by the student\") and power module 06, where an ordinary area becomes a game.</p></div><pre class=\"sk-code\">my_pack/\n├── pack.mcmeta                    ← required: tells Minecraft this is a data pack\n└── data/\n    ├── forge/                     ← the student's namespace\n    │   └── function/\n    │       ├── setup.mcfunction   ← one command per line, no \"/\"\n    │       └── loop.mcfunction\n    └── minecraft/\n        └── tags/function/\n            ├── load.json          ← lists functions that run when the world loads or /reload runs\n            └── tick.json          ← lists functions that run every game tick</pre><div class=\"sk-card tip\"><p>Folder names depend on the game version: since 1.21 they are singular (<code>function</code>, <code>recipe</code>); older versions use plural (<code>functions</code>, <code>recipes</code>). A wrong folder name is a silent failure — the pack loads but nothing happens. Use whatever structure your course environment provides.</p></div>"
            ],
            [
              "2",
              "load, tick, and the 20-ticks rule",
              "<div class=\"sk-tbl\"><table><tbody><tr><th>When</th><th>What runs</th></tr>\n    <tr><td>World load, or <code>/reload</code></td><td>Functions listed in <code>load.json</code> — once. Good for setup: creating scoreboards.</td></tr>\n    <tr><td>Every game tick — <strong>20 times per second</strong></td><td>Functions listed in <code>tick.json</code>. Good for timers and checking conditions.</td></tr>\n    <tr><td>When you call it</td><td><code>/function forge:setup</code> runs one function by hand — great for testing.</td></tr></tbody></table></div><pre class=\"sk-code\"># setup.mcfunction  (in load.json: runs once)\nscoreboard objectives add timer dummy\nscoreboard objectives add points dummy\nscoreboard objectives setdisplay sidebar points\n\n# loop.mcfunction   (in tick.json: runs 20 times per second)\nscoreboard players add #game timer 1\nexecute if score #game timer matches 200 run say Ten seconds!</pre><div class=\"sk-card \"><p>The timer goes up by 1 every tick, so 200 ticks = <strong>10 seconds</strong>. <code>execute if …</code> is the data pack version of an <code>if</code>. A scoreboard is how module 06 \"tracks points\".</p></div>"
            ],
            [
              "3",
              "When a rule does not fire",
              "<div class=\"sk-tbl\"><table><tbody><tr><th>Symptom</th><th>First thing to check</th></tr>\n    <tr><td>Nothing happens at all</td><td>Did they run <code>/reload</code> after editing? Is the pack enabled (<code>/datapack list</code>)?</td></tr>\n    <tr><td>Setup never happened</td><td>Is the function listed in <code>load.json</code>, with the right namespace?</td></tr>\n    <tr><td>Works once, not after re-entering the world</td><td>The setup ran by hand and is not in <code>load.json</code></td></tr>\n    <tr><td>Fires constantly instead of once</td><td>The command sits in a tick function with no condition</td></tr>\n    <tr><td>The condition never fires</td><td>Check the objective name, the target and the number — trace it like any algorithm</td></tr></tbody></table></div><div class=\"sk-card class\"><p><strong>In class:</strong> don’t fix it for them. Check the trigger together: <em>\"Explain to me when this should fire.\"</em> Is it on load, every tick, or only when a condition is true?</p></div>"
            ]
          ]
        }
      ],
      you: [
        {
          t: "check",
          id: "mccf-sk-datapacks",
          title: "Data packs: the laws of the world",
          intro: "Practice what you’ve just read. Answer every question, then check. You need {pct}%.",
          questions: [
            { q: "How many times per second does a function listed in tick.json run?", o: ["1", "10", "20", "60"], a: 2 },
            {
              q: "A timer adds 1 to a score every tick. Which value means 30 seconds have passed?",
              o: ["30", "300", "600", "1800"],
              a: 2
            },
            {
              q: "A student edited a function file, but the game still behaves the old way. What should they try first?",
              o: ["Delete the world", "Run /reload", "Restart the computer", "Rename the namespace"],
              a: 1
            },
            {
              q: "Where should the command that creates a scoreboard objective go?",
              o: [
                "In a function listed in load.json",
                "In a function listed in tick.json",
                "In pack.mcmeta",
                "It must be typed by hand every lesson"
              ],
              a: 0
            },
            {
              q: "A student’s rule does not fire and they want you to fix it. What do you say?",
              o: [
                "\"Let me rewrite it for you.\"",
                "\"Explain to me when this should fire.\"",
                "\"Ask Sparks to write it again.\"",
                "\"Data packs are too hard — skip it.\""
              ],
              a: 1
            }
          ]
        }
      ],
      key: "Check the trigger, the name and the number, in that order, together with the student."
    },
    {
      id: "mccf-tools",
      g: "⛏️ CraftForge Intermediate",
      t: "Launcher, data packs and Sparks",
      k: "12 min",
      bridge: "Before your first lesson you need two things ready: the <b>Kodland Launcher</b> on your computer, and a clear idea of how students <b>publish</b> their work in Kodland Sparks.",
      exp: [
        {
          t: "html",
          html: "<p><b>The Kodland Launcher</b></p><p>Students open Minecraft through the <b>Kodland Launcher</b>: it downloads the game, opens the course world, and has the studio where they create their <b>data packs</b>. You need it installed and signed in before your first lesson.</p>"
        },
        {
          t: "callout",
          kind: "warn",
          e: "🔑",
          html: "<b>Your credentials:</b> you don’t need any credentials to download the launcher. To sign in, you use your <b>Kodland Sparks credentials</b>, provided by the <b>Operations or Teaching department</b>. Students sign in with the same account they use on the Kodland platform: they don’t need a new one."
        },
        {
          t: "steps",
          items: [
            [
              "Download",
              "Go to <a href=\"https://portfolio.kodland.org/launcher/download#guide\" target=\"_blank\" rel=\"noopener\">the launcher download page ↗</a>. On <b>Windows</b>, on the blue warning screen click <b>More info → Run anyway</b>. On a <b>Mac</b>, drag Kodland Launcher into <b>Applications</b>, then run the Terminal line below once."
            ],
            [
              "Sign in",
              "Click <b>Sign in</b> → <b>Sign in with Kodland</b> in the browser page. If the browser doesn’t open, use the link under the button to get a short code (valid for five minutes)."
            ],
            [
              "Download the game and Play",
              "Leave the launcher running while it downloads the game. Then press <b>Play</b>: the <b>world code</b> goes on the <b>Play</b> tab. The first launch can take up to a minute."
            ]
          ]
        },
        {
          t: "html",
          html: "<p>Mac, once after installing: <code>xattr -dr com.apple.quarantine \"/Applications/Kodland Launcher.app\"</code></p>"
        },
        {
          t: "acc",
          items: [
            [
              "⬇️",
              "Direct download links (the ones on the lesson card)",
              "<ul><li><a href=\"https://github.com/Kodland-Sparks/kodland-launcher-releases/releases/latest/download/kodland-launcher-win-x64-setup.exe\" target=\"_blank\" rel=\"noopener\">Windows</a></li><li><a href=\"https://github.com/Kodland-Sparks/kodland-launcher-releases/releases/latest/download/kodland-launcher-mac-arm64.dmg\" target=\"_blank\" rel=\"noopener\">Mac — Apple Silicon (M1 or newer)</a></li><li><a href=\"https://github.com/Kodland-Sparks/kodland-launcher-releases/releases/latest/download/kodland-launcher-mac-x64.dmg\" target=\"_blank\" rel=\"noopener\">Mac — Intel</a></li></ul>"
            ],
            [
              "💻",
              "What a student’s computer needs",
              "<ul><li>Windows 10/11 (64-bit) or macOS 13 or later (the course programme lists Apple Silicon Macs, M1 or newer).</li><li>8 GB of RAM with a dedicated graphics card, or 12 GB with integrated graphics. A 4-core processor.</li><li>A graphics card with Vulkan 1.3 support and 2 GB of video memory. 5 GB of free disk space.</li><li>A stable connection for video calls, a two-button mouse, keyboard, headset with microphone, and camera.</li></ul>"
            ]
          ]
        },
        {
          t: "html",
          html: "<p><b>Data packs: the laws of the world</b></p><p>A <b>data pack</b> is a set of laws for the world. Laws are created <b>outside the world</b>, in the launcher studio, and the world runs them <b>every time you enter</b>. Kinds of laws: <b>recipe</b>, <b>drop</b>, <b>command</b> on entering, <b>achievement</b>.</p>"
        },
        {
          t: "html",
          html: "<p><b>Publishing in Kodland Sparks</b></p><p>Sparks is the students’ portfolio: every project of the course is kept there, and <b>Sparks AI</b> lives there. A data pack is published from the launcher editor:</p>"
        },
        {
          t: "steps",
          items: [
            [
              "Publish, next to Save",
              "<b>Create → Data packs → Edit</b> on the data pack, then <b>Publish</b>, next to the purple <b>Save</b> button."
            ],
            [
              "“Who can see it?” → Everyone",
              "Write the name and choose <b>Everyone</b>: only then does the link open for others."
            ],
            [
              "Copy link and paste it in the card",
              "Click <b>Copy link</b>, then <b>Done</b>, and paste the link in the lesson card on the platform. Lost it? <b>Open on Sparks</b> shows the project page: the link is in the browser bar."
            ]
          ]
        },
        {
          t: "callout",
          kind: "warn",
          e: "✌️",
          html: "Publishing in Sparks and sending the link on the Kodland platform are <b>two different steps</b>. Check in the BO that the links really arrived. Every update to a law is saved, tested and <b>published again</b>."
        }
      ],
      ex: [
        {
          t: "sim",
          flag: "mcPublishDp",
          msg: "em-sim-done",
          src: "minecraft-publish/Minecraft_Publish.html?flow=datapack&sim=mcPublishDp",
          e: "⚡",
          badge: "Simulation",
          title: "Publish a data pack in Kodland Sparks",
          text: "A replica of the Kodland Launcher and the lesson card. As a student, you publish a data pack, copy its link, paste it into the card on the platform, fix a link that doesn’t open and find a link that was lost."
        },
        { t: "ids", cs: ["mccf"] }
      ],
      sub: { ex: "Practise it as a student" },
      you: [
        {
          t: "check",
          id: "mccf-prep",
          sort: true,
          needs: "mcPublishDp",
          title: "Do it, or not?",
          intro: "Which of these do you do to prepare and run a CraftForge lesson, and which do you never do? Sort every item, then check: you only see your score. You need {pct}%.",
          o: ["✅ I do it", "❌ I don’t do it"],
          fail: "❌ {right}/{total} correct. Review the explanation and the simulation above and try again.",
          questions: [
            {
              q: "Install the Kodland Launcher and sign in with my Kodland Sparks credentials before my first lesson",
              a: 0
            },
            { q: "Create a new personal account to sign in to the launcher", a: 1 },
            { q: "Check that the course ID is the one of my group before I study the lesson", a: 0 },
            { q: "Give a student my own credentials when they can’t sign in", a: 1 },
            { q: "Send the launcher links to the group chat a day before Lesson 1", a: 0 },
            { q: "Tell students to choose “Only me” when they publish, so the project stays safe", a: 1 },
            { q: "Open some of the links in the BO to check that they really arrived and open", a: 0 },
            { q: "Accept a link shown on a student’s screen as proof that the work is sent", a: 1 },
            { q: "Remind students to publish again every time they update a law", a: 0 },
            { q: "Let Sparks AI write and submit the whole project for a student who is behind", a: 1 }
          ]
        }
      ],
      key: "Launcher ready before Lesson 1, laws made in the studio, published with “Everyone”, and the link pasted in the card."
    },
    {
      id: "mccf-teach",
      g: "⛏️ CraftForge Intermediate",
      t: "Teaching it well",
      k: "10 min",
      bridge: "These are the three focus points the product team set for the Minecraft courses, and the habits that make your lessons great.",
      exp: [
        {
          t: "acc",
          items: [
            [
              "🟩",
              "1 · The login and launcher check comes before the content",
              "<p>Run the connection and launcher check <b>before</b> the content part, so the game downloads while you get to know the group.</p><ul><li>Connection: one minute. Camera, microphone, “Hello!”.</li><li>Launcher: 2–3 minutes. Send the links, show the sign-in on your screen, ask for a <b>“+” in the chat</b> when the green bar appears.</li><li>Don’t wait for the download to finish, and don’t hold the group for one or two “−”: come back to them during independent work.</li><li>From Lesson 2 on: “Open the launcher and start your world: let it load while we talk.”</li></ul>"
            ],
            [
              "🎬",
              "2 · Show the result first",
              "<p>In the first minutes, <b>show the finished result</b> and say the goal out loud: “Today everyone will create their own law for Minecraft, test it in the game and publish it in the portfolio.”</p><ul><li>Explain how building a project <b>differs from just playing</b>: in a game someone else made the rules; here the student writes them.</li><li>Ask one or two students: “How is creating different from just playing?”</li></ul>"
            ],
            [
              "⏱️",
              "3 · Protect the last 7–10 minutes",
              "<p>The last <b>7–10 minutes</b> are for publishing, showing work and feedback, and they are never given away to building.</p><ul><li>Hard stops: a two-minute warning, then “Stop, hands off the keyboard. Showcase time!”, and name the first student straight away.</li><li>Three students show their work; the group gives specific feedback.</li><li>Finish with the wrap-up, reflection, next lesson and homework: these are never shortened.</li></ul>"
            ]
          ]
        },
        {
          t: "html",
          html: "<p><b>Habits of a great CraftForge tutor</b></p><ul><li><b>Don’t dictate.</b> Recipes, laws and builds should be different for every student: that’s what makes each project personal. Ask: “Why this item? Who will need it?”</li><li><b>Use planned checks.</b> Break something on purpose on your screen, ask the group why it happened, and walk through the four questions: <i>What do I see? Why is that? What will I try? Did it work?</i></li><li><b>Praise the one who finds the cause</b>, not only the one who succeeds first time.</li><li><b>Read errors together.</b> When a program fails, don’t fix it for the student: read the error out loud with them and help them find the line.</li><li><b>Sparks suggests, the student decides.</b> Ask: “What did Sparks offer? Which part will you take, and why?”</li></ul>"
        },
        {
          t: "keys",
          items: [
            [
              "🧱",
              "Don’t skip parts of the lesson",
              "Launcher check, result first, every card, the showcase and the homework: the structure takes your students to the result."
            ],
            ["💬", "Give specific feedback", "Name + what worked + one tip. Never compare students."],
            [
              "📤",
              "Students publish and submit themselves",
              "They publish in Sparks, paste the link in the card and click Submit."
            ],
            ["🧑‍🤝‍🧑", "Use names all lesson", "Get to know the group while the game downloads, and keep using names."]
          ]
        }
      ],
      ex: [
        {
          t: "html",
          html: "<p><b>When a student’s launcher doesn’t start</b></p><p>In Lesson 1, someone’s launcher will almost certainly not start. That’s fine: <b>first give the others a task</b>, then connect with the student. Ask them to share their screen and guide them by voice. If it isn’t solved in a couple of minutes: “Follow my screen for now, I’ll be back soon.” If several students have the same error, show the solution to everyone once.</p>"
        },
        {
          t: "acc",
          items: [
            [
              "📥",
              "The file doesn’t download",
              "Send the link from the card to the chat again and check that the student chose the file for their system."
            ],
            [
              "🍎",
              "The Mac doesn’t open the launcher",
              "Run the Terminal line and open the launcher again from <b>Applications</b>."
            ],
            [
              "🔑",
              "The student can’t sign in",
              "The same Kodland login as for the lessons, no new account. The sign-in window opens in the browser and often hides behind other windows."
            ],
            [
              "⏳",
              "The download stops",
              "The first download is long, that’s normal. If the bar stops: check the internet, close the launcher and open it again. The download continues."
            ],
            [
              "💾",
              "The data pack doesn’t save",
              "One of the three parts of the form is empty: where the item is made, what goes in, and what comes out."
            ],
            [
              "🔁",
              "The law doesn’t work",
              "It was saved with the world open. Click <b>Save</b>, exit the world and enter it again: laws are applied when you enter."
            ],
            [
              "🧩",
              "The recipe doesn’t craft",
              "The items aren’t in the same layout as in the form, or the student is crafting in the inventory instead of on a crafting table."
            ],
            ["🔒", "The link doesn’t open", "“Who can see it?” was not <b>Everyone</b>: publish again with Everyone."]
          ]
        }
      ],
      sub: { ex: "The most common problems, and the fix" },
      you: [
        {
          t: "check",
          id: "mccf-teach",
          title: "Module check: leading your lesson",
          intro: "Four situations from your own lessons. Answer all of them, then check. You need {pct}%.",
          questions: [
            {
              q: "Your lesson starts. Two students say the game is still downloading. What do you do?",
              o: [
                "Wait until every download finishes, then start the content",
                "Start the content while the game downloads, and come back to them during independent work",
                "Tell them to join the next lesson when the game is ready",
                "Skip the launcher check today and do it at the end"
              ],
              a: 1
            },
            {
              q: "There are 12 minutes left and the group is still building. What do you do?",
              o: [
                "Give them all the time they need: building is the main part",
                "Skip the showcase today and do it next lesson",
                "Give a two-minute warning, then stop: the last 7–10 minutes are for publishing, the showcase and the wrap-up",
                "Ask them to publish at home"
              ],
              a: 2
            },
            {
              q: "A student shows you their program: it stops with an error. What do you do?",
              o: [
                "I read the error out loud with them and help them find the line",
                "I fix the code for them so they don’t fall behind",
                "I tell them to ask Sparks AI and paste the answer",
                "I tell them to start the program again from the beginning"
              ],
              a: 0
            },
            {
              q: "In the showcase, Leo runs his program and a tower rises. What feedback do you give?",
              o: [
                "“Great job, everybody did well today.”",
                "“Yours is better than Mia’s.”",
                "“It works, but there are many things to fix.”",
                "“Leo, your tower changes height with one number, that’s clever. Tip: try a second block type for the roof.”"
              ],
              a: 3
            }
          ]
        }
      ],
      key: "Launcher check before the content, the result first, and the last 7–10 minutes protected for publishing and the showcase."
    },
    {
      id: "mccf-quality",
      g: "⛏️ CraftForge Intermediate",
      t: "Quality: Lesson 1, minute by minute",
      k: "15 min",
      bridge: "This is what mentors and the quality team look at in your Lesson 1, and how to teach it so everything fits.",
      exp: [
        {
          t: "html",
          html: "<div class=\"goal\">🏁 Every student has published <b>their data pack</b>, with their own recipe, in Kodland Sparks, and its link is in the card “Sign the Law” <b>between minutes 45 and 60</b>. Testing the recipe is not enough: the result is the link.</div>"
        },
        {
          t: "html",
          html: "<p><b>The plan of the lesson</b></p><div class=\"sk\"><div class=\"sk-tbl\"><table><tbody><tr><th>Minute</th><th>What happens</th><th>Checkpoint</th></tr><tr><td><b>0</b></td><td>Welcome: connection, launcher and introductions</td><td><b>By 5</b><br>everyone is downloading the game</td></tr><tr><td><b>15</b></td><td>What awaits you: the simulator first, then the goal</td><td>—</td></tr><tr><td><b>21</b></td><td>Entering through the Nether</td><td>—</td></tr><tr><td><b>30</b></td><td>The Law Studio: you show the whole process, they create their recipe</td><td><b>By 45</b><br>every data pack is saved</td></tr><tr><td><b>45</b></td><td>🏁 Sign the Law: test, fix, publish and send the link</td><td><b>By 60</b><br>every link is in the card</td></tr><tr><td><b>60</b></td><td>The base, with help from Sparks AI</td><td>—</td></tr><tr><td><b>71</b></td><td>Project showcase</td><td>—</td></tr><tr><td><b>80</b></td><td>Closing: recap, reflection, next lesson and homework</td><td><b>By 90</b><br>the lesson ends</td></tr></tbody></table></div></div>"
        },
        {
          t: "ba",
          before: [
            "🔒 Never cut",
            [
              "Starting the launcher: it’s the first priority",
              "The Law Studio, and Sign the Law with its publishing step",
              "The showcase, even if only two students present",
              "The closing: next lesson and homework"
            ]
          ],
          now: [
            "✂️ You can shorten",
            [
              "Introductions: one sentence each",
              "The simulator: 2–3 minutes",
              "Choosing the idea: 1 minute",
              "The base: keep it simple"
            ]
          ]
        },
        { t: "html", html: "<p><b>How to teach it</b></p>" },
        {
          t: "keys",
          items: [
            [
              "🎯",
              "Say the goal out loud",
              "Students need to know what they’ll have at the end. Say it in one sentence and show the finished result."
            ],
            [
              "👀",
              "Show it first, then they do it",
              "Do every step on your screen before independent work. Then guide the group one step at a time. Share your <b>entire screen</b>, not only the tab: otherwise they can’t see the game."
            ],
            [
              "❓",
              "Ask before you fix",
              "“What do you see? Why do you think that is? What will you try?” The student keeps the mouse. With technical steps (installing, signing in) it’s fine to help directly."
            ],
            [
              "💬",
              "Give feedback that belongs to one student",
              "Name + what worked + one tip. “Good job, everyone” doesn’t help anybody improve."
            ],
            [
              "🏁",
              "Close the lesson well",
              "Two to four students show their work, and next lesson it’s someone else’s turn. Then recap, reflection, next lesson and homework. If time is short, one reflection question is enough, but the homework and the next lesson stay."
            ]
          ]
        },
        {
          t: "callout",
          kind: "tip",
          e: "🔍",
          html: "<b>The planned mistake.</b> <b>The students</b> take one item off the crafting table, and you ask: “Why did the reward disappear?” Show it on your own screen only if you’re short of time."
        }
      ],
      ex: [
        {
          t: "html",
          html: "<p><b>What to say, and what to avoid</b></p><div class=\"sk\"><div class=\"sk-tbl\"><table><tbody><tr><th>Situation</th><th>❌ Avoid</th><th>✅ Better</th></tr><tr><td>A student is stuck</td><td>“Let me do it, it’s faster.”</td><td>“What do you see? What was the last thing you changed?”</td></tr><tr><td>Praise</td><td>“Good job, everyone.”</td><td>“Mia, your idea is really your own and you explained it clearly. Tip: give it a name we’ll remember.”</td></tr><tr><td>The game is still downloading</td><td>“Let’s all wait.”</td><td>“Follow my screen for now. I’ll be with you during independent work.”</td></tr><tr><td>You’re running late</td><td>“No showcase today.”</td><td>“Two people show today. Next lesson, it’s someone else’s turn.”</td></tr></tbody></table></div></div>"
        },
        {
          t: "acc",
          items: [
            [
              "📋",
              "What mentors and QA check",
              "<ul><li>The goal is said out loud</li><li>The key moments happen in order, and the 🏁 starts on time</li><li>You show each step before students do it</li><li>You ask questions before giving the solution</li><li>You use names, and your feedback is specific</li><li>The closing is complete: recap, reflection, next lesson and homework</li><li>One student’s technical problem doesn’t stop the group</li></ul>"
            ],
            [
              "🤝",
              "What does not count against you",
              "<ul><li><b>A launcher that doesn’t work.</b> The student watches your screen and submits later. What counts is how you handle it.</li><li><b>Not everyone presenting.</b> Two to four students is normal: the links are checked in the BO.</li><li><b>Helping directly with technical steps.</b></li><li><b>Students starting a little after the minute in the plan.</b> The minute is when the card starts, and you show it first.</li></ul>"
            ],
            [
              "⏱️",
              "How to prepare",
              "<ul><li>About <b>1.5 hours</b>: 35 minutes for the Teacher notes and the video, and 45–60 minutes doing the lesson yourself.</li><li>The day before: send the launcher links to the group chat. If a student usually plays on a phone or console, send the controls trainer to the parents.</li><li>Have ready: the world code <b>Welcome to KodlandCraft</b>, and go through the whole path: world → data pack → recipe → crafting table → publish.</li><li>Keep the link to your own published data pack: it’s the best proof that you’re ready.</li></ul>"
            ]
          ]
        },
        {
          t: "callout",
          kind: "warn",
          e: "📨",
          html: "<b>Launcher or studio down for more than 5 minutes?</b> Write to the parent: what is happening, what the student is doing meanwhile and when you’ll help."
        }
      ],
      you: [
        {
          t: "check",
          id: "mccf-quality",
          title: "Quality: Lesson 1, minute by minute",
          intro: "Situations from Lesson 1. Answer all of them, then check. You need {pct}%.",
          questions: [
            {
              q: "What is the main outcome of Lesson 1, and by when?",
              o: [
                "The base is finished, by minute 71",
                "The recipe works in the world, by minute 30",
                "Everyone has written a Python program, by minute 90",
                "The data pack is published and its link is in the card, by minute 60"
              ],
              a: 3
            },
            {
              q: "You’re late and there are only a few minutes left. What stays, no matter what?",
              o: [
                "More building time",
                "The showcase, even with two students, the next lesson and the homework",
                "Only the homework",
                "A long group reflection"
              ],
              a: 1
            },
            {
              q: "A student’s launcher has been down for more than 5 minutes. What do you do?",
              o: [
                "I stop the lesson until it works",
                "I ask the student to leave and come back next lesson",
                "The student follows my screen, the group keeps going, and I write to the parent",
                "I wait until the end of the lesson to mention it"
              ],
              a: 2
            },
            {
              q: "When do you say the goal of this lesson?",
              o: [
                "In the first minute, before the introductions",
                "After the simulator, in “What awaits you”",
                "At the end, in the closing",
                "It isn’t needed: students read it in the card"
              ],
              a: 1
            },
            {
              q: "How many students show their work in the showcase?",
              o: ["Two to four, and next lesson others do", "Everyone, always", "Only the best one", "None in Lesson 1"],
              a: 0
            }
          ]
        }
      ],
      key: "Protect the 🏁, ask before you fix, and never give up the showcase or the closing."
    },
    {
      id: "mccf-prepare",
      g: "⛏️ CraftForge Intermediate",
      t: "Prepare Lesson 1",
      k: "20 min",
      bridge: "You know the course. Now get ready for your first lesson: study Lesson 1 in the BO, just like you will before every lesson.",
      exp: [
        {
          t: "html",
          html: "<p>Lesson 1, <b>“First Trace in the World’s Code”</b>, opens Module 1 (project “Code Monument”). It has <b>8 cards and homework</b>. Students launch the launcher, meet the group, try the law trainer, enter the world through the Nether, create their <b>first law, a recipe</b>, in a data pack, test it, and publish it in Sparks. Then they plan a base with Sparks AI and build it.</p>"
        },
        {
          t: "acc",
          items: [
            [
              "📚",
              "What you need to know",
              "<ul><li>Path of the law: <b>Esc</b> and exit the world saving → <b>Create → Data packs → Create data pack → Empty</b> → <b>Add → Recipe</b> → crafting table, items, result → <b>Save</b>.</li><li>The world code is entered on the <b>Play</b> tab. Students build in creative mode.</li></ul>"
            ],
            [
              "🎯",
              "Key result",
              "<ul><li>Everyone has saved a data pack with their own recipe by about <b>00:45</b>.</li><li>🏁 The data pack is <b>published in Sparks and its link is in the task</b> (card “Sign the Law”, by about <b>01:00</b>). This card is never shortened.</li><li>The student gave the item its own name, and crafted it on a crafting table in the world.</li></ul>"
            ],
            [
              "🧑‍🏫",
              "Your role",
              "<ul><li>Get to know the group while the game downloads; use names all lesson.</li><li>Say the goal out loud.</li><li>Don’t dictate recipes. Ask: “Why this item? Who will need it?”</li><li><b>Planned check:</b> remove one item from the crafting table → the reward disappears. Ask why, then use the four questions. Normally the students do it themselves; show it on your own screen only if you’re short of time.</li></ul>"
            ],
            [
              "⚙️",
              "Before the lesson",
              "<ul><li>A day before, send the launcher links to the group chat.</li><li>Go through the whole path yourself: world code → shore → exit saving → data pack with a recipe → back into the world → crafting table → reward → publish in Sparks.</li><li>Homework: add one more law (change the recipe, a new recipe, or a command or drop), test it, publish the update and send the link.</li></ul>"
            ]
          ]
        },
        {
          t: "html",
          html: "<p><b>🎬 Watch a real Lesson 1</b></p><p>This is a real class, not a model to copy minute by minute: tech problems and delays happen. Compare it with the plan in the previous step, and note what you would keep and what you would do differently.</p>"
        },
        {
          t: "lesson",
          src: "https://drive.google.com/file/d/11QZ6vSQ7UdQBgA08PJSRZ52IJl6Kuovr/preview",
          open: "https://drive.google.com/file/d/11QZ6vSQ7UdQBgA08PJSRZ52IJl6Kuovr/view",
          openText: "Open the video in a new tab ↗",
          title: "Module 1, Lesson 1 in your language",
          note: "An earlier example, for class dynamics and structure. The content and the level may be different from what you see in the BO."
        },
        {
          t: "lesson",
          src: "lesson1",
          openText: "Open the video in a new tab ↗",
          title: "A real Lesson 1 · LATAM group, in Spanish",
          note: "",
          list: [
            "How does the tutor say the goal and show the result?",
            "What happens when a launcher fails? Does the group keep going?",
            "Which questions does the tutor ask before helping?",
            "At what minute does the main task of the lesson start and finish? Compare it with the plan.",
            "Is there time left for the showcase, the reflection and the homework?"
          ]
        },
        {
          t: "callout",
          kind: "warn",
          e: "🔒",
          html: "There are children in this video. Watch it only for your training: don’t download it, share it or publish it."
        },
        { t: "boLink", c: "mccf" },
        {
          t: "html",
          html: "<ol class=\"do\"><li>Open the course with the button above (it opens in a new tab).</li><li>Open <b>Lesson 1</b> and read the Teacher notes of <b>card 1</b>: the full plan of the lesson, with the timing of each card, your role, the risks and a <b>preparation video</b>.</li><li>Go through every card with its Teacher notes, and answer the questions below.</li><li><b>Record yourself</b> teaching part of Lesson 1 as if your students were there: a video of about <b>5 minutes</b>. Upload it (for example to Google Drive, with access for anyone with the link) and paste the link in <b>question 6</b>.</li></ol>"
        },
        {
          t: "callout",
          kind: "warn",
          e: "🔄",
          html: "The lesson content in the BO keeps being updated with feedback from students and tutors. Whenever something changes, you’ll be notified in advance so you can prepare the lesson."
        }
      ],
      you: [
        {
          t: "check",
          id: "mccf-l1",
          title: "Module check: your Lesson 1",
          intro: "Answer while you study Lesson 1: all the questions are about what <b>you</b> do in the first lesson. You need {pct}%.",
          fail: "❌ {right}/{total} correct. Look for the answers in Lesson 1 in the BO and try again.",
          questions: [
            {
              q: "Which path do students follow to create their first law?",
              o: [
                "In the world: open the inventory → Recipes → New → Save",
                "In Sparks: Publish project → Data pack → Upload",
                "Exit the world saving → Create → Data packs → Create data pack → Empty → Add → Recipe → Save",
                "In the chat of the game: type the recipe as a command"
              ],
              a: 2
            },
            {
              q: "What is the 🏁 key result of Lesson 1, the card that is never shortened?",
              o: [
                "The data pack is published in Sparks and its link is in the task (card “Sign the Law”)",
                "The base is finished, with walls and a roof",
                "Every student has written a Python program",
                "Every student has crafted ten different items"
              ],
              a: 0
            },
            {
              q: "A student saved the recipe, but in the world nothing happens. What is the most likely cause?",
              o: [
                "The student’s computer is too slow for data packs",
                "The law was saved with the world open: exit the world and enter again",
                "Recipes only work the next day",
                "The student must publish it in Sparks before it works"
              ],
              a: 1
            },
            {
              q: "How does the planned check with the crafting table work?",
              o: [
                "I close the launcher and open it again",
                "I publish the data pack with “Only me”",
                "I enter a wrong world code",
                "The students take one item off, the reward disappears, and I ask them why"
              ],
              a: 3
            },
            {
              q: "A student asks you which recipe to make. What do you say?",
              o: [
                "“Make the same one as mine, so it works.”",
                "“Ask Sparks AI and copy its recipe.”",
                "“It’s your law. Which item would you like, and who will need it?”",
                "“Skip the recipe and build your base.”"
              ],
              a: 2
            },
            {
              q: "🎥 Paste the link to your 5-minute video teaching part of Lesson 1.",
              input: true,
              ph: "https://drive.google.com/…",
              sample: "https://drive.google.com/… (the tutor’s video link)"
            }
          ]
        }
      ],
      key: "You don’t need to remember everything: you need to know <b>where it is</b> in the Teacher notes."
    },
    {
      id: "quality",
      t: "Your quality checklist",
      k: "2 min",
      bridge: "Last step! Keep this checklist for every lesson: it’s what keeps the quality of your lessons high.",
      exp: [
        {
          t: "html",
          html: "<p>Before <b>every</b> lesson, not only Lesson 1, follow the same routine. Tick each line when it’s true for you.</p>"
        }
      ],
      you: [
        {
          t: "checks",
          items: [
            "📚 I study every lesson in the BO before I teach it: card 1 first, then the Teacher notes of every card",
            "🔎 I check that the course ID is the one of my group",
            "🟩 My launcher is installed and signed in, and I went through the lesson path myself",
            "🚀 I run the connection and launcher check before the content, and I show the result and the goal in the first minutes",
            "🔍 I use planned checks and the four questions, and I don’t fix students’ code for them",
            "⏱️ I protect the last 7–10 minutes for publishing, the showcase, the wrap-up and the homework",
            "💬 In the showcase: name + what worked + one tip, never comparing students",
            "📤 Every student publishes with “Everyone”, pastes the link in the card and clicks Submit, and I check some links in the BO"
          ]
        }
      ],
      key: "Same routine, every lesson: that’s how the quality stays high."
    }
  ],
  end: {
    title: "Training complete. You’re ready! 🎉",
    lead: "You know CraftForge Intermediate module by module, your launcher is ready and Lesson 1 is studied. Before every next lesson: the course ID, card 1, every card, and the lesson path tested in the launcher."
  },
  tracers: {
    robot: {
      title: "Trace it: the robot on the number line",
      code: [
        "x = 3",
        "repeat 4 times:",
        "    if x is a multiple of 3:",
        "        move 2 forward",
        "    otherwise:",
        "        move 1 back"
      ],
      steps: [
        { l: 0, v: { x: 3, round: "–" }, n: "Write the starting value down before anything else." },
        { l: 2, v: { x: 3, round: 1 }, n: "Round 1. Is 3 a multiple of 3? Yes." },
        { l: 3, v: { x: 5, round: 1 }, n: "3 + 2 = 5. The next round checks the NEW value of x, 5." },
        { l: 5, v: { x: 4, round: 2 }, n: "Round 2. 5 is not a multiple of 3, so move back: 5 − 1 = 4." },
        { l: 5, v: { x: 3, round: 3 }, n: "Round 3. 4 is not a multiple of 3: 4 − 1 = 3." },
        { l: 3, v: { x: 5, round: 4 }, n: "Round 4. 3 is a multiple of 3 again: 3 + 2 = 5. Four rounds done." },
        {
          l: 1,
          v: { x: 5, round: "done" },
          n: "Final answer: 5. Notice the robot came back to 3 — a loop that revisits a value is a classic trap for guessing."
        }
      ]
    },
    coins: {
      title: "Trace it: a loop with a condition inside",
      code: ["coins = 2", "repeat 3 times:", "    coins = coins + 3", "    if coins > 6:", "        coins = coins * 2"],
      steps: [
        { l: 0, v: { coins: 2, round: "–" }, n: "Start value." },
        { l: 2, v: { coins: 5, round: 1 }, n: "Round 1: add first. 2 + 3 = 5." },
        { l: 3, v: { coins: 5, round: 1 }, n: "Now check the NEW value: is 5 > 6? No — nothing doubles." },
        { l: 2, v: { coins: 8, round: 2 }, n: "Round 2: 5 + 3 = 8." },
        { l: 4, v: { coins: 16, round: 2 }, n: "8 > 6, so double: 16." },
        { l: 2, v: { coins: 19, round: 3 }, n: "Round 3: 16 + 3 = 19." },
        {
          l: 4,
          v: { coins: 38, round: 3 },
          n: "19 > 6, double again: 38. Once the threshold is crossed, the doubling fires every round."
        }
      ]
    },
    flag: {
      title: "Trace it: a counter, a flag and a stop rule",
      code: [
        "numbers = 6, 1, 8, 3, 12",
        "counter = 0, mode = off",
        "for each number, in this order:",
        "    if number > 5: counter + 1",
        "    if counter == 2: mode = on",
        "    if mode is on and number is odd: STOP"
      ],
      steps: [
        {
          l: 1,
          v: { number: "–", counter: 0, mode: "off" },
          n: "Write every variable in its own column before you start."
        },
        { l: 3, v: { number: 6, counter: 1, mode: "off" }, n: "6 > 5 → counter 1. Mode stays off. 6 is even anyway." },
        {
          l: 5,
          v: { number: 1, counter: 1, mode: "off" },
          n: "1 is not > 5. Mode is off, so the stop rule cannot fire even though 1 is odd."
        },
        {
          l: 4,
          v: { number: 8, counter: 2, mode: "on" },
          n: "8 > 5 → counter 2 → mode switches on in this same step."
        },
        {
          l: 5,
          v: { number: 8, counter: 2, mode: "on" },
          n: "Third rule, same number: mode is on, but 8 is even. Keep going."
        },
        {
          l: 5,
          v: { number: 3, counter: 2, mode: "on" },
          n: "3: not > 5. Mode is on and 3 is odd → STOP at 3. 12 is never read."
        }
      ]
    },
    pyloop: {
      title: "Trace it: for + range in Python",
      code: ["total = 1", "for i in range(3):", "    total = total + i * 3", "print(total)"],
      steps: [
        { l: 0, v: { total: 1, i: "–" }, n: "total starts at 1, not 0 — always check the starting value." },
        { l: 1, v: { total: 1, i: 0 }, n: "range(3) gives 0, 1, 2. It starts at 0 and never reaches 3." },
        { l: 2, v: { total: 1, i: 0 }, n: "1 + 0 * 3 = 1. Multiplication happens before addition." },
        { l: 2, v: { total: 4, i: 1 }, n: "1 + 1 * 3 = 4." },
        { l: 2, v: { total: 10, i: 2 }, n: "4 + 2 * 3 = 10. That was the last value range(3) produces." },
        { l: 3, v: { total: 10, i: 2 }, n: "The print is not indented, so it runs once, after the loop. Output: 10." }
      ]
    },
    pyreturn: {
      title: "Trace it: where return sits changes everything",
      code: [
        "def count_evens(numbers):",
        "    count = 0",
        "    for n in numbers:",
        "        if n % 2 == 0:",
        "            count += 1",
        "        return count",
        "",
        "count_evens([2, 4, 6])"
      ],
      steps: [
        {
          l: 7,
          v: { n: "–", count: "–", returned: "–" },
          n: "We call the function with [2, 4, 6]. The expected answer is 3."
        },
        { l: 1, v: { n: "–", count: 0, returned: "–" }, n: "count starts at 0." },
        { l: 2, v: { n: 2, count: 0, returned: "–" }, n: "First pass of the loop: n = 2." },
        { l: 4, v: { n: 2, count: 1, returned: "–" }, n: "2 % 2 == 0, so count becomes 1." },
        {
          l: 5,
          v: { n: 2, count: 1, returned: 1 },
          n: "return is indented INSIDE the for loop. It runs on the very first pass and leaves the function: result 1. The 4 and the 6 are never looked at."
        },
        {
          l: 5,
          v: { n: 2, count: 1, returned: 1 },
          n: "Fix: move return count back four spaces, to the same level as for. Then it runs once, after every number has been counted."
        }
      ]
    }
  },
  tracerUi: { prev: "Back", next: "Next step", stepn: "Step {s} of {n}", self: "Step through it yourself" }
};
