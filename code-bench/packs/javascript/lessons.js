// Made by build.py from packs/javascript/content. Edit those, not this.
(window.LESSONS ??= {})["javascript"] = [
 {
  "id": "basics",
  "title": "From Python to JavaScript",
  "blurb": "You already know the ideas. Here is how JavaScript writes them. Quick checks let you skip ahead.",
  "topics": [
   {
    "id": "log",
    "title": "Print",
    "glyph": "console.log()",
    "blurb": "Make the computer talk",
    "steps": [
     {
      "kind": "code",
      "title": "Say something",
      "id": "log-1",
      "text": "JavaScript runs in every web browser. Its `print()` is called `console.log()`.\n\nEach instruction ends with a semicolon `;`. Notes start with `//` instead of `#`.\n\nRun it, then change the words.",
      "code": "// This is a note. JavaScript skips it.\nconsole.log(\"Hello, workshop!\");\nconsole.log(\"Motors:\", 2);\n"
     },
     {
      "kind": "code",
      "title": "Spot the Python",
      "id": "log-2",
      "text": "Three lines here are still Python. Fix them so the output is `Ready`, `Set`, `Go`, on three lines.",
      "code": "# Start the race\nprint(\"Ready\");\nconsole.log(\"Set\");\nprint(\"Go\");\n",
      "check": "need(same(lines, [\"Ready\", \"Set\", \"Go\"]), \"I want Ready, Set and Go, each on its own line.\");",
      "solution": "// Start the race\nconsole.log(\"Ready\");\nconsole.log(\"Set\");\nconsole.log(\"Go\");",
      "hints": [
       "Run it and read the message. It tells you which line to look at.",
       "A note starts with `//`. Printing is `console.log()`."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: robot face",
      "id": "log-3",
      "text": "Print this face. It has to match exactly, spaces included.\n\n`[=====]`\n`| o o |`\n`|  -  |`\n`[=====]`",
      "code": "console.log(\"[=====]\");\n",
      "check": "const want = [\"[=====]\", \"| o o |\", \"|  -  |\", \"[=====]\"];\nneed(lines.length === 4, `The face has 4 lines. You printed ${lines.length}.`);\nwant.forEach((w, i) => need(lines[i] === w, `Line ${i + 1} should be ${w} but you have ${lines[i]}`));",
      "solution": "console.log(\"[=====]\");\nconsole.log(\"| o o |\");\nconsole.log(\"|  -  |\");\nconsole.log(\"[=====]\");",
      "hints": [
       "Use one `console.log()` for each line of the face."
      ]
     }
    ],
    "flow": [
     "L1",
     1,
     2,
     3
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "",
     "code": "console.log(\"Go\", \"robot\");\nconsole.log(\"2\" + \"2\");\n",
     "options": [
      "Go robot 22",
      "Go robot 4",
      "Gorobot 22",
      "Error"
     ],
     "why": "`console.log()` puts a space between things, like Python's `print()`. Adding two pieces of text joins them.",
     "answer": 0
    },
    "learn": [
     {
      "kind": "learn",
      "title": "Showing things",
      "text": "A running program works in silence. Its numbers and choices are inside, where you can't see them.\n\n`console.log()` shows them to you. It's JavaScript's `print()`. Put what you want to show in the round brackets. Text needs quotes. Numbers don't. If you give it two things with a comma between, it puts a space between them.\n\nEvery instruction ends with a semicolon `;`. A line that starts with `//` is a note for people, and JavaScript skips it.\n\n**Use it for:**\n\n- showing an answer, a score or a message\n- finding a mistake: print a number in the middle of the program and see if it's what you expected",
      "walk": "// Get the robot ready\nconsole.log(\"Hello!\");\nconsole.log(2 + 3);\nconsole.log(\"Wheels:\", 4);",
      "short": "`console.log(\"text\")` shows something. Text needs quotes. Lines end with `;` and notes start with `//`.",
      "trace": [
       [
        2,
        [],
        "Hello!\n",
        "The words inside the quotes are shown. The quotes aren't."
       ],
       [
        3,
        [],
        "5\n",
        "No quotes, so JavaScript does the maths first and shows the answer."
       ],
       [
        4,
        [],
        "Wheels: 4\n",
        "Two things, with a space put between them."
       ]
      ],
      "ask": [
       "how do I print something",
       "show words on the screen",
       "write a comment",
       "what is console.log",
       "hello world",
       "do I need a semicolon"
      ]
     }
    ]
   },
   {
    "id": "vars",
    "title": "Variables",
    "glyph": "let speed = 5;",
    "blurb": "let can change, const can't",
    "steps": [
     {
      "kind": "code",
      "title": "let and const",
      "id": "vars-1",
      "text": "In Python you just write `speed = 50`. In JavaScript you say `let` or `const` the first time.\n\n- `let` makes a variable that can change\n- `const` makes one that always keeps its value\n\n`speed += 5` is short for `speed = speed + 5`, and `speed -= 5` takes 5 away, just like in Python.\n\nRun it. Then try to change `name` on a new line, and read what JavaScript says.",
      "code": "const name = \"Bolt\";\nlet speed = 50;\n\nspeed = 80;\nconsole.log(name, \"drives at\", speed);\n"
     },
     {
      "kind": "predict",
      "title": "Changing a const",
      "id": "vars-2",
      "text": "",
      "code": "const battery = 100;\nbattery = 90;\nconsole.log(battery);\n",
      "options": [
       "100",
       "90",
       "100 90",
       "Error"
      ],
      "why": "A `const` can't be given a new value. JavaScript stops at line 2 and never prints.",
      "answer": 3
     },
     {
      "kind": "code",
      "title": "Fix the swap",
      "id": "vars-3",
      "text": "A box holds one value at a time. When you put a new value in, the old one is gone. If you still need it, copy it into another box first: `const spare = left;`\n\nPrograms swap things all the time: two players change places, or a list gets sorted. This should swap the two motor speeds, but both end up the same. Fix it.",
      "code": "let left = 30;\nlet right = 70;\n\nleft = right;\nright = left;\n\nconsole.log(left, right);\n",
      "check": "const r = withValues({left: \"30\", right: \"70\"}), v = peek(r);\nneed(v(\"left\") === 70 && v(\"right\") === 30, `I started with left 30 and right 70, and wanted them swapped. After your program they were ${v(\"left\")} and ${v(\"right\")}.`);\nconst w = peek(withValues({left: \"1\", right: \"2\"}));\nneed(w(\"left\") === 2 && w(\"right\") === 1, \"It works for 30 and 70, but not for other numbers. Swap the variables without typing the numbers again.\");",
      "solution": "let left = 30;\nlet right = 70;\n\nconst spare = left;\nleft = right;\nright = spare;\n\nconsole.log(left, right);",
      "hints": [
       "After `left = right`, the number 30 is gone. Save it first: `const spare = left;`",
       "There's also a shortcut, like Python's: `[left, right] = [right, left];` The line above it must end with a `;`."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: battery log",
      "id": "vars-4",
      "text": "A battery starts at 100. It loses 15, then loses 20, then gains 5.\n\nUse **one** variable called `battery`. Update it three times and print it after each change. You should see 85, 65, 70.",
      "code": "const battery = 100;\n",
      "check": "const right = (r, want) => { const l = r.lines.slice(-3); return !r.error && l.length === 3 && want.every((w, i) => numbers(l[i]).includes(w)); };\nconst r = withValues({battery: \"100\"});\nneed(right(r, [85, 65, 70]), `Starting at 100, I want 3 lines: 85, 65 and 70. You printed: ${r.lines.join(\", \") || \"nothing\"}. Print after each change.`);\nneed(right(withValues({battery: \"200\"}), [185, 165, 170]), \"I started the battery at 200 and the numbers didn't follow. Let JavaScript do the maths, like battery = battery - 15.\");",
      "solution": "let battery = 100;\nbattery -= 15;\nconsole.log(battery);\nbattery -= 20;\nconsole.log(battery);\nbattery += 5;\nconsole.log(battery);",
      "hints": [
       "It has to change, so should it be `let` or `const`?",
       "`battery -= 15;` takes 15 away."
      ]
     }
    ],
    "flow": [
     "L1",
     1,
     2,
     3,
     4
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "",
     "code": "const wheels = 4;\nlet speed = 10;\nspeed = speed + wheels;\nconsole.log(speed);\n",
     "options": [
      "10",
      "14",
      "4",
      "Error"
     ],
     "why": "`speed` was made with `let`, so it can change. `wheels` is `const`. Reading it is fine, changing it is not.",
     "answer": 1
    },
    "learn": [
     {
      "kind": "learn",
      "title": "Boxes with names",
      "text": "Say your robot's speed is 50, and you wrote 50 in ten places. To go faster, you have to find and change all ten. Miss one, and the robot does something odd.\n\nA variable fixes that. It's a box with a name on it. You put the value in once and use the name everywhere else.\n\n- `let` makes a box whose value can change, like a score or a battery level\n- `const` makes a box that is locked, like a robot's name. If you try to change it by accident, JavaScript stops and shows you the line\n\nSay `let` or `const` only the first time. After that, use only the name. Writing `let` again would make a second box with the same name, and that's an error.\n\n**You don't need one** for something you use once and that's already clear, like the text in `console.log(\"Ready\")`.",
      "walk": "const name = \"Bolt\";\nlet speed = 50;\nspeed = 80;\nspeed = speed + 5;\nconsole.log(name, speed);",
      "short": "Use `const` if it never changes and `let` if it does. Say `let` or `const` only once for each name.",
      "trace": [
       [
        1,
        [
         [
          "name",
          "\"Bolt\""
         ]
        ],
        "",
        "Make a locked box called name."
       ],
       [
        2,
        [
         [
          "name",
          "\"Bolt\""
         ],
         [
          "speed",
          "50"
         ]
        ],
        "",
        "Make a box called speed that can change."
       ],
       [
        3,
        [
         [
          "name",
          "\"Bolt\""
         ],
         [
          "speed",
          "80"
         ]
        ],
        "",
        "No let this time. The box is already there, so its value is replaced."
       ],
       [
        4,
        [
         [
          "name",
          "\"Bolt\""
         ],
         [
          "speed",
          "85"
         ]
        ],
        "",
        "The right side is worked out first: 80 + 5. Then 85 goes into the box."
       ],
       [
        5,
        [
         [
          "name",
          "\"Bolt\""
         ],
         [
          "speed",
          "85"
         ]
        ],
        "Bolt 85\n",
        "Names without quotes show what's in the boxes."
       ]
      ],
      "ask": [
       "what is a variable",
       "make a variable",
       "difference between let and const",
       "remember a value",
       "add one to a variable",
       "keep score",
       "change a variable",
       "what does += do"
      ]
     }
    ]
   },
   {
    "id": "text",
    "title": "Text",
    "glyph": "`Hi ${name}`",
    "blurb": "Build sentences with backticks",
    "steps": [
     {
      "kind": "code",
      "title": "Meet the template",
      "id": "text-1",
      "text": "Python has f-strings. JavaScript has **templates**. Use backticks instead of quotes, and put `${ }` around each variable.\n\nFind the backtick key on the bar above the keyboard. Add the top speed to the sentence, then run it.",
      "code": "const name = \"Bolt\";\nconst wheels = 4;\nconst topSpeed = 12;\nconsole.log(`${name} has ${wheels} wheels.`);\n"
     },
     {
      "kind": "predict",
      "title": "Wrong quotes",
      "id": "text-2",
      "text": "",
      "code": "const bot = \"Zip\";\nconsole.log(\"Hello ${bot}\");\n",
      "options": [
       "Hello Zip",
       "Hello ${bot}",
       "Hello bot",
       "Error"
      ],
      "why": "Normal quotes make plain text. Only backticks fill in `${ }`.",
      "answer": 1
     },
     {
      "kind": "code",
      "title": "Tidy decimals",
      "id": "text-3",
      "text": "Sensors give messy numbers, and nobody wants to read `23.45678 cm` on a screen. `value.toFixed(1)` rounds to one digit after the dot and gives text. If `value` is 3.14159, you get 3.1.\n\nA gap can hold more than a name. JavaScript works out whatever is in it, so this is fine: `${value.toFixed(1)}`.\n\nMake it print `Distance: 23.46 cm`, with two digits.",
      "code": "const reading = 23.456789;\nconsole.log(`Distance: ${reading} cm`);\n",
      "check": "need(same(lines, [\"Distance: 23.46 cm\"]), `I want: Distance: 23.46 cm. You printed: ${out.trim()}`);\nneed(same(withValues({reading: \"7.891\"}).lines, [\"Distance: 7.89 cm\"]), \"Leave the reading as it is and tidy it when you print, so that it works for any reading.\");",
      "solution": "const reading = 23.456789;\nconsole.log(`Distance: ${reading.toFixed(2)} cm`);",
      "hints": [
       "The number in the brackets of `toFixed` says how many digits you get."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: name badge",
      "id": "text-4",
      "text": "Print exactly these two lines, made from the variable:\n\n`*** MIRA ***`\n`Mira has 4 letters`\n\nFor capitals, use `name.toUpperCase()`, with brackets. For the length, use `name.length`, without brackets. It has to work for any name.",
      "code": "const name = \"Mira\";\n",
      "check": "need(same(withValues({name: '\"Mira\"'}).lines, [\"*** MIRA ***\", \"Mira has 4 letters\"]), \"Compare your two lines with the example, letter by letter.\");\nconst r = withValues({name: '\"Robin\"'});\nneed(same(r.lines, [\"*** ROBIN ***\", \"Robin has 5 letters\"]), \"It works for Mira, but not when I change the name to Robin.\");",
      "solution": "const name = \"Mira\";\nconsole.log(`*** ${name.toUpperCase()} ***`);\nconsole.log(`${name} has ${name.length} letters`);",
      "hints": [
       "Use a template for each line. The first one has stars, then `${name.toUpperCase()}`, then stars."
      ]
     }
    ],
    "flow": [
     "L1",
     1,
     2,
     3,
     4
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "",
     "code": "const n = 3;\nconsole.log(`${n} bots, ${n * 2} wheels`);\n",
     "options": [
      "${n} bots, ${n * 2} wheels",
      "3 bots, 6 wheels",
      "n bots, 6 wheels",
      "Error"
     ],
     "why": "Between backticks, anything inside `${ }` is worked out and dropped into the text.",
     "answer": 1
    },
    "learn": [
     {
      "kind": "learn",
      "title": "Filling in the gaps",
      "text": "You want to show `Zip has 2 wheels`, but the name and the number are in variables. You can glue the pieces together with `+`, but then you have to remember every quote and every space.\n\nA **template** is easier. Think of a birthday card with a gap: \"Happy birthday, ____!\" You write the whole sentence, and JavaScript fills in the gaps.\n\nWrite it between backticks, not quotes. Each gap is a dollar sign and curly braces with a name inside, like `${name}`. It does the same job as Python's f-string.\n\n**Use it for:** score lines in a game, messages with someone's name, or a number with its unit, like `20 cm`.\n\n**You don't need it** when there are no gaps. Plain quotes are fine then.",
      "walk": "const name = \"Zip\";\nconst wheels = 2;\nconst glued = name + \" has \" + wheels + \" wheels\";\nconst line = `${name} has ${wheels} wheels`;\nconsole.log(glued);\nconsole.log(line);\nconsole.log(name.length);\nconsole.log(name.toUpperCase());",
      "short": "Use backticks and `${ }` to drop values into text.",
      "trace": [
       [
        1,
        [
         [
          "name",
          "\"Zip\""
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "name",
          "\"Zip\""
         ],
         [
          "wheels",
          "2"
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "name",
          "\"Zip\""
         ],
         [
          "wheels",
          "2"
         ],
         [
          "glued",
          "\"Zip has 2 wheels\""
         ]
        ],
        "",
        "The hard way. Look at all the quotes, and the spaces inside them. JavaScript turns the 2 into text by itself."
       ],
       [
        4,
        [
         [
          "name",
          "\"Zip\""
         ],
         [
          "wheels",
          "2"
         ],
         [
          "glued",
          "\"Zip has 2 wheels\""
         ],
         [
          "line",
          "\"Zip has 2 wheels\""
         ]
        ],
        "",
        "The easy way. Each gap is filled with what's in that box."
       ],
       [
        5,
        [
         [
          "name",
          "\"Zip\""
         ],
         [
          "wheels",
          "2"
         ],
         [
          "glued",
          "\"Zip has 2 wheels\""
         ],
         [
          "line",
          "\"Zip has 2 wheels\""
         ]
        ],
        "Zip has 2 wheels\n",
        ""
       ],
       [
        6,
        [
         [
          "name",
          "\"Zip\""
         ],
         [
          "wheels",
          "2"
         ],
         [
          "glued",
          "\"Zip has 2 wheels\""
         ],
         [
          "line",
          "\"Zip has 2 wheels\""
         ]
        ],
        "Zip has 2 wheels\n",
        "The same text, and much easier to read in the code."
       ],
       [
        7,
        [
         [
          "name",
          "\"Zip\""
         ],
         [
          "wheels",
          "2"
         ],
         [
          "glued",
          "\"Zip has 2 wheels\""
         ],
         [
          "line",
          "\"Zip has 2 wheels\""
         ]
        ],
        "3\n",
        "length counts the letters. It has no brackets after it."
       ],
       [
        8,
        [
         [
          "name",
          "\"Zip\""
         ],
         [
          "wheels",
          "2"
         ],
         [
          "glued",
          "\"Zip has 2 wheels\""
         ],
         [
          "line",
          "\"Zip has 2 wheels\""
         ]
        ],
        "ZIP\n",
        "toUpperCase does a job, so it needs brackets."
       ]
      ],
      "ask": [
       "put a variable in text",
       "join text",
       "what are backticks",
       "f-string in javascript",
       "what is a string",
       "what does ${} do",
       "uppercase",
       "lowercase"
      ]
     }
    ]
   },
   {
    "id": "numbers",
    "title": "Numbers",
    "glyph": "Math.floor()",
    "blurb": "Maths, with one surprise",
    "steps": [
     {
      "kind": "code",
      "title": "Every maths sign",
      "id": "numbers-1",
      "text": "Most signs are the same as Python. One is missing: there's no `//` for whole division, because `//` starts a note. Use `Math.floor(7 / 2)`.\n\n`**` means \"to the power of\", so `7 ** 2` is 7 times 7. Before you run it, work out each answer.",
      "code": "console.log(\"add  \", 7 + 2);\nconsole.log(\"times\", 7 * 2);\nconsole.log(\"divide\", 7 / 2);\nconsole.log(\"whole\", Math.floor(7 / 2));\nconsole.log(\"left \", 7 % 2);\nconsole.log(\"power\", 7 ** 2);\n"
     },
     {
      "kind": "predict",
      "title": "Text plus number",
      "id": "numbers-2",
      "text": "With text, `+` sticks things together. `-` can't do that, so JavaScript turns the text into a number first.",
      "code": "console.log(\"8\" + 2);\nconsole.log(\"8\" - 2);\n",
      "options": [
       "10 6",
       "82 82",
       "82 6",
       "Error"
      ],
      "why": "Python would stop with an error. JavaScript guesses instead. `+` joins text, but `-` only works on numbers, so it turns `\"8\"` into 8. Strange results often come from this.",
      "answer": 2
     },
     {
      "kind": "code",
      "title": "Turn text into a number",
      "id": "numbers-3",
      "text": "`Number(\"5\")` turns text into a number, like `int()` in Python. If it can't, you get `NaN`, which means \"not a number\".\n\nThe total here should be 42. Fix it without changing the first two lines.",
      "code": "const a = \"40\";\nconst b = \"2\";\nconst total = a + b;\nconsole.log(total);\n",
      "check": "const t = (a, b) => peek(withValues({a, b}))(\"total\");\nneed(t('\"40\"', '\"2\"') === 42, `total should be the number 42. Yours is ${show(t('\"40\"', '\"2\"'))}.`);\nneed(t('\"7\"', '\"5\"') === 12, \"Work out total from a and b, so that it's right for other numbers too.\");",
      "solution": "const a = \"40\";\nconst b = \"2\";\nconst total = Number(a) + Number(b);\nconsole.log(total);",
      "hints": [
       "Turn each one into a number before you add."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: seconds to minutes",
      "id": "numbers-4",
      "text": "Nobody says \"I'll be back in 500 seconds\". Video players and stopwatches turn seconds into minutes for you, and now you will too. A robot ran for 500 seconds. Print it as `8 min 20 sec`. It has to work if someone changes `total` too.",
      "code": "const total = 500;\n",
      "check": "const r = withValues({total: \"500\"});\nneed(last(r) === \"8 min 20 sec\", `For 500 I want 8 min 20 sec. You printed: ${last(r) || \"nothing\"}`);\nconst w = withValues({total: \"170\"});\nneed(last(w) === \"2 min 50 sec\", `It works for 500, but when I changed total to 170 I got ${last(w)}. I want 2 min 50 sec.`);",
      "solution": "const total = 500;\nconst minutes = Math.floor(total / 60);\nconst seconds = total % 60;\nconsole.log(`${minutes} min ${seconds} sec`);",
      "hints": [
       "How many whole 60s fit in total? Use `Math.floor()`.",
       "`total % 60` gives the seconds left over."
      ]
     }
    ],
    "flow": [
     "L1",
     1,
     "L2",
     2,
     3,
     4
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "",
     "code": "console.log(7 / 2, Math.floor(7 / 2), 7 % 2);\n",
     "options": [
      "3 3 1",
      "3.5 3 1",
      "3.5 4 1",
      "3.5 3 0"
     ],
     "why": "`/` can give decimals. `Math.floor()` rounds down. `%` is what's left over.",
     "answer": 1
    },
    "learn": [
     {
      "kind": "learn",
      "title": "Dividing and what's left over",
      "text": "Some things can't be cut up. If you share 7 bolts between 2 robots, nobody wants half a bolt. Each robot gets 3, and 1 is left over.\n\n`7 / 2` gives 3.5, the exact answer. `Math.floor()` cuts off the part after the dot, so you get the 3. The `%` sign gives what's left over, so you get the 1.\n\n**Use `Math.floor` for** how many whole times something fits: full boxes, full minutes.\n\n**Use `%` for** what's left over. That's handy for more than sharing:\n\n- a number is even if nothing is left over when you divide it by 2\n- in a game with 2 players, `round % 2` goes 1, 0, 1, 0, so it tells you whose turn it is\n\n**You don't need them** when a part of one makes sense, like half a pizza or 3.5 metres.",
      "walk": "const bolts = 7;\nconst robots = 2;\nconst exact = bolts / robots;\nconst each = Math.floor(exact);\nconst over = bolts % robots;\nconsole.log(each, \"each,\", over, \"left over\");",
      "short": "`Math.floor(a / b)` is how many whole times it fits. `a % b` is what's left over.",
      "deeper": {
       "title": "How big can a number get here?",
       "text": "Very big, but above a certain size JavaScript can't count one by one any more.\n\nEvery normal number here gets the same amount of room: 64 tiny switches, called **bits**. 53 of them hold the digits and whether it's plus or minus. The other 11 say how far to move the dot, so the same room can hold 0.5 and also a number with 300 digits.\n\nUp to `2 ** 53`, every whole number fits exactly. That's 9 with 15 more digits behind it. After that there are gaps: some whole numbers simply don't exist, and you get the nearest one that does.\n\nThe program below shows it. Two different sums give the same answer, and `===` says they're equal.\n\n**Where it matters:** some websites gave every message a very long number. In JavaScript, two messages could end up with the same one! So long numbers like that are kept as text.\n\nIf you need every digit, put an `n` after a whole number. That makes a **BigInt**. It has no gaps, but it's slower, and you can't mix it with normal numbers.\n\n**Find out:** what's the smallest whole number you can add to `2 ** 53` that changes it? Let a loop look for it: `let add = 1; while (big + add === big) add++;` and then print `add`. Now do it for `2 ** 60`, where the gap is 256. Why is a bit more than half of that enough?\n\n**Look up next:** BigInt.",
       "code": "const big = 2 ** 53;\nconsole.log(big);\nconsole.log(big + 1);\nconsole.log(big + 1 === big);\nconsole.log(2n ** 53n + 1n);\nconsole.log(2n ** 200n);\n"
      },
      "trace": [
       [
        1,
        [
         [
          "bolts",
          "7"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "bolts",
          "7"
         ],
         [
          "robots",
          "2"
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "bolts",
          "7"
         ],
         [
          "robots",
          "2"
         ],
         [
          "exact",
          "3.5"
         ]
        ],
        "",
        "A normal divide can give a decimal."
       ],
       [
        4,
        [
         [
          "bolts",
          "7"
         ],
         [
          "robots",
          "2"
         ],
         [
          "exact",
          "3.5"
         ],
         [
          "each",
          "3"
         ]
        ],
        "",
        "Math.floor goes down to the whole number."
       ],
       [
        5,
        [
         [
          "bolts",
          "7"
         ],
         [
          "robots",
          "2"
         ],
         [
          "exact",
          "3.5"
         ],
         [
          "each",
          "3"
         ],
         [
          "over",
          "1"
         ]
        ],
        "",
        "% is what's left after sharing."
       ],
       [
        6,
        [
         [
          "bolts",
          "7"
         ],
         [
          "robots",
          "2"
         ],
         [
          "exact",
          "3.5"
         ],
         [
          "each",
          "3"
         ],
         [
          "over",
          "1"
         ]
        ],
        "3 each, 1 left over\n",
        ""
       ]
      ],
      "ask": [
       "how big can a number get",
       "what is the biggest number",
       "what is a bigint",
       "how do I divide",
       "what does % do",
       "remainder",
       "is a number even or odd",
       "round down",
       "round a number",
       "decimals",
       "do maths",
       "multiply",
       "power"
      ]
     },
     {
      "kind": "learn",
      "title": "Text that looks like a number",
      "text": "A player has 5 points, typed on the keyboard. You add 1 and the screen says 51. This catches nearly everybody, because `\"5\"` and `5` look alike.\n\nThe first one is text. With text, `+` means \"stick together\". With numbers, it means \"add\". `Number()` turns text into a real number.\n\n**Use it for** anything you want to do maths with that was typed by a person or read from a file. It arrives as text.\n\n**Leave it as text** if you'll never do maths with it. A phone number is a good example: as a number, it would lose a 0 at the front.",
      "walk": "const typed = \"5\";\nconst wrong = typed + 1;\nconst right = Number(typed) + 1;\nconst less = typed - 1;\nconsole.log(wrong, right, less);",
      "short": "If adding gives you something like 51 instead of 6, one of them is text. Use `Number()`.",
      "trace": [
       [
        1,
        [
         [
          "typed",
          "\"5\""
         ]
        ],
        "",
        "The quotes make it text."
       ],
       [
        2,
        [
         [
          "typed",
          "\"5\""
         ],
         [
          "wrong",
          "\"51\""
         ]
        ],
        "",
        "Text + 1 sticks them together, so you get \"51\"."
       ],
       [
        3,
        [
         [
          "typed",
          "\"5\""
         ],
         [
          "wrong",
          "\"51\""
         ],
         [
          "right",
          "6"
         ]
        ],
        "",
        "First Number turns \"5\" into 5. Then it adds 1."
       ],
       [
        4,
        [
         [
          "typed",
          "\"5\""
         ],
         [
          "wrong",
          "\"51\""
         ],
         [
          "right",
          "6"
         ],
         [
          "less",
          "4"
         ]
        ],
        "",
        "Text can't be taken away, so for - JavaScript quietly turns \"5\" into 5 by itself. Only + sticks things together."
       ],
       [
        5,
        [
         [
          "typed",
          "\"5\""
         ],
         [
          "wrong",
          "\"51\""
         ],
         [
          "right",
          "6"
         ],
         [
          "less",
          "4"
         ]
        ],
        "51 6 4\n",
        ""
       ]
      ],
      "ask": [
       "turn text into a number",
       "why does it join and not add",
       "what is NaN",
       "why does it say NaN",
       "convert string to number",
       "why does 5 + 1 give 51"
      ]
     }
    ]
   },
   {
    "id": "input",
    "title": "Input",
    "glyph": "prompt()",
    "blurb": "Ask a question, use the answer",
    "steps": [
     {
      "kind": "code",
      "title": "Ask and answer",
      "id": "input-1",
      "text": "Python's `input()` is called `prompt()` in JavaScript. Run it and answer in the output box.",
      "code": "const name = prompt(\"What's your robot called? \");\nconsole.log(`Powering up ${name}...`);\n"
     },
     {
      "kind": "code",
      "title": "Fix the adder",
      "id": "input-2",
      "text": "This should add two numbers, but 2 and 3 gives 23. Fix it.",
      "code": "const a = prompt(\"First number: \");\nconst b = prompt(\"Second number: \");\nconsole.log(a + b);\n",
      "check": "let r = run(\"2\", \"3\");\nneed(numbers(last(r)).includes(5), `I typed 2 and 3 and got ${last(r)}`);\nr = run(\"40\", \"1\");\nneed(numbers(last(r)).includes(41), \"I typed 40 and 1 and didn't get 41.\");",
      "solution": "const a = Number(prompt(\"First number: \"));\nconst b = Number(prompt(\"Second number: \"));\nconsole.log(a + b);",
      "hints": [
       "Wrap each one: `Number(prompt(\"First number: \"))`."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: trip planner",
      "id": "input-3",
      "text": "A map app tells you how long a trip will take. Now you'll write that part. Ask for a distance in cm, then a speed in cm per second, in that order. Print how long the trip takes, with one digit after the dot.\n\nTime is distance divided by speed. `.toFixed(1)` from Text gives one digit after the dot.\n\nFor 100 and 20 the last line should be `5.0 seconds`.",
      "code": "const distance = prompt(\"Distance in cm: \");\n",
      "check": "for (const [d, s, want] of [[\"100\", \"20\", \"5.0 seconds\"], [\"45\", \"10\", \"4.5 seconds\"], [\"10\", \"3\", \"3.3 seconds\"]]) {\n  const got = last(run(d, s));\n  need((got.match(/\\d+\\.\\d+/g) || []).includes(want.split(\" \")[0]), `For ${d} and ${s} I want ${want}. I got: ${got}`);\n}",
      "solution": "const distance = Number(prompt(\"Distance in cm: \"));\nconst speed = Number(prompt(\"Speed in cm per second: \"));\nconsole.log(`${(distance / speed).toFixed(1)} seconds`);",
      "hints": [
       "You need a second question, for the speed. Turn both answers into numbers.",
       "`(distance / speed).toFixed(1)` works out the time and tidies it."
      ]
     }
    ],
    "flow": [
     "L1",
     1,
     2,
     3
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "What happens if the person types 5?",
     "code": "const n = prompt(\"Number? \");\nconsole.log(n + 2);\n",
     "options": [
      "7",
      "52",
      "5 2",
      "Error"
     ],
     "answers": [
      "5"
     ],
     "why": "`prompt()` always gives text, so `+` joins. Use `Number()` first to do maths.",
     "answer": 1
    },
    "learn": [
     {
      "kind": "learn",
      "title": "Asking a question",
      "text": "Without questions, a program does the same thing every time. To greet another person, you'd have to change the code. If the program can ask, it works for everybody.\n\n`prompt()` shows a question and waits. What the person types comes back, and you put it in a box. It always comes back as **text**, even if they type a number. Use `Number()` before you do maths.\n\n**Use it for** a player's name, a quiz answer, or how big to draw something.\n\n**You don't need it** for things that are always the same. And while you're testing, it's quicker to write the answer in the code than to type it every time.\n\nIn the program below, `typed` already holds an answer, as if someone had just typed 20.",
      "walk": "const typed = \"20\";\nconst speed = Number(typed);\nconst double = speed * 2;\nconsole.log(`Twice that is ${double}`);",
      "short": "`const n = Number(prompt(\"How many? \"));` asks for a number.",
      "trace": [
       [
        1,
        [
         [
          "typed",
          "\"20\""
         ]
        ],
        "",
        "In your own program this would be prompt(\"Speed? \"). The answer is text."
       ],
       [
        2,
        [
         [
          "typed",
          "\"20\""
         ],
         [
          "speed",
          "20"
         ]
        ],
        "",
        "Now it's a real number. The quotes are gone."
       ],
       [
        3,
        [
         [
          "typed",
          "\"20\""
         ],
         [
          "speed",
          "20"
         ],
         [
          "double",
          "40"
         ]
        ],
        "",
        "So the maths works."
       ],
       [
        4,
        [
         [
          "typed",
          "\"20\""
         ],
         [
          "speed",
          "20"
         ],
         [
          "double",
          "40"
         ]
        ],
        "Twice that is 40\n",
        ""
       ]
      ],
      "ask": [
       "ask the user something",
       "get input",
       "what does prompt do",
       "type an answer",
       "ask for a name",
       "ask for a number"
      ]
     }
    ]
   },
   {
    "id": "if",
    "title": "Decisions",
    "glyph": "if (x < 10) { }",
    "blurb": "Round brackets, curly braces",
    "steps": [
     {
      "kind": "code",
      "title": "Braces, not indents",
      "id": "if-1",
      "text": "Python uses a colon and spaces to show what's inside. JavaScript uses curly braces `{ }`. The condition goes in round brackets, and `elif` is `else if`.\n\nChange `distance` until you have seen all three messages.",
      "code": "let distance = 15;\n\nif (distance < 10) {\n  console.log(\"STOP! Wall ahead\");\n} else if (distance < 30) {\n  console.log(\"Slow down\");\n} else {\n  console.log(\"Full speed\");\n}\n"
     },
     {
      "kind": "predict",
      "title": "Two equals or three?",
      "id": "if-2",
      "text": "`==` turns text into a number before it compares. `===` also checks that both are the same kind of thing.",
      "code": "console.log(5 == \"5\");\nconsole.log(5 === \"5\");\n",
      "options": [
       "true true",
       "false false",
       "true false",
       "Error"
      ],
      "why": "`==` is relaxed: it turns the text into a number first. `===` also checks that both are the same type. Use `===`, and `!==` for \"not the same\".",
      "answer": 2
     },
     {
      "kind": "arrange",
      "title": "Put it in order",
      "id": "if-3",
      "text": "Build a program that prints `Charge me` when the battery is under 20 and `Ready` when it isn't. One line is not needed.",
      "code": "let battery = 12;\nif (battery < 20) {\n  console.log(\"Charge me\");\n} else {\n  console.log(\"Ready\");\n}\n",
      "extra": "if (battery > 20) {"
     },
     {
      "kind": "code",
      "title": "And, or, not",
      "id": "if-4",
      "text": "JavaScript writes them as signs:\n\n- `&&` means and\n- `||` means or\n- `!` means not\n\nThe robot may drive only if the battery is above 20 **and** the path is **not** blocked. Fix the condition.",
      "code": "let battery = 10;\nlet blocked = false;\n\nif (battery > 20 || blocked) {\n  console.log(\"Drive\");\n} else {\n  console.log(\"Wait\");\n}\n",
      "check": "const t = (battery, blocked) => withValues({battery: String(battery), blocked: String(blocked)}).out.trim();\nneed(t(10, false) === \"Wait\", \"With battery 10 and a clear path it should print Wait.\");\nneed(t(90, false) === \"Drive\", \"With battery 90 and a clear path it should print Drive.\");\nneed(t(90, true) === \"Wait\", \"With battery 90 and a blocked path it should print Wait.\");",
      "solution": "let battery = 10;\nlet blocked = false;\n\nif (battery > 20 && !blocked) {\n  console.log(\"Drive\");\n} else {\n  console.log(\"Wait\");\n}",
      "hints": [
       "Two things need to change: the sign in the middle, and something in front of `blocked`."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: light sensor",
      "id": "if-5",
      "text": "A phone uses a light sensor to make its screen brighter in the sun. Sensors also break, and a good program notices. Ask for a light reading from 0 to 100. Print:\n\n- `dark` if it's under 30\n- `normal` from 30 to 70\n- `bright` above 70\n- `broken sensor` if it's below 0 or above 100\n\n`<=` means \"this or less\", and `>=` means \"this or more\".",
      "code": "const light = Number(prompt(\"Light reading: \"));\n",
      "check": "for (const [v, want] of [[\"10\", \"dark\"], [\"30\", \"normal\"], [\"50\", \"normal\"], [\"70\", \"normal\"], [\"71\", \"bright\"], [\"100\", \"bright\"], [\"-5\", \"broken sensor\"], [\"120\", \"broken sensor\"], [\"0\", \"dark\"]]) {\n  const got = last(run(v));\n  need(got.toLowerCase().includes(want), `For ${v} I want ${want}. I got: ${got}`);\n}",
      "solution": "const light = Number(prompt(\"Light reading: \"));\nif (light < 0 || light > 100) {\n  console.log(\"broken sensor\");\n} else if (light < 30) {\n  console.log(\"dark\");\n} else if (light <= 70) {\n  console.log(\"normal\");\n} else {\n  console.log(\"bright\");\n}",
      "hints": [
       "Check for the broken sensor first. Then the rest gets easier.",
       "`if (light < 0 || light > 100) {`"
      ]
     }
    ],
    "flow": [
     "L1",
     1,
     "L2",
     2,
     3,
     "L3",
     4,
     5
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "",
     "code": "const d = 10;\nif (d < 10) {\n  console.log(\"stop\");\n} else if (d < 20) {\n  console.log(\"slow\");\n} else {\n  console.log(\"go\");\n}\n",
     "options": [
      "stop",
      "slow",
      "go",
      "slow go"
     ],
     "why": "10 is not less than 10, so JavaScript tries the `else if`. Only one branch runs.",
     "answer": 1
    },
    "learn": [
     {
      "kind": "learn",
      "title": "Choosing a way",
      "text": "So far, every line runs every time. A robot like that drives on, even with a wall in front of it. With `if`, a program can look at what's going on and choose what to do.\n\nThink of a fork in the road. The question in the round brackets is either `true` or `false`. If it's true, the lines in the curly braces `{ }` run. If not, they're skipped.\n\n`else if` asks another question, but only when the ones before were false. `else` catches everything that's left.\n\n`if (distance < 10) {` has no `;`, and neither does a closing `}` here. The lines inside still end with one.\n\n**Use it for** stopping when something is close, checking a quiz answer, or seeing if a player has won.",
      "walk": "const distance = 20;\nif (distance < 10) {\n  console.log(\"Stop\");\n} else if (distance < 30) {\n  console.log(\"Slow down\");\n} else {\n  console.log(\"Full speed\");\n}\nconsole.log(\"Checked\");",
      "short": "`if (question) { }` runs the lines in the braces only when the answer is true. At most one branch runs.",
      "trace": [
       [
        1,
        [
         [
          "distance",
          "20"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "distance",
          "20"
         ]
        ],
        "",
        "Is 20 less than 10? No, so JavaScript tries line 4. Is 20 less than 30? Yes."
       ],
       [
        5,
        [
         [
          "distance",
          "20"
         ]
        ],
        "Slow down\n",
        "Only this branch runs. The others are skipped."
       ],
       [
        9,
        [
         [
          "distance",
          "20"
         ]
        ],
        "Checked\n",
        "After the branches, the program carries on here."
       ]
      ],
      "ask": [
       "how do I use if",
       "what does else do",
       "elif in javascript",
       "make a decision",
       "choose",
       "if statement"
      ]
     },
     {
      "kind": "learn",
      "title": "Are they the same?",
      "text": "A quiz asks if your answer is the right one. A lock asks if the code is the right one. Programs ask \"are these the same?\" all the time.\n\nOne `=` puts a value in a box, so it can't be used for asking. For that, use three: `===`. For \"not the same\", use `!==`.\n\nThree equals also check the kind of thing. The number 5 and the text `\"5\"` are not the same.\n\nThere's an older sign, `==`. It turns text into a number before it compares, and that can hide mistakes. So always use three.\n\n**You don't need it** for a box that already holds `true` or `false`. If `ready` is true, `if (ready)` is enough.",
      "walk": "const typed = \"8\";\nconsole.log(typed === 8);\nconsole.log(typed == 8);\nconsole.log(typed !== 8);",
      "short": "`===` same, `!==` not the same. Don't use `==`.",
      "trace": [
       [
        1,
        [
         [
          "typed",
          "\"8\""
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "typed",
          "\"8\""
         ]
        ],
        "false\n",
        "One is text and one is a number, so they're not the same."
       ],
       [
        3,
        [
         [
          "typed",
          "\"8\""
         ]
        ],
        "true\n",
        "Two equals turn the text into a number first, so it says yes."
       ],
       [
        4,
        [
         [
          "typed",
          "\"8\""
         ]
        ],
        "true\n",
        "Not the same? That's true."
       ]
      ],
      "ask": [
       "what does === do",
       "difference between = and ===",
       "compare two things",
       "not equal",
       "what is a boolean"
      ]
     },
     {
      "kind": "learn",
      "title": "And, or, not",
      "text": "One question is often not enough. For a roller coaster you have to be tall enough **and** have a ticket. You could put one `if` inside another, but then you may have to write the same `else` twice.\n\nInstead, join the questions. `&&` means **and**: both must be true. `||` means **or**: one is enough. `!` flips true and false.\n\n**Use `&&`** when every rule counts. **Use `||`** when there are several reasons for the same thing, like stopping because the battery is empty or somebody pressed the button.\n\n**Don't join too many.** If you can't read the line out loud any more, put a part in a box with a name first.",
      "walk": "const age = 11;\nconst raining = false;\nconst swim = age > 7 && raining;\nconst play = age > 7 || raining;\nconsole.log(swim, play, !raining);",
      "short": "`&&` and, `||` or, `!` not.",
      "trace": [
       [
        1,
        [
         [
          "age",
          "11"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "age",
          "11"
         ],
         [
          "raining",
          "false"
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "age",
          "11"
         ],
         [
          "raining",
          "false"
         ],
         [
          "swim",
          "false"
         ]
        ],
        "",
        "11 is more than 7, but it isn't raining. Both must be true, so this is false."
       ],
       [
        4,
        [
         [
          "age",
          "11"
         ],
         [
          "raining",
          "false"
         ],
         [
          "swim",
          "false"
         ],
         [
          "play",
          "true"
         ]
        ],
        "",
        "One of them is true, and that's enough."
       ],
       [
        5,
        [
         [
          "age",
          "11"
         ],
         [
          "raining",
          "false"
         ],
         [
          "swim",
          "false"
         ],
         [
          "play",
          "true"
         ]
        ],
        "false true true\n",
        "raining is false, so !raining is true."
       ]
      ],
      "ask": [
       "check two things at once",
       "what does && do",
       "what does || do",
       "what does ! do",
       "two conditions",
       "and or not"
      ]
     }
    ]
   },
   {
    "id": "for",
    "title": "For loops",
    "glyph": "for (let i = 0; ...)",
    "blurb": "Three parts in one line",
    "steps": [
     {
      "kind": "code",
      "title": "Three parts",
      "id": "for-1",
      "text": "JavaScript has no `range()`. Its `for` has three parts, split by semicolons:\n\n- `let i = 0` is where to start\n- `i < 5` means keep going while this is true\n- `i++` adds 1 after each round\n\nRun it. Then make it start at 2.\n\nTo count in tens, use `i += 10` as the last part. You'll need a bigger limit than 5.",
      "code": "for (let i = 0; i < 5; i++) {\n  console.log(\"Step\", i);\n}\nconsole.log(\"Done\");\n"
     },
     {
      "kind": "predict",
      "title": "How many beeps?",
      "id": "for-2",
      "text": "`beeps++` adds 1 to `beeps`. It works on any number box, not only on `i`.",
      "code": "let beeps = 0;\nfor (let i = 0; i <= 3; i++) {\n  beeps++;\n}\nconsole.log(beeps);\n",
      "options": [
       "3",
       "4",
       "5",
       "2"
      ],
      "why": "`<=` includes 3, so it runs for 0, 1, 2 and 3. That's 4 rounds.",
      "answer": 1
     },
     {
      "kind": "code",
      "title": "Count down",
      "id": "for-3",
      "text": "A loop can go down too. Start high, keep going while `i` is still above the end, and use `i--`, which takes 1 away. So `for (let i = 3; i > 0; i--)` gives 3, 2, 1.\n\nMake it count `5 4 3 2 1`, one number on each line, and then print `Lift off`.",
      "code": "for (let i = 1; i <= 5; i++) {\n  console.log(i);\n}\n",
      "check": "need(same(lines.slice(0, 5), [\"5\", \"4\", \"3\", \"2\", \"1\"]) && /^lift ?off/i.test(lines[5]) && lines.length === 6, \"I want 5 4 3 2 1 and then Lift off, each on its own line.\");\nneed(loops(), \"Use a loop.\");",
      "solution": "for (let i = 5; i > 0; i--) {\n  console.log(i);\n}\nconsole.log(\"Lift off\");",
      "hints": [
       "Three things change: where it starts, the question, and `i++`. Print `Lift off` after the loop."
      ]
     },
     {
      "kind": "code",
      "title": "Build up a line",
      "id": "for-4",
      "text": "`console.log()` always starts a new line. To make one long line, start with empty text and add to it in the loop. That's how a program draws a bar on a chart, or shows five hearts for five lives.\n\nPrint a staircase with 5 rows: `#`, then `##`, up to `#####`.",
      "code": "let row = \"\";\nfor (let i = 0; i < 3; i++) {\n  row += \"#\";\n}\nconsole.log(row);\n",
      "check": "need(same(lines, [\"#\", \"##\", \"###\", \"####\", \"#####\"]), \"I want 5 rows, going from # to #####.\");\nneed(loops(), \"Use a loop.\");",
      "solution": "let row = \"\";\nfor (let i = 0; i < 5; i++) {\n  row += \"#\";\n  console.log(row);\n}",
      "hints": [
       "What happens if you print `row` inside the loop?"
      ]
     },
     {
      "kind": "code",
      "title": "Does it divide?",
      "id": "for-5",
      "text": "This prints the numbers that divide by 3. Change the question so it prints only those that divide by 3 **and** by 2.",
      "code": "for (let n = 1; n <= 12; n++) {\n  if (n % 3 === 0) {\n    console.log(n);\n  }\n}\n",
      "check": "need(same(lines, [\"6\", \"12\"]), `I want 6 and 12. You printed: ${lines.join(\", \") || \"nothing\"}`);\nneed(loops(), \"Use a loop.\");",
      "solution": "for (let n = 1; n <= 12; n++) {\n  if (n % 3 === 0 && n % 2 === 0) {\n    console.log(n);\n  }\n}",
      "hints": [
       "Join two questions with `&&`."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: FizzBuzz",
      "id": "for-6",
      "text": "A famous one, sometimes used to test people who apply for a job as a programmer. The hard part is having several rules at once, and real programs are full of that. Go through the numbers 1 to 20 and print one line for each:\n\n- `Fizz` if it divides by 3\n- `Buzz` if it divides by 5\n- `FizzBuzz` if it divides by both\n- otherwise the number",
      "code": "for (let n = 1; n <= 20; n++) {\n  console.log(n);\n}\n",
      "check": "need(lines.length === 20, `I want 20 lines. You printed ${lines.length}.`);\nfor (let n = 1; n <= 20; n++) {\n  const want = n % 15 === 0 ? \"FizzBuzz\" : n % 3 === 0 ? \"Fizz\" : n % 5 === 0 ? \"Buzz\" : String(n);\n  need(lines[n - 1] === want, `For ${n} I want ${want}, but you printed ${lines[n - 1]}.`);\n}",
      "solution": "for (let n = 1; n <= 20; n++) {\n  if (n % 3 === 0 && n % 5 === 0) {\n    console.log(\"FizzBuzz\");\n  } else if (n % 3 === 0) {\n    console.log(\"Fizz\");\n  } else if (n % 5 === 0) {\n    console.log(\"Buzz\");\n  } else {\n    console.log(n);\n  }\n}",
      "hints": [
       "`n % 3 === 0` is true when n divides by 3.",
       "Test for both first. If you test for 3 first, 15 never gets to FizzBuzz."
      ]
     }
    ],
    "flow": [
     "L1",
     1,
     2,
     3,
     4,
     "L2",
     5,
     6
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "",
     "code": "let text = \"\";\nfor (let i = 1; i < 6; i += 2) {\n  text += i + \" \";\n}\nconsole.log(text);\n",
     "options": [
      "1 2 3 4 5",
      "1 3 5",
      "2 4 6",
      "1 3 5 7"
     ],
     "why": "Start at 1, keep going while `i` is under 6, go up in 2s.",
     "answer": 1
    },
    "learn": [
     {
      "kind": "learn",
      "title": "Round and round",
      "text": "To print the same party invitation 100 times, you could copy one line 100 times. Then you spot a mistake in it, and you have to fix it 100 times. A loop lets you write the line once and run it as often as you like.\n\nA `for` loop has three parts, with semicolons between:\n\n- `let i = 1` is where to start\n- `i <= 3` is the question asked before each round. If it's true, go round again\n- `i++` adds 1 at the end of each round\n\nIt's like climbing stairs: start on step 1, keep going while you're not past step 3, go up one each time.\n\n**Use it when** you know how many rounds you need: the 4 sides of a square, or a countdown from 10.\n\n**You don't need it** for something you do once or twice.",
      "walk": "let total = 0;\nfor (let i = 1; i <= 3; i++) {\n  total = total + i;\n}\nconsole.log(total);",
      "short": "`for (let i = 0; i < 5; i++) { }` runs 5 times, with i being 0, 1, 2, 3, 4.",
      "trace": [
       [
        1,
        [
         [
          "total",
          "0"
         ]
        ],
        "",
        "Start the total at 0."
       ],
       [
        2,
        [
         [
          "total",
          "0"
         ],
         [
          "i",
          "1"
         ]
        ],
        "",
        "Start at 1. Is 1 at most 3? Yes, so go in."
       ],
       [
        3,
        [
         [
          "total",
          "1"
         ],
         [
          "i",
          "1"
         ]
        ],
        "",
        "Add i to the total."
       ],
       [
        2,
        [
         [
          "total",
          "1"
         ],
         [
          "i",
          "2"
         ]
        ],
        "",
        "Add 1 to i. Is 2 at most 3? Yes."
       ],
       [
        3,
        [
         [
          "total",
          "3"
         ],
         [
          "i",
          "2"
         ]
        ],
        "",
        "Add i to the total."
       ],
       [
        2,
        [
         [
          "total",
          "3"
         ],
         [
          "i",
          "3"
         ]
        ],
        "",
        "i is 3 now. Is 3 at most 3? Yes."
       ],
       [
        3,
        [
         [
          "total",
          "6"
         ],
         [
          "i",
          "3"
         ]
        ],
        "",
        "Add i to the total."
       ],
       [
        2,
        [
         [
          "total",
          "6"
         ]
        ],
        "",
        "i would be 4. Is 4 at most 3? No, so the loop is over and i is gone."
       ],
       [
        5,
        [
         [
          "total",
          "6"
         ]
        ],
        "6\n",
        "Add them all up: 1 + 2 + 3."
       ]
      ],
      "ask": [
       "loop",
       "how do I repeat something",
       "do something 10 times",
       "for loop",
       "what is a loop",
       "count to 10",
       "count down",
       "what does i++ do",
       "print something 5 times",
       "add up numbers",
       "why not just copy the line"
      ]
     },
     {
      "kind": "learn",
      "title": "A question inside a loop",
      "text": "A loop does the same thing in every round. Often you want something special in only some of them, like a light that blinks on every third beat.\n\nYou can put an `if` inside a loop. Then the question is asked again in every round.\n\nTo pick every second or every third one, use `%`, which gives what's left over. If nothing is left over, the number divides exactly. `4 % 2` is 0, so 4 divides by 2. `3 % 2` is 1, so 3 doesn't.\n\n**Use it for** stripes in a pattern, a bonus on every tenth level, or counting only the scores above 50.\n\n**You don't need it** if the loop can skip the others by itself. `i += 10` goes straight to every tenth number.",
      "walk": "for (let n = 1; n <= 4; n++) {\n  if (n % 2 === 0) {\n    console.log(n, \"is even\");\n  }\n}\nconsole.log(\"Done\");",
      "short": "`n % 3 === 0` asks \"does n divide by 3?\"",
      "trace": [
       [
        1,
        [
         [
          "n",
          "1"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "n",
          "1"
         ]
        ],
        "",
        "1 % 2 is 1, not 0. Skip the braces."
       ],
       [
        1,
        [
         [
          "n",
          "2"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "n",
          "2"
         ]
        ],
        "",
        "2 % 2 is 0. Yes."
       ],
       [
        3,
        [
         [
          "n",
          "2"
         ]
        ],
        "2 is even\n",
        ""
       ],
       [
        1,
        [
         [
          "n",
          "3"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "n",
          "3"
         ]
        ],
        "",
        "3 % 2 is 1. Skip again."
       ],
       [
        1,
        [
         [
          "n",
          "4"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "n",
          "4"
         ]
        ],
        "",
        "4 % 2 is 0. Yes."
       ],
       [
        3,
        [
         [
          "n",
          "4"
         ]
        ],
        "4 is even\n",
        ""
       ],
       [
        1,
        [],
        "",
        ""
       ],
       [
        6,
        [],
        "Done\n",
        ""
       ]
      ],
      "ask": [
       "fizzbuzz",
       "every third number",
       "if in a loop"
      ]
     }
    ]
   },
   {
    "id": "while",
    "title": "While loops",
    "glyph": "while (true) { }",
    "blurb": "Keep going until something changes",
    "steps": [
     {
      "kind": "code",
      "title": "Stop the runaway",
      "id": "while-1",
      "text": "This works like Python's `while`, with brackets and braces. But this loop never ends. Press **Run** and then **Stop**.\n\nFix it so the battery goes 100, 80, 60, 40, 20 and then it prints `Empty`.",
      "code": "let battery = 100;\nwhile (battery > 0) {\n  console.log(battery);\n}\nconsole.log(\"Empty\");\n",
      "check": "need(same(lines.map(l => l.toLowerCase()), [\"100\", \"80\", \"60\", \"40\", \"20\", \"empty\"]), \"I want 100 80 60 40 20 and then Empty, each on its own line.\");",
      "solution": "let battery = 100;\nwhile (battery > 0) {\n  console.log(battery);\n  battery -= 20;\n}\nconsole.log(\"Empty\");",
      "hints": [
       "What changes `battery`? Nothing yet."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: command loop",
      "id": "while-2",
      "text": "Robots often run a loop that waits for commands. `while (true)` goes round until a `break`. Keep asking until the person types `stop`. Ask inside the loop, with `const command = prompt(\"Command: \");`, and use `break` when it's time to leave. Then print how many commands came before it, like `3 commands`.",
      "code": "let count = 0;\n",
      "check": "let r = run(\"go\", \"left\", \"go\", \"stop\");\nneed(numbers(last(r)).includes(3), `I typed go, left, go, stop and want 3 commands. I got: ${last(r)}`);\nr = run(\"a\", \"b\", \"c\", \"d\", \"e\", \"stop\");\nneed(numbers(last(r)).includes(5) && !numbers(last(r)).includes(3), `I typed 5 commands and then stop. I got: ${last(r)}`);\nr = run(\"stop\");\nneed(numbers(last(r)).includes(0), \"If I type stop straight away, I want 0 commands.\");",
      "solution": "let count = 0;\nwhile (true) {\n  const command = prompt(\"Command: \");\n  if (command === \"stop\") {\n    break;\n  }\n  count++;\n}\nconsole.log(`${count} commands`);",
      "hints": [
       "Start with `while (true) {` and ask inside the loop.",
       "If the command is `\"stop\"`, use `break;`. Otherwise add 1 to `count`."
      ]
     }
    ],
    "flow": [
     "L1",
     1,
     "L2",
     2
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "",
     "code": "let n = 20;\nwhile (n > 5) {\n  n = Math.floor(n / 2);\n}\nconsole.log(n);\n",
     "options": [
      "20",
      "10",
      "5",
      "2"
     ],
     "why": "20, 10, 5. Now `5 > 5` is false, so the loop stops.",
     "answer": 2
    },
    "learn": [
     {
      "kind": "learn",
      "title": "Keep going while it's true",
      "text": "How many steps is it to the wall? How many guesses will a player need? You can't know before you start, so a `for` loop that counts to a number doesn't fit.\n\nA `while` loop doesn't need a number. It asks a question before every round, and while the answer is true, it goes round again.\n\nSomething inside the loop has to change the answer one day. If nothing does, the loop never ends, and you have to press Stop.\n\n**Use it for** playing until all lives are gone, or driving until something is in the way.\n\n**Use `for` instead** when you know the number of rounds. It does the counting for you, so it's harder to get stuck in it.",
      "walk": "let battery = 50;\nwhile (battery > 0) {\n  battery = battery - 20;\n  console.log(battery);\n}\nconsole.log(\"Empty\");",
      "short": "`while (question) { }` repeats while the answer is true. Make sure something inside changes the answer.",
      "trace": [
       [
        1,
        [
         [
          "battery",
          "50"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "battery",
          "50"
         ]
        ],
        "",
        "Is 50 more than 0? Yes, go in."
       ],
       [
        3,
        [
         [
          "battery",
          "30"
         ]
        ],
        "",
        "Use some battery. This is what makes the loop end."
       ],
       [
        4,
        [
         [
          "battery",
          "30"
         ]
        ],
        "30\n",
        ""
       ],
       [
        2,
        [
         [
          "battery",
          "30"
         ]
        ],
        "",
        "Is 30 more than 0? Yes, again."
       ],
       [
        3,
        [
         [
          "battery",
          "10"
         ]
        ],
        "",
        "Use some battery. This is what makes the loop end."
       ],
       [
        4,
        [
         [
          "battery",
          "10"
         ]
        ],
        "10\n",
        ""
       ],
       [
        2,
        [
         [
          "battery",
          "10"
         ]
        ],
        "",
        "Is 10 more than 0? Yes, one more time."
       ],
       [
        3,
        [
         [
          "battery",
          "-10"
         ]
        ],
        "",
        "Use some battery. This is what makes the loop end."
       ],
       [
        4,
        [
         [
          "battery",
          "-10"
         ]
        ],
        "-10\n",
        ""
       ],
       [
        2,
        [
         [
          "battery",
          "-10"
         ]
        ],
        "",
        "Is -10 more than 0? No, so leave the loop."
       ],
       [
        6,
        [
         [
          "battery",
          "-10"
         ]
        ],
        "Empty\n",
        ""
       ]
      ],
      "ask": [
       "while loop",
       "repeat until",
       "my loop never stops",
       "infinite loop",
       "loop forever",
       "program is stuck"
      ]
     },
     {
      "kind": "learn",
      "title": "Jumping out with break",
      "text": "Sometimes you only know in the middle of a round that it's time to stop. Say you ask for a command, and the answer is \"stop\". You can't check it before you've asked.\n\n`while (true)` goes round for ever, because `true` never changes. `break` is the way out: the loop ends at once, and the program carries on after it.\n\n**Use it for** a menu that comes back until somebody picks \"quit\", or a search that can stop when it has found what it wants.\n\n**You don't need it** if you can ask the question at the start of the round. Then put it in the `while` brackets, where everybody can see when the loop ends.",
      "walk": "const words = [\"go\", \"left\", \"stop\"];\nlet place = 0;\nwhile (true) {\n  const word = words[place];\n  if (word === \"stop\") {\n    break;\n  }\n  console.log(\"Doing\", word);\n  place++;\n}\nconsole.log(\"Finished\");",
      "short": "`while (true) { }` repeats for ever, and `break;` jumps out of it.",
      "trace": [
       [
        1,
        [
         [
          "words",
          "[\"go\", \"left\", \"stop\"]"
         ]
        ],
        "",
        "A list of commands. In your own program, each one could come from prompt()."
       ],
       [
        2,
        [
         [
          "words",
          "[\"go\", \"left\", \"stop\"]"
         ],
         [
          "place",
          "0"
         ]
        ],
        "",
        "Start with the first one, number 0."
       ],
       [
        3,
        [
         [
          "words",
          "[\"go\", \"left\", \"stop\"]"
         ],
         [
          "place",
          "0"
         ]
        ],
        "",
        "Always true, so go in."
       ],
       [
        4,
        [
         [
          "words",
          "[\"go\", \"left\", \"stop\"]"
         ],
         [
          "place",
          "0"
         ],
         [
          "word",
          "\"go\""
         ]
        ],
        "",
        "Take the word at this place."
       ],
       [
        5,
        [
         [
          "words",
          "[\"go\", \"left\", \"stop\"]"
         ],
         [
          "place",
          "0"
         ],
         [
          "word",
          "\"go\""
         ]
        ],
        "",
        "Is it stop? No, so skip the braces."
       ],
       [
        8,
        [
         [
          "words",
          "[\"go\", \"left\", \"stop\"]"
         ],
         [
          "place",
          "0"
         ],
         [
          "word",
          "\"go\""
         ]
        ],
        "Doing go\n",
        ""
       ],
       [
        9,
        [
         [
          "words",
          "[\"go\", \"left\", \"stop\"]"
         ],
         [
          "place",
          "1"
         ],
         [
          "word",
          "\"go\""
         ]
        ],
        "",
        "Move on to the next word."
       ],
       [
        3,
        [
         [
          "words",
          "[\"go\", \"left\", \"stop\"]"
         ],
         [
          "place",
          "1"
         ]
        ],
        "",
        "Always true, so go in."
       ],
       [
        4,
        [
         [
          "words",
          "[\"go\", \"left\", \"stop\"]"
         ],
         [
          "place",
          "1"
         ],
         [
          "word",
          "\"left\""
         ]
        ],
        "",
        "Take the word at this place."
       ],
       [
        5,
        [
         [
          "words",
          "[\"go\", \"left\", \"stop\"]"
         ],
         [
          "place",
          "1"
         ],
         [
          "word",
          "\"left\""
         ]
        ],
        "",
        "Is it stop? No."
       ],
       [
        8,
        [
         [
          "words",
          "[\"go\", \"left\", \"stop\"]"
         ],
         [
          "place",
          "1"
         ],
         [
          "word",
          "\"left\""
         ]
        ],
        "Doing left\n",
        ""
       ],
       [
        9,
        [
         [
          "words",
          "[\"go\", \"left\", \"stop\"]"
         ],
         [
          "place",
          "2"
         ],
         [
          "word",
          "\"left\""
         ]
        ],
        "",
        "Move on to the next word."
       ],
       [
        3,
        [
         [
          "words",
          "[\"go\", \"left\", \"stop\"]"
         ],
         [
          "place",
          "2"
         ]
        ],
        "",
        "Always true, so go in."
       ],
       [
        4,
        [
         [
          "words",
          "[\"go\", \"left\", \"stop\"]"
         ],
         [
          "place",
          "2"
         ],
         [
          "word",
          "\"stop\""
         ]
        ],
        "",
        "Take the word at this place."
       ],
       [
        5,
        [
         [
          "words",
          "[\"go\", \"left\", \"stop\"]"
         ],
         [
          "place",
          "2"
         ],
         [
          "word",
          "\"stop\""
         ]
        ],
        "",
        "Is it stop? Yes."
       ],
       [
        6,
        [
         [
          "words",
          "[\"go\", \"left\", \"stop\"]"
         ],
         [
          "place",
          "2"
         ],
         [
          "word",
          "\"stop\""
         ]
        ],
        "",
        "Jump right out of the loop. Lines 8 and 9 don't run this time."
       ],
       [
        11,
        [
         [
          "words",
          "[\"go\", \"left\", \"stop\"]"
         ],
         [
          "place",
          "2"
         ]
        ],
        "Finished\n",
        "The program carries on after the loop."
       ]
      ],
      "ask": [
       "stop a loop",
       "leave a loop",
       "what does break do",
       "quit the game"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "toolbox",
  "title": "The toolbox",
  "blurb": "Functions, lists and objects. This is where JavaScript starts to feel different.",
  "topics": [
   {
    "id": "funcs",
    "title": "Functions",
    "glyph": "function add(a, b)",
    "blurb": "Teach JavaScript a new word",
    "steps": [
     {
      "kind": "code",
      "title": "function, not def",
      "id": "funcs-1",
      "text": "`def` becomes `function`, and the body goes in braces. You call it the same way as in Python.\n\nRun it, then call it for a third robot.",
      "code": "function greet(name, wheels) {\n  console.log(`${name} rolls in on ${wheels} wheels`);\n}\n\ngreet(\"Bolt\", 4);\ngreet(\"Zip\", 2);\n"
     },
     {
      "kind": "code",
      "title": "Give something back",
      "id": "funcs-2",
      "text": "`console.log()` only shows an answer on the screen. `return` hands it back, so the rest of the program can use it, like `const floor = area(3, 4);`\n\nWrite `area(width, height)` that **returns** the area of a rectangle, which is width times height.",
      "code": "function area(width, height) {\n  console.log(width);\n}\n\nconsole.log(area(3, 4));\n",
      "check": "const f = fn(\"area\");\nneed(call(f, 3, 4) !== undefined, \"Your function gives nothing back. Use return, not console.log.\");\nneed(call(f, 3, 4) === 12, `area(3, 4) should return 12. It returned ${show(call(f, 3, 4))}.`);\nneed(call(f, 5, 10) === 50, \"area(5, 10) should return 50.\");",
      "solution": "function area(width, height) {\n  return width * height;\n}\n\nconsole.log(area(3, 4));",
      "hints": [
       "Replace the `console.log` inside the function with a `return`."
      ]
     },
     {
      "kind": "code",
      "title": "Arrow functions",
      "id": "funcs-3",
      "text": "JavaScript has a short way to write small functions. These two do the same:\n\n- `function double(n) { return n * 2; }`\n- `const double = n => n * 2;`\n\nWhat comes after the arrow `=>` is what it returns. Don't put `{ }` round it. With two inputs, use brackets: `(a, b) => a + b`.\n\n`Math.max(3, 9)` gives the larger number, 9. `Math.min(3, 9)` gives the smaller one, 3.\n\nWrite `half` and `biggest` as arrow functions. `biggest(a, b)` returns the larger number.",
      "code": "const double = n => n * 2;\n\nconsole.log(double(8));\n",
      "check": "need(call(fn(\"half\"), 8) !== undefined && call(fn(\"biggest\"), 3, 9) !== undefined, \"One of them gives nothing back. Take away the { } after the arrow.\");\nneed(call(fn(\"half\"), 8) === 4 && call(fn(\"half\"), 5) === 2.5, \"half(8) should be 4 and half(5) should be 2.5.\");\nneed(call(fn(\"biggest\"), 3, 9) === 9 && call(fn(\"biggest\"), 9, 3) === 9 && call(fn(\"biggest\"), -2, -7) === -2, \"biggest should return the larger number, whichever way round they are.\");\nneed(!has(\"FunctionDeclaration\"), \"Write them with an arrow, like double.\");",
      "solution": "const double = n => n * 2;\nconst half = n => n / 2;\nconst biggest = (a, b) => Math.max(a, b);\n\nconsole.log(half(8), biggest(3, 9));",
      "hints": [
       "`const half = n => n / 2;`",
       "`biggest` has two inputs, so it starts with `(a, b) =>`."
      ]
     },
     {
      "kind": "predict",
      "title": "Inside and outside",
      "id": "funcs-4",
      "text": "`let` inside `{ }` makes a separate box that lives only there, even if the name is already used outside.",
      "code": "let speed = 10;\nfunction boost() {\n  let speed = 99;\n}\nboost();\nconsole.log(speed);\n",
      "options": [
       "10",
       "99",
       "undefined",
       "Error"
      ],
      "why": "`let` inside the braces makes a new, separate `speed` that only lives there.",
      "answer": 0
     },
     {
      "kind": "code",
      "title": "Leave early",
      "id": "funcs-5",
      "text": "`return` also ends the function at once, so the lines after it don't run. That lets you deal with a special case first, with an `if`, and then forget about it. Without it, the main job ends up inside an `else`, and long functions get harder to read.\n\n`mood(10)` leaves at line 3. `mood(50)` skips the `if` and gets to the last line. Add another `if`, so that a battery above 90 gives `\"wide awake\"`.",
      "code": "function mood(battery) {\n  if (battery < 20) {\n    return \"sleepy\";\n  }\n  return \"fine\";\n}\n\nconsole.log(mood(10), mood(50), mood(95));\n",
      "check": "const f = fn(\"mood\");\nfor (const [b, want] of [[10, \"sleepy\"], [50, \"fine\"], [90, \"fine\"], [95, \"wide awake\"]]) need(call(f, b) === want, `mood(${b}) should be ${want}, not ${show(call(f, b))}.`);",
      "solution": "function mood(battery) {\n  if (battery < 20) {\n    return \"sleepy\";\n  }\n  if (battery > 90) {\n    return \"wide awake\";\n  }\n  return \"fine\";\n}\n\nconsole.log(mood(10), mood(50), mood(95));",
      "hints": [
       "Put the new `if` above `return \"fine\";`. Nothing after that line runs."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: clamp",
      "id": "funcs-6",
      "text": "Motors take a power from -100 to 100, and too much can break a real one. Games use the same idea to keep a player on the screen. Write `clamp(power)` that returns the power, but pulls anything outside back to the nearest limit.\n\nSo `clamp(250)` is 100, `clamp(-130)` is -100 and `clamp(40)` is 40.",
      "code": "function clamp(power) {\n  return power;\n}\n\nconsole.log(clamp(250));\n",
      "check": "const f = fn(\"clamp\");\nneed(call(f, 40) !== undefined, \"clamp(40) gives nothing back. Make sure it always gets to a return.\");\nfor (const [p, want] of [[250, 100], [-130, -100], [40, 40], [0, 0], [100, 100], [-100, -100]]) need(call(f, p) === want, `clamp(${p}) should be ${want}, not ${show(call(f, p))}.`);",
      "solution": "function clamp(power) {\n  if (power > 100) {\n    return 100;\n  }\n  if (power < -100) {\n    return -100;\n  }\n  return power;\n}\n\nconsole.log(clamp(250));",
      "hints": [
       "Use two ifs, one for each limit. Or try `Math.min` and `Math.max`."
      ]
     }
    ],
    "flow": [
     "L1",
     1,
     2,
     "L2",
     3,
     "L3",
     4,
     5,
     6
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "",
     "code": "const triple = n => n * 3;\nfunction double(n) {\n  n * 2;\n}\nconsole.log(triple(2), double(4));\n",
     "options": [
      "6 8",
      "6 undefined",
      "undefined undefined",
      "Error"
     ],
     "why": "An arrow gives back what comes after `=>`. `double` has no `return`, so nothing comes back. Python would say `None`. JavaScript says `undefined`.",
     "answer": 1
    },
    "learn": [
     {
      "kind": "learn",
      "title": "Teach it a new word",
      "text": "Working out a price takes a few steps: parts times price, then the discount, then the delivery. Your shop does that in five places. A variable can't help, because it holds one answer, not the steps. So when the steps change, you have to change them five times.\n\nA function holds the steps. It's a recipe with a name: you write it once and use it anywhere. Writing the recipe doesn't cook anything. It runs only when you **call** it, with its name and brackets.\n\nWhat you put in the brackets goes into boxes that belong to the function. When the function ends, those boxes are gone. `return` hands an answer back to the line that called it.\n\n**Use it for** steps you need in more than one place, and for cutting a long program into parts with clear names.\n\n**You don't need it** for one short line that you use once.",
      "walk": "function cost(parts, price) {\n  const answer = parts * price;\n  return answer;\n}\nconst bill = cost(3, 4);\nconsole.log(bill);",
      "short": "Define it with `function name(inputs) { }`, call it with `name(values)`, and use `return` to give an answer back.",
      "trace": [
       [
        5,
        [],
        "",
        "Start here. Lines 1 to 4 only taught it the recipe. Now call cost with 3 and 4."
       ],
       [
        2,
        [
         [
          "in",
          "cost"
         ],
         [
          "parts",
          "3"
         ],
         [
          "price",
          "4"
         ],
         [
          "answer",
          "12"
         ]
        ],
        "",
        "We're inside the function now. 3 went into parts and 4 into price."
       ],
       [
        3,
        [
         [
          "in",
          "cost"
         ],
         [
          "parts",
          "3"
         ],
         [
          "price",
          "4"
         ],
         [
          "answer",
          "12"
         ],
         [
          "gives back",
          "12"
         ]
        ],
        "",
        "Hand 12 back to line 5."
       ],
       [
        5,
        [
         [
          "bill",
          "12"
         ]
        ],
        "",
        "The 12 lands in bill. The boxes inside the function are gone."
       ],
       [
        6,
        [
         [
          "bill",
          "12"
         ]
        ],
        "12\n",
        ""
       ]
      ],
      "ask": [
       "make a function",
       "what is a function",
       "what does return do",
       "def in javascript",
       "parameter",
       "argument",
       "why does it say undefined"
      ]
     },
     {
      "kind": "learn",
      "title": "The arrow way",
      "text": "Some jobs are tiny, like doubling a number. In `function double(n) { return n * 2; }`, most of what you write is wrapping. The arrow way keeps only the part that matters.\n\n`n => n * 2` means \"take n, give back n times 2\". The arrow points from what goes in to what comes out. You don't write `return`, and you don't put `{ }` round the answer. Then you call it in the same way as any other function.\n\n**Use it for** a small job that you hand to something else. Soon you'll say \"do this to every item in the list\" and \"do this in two seconds\", and the \"this\" will be an arrow function.\n\n**Use a normal function** when the job takes several steps and you call it from several places.",
      "walk": "const double = n => n * 2;\nconst add = (a, b) => a + b;\nconst x = double(4);\nconst y = add(x, 1);\nconsole.log(x, y);",
      "short": "`const name = input => answer;` is a short function. It gives back what's after the arrow.",
      "trace": [
       [
        1,
        [],
        "",
        "Teach it double. One input, so no brackets are needed."
       ],
       [
        2,
        [],
        "",
        "Two inputs need brackets."
       ],
       [
        3,
        [
         [
          "x",
          "8"
         ]
        ],
        "",
        "4 goes in, 8 comes out."
       ],
       [
        4,
        [
         [
          "x",
          "8"
         ],
         [
          "y",
          "9"
         ]
        ],
        "",
        "8 and 1 go in, 9 comes out."
       ],
       [
        5,
        [
         [
          "x",
          "8"
         ],
         [
          "y",
          "9"
         ]
        ],
        "8 9\n",
        ""
       ]
      ],
      "ask": [
       "what does => do",
       "arrow function",
       "short function"
      ]
     },
     {
      "kind": "learn",
      "title": "Boxes inside braces",
      "text": "Imagine two people write functions for the same game, and both use a box called `total`. If that were one shared box, each function would spoil the other's sum. You'd have to check the whole program before you could pick a name.\n\nSo JavaScript keeps them apart. A box you make with `let` or `const` inside `{ }` lives only there. If there's a box with the same name outside, they're two different boxes. Changing one doesn't touch the other.\n\n**Make the box inside** when only those lines need it. That's most of the time.\n\n**Make it outside** when the lines after the braces need it too, like a total that you add to in a loop and print at the end. If the braces belong to a function, hand the answer back with `return` instead.",
      "walk": "let team = \"red\";\nfunction paint() {\n  let team = \"blue\";\n  console.log(\"Inside:\", team);\n}\npaint();\nconsole.log(\"Outside:\", team);",
      "short": "`let` inside `{ }` makes a separate box, even if the name is already used outside.",
      "trace": [
       [
        1,
        [
         [
          "team",
          "\"red\""
         ]
        ],
        "",
        ""
       ],
       [
        6,
        [
         [
          "team",
          "\"red\""
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "in",
          "paint"
         ],
         [
          "team",
          "\"blue\""
         ]
        ],
        "",
        "This let makes a new box that belongs to paint."
       ],
       [
        4,
        [
         [
          "in",
          "paint"
         ],
         [
          "team",
          "\"blue\""
         ]
        ],
        "Inside: blue\n",
        "In here, team means the new box."
       ],
       [
        7,
        [
         [
          "team",
          "\"red\""
         ]
        ],
        "Outside: red\n",
        "The box outside never changed."
       ]
      ],
      "ask": [
       "variable inside braces",
       "variable not changing",
       "scope",
       "local variable"
      ]
     }
    ]
   },
   {
    "id": "arrays",
    "title": "Arrays",
    "glyph": "[3, 5, 8]",
    "blurb": "JavaScript's name for lists",
    "steps": [
     {
      "kind": "code",
      "title": "Lists with new names",
      "id": "arrays-1",
      "text": "Most things carry over. `append` is `push`, `len(x)` is `x.length`, and `\"gear\" in bag` is `bag.includes(\"gear\")`.\n\n`for (const part of bag)` goes through them one by one. Watch the word: it's **of**, not in.\n\nRun it, then push one more part.",
      "code": "const bag = [\"bolt\", \"gear\", \"wire\"];\n\nbag.push(\"motor\");\nconsole.log(bag);\nconsole.log(\"How many:\", bag.length);\nconsole.log(\"Got a gear?\", bag.includes(\"gear\"));\n\nfor (const part of bag) {\n  console.log(\"-\", part);\n}\n"
     },
     {
      "kind": "predict",
      "title": "Past the end",
      "id": "arrays-2",
      "text": "Places are numbered from 0. If you ask for a place that isn't there, you get `undefined`, not an error.",
      "code": "const speeds = [10, 20, 30];\nconsole.log(speeds[3]);\n",
      "options": [
       "30",
       "10",
       "undefined",
       "Error"
      ],
      "why": "There's no position 3. Python would stop with an error. JavaScript carries on with `undefined`, so watch out for it.",
      "answer": 2
     },
     {
      "kind": "code",
      "title": "The last one",
      "id": "arrays-3",
      "text": "The newest reading is at the end of the list, so that's the one a robot wants most often. Print the last reading. It has to work for a list of any length, so don't count by hand.\n\nJavaScript doesn't do `readings[-1]`. Use the length: with 4 things, the last place is 3, because the count starts at 0.",
      "code": "const readings = [12, 40, 33, 8];\nconsole.log(readings[-1]);\n",
      "check": "const r = withValues({readings: \"[12, 40, 33, 8]\"});\nneed(same(numbers(last(r)), [8]), `I want just the 8. You printed: ${last(r) || \"nothing\"}`);\nconst w = withValues({readings: \"[12, 40, 33, 8, 5]\"});\nneed(same(numbers(last(w)), [5]), \"I made the list longer, ending in 5, and your program didn't print 5.\");",
      "solution": "const readings = [12, 40, 33, 8];\nconsole.log(readings[readings.length - 1]);",
      "hints": [
       "If there are 4 things, the last is at position 3. How do you get 3 from `readings.length`?",
       "There's also a newer way: `readings.at(-1)`."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: average",
      "id": "arrays-4",
      "text": "One sensor reading can be a bit wrong. The average of several is steadier, so real robots use it a lot. Write `average(numbers)` that returns the average of a list. To get the average, add all the numbers up and divide by how many there are. For an empty list, return 0.",
      "code": "function average(numbers) {\n  let total = 0;\n  return total;\n}\n\nconsole.log(average([10, 20, 60]));\n",
      "check": "const f = fn(\"average\");\nneed(call(f, [10, 20, 60]) === 30, `average([10, 20, 60]) should be 30, not ${show(call(f, [10, 20, 60]))}.`);\nneed(call(f, [1, 2]) === 1.5, \"average([1, 2]) should be 1.5.\");\nneed(call(f, []) === 0, `average([]) should be 0, not ${show(call(f, []))}.`);",
      "solution": "function average(numbers) {\n  if (numbers.length === 0) {\n    return 0;\n  }\n  let total = 0;\n  for (const n of numbers) {\n    total += n;\n  }\n  return total / numbers.length;\n}\n\nconsole.log(average([10, 20, 60]));",
      "hints": [
       "Add everything up with `for (const n of numbers)`, then divide.",
       "0 divided by 0 is `NaN`. Check for an empty list first."
      ]
     }
    ],
    "flow": [
     "L1",
     "L2",
     1,
     2,
     3,
     4
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "",
     "code": "const bag = [\"bolt\", \"gear\"];\nbag.push(\"wire\");\nconsole.log(bag.length, bag[1]);\n",
     "options": [
      "2 gear",
      "3 bolt",
      "3 gear",
      "Error"
     ],
     "why": "`push` adds to the end, like Python's `append`. Counting starts at 0, so `bag[1]` is the second thing.",
     "answer": 2
    },
    "learn": [
     {
      "kind": "learn",
      "title": "Many things in one box",
      "text": "A sensor takes 100 readings. With one variable for each, you'd need `reading1`, `reading2`, all the way to `reading100`. And no loop could go through them for you.\n\nAn **array** is JavaScript's name for a list: one box with many places inside. The places are numbered from **0**, so the first thing is number 0.\n\n`push` puts something on the end. `length` says how many there are, so the last thing is at `length - 1`. If you ask for a place that isn't there, you get `undefined`, which means \"nothing here\".\n\n`const` keeps the name on this same list. You can still change what's inside it.\n\n**Use it for** many things of the same kind: scores, songs, the steps of a route.\n\n**It's not a good fit** for different facts about one thing, like a robot's name and its weight. That's a job for Objects, coming up soon.",
      "walk": "const bag = [\"bolt\", \"gear\"];\nbag.push(\"wire\");\nconst first = bag[0];\nconst last = bag[bag.length - 1];\nconsole.log(first, last, bag.length);",
      "short": "`list[0]` is the first, `list.push(x)` adds one, and `list.length` counts them.",
      "trace": [
       [
        1,
        [
         [
          "bag",
          "[\"bolt\", \"gear\"]"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "bag",
          "[\"bolt\", \"gear\", \"wire\"]"
         ]
        ],
        "",
        "Put one more on the end."
       ],
       [
        3,
        [
         [
          "bag",
          "[\"bolt\", \"gear\", \"wire\"]"
         ],
         [
          "first",
          "\"bolt\""
         ]
        ],
        "",
        "Place 0 is the first one."
       ],
       [
        4,
        [
         [
          "bag",
          "[\"bolt\", \"gear\", \"wire\"]"
         ],
         [
          "first",
          "\"bolt\""
         ],
         [
          "last",
          "\"wire\""
         ]
        ],
        "",
        "There are 3 things, so the last is at place 2."
       ],
       [
        5,
        [
         [
          "bag",
          "[\"bolt\", \"gear\", \"wire\"]"
         ],
         [
          "first",
          "\"bolt\""
         ],
         [
          "last",
          "\"wire\""
         ]
        ],
        "bolt wire 3\n",
        ""
       ]
      ],
      "ask": [
       "list",
       "array",
       "what is a list",
       "what is an array",
       "add to a list",
       "first item",
       "last item",
       "how many things",
       "push",
       "remove from a list",
       "why does counting start at 0"
      ]
     },
     {
      "kind": "learn",
      "title": "One at a time",
      "text": "You often want to do the same with everything in a list: add up all the prices, or say hello to every player. You could count the places with `i`, but it's easy to count one too many and get `undefined`.\n\n`for (const x of list)` does the counting for you. It takes the things out one by one. Each round, the next thing goes into the box `x`. When there's nothing left, the loop ends.\n\n**Use it** whenever you want to visit everything in a list.\n\n**Count with `i` instead** when you need the number of the place as well, like \"1. Mira\" and \"2. Sam\".",
      "walk": "const prices = [5, 2, 8];\nlet total = 0;\nfor (const price of prices) {\n  total += price;\n}\nconsole.log(total);",
      "short": "`for (const x of list) { }` runs once for each thing in the list.",
      "trace": [
       [
        1,
        [
         [
          "prices",
          "[5, 2, 8]"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "prices",
          "[5, 2, 8]"
         ],
         [
          "total",
          "0"
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "prices",
          "[5, 2, 8]"
         ],
         [
          "total",
          "0"
         ],
         [
          "price",
          "5"
         ]
        ],
        "",
        "Take out the first price."
       ],
       [
        4,
        [
         [
          "prices",
          "[5, 2, 8]"
         ],
         [
          "total",
          "5"
         ],
         [
          "price",
          "5"
         ]
        ],
        "",
        "Add this price to the total."
       ],
       [
        3,
        [
         [
          "prices",
          "[5, 2, 8]"
         ],
         [
          "total",
          "5"
         ],
         [
          "price",
          "2"
         ]
        ],
        "",
        "Now the next one."
       ],
       [
        4,
        [
         [
          "prices",
          "[5, 2, 8]"
         ],
         [
          "total",
          "7"
         ],
         [
          "price",
          "2"
         ]
        ],
        "",
        "Add this price to the total."
       ],
       [
        3,
        [
         [
          "prices",
          "[5, 2, 8]"
         ],
         [
          "total",
          "7"
         ],
         [
          "price",
          "8"
         ]
        ],
        "",
        "And the last one."
       ],
       [
        4,
        [
         [
          "prices",
          "[5, 2, 8]"
         ],
         [
          "total",
          "15"
         ],
         [
          "price",
          "8"
         ]
        ],
        "",
        "Add this price to the total."
       ],
       [
        3,
        [
         [
          "prices",
          "[5, 2, 8]"
         ],
         [
          "total",
          "15"
         ]
        ],
        "",
        "Nothing left, so the loop ends."
       ],
       [
        6,
        [
         [
          "prices",
          "[5, 2, 8]"
         ],
         [
          "total",
          "15"
         ]
        ],
        "15\n",
        ""
       ]
      ],
      "ask": [
       "loop over a list",
       "go through an array",
       "for of",
       "do something with every item"
      ]
     }
    ]
   },
   {
    "id": "arrows",
    "title": "List superpowers",
    "glyph": ".map() .filter()",
    "blurb": "Change a whole list in one line",
    "steps": [
     {
      "kind": "code",
      "title": "map: change every one",
      "id": "arrows-1",
      "text": "`map` takes a function and uses it on every item. You get a **new** list, and the old one stays the same.\n\n`s => s * 2` is a tiny function. It takes `s` and gives back `s * 2`. There's more about these in Functions.\n\nRun it. Then make a list called `halves` too.",
      "code": "const speeds = [10, 25, 40];\nconst doubled = speeds.map(s => s * 2);\n\nconsole.log(speeds);\nconsole.log(doubled);\n"
     },
     {
      "kind": "code",
      "title": "filter: keep some",
      "id": "arrows-2",
      "text": "`filter` keeps the items where your function says true.\n\nA distance sensor sometimes gives -1 when it fails. Make `good` a list with only the readings that are 0 or more.",
      "code": "const readings = [12, -1, 40, 0, -1, 33];\nconst good = readings;\n\nconsole.log(good);\n",
      "check": "const v = peek(withValues({readings: \"[12, -1, 40, 0, -1, 33]\"}));\nneed(same(v(\"good\"), [12, 40, 0, 33]), `good should be [12, 40, 0, 33]. Yours is ${show(v(\"good\"))}.`);\nneed(calls(\"filter\"), \"Use filter.\");\nneed(same(peek(withValues({readings: \"[-1, 7, 3]\"}))(\"good\"), [7, 3]), \"It works for these readings, but not when I put other ones in.\");\nneed(same(v(\"readings\"), [12, -1, 40, 0, -1, 33]), \"Leave readings as it was.\");",
      "solution": "const readings = [12, -1, 40, 0, -1, 33];\nconst good = readings.filter(r => r >= 0);\n\nconsole.log(good);",
      "hints": [
       "`readings.filter(r => ...)` with a question about `r` after the arrow."
      ]
     },
     {
      "kind": "predict",
      "title": "Sorting surprise",
      "id": "arrows-3",
      "text": "`sort()` compares everything as text, letter by letter, like words in a dictionary.",
      "code": "const nums = [5, 40, 100];\nnums.sort();\nconsole.log(nums);\n",
      "options": [
       "[5, 40, 100]",
       "[100, 40, 5]",
       "[40, 100, 5]",
       "Error"
      ],
      "why": "Without help, `sort()` compares things as text, and `\"1\"` comes before `\"4\"`, which comes before `\"5\"`. To sort numbers, write `nums.sort((a, b) => a - b)`. The `a - b` tells it which number goes first.",
      "answer": 1
     },
     {
      "kind": "code",
      "title": "Final challenge: clean the data",
      "id": "arrows-4",
      "text": "Real data is almost never tidy, so cleaning it is often the first job. Write `clean(readings)` that takes messy sensor readings and returns a new list:\n\n- drop anything below 0\n- change cm to mm (times 10)\n- smallest first\n\nSo `clean([30, -1, 4])` gives `[40, 300]`. You can do it in three steps, or join them: `list.filter(...).map(...)`.",
      "code": "function clean(readings) {\n  return readings;\n}\n\nconsole.log(clean([30, -1, 4]));\n",
      "check": "const f = fn(\"clean\");\nfor (const [a, want] of [[[30, -1, 4], [40, 300]], [[9, 100, 0, 10], [0, 90, 100, 1000]], [[-5], []]]) need(same(call(f, a), want), `clean(${show(a)}) should give ${show(want)}. I got ${show(call(f, a))}.`);",
      "solution": "function clean(readings) {\n  return readings\n    .filter(r => r >= 0)\n    .map(r => r * 10)\n    .sort((a, b) => a - b);\n}\n\nconsole.log(clean([30, -1, 4]));",
      "hints": [
       "You can chain them: `readings.filter(...).map(...).sort(...)`.",
       "Remember how to sort numbers: `.sort((a, b) => a - b)`."
      ]
     }
    ],
    "flow": [
     "L1",
     1,
     2,
     "L2",
     3,
     4
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "",
     "code": "const nums = [1, 2, 3, 4];\nconsole.log(nums.filter(n => n > 2).map(n => n * 10));\n",
     "options": [
      "[10, 20, 30, 40]",
      "[3, 4]",
      "[30, 40]",
      "[1, 2]"
     ],
     "why": "`filter` keeps 3 and 4. Then `map` turns each one into ten times as much.",
     "answer": 2
    },
    "learn": [
     {
      "kind": "learn",
      "title": "One line for a whole list",
      "text": "You have a list of prices and want only the high ones. With a loop, that takes an empty list, a `for`, an `if` and a `push`. Programs need this so often that JavaScript has a short way.\n\nImagine a conveyor belt with a small machine beside it. With `filter`, the machine asks a question about every item, and only those that get a \"yes\" stay on the belt. With `map`, it changes every item as it goes past.\n\nYou tell the machine what to do with a small function, like `n => n * 10`. The old list doesn't change. You get a new one.\n\n**Use `filter` for** the songs you like, or readings that make sense. **Use `map` for** prices in another currency, or all names in capitals.\n\n**Use a loop instead** when you don't need a new list, for example if you only want to print each item.",
      "walk": "const prices = [4, 1, 7];\nconst high = [];\nfor (const p of prices) {\n  if (p > 3) {\n    high.push(p);\n  }\n}\nconst same = prices.filter(p => p > 3);\nconst cents = same.map(p => p * 100);\nconsole.log(high);\nconsole.log(same);\nconsole.log(cents);",
      "short": "`filter` keeps some, `map` changes all. Both give you a new list.",
      "trace": [
       [
        1,
        [
         [
          "prices",
          "[4, 1, 7]"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "prices",
          "[4, 1, 7]"
         ],
         [
          "high",
          "[]"
         ]
        ],
        "",
        "The long way starts with an empty list."
       ],
       [
        3,
        [
         [
          "prices",
          "[4, 1, 7]"
         ],
         [
          "high",
          "[]"
         ],
         [
          "p",
          "4"
         ]
        ],
        "",
        "Now a loop."
       ],
       [
        4,
        [
         [
          "prices",
          "[4, 1, 7]"
         ],
         [
          "high",
          "[]"
         ],
         [
          "p",
          "4"
         ]
        ],
        "",
        "And a question. 4 is more than 3."
       ],
       [
        5,
        [
         [
          "prices",
          "[4, 1, 7]"
         ],
         [
          "high",
          "[4]"
         ],
         [
          "p",
          "4"
         ]
        ],
        "",
        "And a push."
       ],
       [
        3,
        [
         [
          "prices",
          "[4, 1, 7]"
         ],
         [
          "high",
          "[4]"
         ],
         [
          "p",
          "1"
         ]
        ],
        "",
        ""
       ],
       [
        4,
        [
         [
          "prices",
          "[4, 1, 7]"
         ],
         [
          "high",
          "[4]"
         ],
         [
          "p",
          "1"
         ]
        ],
        "",
        "1 isn't more than 3."
       ],
       [
        3,
        [
         [
          "prices",
          "[4, 1, 7]"
         ],
         [
          "high",
          "[4]"
         ],
         [
          "p",
          "7"
         ]
        ],
        "",
        ""
       ],
       [
        4,
        [
         [
          "prices",
          "[4, 1, 7]"
         ],
         [
          "high",
          "[4]"
         ],
         [
          "p",
          "7"
         ]
        ],
        "",
        "7 is."
       ],
       [
        5,
        [
         [
          "prices",
          "[4, 1, 7]"
         ],
         [
          "high",
          "[4, 7]"
         ],
         [
          "p",
          "7"
         ]
        ],
        "",
        "And a push."
       ],
       [
        3,
        [
         [
          "prices",
          "[4, 1, 7]"
         ],
         [
          "high",
          "[4, 7]"
         ]
        ],
        "",
        ""
       ],
       [
        8,
        [
         [
          "prices",
          "[4, 1, 7]"
         ],
         [
          "high",
          "[4, 7]"
         ],
         [
          "same",
          "[4, 7]"
         ]
        ],
        "",
        "The short way does all of that in one line. 4? Keep it. 1? No. 7? Keep it."
       ],
       [
        9,
        [
         [
          "prices",
          "[4, 1, 7]"
         ],
         [
          "high",
          "[4, 7]"
         ],
         [
          "same",
          "[4, 7]"
         ],
         [
          "cents",
          "[400, 700]"
         ]
        ],
        "",
        "Every item is changed: 4 becomes 400, and 7 becomes 700."
       ],
       [
        10,
        [
         [
          "prices",
          "[4, 1, 7]"
         ],
         [
          "high",
          "[4, 7]"
         ],
         [
          "same",
          "[4, 7]"
         ],
         [
          "cents",
          "[400, 700]"
         ]
        ],
        "[4, 7]\n",
        "This took lines 2 to 7."
       ],
       [
        11,
        [
         [
          "prices",
          "[4, 1, 7]"
         ],
         [
          "high",
          "[4, 7]"
         ],
         [
          "same",
          "[4, 7]"
         ],
         [
          "cents",
          "[400, 700]"
         ]
        ],
        "[4, 7]\n",
        "And this took only line 8."
       ],
       [
        12,
        [
         [
          "prices",
          "[4, 1, 7]"
         ],
         [
          "high",
          "[4, 7]"
         ],
         [
          "same",
          "[4, 7]"
         ],
         [
          "cents",
          "[400, 700]"
         ]
        ],
        "[400, 700]\n",
        ""
       ]
      ],
      "ask": [
       "what does map do",
       "what does filter do",
       "change every item",
       "keep some items"
      ]
     },
     {
      "kind": "learn",
      "title": "Putting numbers in order",
      "text": "A high score table, a shop with the cheapest things first, a class list from A to Z: people find things faster when they're in order.\n\n`sort()` does that, but it compares everything as text. So 10 comes before 9, because \"1\" comes before \"9\". That works for names, if they all start with a capital letter. It's wrong for numbers.\n\nFor numbers, give it a small function that compares two of them: `(a, b) => a - b`. If the answer is below 0, `a` goes first. For a high score table, turn it round: `(a, b) => b - a` puts the biggest first.\n\n**Watch out:** `sort` changes the list itself. It doesn't make a new one, like `map` does.\n\n**You don't need it** to find only the biggest or the smallest. One loop through the list can do that.",
      "walk": "const nums = [10, 9, 1];\nnums.sort();\nconsole.log(nums);\nnums.sort((a, b) => a - b);\nconsole.log(nums);",
      "short": "For numbers, write `list.sort((a, b) => a - b)`. That's smallest first.",
      "trace": [
       [
        1,
        [
         [
          "nums",
          "[10, 9, 1]"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "nums",
          "[1, 10, 9]"
         ]
        ],
        "",
        "Sorted as text. 10 is in front of 9, which is wrong for numbers."
       ],
       [
        3,
        [
         [
          "nums",
          "[1, 10, 9]"
         ]
        ],
        "[1, 10, 9]\n",
        ""
       ],
       [
        4,
        [
         [
          "nums",
          "[1, 9, 10]"
         ]
        ],
        "",
        "Now it compares them as numbers. 9 - 10 is below 0, so 9 goes before 10."
       ],
       [
        5,
        [
         [
          "nums",
          "[1, 9, 10]"
         ]
        ],
        "[1, 9, 10]\n",
        ""
       ]
      ],
      "ask": [
       "sort a list",
       "sort numbers",
       "biggest first",
       "smallest first",
       "high score table"
      ]
     }
    ]
   },
   {
    "id": "objects",
    "title": "Objects",
    "glyph": "{ name: \"Bolt\" }",
    "blurb": "Dictionaries, with a dot",
    "steps": [
     {
      "kind": "code",
      "title": "Facts about one thing",
      "id": "objects-1",
      "text": "An **object** is like a Python dictionary. Names don't need quotes, and you use a dot to look inside: `bot.name`.\n\nRun it. Then add a `colour` and print it.",
      "code": "const bot = {\n  name: \"Bolt\",\n  wheels: 4,\n  battery: 80,\n};\n\nbot.battery -= 15;\nbot.owner = \"me\";\n\nconsole.log(bot.name, \"has\", bot.battery, \"left\");\nconsole.log(bot);\n"
     },
     {
      "kind": "code",
      "title": "When the name is in a variable",
      "id": "objects-2",
      "text": "`bot.key` looks for something really called \"key\". If the name is in a variable, use square brackets: `bot[key]`.\n\n`Object.keys(speeds)` is a list of the names inside: left, right and arm.\n\nThis should print the three speeds, but it prints `undefined`. Fix it.",
      "code": "const speeds = { left: 40, right: 60, arm: 15 };\n\nfor (const motor of Object.keys(speeds)) {\n  console.log(motor, speeds.motor);\n}\n",
      "check": "const has2 = (r, name, n) => r.lines.some(l => l.includes(name) && same(numbers(l), [n]));\nconst r = withValues({speeds: \"{ left: 40, right: 60, arm: 15 }\"});\nfor (const [name, n] of [[\"left\", 40], [\"right\", 60], [\"arm\", 15]]) need(has2(r, name, n), `I want a line with ${name} ${n}.`);\nneed(has2(withValues({speeds: \"{ left: 40, lift: 7 }\"}), \"lift\", 7), \"I added a motor called lift and it wasn't printed.\");",
      "solution": "const speeds = { left: 40, right: 60, arm: 15 };\n\nfor (const motor of Object.keys(speeds)) {\n  console.log(motor, speeds[motor]);\n}",
      "hints": [
       "`speeds.motor` looks for a motor called \"motor\"."
      ]
     },
     {
      "kind": "code",
      "title": "A list of objects",
      "id": "objects-3",
      "text": "Real programs are full of lists of objects. Make `tired` a list of the **names** of robots with a battery under 20.",
      "code": "const robots = [\n  { name: \"Bolt\", battery: 80 },\n  { name: \"Zip\", battery: 12 },\n  { name: \"Moss\", battery: 5 },\n];\n\nconst tired = [];\nconsole.log(tired);\n",
      "check": "const t = (...b) => peek(withValues({robots: `[{name: \"Bolt\", battery: ${b[0]}}, {name: \"Zip\", battery: ${b[1]}}, {name: \"Moss\", battery: ${b[2]}}]`}))(\"tired\");\nneed(same(t(80, 12, 5), [\"Zip\", \"Moss\"]), `tired should be [\"Zip\", \"Moss\"]. Yours is ${show(t(80, 12, 5))}.`);\nneed(same(t(3, 20, 5), [\"Bolt\", \"Moss\"]), \"I gave the batteries 3, 20 and 5, and wanted Bolt and Moss.\");",
      "solution": "const robots = [\n  { name: \"Bolt\", battery: 80 },\n  { name: \"Zip\", battery: 12 },\n  { name: \"Moss\", battery: 5 },\n];\n\nconst tired = robots.filter(r => r.battery < 20).map(r => r.name);\nconsole.log(tired);",
      "hints": [
       "First `filter` the robots, then `map` each robot to its name."
      ]
     },
     {
      "kind": "code",
      "title": "Is it there yet?",
      "id": "objects-4",
      "text": "When you count things, the first one is special: there's no number yet to add 1 to. Asking for a name that isn't there gives `undefined`, so you can test for it. This adds one part to the stock. If the part is new, it starts at 1. If not, it goes up by 1.\n\nRun it. Then change `part` to `\"bolt\"` and run it again. Which branch runs now?",
      "code": "const stock = { bolt: 2 };\nconst part = \"gear\";\n\nif (stock[part] === undefined) {\n  stock[part] = 1;\n} else {\n  stock[part]++;\n}\n\nconsole.log(stock);\n"
     },
     {
      "kind": "code",
      "title": "Final challenge: count the parts",
      "id": "objects-5",
      "text": "How many of each part are in the box? Which word is used most in a book? Which song is played most? They're all the same program. Write `count(parts)` that returns an object saying how many there are of each.\n\nSo `count([\"bolt\", \"gear\", \"bolt\"])` gives `{bolt: 2, gear: 1}`. `{}` is an object with nothing in it yet.",
      "code": "function count(parts) {\n  const totals = {};\n  return totals;\n}\n\nconsole.log(count([\"bolt\", \"gear\", \"bolt\"]));\n",
      "check": "const f = fn(\"count\");\nfor (const [a, want] of [[[\"bolt\", \"gear\", \"bolt\"], {bolt: 2, gear: 1}], [[\"a\", \"a\", \"a\"], {a: 3}], [[], {}]]) need(same(call(f, a), want), `count(${show(a)}) should give ${show(want)}. I got ${show(call(f, a))}.`);",
      "solution": "function count(parts) {\n  const totals = {};\n  for (const part of parts) {\n    if (totals[part] === undefined) {\n      totals[part] = 1;\n    } else {\n      totals[part]++;\n    }\n  }\n  return totals;\n}\n\nconsole.log(count([\"bolt\", \"gear\", \"bolt\"]));",
      "hints": [
       "For each part: if `totals[part]` is `undefined`, set it to 1. Otherwise add 1."
      ]
     }
    ],
    "flow": [
     "L1",
     1,
     "L2",
     2,
     "L3",
     3,
     4,
     5
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "",
     "code": "const bot = { name: \"Zip\", power: 5 };\nbot.power += 1;\nconsole.log(bot.power, bot.colour);\n",
     "options": [
      "6 none",
      "5 undefined",
      "6 undefined",
      "Error"
     ],
     "why": "You can change what's inside an object, even a `const` one. Asking for something that isn't there gives `undefined`.",
     "answer": 2
    },
    "learn": [
     {
      "kind": "learn",
      "title": "One thing, many facts",
      "text": "A game has two robots. With `name1`, `battery1`, `name2` and `battery2`, it's easy to mix them up, and every new robot needs a whole new set of names.\n\nAn **object** keeps all the facts about one thing together, like the card you'd get with a toy robot. Each fact has a name and a value. Now one box holds the whole robot, and you can give that box to a function.\n\nUse a dot to read a fact or to change it. If you ask for a fact that isn't there, you get `undefined`, which means \"nothing here\".\n\n**Use it for** a player with a name, a score and lives, or a message with who sent it and when.\n\n**Use a list instead** for many things of the same kind, like ten scores.",
      "walk": "const bot = { name: \"Bolt\", battery: 80 };\nbot.battery = 60;\nbot.owner = \"Mira\";\nconsole.log(bot.name, bot.battery);\nconsole.log(bot.colour);",
      "short": "`{ name: value }` makes an object. `thing.name` reads or changes one fact.",
      "trace": [
       [
        1,
        [
         [
          "bot",
          "{name: \"Bolt\", battery: 80}"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "bot",
          "{name: \"Bolt\", battery: 60}"
         ]
        ],
        "",
        "Change a fact. The dot says which one."
       ],
       [
        3,
        [
         [
          "bot",
          "{name: \"Bolt\", battery: 60, owner: \"Mira\"}"
         ]
        ],
        "",
        "This fact is new, so it gets added."
       ],
       [
        4,
        [
         [
          "bot",
          "{name: \"Bolt\", battery: 60, owner: \"Mira\"}"
         ]
        ],
        "Bolt 60\n",
        ""
       ],
       [
        5,
        [
         [
          "bot",
          "{name: \"Bolt\", battery: 60, owner: \"Mira\"}"
         ]
        ],
        "undefined\n",
        "There's no colour on the card, so you get undefined."
       ]
      ],
      "ask": [
       "difference between null and undefined",
       "what is undefined",
       "null",
       "what is an object",
       "dictionary in javascript",
       "make an object",
       "keys and values",
       "look something up"
      ]
     },
     {
      "kind": "learn",
      "title": "Dot or square brackets?",
      "text": "A customer types the name of a part, and your program has to find its price. You can't write `prices.laser`, because when you write the code, you don't know what they'll type.\n\nWith a dot, you write the name of the fact yourself. When the name is in a variable, use square brackets: `prices[wanted]`. JavaScript looks in the box called wanted first, and then uses the name it finds there.\n\nYou can store a value that way too: `prices[wanted] = 5`. If the name isn't there yet, it gets added.\n\n**Use brackets for** looking up something a person typed, or for counting, when each thing you count becomes a name.\n\n**Use the dot** when you already know the name. It's shorter and easier to read.",
      "walk": "const prices = { wheel: 12, laser: 99 };\nconst wanted = \"laser\";\nconsole.log(prices.wheel);\nconsole.log(prices[wanted]);\nfor (const part of Object.keys(prices)) {\n  console.log(part);\n}",
      "short": "Use `thing.name` when you know the name, and `thing[box]` when the name is in a variable.",
      "trace": [
       [
        1,
        [
         [
          "prices",
          "{wheel: 12, laser: 99}"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "prices",
          "{wheel: 12, laser: 99}"
         ],
         [
          "wanted",
          "\"laser\""
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "prices",
          "{wheel: 12, laser: 99}"
         ],
         [
          "wanted",
          "\"laser\""
         ]
        ],
        "12\n",
        "You know the name, so use a dot."
       ],
       [
        4,
        [
         [
          "prices",
          "{wheel: 12, laser: 99}"
         ],
         [
          "wanted",
          "\"laser\""
         ]
        ],
        "99\n",
        "Look in the box wanted first. It says laser, so this is the price of the laser."
       ],
       [
        5,
        [
         [
          "prices",
          "{wheel: 12, laser: 99}"
         ],
         [
          "wanted",
          "\"laser\""
         ],
         [
          "part",
          "\"wheel\""
         ]
        ],
        "",
        "Object.keys gives a list of the names: wheel and laser. Start with wheel."
       ],
       [
        6,
        [
         [
          "prices",
          "{wheel: 12, laser: 99}"
         ],
         [
          "wanted",
          "\"laser\""
         ],
         [
          "part",
          "\"wheel\""
         ]
        ],
        "wheel\n",
        ""
       ],
       [
        5,
        [
         [
          "prices",
          "{wheel: 12, laser: 99}"
         ],
         [
          "wanted",
          "\"laser\""
         ],
         [
          "part",
          "\"laser\""
         ]
        ],
        "",
        "Now part is laser."
       ],
       [
        6,
        [
         [
          "prices",
          "{wheel: 12, laser: 99}"
         ],
         [
          "wanted",
          "\"laser\""
         ],
         [
          "part",
          "\"laser\""
         ]
        ],
        "laser\n",
        ""
       ],
       [
        5,
        [
         [
          "prices",
          "{wheel: 12, laser: 99}"
         ],
         [
          "wanted",
          "\"laser\""
         ]
        ],
        "",
        "No names left, so the loop ends."
       ]
      ],
      "ask": [
       "dot or brackets",
       "key in a variable",
       "count how many of each"
      ]
     },
     {
      "kind": "learn",
      "title": "A list of objects",
      "text": "You could keep names in one list and wheels in another. But if you take one name out, or sort one list, the two don't match any more, and Bolt has Zip's wheels.\n\nPut several objects in one list instead, and you have a stack of cards, one for each robot. Everything about a robot stays on its card. Take the cards one at a time, and use the dot to read a fact from the one you're holding.\n\n**You see it everywhere:** the songs in a playlist, the people in your contacts, the messages in a chat.\n\n**You don't need it** when there's only one fact for each thing. Then a plain list is enough.",
      "walk": "const bots = [\n  { name: \"Bolt\", wheels: 4 },\n  { name: \"Zip\", wheels: 2 },\n];\nconst twos = [];\nfor (const bot of bots) {\n  if (bot.wheels === 2) {\n    twos.push(bot.name);\n  }\n}\nconsole.log(twos);",
      "short": "`for (const bot of bots)` takes one object at a time. Then `bot.name` reads its name.",
      "trace": [
       [
        1,
        [
         [
          "bots",
          "[{name: \"Bolt\", wheels: 4}, {name: \"Zip\", wheels: 2}]"
         ]
        ],
        "",
        "Two cards in one list."
       ],
       [
        5,
        [
         [
          "bots",
          "[{name: \"Bolt\", wheels: 4}, {name: \"Zip\", wheels: 2}]"
         ],
         [
          "twos",
          "[]"
         ]
        ],
        "",
        "An empty list, ready for names."
       ],
       [
        6,
        [
         [
          "bots",
          "[{name: \"Bolt\", wheels: 4}, {name: \"Zip\", wheels: 2}]"
         ],
         [
          "twos",
          "[]"
         ],
         [
          "bot",
          "{name: \"Bolt\", wheels: 4}"
         ]
        ],
        "",
        "Take the first card."
       ],
       [
        7,
        [
         [
          "bots",
          "[{name: \"Bolt\", wheels: 4}, {name: \"Zip\", wheels: 2}]"
         ],
         [
          "twos",
          "[]"
         ],
         [
          "bot",
          "{name: \"Bolt\", wheels: 4}"
         ]
        ],
        "",
        "Is 4 the same as 2? No, so skip it."
       ],
       [
        6,
        [
         [
          "bots",
          "[{name: \"Bolt\", wheels: 4}, {name: \"Zip\", wheels: 2}]"
         ],
         [
          "twos",
          "[]"
         ],
         [
          "bot",
          "{name: \"Zip\", wheels: 2}"
         ]
        ],
        "",
        "Take the next card."
       ],
       [
        7,
        [
         [
          "bots",
          "[{name: \"Bolt\", wheels: 4}, {name: \"Zip\", wheels: 2}]"
         ],
         [
          "twos",
          "[]"
         ],
         [
          "bot",
          "{name: \"Zip\", wheels: 2}"
         ]
        ],
        "",
        "Is 2 the same as 2? Yes."
       ],
       [
        8,
        [
         [
          "bots",
          "[{name: \"Bolt\", wheels: 4}, {name: \"Zip\", wheels: 2}]"
         ],
         [
          "twos",
          "[\"Zip\"]"
         ],
         [
          "bot",
          "{name: \"Zip\", wheels: 2}"
         ]
        ],
        "",
        "Put only the name in the list, not the whole card."
       ],
       [
        6,
        [
         [
          "bots",
          "[{name: \"Bolt\", wheels: 4}, {name: \"Zip\", wheels: 2}]"
         ],
         [
          "twos",
          "[\"Zip\"]"
         ]
        ],
        "",
        "No cards left."
       ],
       [
        11,
        [
         [
          "bots",
          "[{name: \"Bolt\", wheels: 4}, {name: \"Zip\", wheels: 2}]"
         ],
         [
          "twos",
          "[\"Zip\"]"
         ]
        ],
        "[\"Zip\"]\n",
        ""
       ]
      ],
      "ask": [
       "list of dictionaries",
       "loop over objects"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "robots",
  "title": "Robot lab",
  "blurb": "The same robot as in Python, driven with JavaScript.",
  "topics": [
   {
    "id": "drive",
    "title": "Drive",
    "glyph": "robot.forward(3)",
    "blurb": "Steer the robot to the flag",
    "steps": [
     {
      "kind": "code",
      "title": "First drive",
      "id": "drive-1",
      "text": "`robot` is ready to use, with nothing to import. `robot.forward(3)` moves 3 squares. `robot.left()` and `robot.right()` turn on the spot.\n\nGet it to the flag.",
      "world": "#######\n#>....#\n#####.#\n#####.#\n#####G#\n#######",
      "code": "robot.forward(4);\n",
      "check": "need(world.atGoal, \"Not at the flag yet. Which way does it need to turn?\");",
      "solution": "robot.forward(4);\nrobot.right();\nrobot.forward(3);",
      "hints": [
       "At the corner the robot faces right. The flag is down the screen, so turn right."
      ]
     },
     {
      "kind": "code",
      "title": "The staircase",
      "id": "drive-2",
      "text": "This path repeats. Use a `for` loop, and keep it to 6 lines or fewer, not counting blank ones.",
      "world": "#######\n#>.####\n##..###\n###..##\n####..#\n#####G#\n#######",
      "code": "robot.forward(1);\nrobot.right();\nrobot.forward(1);\nrobot.left();\n",
      "check": "need(world.atGoal, \"Not at the flag yet.\");\nconst n = src.split(\"\\n\").filter(l => l.trim()).length;\nneed(n <= 6, `It gets there in ${n} lines. Can you do it in 6 or fewer with a loop?`);\nneed(loops(), \"Use a loop.\");",
      "solution": "for (let i = 0; i < 4; i++) {\n  robot.forward(1);\n  robot.right();\n  robot.forward(1);\n  robot.left();\n}",
      "hints": [
       "Those 4 lines happen 4 times: `for (let i = 0; i < 4; i++) {`"
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: square dance",
      "id": "drive-3",
      "text": "Pick up all three bolts with `robot.pickUp()`. There's one in every corner except where the robot starts. Write a function called `side` for the part that repeats, and call it in a loop.",
      "world": "#######\n#*...*#\n#.###.#\n#.###.#\n#.###.#\n#*...>#\n#######",
      "code": "function side() {\n  robot.forward(1);\n}\n\nrobot.left();\nside();\n",
      "check": "need(world.boltsLeft === 0, `There are ${world.boltsLeft} bolts left.`);\nconst w = runWorld(\"###########\\n###########\\n##.......##\\n##.......##\\n##.......##\\n##...<...##\\n##.......##\\n##.......##\\n##.......##\\n###########\", \"side();\");\nfn(\"side\");\nneed(w.error || w.world.moves > 0, \"Put the driving inside side().\");\nneed(loops(), \"Call side() in a loop.\");",
      "solution": "function side() {\n  robot.forward(4);\n  robot.pickUp();\n  robot.left();\n}\n\nrobot.left();\nfor (let i = 0; i < 3; i++) {\n  side();\n}",
      "hints": [
       "Each side is: forward 4, pick up, turn left.",
       "There's no bolt where the robot starts, so three sides are enough."
      ]
     }
    ],
    "flow": [
     "L1",
     1,
     2,
     3
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "Giving the robot orders",
      "text": "To drive forward, a real robot has to run both motors at the same speed for just the right time. You don't want to think about that at every step. So somebody packed it into simple orders, and you only say where to go.\n\n`robot` is an object that can do jobs. A dot and a name pick the job, and the brackets make it happen. `robot.forward(3)` drives 3 squares. `robot.left()` and `robot.right()` turn on the spot, without moving. Left and right are from the **robot's** side, so imagine you're sitting in it.\n\n**Use fixed orders** when you know the way and it never changes, like a robot arm that puts the same part in the same place all day.\n\n**They're not enough** when something may be in the way. Then the robot has to look first. That's the next topic, Sensors.",
      "walk": "robot.forward(2);\nrobot.right();\nrobot.forward(1);\nconsole.log(\"Parked\");",
      "short": "`robot.forward(n)` moves. `robot.left()` and `robot.right()` only turn.",
      "trace": [
       [
        1,
        [],
        "",
        "Drive 2 squares the way it's facing."
       ],
       [
        2,
        [],
        "",
        "Turn on the spot. It faced across the screen, and now it faces down."
       ],
       [
        3,
        [],
        "",
        "The same order now moves it down the screen."
       ],
       [
        4,
        [],
        "Parked\n",
        ""
       ]
      ],
      "ask": [
       "move the robot",
       "turn the robot",
       "how do I use the robot",
       "robot in a square"
      ]
     }
    ]
   },
   {
    "id": "sensors",
    "title": "Sensors",
    "glyph": "robot.distance()",
    "blurb": "Let the robot look before it moves",
    "steps": [
     {
      "kind": "code",
      "title": "Stop at any wall",
      "id": "sensors-1",
      "text": "`robot.distance()` says how many clear squares are ahead. 0 means there's a wall right in front.\n\nUse a `while` loop that drives until the wall. I'll test it in other corridors too.",
      "world": "#########\n#>.....G#\n#########",
      "code": "console.log(\"Ahead:\", robot.distance());\nrobot.forward(1);\n",
      "check": "need(world.atGoal, \"It should drive all the way to the wall.\");\nfor (const m of [\"####\\n#>G#\\n####\", \"############\\n#>........G#\\n############\"]) {\n  const w = runWorld(m);\n  need(!w.error && w.world.atGoal, \"It works here, but not in a corridor of a different length.\");\n}",
      "solution": "while (robot.distance() > 0) {\n  robot.forward(1);\n}",
      "hints": [
       "While the distance is above 0, go forward 1."
      ]
     },
     {
      "kind": "code",
      "title": "Follow the colours",
      "id": "sensors-2",
      "text": "`robot.colour()` tells you the colour of the floor: `\"red\"`, `\"blue\"`, `\"green\"` or `\"none\"`.\n\nRobots in a warehouse can find their way like this, by marks on the floor. **Red** means turn right and **blue** means turn left. Drive until you reach **green**.",
      "world": "########\n#>...r##\n#####.##\n##b..r##\n##.#####\n##b...g#\n########",
      "code": "while (robot.colour() !== \"green\") {\n  robot.forward(1);\n}\n",
      "check": "need(world.colour === \"green\", \"The robot hasn't reached the green square.\");\nconst w = runWorld(\"######\\n#>.r##\\n###.##\\n###bg#\\n######\");\nneed(!w.error && w.world.colour === \"green\", \"It works here, but not on another coloured track.\");",
      "solution": "while (robot.colour() !== \"green\") {\n  robot.forward(1);\n  if (robot.colour() === \"red\") {\n    robot.right();\n  } else if (robot.colour() === \"blue\") {\n    robot.left();\n  }\n}",
      "hints": [
       "After each move, look at the colour and turn if you need to."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: unknown corridor",
      "id": "sensors-3",
      "text": "The corridor bends, and you don't know which way. Get to the flag on **any** corridor like this. `robot.atGoal()` is true when you've arrived.\n\nThe robot only sees straight ahead. To find out if the way is left, it has to turn left first and then measure.",
      "world": "########\n#>...###\n####.###\n####...#\n######.#\n#G.....#\n########",
      "code": "while (!robot.atGoal()) {\n  if (robot.distance() > 0) {\n    robot.forward(1);\n  }\n}\n",
      "check": "need(world.atGoal, \"Not at the flag yet.\");\nfor (const m of [\"######\\n###G##\\n###.##\\n#>..##\\n######\", \"#######\\n#...###\\n#.#.###\\n#G#.###\\n###.###\\n###^###\\n#######\"]) {\n  const w = runWorld(m);\n  need(!w.error && w.world.atGoal, \"It works here, but got stuck in a different corridor.\");\n}",
      "solution": "while (!robot.atGoal()) {\n  if (robot.distance() > 0) {\n    robot.forward(1);\n  } else {\n    robot.left();\n    if (robot.distance() === 0) {\n      robot.right();\n      robot.right();\n    }\n  }\n}",
      "hints": [
       "When there's a wall ahead, turn left and look. If that's blocked too, the way must be to the right.",
       "From facing left, two rights make you face right."
      ]
     }
    ],
    "flow": [
     "L1",
     1,
     2,
     3
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "Look, then move",
      "text": "A robot with fixed orders works in one room. Move a chair, and it drives into it. A robot that looks first can use the same program in any room. That's how robot vacuum cleaners manage in homes they've never seen.\n\nYour robot can't see the map, but it can measure. `robot.distance()` gives back the number of free squares ahead.\n\nIt measures only at that moment. After the robot moves, you have to ask again. That's why the question goes inside the loop's brackets: a `while` loop asks it again before each round.\n\n**You don't need it** when the way is always the same. Then counted steps are simpler.",
      "walk": "let free = robot.distance();\nrobot.forward(5);\nfree = robot.distance();\nwhile (robot.distance() > 2) {\n  robot.forward(1);\n}\nconsole.log(\"Close enough\", free);",
      "short": "`robot.distance()` is right only at that moment. In a `while` question, it's asked again before each round.",
      "trace": [
       [
        1,
        [
         [
          "free",
          "9"
         ]
        ],
        "",
        "9 free squares ahead."
       ],
       [
        2,
        [
         [
          "free",
          "9"
         ]
        ],
        "",
        "Drive 5. The box still says 9, because nobody asked again."
       ],
       [
        3,
        [
         [
          "free",
          "4"
         ]
        ],
        "",
        "Ask again. Now it's 4."
       ],
       [
        4,
        [
         [
          "free",
          "4"
         ]
        ],
        "",
        "Is there more than 2? Yes, 4."
       ],
       [
        5,
        [
         [
          "free",
          "4"
         ]
        ],
        "",
        "Go one square."
       ],
       [
        4,
        [
         [
          "free",
          "4"
         ]
        ],
        "",
        "More than 2? Yes, 3."
       ],
       [
        5,
        [
         [
          "free",
          "4"
         ]
        ],
        "",
        "Go one square."
       ],
       [
        4,
        [
         [
          "free",
          "4"
         ]
        ],
        "",
        "It's 2 now, so no. Leave the loop."
       ],
       [
        7,
        [
         [
          "free",
          "4"
         ]
        ],
        "Close enough 4\n",
        ""
       ]
      ],
      "ask": [
       "stop before the wall",
       "robot keeps crashing",
       "robot bumps into the wall",
       "distance",
       "what is a sensor",
       "solve a maze"
      ]
     }
    ]
   },
   {
    "id": "turtle",
    "title": "Turtle art",
    "glyph": "t.circle(50)",
    "blurb": "Draw shapes and patterns with code",
    "steps": [
     {
      "kind": "code",
      "title": "A new turtle",
      "id": "turtle-1",
      "text": "`new Turtle()` makes a turtle that carries a pen. In JavaScript, names with two words use a capital in the middle, like `penSize`.\n\nRun it. Then make a triangle. For a shape with equal sides, the turn is 360 divided by the number of sides.",
      "code": "const t = new Turtle();\nt.penSize(4);\nt.color(\"blue\");\n\nfor (let side = 0; side < 4; side++) {\n  t.forward(100);\n  t.right(90);\n}\n"
     },
     {
      "kind": "code",
      "title": "Any shape",
      "id": "turtle-2",
      "text": "Write `polygon(sides, length)` so it can draw any shape. Then draw a hexagon, which has 6 sides.",
      "code": "const t = new Turtle();\nt.penSize(3);\n\nfunction polygon(sides, length) {\n  for (let i = 0; i < 4; i++) {\n    t.forward(100);\n    t.right(90);\n  }\n}\n\npolygon(6, 70);\n",
      "check": "need(segments === 6, `A hexagon has 6 sides. You drew ${segments}.`);\nneed(closed, \"The shape should end where it started. Check the angle.\");\nfn(\"polygon\");\nconst r = runParts(\"polygon(9, 40);\");\nneed(!r.error && r.segs === 9 && r.closed, \"It draws a hexagon, but when I tried polygon(9, 40) I didn't get a shape with 9 sides.\");",
      "solution": "const t = new Turtle();\nt.penSize(3);\n\nfunction polygon(sides, length) {\n  for (let i = 0; i < sides; i++) {\n    t.forward(length);\n    t.right(360 / sides);\n  }\n}\n\npolygon(6, 70);",
      "hints": [
       "Use `sides` in two places and `length` in one."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: your own pattern",
      "id": "turtle-3",
      "text": "Make a pattern with at least 40 lines and at least 3 colours. Keep the colours in an array and pick one with `colours[i % colours.length]`. With 3 colours, `i % 3` goes 0, 1, 2, 0, 1, 2, so the colours start again.\n\nTry turning by 91, 121 or 144.",
      "code": "const t = new Turtle();\nconst colours = [\"red\"];\n\nfor (let i = 0; i < 10; i++) {\n  t.color(colours[i % colours.length]);\n  t.forward(i * 3);\n  t.right(90);\n}\n",
      "check": "need(segments >= 40, `That's ${segments} lines. I want at least 40.`);\nconst used = new Set(events.filter(e => e[0] === \"line\").map(e => e[5]));\nneed(used.size >= 3, `You used ${used.size === 1 ? \"1 colour\" : used.size + \" colours\"}. I want at least 3.`);",
      "solution": "const t = new Turtle();\nconst colours = [\"red\", \"orange\", \"blue\", \"green\"];\n\nfor (let i = 0; i < 80; i++) {\n  t.color(colours[i % colours.length]);\n  t.forward(i * 3);\n  t.right(91);\n}",
      "hints": [
       "Add more colours to the array, and make the loop go round more times."
      ]
     }
    ],
    "flow": [
     "L1",
     1,
     2,
     3
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "A pen that walks",
      "text": "To draw a hexagon the usual way, you have to work out where every corner is on the paper. That's hard. With a turtle you only say \"walk\" and \"turn\", as if you were walking along the line yourself.\n\n`new Turtle()` makes a turtle with a pen. Where it walks, it draws. Put it in a box with a short name, like `t`, and use that name to give orders.\n\nWhen the turtle walks round a triangle, a square or a hexagon, it turns all the way round once. That's 360 degrees. So if all the sides and corners are the same, each corner is 360 divided by the number of sides.\n\nA star is different. With 5 points, the turtle goes round **twice**, so each corner is 720 divided by 5. That's 144.\n\n**Use it for** shapes and patterns that repeat, like stars, snowflakes and spirals. It also lets you **see** what a loop does: one wrong number, and the picture looks wrong.\n\n**It's not good for** pictures where nothing repeats, like a face.",
      "walk": "const t = new Turtle();\nconst sides = 3;\nconst corner = 360 / sides;\nfor (let i = 0; i < sides; i++) {\n  t.forward(100);\n  t.right(corner);\n}\nconsole.log(\"Turned\", corner * sides);",
      "short": "For a shape with n equal sides, turn `360 / n` at every corner. A star needs a bigger turn.",
      "trace": [
       [
        1,
        [
         [
          "t",
          "Turtle {}"
         ]
        ],
        "",
        "The new turtle goes into the box t."
       ],
       [
        2,
        [
         [
          "t",
          "Turtle {}"
         ],
         [
          "sides",
          "3"
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "t",
          "Turtle {}"
         ],
         [
          "sides",
          "3"
         ],
         [
          "corner",
          "120"
         ]
        ],
        "",
        "A triangle has 3 corners, so each one is 120 degrees."
       ],
       [
        4,
        [
         [
          "t",
          "Turtle {}"
         ],
         [
          "sides",
          "3"
         ],
         [
          "corner",
          "120"
         ],
         [
          "i",
          "0"
         ]
        ],
        "",
        "Side number one. The count starts at 0."
       ],
       [
        5,
        [
         [
          "t",
          "Turtle {}"
         ],
         [
          "sides",
          "3"
         ],
         [
          "corner",
          "120"
         ],
         [
          "i",
          "0"
         ]
        ],
        "",
        "Draw one side."
       ],
       [
        6,
        [
         [
          "t",
          "Turtle {}"
         ],
         [
          "sides",
          "3"
         ],
         [
          "corner",
          "120"
         ],
         [
          "i",
          "0"
         ]
        ],
        "",
        "Turn the corner."
       ],
       [
        4,
        [
         [
          "t",
          "Turtle {}"
         ],
         [
          "sides",
          "3"
         ],
         [
          "corner",
          "120"
         ],
         [
          "i",
          "1"
         ]
        ],
        "",
        ""
       ],
       [
        5,
        [
         [
          "t",
          "Turtle {}"
         ],
         [
          "sides",
          "3"
         ],
         [
          "corner",
          "120"
         ],
         [
          "i",
          "1"
         ]
        ],
        "",
        "Draw one side."
       ],
       [
        6,
        [
         [
          "t",
          "Turtle {}"
         ],
         [
          "sides",
          "3"
         ],
         [
          "corner",
          "120"
         ],
         [
          "i",
          "1"
         ]
        ],
        "",
        "Turn the corner."
       ],
       [
        4,
        [
         [
          "t",
          "Turtle {}"
         ],
         [
          "sides",
          "3"
         ],
         [
          "corner",
          "120"
         ],
         [
          "i",
          "2"
         ]
        ],
        "",
        ""
       ],
       [
        5,
        [
         [
          "t",
          "Turtle {}"
         ],
         [
          "sides",
          "3"
         ],
         [
          "corner",
          "120"
         ],
         [
          "i",
          "2"
         ]
        ],
        "",
        "Draw one side."
       ],
       [
        6,
        [
         [
          "t",
          "Turtle {}"
         ],
         [
          "sides",
          "3"
         ],
         [
          "corner",
          "120"
         ],
         [
          "i",
          "2"
         ]
        ],
        "",
        "Turn the corner."
       ],
       [
        4,
        [
         [
          "t",
          "Turtle {}"
         ],
         [
          "sides",
          "3"
         ],
         [
          "corner",
          "120"
         ]
        ],
        "",
        "3 sides are done, so stop."
       ],
       [
        8,
        [
         [
          "t",
          "Turtle {}"
         ],
         [
          "sides",
          "3"
         ],
         [
          "corner",
          "120"
         ]
        ],
        "Turned 360\n",
        "Altogether that's one full turn."
       ]
      ],
      "ask": [
       "draw a square",
       "draw a star",
       "draw a shape",
       "draw a picture",
       "pen colour",
       "angle",
       "draw a circle",
       "why is a full turn 360"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "bigger",
  "title": "Bigger ideas",
  "blurb": "Things JavaScript is famous for.",
  "topics": [
   {
    "id": "timers",
    "title": "Timers",
    "glyph": "setTimeout()",
    "blurb": "Do something later, and keep going",
    "steps": [
     {
      "kind": "code",
      "title": "Later, please",
      "id": "timers-1",
      "text": "In Python, `time.sleep(2)` stops everything. JavaScript works another way: you hand over a function and say when to run it.\n\n`() => ...` is a small function with no inputs. It's the job to do later. The time is in milliseconds, so 1000 is one second.\n\nRun it and watch the order. Then make the pizza take 4 seconds.",
      "code": "console.log(\"Oven on\");\n\nsetTimeout(() => console.log(\"Ding! Pizza ready\"), 2000);\n\nconsole.log(\"Laying the table\");\n"
     },
     {
      "kind": "predict",
      "title": "Which comes first?",
      "id": "timers-2",
      "text": "",
      "code": "setTimeout(() => console.log(\"one\"), 300);\nsetTimeout(() => console.log(\"two\"), 100);\nconsole.log(\"three\");\n",
      "options": [
       "one two three",
       "three one two",
       "three two one",
       "two one three"
      ],
      "why": "Normal lines run first. Then the timers go off, shortest wait first.",
      "answer": 2
     },
     {
      "kind": "code",
      "title": "Again and again",
      "id": "timers-3",
      "text": "`setInterval` repeats a job until you stop it with `clearInterval`.\n\nThis countdown goes below zero. Make it print 3, 2, 1, `Lift off` and then stop.",
      "code": "let n = 3;\n\nconst timer = setInterval(() => {\n  console.log(n);\n  n--;\n  if (n < -3) {\n    clearInterval(timer);\n  }\n}, 500);\n",
      "check": "need(same(lines.slice(0, 3), [\"3\", \"2\", \"1\"]) && lines.length === 4 && /^lift ?off/i.test(lines[3]), `I want 3, 2, 1, Lift off. I got ${lines.join(\", \")}.`);\nneed(calls(\"setInterval\", \"setTimeout\"), \"Keep using a timer.\");",
      "solution": "let n = 3;\n\nconst timer = setInterval(() => {\n  if (n === 0) {\n    console.log(\"Lift off\");\n    clearInterval(timer);\n  } else {\n    console.log(n);\n    n--;\n  }\n}, 500);",
      "hints": [
       "When `n` reaches 0, print `Lift off` and call `clearInterval(timer)`. Otherwise print n."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: traffic light",
      "id": "timers-4",
      "text": "Print `red` straight away, `green` after 1 second and `yellow` after 3 seconds. Then `red` again after 4 seconds. Each `setTimeout` starts counting as soon as its line runs. These lines all run at the start, so every time counts from the start.\n\nWrite `red`, `green`, `yellow` and `red` on their own lines.",
      "code": "console.log(\"red\");\n",
      "check": "need(same(lines.map(l => l.toLowerCase()), [\"red\", \"green\", \"yellow\", \"red\"]), `I want red, green, yellow, red. I got ${lines.join(\", \")}.`);\nneed(clock === 4000, `The last light should come on after 4 seconds. Yours came after ${clock / 1000} seconds. 1000 means one second.`);\nneed(same(times.map(t => t[0]), [0, 1000, 3000, 4000]), \"The order is right. Now check the times: 1, 3 and 4 seconds from the start.\");",
      "solution": "console.log(\"red\");\nsetTimeout(() => console.log(\"green\"), 1000);\nsetTimeout(() => console.log(\"yellow\"), 3000);\nsetTimeout(() => console.log(\"red\"), 4000);",
      "hints": [
       "Use three `setTimeout` calls, one for each light after the first. 4 seconds is 4000."
      ]
     }
    ],
    "flow": [
     "L1",
     1,
     2,
     "L2",
     3,
     4
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "",
     "code": "setTimeout(() => console.log(\"A\"), 100);\nconsole.log(\"B\");\n",
     "options": [
      "A B",
      "B A",
      "B",
      "A"
     ],
     "why": "`setTimeout` doesn't wait. It puts the job in a queue and the program carries on, so B comes first.",
     "answer": 1
    },
    "learn": [
     {
      "kind": "learn",
      "title": "Set an alarm and carry on",
      "text": "When you bake a pizza, you don't stand and stare at the oven. You set an alarm and do something else. A program that just stood and waited would be stuck: in a game, nothing would move and no button would work.\n\n`setTimeout` is that alarm. You give it a job to do, and how long to wait, in thousandths of a second. So 1000 is one second. The program doesn't stop there. It goes straight on to the next line.\n\nThe job is written `() => { }`. That's a function with no inputs, and its lines go in the braces.\n\n**Use it for** something that happens once, later: a message that disappears after 3 seconds, or an enemy that comes back after 5.\n\n**You don't need it** when one thing just comes after another. Lines already run in order.",
      "walk": "console.log(\"Oven on\");\nsetTimeout(() => {\n  console.log(\"Pizza ready\");\n}, 1000);\nconsole.log(\"Laying the table\");",
      "short": "`setTimeout(job, 1000)` does the job in one second. The lines after it don't wait.",
      "deeper": {
       "title": "Why did my alarm ring late?",
       "text": "JavaScript does **one thing at a time**. It has a list of jobs that are waiting, called a **queue**. It takes the first one, finishes it, and then takes the next.\n\nAn alarm doesn't break in. When its time is up, its job is put in the queue. If the program is busy just then, the job has to wait. So `setTimeout(job, 100)` really means \"not before 100 thousandths of a second\".\n\nThe program below sets an alarm for 100, then keeps itself busy for 500. `Date.now()` is a clock that counts in thousandths of a second. Guess when the alarm rings, then run it.\n\n**What can go wrong:** on a web page, tapping a button also puts a job in the queue. So one long loop makes the whole page freeze: buttons do nothing, and nothing moves. When a page hangs, this is often why. The fix is to cut the long job into small ones, so that others get a turn.\n\n**Find out:** change 100 to 0. Which line is printed first now? Then put the 100 back, and add a second alarm, set for 50, below the first. Which one rings first?\n\n**Look up next:** event loop.",
       "code": "const start = Date.now();\nsetTimeout(() => {\n  console.log(\"Alarm after\", Date.now() - start);\n}, 100);\n\nwhile (Date.now() - start < 500) {\n  // busy\n}\nconsole.log(\"Finished after\", Date.now() - start);\n"
      },
      "trace": [
       [
        1,
        [],
        "Oven on\n",
        ""
       ],
       [
        2,
        [],
        "",
        "Set the alarm. The job isn't done yet, only remembered."
       ],
       [
        5,
        [],
        "Laying the table\n",
        "Go straight on, without waiting."
       ],
       [
        3,
        [
         [
          "in",
          "job"
         ]
        ],
        "Pizza ready\n",
        "A second later the alarm rings, and now the job runs."
       ]
      ],
      "ask": [
       "why is my timer late",
       "why does the page freeze",
       "what is the event loop",
       "wait a second",
       "delay",
       "pause",
       "setTimeout",
       "sleep in javascript",
       "do something later"
      ]
     },
     {
      "kind": "learn",
      "title": "An alarm that keeps ringing",
      "text": "A clock on the screen has to change every second. You can't set a new alarm by hand for every second of the day.\n\n`setInterval` is an alarm that rings again and again. It gives you back a number for that alarm. Keep it in a box, because `clearInterval` needs it to switch the alarm off.\n\nThe job here is `() => { }`, a function with no inputs. It has braces because the job has more than one line.\n\n**Use it for** a countdown, moving things in a game many times a second, or checking a sensor every minute.\n\n**Use `setTimeout` instead** if it should happen only once. And always plan how it stops, or it goes on for ever.",
      "walk": "let left = 2;\nconst timer = setInterval(() => {\n  console.log(left);\n  left--;\n  if (left === 0) {\n    clearInterval(timer);\n  }\n}, 1000);\nconsole.log(\"Started\");",
      "short": "`const timer = setInterval(job, 1000)` repeats a job every second. `clearInterval(timer)` stops it.",
      "trace": [
       [
        1,
        [
         [
          "left",
          "2"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "left",
          "2"
         ],
         [
          "timer",
          "1"
         ]
        ],
        "",
        "Set the alarm. Nothing rings yet."
       ],
       [
        9,
        [
         [
          "left",
          "2"
         ],
         [
          "timer",
          "1"
         ]
        ],
        "Started\n",
        "Go straight on."
       ],
       [
        3,
        [
         [
          "in",
          "job"
         ],
         [
          "left",
          "2"
         ],
         [
          "timer",
          "1"
         ]
        ],
        "2\n",
        "It rings. Do the job: show the number."
       ],
       [
        4,
        [
         [
          "in",
          "job"
         ],
         [
          "left",
          "1"
         ],
         [
          "timer",
          "1"
         ]
        ],
        "",
        "left goes from 2 to 1."
       ],
       [
        5,
        [
         [
          "in",
          "job"
         ],
         [
          "left",
          "1"
         ],
         [
          "timer",
          "1"
         ]
        ],
        "",
        "Is it 0? Not yet, so it will ring again."
       ],
       [
        3,
        [
         [
          "in",
          "job"
         ],
         [
          "left",
          "1"
         ],
         [
          "timer",
          "1"
         ]
        ],
        "1\n",
        "It rings. Do the job: show the number."
       ],
       [
        4,
        [
         [
          "in",
          "job"
         ],
         [
          "left",
          "0"
         ],
         [
          "timer",
          "1"
         ]
        ],
        "",
        "left goes from 1 to 0."
       ],
       [
        5,
        [
         [
          "in",
          "job"
         ],
         [
          "left",
          "0"
         ],
         [
          "timer",
          "1"
         ]
        ],
        "",
        "Is it 0? Yes."
       ],
       [
        6,
        [
         [
          "in",
          "job"
         ],
         [
          "left",
          "0"
         ],
         [
          "timer",
          "1"
         ]
        ],
        "",
        "Switch the alarm off, or it would ring for ever."
       ]
      ],
      "ask": [
       "setInterval",
       "do something every second",
       "stop a timer",
       "countdown",
       "clock",
       "animation"
      ]
     }
    ]
   },
   {
    "id": "errors",
    "title": "Errors",
    "glyph": "try { } catch { }",
    "blurb": "Read them, fix them, catch them",
    "steps": [
     {
      "kind": "code",
      "title": "Read the message",
      "id": "errors-1",
      "text": "An error message isn't telling you off. It tells you where to look, so you don't have to search the whole program. When JavaScript can't go on, it stops and shows a message with the line number. Two you'll see often:\n\n- `Can't find variable: x` means there's no box called x. Check the spelling. Some computers say `x is not defined` instead\n- `x.y is not a function` means x can't do a job called y. Text can do `toUpperCase()`, but a number can't\n\nThis program has three mistakes. Run it, read the message, fix that line, and run it again.\n\nWhen it's right, it prints the robot's name and then `50`.",
      "code": "const name = \"Bolt\";\nlet battery = 50;\n\nconsole.log(nmae);\nname = \"Zip\";\nconsole.log(battery.toUppercase());\n",
      "check": "need(lines.length === 2, \"I want two lines: the name, then the battery.\");\nneed(lines[0] === \"Zip\" || lines[0] === \"Bolt\", `The first line should be the name. I got ${lines[0]}.`);\nneed(lines[1] === \"50\", `The second line should be 50. I got ${lines[1]}.`);",
      "solution": "let name = \"Bolt\";\nlet battery = 50;\n\nconsole.log(name);\nname = \"Zip\";\nconsole.log(battery);",
      "hints": [
       "One is a spelling mistake. One changes a `const`. One does something to a number that only text can do.",
       "For the last one, just print `battery`."
      ]
     },
     {
      "kind": "predict",
      "title": "The quiet kind",
      "id": "errors-2",
      "text": "Some mistakes give no error, and those are the hardest to find: everything seems fine, and the robot just does the wrong thing. A name that isn't in an object gives `undefined`, and `undefined` is never less than or more than a number. `undefined < 20` is false, and `undefined > 20` is false too.\n\nRead every letter.",
      "code": "const bot = { battery: 80 };\nif (bot.batery < 20) {\n  console.log(\"charge\");\n} else {\n  console.log(\"fine\");\n}\n",
      "options": [
       "charge",
       "fine",
       "undefined",
       "Error"
      ],
      "why": "`batery` is spelled wrong, so it's `undefined`. JavaScript doesn't complain, and the robot never charges. TypeScript was invented to catch mistakes like this.",
      "answer": 1
     },
     {
      "kind": "code",
      "title": "Catch it",
      "id": "errors-3",
      "text": "`try` and `catch` work like Python's `try` and `except`. You can make your own error with `throw new Error(\"message\")`.\n\nRun it. Then ask for 150 fuel and see where it goes.",
      "code": "function burn(fuel) {\n  if (fuel > 100) {\n    throw new Error(\"Tank only holds 100\");\n  }\n  return 100 - fuel;\n}\n\ntry {\n  console.log(\"Left:\", burn(30));\n  console.log(\"All good\");\n} catch (e) {\n  console.log(\"Problem:\", e.message);\n}\n"
     },
     {
      "kind": "code",
      "title": "Final challenge: safe divide",
      "id": "errors-4",
      "text": "In JavaScript, `10 / 0` gives no error. It gives `Infinity`, and the program carries on with a number that makes no sense. You'll stop that. Write `share(total, robots)` that returns how much each robot gets. If `robots` is 0, throw an error with the message `No robots`.\n\nThen call `share(10, 0)` inside a `try`, and print the message in the `catch`. The step before has the pattern: `throw` goes in the function, and `try` goes around the call.",
      "code": "function share(total, robots) {\n  return total / robots;\n}\n\nconsole.log(share(10, 0));\n",
      "check": "const f = fn(\"share\");\nneed(call(f, 10, 4) === 2.5, \"share(10, 4) should return 2.5.\");\nneed(call(() => { try { f(10, 0); } catch (e) { return e.message; } return null; }) === \"No robots\", \"share(10, 0) should throw an error that says No robots.\");\nneed(has(\"TryStatement\"), \"Call share(10, 0) inside a try, with a catch after it.\");\nneed(lines.some(l => l.includes(\"No robots\")), \"In the catch, print e.message.\");",
      "solution": "function share(total, robots) {\n  if (robots === 0) {\n    throw new Error(\"No robots\");\n  }\n  return total / robots;\n}\n\ntry {\n  console.log(share(10, 0));\n} catch (e) {\n  console.log(e.message);\n}",
      "hints": [
       "`throw new Error(\"No robots\");` goes inside an `if` at the top of the function.",
       "In the `catch (e)`, the message is `e.message`."
      ]
     }
    ],
    "flow": [
     1,
     2,
     "L1",
     3,
     4
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "A safety net",
      "text": "A weather app asks for today's weather, but the Wi-Fi is off. That's not a mistake in the code. The app should say \"No internet\" and carry on.\n\nWhen JavaScript can't go on, it **throws** an error, like a juggler dropping a ball. `try` and `catch` hold out a net. If anything in the `try` part throws, JavaScript jumps straight to the `catch` part, and the program carries on after it. The error lands in the box in the brackets, and `e.message` says what went wrong.\n\nYou can throw one yourself, too. A clear error is better than a wrong answer that nobody notices.\n\n**Use it for** things you can't control, like the internet or a file that may be missing.\n\n**Use an `if` instead** to check what people type. `Number(\"abc\")` throws nothing. It quietly gives `NaN`, so there's nothing to catch. Ask `if (Number.isNaN(n))` to find out.\n\n**Don't use it** to hide your own mistakes. If a name is misspelled, you want to see the line.",
      "walk": "const fuel = 150;\ntry {\n  if (fuel > 100) {\n    throw new Error(\"Too much\");\n  }\n  console.log(\"Filled up\");\n} catch (e) {\n  console.log(\"Problem:\", e.message);\n}\nconsole.log(\"Still running\");",
      "short": "Put risky lines in `try { }` and say what to do about trouble in `catch (e) { }`.",
      "trace": [
       [
        1,
        [
         [
          "fuel",
          "150"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "fuel",
          "150"
         ]
        ],
        "",
        "Start trying. If something goes wrong in here, the net is ready."
       ],
       [
        3,
        [
         [
          "fuel",
          "150"
         ]
        ],
        "",
        "150 is more than 100."
       ],
       [
        4,
        [
         [
          "fuel",
          "150"
         ]
        ],
        "",
        "Throw an error. The rest of the try part is skipped."
       ],
       [
        8,
        [
         [
          "fuel",
          "150"
         ],
         [
          "e",
          "Error: Too much"
         ]
        ],
        "Problem: Too much\n",
        "It lands here. The message is what we wrote."
       ],
       [
        10,
        [
         [
          "fuel",
          "150"
         ]
        ],
        "Still running\n",
        "The program didn't stop."
       ]
      ],
      "ask": [
       "what does try do",
       "catch an error",
       "stop it crashing",
       "throw an error"
      ]
     }
    ]
   },
   {
    "id": "classes",
    "title": "Classes",
    "glyph": "class Robot { }",
    "blurb": "Build your own kind of thing",
    "steps": [
     {
      "kind": "code",
      "title": "A blueprint",
      "id": "classes-1",
      "text": "A **class** is a blueprint for objects. `constructor` runs when you make one, like `__init__` in Python. `this` is like `self`, but you don't list it as an input.\n\nYou need the word `new` to make one. Run it, then make a third robot.",
      "code": "class Robot {\n  constructor(name, battery) {\n    this.name = name;\n    this.battery = battery;\n  }\n\n  drive(distance) {\n    this.battery -= distance;\n    console.log(`${this.name} drove ${distance}, battery ${this.battery}`);\n  }\n}\n\nconst ash = new Robot(\"Ash\", 100);\nconst bit = new Robot(\"Bit\", 50);\n\nash.drive(30);\nbit.drive(10);\nash.drive(5);\n"
     },
     {
      "kind": "code",
      "title": "Add a method",
      "id": "classes-2",
      "text": "Give `Robot` a `charge(amount)` method. It adds to the battery, but the battery can never go above 100.",
      "code": "class Robot {\n  constructor(name, battery) {\n    this.name = name;\n    this.battery = battery;\n  }\n}\n\nconst bot = new Robot(\"Ash\", 70);\nbot.charge(20);\nconsole.log(bot.battery);\n",
      "check": "const b = call(fn(\"Robot\"), \"T\", 70);\ncall(method(b, \"charge\"), 20);\nneed(b.battery === 90, `70 and a charge of 20 should give 90, not ${b.battery}.`);\ncall(method(b, \"charge\"), 50);\nneed(b.battery === 100, `It should stop at 100, not ${b.battery}.`);",
      "solution": "class Robot {\n  constructor(name, battery) {\n    this.name = name;\n    this.battery = battery;\n  }\n\n  charge(amount) {\n    this.battery = Math.min(100, this.battery + amount);\n  }\n}\n\nconst bot = new Robot(\"Ash\", 70);\nbot.charge(20);\nconsole.log(bot.battery);",
      "hints": [
       "A method goes inside the class, without the word function: `charge(amount) { ... }`",
       "Use `this.battery`, not just `battery`. `Math.min(100, x)` never goes above 100."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: a motor class",
      "id": "classes-3",
      "text": "A robot has a left motor, a right motor and maybe an arm. With a class, you write the rules once and all of them follow them. Write a class `Motor` that works like a real one:\n\n- `new Motor(\"left\")` starts with `power` 0\n- `set(power)` changes the power, kept between -100 and 100\n- `stop()` sets it to 0\n- `status()` **returns** text like `left: 40`",
      "code": "class Motor {\n  constructor(name) {\n    this.name = name;\n  }\n}\n\nconst m = new Motor(\"left\");\nconsole.log(m);\n",
      "check": "const m = call(fn(\"Motor\"), \"left\");\nneed(m.power === 0, \"A new motor should have power 0. Set this.power = 0; in the constructor.\");\ncall(method(m, \"set\"), 40);\nconst s = call(method(m, \"status\"));\nneed(s !== undefined, \"status() gives nothing back. Use return, not console.log.\");\nneed(s === \"left: 40\", `status() should return left: 40. I got ${show(s)}.`);\nconst arm = call(fn(\"Motor\"), \"arm\");\nneed(call(method(arm, \"status\")) === \"arm: 0\", `For a new motor called arm, status() should return arm: 0. I got ${show(call(method(arm, \"status\")))}.`);\ncall(method(m, \"set\"), 500); need(m.power === 100, \"set(500) should give power 100.\");\ncall(method(m, \"set\"), -500); need(m.power === -100, \"set(-500) should give power -100.\");\ncall(method(m, \"stop\")); need(m.power === 0, \"stop() should set power to 0.\");",
      "solution": "class Motor {\n  constructor(name) {\n    this.name = name;\n    this.power = 0;\n  }\n\n  set(power) {\n    this.power = Math.max(-100, Math.min(100, power));\n  }\n\n  stop() {\n    this.power = 0;\n  }\n\n  status() {\n    return `${this.name}: ${this.power}`;\n  }\n}\n\nconst m = new Motor(\"left\");\nm.set(40);\nconsole.log(m.status());",
      "hints": [
       "Put `this.` in front of every stored value.",
       "You wrote `clamp` in Functions. The same idea works in `set`."
      ]
     }
    ],
    "flow": [
     "L1",
     1,
     2,
     3
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "A plan for making things",
      "text": "A game has 20 robots. Each one has a battery, and each one can drive. You could write 20 objects by hand, but if you forget the battery in one of them, that robot breaks the game.\n\nA **class** is like the plan for a robot. You can build as many robots from it as you like, and every one has all its parts. The word `new` builds one.\n\n`constructor` runs once, while the robot is being built. `this` means \"the robot I'm working on now\". So `this.battery` is that robot's own battery, not anybody else's.\n\n**Use it for** many things of the same kind that each remember something **and** can do something, like the enemies in a game.\n\n**You don't need it** for one thing, or for things that only hold facts. A plain object is simpler.",
      "walk": "class Robot {\n  constructor(name) {\n    this.name = name;\n    this.battery = 100;\n  }\n  drive() {\n    this.battery = this.battery - 10;\n  }\n}\nconst ash = new Robot(\"Ash\");\nconst bit = new Robot(\"Bit\");\nash.drive();\nconsole.log(ash.battery, bit.battery);",
      "short": "`class` is the plan and `new` builds one. Inside, `this.name` means \"my own name\".",
      "trace": [
       [
        10,
        [],
        "",
        "Build a robot. This starts the constructor."
       ],
       [
        3,
        [
         [
          "in",
          "constructor"
         ],
         [
          "name",
          "\"Ash\""
         ],
         [
          "this",
          "Robot {name: \"Ash\"}"
         ]
        ],
        "",
        "Write the name on this robot."
       ],
       [
        4,
        [
         [
          "in",
          "constructor"
         ],
         [
          "name",
          "\"Ash\""
         ],
         [
          "this",
          "Robot {name: \"Ash\", battery: 100}"
         ]
        ],
        "",
        "Give this robot a full battery."
       ],
       [
        10,
        [
         [
          "ash",
          "Robot {name: \"Ash\", battery: 100}"
         ]
        ],
        "",
        "The finished robot goes into the box ash."
       ],
       [
        11,
        [
         [
          "ash",
          "Robot {name: \"Ash\", battery: 100}"
         ]
        ],
        "",
        "Build another one from the same plan."
       ],
       [
        3,
        [
         [
          "in",
          "constructor"
         ],
         [
          "name",
          "\"Bit\""
         ],
         [
          "this",
          "Robot {name: \"Bit\"}"
         ]
        ],
        "",
        "Write the name on this robot."
       ],
       [
        4,
        [
         [
          "in",
          "constructor"
         ],
         [
          "name",
          "\"Bit\""
         ],
         [
          "this",
          "Robot {name: \"Bit\", battery: 100}"
         ]
        ],
        "",
        "Give this robot a full battery."
       ],
       [
        11,
        [
         [
          "ash",
          "Robot {name: \"Ash\", battery: 100}"
         ],
         [
          "bit",
          "Robot {name: \"Bit\", battery: 100}"
         ]
        ],
        "",
        "Now there are two robots."
       ],
       [
        12,
        [
         [
          "ash",
          "Robot {name: \"Ash\", battery: 100}"
         ],
         [
          "bit",
          "Robot {name: \"Bit\", battery: 100}"
         ]
        ],
        "",
        "Ask ash to drive."
       ],
       [
        7,
        [
         [
          "in",
          "drive"
         ],
         [
          "this",
          "Robot {name: \"Ash\", battery: 90}"
         ]
        ],
        "",
        "this is ash, so ash's battery goes down."
       ],
       [
        12,
        [
         [
          "ash",
          "Robot {name: \"Ash\", battery: 90}"
         ],
         [
          "bit",
          "Robot {name: \"Bit\", battery: 100}"
         ]
        ],
        "",
        "Only ash used battery."
       ],
       [
        13,
        [
         [
          "ash",
          "Robot {name: \"Ash\", battery: 90}"
         ],
         [
          "bit",
          "Robot {name: \"Bit\", battery: 100}"
         ]
        ],
        "90 100\n",
        "Each robot has its own battery."
       ]
      ],
      "ask": [
       "what is a class",
       "what does new do",
       "what is this",
       "constructor",
       "method",
       "what is self in javascript"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "projects",
  "title": "Projects",
  "blurb": "Build something whole, one piece at a time. Each piece starts with the code from the last one.",
  "topics": [
   {
    "id": "guess",
    "title": "Guess the number",
    "glyph": "too high!",
    "blurb": "A game against the computer",
    "steps": [
     {
      "kind": "code",
      "title": "Piece 1: one guess",
      "id": "guess-1",
      "text": "`Math.random()` gives a decimal from 0 up to 1. The first line turns it into a whole number from 1 to 100.\n\nAsk for one guess and print `Too low`, `Too high` or `Got it`.",
      "code": "const secret = Math.floor(Math.random() * 100) + 1;\n",
      "check": "const play = g => {\n  const r = runSrc(src + '\\nconsole.log(\"SECRET\", secret);', g);\n  need(!r.error && !r.waiting, \"It crashed or asked again when I made one guess.\");\n  return [r.out, r.out.split(\"SECRET \")[1].trim()];\n};\nconst [low, s] = play(\"0\");\nneed(/too low/i.test(low), \"I guessed 0 and wanted Too low.\");\nneed(/too high/i.test(play(\"101\")[0]), \"I guessed 101 and wanted Too high.\");\nneed(/got it/i.test(play(s)[0]), \"I guessed the right number and wanted Got it.\");",
      "solution": "const secret = Math.floor(Math.random() * 100) + 1;\n\nconst guess = Number(prompt(\"Your guess: \"));\nif (guess < secret) {\n  console.log(\"Too low\");\n} else if (guess > secret) {\n  console.log(\"Too high\");\n} else {\n  console.log(\"Got it\");\n}",
      "hints": [
       "Turn the guess into a number with `Number(prompt(\"Your guess: \"))`."
      ]
     },
     {
      "kind": "code",
      "title": "Piece 2: keep guessing",
      "id": "guess-2",
      "text": "Put the guessing in a loop that ends when they get it right. Count the tries, and at the end print something like `Got it in 5 tries`.",
      "carry": true,
      "check": "const r = runSrc(\"Math.random = () => 0.495;\\n\" + src, \"10\", \"90\", \"50\");\nneed(!r.error && !r.waiting, \"With secret number 50, I guessed 10, 90, 50 and it crashed or kept asking.\");\nneed(/too low/i.test(r.out) && /too high/i.test(r.out), \"It should still say Too low and Too high.\");\nneed(/\\b3\\b/.test(r.lines[r.lines.length - 1]), `That took 3 tries, so the last line should say so. I got: ${r.lines[r.lines.length - 1]}`);",
      "solution": "const secret = Math.floor(Math.random() * 100) + 1;\nlet tries = 0;\n\nwhile (true) {\n  const guess = Number(prompt(\"Your guess: \"));\n  tries++;\n  if (guess < secret) {\n    console.log(\"Too low\");\n  } else if (guess > secret) {\n    console.log(\"Too high\");\n  } else {\n    console.log(`Got it in ${tries} tries`);\n    break;\n  }\n}",
      "hints": [
       "`while (true) {` with a `break;` when the guess is right."
      ],
      "code": "const secret = Math.floor(Math.random() * 100) + 1;\n\nconst guess = Number(prompt(\"Your guess: \"));\nif (guess < secret) {\n  console.log(\"Too low\");\n} else if (guess > secret) {\n  console.log(\"Too high\");\n} else {\n  console.log(\"Got it\");\n}\n"
     },
     {
      "kind": "code",
      "title": "Piece 3: hot and cold",
      "id": "guess-3",
      "text": "Make the hints better. When a guess is wrong, also print `Hot` if it's 5 or less away, and `Cold` if it isn't.\n\n`Math.abs(x)` takes away a minus sign, so it gives the distance either way: `Math.abs(45 - 50)` is 5, and so is `Math.abs(55 - 50)`.",
      "carry": true,
      "check": "const r = runSrc(\"Math.random = () => 0.495;\\n\" + src, \"10\", \"55\", \"45\", \"56\", \"50\");\nneed(!r.error && !r.waiting, \"With secret number 50, I guessed 10, 55, 45, 56, 50 and it crashed or kept asking.\");\nconst temps = (r.out.match(/\\b(hot|cold)\\b/gi) || []).map(x => x[0].toUpperCase() + x.slice(1).toLowerCase());\nneed(same(temps, [\"Cold\", \"Hot\", \"Hot\", \"Cold\"]), `The secret was 50 and I guessed 10, 55, 45, 56. I want Cold, Hot, Hot, Cold. I got ${temps.join(\", \") || \"none\"}.`);\nneed(/got it/i.test(r.out), \"It should still say Got it at the end.\");",
      "solution": "const secret = Math.floor(Math.random() * 100) + 1;\nlet tries = 0;\n\nwhile (true) {\n  const guess = Number(prompt(\"Your guess: \"));\n  tries++;\n  if (guess === secret) {\n    console.log(`Got it in ${tries} tries`);\n    break;\n  }\n  if (guess < secret) {\n    console.log(\"Too low\");\n  } else {\n    console.log(\"Too high\");\n  }\n  if (Math.abs(guess - secret) <= 5) {\n    console.log(\"Hot\");\n  } else {\n    console.log(\"Cold\");\n  }\n}",
      "hints": [
       "`Math.abs(guess - secret) <= 5` is true when you're close.",
       "Check it only when `guess !== secret`."
      ],
      "code": "const secret = Math.floor(Math.random() * 100) + 1;\nlet tries = 0;\n\nwhile (true) {\n  const guess = Number(prompt(\"Your guess: \"));\n  tries++;\n  if (guess < secret) {\n    console.log(\"Too low\");\n  } else if (guess > secret) {\n    console.log(\"Too high\");\n  } else {\n    console.log(`Got it in ${tries} tries`);\n    break;\n  }\n}\n"
     }
    ],
    "flow": [
     "L1",
     1,
     2,
     3
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "Picking a secret number",
      "text": "If the secret number were always 43, you'd play this game once. Computers do exactly what they're told, so they need a special order to pick something you can't know before.\n\n`Math.random()` gives a decimal from 0 up to, but not including, 1. That's not much use for a guessing game, so we stretch it. Times 100 makes it 0 to 99 and a bit. `Math.floor` cuts off the bit. Plus 1 makes it 1 to 100.\n\n**Use it for** dice, shuffling cards, or an enemy that doesn't always do the same.\n\n**Don't use it for** passwords and secret codes. An expert can work out what comes next. There are safer ways for that.\n\nIn the program below, `r` is one number that `Math.random()` could have given.",
      "walk": "const r = 0.425;\nconst big = r * 100;\nconst whole = Math.floor(big);\nconst secret = whole + 1;\nconst guess = 50;\nif (guess > secret) {\n  console.log(\"Too high\");\n}",
      "short": "`Math.floor(Math.random() * 100) + 1` picks a whole number from 1 to 100.",
      "trace": [
       [
        1,
        [
         [
          "r",
          "0.425"
         ]
        ],
        "",
        "In the game, this would be Math.random()."
       ],
       [
        2,
        [
         [
          "r",
          "0.425"
         ],
         [
          "big",
          "42.5"
         ]
        ],
        "",
        "Stretch it."
       ],
       [
        3,
        [
         [
          "r",
          "0.425"
         ],
         [
          "big",
          "42.5"
         ],
         [
          "whole",
          "42"
         ]
        ],
        "",
        "Cut off anything after the dot."
       ],
       [
        4,
        [
         [
          "r",
          "0.425"
         ],
         [
          "big",
          "42.5"
         ],
         [
          "whole",
          "42"
         ],
         [
          "secret",
          "43"
         ]
        ],
        "",
        "Now it can be 1 to 100, not 0 to 99."
       ],
       [
        5,
        [
         [
          "r",
          "0.425"
         ],
         [
          "big",
          "42.5"
         ],
         [
          "whole",
          "42"
         ],
         [
          "secret",
          "43"
         ],
         [
          "guess",
          "50"
         ]
        ],
        "",
        ""
       ],
       [
        6,
        [
         [
          "r",
          "0.425"
         ],
         [
          "big",
          "42.5"
         ],
         [
          "whole",
          "42"
         ],
         [
          "secret",
          "43"
         ],
         [
          "guess",
          "50"
         ]
        ],
        "",
        "50 is more than 43."
       ],
       [
        7,
        [
         [
          "r",
          "0.425"
         ],
         [
          "big",
          "42.5"
         ],
         [
          "whole",
          "42"
         ],
         [
          "secret",
          "43"
         ],
         [
          "guess",
          "50"
         ]
        ],
        "Too high\n",
        ""
       ]
      ],
      "ask": [
       "random number",
       "roll a dice",
       "Math.random",
       "guess the number game",
       "pick a random thing",
       "make a game",
       "flip a coin"
      ]
     }
    ]
   },
   {
    "id": "language",
    "title": "Your own robot language",
    "glyph": "\"F3 L F2\"",
    "blurb": "Write a program that reads programs",
    "steps": [
     {
      "kind": "code",
      "title": "Piece 1: one command",
      "id": "language-1",
      "text": "Real machines have tiny languages too: a 3D printer reads lines like `G1 X10`, which means \"move to 10\". You're going to invent one to drive the robot. `\"F3\"` means forward 3, `\"L\"` means left and `\"R\"` means right.\n\nWrite `run(command)` that does one of those. For text, `command[0]` is the first letter, and `command.slice(1)` is everything after it.",
      "world": "#######\n#>....#\n#####.#\n#####G#\n#######",
      "code": "function run(command) {\n  const letter = command[0];\n  const amount = Number(command.slice(1));\n  if (letter === \"F\") {\n    robot.forward(1);\n  }\n}\n\nrun(\"F4\");\nrun(\"R\");\nrun(\"F2\");\n",
      "check": "need(world.atGoal, \"Not at the flag yet.\");\nconst w = runWorld(\"#####\\n#G..#\\n###.#\\n#>..#\\n#####\", 'run(\"F2\"); run(\"L\"); run(\"F2\"); run(\"L\"); run(\"F2\");');\nneed(!w.error && w.world.atGoal, \"It works here, but F2 L F2 L F2 went wrong in another room.\");",
      "solution": "function run(command) {\n  const letter = command[0];\n  const amount = Number(command.slice(1));\n  if (letter === \"F\") {\n    robot.forward(amount);\n  } else if (letter === \"L\") {\n    robot.left();\n  } else if (letter === \"R\") {\n    robot.right();\n  }\n}\n\nrun(\"F4\");\nrun(\"R\");\nrun(\"F2\");",
      "hints": [
       "`F` should use `amount`. Then add an `else if` for `L` and one for `R`."
      ]
     },
     {
      "kind": "code",
      "title": "Piece 2: whole programs",
      "id": "language-2",
      "text": "Write `runAll(program)` that runs a whole line, like `\"F4 R F2\"`. `program.split(\" \")` gives a list of the parts.\n\nThen drive to the flag with **one** call to `runAll`. Take out the old `run(...)` calls first.",
      "carry": true,
      "world": "########\n#>...###\n####.###\n####...#\n######.#\n#G.....#\n########",
      "check": "fn(\"runAll\");\nneed(world.atGoal, \"Not at the flag yet.\");\nconst w = runWorld(\"####\\n#>.#\\n##.#\\n##G#\\n####\", 'runAll(\"F1 R F2\");');\nneed(!w.error && w.world.atGoal, 'runAll(\"F1 R F2\") went wrong in another room.');",
      "solution": "function run(command) {\n  const letter = command[0];\n  const amount = Number(command.slice(1));\n  if (letter === \"F\") {\n    robot.forward(amount);\n  } else if (letter === \"L\") {\n    robot.left();\n  } else if (letter === \"R\") {\n    robot.right();\n  }\n}\n\nfunction runAll(program) {\n  for (const command of program.split(\" \")) {\n    run(command);\n  }\n}\n\nrunAll(\"F3 R F2 L F2 R F2 R F5\");",
      "hints": [
       "`for (const command of program.split(\" \")) {`",
       "The route is forward 3, right, forward 2, left, forward 2, right, forward 2, right, forward 5."
      ],
      "code": "function run(command) {\n  const letter = command[0];\n  const amount = Number(command.slice(1));\n  if (letter === \"F\") {\n    robot.forward(amount);\n  } else if (letter === \"L\") {\n    robot.left();\n  } else if (letter === \"R\") {\n    robot.right();\n  }\n}\n\nrun(\"F4\");\nrun(\"R\");\nrun(\"F2\");\n"
     },
     {
      "kind": "code",
      "title": "Piece 3: helpful mistakes",
      "id": "language-3",
      "text": "Good languages explain mistakes. When `run` gets a letter it doesn't know, it should `throw new Error(\"I don't know X9\")`, with the real command in the message.\n\nAlso let people type small letters, so `f3` works too.",
      "carry": true,
      "world": "########\n#>...###\n####.###\n####...#\n######.#\n#G.....#\n########",
      "check": "need(world.atGoal, \"The robot should still reach the flag.\");\nconst w = runWorld(\"####\\n#>.#\\n##.#\\n##G#\\n####\", 'runAll(\"f1 r f2\");');\nneed(!w.error && w.world.atGoal, 'runAll(\"f1 r f2\") should work with small letters.');\nconst x = runWorld(\"####\\n#>.#\\n####\", 'try { run(\"X9\"); console.log(\"nothing happened\"); } catch (e) { console.log(e.message); }');\nneed(/don['’]t know X9/i.test(x.out), `run(\"X9\") should throw an error that says I don't know X9. I got: ${x.out.trim()}`);",
      "solution": "function run(command) {\n  const letter = command[0].toUpperCase();\n  const amount = Number(command.slice(1));\n  if (letter === \"F\") {\n    robot.forward(amount);\n  } else if (letter === \"L\") {\n    robot.left();\n  } else if (letter === \"R\") {\n    robot.right();\n  } else {\n    throw new Error(`I don't know ${command}`);\n  }\n}\n\nfunction runAll(program) {\n  for (const command of program.split(\" \")) {\n    run(command);\n  }\n}\n\nrunAll(\"F3 R F2 L F2 R F2 R F5\");",
      "hints": [
       "`command[0].toUpperCase()` makes the letter a capital.",
       "Add an `else` at the end of `run` with the `throw` in it."
      ],
      "code": "function run(command) {\n  const letter = command[0];\n  const amount = Number(command.slice(1));\n  if (letter === \"F\") {\n    robot.forward(amount);\n  } else if (letter === \"L\") {\n    robot.left();\n  } else if (letter === \"R\") {\n    robot.right();\n  }\n}\n\nfunction runAll(program) {\n  for (const command of program.split(\" \")) {\n    run(command);\n  }\n}\n\nrunAll(\"F3 R F2 L F2 R F2 R F5\");\n"
     }
    ],
    "flow": [
     "L1",
     1,
     2,
     3
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "Taking text apart",
      "text": "Someone types `F3 L`. For you, that's two orders. For the computer it's one piece of text, and it can't follow it until it's been cut into parts. JavaScript has to do the same with every program you write.\n\nText is like a row of letters with numbered places, and the count starts at 0. So `command[0]` is the first letter. `command.slice(1)` is everything from place 1 to the end. `split(\" \")` cuts a long text at every space and gives you a list of the parts.\n\n**Use it for** the words in a search box, or a line from a file, like `Mira 12 Pune`.\n\n**You don't need it** if you can ask for each thing in its own question. Then nothing has to be cut.",
      "walk": "const program = \"F3 L\";\nconst parts = program.split(\" \");\nconst command = parts[0];\nconst letter = command[0];\nconst amount = Number(command.slice(1));\nconsole.log(letter, amount);",
      "short": "`text[0]` is the first letter, `text.slice(1)` is the rest, and `text.split(\" \")` makes a list of words.",
      "trace": [
       [
        1,
        [
         [
          "program",
          "\"F3 L\""
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "program",
          "\"F3 L\""
         ],
         [
          "parts",
          "[\"F3\", \"L\"]"
         ]
        ],
        "",
        "Cut at the space. Now it's a list with two parts."
       ],
       [
        3,
        [
         [
          "program",
          "\"F3 L\""
         ],
         [
          "parts",
          "[\"F3\", \"L\"]"
         ],
         [
          "command",
          "\"F3\""
         ]
        ],
        "",
        "Take the first part."
       ],
       [
        4,
        [
         [
          "program",
          "\"F3 L\""
         ],
         [
          "parts",
          "[\"F3\", \"L\"]"
         ],
         [
          "command",
          "\"F3\""
         ],
         [
          "letter",
          "\"F\""
         ]
        ],
        "",
        "The first letter says what to do."
       ],
       [
        5,
        [
         [
          "program",
          "\"F3 L\""
         ],
         [
          "parts",
          "[\"F3\", \"L\"]"
         ],
         [
          "command",
          "\"F3\""
         ],
         [
          "letter",
          "\"F\""
         ],
         [
          "amount",
          "3"
         ]
        ],
        "",
        "The rest says how far. It's text, so turn it into a number."
       ],
       [
        6,
        [
         [
          "program",
          "\"F3 L\""
         ],
         [
          "parts",
          "[\"F3\", \"L\"]"
         ],
         [
          "command",
          "\"F3\""
         ],
         [
          "letter",
          "\"F\""
         ],
         [
          "amount",
          "3"
         ]
        ],
        "F 3\n",
        ""
       ]
      ],
      "ask": [
       "first letter",
       "cut text",
       "split text into words",
       "slice",
       "get part of a word",
       "reverse a word"
      ]
     }
    ]
   }
  ]
 }
];
(window.ASKS ??= {})["javascript"] = {
 "errors": [
  [
   "\\b(\\w{1,40}) is not defined",
   "vars",
   "Boxes with names",
   "JavaScript doesn't know the name $1. Check the spelling and the capital letters. If it's text, it needs quotes. If it's a variable, make it first with let or const."
  ],
  [
   "Can't find variable: (\\w+)",
   "vars",
   "Boxes with names",
   "JavaScript doesn't know the name $1. Check the spelling and the capital letters. If it's text, it needs quotes. If it's a variable, make it first with let or const."
  ],
  [
   "before initialization|uninitialized variable",
   "vars",
   "Boxes with names",
   "This name is used before the line that makes it. Move that line up."
  ],
  [
   "constant variable|readonly property|read only property|read-only|const can't be given",
   "vars",
   "Boxes with names",
   "A const can't be given a new value. Use let if it needs to change."
  ],
  [
   "already been declared|duplicate variable",
   "vars",
   "Boxes with names",
   "This variable is made twice. Write let or const only the first time."
  ],
  [
   "of undefined|of null|undefined is not an object|null is not an object",
   "objects",
   "One thing, many facts",
   "The thing before the dot or bracket is empty (undefined or null). Print it to see where it went missing."
  ],
  [
   "not iterable|Symbol\\.iterator|spread syntax|\\(near '\\.\\.\\.",
   "arrays",
   "One at a time",
   "for...of needs a list or text. For an object, use Object.keys() or Object.entries()."
  ],
  [
   "is not a function",
   "funcs",
   "Teach it a new word",
   "There's no function with this name here. Check the spelling after the dot and the capital letters, or write the function first."
  ],
  [
   "without 'new'|without `new`|class constructor",
   "classes",
   "A plan for making things",
   "To make one from a class, put new in front."
  ],
  [
   "call stack size|kept calling itself",
   "funcs",
   "Teach it a new word",
   "A function kept calling itself and never stopped. It needs an if that ends it."
  ],
  [
   "never ends|went on and on",
   "while",
   "Keep going while it's true",
   "The program kept running for a long time, so it was stopped. Something inside the loop has to change, so that its question can become false."
  ],
  [
   "bumped into|crashed into",
   "sensors",
   "Look, then move",
   "The robot drove into something. Let it look before each step, with robot.distance() in the loop's question."
  ],
  [
   "await is only valid|await only works",
   "timers",
   "Set an alarm and carry on",
   "await only works inside an async function. To do something later, use setTimeout."
  ],
  [
   "missing \\) after|Unexpected end|Unexpected token|Unexpected identifier|Invalid or unexpected|Unexpected string|SyntaxError",
   "log",
   "Showing things",
   "JavaScript couldn't read the line. Look for a missing bracket, quote, comma or brace, on that line or the one above it."
  ],
  [
   "ReferenceError",
   "vars",
   "Boxes with names",
   "JavaScript doesn't know a name in this line. Check the spelling and the capital letters."
  ],
  [
   "TypeError",
   "text",
   "Filling in the gaps",
   "Something here is the wrong kind of value for the job. Print it to see what it really is."
  ]
 ],
 "try": [
  "How do I repeat something?",
  "How do I ask a question?",
  "Why does it say NaN?",
  "How do I pick a random number?"
 ],
 "unknown": [
  "errors",
  "A safety net"
 ]
};
