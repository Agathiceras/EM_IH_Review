/* =====================================================================
   MINECRAFT CRAFTFORGE BEGINNER (ages 8–9) · TUTOR TRAINING — CONTENT (English, base version)
   Engine: ../assets/engine.js · simulation: ../minecraft-publish/Minecraft_Publish.html
   Sources: the course programme "Minecraft_CraftForge_Beginner_8–9" and the Lesson 1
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
  id: "craftforge-beginner",
  lang: "en",
  title: "Minecraft CraftForge Beginner",
  chip: "Tutor training · Minecraft CraftForge",
  footer: "kodland · Minecraft CraftForge Beginner · Tutor training",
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
    title: "Get ready to teach Minecraft CraftForge Beginner",
    lead: "If you’re here, you already know how the new course format works: you’ve taught it before, or you’ve just finished the EM core training. In this training we get you ready to teach <b>Minecraft CraftForge Beginner</b>, the course where students aged 8–9 go from player to creator, with their own hero and home, redstone mechanisms and an Assistant robot they program in Lua, so your first lesson is a wonderful one.",
    meta: [
      "⏱ About 130 min, with Lesson 1 self-study",
      "10 steps",
      "9 module checks + 1 simulation",
      "After the EM core training"
    ],
    outcomes: [
      "You’ll know what Minecraft CraftForge Beginner is about and where each of its 10 modules takes your students",
      "You’ll have the Kodland Launcher ready, and you’ll know how students publish their work in Kodland Sparks",
      "You’ll be ready to teach your first lesson, and you’ll know exactly what to focus on to get an amazing quality score"
    ]
  },
  courses: {
    mccf: {
      icon: "⛏️",
      name: "Minecraft CraftForge Beginner",
      bo: {
        uk: "2226",
        usa: "2248",
        latam: "2234",
        br: "2230",
        pl: "2228",
        tr: "2232",
        cis: "2206",
        it: "2240",
        gcc: "2243",
        id: ""
      },
      lessons: [
        {
          title: "First Fire",
          meta: "Lessons 1–4 · Project “My Hero and My Home”",
          happens: "<ol><li>Students escape a dark dungeon through a glowing portal and arrive in a village. They create their <b>own hero</b> and build their first house.</li><li>The pale forest turns green again: they repair an old bridge and put up a lookout tower with a lantern.</li><li>They find an ancient <b>Assistant robot</b> and wake it up with its first commands: “forward”, “turn”, “dig”.</li><li>They meet <b>Sparks</b>, the AI assistant, ask it for building ideas and choose the best one.</li></ol>",
          goal: "Moving and building in the world, and the first commands for the robot.",
          result: "Their own hero, their own home, and the first time a robot in Minecraft runs a program they wrote themselves."
        },
        {
          title: "Embers of the Forge",
          meta: "Lessons 5–8 · Project “The Workshop Comes to Life”",
          happens: "<ol><li>The magic word <b>for</b>: the Assistant builds a tower with one line instead of ten, and students decorate it their own way.</li><li>The signal’s path: a wire runs across water and rocks, and the old lighthouse lights up.</li><li>Programmed lights: the robot switches the light on, waits and switches it off, and the mushroom lanterns twinkle.</li><li>Students show Sparks a screenshot of their build. It says what worked best and suggests what to add.</li></ol>",
          goal: "First loops, and how a redstone signal travels.",
          result: "An old workshop that wakes up thanks to their program: lights flash and doors open."
        },
        {
          title: "The Builder Robot",
          meta: "Lessons 9–12 · Project “The Robot’s Bridge”",
          happens: "<ol><li>Commands with <b>arguments</b>: how many steps to take, how many blocks to place.</li><li>A <b>loop inside a loop</b>: in one minute the robot builds a wall, then a whole tower.</li><li>A bridge across the chasm: students compare their program with the version from Sparks and decide which one is shorter and better.</li><li>Project demo: everyone shows what their robot has built.</li></ol>",
          goal: "Arguments and nested loops.",
          result: "A robot that builds bridges and towers with their program. By hand, it would take all evening."
        },
        {
          title: "Living Mechanisms",
          meta: "Lessons 13–16 · Project “The Secret Door”",
          happens: "<ol><li>A secret door: a wall on <b>pistons</b> quietly slides aside.</li><li>A trap with <b>pressure plates and sensors</b>: step on it, and it goes off.</li><li>A lift and a gate made of several parts. If something doesn’t work, Sparks helps to find where, and the student fixes it.</li><li>A tour of the mechanisms: guests follow the route while the student explains how everything works.</li></ol>",
          goal: "Redstone mechanisms and signal logic.",
          result: "A mechanism like the ones in real adventure games, and the words to explain where the signal goes."
        },
        {
          title: "The Smart Assistant",
          meta: "Lessons 17–20 · Project “The Mining Robot”",
          happens: "<ol><li>What’s ahead? The robot learns to check whether there’s a block in front of it.</li><li>If there’s a wall, turn: with the <b>“if–else” condition</b> the robot gets around obstacles on its own.</li><li>The mining robot digs a tunnel for as long as there’s something to dig. If the program goes wrong, the student describes the bug to Sparks and tests the advice.</li><li>Project demo: whose robot is the smartest?</li></ol>",
          goal: "Conditions, and loops that run while something is true.",
          result: "A robot that “thinks”: it chooses its path, goes around obstacles and digs a tunnel."
        },
        {
          title: "The Shape Workshop",
          meta: "Lessons 21–24 · Project “A Build with Distinct Style”",
          happens: "<ol><li>Silhouette: towers, arches and domes instead of the usual “boxes”.</li><li>Colour and light: the build gets its own mood.</li><li>Sparks helps with the design: together they make a mood board and choose a style.</li><li>The robot puts up the frame, and students finish the details by hand and present the build to the group.</li></ol>",
          goal: "Architecture: shape, colour and light.",
          result: "A build people recognise from far away, with its own shape, colours and lighting."
        },
        {
          title: "A Game of Your Own",
          meta: "Lessons 25–28 · Project “Mini-Game”",
          happens: "<ol><li>Inventing a game: together with Sparks, students come up with a story, a goal, a start and a finish.</li><li>Building the course: parkour, or a maze with mechanisms.</li><li>Testing: Sparks looks for weak spots, and classmates play and say what they liked.</li><li>Tournament: everyone plays each other’s games.</li></ol>",
          goal: "Designing, building and testing a game.",
          result: "An original mini-game with traps and a finish line that classmates enjoy playing."
        },
        {
          title: "Spell Commands",
          meta: "Lessons 29–32 · Project “A House in One Command”",
          happens: "<ol><li>Their own command: several actions packed into one “spell”.</li><li>A command with a number: “build a house 7 wide”, and the robot builds it.</li><li>A house from a single command: students put an <b>algorithm</b> together from their own commands, and Sparks checks whether it’s written clearly.</li><li>Project demo: everyone shows their “spells”.</li></ol>",
          goal: "Their own functions, with parameters.",
          result: "Commands they invented themselves: the robot builds a whole house from a single word."
        },
        {
          title: "The Robot’s Expedition",
          meta: "Lessons 33–36 · Project “The Robot’s Expedition”",
          happens: "<ol><li>The robot plots a route through mountains, caves and rivers.</li><li>The collector robot finds the right blocks and returns to base.</li><li>Algorithm Championship: whose robot completes the mission faster, and with fewer commands?</li><li>Sparks comes up with a new mission, and students write a program that completes it.</li></ol>",
          goal: "Algorithms, and the shortest, smartest solution.",
          result: "A robot that completes tricky missions with their algorithm, and the habit of looking for the smartest solution."
        },
        {
          title: "The Final Project",
          meta: "Lessons 37–40 · Graduation project “A Land of My Own”",
          happens: "<ol><li>Students choose the idea for their own land and make a plan together with Sparks.</li><li>Building: structures, mechanisms and robot programs come together in one place.</li><li>Testing, fixing bugs and adding details.</li><li><b>Graduation</b>: the Heart of the Forge blazes up again, and students present their project to the group.</li></ol>",
          goal: "Taking a project from plan to presentation.",
          result: "A place of their own where builds, mechanisms and programs work together, and the confidence to explain how they made it."
        }
      ]
    }
  },
  steps: [
    {
      id: "mccf-meet",
      g: "⛏️ CraftForge Beginner",
      t: "Meet the course",
      k: "6 min",
      bridge: "Let’s meet <b>Minecraft CraftForge Beginner</b>: what it is about, who it’s for, and what every student has in their hands at the end.",
      exp: [
        {
          t: "html",
          html: "<div class=\"goal\">🏁 By the end: more than nine projects in their Kodland Sparks portfolio, plus a graduation project, “A Land of My Own”, presented to the group.</div>"
        },
        {
          t: "facts",
          items: [
            "Ages 8–9",
            "40 lessons × 60 min",
            "10 modules · 4 lessons each",
            "Group lessons, led by you",
            "Lua · Redstone",
            "Kodland Launcher · Kodland Sparks",
            "Sparks AI as a helper"
          ]
        },
        {
          t: "html",
          html: "<p>In most games, a player follows the rules someone else made. In CraftForge Beginner the student <b>becomes the creator</b>. Students aged <b>8 to 9</b> build their own places, make <b>redstone mechanisms</b> that open doors and light lamps, and program an <b>Assistant robot in Lua</b> that builds, digs and completes missions for them.</p><p>The story starts with an escape from a dark dungeon and ends at the <b>graduation</b>, when the Heart of the Forge blazes up again and every student presents a land of their own.</p>"
        },
        {
          t: "qa",
          cols: 2,
          items: [
            [
              "🤖 Programs a robot in Lua",
              "Commands, arguments, variables, loops, conditions and their own functions. The robot builds, digs, avoids obstacles and completes missions — and the student learns to break a big task into steps."
            ],
            [
              "⚡ Builds mechanisms and logic",
              "Redstone is Minecraft’s “electricity”: levers, wires, lamps, doors, pistons and traps. The student learns “if–then” logic and sees the result straight away."
            ],
            [
              "🏰 Creates builds and games",
              "Builds with attention to shape, colour and light, and a mini-game with its own rules that classmates play."
            ],
            [
              "💬 Talks about their work with confidence",
              "Explains how everything works at the end of every lesson and presents the graduation project to the group."
            ]
          ]
        }
      ],
      ex: [
        {
          t: "html",
          html: "<p>The same pedagogical model runs through every lesson of the course. Keep these four ideas in mind:</p>"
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
              "In a game, someone else made the rules. Here the student builds, programs a robot and makes mechanisms — and shows the result to others."
            ],
            [
              "🔍",
              "Mistakes are part of the process",
              "When something doesn’t work: <i>What do I see? Why is that? What will I try? Did it work?</i> Some lessons include a planned mistake on your screen so students find the cause themselves."
            ],
            [
              "⚡",
              "Sparks suggests, the student decides",
              "Sparks AI suggests ideas, gives feedback and helps to find where the problem is. The student chooses what to take and fixes it: usually one request per task."
            ]
          ]
        },
        {
          t: "callout",
          kind: "good",
          e: "🧠",
          html: "<b>Skills for life:</b> Creativity, teamwork (playing each other’s games and giving feedback), communication, and critical thinking: finding bugs and using hints from Sparks AI wisely."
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
              q: "Who is Minecraft CraftForge Beginner for, and how long is each lesson?",
              o: [
                "Students aged 8–9, in 60-minute lessons",
                "Students aged 10–12, in 90-minute group lessons",
                "Students aged 13–17, in 60-minute lessons",
                "Students aged 10–12, in 45-minute one-to-one lessons"
              ],
              a: 0
            },
            {
              q: "What are the two main tools students use to change the Minecraft world?",
              o: [
                "Data packs for the laws of the world, and Python programs that build",
                "Scratch blocks and ready-made mods",
                "Lua scripts and Redstone circuits",
                "JavaScript and HTML pages"
              ],
              a: 2
            },
            {
              q: "How should students use Sparks AI in this course?",
              o: [
                "They copy its code as it is, so the build works faster",
                "They evaluate its ideas and suggestions, and decide what to take",
                "They let it build and submit the project for them",
                "They never use it: AI is not allowed in the course"
              ],
              a: 1
            },
            {
              q: "What does every student leave the course with?",
              o: [
                "A written final exam about Lua syntax",
                "Only the house from Lesson 1",
                "A certificate for playing Minecraft for 40 lessons",
                "More than nine projects in Kodland Sparks and a graduation project presented to the group"
              ],
              a: 3
            }
          ]
        }
      ],
      key: "Students go from player to creator: from their first hero to a land of their own at graduation."
    },
    {
      id: "mccf-modules",
      g: "⛏️ CraftForge Beginner",
      t: "The course, module by module",
      k: "10 min",
      bridge: "Now walk through the 10 modules, so you always know where your students are and where they’re going. Each module has <b>4 lessons</b> and ends with a <b>project</b>.",
      exp: [
        {
          t: "callout",
          kind: "tip",
          e: "🧱",
          html: "Every module follows the same rhythm: <b>new ideas</b> in the first lessons, <b>practice</b> with help from Sparks AI, and a <b>project</b> that students show and explain to the group."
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
              q: "In Module 1, what do students see for the first time?",
              o: [
                "A robot in Minecraft running a program they wrote themselves",
                "A robot building a whole house from a single command",
                "Classmates playing the mini-game they made",
                "A secret door that slides aside on pistons"
              ],
              a: 0
            },
            {
              q: "In Module 2, the Assistant builds a tower with one line of code instead of ten. What do students learn with it?",
              o: [
                "Conditions: the robot decides where to go",
                "Functions: they invent their own commands",
                "Loops: the word “for” repeats the actions",
                "Design: they choose a style for the tower"
              ],
              a: 2
            },
            {
              q: "In which module do students build “The Secret Door”, a wall on pistons that slides aside?",
              o: [
                "Module 6: The Shape Workshop",
                "Module 4: Living Mechanisms",
                "Module 8: Spell Commands",
                "Module 10: The Final Project"
              ],
              a: 1
            },
            {
              q: "How does the course end?",
              o: [
                "With a written test on everything learned",
                "With an Algorithm Championship and no project",
                "With the tutor presenting the best projects of the group",
                "With a graduation project, “A Land of My Own”, that the student presents to the group"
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
      g: "⛏️ CraftForge Beginner",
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
      g: "⛏️ CraftForge Beginner",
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
      id: "mccf-sk-rl",
      g: "⛏️ CraftForge Beginner",
      t: "Redstone and Lua: the Assistant robot",
      k: "15 min",
      bridge: "These are the two technical skills of Beginner: the signal that moves mechanisms, and the language of the robot.",
      exp: [
        {
          t: "skill",
          items: [
            [
              "1",
              "Redstone: Minecraft’s electricity",
              "<div class=\"sk-card \"><p>A redstone circuit always has three parts: something that <b>starts</b> the signal, something that <b>carries</b> it, and something that <b>reacts</b>.</p></div><div class=\"sk-tbl\"><table><tbody><tr><th>Part</th><th>Blocks</th><th>What it does</th></tr><tr><td>Start</td><td>Lever, button, pressure plate, sensor</td><td>Turns the signal on. A lever stays on; a button switches itself off. A Redstone Block is always on.</td></tr><tr><td>Carry</td><td>Redstone dust (the “wire”), Repeater</td><td>Takes the signal to another place</td></tr><tr><td>React</td><td>Lamp, door, piston</td><td>Lights up, opens or pushes a block</td></tr></tbody></table></div>"
            ],
            [
              "2",
              "The 15-block rule",
              "<div class=\"sk-card \"><p>The signal gets weaker with every block of wire and goes out after <b>15 blocks</b>. A <b>Repeater</b> makes it strong again.</p></div><div class=\"sk-card warn\"><p><b>The Repeater has a direction.</b> Its arrow must point where the signal is going. Placed the other way round, the wire after it stays dark. This is one of the planned mistakes of the course: ask “Which way does the arrow point?”</p></div>"
            ],
            [
              "3",
              "The Assistant: a robot you program in Lua",
              "<div class=\"sk-card \"><p>The Assistant is a <b>turtle</b>: a robot block with its own window for commands. First you type <code>lua</code> to enter Lua mode, then you give it commands.</p></div><div class=\"sk-tbl\"><table><tbody><tr><th>Command</th><th>What the robot does</th></tr><tr><td><code dir=\"ltr\">turtle.forward()</code></td><td>Moves one block forward</td></tr><tr><td><code dir=\"ltr\">turtle.turnLeft()</code><br><code dir=\"ltr\">turtle.turnRight()</code></td><td>Turns without moving</td></tr><tr><td><code dir=\"ltr\">turtle.up()</code></td><td>Goes up one block</td></tr><tr><td><code dir=\"ltr\">turtle.dig()</code></td><td>Digs the block in front</td></tr><tr><td><code dir=\"ltr\">turtle.placeDown()</code></td><td>Places a block underneath it</td></tr><tr><td><code dir=\"ltr\">turtle.refuel()</code></td><td>Uses fuel from the selected slot: without fuel it doesn’t move</td></tr></tbody></table></div><div class=\"sk-card class\"><p><b>Students paste the commands, they don’t type them.</b> One wrong letter and the program fails. Show copy and paste on your screen first.</p></div>"
            ],
            [
              "4",
              "The magic word: for",
              "<div class=\"sk-card \"><p>Instead of writing the same line five times, students write it once and the robot repeats it. This program builds a tower of five blocks:</p></div><pre class=\"sk-code\">for i = 1, 5 do         -- 1, 2, 3, 4, 5: five times\n  turtle.up()           -- go up one block\n  turtle.placeDown()    -- place a block underneath\nend</pre><div class=\"sk-card tip\"><p><b>If you know Python:</b> in Lua the count includes the last number (1, 5 means five times), and the loop closes with <code>end</code>, not with indentation.</p></div>"
            ],
            [
              "5",
              "When the robot doesn’t obey",
              "<div class=\"sk-tbl\"><table><tbody><tr><th>What you see</th><th>What to ask or check</th></tr><tr><td>“No such program”</td><td>Is the student in Lua mode? They forgot to type <code>lua</code> first.</td></tr><tr><td>Error about “end”</td><td>Does every <code>for … do</code> have its <code>end</code>?</td></tr><tr><td>The robot doesn’t move</td><td>Does it have fuel? Is there a block in the way?</td></tr><tr><td>It digs, but nothing happens</td><td>Is it facing the hill? It may be looking the wrong way.</td></tr><tr><td>placeDown() places nothing</td><td>Is it standing on the floor? There’s no space under it: it must go up first.</td></tr><tr><td>The lamp or door doesn’t react</td><td>Is the wire longer than 15 blocks? Which way does the Repeater point?</td></tr></tbody></table></div>"
            ]
          ]
        }
      ],
      you: [
        {
          t: "check",
          id: "mccf-sk-rl",
          title: "Redstone and Lua: the Assistant robot",
          intro: "Practice what you’ve just read. Answer every question, then check. You need {pct}%.",
          questions: [
            {
              q: "A wire is 20 blocks long and the lamp at the end is dark. What is missing?",
              o: ["A second lamp", "A Repeater before the signal goes out", "A longer wire", "A piston"],
              a: 1
            },
            {
              q: "The Repeater is in place, but the wire after it is still dark. What do you ask first?",
              o: [
                "“Do you have enough redstone?”",
                "“Is it night in your world?”",
                "“Which way does the arrow point?”",
                "“Shall I do it for you?”"
              ],
              a: 2
            },
            {
              q: "A student gives the robot a command and reads “No such program”. What happened?",
              o: [
                "The robot has no fuel",
                "They didn’t enter Lua mode with “lua” first",
                "The world is broken",
                "The robot is facing the wrong way"
              ],
              a: 1
            },
            {
              q: "How many times does the robot repeat the actions in “for i = 1, 5 do … end”?",
              o: ["Five", "Four", "Six", "It never stops"],
              a: 0
            },
            {
              q: "turtle.placeDown() doesn’t place anything. Why?",
              o: [
                "The command only works at night",
                "The robot needs a Repeater",
                "The student has to publish first",
                "The robot is on the floor, with no space underneath"
              ],
              a: 3
            },
            {
              q: "Why do students paste the commands instead of typing them?",
              o: [
                "Because typing is not allowed in Minecraft",
                "Because one wrong letter makes the program fail",
                "Because they don’t need to understand them",
                "Because it uses less fuel"
              ],
              a: 1
            }
          ]
        }
      ],
      key: "Signal: 15 blocks, then a Repeater. Robot: lua mode, fuel, direction, and every “for” needs its “end”."
    },
    {
      id: "mccf-tools",
      g: "⛏️ CraftForge Beginner",
      t: "Launcher, skins and Sparks",
      k: "12 min",
      bridge: "Before your first lesson you need two things ready: the <b>Kodland Launcher</b> on your computer, and a clear idea of how students <b>publish</b> their work in Kodland Sparks.",
      exp: [
        {
          t: "html",
          html: "<p><b>The Kodland Launcher</b></p><p>Students open Minecraft through the <b>Kodland Launcher</b>: it downloads the game, opens the course world, and is where they create skins and wear them. You need it installed and ready on your computer before your first lesson.</p>"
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
          html: "<p><b>The skin: the student’s own hero</b></p><p>In Lesson 1 every student draws their own <b>skin</b>, the look of their character. The <b>skin studio</b> opens inside the lesson card (<b>Expand</b> makes it full screen, <b>Collapse</b> closes it). To wear it, in the launcher: <b>Create → Skins → their own skin → Wear</b>, then <b>Play</b> with the world code, and <b>F5</b> to see themselves.</p>"
        },
        {
          t: "html",
          html: "<p><b>Publishing in Kodland Sparks</b></p><p>Publishing is the main result of many lessons: the student publishes the work in Sparks and pastes the link into the lesson card. There are two ways in Module 1:</p>"
        },
        {
          t: "qa",
          cols: 2,
          items: [
            [
              "🎨 The skin (Lesson 1)",
              "In Lesson 1 the skin studio is inside the card: <b>Publish</b> → give the skin a name → <b>Publish</b> again. A skin file can also be published from Sparks: <b>Publish project → Minecraft skin</b> → name → <b>Model</b> (Steve or Alex) → <b>Skin file</b> (64×64 PNG) → <b>Publish</b>."
            ],
            [
              "🖼️ A build",
              "Screenshot of the build (F5, F1) → Sparks → <b>Publish project</b> → <b>Image</b> → name → <b>Drawing</b>: upload the screenshot → <b>Publish</b>."
            ]
          ]
        },
        {
          t: "steps",
          items: [
            [
              "Where the link is",
              "The link is the address of the project page. The student goes to <b>My projects</b> in Sparks, opens the <b>published project</b> and copies the link from the <b>browser’s address bar</b>: <code>portfolio.kodland.org/nickname/…</code>."
            ],
            [
              "Paste it in the lesson card",
              "That link is pasted into the lesson card on the Kodland platform (for example, “Link to my Skin in Kodland Sparks”)."
            ],
            [
              "Choose the visibility",
              "<b>Public</b> appears in the feed and on the portfolio. <b>Friends only</b> is for friends and teachers. <b>Only me</b> makes the project private — nobody else can open the link, not even you."
            ]
          ]
        },
        {
          t: "callout",
          kind: "warn",
          e: "✌️",
          html: "Publishing in Sparks and sending the link on the Kodland platform are <b>two different steps</b>. Check in the BO that the links really arrived."
        }
      ],
      ex: [
        {
          t: "sim",
          flag: "mcPublish",
          msg: "em-sim-done",
          src: "minecraft-publish/Minecraft_Publish.html?flow=image&sim=mcPublish",
          e: "⚡",
          badge: "Simulation",
          title: "Publish a skin and a build in Kodland Sparks",
          text: "A replica of Kodland Sparks and the lesson card: as a student, you publish a skin, find its link in My projects, paste it into the card on the platform, publish a build screenshot as an Image project, and fix a link that doesn’t open. It takes about 5 minutes. The module check unlocks when you finish."
        },
        { t: "ids", cs: ["mccf"] }
      ],
      sub: { ex: "Practise it as a student" },
      you: [
        {
          t: "check",
          id: "mccf-prep",
          sort: true,
          needs: "mcPublish",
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
            {
              q: "Remind students that publishing in Sparks and sending the link in the card are two different steps",
              a: 0
            },
            { q: "Let Sparks AI write and submit the whole project for a student who is behind", a: 1 }
          ]
        }
      ],
      key: "Launcher ready before Lesson 1, the skin drawn in the studio, published so that you can open it, and the link pasted in the card."
    },
    {
      id: "mccf-teach",
      g: "⛏️ CraftForge Beginner",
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
              "<p>In the first minutes, <b>show the finished result</b> and say the goal out loud: “Today everyone will create their own skin, and the world will recognise them.”</p><ul><li>Explain how building a project <b>differs from just playing</b>: in a game someone else made the rules; here the student writes them.</li><li>Ask one or two students: “How is creating different from just playing?”</li></ul>"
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
          html: "<p><b>Habits of a great CraftForge tutor</b></p><ul><li><b>Don’t dictate.</b> Heroes, houses and mechanisms should be different for every student: that’s what makes each project personal. Ask: “Who is your hero? What will your house have that no other house has?”</li><li><b>Use planned checks.</b> Break something on purpose on your screen, ask the group why it happened, and walk through the four questions: <i>What do I see? Why is that? What will I try? Did it work?</i></li><li><b>Praise the one who finds the cause</b>, not only the one who succeeds first time.</li><li><b>Follow the program together.</b> When the robot does something unexpected, don’t fix it for the student: go through the commands one by one with them, and help them find the one that doesn’t fit.</li><li><b>Sparks suggests, the student decides.</b> Ask: “What did Sparks offer? Which part will you take, and why?”</li></ul>"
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
              "🖌️",
              "The launcher never worked",
              "In Lesson 1 the student still draws and publishes the skin in Sparks (in the browser), so they get the main result. In the world they follow your screen. After the lesson, help them with the launch."
            ],
            [
              "🎨",
              "The skin isn’t in “Skins”",
              "Check that the skin is published in Sparks and that the launcher uses the same account. Close and reopen the <b>Skins</b> section."
            ],
            [
              "👕",
              "The student pressed “Wear” while the game was open",
              "The launcher says the skin will appear when the game starts again: leave the world and join again with <b>Play</b> — that starts the game again."
            ],
            [
              "📍",
              "The teleport didn’t work",
              "Ask the student to share the screen: usually the command isn’t complete or the minus before the last number is missing."
            ],
            [
              "⛶",
              "The student can’t leave the full-screen studio",
              "Click <b>Collapse</b> at the top of the studio — <b>Esc</b> doesn’t work inside it."
            ],
            [
              "🔒",
              "The student’s link doesn’t open",
              "The project was probably saved as <b>Only me</b> (it shows the <b>Private project</b> tag). Ask the student: <b>My projects → open the project → Edit → Public → Publish</b>. The link stays the same."
            ],
            [
              "🖼️",
              "The student can’t find the screenshot",
              "Students take it with <b>Win + Print Screen</b> on Windows (saved in <b>Pictures → Screenshots</b>) and <b>Cmd + Shift + 4</b> on a Mac (saved on the desktop). If it can’t be found now, the student attaches it later at home."
            ]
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
              q: "A student shows you their robot: it turns the wrong way and stops at a wall. What do you do?",
              o: [
                "I go through the commands with them, one by one, and help them find the one that doesn’t fit",
                "I fix the program for them so they don’t fall behind",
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
      g: "⛏️ CraftForge Beginner",
      t: "Quality: Lesson 1, minute by minute",
      k: "15 min",
      bridge: "This is what mentors and the quality team look at in your Lesson 1, and how to teach it so everything fits.",
      exp: [
        {
          t: "html",
          html: "<div class=\"goal\">🏁 Every student has published <b>their own skin</b> in Kodland Sparks and its link is in the card <b>by minute 26</b>. Wearing it in the world comes afterwards.</div>"
        },
        {
          t: "html",
          html: "<p><b>The plan of the lesson</b></p><div class=\"sk\"><div class=\"sk-tbl\"><table><tbody><tr><th>Minute</th><th>What happens</th><th>Checkpoint</th></tr><tr><td><b>0</b></td><td>Welcome: connection, launcher and introductions</td><td><b>By 6</b><br>everyone is downloading the game</td></tr><tr><td><b>7</b></td><td>What awaits you: the goal and the finished result</td><td>—</td></tr><tr><td><b>9</b></td><td>🏁 The skin: you show it, they draw it, publish it and send the link</td><td><b>By 26</b><br>every link is in the card</td></tr><tr><td><b>26</b></td><td>The world recognises you: wear the skin, enter and teleport to the island</td><td><b>By 36</b><br>everyone is on the island</td></tr><tr><td><b>36</b></td><td>Build your home</td><td>—</td></tr><tr><td><b>47</b></td><td>Project showcase</td><td>—</td></tr><tr><td><b>53</b></td><td>Closing: recap, reflection, next lesson and homework</td><td><b>By 60</b><br>the lesson ends</td></tr></tbody></table></div></div>"
        },
        {
          t: "ba",
          before: [
            "🔒 Never cut",
            [
              "The skin: publishing it and sending the link",
              "The showcase, even if only two students present",
              "The closing: next lesson and homework"
            ]
          ],
          now: [
            "✂️ You can shorten",
            [
              "The welcome: no extra questions after each introduction",
              "The story: read it briefly",
              "The house: walls, a door and the sign are enough"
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
          html: "<b>The planned mistake.</b> You enter the world <b>without wearing the skin</b> and ask: “Why didn’t the world recognise me?” It’s done on purpose, and quality doesn’t count it as a mistake. If the launcher is down, skip it: the 🏁 is the link."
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
              "<ul><li>About <b>1 hour</b>: 25 minutes for the Teacher notes and the video, and 30–40 minutes doing the lesson yourself in Minecraft.</li><li>The day before: send the launcher links to the group chat, and the keyboard trainer link to the parents.</li><li>Have ready: the world code <b>Welcome to CraftForge</b> and the teleport <code>/tp 924 63 -822</code>.</li><li>Keep a link or a screenshot of your own finished skin and house: it’s the best proof that you’re ready.</li></ul>"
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
                "The house is finished, by minute 47",
                "Everyone is wearing the skin on the island, by minute 9",
                "The launcher is installed, by minute 26",
                "The skin is published and its link is in the card, by minute 26"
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
              q: "You enter the world without the skin and ask why the world didn’t recognise you. What is this?",
              o: [
                "A mistake that lowers your quality score",
                "A planned mistake: it starts the students’ thinking",
                "A sign that you didn’t prepare",
                "Something to do only if there’s time left at the end"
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
      g: "⛏️ CraftForge Beginner",
      t: "Prepare Lesson 1",
      k: "20 min",
      bridge: "You know the course. Now get ready for your first lesson: study Lesson 1 in the BO, just like you will before every lesson.",
      exp: [
        {
          t: "html",
          html: "<p>🔥 <b>Lesson 1 — First Fire</b> · Module 1 · Project “My Hero and My Home”</p><p>The first lesson of the course (7 cards and homework). Students launch the launcher, meet the group, draw and publish their own skin in Sparks, wear it to enter the world, and start building their own house on an island.</p>"
        },
        {
          t: "acc",
          items: [
            [
              "📚",
              "What you need to know",
              "<ul><li>The route: connection and launcher → what’s ahead → skin in Sparks while the launcher downloads the game → wear the skin, enter the world and teleport to the island → build your house → project showcase → wrap-up and homework.</li><li>The <b>skin studio</b> opens right inside the lesson card (button <b>Expand</b> for full screen). The student does not need to leave the lesson to go to Sparks.</li><li>In the launcher: <b>Create → Skins → own skin → Wear</b>, then <b>Play</b> with the world code, and <b>F5</b> to see yourself.</li><li>Students build in <b>creative mode</b>: walls, an entrance and a sign with their nickname. The roof is homework.</li></ul>"
            ],
            [
              "🎯",
              "Key result",
              "<ul><li>🏁 The skin is <b>published in Sparks and its link is in the task</b>. Everyone reaches it by about minute 26; this card is never shortened.</li><li>Each student enters the world wearing their own skin and stands on the island.</li><li>The house has walls, an entrance and a sign with the nickname.</li></ul>"
            ],
            [
              "🧑‍🏫",
              "Your role",
              "<ul><li>Get to know the group: talk about yourself, give everyone the floor and use names all lesson.</li><li>Say the lesson goal out loud: “Today everyone will create their own skin, and the world will recognise them.”</li><li>Ask: “How is creating different from just playing?” — in a game someone else made the rules; here you create and show others.</li><li><b>Planned mistake, only on your screen:</b> enter the world without pressing <b>Wear</b> → you look like everyone else. Ask why, then fix it. Students do it right straight away.</li></ul>"
            ],
            [
              "📌",
              "Watch out",
              "<ul><li>In L1 someone’s launcher almost certainly won’t start. The skin is drawn in the browser, so the student keeps working while you fix the launcher during independent work.</li><li><b>Esc</b> doesn’t work inside the full-screen studio: use the <b>Collapse</b> button at the top.</li><li>Drawing can go on forever: “Your own, not perfect. You can finish it at home.”</li><li>Check in the BO that the links really arrived, not only that they were shown on screen.</li></ul>"
            ],
            [
              "⚙️",
              "Technical aspects",
              "<ul><li>A day before, send the launcher links to the group chat and ask students to install it in advance.</li><li>Go through the whole path yourself: skin in Sparks → publish → Skins → Wear → enter the world with the code → teleport to the island.</li><li>World code: <b>Welcome to CraftForge</b> (Play tab). The teleport command is in the Teacher Notes and on the card.</li><li>Homework: finish the house, take a screenshot (<b>Win + Print Screen</b> on Windows, <b>Cmd + Shift + 4</b> on a Mac), attach it to <b>Sparks AI</b>, built right into the homework card, and send one request. Then submit the screenshot with one sentence about what they finished and what Sparks suggested.</li></ul>"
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
              q: "The skin is published in Sparks. How do students put it on before they enter the world?",
              o: [
                "In the world: open the inventory and choose the skin",
                "In Sparks: Publish project → Image → Upload",
                "In the launcher: Create → Skins → their own skin → Wear, and then Play with the world code",
                "In the chat of the game: type the name of the skin"
              ],
              a: 2
            },
            {
              q: "What is the 🏁 key result of Lesson 1, the card that is never shortened?",
              o: [
                "The skin is published in Sparks and its link is in the task",
                "The house is finished, with walls and a roof",
                "Every student has programmed the Assistant robot",
                "Every student has tried ten different blocks"
              ],
              a: 0
            },
            {
              q: "The group is drawing their skins, and one student’s launcher doesn’t start. What do you do?",
              o: [
                "I stop the lesson until the launcher works",
                "The student keeps drawing in the browser, and I help with the launcher during independent work",
                "I ask the student to come back next lesson",
                "I draw and publish the skin for the student"
              ],
              a: 1
            },
            {
              q: "For the planned mistake, what do you do on your screen?",
              o: [
                "I close the launcher and open it again",
                "I publish the skin with “Only me”",
                "I enter a wrong world code",
                "I enter the world without clicking Wear, I look like everyone else, and I ask the group why"
              ],
              a: 3
            },
            {
              q: "A student doesn’t want to stop drawing: the skin “isn’t perfect yet”. What do you say?",
              o: [
                "“Take all the time you need: we’ll publish it next lesson.”",
                "“Ask Sparks AI to finish it for you.”",
                "“Your own, not perfect. Publish it now, and you can finish it at home.”",
                "“Skip the publishing and go build your house.”"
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
            "📤 Every student publishes so that I can open the link (Public), pastes it in the card and clicks Submit, and I check some links in the BO"
          ]
        }
      ],
      key: "Same routine, every lesson: that’s how the quality stays high."
    }
  ],
  end: {
    title: "Training complete. You’re ready! 🎉",
    lead: "You know CraftForge Beginner module by module, your launcher is ready and Lesson 1 is studied. Before every next lesson: the course ID, card 1, every card, and the lesson path tested in the launcher."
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
    }
  },
  tracerUi: { prev: "Back", next: "Next step", stepn: "Step {s} of {n}", self: "Step through it yourself" }
};
