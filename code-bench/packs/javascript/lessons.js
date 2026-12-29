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
    }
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
      "text": "In Python you just write `speed = 50`. In JavaScript you say `let` or `const` the first time.\n\n- `let` makes a variable that can change\n- `const` makes one that always keeps its value\n\nRun it. Then try to change `name` on a new line, and read what JavaScript says.",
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
      "text": "This should swap the two motor speeds, but both end up the same. Fix it.",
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
    }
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
      "text": "Sensors give messy numbers. `value.toFixed(1)` gives text with one digit after the dot.\n\nMake it print `Distance: 23.46 cm`, with two digits.",
      "code": "const reading = 23.456789;\nconsole.log(`Distance: ${reading} cm`);\n",
      "check": "need(same(lines, [\"Distance: 23.46 cm\"]), `I want: Distance: 23.46 cm. You printed: ${out.trim()}`);\nneed(same(withValues({reading: \"7.891\"}).lines, [\"Distance: 7.89 cm\"]), \"Leave the reading as it is and tidy it when you print, so that it works for any reading.\");",
      "solution": "const reading = 23.456789;\nconsole.log(`Distance: ${reading.toFixed(2)} cm`);",
      "hints": [
       "You can call things inside the braces: `${reading.toFixed(1)}`. Now change how many digits."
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
    }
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
      "text": "Most signs are the same as Python. One is missing: there's no `//` for whole division, because `//` starts a note. Use `Math.floor(7 / 2)`.\n\nBefore you run it, guess each answer.",
      "code": "console.log(\"add  \", 7 + 2);\nconsole.log(\"times\", 7 * 2);\nconsole.log(\"divide\", 7 / 2);\nconsole.log(\"whole\", Math.floor(7 / 2));\nconsole.log(\"left \", 7 % 2);\nconsole.log(\"power\", 7 ** 2);\n"
     },
     {
      "kind": "predict",
      "title": "Text plus number",
      "id": "numbers-2",
      "text": "",
      "code": "console.log(\"5\" + 1);\nconsole.log(\"5\" - 1);\n",
      "options": [
       "6 4",
       "51 51",
       "51 4",
       "Error"
      ],
      "why": "Python would stop with an error. JavaScript guesses instead. `+` joins text, but `-` only works on numbers, so it turns `\"5\"` into 5. Strange results often come from this.",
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
      "text": "A robot ran for 500 seconds. Print it as `8 min 20 sec`. It has to work if someone changes `total` too.",
      "code": "const total = 500;\n",
      "check": "const r = withValues({total: \"500\"});\nneed(last(r) === \"8 min 20 sec\", `For 500 I want 8 min 20 sec. You printed: ${last(r) || \"nothing\"}`);\nconst w = withValues({total: \"170\"});\nneed(last(w) === \"2 min 50 sec\", `It works for 500, but when I changed total to 170 I got ${last(w)}. I want 2 min 50 sec.`);",
      "solution": "const total = 500;\nconst minutes = Math.floor(total / 60);\nconst seconds = total % 60;\nconsole.log(`${minutes} min ${seconds} sec`);",
      "hints": [
       "How many whole 60s fit in total? Use `Math.floor()`.",
       "`total % 60` gives the seconds left over."
      ]
     }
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
    }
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
      "text": "Ask for a distance in cm, then a speed in cm per second, in that order. Print how long the trip takes, with one digit after the dot.\n\nFor 100 and 20 the last line should be `5.0 seconds`.",
      "code": "const distance = prompt(\"Distance in cm: \");\n",
      "check": "for (const [d, s, want] of [[\"100\", \"20\", \"5.0 seconds\"], [\"45\", \"10\", \"4.5 seconds\"], [\"10\", \"3\", \"3.3 seconds\"]]) {\n  const got = last(run(d, s));\n  need((got.match(/\\d+\\.\\d+/g) || []).includes(want.split(\" \")[0]), `For ${d} and ${s} I want ${want}. I got: ${got}`);\n}",
      "solution": "const distance = Number(prompt(\"Distance in cm: \"));\nconst speed = Number(prompt(\"Speed in cm per second: \"));\nconsole.log(`${(distance / speed).toFixed(1)} seconds`);",
      "hints": [
       "Time is distance divided by speed.",
       "`.toFixed(1)` gives one digit after the dot."
      ]
     }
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
    }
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
      "text": "",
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
      "text": "Ask for a light reading from 0 to 100. Print:\n\n- `dark` if it's under 30\n- `normal` from 30 to 70\n- `bright` above 70\n- `broken sensor` if it's below 0 or above 100",
      "code": "const light = Number(prompt(\"Light reading: \"));\n",
      "check": "for (const [v, want] of [[\"10\", \"dark\"], [\"30\", \"normal\"], [\"50\", \"normal\"], [\"70\", \"normal\"], [\"71\", \"bright\"], [\"100\", \"bright\"], [\"-5\", \"broken sensor\"], [\"120\", \"broken sensor\"], [\"0\", \"dark\"]]) {\n  const got = last(run(v));\n  need(got.toLowerCase().includes(want), `For ${v} I want ${want}. I got: ${got}`);\n}",
      "solution": "const light = Number(prompt(\"Light reading: \"));\nif (light < 0 || light > 100) {\n  console.log(\"broken sensor\");\n} else if (light < 30) {\n  console.log(\"dark\");\n} else if (light <= 70) {\n  console.log(\"normal\");\n} else {\n  console.log(\"bright\");\n}",
      "hints": [
       "Check for the broken sensor first. Then the rest gets easier.",
       "`if (light < 0 || light > 100) {`"
      ]
     }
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
    }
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
      "text": "",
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
      "text": "Make it count `5 4 3 2 1`, one number on each line, and then print `Lift off`.",
      "code": "for (let i = 1; i <= 5; i++) {\n  console.log(i);\n}\n",
      "check": "need(same(lines.slice(0, 5), [\"5\", \"4\", \"3\", \"2\", \"1\"]) && /^lift ?off/i.test(lines[5]) && lines.length === 6, \"I want 5 4 3 2 1 and then Lift off, each on its own line.\");\nneed(loops(), \"Use a loop.\");",
      "solution": "for (let i = 5; i > 0; i--) {\n  console.log(i);\n}\nconsole.log(\"Lift off\");",
      "hints": [
       "`i--` takes 1 away. Change where it starts and when it stops too."
      ]
     },
     {
      "kind": "code",
      "title": "Build up a line",
      "id": "for-4",
      "text": "`console.log()` always starts a new line. To make one long line, start with empty text and add to it in the loop.\n\nPrint a staircase with 5 rows: `#`, then `##`, up to `#####`.",
      "code": "let row = \"\";\nfor (let i = 0; i < 3; i++) {\n  row += \"#\";\n}\nconsole.log(row);\n",
      "check": "need(same(lines, [\"#\", \"##\", \"###\", \"####\", \"#####\"]), \"I want 5 rows, going from # to #####.\");\nneed(loops(), \"Use a loop.\");",
      "solution": "let row = \"\";\nfor (let i = 0; i < 5; i++) {\n  row += \"#\";\n  console.log(row);\n}",
      "hints": [
       "What happens if you print `row` inside the loop?"
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: FizzBuzz",
      "id": "for-5",
      "text": "A famous one. Go through the numbers 1 to 20 and print one line for each:\n\n- `Fizz` if it divides by 3\n- `Buzz` if it divides by 5\n- `FizzBuzz` if it divides by both\n- otherwise the number",
      "code": "for (let n = 1; n <= 20; n++) {\n  console.log(n);\n}\n",
      "check": "need(lines.length === 20, `I want 20 lines. You printed ${lines.length}.`);\nfor (let n = 1; n <= 20; n++) {\n  const want = n % 15 === 0 ? \"FizzBuzz\" : n % 3 === 0 ? \"Fizz\" : n % 5 === 0 ? \"Buzz\" : String(n);\n  need(lines[n - 1] === want, `For ${n} I want ${want}, but you printed ${lines[n - 1]}.`);\n}",
      "solution": "for (let n = 1; n <= 20; n++) {\n  if (n % 3 === 0 && n % 5 === 0) {\n    console.log(\"FizzBuzz\");\n  } else if (n % 3 === 0) {\n    console.log(\"Fizz\");\n  } else if (n % 5 === 0) {\n    console.log(\"Buzz\");\n  } else {\n    console.log(n);\n  }\n}",
      "hints": [
       "`n % 3 === 0` is true when n divides by 3.",
       "Test for both first. If you test for 3 first, 15 never gets to FizzBuzz."
      ]
     }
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
    }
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
      "text": "Robots often run a loop that waits for commands. Keep asking until the person types `stop`. Then print how many commands came before it, like `3 commands`.",
      "code": "let count = 0;\n",
      "check": "let r = run(\"go\", \"left\", \"go\", \"stop\");\nneed(numbers(last(r)).includes(3), `I typed go, left, go, stop and want 3 commands. I got: ${last(r)}`);\nr = run(\"a\", \"b\", \"c\", \"d\", \"e\", \"stop\");\nneed(numbers(last(r)).includes(5) && !numbers(last(r)).includes(3), `I typed 5 commands and then stop. I got: ${last(r)}`);\nr = run(\"stop\");\nneed(numbers(last(r)).includes(0), \"If I type stop straight away, I want 0 commands.\");",
      "solution": "let count = 0;\nwhile (true) {\n  const command = prompt(\"Command: \");\n  if (command === \"stop\") {\n    break;\n  }\n  count++;\n}\nconsole.log(`${count} commands`);",
      "hints": [
       "Start with `while (true) {` and ask inside the loop.",
       "If the command is `\"stop\"`, use `break;`. Otherwise add 1 to `count`."
      ]
     }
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
    }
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
      "text": "JavaScript has a short way to write small functions. These two do the same:\n\n- `function double(n) { return n * 2; }`\n- `const double = n => n * 2;`\n\nWhat comes after the arrow `=>` is what it returns. Don't put `{ }` round it. With two inputs, use brackets: `(a, b) => a + b`.\n\nWrite `half` and `biggest` as arrow functions. `biggest(a, b)` returns the larger number.",
      "code": "const double = n => n * 2;\n\nconsole.log(double(8));\n",
      "check": "need(call(fn(\"half\"), 8) !== undefined && call(fn(\"biggest\"), 3, 9) !== undefined, \"One of them gives nothing back. Take away the { } after the arrow.\");\nneed(call(fn(\"half\"), 8) === 4 && call(fn(\"half\"), 5) === 2.5, \"half(8) should be 4 and half(5) should be 2.5.\");\nneed(call(fn(\"biggest\"), 3, 9) === 9 && call(fn(\"biggest\"), 9, 3) === 9 && call(fn(\"biggest\"), -2, -7) === -2, \"biggest should return the larger number, whichever way round they are.\");\nneed(!has(\"FunctionDeclaration\"), \"Write them with an arrow, like double.\");",
      "solution": "const double = n => n * 2;\nconst half = n => n / 2;\nconst biggest = (a, b) => Math.max(a, b);\n\nconsole.log(half(8), biggest(3, 9));",
      "hints": [
       "`const half = n => n / 2;`",
       "`Math.max(a, b)` finds the larger one."
      ]
     },
     {
      "kind": "predict",
      "title": "Inside and outside",
      "id": "funcs-4",
      "text": "",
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
      "title": "Final challenge: clamp",
      "id": "funcs-5",
      "text": "Motors take a power from -100 to 100. Write `clamp(power)` that returns the power, but pulls anything outside back to the nearest limit.\n\nSo `clamp(250)` is 100, `clamp(-130)` is -100 and `clamp(40)` is 40.",
      "code": "function clamp(power) {\n  return power;\n}\n\nconsole.log(clamp(250));\n",
      "check": "const f = fn(\"clamp\");\nneed(call(f, 40) !== undefined, \"clamp(40) gives nothing back. Make sure it always gets to a return.\");\nfor (const [p, want] of [[250, 100], [-130, -100], [40, 40], [0, 0], [100, 100], [-100, -100]]) need(call(f, p) === want, `clamp(${p}) should be ${want}, not ${show(call(f, p))}.`);",
      "solution": "function clamp(power) {\n  if (power > 100) {\n    return 100;\n  }\n  if (power < -100) {\n    return -100;\n  }\n  return power;\n}\n\nconsole.log(clamp(250));",
      "hints": [
       "Use two ifs, one for each limit. Or try `Math.min` and `Math.max`."
      ]
     }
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
    }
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
      "text": "",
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
      "text": "Print the last reading. It has to work for a list of any length, so don't count by hand.\n\nJavaScript doesn't do `readings[-1]`.",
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
      "text": "Write `average(numbers)` that returns the average of a list. For an empty list, return 0.",
      "code": "function average(numbers) {\n  let total = 0;\n  return total;\n}\n\nconsole.log(average([10, 20, 60]));\n",
      "check": "const f = fn(\"average\");\nneed(call(f, [10, 20, 60]) === 30, `average([10, 20, 60]) should be 30, not ${show(call(f, [10, 20, 60]))}.`);\nneed(call(f, [1, 2]) === 1.5, \"average([1, 2]) should be 1.5.\");\nneed(call(f, []) === 0, `average([]) should be 0, not ${show(call(f, []))}.`);",
      "solution": "function average(numbers) {\n  if (numbers.length === 0) {\n    return 0;\n  }\n  let total = 0;\n  for (const n of numbers) {\n    total += n;\n  }\n  return total / numbers.length;\n}\n\nconsole.log(average([10, 20, 60]));",
      "hints": [
       "Add everything up with `for (const n of numbers)`, then divide.",
       "0 divided by 0 is `NaN`. Check for an empty list first."
      ]
     }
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
    }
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
      "text": "",
      "code": "const nums = [10, 9, 1];\nnums.sort();\nconsole.log(nums);\n",
      "options": [
       "[1, 9, 10]",
       "[1, 10, 9]",
       "[10, 9, 1]",
       "Error"
      ],
      "why": "Without help, `sort()` compares things as text, and \"10\" comes before \"9\". To sort numbers, write `nums.sort((a, b) => a - b)`. The `a - b` tells it which number goes first.",
      "answer": 1
     },
     {
      "kind": "code",
      "title": "Final challenge: clean the data",
      "id": "arrows-4",
      "text": "Write `clean(readings)` that takes messy sensor readings and returns a new list:\n\n- drop anything below 0\n- change cm to mm (times 10)\n- smallest first\n\nSo `clean([30, -1, 4])` gives `[40, 300]`.",
      "code": "function clean(readings) {\n  return readings;\n}\n\nconsole.log(clean([30, -1, 4]));\n",
      "check": "const f = fn(\"clean\");\nfor (const [a, want] of [[[30, -1, 4], [40, 300]], [[9, 100, 0, 10], [0, 90, 100, 1000]], [[-5], []]]) need(same(call(f, a), want), `clean(${show(a)}) should give ${show(want)}. I got ${show(call(f, a))}.`);",
      "solution": "function clean(readings) {\n  return readings\n    .filter(r => r >= 0)\n    .map(r => r * 10)\n    .sort((a, b) => a - b);\n}\n\nconsole.log(clean([30, -1, 4]));",
      "hints": [
       "You can chain them: `readings.filter(...).map(...).sort(...)`.",
       "Remember how to sort numbers: `.sort((a, b) => a - b)`."
      ]
     }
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
    }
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
      "title": "Final challenge: count the parts",
      "id": "objects-4",
      "text": "Write `count(parts)` that returns an object saying how many there are of each.\n\nSo `count([\"bolt\", \"gear\", \"bolt\"])` gives `{bolt: 2, gear: 1}`.",
      "code": "function count(parts) {\n  const totals = {};\n  return totals;\n}\n\nconsole.log(count([\"bolt\", \"gear\", \"bolt\"]));\n",
      "check": "const f = fn(\"count\");\nfor (const [a, want] of [[[\"bolt\", \"gear\", \"bolt\"], {bolt: 2, gear: 1}], [[\"a\", \"a\", \"a\"], {a: 3}], [[], {}]]) need(same(call(f, a), want), `count(${show(a)}) should give ${show(want)}. I got ${show(call(f, a))}.`);",
      "solution": "function count(parts) {\n  const totals = {};\n  for (const part of parts) {\n    if (totals[part] === undefined) {\n      totals[part] = 1;\n    } else {\n      totals[part]++;\n    }\n  }\n  return totals;\n}\n\nconsole.log(count([\"bolt\", \"gear\", \"bolt\"]));",
      "hints": [
       "For each part: if `totals[part]` is `undefined`, set it to 1. Otherwise add 1."
      ]
     }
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
    }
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
      "text": "`robot.colour()` tells you the colour of the floor: `\"red\"`, `\"blue\"`, `\"green\"` or `\"none\"`.\n\n**Red** means turn right and **blue** means turn left. Drive until you reach **green**.",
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
      "text": "The corridor bends, and you don't know which way. Get to the flag on **any** corridor like this. `robot.atGoal()` is true when you've arrived.",
      "world": "########\n#>...###\n####.###\n####...#\n######.#\n#G.....#\n########",
      "code": "while (!robot.atGoal()) {\n  if (robot.distance() > 0) {\n    robot.forward(1);\n  }\n}\n",
      "check": "need(world.atGoal, \"Not at the flag yet.\");\nfor (const m of [\"######\\n###G##\\n###.##\\n#>..##\\n######\", \"#######\\n#...###\\n#.#.###\\n#G#.###\\n###.###\\n###^###\\n#######\"]) {\n  const w = runWorld(m);\n  need(!w.error && w.world.atGoal, \"It works here, but got stuck in a different corridor.\");\n}",
      "solution": "while (!robot.atGoal()) {\n  if (robot.distance() > 0) {\n    robot.forward(1);\n  } else {\n    robot.left();\n    if (robot.distance() === 0) {\n      robot.right();\n      robot.right();\n    }\n  }\n}",
      "hints": [
       "When there's a wall ahead, turn left and look. If that's blocked too, the way must be to the right.",
       "From facing left, two rights make you face right."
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
      "text": "`new Turtle()` makes a turtle that carries a pen. In JavaScript, names with two words use a capital in the middle, like `penSize`.\n\nRun it. Then make a triangle. The turn is always 360 divided by the number of sides.",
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
      "text": "Make a pattern with at least 40 lines and at least 3 colours. Keep the colours in an array and pick one with `colours[i % colours.length]`.\n\nTry turning by 91, 121 or 144.",
      "code": "const t = new Turtle();\nconst colours = [\"red\"];\n\nfor (let i = 0; i < 10; i++) {\n  t.color(colours[i % colours.length]);\n  t.forward(i * 3);\n  t.right(90);\n}\n",
      "check": "need(segments >= 40, `That's ${segments} lines. I want at least 40.`);\nconst used = new Set(events.filter(e => e[0] === \"line\").map(e => e[5]));\nneed(used.size >= 3, `You used ${used.size === 1 ? \"1 colour\" : used.size + \" colours\"}. I want at least 3.`);",
      "solution": "const t = new Turtle();\nconst colours = [\"red\", \"orange\", \"blue\", \"green\"];\n\nfor (let i = 0; i < 80; i++) {\n  t.color(colours[i % colours.length]);\n  t.forward(i * 3);\n  t.right(91);\n}",
      "hints": [
       "Add more colours to the array, and make the loop go round more times."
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
      "text": "Print `red` straight away, `green` after 1 second and `yellow` after 3 seconds. Then `red` again after 4 seconds.\n\nWrite `red`, `green`, `yellow` and `red` on their own lines.",
      "code": "console.log(\"red\");\n",
      "check": "need(same(lines.map(l => l.toLowerCase()), [\"red\", \"green\", \"yellow\", \"red\"]), `I want red, green, yellow, red. I got ${lines.join(\", \")}.`);\nneed(clock === 4000, `The last light should come on after 4 seconds. Yours came after ${clock / 1000} seconds. 1000 means one second.`);\nneed(same(times.map(t => t[0]), [0, 1000, 3000, 4000]), \"The order is right. Now check the times: 1, 3 and 4 seconds from the start.\");",
      "solution": "console.log(\"red\");\nsetTimeout(() => console.log(\"green\"), 1000);\nsetTimeout(() => console.log(\"yellow\"), 3000);\nsetTimeout(() => console.log(\"red\"), 4000);",
      "hints": [
       "Use three `setTimeout` calls. Every time counts from the start."
      ]
     }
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
    }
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
      "text": "This program has three mistakes. Run it, read the message, fix that line, and run it again.",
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
      "text": "",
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
      "text": "Write `share(total, robots)` that returns how much each robot gets. If `robots` is 0, throw an error with the message `No robots`.\n\nThen call `share(10, 0)` inside a `try`, and print the message in the `catch`.",
      "code": "function share(total, robots) {\n  return total / robots;\n}\n\nconsole.log(share(10, 0));\n",
      "check": "const f = fn(\"share\");\nneed(call(f, 10, 4) === 2.5, \"share(10, 4) should return 2.5.\");\nneed(call(() => { try { f(10, 0); } catch (e) { return e.message; } return null; }) === \"No robots\", \"share(10, 0) should throw an error that says No robots.\");\nneed(has(\"TryStatement\"), \"Call share(10, 0) inside a try, with a catch after it.\");\nneed(lines.some(l => l.includes(\"No robots\")), \"In the catch, print e.message.\");",
      "solution": "function share(total, robots) {\n  if (robots === 0) {\n    throw new Error(\"No robots\");\n  }\n  return total / robots;\n}\n\ntry {\n  console.log(share(10, 0));\n} catch (e) {\n  console.log(e.message);\n}",
      "hints": [
       "`throw new Error(\"No robots\");` goes inside an `if` at the top of the function.",
       "In the `catch (e)`, the message is `e.message`."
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
      "text": "Write a class `Motor` that works like a real one:\n\n- `new Motor(\"left\")` starts with `power` 0\n- `set(power)` changes the power, kept between -100 and 100\n- `stop()` sets it to 0\n- `status()` **returns** text like `left: 40`",
      "code": "class Motor {\n  constructor(name) {\n    this.name = name;\n  }\n}\n\nconst m = new Motor(\"left\");\nconsole.log(m);\n",
      "check": "const m = call(fn(\"Motor\"), \"left\");\nneed(m.power === 0, \"A new motor should have power 0. Set this.power = 0; in the constructor.\");\ncall(method(m, \"set\"), 40);\nconst s = call(method(m, \"status\"));\nneed(s !== undefined, \"status() gives nothing back. Use return, not console.log.\");\nneed(s === \"left: 40\", `status() should return left: 40. I got ${show(s)}.`);\nconst arm = call(fn(\"Motor\"), \"arm\");\nneed(call(method(arm, \"status\")) === \"arm: 0\", `For a new motor called arm, status() should return arm: 0. I got ${show(call(method(arm, \"status\")))}.`);\ncall(method(m, \"set\"), 500); need(m.power === 100, \"set(500) should give power 100.\");\ncall(method(m, \"set\"), -500); need(m.power === -100, \"set(-500) should give power -100.\");\ncall(method(m, \"stop\")); need(m.power === 0, \"stop() should set power to 0.\");",
      "solution": "class Motor {\n  constructor(name) {\n    this.name = name;\n    this.power = 0;\n  }\n\n  set(power) {\n    this.power = Math.max(-100, Math.min(100, power));\n  }\n\n  stop() {\n    this.power = 0;\n  }\n\n  status() {\n    return `${this.name}: ${this.power}`;\n  }\n}\n\nconst m = new Motor(\"left\");\nm.set(40);\nconsole.log(m.status());",
      "hints": [
       "Put `this.` in front of every stored value.",
       "You wrote `clamp` in Functions. The same idea works in `set`."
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
      "text": "Make the hints better. When a guess is wrong, also print `Hot` if it's 5 or less away, and `Cold` if it isn't.\n\n`Math.abs(x)` takes away a minus sign, so it gives the distance either way.",
      "carry": true,
      "check": "const r = runSrc(\"Math.random = () => 0.495;\\n\" + src, \"10\", \"55\", \"45\", \"56\", \"50\");\nneed(!r.error && !r.waiting, \"With secret number 50, I guessed 10, 55, 45, 56, 50 and it crashed or kept asking.\");\nconst temps = (r.out.match(/\\b(hot|cold)\\b/gi) || []).map(x => x[0].toUpperCase() + x.slice(1).toLowerCase());\nneed(same(temps, [\"Cold\", \"Hot\", \"Hot\", \"Cold\"]), `The secret was 50 and I guessed 10, 55, 45, 56. I want Cold, Hot, Hot, Cold. I got ${temps.join(\", \") || \"none\"}.`);\nneed(/got it/i.test(r.out), \"It should still say Got it at the end.\");",
      "solution": "const secret = Math.floor(Math.random() * 100) + 1;\nlet tries = 0;\n\nwhile (true) {\n  const guess = Number(prompt(\"Your guess: \"));\n  tries++;\n  if (guess === secret) {\n    console.log(`Got it in ${tries} tries`);\n    break;\n  }\n  console.log(guess < secret ? \"Too low\" : \"Too high\");\n  console.log(Math.abs(guess - secret) <= 5 ? \"Hot\" : \"Cold\");\n}",
      "hints": [
       "`Math.abs(guess - secret) <= 5` is true when you're close.",
       "Check it only when `guess !== secret`."
      ],
      "code": "const secret = Math.floor(Math.random() * 100) + 1;\nlet tries = 0;\n\nwhile (true) {\n  const guess = Number(prompt(\"Your guess: \"));\n  tries++;\n  if (guess < secret) {\n    console.log(\"Too low\");\n  } else if (guess > secret) {\n    console.log(\"Too high\");\n  } else {\n    console.log(`Got it in ${tries} tries`);\n    break;\n  }\n}\n"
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
      "text": "You're going to invent a tiny language to drive the robot. `\"F3\"` means forward 3, `\"L\"` means left and `\"R\"` means right.\n\nWrite `run(command)` that does one of those. For text, `command[0]` is the first letter, and `command.slice(1)` is everything after it.",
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
    ]
   }
  ]
 }
];
