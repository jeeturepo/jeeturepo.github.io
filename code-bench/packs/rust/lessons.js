// Made by build.py from packs/rust/content. Edit those, not this.
(window.LESSONS ??= {})["rust"] = [
 {
  "id": "basics",
  "title": "The basics",
  "blurb": "You know these ideas from Python. Here is how Rust writes them, and what it does differently.",
  "topics": [
   {
    "id": "print",
    "title": "Print",
    "glyph": "println!()",
    "blurb": "Your first Rust program",
    "steps": [
     {
      "kind": "code",
      "title": "Say something",
      "id": "print-1",
      "text": "This is a whole Rust program. `main` is where it starts.\n\n`println!` prints a line. A `//` starts a note for people, like `#` in Python.\n\nPress **Run**. The first run takes a moment. Then change the words and run it again.",
      "code": "fn main() {\n    // This line is a note. Rust skips it.\n    println!(\"Hello, workshop!\");\n    println!(\"Motors: {}\", 2);\n}\n"
     },
     {
      "kind": "code",
      "title": "Rust is picky",
      "id": "print-2",
      "text": "Rust reads your **whole** program before it runs any of it. If something is wrong, nothing runs, and it tells you exactly where.\n\nThis program has 2 mistakes. Press **Run**, read the message, fix one, and run it again. It should print `Ready` and then `Go`.",
      "code": "fn main() {\n    println!(\"Ready\")\n    println(\"Go\");\n}\n",
      "check": "need(lines.join() === 'Ready,Go', `I want Ready, then Go. You printed: ${lines.join(', ')}`);",
      "solution": "fn main() {\n    println!(\"Ready\");\n    println!(\"Go\");\n}",
      "hints": [
       "The first line needs something at its end.",
       "Look closely at the second `println`. What does the first one have before its bracket?"
      ]
     },
     {
      "kind": "predict",
      "title": "Fill the gaps",
      "id": "print-3",
      "text": "",
      "code": "fn main() {\n    println!(\"{} + {} = {}\", 2, 3, 2 + 3);\n}\n",
      "options": [
       "2 + 3 = 2 + 3",
       "2 + 3 = 5",
       "{} + {} = {}",
       "5"
      ],
      "why": "There are three gaps and three things. The last one, `2 + 3`, is worked out before it's printed.",
      "answer": 1
     },
     {
      "kind": "code",
      "title": "Final challenge: draw with letters",
      "id": "print-4",
      "text": "Print this robot face. It has to match exactly, spaces included.\n\n`[=====]`\n`| o o |`\n`|  -  |`\n`[=====]`",
      "code": "fn main() {\n    println!(\"[=====]\");\n}\n",
      "check": "const want = ['[=====]', '| o o |', '|  -  |', '[=====]'];\nneed(lines.length === 4, `The face has 4 lines. You printed ${lines.length}.`);\nwant.forEach((w, i) => need(lines[i] === w, `Line ${i + 1} should be ${w} but you have ${lines[i]}`));",
      "solution": "fn main() {\n    println!(\"[=====]\");\n    println!(\"| o o |\");\n    println!(\"|  -  |\");\n    println!(\"[=====]\");\n}",
      "hints": [
       "Use one `println!` for each line of the face."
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
     4
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "What every Rust program looks like",
      "text": "A big program can have hundreds of pieces of code in many files. The computer has to know where to begin, and which code belongs together. Rust makes you say both.\n\nPython starts at the top of the file. Rust always starts at a function called `main`, so your code goes between its curly brackets `{ }`.\n\n`println!` prints one line. The `!` means it's a macro, which is code that writes code. For now, just remember to type it.\n\nEach instruction ends with a semicolon `;`. Spaces at the start of a line are only there to help people. The brackets do the real work.\n\nWhere you see `{}` in the text, Rust puts in the next thing after the comma.\n\nPrinting is how a program talks to you. A robot program prints its battery level, and a game prints the score. You'll also use it to find out what your own code is doing.",
      "walk": "fn main() {\n    // A note. Rust skips it.\n    println!(\"Robot on\");\n    println!(\"Wheels: {}\", 4);\n}",
      "short": "Code goes inside `fn main() { }`. Print with `println!(\"...\")`, and end each instruction with `;`.",
      "trace": [
       [
        1,
        [],
        "",
        "Every program starts at main."
       ],
       [
        3,
        [],
        "Robot on\n",
        "Text goes in double quotes. The line ends with a semicolon."
       ],
       [
        4,
        [],
        "Wheels: 4\n",
        "The 4 takes the place of the {}."
       ],
       [
        5,
        [],
        "",
        "The closing bracket ends main, and the program."
       ]
      ],
      "ask": [
       "print something",
       "hello world",
       "what is println",
       "what does ! do after println",
       "what is main",
       "semicolon",
       "comment"
      ]
     },
     {
      "kind": "learn",
      "title": "When Rust says no",
      "text": "Imagine a robot that drives for ten minutes and then stops in the road, because of a typo near the end of the program. Python can do that to you. Rust tries to find such mistakes while the robot is still on the table.\n\nIt reads your whole program before it runs a single line. If it finds a mistake, nothing runs at all, not even the lines above it.\n\nThe message is there to help. It has three parts worth reading:\n\n- the **line number**, which is where to look first\n- what Rust **expected** there, such as a `;`\n- sometimes a line that starts with `help`, which shows the fix\n\nFix the first mistake and run it again. The next one may go away by itself.\n\nThe two slips everyone makes at the start are a missing `;` at the end of a line, and `println` without its `!`.",
      "short": "Go to the line in the message, fix one thing, and run it again.",
      "ask": [
       "what does this error mean",
       "my program does not work",
       "compiler error",
       "what is a compiler"
      ]
     },
     {
      "kind": "learn",
      "title": "More than one gap",
      "text": "A score line like `3 of 10` mixes words with numbers that change. You can't type the numbers into the text, because they'll be different next time. So you leave gaps, and Rust fills them in when it prints.\n\nYou can have as many `{}` as you like. The first gap gets the first thing after the comma, the second gap gets the second thing, and so on.\n\nA thing after the comma can be a sum. Rust works it out first and prints the answer.",
      "walk": "fn main() {\n    println!(\"{} of {}\", 3, 10);\n    println!(\"Left: {}\", 10 - 3);\n}",
      "short": "Gaps are filled in order. Sums are worked out before they're printed.",
      "trace": [
       [
        2,
        [],
        "3 of 10\n",
        "The 3 fills the first gap, and the 10 fills the second."
       ],
       [
        3,
        [],
        "Left: 7\n",
        "10 - 3 is worked out first, so the gap gets 7."
       ]
      ],
      "ask": [
       "print two values",
       "what does {} do",
       "print on the same line"
      ]
     }
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "",
     "code": "fn main() {\n    println!(\"{}-{}\", \"Go\", 3);\n}\n",
     "options": [
      "{}-{} Go 3",
      "Go-3",
      "\"Go\"-3",
      "Error"
     ],
     "why": "Each `{}` is filled in order by the things after the comma.",
     "answer": 1
    }
   },
   {
    "id": "vars",
    "title": "Variables",
    "glyph": "let mut x",
    "blurb": "Names that stay put, unless you say so",
    "steps": [
     {
      "kind": "code",
      "title": "Names in the text",
      "id": "vars-1",
      "text": "`let` makes a variable. You can put its name straight inside the `{}`, like an f-string in Python.\n\nRun it, then change `speed` to 80.",
      "code": "fn main() {\n    let speed = 50;\n    println!(\"Left motor: {speed}\");\n    println!(\"Right motor: {speed}\");\n}\n"
     },
     {
      "kind": "code",
      "title": "Make it changeable",
      "id": "vars-2",
      "text": "This won't run. Read what Rust says, then fix it so that it prints 0 and then 5.",
      "code": "fn main() {\n    let score = 0;\n    println!(\"{score}\");\n    score = score + 5;\n    println!(\"{score}\");\n}\n",
      "check": "need(numbers(out).join() === '0,5', `I want 0 and then 5. You printed: ${lines.join(', ')}`);\nneed(has(/\\bmut\\b/), 'That prints the right thing with a second let. This time, keep one score and let it change: put mut after the first let.');",
      "solution": "fn main() {\n    let mut score = 0;\n    println!(\"{score}\");\n    score = score + 5;\n    println!(\"{score}\");\n}",
      "hints": [
       "Rust even shows you the fix in its message. Look at the line that starts with `help`.",
       "Put `mut` between `let` and `score`."
      ]
     },
     {
      "kind": "predict",
      "title": "let again",
      "id": "vars-3",
      "text": "Three variables, all called `power`. What's in the last one?",
      "code": "fn main() {\n    let power = 10;\n    let power = power * 2;\n    let power = power + 1;\n    println!(\"{power}\");\n}\n",
      "options": [
       "10",
       "20",
       "21",
       "Error"
      ],
      "why": "Each `let` makes a fresh `power` using the old one: 10, then 20, then 21. No `mut` needed, because nothing was changed.",
      "answer": 2
     },
     {
      "kind": "code",
      "title": "Final challenge: battery log",
      "id": "vars-4",
      "text": "A battery starts at 100. It loses 15, then loses 20, then gains 5 from charging.\n\nUse **one** variable called `battery`, update it three times, and print it after each change. You should see 85, 65, 70.",
      "code": "fn main() {\n    let battery = 100;\n}\n",
      "check": "// 85, 65 and 70 in that order, whatever else is printed round them.\nconst shows = (r, want) => { let i = 0; for (const n of numbers(r.out)) if (n === want[i]) i++; return i === want.length; };\nconst name = has(/\\blet\\s+(mut\\s+)?battery\\b/) ? 'battery' : code.match(/\\blet\\s+(?:mut\\s+)?(\\w+)\\s*(?::[^=]*)?=\\s*100\\b/)?.[1] || 'battery';\nneed(shows(withValues({[name]: 100}), [85, 65, 70]), `Starting at 100, I want 85, 65 and 70. You printed: ${lines.join(', ') || 'nothing'}`);\nneed(shows(withValues({[name]: 60}), [45, 25, 30]), 'When I start the battery at 60, the numbers should change too. Work them out from battery.');",
      "solution": "fn main() {\n    let mut battery = 100;\n    battery -= 15;\n    println!(\"{battery}\");\n    battery -= 20;\n    println!(\"{battery}\");\n    battery += 5;\n    println!(\"{battery}\");\n}",
      "hints": [
       "The battery changes, so it needs `mut`.",
       "`battery -= 15;` takes 15 away. Print it after each change."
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
     4
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "let makes a variable",
      "text": "Say your robot's speed is used in ten places. Type `50` ten times, and you have to find and change all ten when you want it faster. Give it a name, and you change one line. The name also tells the reader what the 50 is **for**.\n\nIn Python you write `speed = 50`. In Rust you write `let speed = 50;`. The word `let` makes a new variable.\n\nTo print it, put its name inside the curly brackets, like an f-string in Python.",
      "walk": "fn main() {\n    let wheels = 4;\n    let name = \"Bolt\";\n    println!(\"{name} has {wheels} wheels\");\n}",
      "short": "`let name = value;` makes a variable, and `{name}` prints it.",
      "trace": [
       [
        2,
        [
         [
          "wheels",
          "4"
         ]
        ],
        "",
        "Make a variable called wheels."
       ],
       [
        3,
        [
         [
          "wheels",
          "4"
         ],
         [
          "name",
          "\"Bolt\""
         ]
        ],
        "",
        "Text works too. It needs double quotes."
       ],
       [
        4,
        [
         [
          "wheels",
          "4"
         ],
         [
          "name",
          "\"Bolt\""
         ]
        ],
        "Bolt has 4 wheels\n",
        "Each name in { } is swapped for its value."
       ]
      ],
      "ask": [
       "variable",
       "what is a variable",
       "make a variable",
       "what does let do"
      ]
     },
     {
      "kind": "learn",
      "title": "let mut makes one you can change",
      "text": "A score goes up. A battery runs down. A program needs values that change, but most values in it never should: the number of wheels, or the size of the screen.\n\nSo a Rust variable can't change unless you say so. That stops a whole kind of bug: nothing can change the number of wheels by accident.\n\nTo let it change, write `mut`, short for mutable, which means changeable.\n\nYou only write `let` once. After that, use the name on its own, as in Python.\n\n**Use it for** scores, counters, totals and lives. **Leave it out** for everything else. Then anyone reading your code knows that only the `mut` ones can move.",
      "walk": "fn main() {\n    let mut battery = 100;\n    battery = battery - 30;\n    battery -= 10;\n    battery += 5;\n    println!(\"{battery}%\");\n}",
      "short": "`let` makes a variable that stays the same. `let mut` makes one you can change.",
      "trace": [
       [
        2,
        [
         [
          "battery",
          "100"
         ]
        ],
        "",
        "It says mut, so it can change later."
       ],
       [
        3,
        [
         [
          "battery",
          "70"
         ]
        ],
        "",
        "100 - 30 is worked out, then stored back. No let this time."
       ],
       [
        4,
        [
         [
          "battery",
          "60"
         ]
        ],
        "",
        "The short way to take 10 away."
       ],
       [
        5,
        [
         [
          "battery",
          "65"
         ]
        ],
        "",
        "The short way to add 5."
       ],
       [
        6,
        [
         [
          "battery",
          "65"
         ]
        ],
        "65%\n",
        ""
       ]
      ],
      "ask": [
       "what does mut mean",
       "change a variable",
       "add one",
       "keep score",
       "what does += do"
      ]
     },
     {
      "kind": "learn",
      "title": "The same name again",
      "text": "Sometimes a value goes through a few steps, and you only care about the last one. Think of a name someone typed, and then the same name tidied up. Calling them `name1` and `name2` is a trap: sooner or later you use the wrong one.\n\nSo Rust lets you use `let` a second time with a name you already have. That makes a **new** variable with the same name, and the old one is hidden behind it. Rust people call it shadowing.\n\nThe new one can be made from the old one. Nothing was changed, so it doesn't need `mut`.\n\n**Use it for** cleaning up or converting a value once. **Not for** something that keeps changing, like a score. That's a job for `mut`.",
      "walk": "fn main() {\n    let width = 6;\n    let width = width + 4;\n    println!(\"{width}\");\n}",
      "short": "A second `let` with the same name makes a new variable from the old one.",
      "trace": [
       [
        2,
        [
         [
          "width",
          "6"
         ]
        ],
        "",
        "The first width."
       ],
       [
        3,
        [
         [
          "width",
          "10"
         ]
        ],
        "",
        "The right side uses the old width: 6 + 4. Then a new width is made."
       ],
       [
        4,
        [
         [
          "width",
          "10"
         ]
        ],
        "10\n",
        "From here on, width means the new one."
       ]
      ],
      "ask": [
       "shadowing",
       "let twice"
      ]
     }
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "",
     "code": "fn main() {\n    let a = 5;\n    a = 10;\n    println!(\"{a}\");\n}\n",
     "options": [
      "5",
      "10",
      "Error, before it runs",
      "Nothing"
     ],
     "why": "`a` isn't marked `mut`, so Rust won't let you change it.",
     "answer": 2
    }
   },
   {
    "id": "numbers",
    "title": "Numbers",
    "glyph": "7 / 2",
    "blurb": "Whole numbers and decimals don't mix",
    "steps": [
     {
      "kind": "code",
      "title": "Try the signs",
      "id": "numbers-1",
      "text": "Before you press **Run**, say what you think each line prints. Then change the numbers and try again.",
      "code": "fn main() {\n    println!(\"{}\", 17 / 5);\n    println!(\"{}\", 17 % 5);\n    println!(\"{}\", 17.0 / 5.0);\n    println!(\"{}\", 5_i32.pow(2));\n}\n"
     },
     {
      "kind": "code",
      "title": "Mixing them up",
      "id": "numbers-2",
      "text": "`turns` is a whole number and `wheel` is a decimal, so Rust refuses to multiply them. Fix the sum so that it prints how far the robot goes: 62.5.",
      "code": "fn main() {\n    let turns = 5;\n    let wheel = 12.5;\n    let distance = turns * wheel;\n    println!(\"{distance}\");\n}\n",
      "check": "need(numbers(withValues({turns: 5, wheel: '12.5'}).out).includes(62.5), `I want 62.5. You printed: ${lines.join(', ')}`);\nneed(numbers(withValues({turns: 4}).out).includes(50), 'Work it out from turns and wheel. When I change turns to 4, it should print 50.');",
      "solution": "fn main() {\n    let turns = 5;\n    let wheel = 12.5;\n    let distance = turns as f64 * wheel;\n    println!(\"{distance}\");\n}",
      "hints": [
       "Turn the whole number into a decimal before multiplying.",
       "`turns as f64` is a decimal copy of `turns`."
      ]
     },
     {
      "kind": "predict",
      "title": "Too full",
      "id": "numbers-3",
      "text": "",
      "code": "fn main() {\n    let mut brightness: u8 = 200;\n    brightness += 100;\n    println!(\"{brightness}\");\n}\n",
      "options": [
       "300",
       "255",
       "44",
       "Error while running"
      ],
      "why": "A `u8` stops at 255. Rust ends the program instead of storing a wrong number. In some languages this quietly becomes 44.",
      "answer": 3
     },
     {
      "kind": "code",
      "title": "Final challenge: minutes and seconds",
      "id": "numbers-4",
      "text": "A robot ran for 125 seconds. Print it as minutes and seconds, like `2 min 5 sec`.\n\nIt has to work for any number in `total`.",
      "code": "fn main() {\n    let total = 125;\n    println!(\"{total} sec\");\n}\n",
      "check": "const says = (n, want) => `,${numbers(withValues({total: n}).out).join()},`.includes(`,${want},`);\nneed(says(125, '2,5'), `125 seconds is 2 minutes and 5 seconds. You printed: ${lines.join(', ')}`);\nneed(says(599, '9,59'), 'It works for 125. When I set total to 599 it should say 9 minutes and 59 seconds.');",
      "solution": "fn main() {\n    let total = 125;\n    let minutes = total / 60;\n    let seconds = total % 60;\n    println!(\"{minutes} min {seconds} sec\");\n}",
      "hints": [
       "How many whole 60s fit into 125? What's left over?",
       "`total / 60` and `total % 60`."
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
     4
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "Dividing whole numbers",
      "text": "Share 7 sweets between 2 friends. Nobody gets half a sweet: it's 3 each, and 1 left over. But 7 metres of rope cut in 2 is 3.5 metres each. Those are two different kinds of dividing, and you choose which one you need.\n\n`+`, `-` and `*` work as in Python. For dividing, look at the numbers.\n\nWhen both numbers are whole, the answer is whole too, and the rest is thrown away. It's what `//` does in Python. `%` gives you the rest.\n\nWith decimal points in both numbers, you get the exact answer.\n\nThere's no `**` for powers. Write `5_i32.pow(2)` for 5 squared. `i32` is Rust's name for a normal whole number.\n\n**Use `%` for** things that go round or come in groups. 75 minutes is `75 / 60` hours and `75 % 60` minutes, so 1 hour 15. It also tells you if a number is even.",
      "walk": "fn main() {\n    let sweets = 7;\n    let each = sweets / 2;\n    let spare = sweets % 2;\n    println!(\"{each} each, {spare} spare\");\n    println!(\"{}\", 7.0 / 2.0);\n    println!(\"{}\", 3_i32.pow(2));\n}",
      "short": "Whole number `/` whole number drops the rest. `%` gives you the rest.",
      "trace": [
       [
        2,
        [
         [
          "sweets",
          "7"
         ]
        ],
        "",
        "A whole number."
       ],
       [
        3,
        [
         [
          "sweets",
          "7"
         ],
         [
          "each",
          "3"
         ]
        ],
        "",
        "Whole divided by whole gives whole. The half is dropped."
       ],
       [
        4,
        [
         [
          "sweets",
          "7"
         ],
         [
          "each",
          "3"
         ],
         [
          "spare",
          "1"
         ]
        ],
        "",
        "% is what's left over."
       ],
       [
        5,
        [
         [
          "sweets",
          "7"
         ],
         [
          "each",
          "3"
         ],
         [
          "spare",
          "1"
         ]
        ],
        "3 each, 1 spare\n",
        ""
       ],
       [
        6,
        [
         [
          "sweets",
          "7"
         ],
         [
          "each",
          "3"
         ],
         [
          "spare",
          "1"
         ]
        ],
        "3.5\n",
        "Decimal points in both, so the answer is exact."
       ],
       [
        7,
        [
         [
          "sweets",
          "7"
         ],
         [
          "each",
          "3"
         ],
         [
          "spare",
          "1"
         ]
        ],
        "9\n",
        "3 times 3."
       ]
      ],
      "ask": [
       "divide",
       "remainder",
       "what does % do",
       "even or odd",
       "do maths"
      ]
     },
     {
      "kind": "learn",
      "title": "Two families of numbers",
      "text": "You can have 4 people, but never 4.5. You can walk 4.5 km. So whole numbers are for things you **count**, and decimals are for things you **measure**.\n\nPython swaps between the two without asking. Rust keeps them apart and won't do sums with one of each, so nothing gets rounded without you knowing.\n\n- `i32` is a whole number, like 7 or -40\n- `f64` is a number with a decimal point, like 7.0 or 2.5\n\nTo use a whole number in a decimal sum, write `as f64` after it. That makes a decimal copy. `as i32` goes the other way and cuts off the decimals.\n\n**Which one?** Lives, laps and points are `i32`. Speed, weight and an average are `f64`.",
      "walk": "fn main() {\n    let people = 4;\n    let price = 2.5;\n    let total = people as f64 * price;\n    println!(\"{total}\");\n}",
      "short": "Whole numbers and decimals don't mix. `as f64` makes a decimal copy.",
      "trace": [
       [
        2,
        [
         [
          "people",
          "4"
         ]
        ],
        "",
        "A whole number."
       ],
       [
        3,
        [
         [
          "people",
          "4"
         ],
         [
          "price",
          "2.5"
         ]
        ],
        "",
        "A decimal."
       ],
       [
        4,
        [
         [
          "people",
          "4"
         ],
         [
          "price",
          "2.5"
         ],
         [
          "total",
          "10"
         ]
        ],
        "",
        "people as f64 is a decimal copy, so now both sides are decimals."
       ],
       [
        5,
        [
         [
          "people",
          "4"
         ],
         [
          "price",
          "2.5"
         ],
         [
          "total",
          "10"
         ]
        ],
        "10\n",
        "println! leaves out the .0, so 10.0 is shown as 10."
       ]
      ],
      "ask": [
       "decimals",
       "what is f64",
       "what does as do",
       "turn a whole number into a decimal",
       "round a number"
      ]
     },
     {
      "kind": "learn",
      "title": "Big and small boxes for numbers",
      "text": "A small robot may have less memory than a single photo needs. If it stores thousands of sensor readings, it matters how much room each one takes. That's why there are small and big number types.\n\nAn `i32` goes up to about 2 billion. A `u8` only holds 0 to 255. The `u` means unsigned: no minus sign.\n\nIf an answer doesn't fit, your program stops with a message. That's better than carrying on with a wrong number.\n\nYou can say which type you want after a colon.\n\n**Use `u8` for** things that really are 0 to 255, like the red, green and blue of a colour. **Otherwise** take `i32` and don't worry about size.",
      "walk": "fn main() {\n    let red: u8 = 250;\n    let more = red + 5;\n    println!(\"{more}\");\n}",
      "short": "Write the type after a colon, like `let red: u8 = 250;`. A number that doesn't fit stops the program.",
      "trace": [
       [
        2,
        [
         [
          "red",
          "250"
         ]
        ],
        "",
        "The : u8 says how big the box is."
       ],
       [
        3,
        [
         [
          "red",
          "250"
         ],
         [
          "more",
          "255"
         ]
        ],
        "",
        "255 just fits. Adding 6 wouldn't, and Rust would say so."
       ],
       [
        4,
        [
         [
          "red",
          "250"
         ],
         [
          "more",
          "255"
         ]
        ],
        "255\n",
        ""
       ]
      ],
      "ask": [
       "what is i32",
       "what is u8",
       "overflow",
       "number too big"
      ]
     }
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "",
     "code": "fn main() {\n    println!(\"{}\", 17 / 5);\n}\n",
     "options": [
      "3.4",
      "3",
      "2",
      "Error"
     ],
     "why": "Both numbers are whole, so the answer is whole. In Python this would be `17 // 5`.",
     "answer": 1
    }
   },
   {
    "id": "text",
    "title": "Text",
    "glyph": "String",
    "blurb": "Two kinds of text, and why",
    "steps": [
     {
      "kind": "code",
      "title": "Text tools",
      "id": "text-1",
      "text": "Say what each line will print, then run it. `.starts_with` is new, but you can guess it from its name.\n\nThen try `.replace(\"o\", \"0\")` and `.repeat(3)`.",
      "code": "fn main() {\n    let name = \"Robo\";\n    println!(\"{}\", name.to_uppercase());\n    println!(\"{}\", name.len());\n    println!(\"{}\", name.contains(\"ob\"));\n    println!(\"{}\", name.starts_with(\"X\"));\n}\n"
     },
     {
      "kind": "code",
      "title": "Build a String",
      "id": "text-2",
      "text": "Finish the program so that `badge` becomes `*** Bolt ***`, then print it. Use `name`, so that it works for any robot.",
      "code": "fn main() {\n    let name = \"Bolt\";\n    let badge = format!(\"{name}\");\n    println!(\"{badge}\");\n}\n",
      "check": "const bolt = withValues({name: '\"Bolt\"'}).lines.at(-1);\nneed(bolt === '*** Bolt ***', `I want *** Bolt ***. You printed: ${bolt}`);\nneed(withValues({name: '\"Zip\"'}).lines.at(-1) === '*** Zip ***', 'It should use name. I changed the name to Zip and it didn\\'t work.');",
      "solution": "fn main() {\n    let name = \"Bolt\";\n    let badge = format!(\"*** {name} ***\");\n    println!(\"{badge}\");\n}",
      "hints": [
       "`format!` works just like `println!`. Everything outside the `{ }` is kept as it is."
      ]
     },
     {
      "kind": "predict",
      "title": "Joining",
      "id": "text-3",
      "text": "",
      "code": "fn main() {\n    let mut code = String::new();\n    code.push('A');\n    code.push_str(\"BC\");\n    println!(\"{}{}\", code, code.len());\n}\n",
      "options": [
       "ABC",
       "A BC 3",
       "ABC3",
       "Error"
      ],
      "why": "`String::new()` is an empty String. `push` adds one letter, in single quotes. `push_str` adds text, in double quotes.",
      "answer": 2
     },
     {
      "kind": "code",
      "title": "Final challenge: name plate",
      "id": "text-4",
      "text": "Print two lines about `name`. For `\"Turbo\"` they are:\n\n`TURBO`\n`Turbo has 5 letters`",
      "code": "fn main() {\n    let name = \"Turbo\";\n}\n",
      "check": "const good = (l, n) => l.length === 2 && l[0] === n.toUpperCase() && l[1] === `${n} has ${n.length} letters`;\nneed(lines.length === 2, `I want 2 lines. You printed ${lines.length}.`);\nconst turbo = withValues({name: '\"Turbo\"'}).lines;\nneed(good(turbo, 'Turbo'), `Check it letter by letter. For Turbo you printed: ${turbo.join(' / ')}`);\nneed(good(withValues({name: '\"Dot\"'}).lines, 'Dot'), 'It works for Turbo but not when I change the name to Dot.');",
      "solution": "fn main() {\n    let name = \"Turbo\";\n    println!(\"{}\", name.to_uppercase());\n    println!(\"{name} has {} letters\", name.len());\n}",
      "hints": [
       "You need `name.to_uppercase()` for the first line and `name.len()` for the second.",
       "A sum or a dot can't go inside the quotes. Put it after a comma: `println!(\"{name} has {} letters\", name.len());`"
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
     4
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "Text tools use a dot",
      "text": "Someone types `BOLT`, someone else types `bolt`, and your program should treat them the same. You could go through the text letter by letter, but others have solved that already. Text comes with ready-made tools.\n\nTo use one, write a dot, the name of the tool and brackets, as in Python. Some names are different.\n\n- `.to_uppercase()` gives you a copy in capitals\n- `.len()` tells you how long it is\n- `.contains(\"x\")` is `true` if x is somewhere inside\n- `.repeat(3)` gives you the text three times over\n\nOnly a plain name fits inside `{ }`. Anything with a dot goes after a comma instead.\n\n**Use them for** comparing names without minding capitals (turn both into capitals first), checking that a password is long enough with `.len()`, looking for a word in a message with `.contains()`, or drawing a line under a title with `.repeat()`.",
      "walk": "fn main() {\n    let name = \"Bolt\";\n    let loud = name.to_uppercase();\n    println!(\"{loud}\");\n    println!(\"{name}: {}\", name.len());\n    println!(\"{}\", name.contains(\"ol\"));\n    println!(\"{}\", \"-\".repeat(5));\n}",
      "short": "Use text tools with a dot, like `name.len()`. Put them after the comma in `println!`.\nGood to know: `.len()` is right for A to Z. An é or an emoji counts as more than one. `.chars().count()` counts every letter as one.",
      "trace": [
       [
        2,
        [
         [
          "name",
          "\"Bolt\""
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
          "\"Bolt\""
         ],
         [
          "loud",
          "\"BOLT\""
         ]
        ],
        "",
        "A new copy in capitals. name stays the same."
       ],
       [
        4,
        [
         [
          "name",
          "\"Bolt\""
         ],
         [
          "loud",
          "\"BOLT\""
         ]
        ],
        "BOLT\n",
        ""
       ],
       [
        5,
        [
         [
          "name",
          "\"Bolt\""
         ],
         [
          "loud",
          "\"BOLT\""
         ]
        ],
        "Bolt: 4\n",
        "{name} is filled by the name, and {} by what's after the comma."
       ],
       [
        6,
        [
         [
          "name",
          "\"Bolt\""
         ],
         [
          "loud",
          "\"BOLT\""
         ]
        ],
        "true\n",
        "There is an ol inside Bolt."
       ],
       [
        7,
        [
         [
          "name",
          "\"Bolt\""
         ],
         [
          "loud",
          "\"BOLT\""
         ]
        ],
        "-----\n",
        "One dash, five times."
       ]
      ],
      "ask": [
       "length of a word",
       "uppercase",
       "lowercase",
       "replace text"
      ]
     },
     {
      "kind": "learn",
      "title": "&str and String",
      "text": "Some text never changes, like the word `Score` on a screen. Other text is made while the program runs, like a label with the player's name in it. Keeping fixed text is quick and simple. Text that can grow needs its own space in memory, and more space when it gets longer. Rust has a type for each.\n\n- `\"hello\"` in your code is a `&str`, said \"string slice\". It's fixed. You can read it but not make it longer.\n- A `String` is text you own. It can grow.\n\n`\"hello\".to_string()` makes a `String` from a `&str`.\n\nThe `format!` macro works just like `println!`, but gives you a new `String` instead of printing it. It's the easy way to join things.\n\n**Which one?** Text you just print or compare can stay a `&str`. Make a `String` when you build new text, or want to change it.",
      "walk": "fn main() {\n    let name = \"Bolt\";\n    let owned = name.to_string();\n    let label = format!(\"<{owned}> no. {}\", 7);\n    println!(\"{label}\");\n}",
      "short": "Text in quotes is a fixed `&str`. `.to_string()` or `format!` gives you a `String`.",
      "trace": [
       [
        2,
        [
         [
          "name",
          "\"Bolt\""
         ]
        ],
        "",
        "Fixed text, a &str."
       ],
       [
        3,
        [
         [
          "name",
          "\"Bolt\""
         ],
         [
          "owned",
          "\"Bolt\""
         ]
        ],
        "",
        "A String copy that we own."
       ],
       [
        4,
        [
         [
          "name",
          "\"Bolt\""
         ],
         [
          "owned",
          "\"Bolt\""
         ],
         [
          "label",
          "\"<Bolt> no. 7\""
         ]
        ],
        "",
        "format! fills the gaps and keeps everything else as it is."
       ],
       [
        5,
        [
         [
          "name",
          "\"Bolt\""
         ],
         [
          "owned",
          "\"Bolt\""
         ],
         [
          "label",
          "\"<Bolt> no. 7\""
         ]
        ],
        "<Bolt> no. 7\n",
        ""
       ]
      ],
      "ask": [
       "difference between &str and String",
       "what is &str",
       "join text",
       "format!"
      ]
     },
     {
      "kind": "learn",
      "title": "Growing a String",
      "text": "Sometimes you don't have all the text at once. A secret message is decoded one letter at a time. A robot writes down its route move by move. You need text that you can add to as you go.\n\nThat's a `String` marked `mut`.\n\n- `String::new()` makes an empty one\n- `.push('A')` adds one letter. One letter goes in **single** quotes\n- `.push_str(\"BC\")` adds text. Text goes in **double** quotes\n\nNo space is added for you.\n\n**Not worth it** when you already have all the parts. Then one `format!` is shorter.",
      "walk": "fn main() {\n    let mut word = String::new();\n    word.push('g');\n    word.push_str(\"ear\");\n    println!(\"{word}\");\n}",
      "short": "`push` adds one letter in single quotes. `push_str` adds text in double quotes.",
      "trace": [
       [
        2,
        [
         [
          "word",
          "\"\""
         ]
        ],
        "",
        "Empty, but ready to grow."
       ],
       [
        3,
        [
         [
          "word",
          "\"g\""
         ]
        ],
        "",
        "One letter added."
       ],
       [
        4,
        [
         [
          "word",
          "\"gear\""
         ]
        ],
        "",
        "Three more."
       ],
       [
        5,
        [
         [
          "word",
          "\"gear\""
         ]
        ],
        "gear\n",
        ""
       ]
      ],
      "ask": [
       "add to text",
       "push_str",
       "add a letter"
      ]
     }
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "",
     "code": "fn main() {\n    let mut s = \"go\".to_string();\n    s.push_str(\"al\");\n    println!(\"{s}\");\n}\n",
     "options": [
      "go",
      "go al",
      "goal",
      "Error"
     ],
     "why": "`push_str` adds to the end of a `String`, with no space.",
     "answer": 2
    }
   },
   {
    "id": "input",
    "title": "Input",
    "glyph": "read_line",
    "blurb": "Ask a question, use the answer",
    "steps": [
     {
      "kind": "code",
      "title": "Ask a name",
      "id": "input-1",
      "text": "Find the four steps in this program. Then run it and type an answer.\n\nAdd a second question of your own if you like.",
      "code": "use std::io;\n\nfn main() {\n    println!(\"What's your name?\");\n    let mut name = String::new();\n    io::stdin().read_line(&mut name).unwrap();\n    let name = name.trim();\n    println!(\"Hello, {name}!\");\n}\n"
     },
     {
      "kind": "code",
      "title": "Add two numbers",
      "id": "input-2",
      "text": "`ask` is at the top, ready to use. Run it, type 20 and 22, and look at what goes wrong.\n\nThen make the program print the two numbers **added up**.",
      "code": "use std::io;\n\nfn ask(question: &str) -> String {\n    println!(\"{question}\");\n    let mut answer = String::new();\n    io::stdin().read_line(&mut answer).unwrap();\n    answer.trim().to_string()\n}\n\nfn main() {\n    let a = ask(\"First number?\");\n    let b = ask(\"Second number?\");\n    println!(\"{a}{b}\");\n}\n",
      "check": "const x = run(20, 22);\nneed(!numbers(x.lines.at(-1)).includes(2022), 'I typed 20 and 22 and got 2022. The answers are still text. Turn them into numbers.');\nneed(numbers(x.lines.at(-1)).includes(42), `I typed 20 and 22 and wanted 42. The last line was: ${x.lines.at(-1)}`);",
      "solution": "use std::io;\n\nfn ask(question: &str) -> String {\n    println!(\"{question}\");\n    let mut answer = String::new();\n    io::stdin().read_line(&mut answer).unwrap();\n    answer.trim().to_string()\n}\n\nfn main() {\n    let a: i32 = ask(\"First number?\").parse().unwrap();\n    let b: i32 = ask(\"Second number?\").parse().unwrap();\n    println!(\"{}\", a + b);\n}",
      "hints": [
       "`ask(...)` gives you text. Add `.parse().unwrap()` to turn it into a number, and say which type you want.",
       "`let a: i32 = ask(\"First number?\").parse().unwrap();`"
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: trip timer",
      "id": "input-3",
      "text": "Ask for a distance in metres and then a speed in metres per second. Print how many seconds the trip takes.\n\nDecimals must work: 5 metres at 2 metres per second takes 2.5 seconds.",
      "code": "use std::io;\n\nfn ask(question: &str) -> String {\n    println!(\"{question}\");\n    let mut answer = String::new();\n    io::stdin().read_line(&mut answer).unwrap();\n    answer.trim().to_string()\n}\n\nfn main() {\n    let distance = ask(\"How far, in metres?\");\n}\n",
      "check": "const last = x => numbers(x.lines.slice(-2).join(' '));\nlet x = run(5, 2);\nneed(last(x).includes(2.5), `I typed 5 and 2 and wanted 2.5 at the end. I got: ${x.lines.at(-1)}`);\nx = run(30, 4);\nneed(last(x).includes(7.5), `I typed 30 and 4 and wanted 7.5. I got: ${x.lines.at(-1)}`);",
      "solution": "use std::io;\n\nfn ask(question: &str) -> String {\n    println!(\"{question}\");\n    let mut answer = String::new();\n    io::stdin().read_line(&mut answer).unwrap();\n    answer.trim().to_string()\n}\n\nfn main() {\n    let distance: f64 = ask(\"How far, in metres?\").parse().unwrap();\n    let speed: f64 = ask(\"How fast?\").parse().unwrap();\n    println!(\"It takes {} seconds\", distance / speed);\n}",
      "hints": [
       "Time is distance divided by speed.",
       "Use `f64` for both, so that decimals work: `let speed: f64 = ask(\"How fast?\").parse().unwrap();`"
      ]
     }
    ],
    "flow": [
     "L1",
     1,
     "L2",
     "L3",
     2,
     3
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "Asking takes four steps",
      "text": "A program that never asks anything does the same thing every time. A quiz, a calculator or a game needs to hear from the person using it.\n\nPython has `input()`. Rust makes you do each part yourself:\n\n- print the question with `println!`\n- make an empty `String` for the answer\n- `io::stdin().read_line(&mut name).unwrap();` waits for someone to type, and puts the line into `name`\n- `.trim()` it, because the Enter key gets stored too\n\n`&mut name` lends your String to `read_line` so that it can write inside. `.unwrap()` means \"if that goes wrong, just stop the program\". Both get their own lesson later. For now, copy the line as it is.\n\n`use std::io;` at the very top brings in Rust's tools for typing and printing.",
      "walk": "fn main() {\n    let typed = \"Asha\\n\".to_string();\n    let name = typed.trim();\n    println!(\"Hi, {name}!\");\n}",
      "short": "Read with `io::stdin().read_line(&mut text).unwrap();` and clean up with `.trim()`.",
      "trace": [
       [
        2,
        [
         [
          "typed",
          "\"Asha\\n\""
         ]
        ],
        "",
        "Pretend someone typed Asha. The \\n on the end is the Enter key."
       ],
       [
        3,
        [
         [
          "typed",
          "\"Asha\\n\""
         ],
         [
          "name",
          "\"Asha\""
         ]
        ],
        "",
        "trim cuts spaces and Enter off both ends."
       ],
       [
        4,
        [
         [
          "typed",
          "\"Asha\\n\""
         ],
         [
          "name",
          "\"Asha\""
         ]
        ],
        "Hi, Asha!\n",
        "Without trim, the ! would land on the next line."
       ]
      ],
      "ask": [
       "get input",
       "ask the user",
       "read_line",
       "stdin"
      ]
     },
     {
      "kind": "learn",
      "title": "From text to a number",
      "text": "Ask for someone's age, and they type 12. You'd like to work out how old they'll be next year. But the keyboard only sends letters and signs, so your program gets the text `\"12\"`, not the number.\n\nYou can't do sums with text, even if it looks like a number.\n\n`.parse()` turns text into a number. You have to say which kind you want, with a type after the variable's name: `i32` for whole numbers, `f64` for decimals.\n\nText might not be a number at all, so `.parse()` can go wrong. `.unwrap()` means \"just stop the program if it does\". You'll learn a kinder way later.\n\n**Leave it as text** if you'll never do sums with it. A phone number is the classic case: as a number, it would lose the 0 at the front.",
      "walk": "fn main() {\n    let typed = \"12\";\n    let age: i32 = typed.parse().unwrap();\n    println!(\"Next year: {}\", age + 1);\n    let metres: f64 = \"2.5\".parse().unwrap();\n    println!(\"{}\", metres * 2.0);\n}",
      "short": "`let n: i32 = text.parse().unwrap();` turns text into a whole number. Use `f64` for decimals.",
      "trace": [
       [
        2,
        [
         [
          "typed",
          "\"12\""
         ]
        ],
        "",
        "Text, because of the quotes."
       ],
       [
        3,
        [
         [
          "typed",
          "\"12\""
         ],
         [
          "age",
          "12"
         ]
        ],
        "",
        "Now it's a number. The : i32 says which kind."
       ],
       [
        4,
        [
         [
          "typed",
          "\"12\""
         ],
         [
          "age",
          "12"
         ]
        ],
        "Next year: 13\n",
        ""
       ],
       [
        5,
        [
         [
          "typed",
          "\"12\""
         ],
         [
          "age",
          "12"
         ],
         [
          "metres",
          "2.5"
         ]
        ],
        "",
        "f64 is for decimals."
       ],
       [
        6,
        [
         [
          "typed",
          "\"12\""
         ],
         [
          "age",
          "12"
         ],
         [
          "metres",
          "2.5"
         ]
        ],
        "5\n",
        ""
       ]
      ],
      "ask": [
       "text to number",
       "parse",
       "what does unwrap do",
       "ask for a number"
      ]
     },
     {
      "kind": "learn",
      "title": "A helper called ask",
      "text": "Four steps for every question is a lot of typing, and in a quiz with ten questions you'd write them ten times. When you need the same steps again and again, put them in one place and give them a name. The next programs come with a helper function called `ask` that does them all.\n\nYou don't need to understand the inside of it yet. Functions have their own lesson soon. Use it like `input()` in Python:\n\n- `ask(\"How old are you?\")` prints the question, waits, and gives you the answer as text\n- `ask(\"How old are you?\").parse().unwrap()` turns that answer straight into a number\n\nSo one whole question fits on one line:\n\n`let age: i32 = ask(\"How old are you?\").parse().unwrap();`",
      "short": "`let n: i32 = ask(\"...\").parse().unwrap();` asks a question and gives you a number.",
      "ask": [
       "ask function",
       "shorter input"
      ]
     }
    ]
   },
   {
    "id": "if",
    "title": "Decisions",
    "glyph": "if x < 10 {",
    "blurb": "Do different things at different times",
    "steps": [
     {
      "kind": "code",
      "title": "Wall ahead",
      "id": "if-1",
      "text": "No brackets round the question, but curly ones round the code.\n\nRun it, then change `distance` until you've seen all three messages.",
      "code": "fn main() {\n    let distance = 12;\n\n    if distance < 5 {\n        println!(\"Stop!\");\n    } else if distance < 20 {\n        println!(\"Slow down\");\n    } else {\n        println!(\"Full speed\");\n    }\n}\n"
     },
     {
      "kind": "code",
      "title": "Two things at once",
      "id": "if-2",
      "text": "The robot may only start when the battery is above 20 **and** the door is closed.\n\nAdd the second test to the `if`. Print `Start` or `Wait`.",
      "code": "fn main() {\n    let battery = 50;\n    let door_closed = false;\n\n    if battery > 20 {\n        println!(\"Start\");\n    } else {\n        println!(\"Wait\");\n    }\n}\n",
      "check": "const t = (battery, door_closed) => /start/i.test(withValues({battery, door_closed}).lines.at(-1)) ? 'Start' : 'Wait';\nneed(/wait/i.test(withValues({battery: 50, door_closed: 'false'}).lines.at(-1)), 'When the door is open, it should print Wait.');\nneed(t(50, 'true') === 'Start', 'With battery 50 and the door closed it should print Start.');\nneed(t(10, 'true') === 'Wait', 'With battery 10 it should print Wait, even with the door closed.');",
      "solution": "fn main() {\n    let battery = 50;\n    let door_closed = false;\n\n    if battery > 20 && door_closed {\n        println!(\"Start\");\n    } else {\n        println!(\"Wait\");\n    }\n}",
      "hints": [
       "`if first_thing && second_thing {`",
       "`door_closed` is already true or false, so it doesn't need `== true`."
      ]
     },
     {
      "kind": "predict",
      "title": "First one wins",
      "id": "if-3",
      "text": "",
      "code": "fn main() {\n    let n = 30;\n    if n > 10 {\n        println!(\"A\");\n    } else if n > 20 {\n        println!(\"B\");\n    } else {\n        println!(\"C\");\n    }\n}\n",
      "options": [
       "A",
       "B",
       "A B",
       "C"
      ],
      "why": "30 is more than 10, so the first choice runs and the rest are skipped, even though 30 is more than 20 too.",
      "answer": 0
     },
     {
      "kind": "code",
      "title": "Final challenge: battery light",
      "id": "if-4",
      "text": "Print one colour for the battery level:\n\n- `green` for 60 or more\n- `orange` for 20 to 59\n- `red` for less than 20",
      "code": "fn main() {\n    let level = 60;\n}\n",
      "check": "for (const [v, w] of [[60, 'green'], [59, 'orange'], [20, 'orange'], [19, 'red']]) {\n  const got = withValues({level: v}).lines.join(' / '), seen = ['green', 'orange', 'red'].filter(c => new RegExp(`\\\\b${c}\\\\b`, 'i').test(got));\n  need(seen.join() === w, `When level is ${v} it should print only ${w}. I got: ${got}`);\n}",
      "solution": "fn main() {\n    let level = 60;\n    if level >= 60 {\n        println!(\"green\");\n    } else if level >= 20 {\n        println!(\"orange\");\n    } else {\n        println!(\"red\");\n    }\n}",
      "hints": [
       "Test the highest level first. `>=` means \"this much or more\"."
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
     4
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "if, else if, else",
      "text": "A robot that always does the same thing drives straight into the wall. To be useful it has to choose: too close, stop. Getting near, slow down. Nothing ahead, go.\n\nThat's `if`, the same idea as in Python with different clothes on. The code for each choice goes in curly brackets, and `elif` is written `else if`.\n\nYou compare with `<`, `>`, `==` (the same), `!=` (not the same), `<=` (this much or less) and `>=` (this much or more).\n\nRust checks from the top and takes the **first** choice that's true. The rest are skipped, even if they're true as well.\n\n**Use it for** anything that depends on a value: is the password right, who won, which ticket price fits this age.",
      "walk": "fn main() {\n    let distance = 8;\n    if distance < 5 {\n        println!(\"Stop\");\n    } else if distance < 20 {\n        println!(\"Slow down\");\n    } else {\n        println!(\"Full speed\");\n    }\n}",
      "short": "`if test { } else if test { } else { }`. The first true one wins.",
      "trace": [
       [
        2,
        [
         [
          "distance",
          "8"
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "distance",
          "8"
         ]
        ],
        "",
        "Is 8 less than 5? No, so skip its brackets."
       ],
       [
        5,
        [
         [
          "distance",
          "8"
         ]
        ],
        "",
        "Is 8 less than 20? Yes, go in."
       ],
       [
        6,
        [
         [
          "distance",
          "8"
         ]
        ],
        "Slow down\n",
        "Only this one runs. The else is skipped."
       ]
      ],
      "ask": [
       "if else",
       "make a decision",
       "elif in rust",
       "compare",
       "what does == do"
      ]
     },
     {
      "kind": "learn",
      "title": "and, or, not",
      "text": "A roller coaster lets you on if you're tall enough **and** have a ticket. A robot stops if it sees a wall **or** the battery is empty. One question isn't always enough.\n\nA variable can hold `true` or `false`, with small letters. The type is called `bool`.\n\nYou could put one `if` inside another, but joining the questions is shorter:\n\n- `a && b` is and: both must be true\n- `a || b` is or: one is enough\n- `!a` is not: it swaps true and false",
      "walk": "fn main() {\n    let speed = 40;\n    let raining = true;\n    if speed > 30 && raining {\n        println!(\"Brake early\");\n    }\n    if speed > 90 || !raining {\n        println!(\"Not printed\");\n    }\n}",
      "short": "`&&` means and, `||` means or, `!` means not.",
      "trace": [
       [
        2,
        [
         [
          "speed",
          "40"
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "speed",
          "40"
         ],
         [
          "raining",
          "true"
         ]
        ],
        "",
        "true with a small t."
       ],
       [
        4,
        [
         [
          "speed",
          "40"
         ],
         [
          "raining",
          "true"
         ]
        ],
        "",
        "40 > 30 is true, and raining is true. Both, so go in."
       ],
       [
        5,
        [
         [
          "speed",
          "40"
         ],
         [
          "raining",
          "true"
         ]
        ],
        "Brake early\n",
        ""
       ],
       [
        7,
        [
         [
          "speed",
          "40"
         ],
         [
          "raining",
          "true"
         ]
        ],
        "",
        "40 > 90 is false, and !raining is false. Neither, so skip it."
       ]
      ],
      "ask": [
       "what does && do",
       "what does || do",
       "two conditions"
      ]
     },
     {
      "kind": "learn",
      "title": "An if can give you a value",
      "text": "Often an `if` has just one job: to pick which value goes into a variable. The long way is to make a `mut` variable first, and then set it in each choice. That's more lines, and the variable stays changeable for no reason.\n\nIn Rust, an `if` can hand back a value, and you can store it with `let`. The last thing in each pair of brackets is the value, with **no semicolon** after it.\n\nYou can use this in the challenge that comes next, or write it the long way. Both are fine.\n\n**Use it when** you're choosing between two short values, like `\"win\"` or `\"lose\"`. **Stick with a normal if** when each choice does several things.",
      "walk": "fn main() {\n    let battery = 15;\n    let light = if battery < 20 { \"red\" } else { \"green\" };\n    println!(\"{light}\");\n}",
      "short": "`let light = if test { \"red\" } else { \"green\" };`",
      "trace": [
       [
        2,
        [
         [
          "battery",
          "15"
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "battery",
          "15"
         ],
         [
          "light",
          "\"red\""
         ]
        ],
        "",
        "15 is less than 20, so the first value is stored."
       ],
       [
        4,
        [
         [
          "battery",
          "15"
         ],
         [
          "light",
          "\"red\""
         ]
        ],
        "red\n",
        ""
       ]
      ],
      "ask": [
       "if in one line",
       "set a variable with if"
      ]
     }
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "",
     "code": "fn main() {\n    let n = 12;\n    let size = if n > 10 { \"big\" } else { \"small\" };\n    println!(\"{size}\");\n}\n",
     "options": [
      "12",
      "big",
      "small",
      "Error"
     ],
     "why": "An `if` can give back a value. 12 is more than 10, so `size` is `\"big\"`.",
     "answer": 1
    }
   },
   {
    "id": "for",
    "title": "For loops",
    "glyph": "for i in 0..5",
    "blurb": "Repeat without copy and paste",
    "steps": [
     {
      "kind": "code",
      "title": "Count",
      "id": "for-1",
      "text": "Run it. Then make it count from 1 to 10, with the 10 included.",
      "code": "fn main() {\n    for i in 0..5 {\n        println!(\"Lap {i}\");\n    }\n}\n"
     },
     {
      "kind": "code",
      "title": "Countdown",
      "id": "for-2",
      "text": "Print 5, 4, 3, 2, 1 and then `Lift off`.",
      "code": "fn main() {\n    for i in 1..4 {\n        println!(\"{i}\");\n    }\n    println!(\"Lift off\");\n}\n",
      "check": "need(numbers(out).join() === '5,4,3,2,1', `I want 5, 4, 3, 2, 1. You printed: ${numbers(out).join(', ') || 'no numbers'}`);\nneed(/lift.?off/i.test(lines.at(-1)), 'Finish with Lift off.');\nneed(has(/\\b(for|while|loop)\\b/), 'Use a loop to do the counting.');",
      "solution": "fn main() {\n    for i in (1..=5).rev() {\n        println!(\"{i}\");\n    }\n    println!(\"Lift off\");\n}",
      "hints": [
       "To include the 5, the range is `1..=5`.",
       "`for i in (1..=5).rev() {`"
      ]
     },
     {
      "kind": "arrange",
      "title": "A triangle of stars",
      "id": "for-3",
      "text": "Build a program that prints one star, then two, then three. One line isn't needed.",
      "code": "fn main() {\n    for n in 1..=3 {\n        println!(\"{}\", \"*\".repeat(n));\n    }\n}\n",
      "extra": "    for n in 1..3 {",
      "check": "need(lines.join() === '*,**,***', `I want three lines of stars. You printed: ${lines.join(' / ')}`);"
     },
     {
      "kind": "code",
      "title": "Final challenge: only the threes",
      "id": "for-4",
      "text": "Add up every number from 1 to `limit` that divides by 3 with nothing left over. Include `limit` itself. Print the total.\n\nFor 10 that's 3 + 6 + 9 = 18.",
      "code": "fn main() {\n    let limit = 10;\n    let mut total = 0;\n\n    println!(\"{total}\");\n}\n",
      "check": "const ten = withValues({limit: 10}).lines.at(-1);\nneed(numbers(ten).includes(18), `For 10 the total is 18. You printed: ${ten}`);\nneed(numbers(withValues({limit: 12}).lines.at(-1)).includes(30), 'It works for 10. When limit is 12 the total should be 30, because 12 counts too.');",
      "solution": "fn main() {\n    let limit = 10;\n    let mut total = 0;\n    for n in 1..=limit {\n        if n % 3 == 0 {\n            total += n;\n        }\n    }\n    println!(\"{total}\");\n}",
      "hints": [
       "`n % 3 == 0` is true when nothing is left over.",
       "Loop with `for n in 1..=limit`, and put an `if` inside."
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
     "L4",
     4
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "Counting with a range",
      "text": "You could print ten lines by writing `println!` ten times. But what about a thousand? Or a number that the player chooses? A `for` loop says it once and repeats it.\n\n`0..5` is a range, like `range(5)` in Python: 0, 1, 2, 3, 4. The end isn't included.\n\nWant the end too? Write `1..=5`. Read the `=` as \"up to and including\".\n\nThe code to repeat goes in curly brackets. `print!` without the `ln` prints without starting a new line.\n\n**Use `for`** when you know how many times: 10 laps, 5 questions, every seat in a row.",
      "walk": "fn main() {\n    for lap in 0..2 {\n        println!(\"Lap {lap}\");\n    }\n    for n in 1..=2 {\n        println!(\"Gate {n}\");\n    }\n}",
      "short": "`0..5` stops before 5. `1..=5` includes 5.",
      "trace": [
       [
        2,
        [
         [
          "lap",
          "0"
         ]
        ],
        "",
        "First time round. A range like 0..2 starts at 0."
       ],
       [
        3,
        [
         [
          "lap",
          "0"
         ]
        ],
        "Lap 0\n",
        ""
       ],
       [
        2,
        [
         [
          "lap",
          "1"
         ]
        ],
        "",
        "Second time."
       ],
       [
        3,
        [
         [
          "lap",
          "1"
         ]
        ],
        "Lap 1\n",
        "0..2 stops before 2, so this loop is over."
       ],
       [
        5,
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
        6,
        [
         [
          "n",
          "1"
         ]
        ],
        "Gate 1\n",
        ""
       ],
       [
        5,
        [
         [
          "n",
          "2"
         ]
        ],
        "",
        "The = means the 2 is included."
       ],
       [
        6,
        [
         [
          "n",
          "2"
         ]
        ],
        "Gate 2\n",
        ""
       ]
      ],
      "ask": [
       "loop",
       "what does ..= do",
       "repeat something",
       "for loop",
       "do something 10 times",
       "what does .. do",
       "range",
       "count to 10",
       "what is a loop"
      ]
     },
     {
      "kind": "learn",
      "title": "Backwards, and in jumps",
      "text": "A rocket counts down. A ruler has a big mark every 5. You could work those numbers out from a normal loop with a sum, but it's easy to be one off. It's safer to ask for exactly the numbers you want.\n\nA range can do more than count up. Put brackets round it, then a dot and what you want:\n\n- `(1..=3).rev()` goes backwards: 3, 2, 1\n- `(0..10).step_by(5)` jumps: 0, 5\n\nAlways write the range from small to big. `.rev()` does the turning round.",
      "walk": "fn main() {\n    for n in (1..=2).rev() {\n        println!(\"{n}\");\n    }\n    for n in (0..10).step_by(5) {\n        println!(\"{n}\");\n    }\n}",
      "short": "`(1..=5).rev()` counts down. `(0..10).step_by(2)` counts in twos.",
      "trace": [
       [
        2,
        [
         [
          "n",
          "2"
         ]
        ],
        "",
        "Backwards, so the 2 comes first."
       ],
       [
        3,
        [
         [
          "n",
          "2"
         ]
        ],
        "2\n",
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
        ""
       ],
       [
        3,
        [
         [
          "n",
          "1"
         ]
        ],
        "1\n",
        ""
       ],
       [
        5,
        [
         [
          "n",
          "0"
         ]
        ],
        "",
        "A new loop, in jumps of 5."
       ],
       [
        6,
        [
         [
          "n",
          "0"
         ]
        ],
        "0\n",
        ""
       ],
       [
        5,
        [
         [
          "n",
          "5"
         ]
        ],
        "",
        ""
       ],
       [
        6,
        [
         [
          "n",
          "5"
         ]
        ],
        "5\n",
        "The next would be 10, but 0..10 stops before it."
       ]
      ],
      "ask": [
       "count down",
       "count in twos",
       "step"
      ]
     },
     {
      "kind": "learn",
      "title": "Use the counter inside the loop",
      "text": "If a loop does exactly the same thing each time, you get ten equal lines. Real jobs are mostly **nearly** the same each time: question 1, question 2, question 3, or a times table.\n\nWhat's different is the loop's variable. It's a normal number, so you can use it in the work.\n\nYou've seen `\"-\".repeat(5)`, which gives you five dashes. With the loop's number inside, every line can be different. That's how you draw a bar chart with text: a bigger number gets a longer bar.",
      "walk": "fn main() {\n    for n in 2..=3 {\n        println!(\"{n} {}\", \"=\".repeat(n));\n    }\n}",
      "short": "`\"*\".repeat(n)` gives you n stars.",
      "trace": [
       [
        2,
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
        3,
        [
         [
          "n",
          "2"
         ]
        ],
        "2 ==\n",
        "A bar of two signs, because n is 2."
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
        ""
       ],
       [
        3,
        [
         [
          "n",
          "3"
         ]
        ],
        "3 ===\n",
        "Now there are three."
       ]
      ],
      "ask": [
       "print stars",
       "triangle of stars",
       "repeat text"
      ]
     },
     {
      "kind": "learn",
      "title": "Adding up in a loop",
      "text": "How many points did you get in the whole game? How far did the robot drive today? The numbers come one at a time, and you want one answer at the end. So keep a running total, as you would on paper.\n\nMake a `mut` variable **before** the loop and add to it **inside**. Print it after the loop, when it's finished.\n\nAn `if` inside the loop picks which numbers count. `n % 2 == 0` asks \"is nothing left over when I divide n by 2?\", so it's true for even numbers.\n\n**The same pattern works for** counting: add 1 instead of `n`. You'll meet it in nearly every program you write.",
      "walk": "fn main() {\n    let mut total = 0;\n    for n in 1..=4 {\n        if n % 2 == 0 {\n            total += n;\n        }\n    }\n    println!(\"{total}\");\n}",
      "short": "Make the total before the loop, add to it inside, and print it after.",
      "trace": [
       [
        2,
        [
         [
          "total",
          "0"
         ]
        ],
        "",
        "Start at nothing."
       ],
       [
        3,
        [
         [
          "total",
          "0"
         ],
         [
          "n",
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
          "total",
          "0"
         ],
         [
          "n",
          "1"
         ]
        ],
        "",
        "1 leaves 1 over, so skip it."
       ],
       [
        3,
        [
         [
          "total",
          "0"
         ],
         [
          "n",
          "2"
         ]
        ],
        "",
        ""
       ],
       [
        4,
        [
         [
          "total",
          "0"
         ],
         [
          "n",
          "2"
         ]
        ],
        "",
        "Nothing left over. Go in."
       ],
       [
        5,
        [
         [
          "total",
          "2"
         ],
         [
          "n",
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
          "total",
          "2"
         ],
         [
          "n",
          "3"
         ]
        ],
        "",
        ""
       ],
       [
        4,
        [
         [
          "total",
          "2"
         ],
         [
          "n",
          "3"
         ]
        ],
        "",
        "Skip."
       ],
       [
        3,
        [
         [
          "total",
          "2"
         ],
         [
          "n",
          "4"
         ]
        ],
        "",
        ""
       ],
       [
        4,
        [
         [
          "total",
          "2"
         ],
         [
          "n",
          "4"
         ]
        ],
        "",
        "Go in."
       ],
       [
        5,
        [
         [
          "total",
          "6"
         ],
         [
          "n",
          "4"
         ]
        ],
        "",
        ""
       ],
       [
        8,
        [
         [
          "total",
          "6"
         ]
        ],
        "6\n",
        "2 + 4. The loop is over, and n is gone."
       ]
      ],
      "ask": [
       "total",
       "sum",
       "add up numbers"
      ]
     }
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "",
     "code": "fn main() {\n    for i in 1..4 {\n        print!(\"{i} \");\n    }\n}\n",
     "options": [
      "1 2 3 4",
      "1 2 3",
      "0 1 2 3",
      "Error"
     ],
     "why": "`1..4` stops before 4. `1..=4` would include it.",
     "answer": 1
    }
   },
   {
    "id": "while",
    "title": "While loops",
    "glyph": "loop { }",
    "blurb": "Keep going until something changes",
    "steps": [
     {
      "kind": "code",
      "title": "Drain the battery",
      "id": "while-1",
      "text": "This uses 30 each lap. Run it and follow the numbers.\n\nThen change `battery > 0` to `battery >= 30`. What's better about that?",
      "code": "fn main() {\n    let mut battery = 100;\n    while battery > 0 {\n        battery -= 30;\n        println!(\"Lap done, {battery}% left\");\n    }\n}\n"
     },
     {
      "kind": "code",
      "title": "A loop that never ends",
      "id": "while-2",
      "text": "This one never stops. Run it. After a while the kit gives up, or you can press **Stop**.\n\nThen fix it so that it prints 3, 2, 1.",
      "code": "fn main() {\n    let mut n = 3;\n    while n > 0 {\n        println!(\"{n}\");\n    }\n}\n",
      "check": "need(numbers(out).join() === '3,2,1', `I want 3, 2, 1. You printed: ${lines.join(', ')}`);",
      "solution": "fn main() {\n    let mut n = 3;\n    while n > 0 {\n        println!(\"{n}\");\n        n -= 1;\n    }\n}",
      "hints": [
       "Something in the loop has to change `n`, or it stays 3 for ever."
      ]
     },
     {
      "kind": "predict",
      "title": "Break with a value",
      "id": "while-3",
      "text": "",
      "code": "fn main() {\n    let mut n = 10;\n    let found = loop {\n        n += 1;\n        if n % 4 == 0 {\n            break n;\n        }\n    };\n    println!(\"{found}\");\n}\n",
      "options": [
       "10",
       "11",
       "12",
       "Error"
      ],
      "why": "11 doesn't divide by 4. 12 does, so the loop breaks and hands 12 to `found`.",
      "answer": 2
     },
     {
      "kind": "code",
      "title": "Final challenge: savings",
      "id": "while-4",
      "text": "You start with `money` and save 15 every week. Print how many weeks it takes to reach **at least** 100.\n\nStarting from 40 that's 4 weeks.",
      "code": "fn main() {\n    let mut money = 40;\n    let mut weeks = 0;\n\n    println!(\"{weeks}\");\n}\n",
      "check": "const from = withValues({money: 40}).lines.at(-1);\nneed(numbers(from).includes(4), `From 40 it takes 4 weeks. Your last line was: ${from}`);\nneed(numbers(withValues({money: 85}).lines.at(-1)).includes(1), 'Starting from 85, one week reaches exactly 100, so the answer is 1.');\nneed(numbers(withValues({money: 100}).lines.at(-1)).includes(0), 'Starting from 100 it should take 0 weeks.');",
      "solution": "fn main() {\n    let mut money = 40;\n    let mut weeks = 0;\n    while money < 100 {\n        money += 15;\n        weeks += 1;\n    }\n    println!(\"{weeks}\");\n}",
      "hints": [
       "Keep going while the money is less than 100. Count each time round."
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
    "learn": [
     {
      "kind": "learn",
      "title": "while",
      "text": "Fill a glass from the tap. You don't say \"pour for 7 seconds\". You pour **until** it's full. When you don't know how many times something will take, a `for` loop doesn't fit.\n\n`while` keeps going round as long as its test is true, as in Python. The test is checked before each time round.\n\nSomething inside the loop has to change, or the test stays true for ever and the program never ends.\n\n**Use `while` for** \"until something happens\": the battery is low, the player has no lives left. **Use `for`** when you can count the rounds before you start.",
      "walk": "fn main() {\n    let mut fuel = 5;\n    while fuel > 0 {\n        fuel -= 3;\n        println!(\"{fuel} left\");\n    }\n    println!(\"Done\");\n}",
      "short": "`while test { }` repeats while the test is true. Change something inside, so that it can end.",
      "trace": [
       [
        2,
        [
         [
          "fuel",
          "5"
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "fuel",
          "5"
         ]
        ],
        "",
        "Is 5 more than 0? Yes."
       ],
       [
        4,
        [
         [
          "fuel",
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
          "fuel",
          "2"
         ]
        ],
        "2 left\n",
        ""
       ],
       [
        3,
        [
         [
          "fuel",
          "2"
         ]
        ],
        "",
        "Still more than 0."
       ],
       [
        4,
        [
         [
          "fuel",
          "-1"
         ]
        ],
        "",
        "It can jump past 0."
       ],
       [
        5,
        [
         [
          "fuel",
          "-1"
         ]
        ],
        "-1 left\n",
        ""
       ],
       [
        3,
        [
         [
          "fuel",
          "-1"
         ]
        ],
        "",
        "Not any more, so leave the loop."
       ],
       [
        7,
        [
         [
          "fuel",
          "-1"
         ]
        ],
        "Done\n",
        ""
       ]
      ],
      "ask": [
       "while loop",
       "repeat until",
       "infinite loop",
       "my loop never stops"
      ]
     },
     {
      "kind": "learn",
      "title": "loop and break",
      "text": "Sometimes you only find out in the **middle** of a round that you're done. Someone types a password: you have to ask first, and only then can you check it. A `while` checks at the top, before anything has been typed.\n\nSo Rust also has `loop`, which goes round for ever until it meets `break`. It's the same as `while True:` in Python, but clearer.\n\nOften a loop is looking for something. So `break` can hand back what it found, and `let` can store it.\n\n**Use it for** menus, games and asking until the answer is good. **If the test fits at the top**, `while` is easier to read.",
      "walk": "fn main() {\n    let mut size = 1;\n    let answer = loop {\n        size *= 2;\n        if size > 5 {\n            break size;\n        }\n    };\n    println!(\"{answer}\");\n}",
      "short": "`loop { }` repeats until `break`. `break value;` hands a value back.",
      "trace": [
       [
        2,
        [
         [
          "size",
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
          "size",
          "2"
         ]
        ],
        "",
        "Double it."
       ],
       [
        5,
        [
         [
          "size",
          "2"
         ]
        ],
        "",
        "Is it more than 5? No, go round again."
       ],
       [
        4,
        [
         [
          "size",
          "4"
         ]
        ],
        "",
        ""
       ],
       [
        5,
        [
         [
          "size",
          "4"
         ]
        ],
        "",
        "Still no."
       ],
       [
        4,
        [
         [
          "size",
          "8"
         ]
        ],
        "",
        ""
       ],
       [
        5,
        [
         [
          "size",
          "8"
         ]
        ],
        "",
        "Yes."
       ],
       [
        6,
        [
         [
          "size",
          "8"
         ],
         [
          "answer",
          "8"
         ]
        ],
        "",
        "Leave the loop and hand back 8."
       ],
       [
        9,
        [
         [
          "size",
          "8"
         ],
         [
          "answer",
          "8"
         ]
        ],
        "8\n",
        ""
       ]
      ],
      "ask": [
       "what does loop do",
       "stop a loop",
       "break",
       "loop forever"
      ]
     }
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "",
     "code": "fn main() {\n    let mut n = 1;\n    while n < 20 {\n        n *= 3;\n    }\n    println!(\"{n}\");\n}\n",
     "options": [
      "9",
      "18",
      "27",
      "20"
     ],
     "why": "1, 3, 9, 27. Now 27 isn't less than 20, so the loop ends.",
     "answer": 2
    }
   }
  ]
 },
 {
  "id": "toolbox",
  "title": "The toolbox",
  "blurb": "Build bigger things from smaller pieces. Start here if the basics feel easy.",
  "topics": [
   {
    "id": "functions",
    "title": "Functions",
    "glyph": "fn area(w: i32)",
    "blurb": "Say what goes in and what comes out",
    "steps": [
     {
      "kind": "code",
      "title": "Your first fn",
      "id": "functions-1",
      "text": "`greet` takes one piece of text. Run it, then call it again with your own robot's name.",
      "code": "fn greet(name: &str) {\n    println!(\"Beep! I am {name}.\");\n}\n\nfn main() {\n    greet(\"Bolt\");\n    greet(\"Turbo\");\n}\n"
     },
     {
      "kind": "code",
      "title": "Give something back",
      "id": "functions-2",
      "text": "Write `area`, which takes a width and a height and gives back the area. The types are already there. Put your code where `todo!()` is.",
      "code": "fn area(width: i32, height: i32) -> i32 {\n    todo!()\n}\n\nfn main() {\n    println!(\"{}\", area(3, 4));\n}\n",
      "check": "const x = test('for (w, h) in [(3, 4), (7, 2), (0, 5)] { println!(\"{}\", area(w, h)); }', 'fn area(width: i32, height: i32) -> i32');\nneed(x.lines.join() === '12,14,0', `area(3, 4), area(7, 2) and area(0, 5) should be 12, 14 and 0. I got ${x.lines.join(', ')}.`);",
      "solution": "fn area(width: i32, height: i32) -> i32 {\n    width * height\n}\n\nfn main() {\n    println!(\"{}\", area(3, 4));\n}",
      "hints": [
       "Area is width times height.",
       "Just `width * height`, with no semicolon."
      ]
     },
     {
      "kind": "code",
      "title": "The sneaky semicolon",
      "id": "functions-3",
      "text": "This looks right, but Rust says it gives back nothing. Read the message and fix it.",
      "code": "fn double(n: i32) -> i32 {\n    n * 2;\n}\n\nfn main() {\n    println!(\"{}\", double(21));\n}\n",
      "check": "const x = test('for n in [21, -3] { println!(\"{}\", double(n)); }', 'fn double(n: i32) -> i32');\nneed(x.lines.join() === '42,-6', `double(21) and double(-3) should be 42 and -6. I got ${x.lines.join(', ')}.`);",
      "solution": "fn double(n: i32) -> i32 {\n    n * 2\n}\n\nfn main() {\n    println!(\"{}\", double(21));\n}",
      "hints": [
       "A line that ends in a semicolon is an instruction. A line without one, at the end, is the answer."
      ]
     },
     {
      "kind": "predict",
      "title": "Two answers in one",
      "id": "functions-4",
      "text": "Follow the two values from the function into `m` and `s`.",
      "code": "fn split_time(seconds: i32) -> (i32, i32) {\n    (seconds / 60, seconds % 60)\n}\n\nfn main() {\n    let (m, s) = split_time(70);\n    println!(\"{m}:{s}\");\n}\n",
      "options": [
       "70:0",
       "1.16:10",
       "1:10",
       "Error"
      ],
      "why": "The function gives back (1, 10). `let (m, s)` takes the tuple apart into two variables.",
      "answer": 2
     },
     {
      "kind": "code",
      "title": "Final challenge: keep it safe",
      "id": "functions-5",
      "text": "A motor takes speeds from 0 to 100. Write `safe_speed`, which takes any `i32` and gives back a speed the motor can use: below 0 becomes 0, above 100 becomes 100, and the rest stay the same.",
      "code": "fn main() {\n    println!(\"{}\", safe_speed(150));\n    println!(\"{}\", safe_speed(-20));\n    println!(\"{}\", safe_speed(42));\n}\n",
      "check": "const x = test('for n in [150, -20, 42, 0, 100, 101, -1] { println!(\"={}\", safe_speed(n)); }', 'fn safe_speed(speed: i32) -> i32').lines.filter(l => l[0] === '=').map(l => l.slice(1));\nconst want = [100, 0, 42, 0, 100, 100, 0];\n[150, -20, 42, 0, 100, 101, -1].forEach((n, i) => need(+x[i] === want[i], `safe_speed(${n}) should be ${want[i]}, but I got ${x[i]}.`));",
      "solution": "fn safe_speed(speed: i32) -> i32 {\n    if speed < 0 {\n        0\n    } else if speed > 100 {\n        100\n    } else {\n        speed\n    }\n}\n\nfn main() {\n    println!(\"{}\", safe_speed(150));\n    println!(\"{}\", safe_speed(-20));\n    println!(\"{}\", safe_speed(42));\n}",
      "hints": [
       "Start with `fn safe_speed(speed: i32) -> i32 {`.",
       "Use `if`, `else if` and `else`. Each one holds just a value: `if speed < 0 { 0 } else if ...`"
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
     "L4",
     5
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "Give an input a type",
      "text": "Your program prints a cheer for Bolt, and then nearly the same cheer for Zip. If you copy the lines, you also copy the bugs, and you have to fix them twice. A function lets you write it once and use it with different values.\n\nIn Python you write `def beep(times):`. In Rust it's `fn beep(times: i32) { }`. After each input's name you say what **type** it has.\n\nYou know three types already: `i32` for whole numbers, `f64` for decimals and `&str` for text in quotes.\n\nThe types are a bit more typing. In return, Rust checks every call before the program runs, so nobody can pass text where a number belongs.\n\n**Make a function when** you're about to copy and paste code, or when a group of lines deserves a name. **Don't bother** for one short line that you use once.",
      "walk": "fn cheer(name: &str, times: i32) {\n    println!(\"{name} wins {times} times\");\n}\n\nfn main() {\n    cheer(\"Bolt\", 3);\n    cheer(\"Zip\", 1);\n}",
      "short": "`fn name(input: type) { }`. Every input needs its type.",
      "trace": [
       [
        5,
        [
         [
          "in",
          "main"
         ]
        ],
        "",
        "The program starts at main, wherever it is in the file."
       ],
       [
        1,
        [
         [
          "in",
          "cheer"
         ],
         [
          "name",
          "\"Bolt\""
         ],
         [
          "times",
          "3"
         ]
        ],
        "",
        "main calls cheer. The values go into the inputs, in order."
       ],
       [
        2,
        [
         [
          "in",
          "cheer"
         ],
         [
          "name",
          "\"Bolt\""
         ],
         [
          "times",
          "3"
         ]
        ],
        "Bolt wins 3 times\n",
        ""
       ],
       [
        7,
        [
         [
          "in",
          "main"
         ]
        ],
        "",
        "Back to main, for the next line."
       ],
       [
        1,
        [
         [
          "in",
          "cheer"
         ],
         [
          "name",
          "\"Zip\""
         ],
         [
          "times",
          "1"
         ]
        ],
        "",
        "The same function with other values."
       ],
       [
        2,
        [
         [
          "in",
          "cheer"
         ],
         [
          "name",
          "\"Zip\""
         ],
         [
          "times",
          "1"
         ]
        ],
        "Zip wins 1 times\n",
        ""
       ]
      ],
      "ask": [
       "make a function",
       "what does fn do",
       "what is a function",
       "parameter",
       "def in rust"
      ]
     },
     {
      "kind": "learn",
      "title": "Get an answer back",
      "text": "A function that prints its answer can only show it. You can't add to it, compare it or store it. If you want to **use** the answer, the function has to hand it back.\n\nSay which type comes back after an arrow `->`.\n\nThe last line of the function is the answer, with **no semicolon**. A semicolon would turn it into an instruction, and then nothing comes back. You can also write `return n * 2;`.\n\nIn the exercises you'll see `todo!()`. It means \"I haven't written this yet\". Replace it with your own code.\n\n**Example:** `price(age)` hands back a number. One part of the program can print it, another can add up the whole family.",
      "walk": "fn double(n: i32) -> i32 {\n    n * 2\n}\n\nfn main() {\n    let a = double(4);\n    let b = double(a);\n    println!(\"{b}\");\n}",
      "short": "`fn name(input: type) -> type { answer }`. Leave the semicolon off the answer.",
      "trace": [
       [
        5,
        [
         [
          "in",
          "main"
         ]
        ],
        "",
        ""
       ],
       [
        1,
        [
         [
          "in",
          "double"
         ],
         [
          "n",
          "4"
         ]
        ],
        "",
        "main calls double(4). The 4 goes into n."
       ],
       [
        2,
        [
         [
          "in",
          "double"
         ],
         [
          "n",
          "4"
         ],
         [
          "gives back",
          "8"
         ]
        ],
        "",
        "No semicolon, so this value is handed back."
       ],
       [
        6,
        [
         [
          "in",
          "main"
         ],
         [
          "a",
          "8"
         ]
        ],
        "",
        "The answer lands in a."
       ],
       [
        1,
        [
         [
          "in",
          "double"
         ],
         [
          "n",
          "8"
         ]
        ],
        "",
        "Called again with 8."
       ],
       [
        2,
        [
         [
          "in",
          "double"
         ],
         [
          "n",
          "8"
         ],
         [
          "gives back",
          "16"
         ]
        ],
        "",
        ""
       ],
       [
        7,
        [
         [
          "in",
          "main"
         ],
         [
          "a",
          "8"
         ],
         [
          "b",
          "16"
         ]
        ],
        "",
        ""
       ],
       [
        8,
        [
         [
          "in",
          "main"
         ],
         [
          "a",
          "8"
         ],
         [
          "b",
          "16"
         ]
        ],
        "16\n",
        ""
       ]
      ],
      "ask": [
       "return",
       "what does -> do",
       "give back an answer",
       "no semicolon at the end"
      ]
     },
     {
      "kind": "learn",
      "title": "Two answers at once",
      "text": "Where is the robot? You need two numbers, across and up. What are the lowest and highest scores? Two again. You could write two functions that both do the same work, or give back both answers together.\n\nPut them in brackets. That's called a tuple. Its type is written the same way: `(i32, i32)` is two whole numbers.\n\n`let (a, b) = ...` takes a tuple apart into two variables, in order.\n\n**Good for** two or three things that are easy to tell apart. With more than that, it gets hard to remember which is which. Then a struct is better, and you'll meet it soon.",
      "walk": "fn step_up(x: i32, y: i32) -> (i32, i32) {\n    (x, y + 1)\n}\n\nfn main() {\n    let (across, up) = step_up(4, 5);\n    println!(\"{across} across, {up} up\");\n}",
      "short": "`(a, b)` is a tuple. `let (x, y) = f();` takes it apart.",
      "trace": [
       [
        5,
        [
         [
          "in",
          "main"
         ]
        ],
        "",
        ""
       ],
       [
        1,
        [
         [
          "in",
          "step_up"
         ],
         [
          "x",
          "4"
         ],
         [
          "y",
          "5"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "in",
          "step_up"
         ],
         [
          "x",
          "4"
         ],
         [
          "y",
          "5"
         ],
         [
          "gives back",
          "(4, 6)"
         ]
        ],
        "",
        "Two values travel back together."
       ],
       [
        6,
        [
         [
          "in",
          "main"
         ],
         [
          "across",
          "4"
         ],
         [
          "up",
          "6"
         ]
        ],
        "",
        "The first goes into across, the second into up."
       ],
       [
        7,
        [
         [
          "in",
          "main"
         ],
         [
          "across",
          "4"
         ],
         [
          "up",
          "6"
         ]
        ],
        "4 across, 6 up\n",
        ""
       ]
      ],
      "ask": [
       "return two values",
       "tuple"
      ]
     },
     {
      "kind": "learn",
      "title": "An if can be the answer",
      "text": "Lots of functions only choose: which ticket price, which medal, which grade. You could store the choice in a variable and then give back the variable, but there's no need for the extra step.\n\nYou saw that an `if` can give you a value, and that works at the end of a function too. Each pair of brackets holds just a value, with no semicolon, and the one that's chosen is the answer.",
      "walk": "fn price(age: i32) -> i32 {\n    if age < 5 {\n        0\n    } else if age < 18 {\n        4\n    } else {\n        9\n    }\n}\n\nfn main() {\n    println!(\"{}\", price(12));\n}",
      "short": "End a function with `if`, and put a plain value in each pair of brackets.",
      "trace": [
       [
        11,
        [
         [
          "in",
          "main"
         ]
        ],
        "",
        ""
       ],
       [
        1,
        [
         [
          "in",
          "price"
         ],
         [
          "age",
          "12"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "in",
          "price"
         ],
         [
          "age",
          "12"
         ]
        ],
        "",
        "Less than 5? No."
       ],
       [
        4,
        [
         [
          "in",
          "price"
         ],
         [
          "age",
          "12"
         ]
        ],
        "",
        "Less than 18? Yes."
       ],
       [
        5,
        [
         [
          "in",
          "price"
         ],
         [
          "age",
          "12"
         ],
         [
          "gives back",
          "4"
         ]
        ],
        "",
        "Just a value, so it's what the function gives back."
       ],
       [
        12,
        [
         [
          "in",
          "main"
         ]
        ],
        "4\n",
        ""
       ]
      ],
      "ask": [
       "return from an if"
      ]
     }
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "",
     "code": "fn half(n: i32) -> i32 {\n    n / 2\n}\n\nfn main() {\n    println!(\"{}\", half(9) + 1);\n}\n",
     "options": [
      "5.5",
      "5",
      "4",
      "Error"
     ],
     "why": "`half(9)` is 4, because both are whole numbers. Then 4 + 1 is 5.",
     "answer": 1
    }
   },
   {
    "id": "vecs",
    "title": "Lists",
    "glyph": "vec![3, 1, 2]",
    "blurb": "Keep lots of things in order",
    "steps": [
     {
      "kind": "code",
      "title": "Sensor readings",
      "id": "vecs-1",
      "text": "Run it and match each line to what it prints. Then add another reading with `push`, and try `readings[9]` to see what happens.",
      "code": "fn main() {\n    let mut readings = vec![12, 15, 9];\n    readings.push(20);\n    println!(\"{:?}\", readings);\n    println!(\"First: {}\", readings[0]);\n    println!(\"How many: {}\", readings.len());\n\n    for r in &readings {\n        println!(\"{r} cm\");\n    }\n}\n"
     },
     {
      "kind": "code",
      "title": "The highest",
      "id": "vecs-2",
      "text": "Print the highest number in the list. Go through it with a loop, and remember the best one so far.",
      "code": "fn main() {\n    let scores = vec![31, 74, 52, 68];\n    let mut best = 0;\n\n    println!(\"{best}\");\n}\n",
      "check": "const first = withValues({scores: '[31, 74, 52, 68]'}).lines.at(-1);\nneed(numbers(first).includes(74), `The highest is 74. You printed: ${first}`);\nneed(numbers(withValues({scores: '[5, 2, 99, 41, 3]'}).lines.at(-1)).includes(99), 'It works for this list, but not when I put in 5, 2, 99, 41, 3.');",
      "solution": "fn main() {\n    let scores = vec![31, 74, 52, 68];\n    let mut best = 0;\n    for s in &scores {\n        if *s > best {\n            best = *s;\n        }\n    }\n    println!(\"{best}\");\n}",
      "hints": [
       "`for s in &scores {` visits each score.",
       "Because of the `&`, `s` is a borrow of a number. `*s` is the number itself: `if *s > best { best = *s; }`"
      ]
     },
     {
      "kind": "predict",
      "title": "One type only",
      "id": "vecs-3",
      "text": "",
      "code": "fn main() {\n    let stuff = vec![1, 2, \"three\"];\n    println!(\"{}\", stuff.len());\n}\n",
      "options": [
       "3",
       "2",
       "1, 2, three",
       "Error, before it runs"
      ],
      "why": "The first item is a number, so every item has to be a number.",
      "answer": 3
     },
     {
      "kind": "code",
      "title": "Final challenge: average",
      "id": "vecs-4",
      "text": "Write `average`, which takes a list of numbers and gives back the average as an `f64`. An empty list should give 0.0, not a crash.",
      "code": "fn average(list: &Vec<i32>) -> f64 {\n    todo!()\n}\n\nfn main() {\n    println!(\"{}\", average(&vec![1, 2, 3, 4]));\n}\n",
      "check": "const x = test('for v in [vec![1, 2, 3, 4], vec![10], vec![-5, 0], vec![]] { println!(\"{:.3}\", average(&v)); }', 'fn average(list: &Vec<i32>) -> f64');\n[['1, 2, 3, 4', 2.5], ['10', 10], ['-5, 0', -2.5], ['', 0]].forEach(([l, w], i) => need(+x.lines[i] === w, `The average of [${l}] should be ${w}, but I got ${x.lines[i]}.`));",
      "solution": "fn average(list: &Vec<i32>) -> f64 {\n    if list.len() == 0 {\n        return 0.0;\n    }\n    let mut total = 0;\n    for n in list {\n        total += n;\n    }\n    total as f64 / list.len() as f64\n}\n\nfn main() {\n    println!(\"{}\", average(&vec![1, 2, 3, 4]));\n}",
      "hints": [
       "Add them all up with `for n in list`, then divide by `list.len()`. There's no `&` after `in`, because `list` is a borrow already.",
       "Both sides of the `/` have to be decimals: `total as f64 / list.len() as f64`.",
       "Before that, `if list.len() == 0 { return 0.0; }`"
      ]
     }
    ],
    "flow": [
     "L1",
     "L2",
     1,
     "L3",
     2,
     3,
     "L4",
     4
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "Vec, Rust's list",
      "text": "A race has 3 runners. You could make `time1`, `time2` and `time3`. But next week there are 30, and you can't write a loop over thirty names. A list keeps them all under **one** name, however many there are.\n\nA `Vec` (say \"vek\", short for vector) is like a Python list. Make one with `vec![3, 1, 2]`.\n\n- `.push(5)` adds to the end, like `append`. The list has to be `mut`\n- `list[0]` is the first item. Positions start at 0\n- `.len()` is how many there are\n\nA plain `{}` can't show a whole list. `{:?}` can. The `?` means \"show it to a programmer\".\n\nEverything in a Vec has the **same type**. All numbers, or all text, never a mix.\n\n**Use it for** things of the same kind: scores, sensor readings, names in a queue. **Not for** facts about one thing, like a robot's name and its battery. That's what a struct is for.",
      "walk": "fn main() {\n    let mut list = vec![4, 7];\n    list.push(1);\n    println!(\"{:?}\", list);\n    println!(\"{} of {}\", list[0], list.len());\n}",
      "short": "`vec![...]` makes a list, `.push()` adds, `list[0]` is the first item, and `{:?}` shows it all.",
      "trace": [
       [
        2,
        [
         [
          "list",
          "[4, 7]"
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "list",
          "[4, 7, 1]"
         ]
        ],
        "",
        "push adds to the end."
       ],
       [
        4,
        [
         [
          "list",
          "[4, 7, 1]"
         ]
        ],
        "[4, 7, 1]\n",
        "{:?} shows the whole list."
       ],
       [
        5,
        [
         [
          "list",
          "[4, 7, 1]"
         ]
        ],
        "4 of 3\n",
        "The first item, and how many there are."
       ]
      ],
      "ask": [
       "list",
       "vec",
       "make a list",
       "what is a vec",
       "add to a list",
       "push",
       "first item",
       "array",
       "how many things in a list"
      ]
     },
     {
      "kind": "learn",
      "title": "Visit every item",
      "text": "You have a list of 30 lap times and want the total, or want to print them all. `list[0]`, `list[1]`, `list[2]` and so on would take all day, and it breaks as soon as the list has a different length.\n\n`for n in &list` goes through a list, one item at a time. The `&` means \"just looking\", so you still have the list afterwards.\n\nYou can keep a variable outside the loop and update it on the way, as you did with ranges.",
      "walk": "fn main() {\n    let list = vec![4, 7];\n    let mut total = 0;\n    for n in &list {\n        total += n;\n    }\n    println!(\"{} items, total {total}\", list.len());\n}",
      "short": "`for x in &list { }` looks at each item and leaves the list alone.",
      "trace": [
       [
        2,
        [
         [
          "list",
          "[4, 7]"
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "list",
          "[4, 7]"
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
        4,
        [
         [
          "list",
          "[4, 7]"
         ],
         [
          "total",
          "0"
         ],
         [
          "n",
          "4"
         ]
        ],
        "",
        "Look at the first item."
       ],
       [
        5,
        [
         [
          "list",
          "[4, 7]"
         ],
         [
          "total",
          "4"
         ],
         [
          "n",
          "4"
         ]
        ],
        "",
        ""
       ],
       [
        4,
        [
         [
          "list",
          "[4, 7]"
         ],
         [
          "total",
          "4"
         ],
         [
          "n",
          "7"
         ]
        ],
        "",
        ""
       ],
       [
        5,
        [
         [
          "list",
          "[4, 7]"
         ],
         [
          "total",
          "11"
         ],
         [
          "n",
          "7"
         ]
        ],
        "",
        ""
       ],
       [
        7,
        [
         [
          "list",
          "[4, 7]"
         ],
         [
          "total",
          "11"
         ]
        ],
        "2 items, total 11\n",
        "We only looked, so list is still here."
       ]
      ],
      "ask": [
       "loop over a list",
       "go through a list"
      ]
     },
     {
      "kind": "learn",
      "title": "The star gets the number",
      "text": "Copying a whole list just to look through it would be a waste. So `for n in &list` doesn't hand you copies. It lets you look at each number where it is.\n\nThat means `n` isn't quite a number. It's a **borrow** of one: a way to look at the number inside the list.\n\nPrinting and adding work anyway. To compare it with a plain number, or to store it, put a star in front. `*n` means \"the number that n is looking at\".\n\n**You need it for** jobs like finding the fastest lap or the highest score. Keep the best one so far in a variable, and swap it when you meet a better one. Here is the **lowest** number.",
      "walk": "fn main() {\n    let list = vec![6, 9, 2];\n    let mut lowest = 100;\n    for n in &list {\n        if *n < lowest {\n            lowest = *n;\n        }\n    }\n    println!(\"{lowest}\");\n}",
      "short": "In `for n in &list`, write `*n` when you compare or store the number.",
      "trace": [
       [
        2,
        [
         [
          "list",
          "[6, 9, 2]"
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "list",
          "[6, 9, 2]"
         ],
         [
          "lowest",
          "100"
         ]
        ],
        "",
        "Start higher than anything in the list."
       ],
       [
        4,
        [
         [
          "list",
          "[6, 9, 2]"
         ],
         [
          "lowest",
          "100"
         ],
         [
          "n",
          "6"
         ]
        ],
        "",
        ""
       ],
       [
        5,
        [
         [
          "list",
          "[6, 9, 2]"
         ],
         [
          "lowest",
          "100"
         ],
         [
          "n",
          "6"
         ]
        ],
        "",
        "*n is 6. Is it less than 100? Yes."
       ],
       [
        6,
        [
         [
          "list",
          "[6, 9, 2]"
         ],
         [
          "lowest",
          "6"
         ],
         [
          "n",
          "6"
         ]
        ],
        "",
        "Remember it."
       ],
       [
        4,
        [
         [
          "list",
          "[6, 9, 2]"
         ],
         [
          "lowest",
          "6"
         ],
         [
          "n",
          "9"
         ]
        ],
        "",
        ""
       ],
       [
        5,
        [
         [
          "list",
          "[6, 9, 2]"
         ],
         [
          "lowest",
          "6"
         ],
         [
          "n",
          "9"
         ]
        ],
        "",
        "9 isn't less than 6. Skip."
       ],
       [
        4,
        [
         [
          "list",
          "[6, 9, 2]"
         ],
         [
          "lowest",
          "6"
         ],
         [
          "n",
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
          "list",
          "[6, 9, 2]"
         ],
         [
          "lowest",
          "6"
         ],
         [
          "n",
          "2"
         ]
        ],
        "",
        "Less than 6? Yes."
       ],
       [
        6,
        [
         [
          "list",
          "[6, 9, 2]"
         ],
         [
          "lowest",
          "2"
         ],
         [
          "n",
          "2"
         ]
        ],
        "",
        "A new lowest."
       ],
       [
        9,
        [
         [
          "list",
          "[6, 9, 2]"
         ],
         [
          "lowest",
          "2"
         ]
        ],
        "2\n",
        ""
       ]
      ],
      "ask": [
       "what does * do",
       "star in front of a variable"
      ]
     },
     {
      "kind": "learn",
      "title": "Lend a list to a function",
      "text": "You want the average of today's temperatures, and tomorrow's, and last week's. That's one function used on many lists. But you don't want to give your list away. You only want the function to look at it.\n\n`&Vec<i32>` is the type of a borrowed list of whole numbers. A function with `list: &Vec<i32>` can look at your list, and you still own it afterwards. Call it with an `&` too: `f(&list)`.\n\nInside the function, `list` **is** a borrow already. So a loop is just `for n in list`, without another `&`.\n\nTwo more things you'll want:\n\n- `.len()` is a kind of whole number called `usize`. For an exact division, write `list.len() as f64`\n- `return` leaves the function at once. It's handy for odd cases, like an empty list, before the real work starts\n\nThe example does two small jobs with one borrowed list: it counts the tall kids, and it shares out some sweets. The same pieces will work for an average.",
      "walk": "fn share_tall(sweets: i32, kids: &Vec<i32>) -> f64 {\n    if kids.len() == 0 {\n        return 0.0;\n    }\n    let mut tall = 0;\n    for cm in kids {\n        if *cm > 150 {\n            tall += 1;\n        }\n    }\n    println!(\"{tall} tall\");\n    sweets as f64 / kids.len() as f64\n}\n\nfn main() {\n    let kids = vec![140, 160];\n    println!(\"{}\", share_tall(5, &kids));\n    println!(\"{}\", share_tall(5, &vec![]));\n}",
      "short": "Take `list: &Vec<i32>`, loop with `for n in list`, call with `&list`, and use `return` for the odd cases first.",
      "trace": [
       [
        16,
        [
         [
          "in",
          "main"
         ],
         [
          "kids",
          "[140, 160]"
         ]
        ],
        "",
        ""
       ],
       [
        1,
        [
         [
          "in",
          "share_tall"
         ],
         [
          "sweets",
          "5"
         ],
         [
          "kids",
          "& to kids"
         ]
        ],
        "",
        "kids is only lent, because of the &."
       ],
       [
        2,
        [
         [
          "in",
          "share_tall"
         ],
         [
          "sweets",
          "5"
         ]
        ],
        "",
        "It has 2 items, so skip this."
       ],
       [
        5,
        [
         [
          "in",
          "share_tall"
         ],
         [
          "sweets",
          "5"
         ],
         [
          "tall",
          "0"
         ]
        ],
        "",
        ""
       ],
       [
        6,
        [
         [
          "in",
          "share_tall"
         ],
         [
          "sweets",
          "5"
         ],
         [
          "tall",
          "0"
         ],
         [
          "cm",
          "140"
         ]
        ],
        "",
        "No & after in, because kids is a borrow already."
       ],
       [
        7,
        [
         [
          "in",
          "share_tall"
         ],
         [
          "sweets",
          "5"
         ],
         [
          "tall",
          "0"
         ],
         [
          "cm",
          "140"
         ]
        ],
        "",
        ""
       ],
       [
        6,
        [
         [
          "in",
          "share_tall"
         ],
         [
          "sweets",
          "5"
         ],
         [
          "tall",
          "0"
         ],
         [
          "cm",
          "160"
         ]
        ],
        "",
        ""
       ],
       [
        7,
        [
         [
          "in",
          "share_tall"
         ],
         [
          "sweets",
          "5"
         ],
         [
          "tall",
          "0"
         ],
         [
          "cm",
          "160"
         ]
        ],
        "",
        "More than 150."
       ],
       [
        8,
        [
         [
          "in",
          "share_tall"
         ],
         [
          "sweets",
          "5"
         ],
         [
          "tall",
          "1"
         ],
         [
          "cm",
          "160"
         ]
        ],
        "",
        ""
       ],
       [
        11,
        [
         [
          "in",
          "share_tall"
         ],
         [
          "sweets",
          "5"
         ],
         [
          "tall",
          "1"
         ]
        ],
        "1 tall\n",
        ""
       ],
       [
        12,
        [
         [
          "in",
          "share_tall"
         ],
         [
          "sweets",
          "5"
         ],
         [
          "tall",
          "1"
         ],
         [
          "gives back",
          "2.5"
         ]
        ],
        "",
        "Decimals on both sides, so 5 / 2 is exact."
       ],
       [
        17,
        [
         [
          "in",
          "main"
         ],
         [
          "kids",
          "[140, 160]"
         ]
        ],
        "2.5\n",
        "main still has its list."
       ],
       [
        2,
        [
         [
          "in",
          "share_tall"
         ],
         [
          "sweets",
          "5"
         ],
         [
          "kids",
          "[]"
         ]
        ],
        "",
        "Now with an empty list. 0 items, so go in."
       ],
       [
        3,
        [
         [
          "in",
          "share_tall"
         ],
         [
          "sweets",
          "5"
         ],
         [
          "gives back",
          "0"
         ]
        ],
        "",
        "return leaves at once, so nothing is divided by 0."
       ],
       [
        18,
        [
         [
          "in",
          "main"
         ],
         [
          "kids",
          "[140, 160]"
         ]
        ],
        "0\n",
        ""
       ]
      ],
      "ask": [
       "list in a function",
       "pass a list"
      ]
     }
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "",
     "code": "fn main() {\n    let mut v = vec![10, 20];\n    v.push(30);\n    println!(\"{} {}\", v[1], v.len());\n}\n",
     "options": [
      "10 3",
      "20 3",
      "20 2",
      "Error"
     ],
     "why": "Positions start at 0, so `v[1]` is the second item. After the push there are 3.",
     "answer": 1
    }
   },
   {
    "id": "structs",
    "title": "Structs",
    "glyph": "struct Robot { }",
    "blurb": "Make your own kind of thing",
    "steps": [
     {
      "kind": "code",
      "title": "Meet a struct",
      "id": "structs-1",
      "text": "Run it. Try `{:#?}` in place of `{:?}` to see it spread out. Then add a field `wheels: i32`. Rust will tell you what else needs changing.",
      "code": "#[derive(Debug)]\nstruct Robot {\n    name: String,\n    battery: i32,\n}\n\nfn main() {\n    let mut bolt = Robot {\n        name: \"Bolt\".to_string(),\n        battery: 100,\n    };\n    bolt.battery -= 25;\n    println!(\"{} has {}%\", bolt.name, bolt.battery);\n    println!(\"{:?}\", bolt);\n}\n"
     },
     {
      "kind": "code",
      "title": "Teach it something",
      "id": "structs-2",
      "text": "Finish two methods. Keep `battery` as the only field for now, so that I can test it. `charge` adds the amount to the battery, but never goes above 100. `is_low` gives back true when the battery is under 20.",
      "code": "struct Robot {\n    battery: i32,\n}\n\nimpl Robot {\n    fn charge(&mut self, amount: i32) {\n        self.battery += amount;\n    }\n\n    fn is_low(&self) -> bool {\n        false\n    }\n}\n\nfn main() {\n    let mut bolt = Robot { battery: 10 };\n    println!(\"Low? {}\", bolt.is_low());\n    bolt.charge(30);\n    println!(\"Now {}\", bolt.battery);\n}\n",
      "check": "const x = test(`for (b, a) in [(10, 30), (90, 30), (0, 19), (0, 20)] { let mut r = Robot { battery: b }; r.charge(a); println!(\"{} {}\", r.battery, r.is_low()); }`, 'a Robot with one field, battery: i32, and the methods charge(&mut self, amount: i32) and is_low(&self) -> bool');\n[['10 charged by 30', '40 false'], ['90 charged by 30', '100 false'], ['0 charged by 19', '19 true'], ['0 charged by 20', '20 false']].forEach(([w, e], i) => {\n  const [b, l] = e.split(' '), [gb, gl] = x.lines[i].split(' ');\n  need(b === gb, `A battery at ${w} should end at ${b}, but I got ${gb}.`);\n  need(l === gl, `With the battery at ${b}, is_low() should be ${l}.`);\n});",
      "solution": "struct Robot {\n    battery: i32,\n}\n\nimpl Robot {\n    fn charge(&mut self, amount: i32) {\n        self.battery += amount;\n        if self.battery > 100 {\n            self.battery = 100;\n        }\n    }\n\n    fn is_low(&self) -> bool {\n        self.battery < 20\n    }\n}\n\nfn main() {\n    let mut bolt = Robot { battery: 10 };\n    println!(\"Low? {}\", bolt.is_low());\n    bolt.charge(30);\n    println!(\"Now {}\", bolt.battery);\n}",
      "hints": [
       "After adding, check: `if self.battery > 100 { self.battery = 100; }`",
       "`self.battery < 20` is already true or false, so it can be the whole answer."
      ]
     },
     {
      "kind": "predict",
      "title": "Two robots",
      "id": "structs-3",
      "text": "",
      "code": "struct Robot {\n    x: i32,\n}\n\nimpl Robot {\n    fn step(&mut self) {\n        self.x += 1;\n    }\n}\n\nfn main() {\n    let mut a = Robot { x: 0 };\n    let b = Robot { x: 5 };\n    a.step();\n    a.step();\n    println!(\"{} {}\", a.x, b.x);\n}\n",
      "options": [
       "2 7",
       "2 5",
       "0 5",
       "Error"
      ],
      "why": "Each Robot has its own `x`. Only `a` took any steps.",
      "answer": 1
     },
     {
      "kind": "code",
      "title": "Final challenge: a counter",
      "id": "structs-4",
      "text": "Make a struct `Counter` with a field `count: i32` and three methods:\n\n- `Counter::new()` gives back a Counter that starts at 0. It's done for you\n- `press(&mut self)` adds 1\n- `reset(&mut self)` goes back to 0",
      "code": "struct Counter {\n    count: i32,\n}\n\nimpl Counter {\n    fn new() -> Counter {\n        Counter { count: 0 }\n    }\n}\n\nfn main() {\n    let mut c = Counter::new();\n    println!(\"{}\", c.count);\n}\n",
      "check": "const x = test('let mut c = Counter::new(); println!(\"{}\", c.count); c.press(); c.press(); c.press(); println!(\"{}\", c.count); c.reset(); println!(\"{}\", c.count); c.press(); println!(\"{}\", c.count);', 'new(), press(&mut self) and reset(&mut self) on Counter, and a field count: i32');\nneed(x.lines[0] === '0', 'A new counter should start at 0.');\nneed(x.lines[1] === '3', `After 3 presses count should be 3, but it's ${x.lines[1]}.`);\nneed(x.lines[2] === '0', `After reset count should be 0, but it's ${x.lines[2]}.`);\nneed(x.lines[3] === '1', 'After a reset, one press should make it 1.');",
      "solution": "struct Counter {\n    count: i32,\n}\n\nimpl Counter {\n    fn new() -> Counter {\n        Counter { count: 0 }\n    }\n\n    fn press(&mut self) {\n        self.count += 1;\n    }\n\n    fn reset(&mut self) {\n        self.count = 0;\n    }\n}\n\nfn main() {\n    let mut c = Counter::new();\n    c.press();\n    c.press();\n    println!(\"{}\", c.count);\n    c.reset();\n    println!(\"{}\", c.count);\n}",
      "hints": [
       "The new methods go inside `impl Counter { }`, under `new`.",
       "`fn press(&mut self) { self.count += 1; }`"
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
     4
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "Your own type",
      "text": "Say you have three robots, each with a name and a battery. With loose variables that's `name1`, `battery1`, `name2`, `battery2` and so on. It's easy to drive robot 1 and drain the battery of robot 2. You want one thing called a robot, with its own name and battery inside.\n\nThat's a `struct`, a type that you design yourself. It keeps values that belong together, and each one has a name. Those named parts are called fields.\n\n- First say what every robot **has**: a name for each field and its type, with commas between\n- Then **make** one, with a value for every field\n- Reach a field with a dot, like `r.battery`. To change it, the variable must be `mut`\n\n`#[derive(Debug)]` above a struct asks Rust to write the code that lets `{:?}` show it.\n\n**Use it for** facts that describe one thing: a player, a book, a level. **Skip it** for a single value, or for a list of things of the same kind.",
      "walk": "#[derive(Debug)]\nstruct Lamp {\n    colour: String,\n    watts: i32,\n}\n\nfn main() {\n    let mut l = Lamp { colour: \"red\".to_string(), watts: 5 };\n    l.watts += 2;\n    println!(\"{} {}\", l.colour, l.watts);\n    println!(\"{:?}\", l);\n}",
      "short": "`struct Name { field: type }` designs it. `Name { field: value }` makes one. A dot reaches a field.",
      "trace": [
       [
        8,
        [
         [
          "l.colour",
          "\"red\""
         ],
         [
          "l.watts",
          "5"
         ]
        ],
        "",
        "Make a Lamp. Every field needs a value."
       ],
       [
        9,
        [
         [
          "l.colour",
          "\"red\""
         ],
         [
          "l.watts",
          "7"
         ]
        ],
        "",
        "Change one field."
       ],
       [
        10,
        [
         [
          "l.colour",
          "\"red\""
         ],
         [
          "l.watts",
          "7"
         ]
        ],
        "red 7\n",
        ""
       ],
       [
        11,
        [
         [
          "l.colour",
          "\"red\""
         ],
         [
          "l.watts",
          "7"
         ]
        ],
        "Lamp { colour: \"red\", watts: 7 }\n",
        "{:?} shows the whole thing, because of derive(Debug)."
       ]
      ],
      "ask": [
       "what is a struct",
       "group values together",
       "class in rust",
       "make an object"
      ]
     },
     {
      "kind": "learn",
      "title": "Give it abilities",
      "text": "You could change the battery with `r.battery -= 30` wherever the robot drives. But one day you decide that driving should cost twice as much power, and you have to find and change every one of those lines. It's safer to write the rule **once** and always use that. It's also the place for a check, like never going above 100.\n\nFunctions that belong to a struct are called methods. The rules for a robot live next to the robot. Methods go in a separate `impl` block, short for implementation. You call one with a dot: `r.drive()`.\n\nInside a method, `self` is the robot that was asked. The first input says what the method may do with it:\n\n- `&self` means it only looks\n- `&mut self` means it may change something\n\nAfter that come normal inputs. A method can give something back too, with `->`. A test like `self.battery < 20` is already `true` or `false`, so it can be the whole answer of a method that gives back a `bool`.\n\n**Use a method** for something the thing itself does, like `r.drive(30)` or `player.jump()`. **Use a plain function** for work that doesn't belong to one thing.",
      "walk": "struct Robot {\n    battery: i32,\n}\n\nimpl Robot {\n    fn drive(&mut self, metres: i32) {\n        self.battery -= metres;\n    }\n\n    fn is_full(&self) -> bool {\n        self.battery == 100\n    }\n}\n\nfn main() {\n    let mut r = Robot { battery: 100 };\n    r.drive(30);\n    println!(\"{} {}\", r.battery, r.is_full());\n}",
      "short": "Methods go in `impl`. `&self` looks, `&mut self` changes. Call them with a dot.",
      "trace": [
       [
        16,
        [
         [
          "in",
          "main"
         ],
         [
          "r.battery",
          "100"
         ]
        ],
        "",
        "Make a Robot."
       ],
       [
        6,
        [
         [
          "in",
          "drive"
         ],
         [
          "self.battery",
          "100"
         ],
         [
          "metres",
          "30"
         ]
        ],
        "",
        "r.drive(30) jumps here. self is r."
       ],
       [
        7,
        [
         [
          "in",
          "drive"
         ],
         [
          "self.battery",
          "70"
         ],
         [
          "metres",
          "30"
         ]
        ],
        "",
        "It may change the robot, because of &mut self."
       ],
       [
        17,
        [
         [
          "in",
          "main"
         ],
         [
          "r.battery",
          "70"
         ]
        ],
        "",
        "Back in main, r has changed."
       ],
       [
        10,
        [
         [
          "in",
          "is_full"
         ],
         [
          "self.battery",
          "70"
         ]
        ],
        "",
        "This one only looks."
       ],
       [
        11,
        [
         [
          "in",
          "is_full"
         ],
         [
          "self.battery",
          "70"
         ],
         [
          "gives back",
          "false"
         ]
        ],
        "",
        "70 isn't 100."
       ],
       [
        18,
        [
         [
          "in",
          "main"
         ],
         [
          "r.battery",
          "70"
         ]
        ],
        "70 false\n",
        ""
       ]
      ],
      "ask": [
       "what does impl do",
       "method",
       "what is &self"
      ]
     },
     {
      "kind": "learn",
      "title": "new makes a fresh one",
      "text": "Every new player starts with 3 lives, 0 points and level 1. If you fill those in by hand in five places, and later want 5 lives, you have to change all five. One will be forgotten.\n\nSo people write a function called `new` in the `impl` block that knows how a fresh one starts.\n\nIt has no `self`, because there's no robot yet when you call it. That's why you call it with the type's name and two colons: `Robot::new()`.\n\n`new` isn't a special word in Rust. Everybody just uses that name.\n\n**Don't bother** for a small struct with nothing to decide, like a point with an x and a y. Filling in the fields is clear enough.",
      "walk": "struct Lap {\n    number: i32,\n}\n\nimpl Lap {\n    fn new() -> Lap {\n        Lap { number: 1 }\n    }\n\n    fn next(&mut self) {\n        self.number += 1;\n    }\n}\n\nfn main() {\n    let mut lap = Lap::new();\n    lap.next();\n    println!(\"{}\", lap.number);\n}",
      "short": "`Type::new()` makes one, with two colons. `thing.method()` uses one, with a dot.",
      "trace": [
       [
        6,
        [
         [
          "in",
          "new"
         ]
        ],
        "",
        "Lap::new() jumps here. There's no self."
       ],
       [
        7,
        [
         [
          "in",
          "new"
         ],
         [
          "gives back",
          "Lap { number: 1 }"
         ]
        ],
        "",
        "It makes a Lap and hands it back."
       ],
       [
        16,
        [
         [
          "in",
          "main"
         ],
         [
          "lap.number",
          "1"
         ]
        ],
        "",
        ""
       ],
       [
        10,
        [
         [
          "in",
          "next"
         ],
         [
          "self.number",
          "1"
         ]
        ],
        "",
        "Now there is a Lap, so it can be self."
       ],
       [
        11,
        [
         [
          "in",
          "next"
         ],
         [
          "self.number",
          "2"
         ]
        ],
        "",
        ""
       ],
       [
        17,
        [
         [
          "in",
          "main"
         ],
         [
          "lap.number",
          "2"
         ]
        ],
        "",
        ""
       ],
       [
        18,
        [
         [
          "in",
          "main"
         ],
         [
          "lap.number",
          "2"
         ]
        ],
        "2\n",
        ""
       ]
      ],
      "ask": [
       "constructor",
       "what is Self",
       "new"
      ]
     }
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "",
     "code": "struct Dog {\n    age: i32,\n}\n\nimpl Dog {\n    fn birthday(&mut self) {\n        self.age += 1;\n    }\n}\n\nfn main() {\n    let mut d = Dog { age: 3 };\n    d.birthday();\n    d.birthday();\n    println!(\"{}\", d.age);\n}\n",
     "options": [
      "3",
      "4",
      "5",
      "Error"
     ],
     "why": "`birthday` takes `&mut self`, so it changes the dog itself. It ran twice.",
     "answer": 2
    }
   },
   {
    "id": "enums",
    "title": "Enums and match",
    "glyph": "match light { }",
    "blurb": "One of these, and nothing else",
    "steps": [
     {
      "kind": "code",
      "title": "Match a number",
      "id": "enums-1",
      "text": "Run it with different numbers until you've seen every message.",
      "code": "fn main() {\n    let players = 2;\n\n    let message = match players {\n        0 => \"Nobody here\",\n        1 => \"Playing alone\",\n        2 | 4 => \"Even teams\",\n        5..=9 => \"A big group\",\n        _ => \"Hmm, tricky\",\n    };\n    println!(\"{message}\");\n}\n"
     },
     {
      "kind": "code",
      "title": "Rust spots the gap",
      "id": "enums-2",
      "text": "Someone added `Blue` to the enum and forgot about the `match`. Run it and read what Rust says.\n\nFix it so that blue gives a speed of 50.",
      "code": "enum Light {\n    Red,\n    Green,\n    Blue,\n}\n\nfn speed(light: Light) -> i32 {\n    match light {\n        Light::Red => 0,\n        Light::Green => 100,\n    }\n}\n\nfn main() {\n    println!(\"{}\", speed(Light::Blue));\n}\n",
      "check": "const x = test('println!(\"{} {} {}\", speed(Light::Red), speed(Light::Green), speed(Light::Blue));', 'speed(light: Light) -> i32');\nneed(x.lines[0] === '0 100 50', `Red, green and blue should be 0, 100 and 50. I got ${x.lines[0]}.`);",
      "solution": "enum Light {\n    Red,\n    Green,\n    Blue,\n}\n\nfn speed(light: Light) -> i32 {\n    match light {\n        Light::Red => 0,\n        Light::Green => 100,\n        Light::Blue => 50,\n    }\n}\n\nfn main() {\n    println!(\"{}\", speed(Light::Blue));\n}",
      "hints": [
       "Add one more arm, just like the other two."
      ]
     },
     {
      "kind": "predict",
      "title": "What's inside?",
      "id": "enums-3",
      "text": "",
      "code": "enum Shape {\n    Square(i32),\n    Rect(i32, i32),\n}\n\nfn area(s: Shape) -> i32 {\n    match s {\n        Shape::Square(side) => side * side,\n        Shape::Rect(w, h) => w * h,\n    }\n}\n\nfn main() {\n    println!(\"{}\", area(Shape::Square(3)) + area(Shape::Rect(2, 5)));\n}\n",
      "options": [
       "16",
       "19",
       "10",
       "Error"
      ],
      "why": "The square is 3 × 3 = 9 and the rectangle is 2 × 5 = 10. Together that's 19.",
      "answer": 1
     },
     {
      "kind": "code",
      "title": "Final challenge: robot orders",
      "id": "enums-4",
      "text": "Write `run`, which works out where a robot ends up. It starts at 0.\n\n- `Forward(n)` adds n\n- `Back(n)` takes n away\n- `Home` goes to 0, wherever it is",
      "code": "enum Order {\n    Forward(i32),\n    Back(i32),\n    Home,\n}\n\nfn run(orders: &Vec<Order>) -> i32 {\n    let mut place = 0;\n    for o in orders {\n        // your match goes here\n    }\n    place\n}\n\nfn main() {\n    let plan = vec![Order::Forward(5), Order::Back(2)];\n    println!(\"{}\", run(&plan));\n}\n",
      "check": "const x = test('use Order::*; println!(\"{} {} {} {}\", run(&vec![Forward(5), Back(2)]), run(&vec![Forward(9), Home, Back(4)]), run(&vec![]), run(&vec![Home, Forward(1), Forward(1)]));', 'run(orders: &Vec<Order>) -> i32');\n[['Forward(5), Back(2)', 3], ['Forward(9), Home, Back(4)', -4], ['no orders', 0], ['Home, Forward(1), Forward(1)', 2]].forEach(([w, e], i) => need(+x.lines[0].split(' ')[i] === e, `With ${w} the robot should end at ${e}, but I got ${x.lines[0].split(' ')[i]}.`));",
      "solution": "enum Order {\n    Forward(i32),\n    Back(i32),\n    Home,\n}\n\nfn run(orders: &Vec<Order>) -> i32 {\n    let mut place = 0;\n    for o in orders {\n        match o {\n            Order::Forward(n) => place += n,\n            Order::Back(n) => place -= n,\n            Order::Home => place = 0,\n        }\n    }\n    place\n}\n\nfn main() {\n    let plan = vec![Order::Forward(5), Order::Back(2)];\n    println!(\"{}\", run(&plan));\n}",
      "hints": [
       "`match o { Order::Forward(n) => place += n, ... }`",
       "`Home` carries nothing, so its arm is just `Order::Home => place = 0,`"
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
     4
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "match picks one",
      "text": "A lift has a button for each floor. A game has a key for each move. With `if floor == 0`, `else if floor == 1`, `else if floor == 2` you write `floor ==` again and again, and the interesting part gets lost.\n\n`match` says the value once, then picks the first line that fits. Each line is called an arm: what to look for, `=>`, then what you get.\n\n- `3` fits only 3\n- `1 | 2` fits 1 or 2\n- `5..=9` fits 5 to 9\n- `_` fits anything else. It goes last\n\nEvery arm ends with a comma. (After a `}` you can leave it out.) Like `if`, a `match` can give you a value to store.\n\n**Use it when** one value has several possible answers. **Use `if`** for a yes or no question, or when you compare different things.",
      "walk": "fn main() {\n    let floor = 7;\n    let button = match floor {\n        0 => \"ground\",\n        1 | 2 => \"shops\",\n        3..=8 => \"offices\",\n        _ => \"roof\",\n    };\n    println!(\"{button}\");\n}",
      "short": "`match value { fits => answer, _ => anything else }`. The first arm that fits wins.",
      "trace": [
       [
        2,
        [
         [
          "floor",
          "7"
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "floor",
          "7"
         ]
        ],
        "",
        "Look for the arm that fits."
       ],
       [
        4,
        [
         [
          "floor",
          "7"
         ]
        ],
        "",
        "Is it 0? No."
       ],
       [
        5,
        [
         [
          "floor",
          "7"
         ]
        ],
        "",
        "1 or 2? No."
       ],
       [
        6,
        [
         [
          "floor",
          "7"
         ],
         [
          "button",
          "\"offices\""
         ]
        ],
        "",
        "From 3 to 8? Yes. The value after => is the answer."
       ],
       [
        9,
        [
         [
          "floor",
          "7"
         ],
         [
          "button",
          "\"offices\""
         ]
        ],
        "offices\n",
        ""
       ]
      ],
      "ask": [
       "what does match do",
       "switch in rust",
       "choose between many",
       "what does _ do"
      ]
     },
     {
      "kind": "learn",
      "title": "A value that's one of a few choices",
      "text": "Say a self-driving car sees a light that's red, orange or green. In Python you might store `\"red\"`, but nothing stops you from typing `\"rde\"` by mistake.\n\nThen the car doesn't know what to do, and you only find out on the road. An `enum` lists every choice there is, so anything else won't even compile.\n\n`match` then says what to do for each choice. It has a superpower: if you forget a choice, Rust tells you before the program runs. So you don't need a `_` arm here.\n\n**Use it when** you can write the whole list of choices: directions, card suits, easy, medium or hard. **Not for** things with endless choices, like names. Those are text.",
      "walk": "enum Light {\n    Red,\n    Orange,\n    Green,\n}\n\nfn main() {\n    let now = Light::Green;\n    let speed = match now {\n        Light::Red => 0,\n        Light::Orange => 20,\n        Light::Green => 100,\n    };\n    println!(\"{speed}\");\n}",
      "short": "`enum` lists the choices. `match` says what to do for each one, and must cover them all.",
      "trace": [
       [
        8,
        [
         [
          "now",
          "Green"
         ]
        ],
        "",
        "Write the enum's name, two colons, then the choice."
       ],
       [
        9,
        [
         [
          "now",
          "Green"
         ]
        ],
        "",
        "Look for the arm that fits."
       ],
       [
        10,
        [
         [
          "now",
          "Green"
         ]
        ],
        "",
        "Red? No."
       ],
       [
        11,
        [
         [
          "now",
          "Green"
         ]
        ],
        "",
        "Orange? No."
       ],
       [
        12,
        [
         [
          "now",
          "Green"
         ],
         [
          "speed",
          "100"
         ]
        ],
        "",
        "Green? Yes. The value after => is the answer."
       ],
       [
        14,
        [
         [
          "now",
          "Green"
         ],
         [
          "speed",
          "100"
         ]
        ],
        "100\n",
        ""
       ]
      ],
      "ask": [
       "what is an enum",
       "choices"
      ]
     },
     {
      "kind": "learn",
      "title": "Choices that carry something",
      "text": "A robot's orders are \"stop\" or \"go 3 squares\". Stop needs no number, but go does. With a plain enum you'd have to keep the number somewhere else, and remember which order it belongs to. It's better to keep it **inside** the choice.\n\nA choice can hold extra data. `Go(3)` means \"go, and here's how far\". When you match it, you give the data a name, and that name works inside the arm.\n\nA choice can hold more than one thing, like `Jump(i32, i32)`. Then you give two names: `Move::Jump(x, y) =>`.\n\nAn arm doesn't have to give a value. It can do something instead, like printing or changing a variable.\n\n**Use it for** things like shapes in a drawing: `Circle(5)` needs one number, and `Rect(3, 4)` needs two.",
      "walk": "enum Move {\n    Go(i32),\n    Stop,\n}\n\nfn main() {\n    let plan = vec![Move::Go(3), Move::Stop];\n    let mut steps = 0;\n    for m in &plan {\n        match m {\n            Move::Go(n) => steps += n,\n            Move::Stop => println!(\"stop\"),\n        }\n    }\n    println!(\"{steps} steps\");\n}",
      "short": "`Go(i32)` holds a number. `Move::Go(n) =>` takes it out again.",
      "trace": [
       [
        7,
        [
         [
          "plan",
          "[Go(3), Stop]"
         ]
        ],
        "",
        "A list of moves. The first carries a 3."
       ],
       [
        8,
        [
         [
          "plan",
          "[Go(3), Stop]"
         ],
         [
          "steps",
          "0"
         ]
        ],
        "",
        ""
       ],
       [
        9,
        [
         [
          "plan",
          "[Go(3), Stop]"
         ],
         [
          "steps",
          "0"
         ],
         [
          "m",
          "Go(3)"
         ]
        ],
        "",
        ""
       ],
       [
        11,
        [
         [
          "plan",
          "[Go(3), Stop]"
         ],
         [
          "steps",
          "3"
         ],
         [
          "m",
          "Go(3)"
         ],
         [
          "n",
          "3"
         ]
        ],
        "",
        "It's a Go, so its number is unpacked into n and added."
       ],
       [
        9,
        [
         [
          "plan",
          "[Go(3), Stop]"
         ],
         [
          "steps",
          "3"
         ],
         [
          "m",
          "Stop"
         ]
        ],
        "",
        ""
       ],
       [
        12,
        [
         [
          "plan",
          "[Go(3), Stop]"
         ],
         [
          "steps",
          "3"
         ],
         [
          "m",
          "Stop"
         ]
        ],
        "stop\n",
        "Stop carries nothing."
       ],
       [
        15,
        [
         [
          "plan",
          "[Go(3), Stop]"
         ],
         [
          "steps",
          "3"
         ]
        ],
        "3 steps\n",
        ""
       ]
      ],
      "ask": [
       "enum with data"
      ]
     }
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "",
     "code": "fn main() {\n    let n = 7;\n    let size = match n {\n        0 => \"none\",\n        1..=5 => \"a few\",\n        _ => \"lots\",\n    };\n    println!(\"{size}\");\n}\n",
     "options": [
      "none",
      "a few",
      "lots",
      "Error"
     ],
     "why": "7 isn't 0 and isn't from 1 to 5. The `_` catches everything else.",
     "answer": 2
    }
   },
   {
    "id": "maps",
    "title": "HashMaps",
    "glyph": "HashMap::new()",
    "blurb": "Look things up by name",
    "steps": [
     {
      "kind": "code",
      "title": "A parts shop",
      "id": "maps-1",
      "text": "Run it. Then add `\"gear\"` for 4, and print its price.\n\nWhat happens if you look up a part that isn't there?",
      "code": "use std::collections::HashMap;\n\nfn main() {\n    let mut prices = HashMap::new();\n    prices.insert(\"motor\", 12);\n    prices.insert(\"wheel\", 3);\n\n    println!(\"A motor costs {}\", prices[\"motor\"]);\n    println!(\"We sell {} parts\", prices.len());\n    println!(\"Do we sell lasers? {}\", prices.contains_key(\"laser\"));\n}\n"
     },
     {
      "kind": "code",
      "title": "Visit every entry",
      "id": "maps-2",
      "text": "The loop is there already. Print how many parts there are **altogether**.",
      "code": "use std::collections::HashMap;\n\nfn main() {\n    let stock = HashMap::from([(\"motor\", 4), (\"wheel\", 10), (\"bolt\", 25)]);\n    let mut total = 0;\n\n    for (name, count) in &stock {\n        println!(\"{name}: {count}\");\n    }\n    println!(\"{total}\");\n}\n",
      "check": "const own = has(/\\bstock\\s*\\.\\s*insert/), first = (own ? lines : withValues({stock: 'HashMap::from([(\"motor\", 4), (\"wheel\", 10), (\"bolt\", 25)])'}).lines).at(-1);\nneed(numbers(first).includes(39), `With 4 motors, 10 wheels and 25 bolts there are 39 parts. Your last line was: ${first}`);\nif (own) need(has(/total\\s*\\+=|\\.sum\\(/), 'Work the total out by adding up what is in the map.');\nelse need(numbers(withValues({stock: 'HashMap::from([(\"a\", 1), (\"b\", 2)])'}).lines.at(-1)).includes(3), 'Work the total out from the map. When I changed the stock, the total was wrong.');",
      "solution": "use std::collections::HashMap;\n\nfn main() {\n    let stock = HashMap::from([(\"motor\", 4), (\"wheel\", 10), (\"bolt\", 25)]);\n    let mut total = 0;\n\n    for (name, count) in &stock {\n        println!(\"{name}: {count}\");\n        total += count;\n    }\n    println!(\"{total}\");\n}",
      "hints": [
       "Inside the loop, add `count` to `total`."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: count the letters",
      "id": "maps-3",
      "text": "Write `count_letters`, which takes some text and gives back a map of how many times each letter appears.",
      "code": "use std::collections::HashMap;\n\nfn count_letters(text: &str) -> HashMap<char, i32> {\n    let mut counts = HashMap::new();\n\n    counts\n}\n\nfn main() {\n    println!(\"{:?}\", count_letters(\"banana\"));\n}\n",
      "check": "const x = test(`let m = count_letters(\"banana\"); println!(\"{} {} {} {}\", m.len(), m.get(&'a').unwrap_or(&0), m.get(&'n').unwrap_or(&0), m.get(&'b').unwrap_or(&0)); println!(\"{}\", count_letters(\"\").len()); println!(\"{}\", count_letters(\"zzzz\").get(&'z').unwrap_or(&0));`, 'count_letters(text: &str) -> HashMap<char, i32>');\nconst [n, a, nn, b] = x.lines[0].split(' ');\nneed(a === '3' && nn === '2' && b === '1' && n === '3', `banana has 3 a, 2 n and 1 b. I got ${a} a, ${nn} n and ${b} b.`);\nneed(x.lines[1] === '0' && x.lines[2] === '4', 'It works for banana, but not for every word I tried.');",
      "solution": "use std::collections::HashMap;\n\nfn count_letters(text: &str) -> HashMap<char, i32> {\n    let mut counts = HashMap::new();\n    for letter in text.chars() {\n        *counts.entry(letter).or_insert(0) += 1;\n    }\n    counts\n}\n\nfn main() {\n    println!(\"{:?}\", count_letters(\"banana\"));\n}",
      "hints": [
       "`for letter in text.chars() {`",
       "Use the counting line: `*counts.entry(letter).or_insert(0) += 1;`"
      ]
     }
    ],
    "flow": [
     "L1",
     1,
     "L2",
     2,
     "L3",
     3
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "Rust's dictionary",
      "text": "What's Leo's score? If names are in one list and scores in another, you have to search the first list for Leo, remember the position, and look there in the second. You want to ask with the name itself.\n\nThat's a `HashMap`, Rust's version of a Python dictionary. It keeps values under keys: here, a score under each name. You bring it in with `use std::collections::HashMap;` on the first line.\n\n- `HashMap::new()` makes an empty one. It must be `mut` if you want to add to it\n- `.insert(key, value)` stores something. If the key is already there, its value is replaced\n- `map[key]` looks it up, and stops the program if it isn't there\n- `.contains_key(key)` tells you first whether it's there\n- `.len()` is how many keys there are\n\n**Use it for** looking things up: a price for each snack, a phone number for each friend. **Use a Vec** when the order matters, or when you just go through everything.",
      "walk": "use std::collections::HashMap;\n\nfn main() {\n    let mut ages = HashMap::new();\n    ages.insert(\"Mia\", 11);\n    ages.insert(\"Leo\", 9);\n    ages.insert(\"Leo\", 10);\n    println!(\"{} {}\", ages[\"Leo\"], ages.len());\n    println!(\"{}\", ages.contains_key(\"Zoe\"));\n}",
      "short": "`insert` to store, `map[key]` to look up, `contains_key` to check first.",
      "trace": [
       [
        4,
        [
         [
          "ages",
          "{}"
         ]
        ],
        "",
        "An empty map."
       ],
       [
        5,
        [
         [
          "ages",
          "{Mia: 11}"
         ]
        ],
        "",
        ""
       ],
       [
        6,
        [
         [
          "ages",
          "{Mia: 11, Leo: 9}"
         ]
        ],
        "",
        ""
       ],
       [
        7,
        [
         [
          "ages",
          "{Mia: 11, Leo: 10}"
         ]
        ],
        "",
        "Leo was there already, so the 9 is replaced."
       ],
       [
        8,
        [
         [
          "ages",
          "{Mia: 11, Leo: 10}"
         ]
        ],
        "10 2\n",
        "Two keys, not three."
       ],
       [
        9,
        [
         [
          "ages",
          "{Mia: 11, Leo: 10}"
         ]
        ],
        "false\n",
        ""
       ]
      ],
      "ask": [
       "dictionary",
       "hashmap",
       "look something up",
       "keys and values"
      ]
     },
     {
      "kind": "learn",
      "title": "Go through a map",
      "text": "Looking up one score is easy, if you know the name. But to print the whole score table, or to find out who's winning, you need everyone, and you may not know who's in there.\n\n`for (name, age) in &ages` visits every entry and gives you the key and the value together. The `&` means \"just looking\", as with lists.\n\nA HashMap has **no order**, so the entries can come out in any order. Don't use one for a queue.\n\n`HashMap::from([(\"a\", 1), (\"b\", 2)])` makes a map that's already filled.",
      "walk": "use std::collections::HashMap;\n\nfn main() {\n    let ages = HashMap::from([(\"Mia\", 11)]);\n    for (name, age) in &ages {\n        println!(\"{name} is {age}\");\n    }\n}",
      "short": "`for (key, value) in &map { }` visits every entry, in no special order.",
      "trace": [
       [
        4,
        [
         [
          "ages",
          "{Mia: 11}"
         ]
        ],
        "",
        "Filled from the start, with one entry to keep it short."
       ],
       [
        5,
        [
         [
          "ages",
          "{Mia: 11}"
         ],
         [
          "name",
          "\"Mia\""
         ],
         [
          "age",
          "11"
         ]
        ],
        "",
        "The key goes into name and the value into age."
       ],
       [
        6,
        [
         [
          "ages",
          "{Mia: 11}"
         ],
         [
          "name",
          "\"Mia\""
         ],
         [
          "age",
          "11"
         ]
        ],
        "Mia is 11\n",
        ""
       ]
      ],
      "ask": [
       "loop over a dictionary"
      ]
     },
     {
      "kind": "learn",
      "title": "The counting line",
      "text": "The class votes for a pet, and you want to know how many votes each one got. For every vote you'd have to ask: have I seen this pet before? If not, start at 0. Then add 1. That's an `if`, an `insert` and a sum, every time.\n\nCounting is such a common job that it fits on one line:\n\n`*votes.entry(name).or_insert(0) += 1;`\n\nRead it from left to right: find the **entry** for this name. If it's new, **insert** 0 first. Then add 1 to the number that's there. The star is the one you know from lists: it means the number itself.\n\nText can be counted letter by letter. `for letter in text.chars()` goes through text one letter at a time. A single letter has the type `char`, so a map from letters to numbers is a `HashMap<char, i32>`.\n\n**Use it for** any \"how many of each?\": letters in a secret message, birds in the garden, goals per player.",
      "walk": "use std::collections::HashMap;\n\nfn main() {\n    let mut seen = HashMap::new();\n    for letter in \"aba\".chars() {\n        *seen.entry(letter).or_insert(0) += 1;\n    }\n    println!(\"a: {}\", seen[&'a']);\n}",
      "short": "`*map.entry(key).or_insert(0) += 1;` counts. `text.chars()` gives you the letters.",
      "trace": [
       [
        4,
        [
         [
          "seen",
          "{}"
         ]
        ],
        "",
        ""
       ],
       [
        5,
        [
         [
          "seen",
          "{}"
         ],
         [
          "letter",
          "'a'"
         ]
        ],
        "",
        ""
       ],
       [
        6,
        [
         [
          "seen",
          "{a: 1}"
         ],
         [
          "letter",
          "'a'"
         ]
        ],
        "",
        "a is new. Start it at 0, then add 1."
       ],
       [
        5,
        [
         [
          "seen",
          "{a: 1}"
         ],
         [
          "letter",
          "'b'"
         ]
        ],
        "",
        ""
       ],
       [
        6,
        [
         [
          "seen",
          "{a: 1, b: 1}"
         ],
         [
          "letter",
          "'b'"
         ]
        ],
        "",
        "b is new too."
       ],
       [
        5,
        [
         [
          "seen",
          "{a: 1, b: 1}"
         ],
         [
          "letter",
          "'a'"
         ]
        ],
        "",
        ""
       ],
       [
        6,
        [
         [
          "seen",
          "{a: 2, b: 1}"
         ],
         [
          "letter",
          "'a'"
         ]
        ],
        "",
        "a is already there, so just add 1."
       ],
       [
        8,
        [
         [
          "seen",
          "{a: 2, b: 1}"
         ]
        ],
        "a: 2\n",
        "A char goes in single quotes. Looking it up takes an &."
       ]
      ],
      "ask": [
       "count words",
       "count letters",
       "or_insert",
       "entry"
      ]
     }
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "",
     "code": "use std::collections::HashMap;\n\nfn main() {\n    let mut m = HashMap::new();\n    m.insert(\"a\", 1);\n    m.insert(\"a\", 5);\n    println!(\"{} {}\", m[\"a\"], m.len());\n}\n",
     "options": [
      "1 2",
      "5 2",
      "5 1",
      "Error"
     ],
     "why": "A key can only be there once. The second insert replaced the value.",
     "answer": 2
    }
   },
   {
    "id": "iters",
    "title": "Iterators",
    "glyph": ".map(|x| x * 2)",
    "blurb": "Work on a whole list in one line",
    "steps": [
     {
      "kind": "code",
      "title": "On the belt",
      "id": "iters-1",
      "text": "Say what each line will print, then run it. Then change the closure so that it adds 100 to each number.",
      "code": "fn main() {\n    let numbers = vec![1, 2, 3, 4];\n    let bigger: Vec<i32> = numbers.iter().map(|n| n * 10).collect();\n    println!(\"{:?}\", bigger);\n\n    let total: i32 = numbers.iter().sum();\n    println!(\"{total}\");\n}\n"
     },
     {
      "kind": "code",
      "title": "Keep the good ones",
      "id": "iters-2",
      "text": "Print a list with only the distances under 50, using `.filter()`.",
      "code": "fn main() {\n    let distances = vec![12, 80, 45, 50, 7];\n    let near: Vec<&i32> = distances.iter().collect();\n    println!(\"{:?}\", near);\n}\n",
      "check": "const first = withValues({distances: '[12, 80, 45, 50, 7]'}).lines.at(-1);\nneed(numbers(first).join() === '12,45,7', `I want [12, 45, 7]. You printed: ${first}`);\nneed(numbers(withValues({distances: '[49, 51, 3]'}).lines.at(-1)).join() === '49,3', 'It should work for other lists too. I tried 49, 51, 3.');",
      "solution": "fn main() {\n    let distances = vec![12, 80, 45, 50, 7];\n    let near: Vec<&i32> = distances.iter().filter(|d| **d < 50).collect();\n    println!(\"{:?}\", near);\n}",
      "hints": [
       "Put `.filter(|d| ...)` between `.iter()` and `.collect()`."
      ]
     },
     {
      "kind": "arrange",
      "title": "Shout every name",
      "id": "iters-3",
      "text": "Build a program that prints `[\"BOLT\", \"ZIP\"]`. One line isn't needed.",
      "code": "fn main() {\n    let names = vec![\"bolt\", \"zip\"];\n    let loud: Vec<String> = names\n        .iter()\n        .map(|n| n.to_uppercase())\n        .collect();\n    println!(\"{:?}\", loud);\n}\n",
      "extra": "        .sum();",
      "check": "need(lines.at(-1) === '[\"BOLT\", \"ZIP\"]', `I want [\"BOLT\", \"ZIP\"]. You printed: ${lines.at(-1)}`);"
     },
     {
      "kind": "code",
      "title": "Final challenge: sum of squares",
      "id": "iters-4",
      "text": "Write `sum_even_squares`, which adds up the squares of the **even** numbers in a list, without using `for`.\n\nFor 1, 2, 3, 4 that's 2×2 + 4×4 = 20.",
      "code": "fn sum_even_squares(list: &Vec<i32>) -> i32 {\n    list.iter().sum()\n}\n\nfn main() {\n    println!(\"{}\", sum_even_squares(&vec![1, 2, 3, 4]));\n}\n",
      "check": "const x = test('for v in [vec![1, 2, 3, 4], vec![10, -2, 7], vec![1, 3], vec![]] { println!(\"{}\", sum_even_squares(&v)); }', 'sum_even_squares(list: &Vec<i32>) -> i32');\n[['1, 2, 3, 4', 20], ['10, -2, 7', 104], ['1, 3', 0], ['', 0]].forEach(([l, w], i) => need(+x.lines[i] === w, `For [${l}] I want ${w}, but I got ${x.lines[i]}.`));\nneed(!has(/\\b(for|while|loop)\\b/), 'That works. Now try it without a loop, using filter and map.');",
      "solution": "fn sum_even_squares(list: &Vec<i32>) -> i32 {\n    list.iter().filter(|n| **n % 2 == 0).map(|n| n * n).sum()\n}\n\nfn main() {\n    println!(\"{}\", sum_even_squares(&vec![1, 2, 3, 4]));\n}",
      "hints": [
       "First `.filter(...)`, then `.map(...)`, then `.sum()`.",
       "`.filter(|n| **n % 2 == 0)` keeps the even ones. `.map(|n| n * n)` squares them."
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
     4
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "A conveyor belt",
      "text": "You often want a new list made from an old one: every price with tax, every speed doubled. With a loop you need an empty `mut` list, a `for` and a `push`. That's a lot of code, and only one bit of it, the doubling, is about your problem.\n\n- With a loop: `for s in &speeds { doubled.push(s * 2); }`, plus the empty list before it\n- With an iterator: `speeds.iter().map(|s| s * 2).collect()`\n\nThe second way is an iterator. Picture a list moving along a conveyor belt. Each step does one job and passes things on.\n\n- `.iter()` puts the list on the belt\n- `.map(|x| ...)` changes each item\n- `.collect()` at the end packs what arrives into a new list. Say what you want with a type: `Vec<i32>`\n- `.sum()` at the end adds up what arrives instead. It needs a type too, like `i32`\n\nThe `|x| x * 2` part is a tiny function with no name, called a closure. What's between the bars is its input, and what comes after is its answer.\n\n**A plain loop is just as good**, and it's easier when each round does several things or prints. Pick the one you can read best.",
      "walk": "fn main() {\n    let speeds = vec![5, 20, 30];\n    let doubled: Vec<i32> = speeds.iter().map(|s| s * 2).collect();\n    let total: i32 = doubled.iter().sum();\n    println!(\"{:?} {total}\", doubled);\n}",
      "short": "Start with `.iter()`, change with `.map(|x| ...)`, finish with `.collect()` or `.sum()`.",
      "trace": [
       [
        2,
        [
         [
          "speeds",
          "[5, 20, 30]"
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "speeds",
          "[5, 20, 30]"
         ],
         [
          "doubled",
          "[10, 40, 60]"
         ]
        ],
        "",
        "Each s becomes s * 2, and collect puts them in a new Vec."
       ],
       [
        4,
        [
         [
          "speeds",
          "[5, 20, 30]"
         ],
         [
          "doubled",
          "[10, 40, 60]"
         ],
         [
          "total",
          "110"
         ]
        ],
        "",
        "sum adds up everything on the belt."
       ],
       [
        5,
        [
         [
          "speeds",
          "[5, 20, 30]"
         ],
         [
          "doubled",
          "[10, 40, 60]"
         ],
         [
          "total",
          "110"
         ]
        ],
        "[10, 40, 60] 110\n",
        ""
       ]
      ],
      "ask": [
       "iterator",
       "what does map do",
       "what does iter do",
       "collect"
      ]
     },
     {
      "kind": "learn",
      "title": "filter keeps some",
      "text": "Which players scored more than 100? Which sensor readings look wrong? You have many, and want only the ones that pass a test.\n\nFor that, put a gate on the belt: `.filter(|x| ...)`. It asks a yes or no question about each item. Only a yes gets through.\n\nThere's one odd thing. `.iter()` lends you each item, and `.filter()` lends it once more. So you need **two** stars to get to the number: `**x`. If you forget them, the types don't match and Rust tells you.\n\n`.count()` at the end says how many got through.\n\nA long chain can go over several lines. Each new line starts with the dot, and only the last one ends with a semicolon. `.filter()` only passes on what was lent, so for a list of `i32`, the list at the end is a `Vec<&i32>`. If a `.map()` makes new text on the way, like `.map(|n| n.to_uppercase())`, you get a `Vec<String>`.",
      "walk": "fn main() {\n    let ages = vec![8, 13, 15];\n    let teens: Vec<&i32> = ages.iter().filter(|a| **a > 12).collect();\n    println!(\"{:?}\", teens);\n    println!(\"{}\", ages.iter().filter(|a| **a < 10).count());\n}",
      "short": "`.filter(|x| **x > 5)` keeps the items that answer yes.",
      "trace": [
       [
        2,
        [
         [
          "ages",
          "[8, 13, 15]"
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "ages",
          "[8, 13, 15]"
         ],
         [
          "teens",
          "[13, 15]"
         ]
        ],
        "",
        "Is 8 more than 12? No. 13 and 15 get through. They're still borrowed, so the type is Vec<&i32>."
       ],
       [
        4,
        [
         [
          "ages",
          "[8, 13, 15]"
         ],
         [
          "teens",
          "[13, 15]"
         ]
        ],
        "[13, 15]\n",
        ""
       ],
       [
        5,
        [
         [
          "ages",
          "[8, 13, 15]"
         ],
         [
          "teens",
          "[13, 15]"
         ]
        ],
        "1\n",
        "Only the 8 is under 10."
       ]
      ],
      "ask": [
       "filter",
       "keep some items",
       "what do the | | lines mean",
       "closure"
      ]
     },
     {
      "kind": "learn",
      "title": "Several jobs in a row",
      "text": "\"How many points did the players over 12 get together?\" That's one question, but three jobs: choose, change, add up. One loop can do it, but then all three jobs are mixed together inside it, and the reader has to pick them apart.\n\nOn a belt, each job is its own step. You can add, remove or swap one without touching the others, and have as many as you like. They run in the order you write them, and each one gets what the last one let through.\n\nFirst choose, then change, then finish. It reads like a sentence. For the planks below: take the list, keep the long ones, make them shorter, add them up.\n\n**Stop at about three or four steps.** If you can't say the chain as one sentence, a loop with good names is kinder to the reader.",
      "walk": "fn main() {\n    let planks = vec![2, 9, 12];\n    let left: i32 = planks.iter().filter(|p| **p > 5).map(|p| p - 5).sum();\n    println!(\"{left}\");\n}",
      "short": "Chain the steps: `.iter().filter(...).map(...).sum()`.",
      "trace": [
       [
        2,
        [
         [
          "planks",
          "[2, 9, 12]"
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "planks",
          "[2, 9, 12]"
         ],
         [
          "left",
          "11"
         ]
        ],
        "",
        "filter lets 9 and 12 through. map makes them 4 and 7. sum adds them up."
       ],
       [
        4,
        [
         [
          "planks",
          "[2, 9, 12]"
         ],
         [
          "left",
          "11"
         ]
        ],
        "11\n",
        ""
       ]
      ],
      "ask": [
       "chain",
       "sum of a list",
       "biggest number",
       "max"
      ]
     }
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "",
     "code": "fn main() {\n    let n = (1..=6).filter(|x| x % 2 == 0).count();\n    println!(\"{n}\");\n}\n",
     "options": [
      "2 4 6",
      "12",
      "3",
      "Error"
     ],
     "why": "`filter` keeps 2, 4 and 6. `count` says how many there are.",
     "answer": 2
    }
   },
   {
    "id": "debug",
    "title": "Bug hunting",
    "glyph": "error[E0308]",
    "blurb": "Make friends with the compiler",
    "steps": [
     {
      "kind": "code",
      "title": "Three bugs",
      "id": "debug-1",
      "text": "Rust refuses to run this. Fix one mistake at a time, and run it after each fix. It should print `Total: 30`.",
      "code": "fn main() {\n    let price: i32 = \"10\";\n    let count = 3\n    println!(\"Total: {}\", price * cuont);\n}\n",
      "check": "need(lines.join() === 'Total: 30', `I want Total: 30. You printed: ${lines.join(', ')}`);",
      "solution": "fn main() {\n    let price: i32 = 10;\n    let count = 3;\n    println!(\"Total: {}\", price * count);\n}",
      "hints": [
       "The first message is about a semicolon, on the line that starts `let count`.",
       "`\"10\"` in quotes is text, not a number. And look at how `count` is spelled."
      ]
     },
     {
      "kind": "code",
      "title": "Runs, but wrong",
      "id": "debug-2",
      "text": "No error this time, but the answer is wrong. The average of 4, 8 and 9 is 7, and this says 3.\n\nPut a `dbg!` inside the loop to see what's going on with `total`. Then fix it.",
      "code": "fn main() {\n    let marks = vec![4, 8, 9];\n    let mut total = 0;\n    for m in &marks {\n        total = *m;\n    }\n    println!(\"Average: {}\", total / 3);\n}\n",
      "check": "const first = withValues({marks: '[4, 8, 9]'}).lines.at(-1);\nneed(numbers(first).includes(7), `The average should be 7. Your last line was: ${first}`);\nneed(numbers(withValues({marks: '[1, 2, 3]'}).lines.at(-1)).includes(2), 'It should work for other marks too. I tried 1, 2, 3 and wanted 2.');",
      "solution": "fn main() {\n    let marks = vec![4, 8, 9];\n    let mut total = 0;\n    for m in &marks {\n        total += *m;\n    }\n    println!(\"Average: {}\", total / 3);\n}",
      "hints": [
       "What should happen to the old total each time round?"
      ]
     },
     {
      "kind": "predict",
      "title": "Which kind of trouble?",
      "id": "debug-3",
      "text": "",
      "code": "fn main() {\n    println!(\"Start\");\n    let list = vec![1, 2, 3];\n    let i = list.len();\n    println!(\"{}\", list[i]);\n}\n",
      "options": [
       "Start 3",
       "Nothing at all, then an error",
       "Error after printing Start",
       "Start 0"
      ],
      "why": "The code is fine to read, so it starts. But the length is 3 and the last position is 2, so it stops while running. Rust calls that a panic.",
      "answer": 2
     },
     {
      "kind": "code",
      "title": "Final challenge: test it yourself",
      "id": "debug-4",
      "text": "One of these tests fails. Find the bug in `is_leap` and fix it. A year is a leap year if it divides by 4, except when it divides by 100, unless it also divides by 400.",
      "code": "fn is_leap(year: i32) -> bool {\n    year % 4 == 0 && year % 100 != 0\n}\n\nfn main() {\n    assert_eq!(is_leap(2024), true);\n    assert_eq!(is_leap(2023), false);\n    assert_eq!(is_leap(1900), false);\n    assert_eq!(is_leap(2000), true);\n    println!(\"All tests pass\");\n}\n",
      "check": "const ys = [2024, 2023, 1900, 2000, 2100, 2400, 1996], x = test(`for y in [${ys}] { println!(\"{}\", is_leap(y)); }`, 'is_leap(year: i32) -> bool');\nys.forEach((y, i) => { const w = String(y % 4 === 0 && y % 100 !== 0 || y % 400 === 0); need(x.lines[i] === w, `is_leap(${y}) should be ${w}, but I got ${x.lines[i]}.`); });",
      "solution": "fn is_leap(year: i32) -> bool {\n    (year % 4 == 0 && year % 100 != 0) || year % 400 == 0\n}\n\nfn main() {\n    assert_eq!(is_leap(2024), true);\n    assert_eq!(is_leap(2023), false);\n    assert_eq!(is_leap(1900), false);\n    assert_eq!(is_leap(2000), true);\n    println!(\"All tests pass\");\n}",
      "hints": [
       "The year 2000 fails. It divides by 100, but it also divides by 400.",
       "Add `|| year % 400 == 0` at the end."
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
     "L4",
     4
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "How to read a Rust error",
      "text": "You change one line, and Rust answers with ten lines of red. It's tempting to change things at random until it goes away. That takes longer. The answer is mostly in the message, if you know where to look.\n\nYou'll see these messages a lot. Everyone does, because Rust checks everything before it runs.\n\nA message has these parts:\n\n- `error[E0308]: mismatched types` is what kind of problem it is\n- `--> main.rs:3:20` is where: line 3, letter 20\n- `^^^^` points at the exact spot\n- `help:` often shows the fix\n\nIf there are many errors, fix the **first** one and run again. The others often disappear.\n\nSome words you'll meet: **expected** is what Rust wanted, **found** is what you gave it, and **not found in this scope** means it doesn't know that name, often because of a typo.",
      "short": "Fix the first error first. Look for the `^^^^` and the `help:`.",
      "ask": [
       "read an error",
       "my code is not working",
       "fix a bug",
       "what does this error mean"
      ]
     },
     {
      "kind": "learn",
      "title": "Peek with dbg!",
      "text": "When a program runs but gives the wrong answer, Rust can't help, because it doesn't know what you wanted. You have to look at the values yourself. Guessing is slow. Looking shows you the exact round where things go wrong.\n\nYou could write a `println!` with a label for each value. `dbg!(x)` is quicker: it prints the line, the name and the value. Put it inside a loop to see a value change each time round. Take it out again when you've found the bug.\n\n**Use `println!`** for what your user should see, and **`dbg!`** for what only you should see.",
      "walk": "fn main() {\n    let mut water = 10;\n    for cup in 1..=2 {\n        water -= cup;\n        dbg!(water);\n    }\n    println!(\"{water}\");\n}",
      "short": "`dbg!(x)` shows you a value while the program runs.",
      "trace": [
       [
        2,
        [
         [
          "water",
          "10"
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "water",
          "10"
         ],
         [
          "cup",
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
          "water",
          "9"
         ],
         [
          "cup",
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
          "water",
          "9"
         ],
         [
          "cup",
          "1"
         ]
        ],
        "[main.rs:5:9] water = 9\n",
        "The line, the name and the value."
       ],
       [
        3,
        [
         [
          "water",
          "9"
         ],
         [
          "cup",
          "2"
         ]
        ],
        "",
        ""
       ],
       [
        4,
        [
         [
          "water",
          "7"
         ],
         [
          "cup",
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
          "water",
          "7"
         ],
         [
          "cup",
          "2"
         ]
        ],
        "[main.rs:5:9] water = 7\n",
        ""
       ],
       [
        7,
        [
         [
          "water",
          "7"
         ]
        ],
        "7\n",
        ""
       ]
      ],
      "ask": [
       "see what is inside a variable",
       "dbg",
       "find a bug"
      ]
     },
     {
      "kind": "learn",
      "title": "Two kinds of trouble",
      "text": "When something goes wrong, first ask **when** it went wrong. The answer tells you where to look: at how the code is written, or at the values it was working with.\n\nSome mistakes Rust finds by reading: a wrong type, a missing bracket, a name it doesn't know. Then **nothing** runs.\n\nOthers only show up while the program is running: a position that isn't in the list, dividing by 0, an `.unwrap()` that goes wrong. Everything before that line has already happened. Then Rust stops the program on purpose. That's called a **panic**. It sounds bad, but going on with a wrong value could be worse. Think of a robot arm.",
      "walk": "fn main() {\n    let list = vec![5, 6];\n    let last = list.len() - 1;\n    println!(\"{}\", list[last]);\n}",
      "short": "A compile error stops the program before it starts. A panic stops it halfway.",
      "trace": [
       [
        2,
        [
         [
          "list",
          "[5, 6]"
         ]
        ],
        "",
        "Two items, at positions 0 and 1."
       ],
       [
        3,
        [
         [
          "list",
          "[5, 6]"
         ],
         [
          "last",
          "1"
         ]
        ],
        "",
        "The last position is the length minus 1."
       ],
       [
        4,
        [
         [
          "list",
          "[5, 6]"
         ],
         [
          "last",
          "1"
         ]
        ],
        "6\n",
        "list[2] would have been a panic."
       ]
      ],
      "ask": [
       "panic",
       "what is a panic",
       "wrong answer"
      ]
     },
     {
      "kind": "learn",
      "title": "Let the computer check",
      "text": "You fix one thing in a function and break another without noticing. You could test everything by hand after each change, but nobody keeps that up. So let the program do the checking.\n\n`assert_eq!(a, b)` stops the program if two things are different, and does nothing if they're the same. Programmers write a few after each function, with answers they worked out by hand. Then they can change the code and see straight away if they broke it.\n\nWhen one fails, the message shows the line, what your code gave (`left`) and what you wanted (`right`).\n\n**Use it for** functions that work something out, and try the odd cases: 0, an empty list, two equal numbers. **You don't need it** for a line that only prints. You can see that yourself.",
      "walk": "fn bigger(a: i32, b: i32) -> i32 {\n    if a > b { a } else { b }\n}\n\nfn main() {\n    assert_eq!(bigger(3, 8), 8);\n    assert_eq!(bigger(9, 2), 9);\n    println!(\"All good\");\n}",
      "short": "`assert_eq!(your_answer, right_answer);` is a tiny test.",
      "trace": [
       [
        5,
        [
         [
          "in",
          "main"
         ]
        ],
        "",
        ""
       ],
       [
        6,
        [
         [
          "in",
          "main"
         ]
        ],
        "",
        "bigger(3, 8) is 8, as we wanted. Nothing happens."
       ],
       [
        7,
        [
         [
          "in",
          "main"
         ]
        ],
        "",
        "This one is right too."
       ],
       [
        8,
        [
         [
          "in",
          "main"
         ]
        ],
        "All good\n",
        "We only get here if every test passed."
       ]
      ],
      "ask": [
       "test my code",
       "assert"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "special",
  "title": "What makes Rust special",
  "blurb": "Python has nothing like these. They're why people trust Rust with rockets, browsers and robots. Do the first three in order.",
  "topics": [
   {
    "id": "own",
    "title": "Ownership",
    "glyph": "let b = a;",
    "blurb": "Every value has one owner",
    "steps": [
     {
      "kind": "code",
      "title": "Watch it move",
      "id": "own-1",
      "text": "Run this and read the error. The little picture shows where the value moved and where you tried to use it.\n\nThen fix it so that it prints both lines. There's more than one way.",
      "code": "fn main() {\n    let ticket = \"Seat 7\".to_string();\n    let friend = ticket;\n\n    println!(\"Friend has {friend}\");\n    println!(\"I have {ticket}\");\n}\n",
      "check": "const x = withValues({ticket: '\"Seat 7\"'});\nneed(x.out.split('Seat 7').length >= 3, `Both people should have Seat 7. You printed: ${x.lines.join(' / ')}`);",
      "solution": "fn main() {\n    let ticket = \"Seat 7\".to_string();\n    let friend = ticket.clone();\n\n    println!(\"Friend has {friend}\");\n    println!(\"I have {ticket}\");\n}",
      "hints": [
       "Rust suggests a fix after the word `help`.",
       "`let friend = ticket.clone();` makes a second ticket."
      ]
     },
     {
      "kind": "predict",
      "title": "Numbers are different",
      "id": "own-2",
      "text": "",
      "code": "fn main() {\n    let a = 5;\n    let mut b = a;\n    b += 1;\n    println!(\"{a} {b}\");\n}\n",
      "options": [
       "6 6",
       "5 6",
       "5 5",
       "Error"
      ],
      "why": "Numbers are copied, so `a` keeps its 5 while `b` goes up to 6.",
      "answer": 1
     },
     {
      "kind": "code",
      "title": "Functions take things too",
      "id": "own-3",
      "text": "Run it and read what Rust says about `robot`.\n\nThen make `polish` give the text back, and catch it in `main`, so that the last line works.",
      "code": "fn polish(name: String) {\n    println!(\"Polishing {name}\");\n}\n\nfn main() {\n    let robot = \"Bolt\".to_string();\n    polish(robot);\n    println!(\"{robot} is shiny\");\n}\n",
      "check": "const l = withValues({robot: '\"Bolt\"'}).lines;\nneed(l.length === 2 && l[0] === 'Polishing Bolt' && l[1] === 'Bolt is shiny', `I want Polishing Bolt, then Bolt is shiny. You printed: ${l.join(' / ')}`);\nneed(!has(/\\.\\s*clone\\s*\\(/) && !has(/&/), 'That works. This time, try it without clone or &: let polish give the String back.');",
      "solution": "fn polish(name: String) -> String {\n    println!(\"Polishing {name}\");\n    name\n}\n\nfn main() {\n    let robot = \"Bolt\".to_string();\n    let robot = polish(robot);\n    println!(\"{robot} is shiny\");\n}",
      "hints": [
       "Give `polish` a return type: `-> String`. Its last line is then just `name`.",
       "In main: `let robot = polish(robot);`"
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: pack the box",
      "id": "own-4",
      "text": "`pack` takes a box and the name of one more thing, puts it in, and gives the box back. Its first line is:\n\n`fn pack(mut parts: Vec<String>, item: &str) -> Vec<String> {`\n\nWrite it, then use it in `main` to add `\"motor\"` and `\"wheel\"`.\n\nThe program should print `[\"battery\", \"motor\", \"wheel\"]`.",
      "code": "fn main() {\n    let parts = vec![\"battery\".to_string()];\n\n    println!(\"{:?}\", parts);\n}\n",
      "check": "need(lines.at(-1) === '[\"battery\", \"motor\", \"wheel\"]', `I want [\"battery\", \"motor\", \"wheel\"]. You printed: ${lines.at(-1)}`);\nconst x = test('let v = pack(vec![\"a\".to_string()], \"b\"); println!(\"{:?}\", v); println!(\"{:?}\", pack(v, \"c\"));', 'fn pack(parts: Vec<String>, item: &str) -> Vec<String>');\nneed(x.lines.join() === '[\"a\", \"b\"],[\"a\", \"b\", \"c\"]', 'main is right, but pack itself doesn\\'t add the item and give the box back.');",
      "solution": "fn pack(mut parts: Vec<String>, item: &str) -> Vec<String> {\n    parts.push(item.to_string());\n    parts\n}\n\nfn main() {\n    let parts = vec![\"battery\".to_string()];\n    let parts = pack(parts, \"motor\");\n    let parts = pack(parts, \"wheel\");\n    println!(\"{:?}\", parts);\n}",
      "hints": [
       "Inside: `parts.push(item.to_string());` and then give back `parts`.",
       "In main, catch the box each time: `let parts = pack(parts, \"motor\");`"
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
     4
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "One owner at a time",
      "text": "In Python, two names can point to the same list. Change it through one name, and the other sees the change too. Imagine you \"copy\" a list of high scores, clear the copy, and the real scores are gone too.\n\nRust doesn't let that happen. Every value has exactly **one owner**, like a real thing can only be in one pocket. When you write `let b = a;` for a String or a Vec, the value **moves** to `b`. The name `a` can't be used any more.\n\nNumbers, true and false, and single letters are small, so Rust just copies them. They never move.\n\nIf you really want two, make a copy yourself with `.clone()`.\n\n**What it's good for:** Rust always knows who's still using a value, so it can clear it from memory at the right moment. Many languages need a helper running in the background for that. Browsers and small robots use Rust partly because it doesn't need one.",
      "walk": "fn main() {\n    let a = \"map\".to_string();\n    let b = a;\n    let c = b.clone();\n    let n = 5;\n    let m = n;\n    println!(\"{b} {c} {n} {m}\");\n}",
      "short": "`let b = a;` moves a String or Vec to `b`, and `a` is gone. Numbers are copied. `.clone()` makes a real copy.",
      "trace": [
       [
        2,
        [
         [
          "a",
          "\"map\""
         ]
        ],
        "",
        "a owns the text."
       ],
       [
        3,
        [
         [
          "b",
          "\"map\""
         ]
        ],
        "",
        "It moves to b. Now a is empty-handed, and using it would be an error."
       ],
       [
        4,
        [
         [
          "b",
          "\"map\""
         ],
         [
          "c",
          "\"map\""
         ]
        ],
        "",
        "clone makes a second text, so b keeps its own."
       ],
       [
        5,
        [
         [
          "b",
          "\"map\""
         ],
         [
          "c",
          "\"map\""
         ],
         [
          "n",
          "5"
         ]
        ],
        "",
        ""
       ],
       [
        6,
        [
         [
          "b",
          "\"map\""
         ],
         [
          "c",
          "\"map\""
         ],
         [
          "n",
          "5"
         ],
         [
          "m",
          "5"
         ]
        ],
        "",
        "A number is just copied. n is still fine."
       ],
       [
        7,
        [
         [
          "b",
          "\"map\""
         ],
         [
          "c",
          "\"map\""
         ],
         [
          "n",
          "5"
         ],
         [
          "m",
          "5"
         ]
        ],
        "map map 5 5\n",
        ""
       ]
      ],
      "ask": [
       "ownership",
       "what does moved mean",
       "value moved",
       "clone",
       "why can't I use it again",
       "borrow of moved value"
      ]
     },
     {
      "kind": "learn",
      "title": "Into a function and back",
      "text": "Give a friend your only copy of a letter, and it's theirs now. If you want it back, they have to hand it to you. Functions work the same way, and this is the first thing that surprises people in Rust.\n\nGiving a String or a Vec to a function moves it too. The function's input is the new owner. When the function ends, its variables are thrown away, and the value goes with them.\n\nUnless the function hands it back. End with the name on its own and say `-> String`. In `main`, catch it with `let`. You can use the same name again, as you saw with shadowing.\n\n**Hand a value over when** you're done with it, or when the function turns it into something new. **If the function only needs to look**, don't. There's an easier way in the next topic.",
      "walk": "fn wrap(gift: String) -> String {\n    println!(\"Wrapping {gift}\");\n    gift\n}\n\nfn main() {\n    let toy = \"yo-yo\".to_string();\n    let toy = wrap(toy);\n    println!(\"Here is my {toy}\");\n}",
      "short": "A function that takes a `String` keeps it, unless it gives it back.",
      "trace": [
       [
        7,
        [
         [
          "in",
          "main"
         ],
         [
          "toy",
          "\"yo-yo\""
         ]
        ],
        "",
        "main owns the text."
       ],
       [
        1,
        [
         [
          "in",
          "wrap"
         ],
         [
          "gift",
          "\"yo-yo\""
         ]
        ],
        "",
        "It moves in. Now gift is the owner, and main has nothing."
       ],
       [
        2,
        [
         [
          "in",
          "wrap"
         ],
         [
          "gift",
          "\"yo-yo\""
         ]
        ],
        "Wrapping yo-yo\n",
        ""
       ],
       [
        3,
        [
         [
          "in",
          "wrap"
         ],
         [
          "gift",
          "\"yo-yo\""
         ],
         [
          "gives back",
          "\"yo-yo\""
         ]
        ],
        "",
        "No semicolon, so it moves back out."
       ],
       [
        8,
        [
         [
          "in",
          "main"
         ],
         [
          "toy",
          "\"yo-yo\""
         ]
        ],
        "",
        "A new toy catches it."
       ],
       [
        9,
        [
         [
          "in",
          "main"
         ],
         [
          "toy",
          "\"yo-yo\""
         ]
        ],
        "Here is my yo-yo\n",
        ""
       ]
      ],
      "ask": [
       "function took my variable",
       "give it back"
      ]
     },
     {
      "kind": "learn",
      "title": "Your own, so you may change it",
      "text": "A birthday card goes round the class. While Zoe is signing it, nobody else can write on it or take it away half finished. A function can work like that: you hand it a list, it adds a name or takes out the empty lines, and you get the finished list back.\n\nThe function owns the list now, so it may change it, just like you. It needs `mut` for that, written in front of the input's name: `fn stamp(mut list: Vec<i32>)`.\n\n`Vec<i32>` is the type of a list of whole numbers. A list of Strings is a `Vec<String>`. To put text in quotes into one, turn it into a String first with `.to_string()`.\n\n**Use it when** the function should keep the list, or turn it into something new. If it should only change your list where it is, there's a shorter way, `&mut`, which you'll meet soon.",
      "walk": "fn sign(mut names: Vec<String>) -> Vec<String> {\n    names.push(\"Zoe\".to_string());\n    names\n}\n\nfn main() {\n    let card = vec![\"Mia\".to_string()];\n    let card = sign(card);\n    println!(\"{:?}\", card);\n}",
      "short": "`fn f(mut list: Vec<String>) -> Vec<String>` takes a list, changes it and gives it back.",
      "trace": [
       [
        7,
        [
         [
          "in",
          "main"
         ],
         [
          "card",
          "[\"Mia\"]"
         ]
        ],
        "",
        ""
       ],
       [
        1,
        [
         [
          "in",
          "sign"
         ],
         [
          "names",
          "[\"Mia\"]"
         ]
        ],
        "",
        "The list moves in. mut means that sign may change it."
       ],
       [
        2,
        [
         [
          "in",
          "sign"
         ],
         [
          "names",
          "[\"Mia\", \"Zoe\"]"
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
          "sign"
         ],
         [
          "names",
          "[\"Mia\", \"Zoe\"]"
         ],
         [
          "gives back",
          "[\"Mia\", \"Zoe\"]"
         ]
        ],
        "",
        "Out it goes again."
       ],
       [
        8,
        [
         [
          "in",
          "main"
         ],
         [
          "card",
          "[\"Mia\", \"Zoe\"]"
         ]
        ],
        "",
        ""
       ],
       [
        9,
        [
         [
          "in",
          "main"
         ],
         [
          "card",
          "[\"Mia\", \"Zoe\"]"
         ]
        ],
        "[\"Mia\", \"Zoe\"]\n",
        ""
       ]
      ],
      "ask": [
       "mut in a function input"
      ]
     }
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "",
     "code": "fn main() {\n    let a = vec![1, 2];\n    let b = a;\n    println!(\"{}\", a.len());\n}\n",
     "options": [
      "2",
      "0",
      "1",
      "Error, before it runs"
     ],
     "why": "The list moved to `b`, so `a` can't be used after that.",
     "answer": 3
    }
   },
   {
    "id": "borrow",
    "title": "Borrowing",
    "glyph": "&name",
    "blurb": "Look at it without taking it",
    "steps": [
     {
      "kind": "code",
      "title": "Lend, don't give",
      "id": "borrow-1",
      "text": "`total` takes the whole list away from `main`, so the last line fails. Change the function and the call so that it only borrows.",
      "code": "fn total(list: Vec<i32>) -> i32 {\n    list.iter().sum()\n}\n\nfn main() {\n    let trips = vec![12, 30, 8];\n    println!(\"Total {}\", total(trips));\n    println!(\"From {} trips\", trips.len());\n}\n",
      "check": "const y = withValues({trips: '[12, 30, 8]'});\nneed(numbers(y.out).join() === '50,3', `I want 50 and 3. You printed: ${y.lines.join(' / ')}`);\nneed(!has(/\\.\\s*clone\\s*\\(/), 'That works, but it copies the whole list. Lend it with & instead.');\nconst x = test('let v = vec![1, 2]; println!(\"{} {}\", total(&v), v.len());', 'fn total(list: &Vec<i32>) -> i32');\nneed(x.lines[0] === '3 2', 'total should give back the sum of the list.');",
      "solution": "fn total(list: &Vec<i32>) -> i32 {\n    list.iter().sum()\n}\n\nfn main() {\n    let trips = vec![12, 30, 8];\n    println!(\"Total {}\", total(&trips));\n    println!(\"From {} trips\", trips.len());\n}",
      "hints": [
       "You need an `&` in two places: in front of the type, and in front of `trips` in the call."
      ]
     },
     {
      "kind": "predict",
      "title": "Who has it now?",
      "id": "borrow-2",
      "text": "",
      "code": "fn peek(v: &Vec<i32>) -> i32 {\n    v[0]\n}\n\nfn main() {\n    let v = vec![9, 8];\n    let a = peek(&v);\n    let b = peek(&v);\n    println!(\"{} {}\", a + b, v.len());\n}\n",
      "options": [
       "Error",
       "17 2",
       "18 2",
       "18 0"
      ],
      "why": "`peek` looks at the first item both times, so 9 + 9 is 18. The list still belongs to `main` and has 2 items.",
      "answer": 2
     },
     {
      "kind": "code",
      "title": "Final challenge: longest name",
      "id": "borrow-3",
      "text": "Write `longest`, which looks through a list of names and gives back **how many letters** the longest one has. It must only borrow the list.",
      "code": "fn main() {\n    let robots = vec![\"Bolt\".to_string(), \"Sprocket\".to_string(), \"Zip\".to_string()];\n\n    println!(\"{}\", longest(&robots));\n    println!(\"{:?}\", robots);\n}\n",
      "check": "const x = test(`let s = |l: &[&str]| -> Vec<String> { l.iter().map(|x| x.to_string()).collect() }; for v in [s(&[\"Bolt\", \"Sprocket\", \"Zip\"]), s(&[\"ab\", \"a\"]), s(&[])] { println!(\"{}\", longest(&v)); }`, 'fn longest(names: &Vec<String>) -> usize');\nneed(x.lines[0] === '8', `Sprocket has 8 letters. I got ${x.lines[0]}.`);\nneed(x.lines[1] === '2', `For ab and a, the answer is 2. I got ${x.lines[1]}.`);\nneed(x.lines[2] === '0', 'For an empty list it should give 0.');",
      "solution": "fn longest(names: &Vec<String>) -> usize {\n    let mut best = 0;\n    for n in names {\n        if n.len() > best {\n            best = n.len();\n        }\n    }\n    best\n}\n\nfn main() {\n    let robots = vec![\"Bolt\".to_string(), \"Sprocket\".to_string(), \"Zip\".to_string()];\n\n    println!(\"{}\", longest(&robots));\n    println!(\"{:?}\", robots);\n}",
      "hints": [
       "`fn longest(names: &Vec<String>) -> usize {`. A length is always a `usize`, a whole number that can't be negative.",
       "Keep `let mut best = 0;` and loop with `for n in names`. Compare `n.len()` with `best`."
      ]
     }
    ],
    "flow": [
     "L1",
     1,
     2,
     "L2",
     3
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "Lend it with &",
      "text": "You want to count the words in a letter, then print the letter. If you hand it to the counting function, you've lost it. You could make a copy with `.clone()`, but copying a whole book just to count its words is a waste. The function only needs to **look**.\n\nPut `&` in front to lend it. The function gets a **borrow**: it can read the value, but it doesn't own it. When the function ends, the borrow ends, and you still have your value.\n\nThe type gets an `&` as well: `&Vec<i32>` is a borrowed list. For text, a function that only looks should take `&str`. That works for both `\"text\"` and `&some_string`.\n\n**Lend by default.** Most functions only read what they get: count it, print it, search it. **Hand the value over** only when the function should keep it.",
      "walk": "fn count(list: &Vec<i32>) -> usize {\n    list.len()\n}\n\nfn main() {\n    let steps = vec![3, 5, 2];\n    let n = count(&steps);\n    println!(\"{n} steps, first {}\", steps[0]);\n}",
      "short": "`&value` lends it. The function can look, and you keep it.",
      "trace": [
       [
        6,
        [
         [
          "in",
          "main"
         ],
         [
          "steps",
          "[3, 5, 2]"
         ]
        ],
        "",
        "main owns the list."
       ],
       [
        1,
        [
         [
          "in",
          "count"
         ],
         [
          "list",
          "& to steps"
         ]
        ],
        "",
        "& lends it. count can see the list, but doesn't own it."
       ],
       [
        2,
        [
         [
          "in",
          "count"
         ],
         [
          "list",
          "& to steps"
         ],
         [
          "gives back",
          "3"
         ]
        ],
        "",
        ""
       ],
       [
        7,
        [
         [
          "in",
          "main"
         ],
         [
          "steps",
          "[3, 5, 2]"
         ],
         [
          "n",
          "3"
         ]
        ],
        "",
        "The borrow is over. steps never left."
       ],
       [
        8,
        [
         [
          "in",
          "main"
         ],
         [
          "steps",
          "[3, 5, 2]"
         ],
         [
          "n",
          "3"
         ]
        ],
        "3 steps, first 3\n",
        ""
       ]
      ],
      "ask": [
       "what does borrow mean",
       "what does & do",
       "borrowing",
       "reference"
      ]
     },
     {
      "kind": "learn",
      "title": "Go through a list you borrowed",
      "text": "Most work on lists only reads them: how many names are short, is Zoe in the class, which word is longest. So this is the kind of function you'll write most often.\n\nInside a function, a borrowed list works as usual. `for n in names` visits each item. You don't need another `&`, because `names` is a borrow already.\n\nTools with a dot work on a borrow too, so `n.len()` needs no star.\n\nA length is always a `usize`: a whole number that can't be negative. Say so if your function gives one back.",
      "walk": "fn count_short(words: &Vec<String>) -> usize {\n    let mut found = 0;\n    for w in words {\n        if w.len() < 4 {\n            found += 1;\n        }\n    }\n    found\n}\n\nfn main() {\n    let words = vec![\"sun\".to_string(), \"rocket\".to_string()];\n    println!(\"{}\", count_short(&words));\n}",
      "short": "In a function with `list: &Vec<String>`, write `for x in list` and use `x.len()`.",
      "trace": [
       [
        12,
        [
         [
          "in",
          "main"
         ],
         [
          "words",
          "[\"sun\", \"rocket\"]"
         ]
        ],
        "",
        ""
       ],
       [
        1,
        [
         [
          "in",
          "count_short"
         ],
         [
          "words",
          "& to words"
         ]
        ],
        "",
        "Lent, not given."
       ],
       [
        2,
        [
         [
          "in",
          "count_short"
         ],
         [
          "found",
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
          "in",
          "count_short"
         ],
         [
          "found",
          "0"
         ],
         [
          "w",
          "\"sun\""
         ]
        ],
        "",
        ""
       ],
       [
        4,
        [
         [
          "in",
          "count_short"
         ],
         [
          "found",
          "0"
         ],
         [
          "w",
          "\"sun\""
         ]
        ],
        "",
        "3 letters. That's under 4."
       ],
       [
        5,
        [
         [
          "in",
          "count_short"
         ],
         [
          "found",
          "1"
         ],
         [
          "w",
          "\"sun\""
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
          "count_short"
         ],
         [
          "found",
          "1"
         ],
         [
          "w",
          "\"rocket\""
         ]
        ],
        "",
        ""
       ],
       [
        4,
        [
         [
          "in",
          "count_short"
         ],
         [
          "found",
          "1"
         ],
         [
          "w",
          "\"rocket\""
         ]
        ],
        "",
        "6 letters. Skip."
       ],
       [
        8,
        [
         [
          "in",
          "count_short"
         ],
         [
          "found",
          "1"
         ],
         [
          "gives back",
          "1"
         ]
        ],
        "",
        ""
       ],
       [
        13,
        [
         [
          "in",
          "main"
         ],
         [
          "words",
          "[\"sun\", \"rocket\"]"
         ]
        ],
        "1\n",
        ""
       ]
      ],
      "ask": [
       "loop over a borrowed list"
      ]
     }
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "",
     "code": "fn show(s: &String) {\n    println!(\"{s}!\");\n}\n\nfn main() {\n    let word = \"hey\".to_string();\n    show(&word);\n    show(&word);\n}\n",
     "options": [
      "hey!",
      "hey! hey!",
      "hey",
      "Error"
     ],
     "why": "`&word` only lends the text, so you can lend it as often as you like.",
     "answer": 1
    }
   },
   {
    "id": "mutborrow",
    "title": "Borrow to change",
    "glyph": "&mut name",
    "blurb": "One writer, or many readers",
    "steps": [
     {
      "kind": "code",
      "title": "Recharge",
      "id": "mutborrow-1",
      "text": "Finish `recharge` so that it sets the battery it was lent to 100.",
      "code": "fn recharge(battery: &mut i32) {\n\n}\n\nfn main() {\n    let mut battery = 15;\n    recharge(&mut battery);\n    println!(\"{battery}\");\n}\n",
      "check": "const x = test('let mut b = 3; recharge(&mut b); println!(\"{b}\");', 'fn recharge(battery: &mut i32)');\nneed(x.lines[0] === '100', `After recharge the battery should be 100, but it was ${x.lines[0]}.`);",
      "solution": "fn recharge(battery: &mut i32) {\n    *battery = 100;\n}\n\nfn main() {\n    let mut battery = 15;\n    recharge(&mut battery);\n    println!(\"{battery}\");\n}",
      "hints": [
       "`*battery` is the value that was lent."
      ]
     },
     {
      "kind": "code",
      "title": "One writer or many readers",
      "id": "mutborrow-2",
      "text": "Here `first` is still needed when `push` wants to change the list. Run it and find both places in Rust's message.\n\nFix it by changing the **order** of the lines. It should print `First: 10` and then `4 items`.",
      "code": "fn main() {\n    let mut list = vec![10, 20, 30];\n    let first = &list[0];\n    list.push(40);\n    println!(\"First: {first}\");\n    println!(\"{} items\", list.len());\n}\n",
      "check": "need(lines.join() === 'First: 10,4 items', `I want First: 10, then 4 items. You printed: ${lines.join(' / ')}`);",
      "solution": "fn main() {\n    let mut list = vec![10, 20, 30];\n    let first = &list[0];\n    println!(\"First: {first}\");\n    list.push(40);\n    println!(\"{} items\", list.len());\n}",
      "hints": [
       "Finish looking first. Then change.",
       "Move the `push` line below the line that prints `first`."
      ]
     },
     {
      "kind": "predict",
      "title": "A copy or the real thing?",
      "id": "mutborrow-3",
      "text": "",
      "code": "fn a(n: i32) -> i32 {\n    n + 1\n}\n\nfn b(n: &mut i32) {\n    *n += 10;\n}\n\nfn main() {\n    let mut x = 1;\n    a(x);\n    b(&mut x);\n    println!(\"{x}\");\n}\n",
      "options": [
       "1",
       "2",
       "11",
       "12"
      ],
      "why": "`a` works on a copy, and nobody keeps its answer. `b` changes the real `x` from 1 to 11.",
      "answer": 2
     },
     {
      "kind": "code",
      "title": "Final challenge: double them all",
      "id": "mutborrow-4",
      "text": "Write `double_all`, which borrows a list and doubles every number **in place**. It gives nothing back. Then call it in `main`, before the list is printed.",
      "code": "fn main() {\n    let mut speeds = vec![5, 10, 40];\n\n    println!(\"{:?}\", speeds);\n}\n",
      "check": "const x = test('let mut v = vec![5, 10, 40]; double_all(&mut v); println!(\"{:?}\", v); let mut e = vec![]; double_all(&mut e); println!(\"{:?}\", e);', 'fn double_all(list: &mut Vec<i32>)');\nneed(x.lines[0] === '[10, 20, 80]', `[5, 10, 40] should become [10, 20, 80]. I got ${x.lines[0]}.`);\nneed(withValues({speeds: '[5, 10, 40]'}).lines.at(-1) === '[10, 20, 80]', 'double_all works. Now call it in main, so that the program prints [10, 20, 80].');",
      "solution": "fn double_all(list: &mut Vec<i32>) {\n    for n in list.iter_mut() {\n        *n *= 2;\n    }\n}\n\nfn main() {\n    let mut speeds = vec![5, 10, 40];\n    double_all(&mut speeds);\n    println!(\"{:?}\", speeds);\n}",
      "hints": [
       "`fn double_all(list: &mut Vec<i32>) {`",
       "Inside the loop: `*n *= 2;`. The first `*` reaches the number, and `*=` multiplies it."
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
     4
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "Lending with permission to change",
      "text": "A robot hits a rock and loses 10 power. You could hand the number over, change it and hand it back, but the call `power = hit(power)` is easy to get wrong. If you forget the `power =`, nothing changes. It's simpler to let the function change your value where it is.\n\nA plain `&` is look-only. `&mut` lends a value **and** lets the borrower change it. You write it in two places: in the function's input, and in the call.\n\nTo get from the borrow to the value itself, write `*`. So `*n += 10` means \"add 10 to the thing that `n` is looking at\", and `*n = 0` sets it to 0. For tools with a dot, like `list.push(5)`, you can leave the `*` out.\n\n**Use it for** functions whose whole job is to change something: add a point, charge a battery, sort a list. For one small number, giving back the new value is fine too. **Use a plain `&`** if it only looks. Then whoever reads the call can see at once that their value is safe.",
      "walk": "fn boost(power: &mut i32) {\n    *power += 10;\n}\n\nfn main() {\n    let mut p = 50;\n    boost(&mut p);\n    boost(&mut p);\n    println!(\"{p}\");\n}",
      "short": "`&mut x` lends `x` and lets it be changed. Use `*` to reach the value.",
      "trace": [
       [
        6,
        [
         [
          "in",
          "main"
         ],
         [
          "p",
          "50"
         ]
        ],
        "",
        "It has to be mut, or nobody may change it."
       ],
       [
        1,
        [
         [
          "in",
          "boost"
         ],
         [
          "power",
          "&mut to p"
         ]
        ],
        "",
        "Lent with permission to change."
       ],
       [
        2,
        [
         [
          "in",
          "boost"
         ],
         [
          "power",
          "&mut to p"
         ],
         [
          "*power",
          "60"
         ]
        ],
        "",
        "*power is p itself."
       ],
       [
        7,
        [
         [
          "in",
          "main"
         ],
         [
          "p",
          "60"
         ]
        ],
        "",
        "p really changed."
       ],
       [
        1,
        [
         [
          "in",
          "boost"
         ],
         [
          "power",
          "&mut to p"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "in",
          "boost"
         ],
         [
          "power",
          "&mut to p"
         ],
         [
          "*power",
          "70"
         ]
        ],
        "",
        ""
       ],
       [
        8,
        [
         [
          "in",
          "main"
         ],
         [
          "p",
          "70"
         ]
        ],
        "",
        ""
       ],
       [
        9,
        [
         [
          "in",
          "main"
         ],
         [
          "p",
          "70"
         ]
        ],
        "70\n",
        ""
       ]
      ],
      "ask": [
       "what does &mut do",
       "change a variable in a function",
       "change something borrowed"
      ]
     },
     {
      "kind": "learn",
      "title": "One writer, or many readers",
      "text": "You're reading a list aloud while someone else crosses things out. Which item comes next? Programs have the same trouble, and those bugs are hard to find, because they only show up now and then.\n\nSo Rust has one big rule: you can have **many readers or one writer**, never both at once.\n\n`let first = &list[0];` is a reader: it looks at one item inside the list. As long as you still need `first`, nobody may change the list. After you've used it for the last time, changing is fine again.\n\n**Where it helps most:** big programs do several things at the same time, like a game that draws and moves together. This rule stops the parts from spoiling each other's data. In small programs you'll mostly notice it as an error, and the fix is usually to finish reading first.",
      "walk": "fn main() {\n    let mut list = vec![5, 6];\n    let last = &list[1];\n    println!(\"Last: {last}\");\n    list.push(7);\n    println!(\"{:?}\", list);\n}",
      "short": "Many readers or one writer, never both. Finish reading first, then change.",
      "deeper": {
       "title": "What could go wrong if I only add something?",
       "text": "You only `push` one number at the end. The item you were reading is still there. So why does Rust say no?\n\nBecause the list may **move**. All its items sit next to each other in memory. If there's no room left behind the last one, the list needs a longer place. It gets one somewhere else, copies everything over, and gives the old place back.\n\nA reader like `&list[0]` is really an address. After the move, it would still lead to the old place, where something else may be by now. In C and C++, that mistake is allowed, and it has caused many crashes and security holes. Rust finds it before the program runs.\n\nThe program below prints how many items there's room for, and the address of the first one. Addresses are written with letters as well as digits. Just watch whether it changes when the room runs out.\n\n**Find out:** change `Vec::new()` to `Vec::with_capacity(20)`, so there's room for 20 from the start. Does it still move? Then put these lines after the loop: `let first = &list[0];`, `list.push(99);` and `println!(\"{first}\");`. There's room, so nothing would move. Rust still says no, because it checks the rule, not how much room there happens to be.\n\n**Look up next:** dangling pointer.",
       "code": "fn main() {\n    let mut list: Vec<i32> = Vec::new();\n    for i in 0..10 {\n        list.push(i);\n        println!(\"{} items, room for {}, first one at {:?}\", list.len(), list.capacity(), list.as_ptr());\n    }\n}\n"
      },
      "trace": [
       [
        2,
        [
         [
          "list",
          "[5, 6]"
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "list",
          "[5, 6]"
         ],
         [
          "last",
          "& to list[1]"
         ]
        ],
        "",
        "A reader is looking at the list."
       ],
       [
        4,
        [
         [
          "list",
          "[5, 6]"
         ],
         [
          "last",
          "& to list[1]"
         ]
        ],
        "Last: 6\n",
        "This is the last time we need the reader."
       ],
       [
        5,
        [
         [
          "list",
          "[5, 6, 7]"
         ]
        ],
        "",
        "So now a writer is allowed."
       ],
       [
        6,
        [
         [
          "list",
          "[5, 6, 7]"
         ]
        ],
        "[5, 6, 7]\n",
        ""
       ]
      ],
      "ask": [
       "can a list move in memory",
       "dangling pointer",
       "why cant i push while reading",
       "cannot borrow twice",
       "two borrows"
      ]
     },
     {
      "kind": "learn",
      "title": "Change every item",
      "text": "Everyone in the game gets 5 bonus points. You could build a whole new list and throw the old one away. But if you only want to change the numbers, you can do it where they are.\n\n`for n in &list` only looks at the items. To change them, ask for a loop with permission: `for n in list.iter_mut()`.\n\nNow `n` is an `&mut` to one item at a time, so `*n` is the number in the list itself.\n\n**Use it when** the old values aren't needed any more. **If you want to keep both** lists, make a new one with `.map()`.",
      "walk": "fn main() {\n    let mut list = vec![1, 5];\n    for n in list.iter_mut() {\n        *n += 100;\n    }\n    println!(\"{:?}\", list);\n}",
      "short": "`for n in list.iter_mut() { *n += 1; }` changes every item in place.",
      "trace": [
       [
        2,
        [
         [
          "list",
          "[1, 5]"
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "list",
          "[1, 5]"
         ],
         [
          "n",
          "&mut to list[0]"
         ]
        ],
        "",
        "n may change the first item."
       ],
       [
        4,
        [
         [
          "list",
          "[101, 5]"
         ],
         [
          "n",
          "&mut to list[0]"
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "list",
          "[101, 5]"
         ],
         [
          "n",
          "&mut to list[1]"
         ]
        ],
        "",
        "Now the second."
       ],
       [
        4,
        [
         [
          "list",
          "[101, 105]"
         ],
         [
          "n",
          "&mut to list[1]"
         ]
        ],
        "",
        ""
       ],
       [
        6,
        [
         [
          "list",
          "[101, 105]"
         ]
        ],
        "[101, 105]\n",
        "The list itself changed."
       ]
      ],
      "ask": [
       "iter_mut",
       "change a list in a loop"
      ]
     }
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "",
     "code": "fn add(list: &mut Vec<i32>) {\n    list.push(9);\n}\n\nfn main() {\n    let mut v = vec![1];\n    add(&mut v);\n    println!(\"{:?}\", v);\n}\n",
     "options": [
      "[1]",
      "[9]",
      "[1, 9]",
      "Error"
     ],
     "why": "`&mut` lets the function change the real list, not a copy.",
     "answer": 2
    }
   },
   {
    "id": "option",
    "title": "Maybe a value",
    "glyph": "Some(5) or None",
    "blurb": "No more surprise None",
    "steps": [
     {
      "kind": "code",
      "title": "Safe lookups",
      "id": "option-1",
      "text": "Run it, then change the position to 1. Try `robots[10]` as well, to see the difference.",
      "code": "fn main() {\n    let robots = vec![\"Bolt\", \"Zip\", \"Dot\"];\n\n    match robots.get(10) {\n        Some(name) => println!(\"Found {name}\"),\n        None => println!(\"No robot there\"),\n    }\n}\n"
     },
     {
      "kind": "code",
      "title": "Maybe find it",
      "id": "option-2",
      "text": "Write `find_first_big`, which gives back the first number over 100, or `None` if there isn't one.",
      "code": "fn find_first_big(list: &Vec<i32>) -> Option<i32> {\n    for n in list {\n        // give back Some(*n) when it's big enough\n    }\n    None\n}\n\nfn main() {\n    println!(\"{:?}\", find_first_big(&vec![5, 250, 300]));\n    println!(\"{:?}\", find_first_big(&vec![1, 2]));\n}\n",
      "check": "const x = test('for v in [vec![5, 250, 300], vec![1, 2], vec![100, 101], vec![]] { println!(\"{:?}\", find_first_big(&v)); }', 'fn find_first_big(list: &Vec<i32>) -> Option<i32>');\n[['5, 250, 300', 'Some(250)'], ['1, 2', 'None'], ['100, 101', 'Some(101)'], ['', 'None']].forEach(([l, w], i) => need(x.lines[i] === w, `For [${l}] I want ${w}, but I got ${x.lines[i]}.`));",
      "solution": "fn find_first_big(list: &Vec<i32>) -> Option<i32> {\n    for n in list {\n        if *n > 100 {\n            return Some(*n);\n        }\n    }\n    None\n}\n\nfn main() {\n    println!(\"{:?}\", find_first_big(&vec![5, 250, 300]));\n    println!(\"{:?}\", find_first_big(&vec![1, 2]));\n}",
      "hints": [
       "Inside the loop: `if *n > 100 { ... }`",
       "`return Some(*n);` leaves the function straight away."
      ]
     },
     {
      "kind": "predict",
      "title": "Open the box",
      "id": "option-3",
      "text": "",
      "code": "fn half(n: i32) -> Option<i32> {\n    if n % 2 == 0 { Some(n / 2) } else { None }\n}\n\nfn main() {\n    if let Some(x) = half(10) {\n        println!(\"{x}\");\n    }\n    if let Some(x) = half(7) {\n        println!(\"{x}\");\n    }\n}\n",
      "options": [
       "5 3",
       "5",
       "5 None",
       "Error"
      ],
      "why": "`half(7)` is `None`, so the second `if let` skips its code.",
      "answer": 1
     },
     {
      "kind": "code",
      "title": "Final challenge: price check",
      "id": "option-4",
      "text": "Write `price`, which looks up a part and gives back its price: motor 12, wheel 3, and `None` for anything else.\n\nThen write `total`, which adds up the prices of a whole list and counts unknown parts as 0.",
      "code": "fn price(part: &str) -> Option<i32> {\n    todo!()\n}\n\nfn total(parts: &Vec<&str>) -> i32 {\n    todo!()\n}\n\nfn main() {\n    println!(\"{:?}\", price(\"motor\"));\n    println!(\"{}\", total(&vec![\"motor\", \"wheel\", \"wheel\", \"banana\"]));\n}\n",
      "check": "const x = test('println!(\"{:?} {:?} {:?}\", price(\"motor\"), price(\"wheel\"), price(\"banana\")); println!(\"{}\", total(&vec![\"motor\", \"wheel\", \"wheel\", \"banana\"])); println!(\"{}\", total(&vec![\"laser\"])); println!(\"{}\", total(&vec![\"wheel\"]));', 'price(part: &str) -> Option<i32> and total(parts: &Vec<&str>) -> i32');\nneed(x.lines[0] === 'Some(12) Some(3) None', `motor, wheel and banana should give Some(12) Some(3) None. I got ${x.lines[0]}.`);\nneed(x.lines[1] === '18', `A motor, two wheels and a banana cost 18. I got ${x.lines[1]}.`);\nneed(x.lines[2] === '0' && x.lines[3] === '3', 'total works for that list but not for the others I tried.');",
      "solution": "fn price(part: &str) -> Option<i32> {\n    match part {\n        \"motor\" => Some(12),\n        \"wheel\" => Some(3),\n        _ => None,\n    }\n}\n\nfn total(parts: &Vec<&str>) -> i32 {\n    let mut sum = 0;\n    for p in parts {\n        sum += price(p).unwrap_or(0);\n    }\n    sum\n}\n\nfn main() {\n    println!(\"{:?}\", price(\"motor\"));\n    println!(\"{}\", total(&vec![\"motor\", \"wheel\", \"wheel\", \"banana\"]));\n}",
      "hints": [
       "In `price`: `match part { \"motor\" => Some(12), ... _ => None }`",
       "In `total`: loop, and add `price(p).unwrap_or(0)` each time."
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
     "L4",
     4
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "Option: something or nothing",
      "text": "You search a list for a player called Zoe, and she isn't there. What should the answer be? Giving back 0 or -1 is risky, because someone will use it as if it were a real answer.\n\nIn Python you'd give back `None`. If someone forgets to check, the program crashes later on.\n\nRust has no hidden None. If a value might be missing, its **type** says so: `Option<i32>`. It's like a box that holds either `Some(5)` or `None`. You have to open the box before you can use what's inside, so you can't forget to check.\n\n`list[7]` stops the program if there's no position 7. `list.get(7)` gives you an Option instead.\n\n`match` opens the box and handles both cases.\n\n**Use it for** anything that may be missing: a search, the first item of a list that could be empty, a high score before the first game. **Don't use it** when there's always an answer. It only adds work.",
      "walk": "fn main() {\n    let list = vec![8, 9];\n    let a = list.get(0);\n    println!(\"{:?}\", a);\n    match list.get(7) {\n        Some(n) => println!(\"Found {n}\"),\n        None => println!(\"Nothing there\"),\n    }\n}",
      "short": "An `Option` is `Some(value)` or `None`. Open it with `match`.",
      "trace": [
       [
        2,
        [
         [
          "list",
          "[8, 9]"
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "list",
          "[8, 9]"
         ],
         [
          "a",
          "Some(8)"
         ]
        ],
        "",
        "get is the safe way to look up a position."
       ],
       [
        4,
        [
         [
          "list",
          "[8, 9]"
         ],
         [
          "a",
          "Some(8)"
         ]
        ],
        "Some(8)\n",
        "The number is still in its box."
       ],
       [
        5,
        [
         [
          "list",
          "[8, 9]"
         ],
         [
          "a",
          "Some(8)"
         ]
        ],
        "",
        "There's no position 7, so this is None. Nothing crashes."
       ],
       [
        7,
        [
         [
          "list",
          "[8, 9]"
         ],
         [
          "a",
          "Some(8)"
         ]
        ],
        "Nothing there\n",
        ""
       ]
      ],
      "ask": [
       "what is an option",
       "what is Some",
       "what is None",
       "maybe a value",
       "null in rust"
      ]
     },
     {
      "kind": "learn",
      "title": "Give back an Option",
      "text": "Look for the first empty seat in a cinema. Maybe there's one, maybe it's sold out. If your function always has to give back a number, it must invent one when there's no seat. Then somebody gets sent to seat 0.\n\nYour own functions can say \"maybe\" instead. Write `-> Option<i32>`, and give back `Some(value)` when you have one or `None` when you don't.\n\n`return` leaves the function straight away, even in the middle of a loop. So a search can stop at the first thing it finds. If the loop ends without finding anything, the last line is `None`.",
      "walk": "fn first_even(list: &Vec<i32>) -> Option<i32> {\n    for n in list {\n        if *n % 2 == 0 {\n            return Some(*n);\n        }\n    }\n    None\n}\n\nfn main() {\n    println!(\"{:?}\", first_even(&vec![3, 8, 10]));\n}",
      "short": "Give back `Some(value)` when you found it, and `None` at the end.",
      "trace": [
       [
        11,
        [
         [
          "in",
          "main"
         ]
        ],
        "",
        ""
       ],
       [
        1,
        [
         [
          "in",
          "first_even"
         ],
         [
          "list",
          "[3, 8, 10]"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "in",
          "first_even"
         ],
         [
          "list",
          "[3, 8, 10]"
         ],
         [
          "n",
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
          "in",
          "first_even"
         ],
         [
          "list",
          "[3, 8, 10]"
         ],
         [
          "n",
          "3"
         ]
        ],
        "",
        "3 isn't even."
       ],
       [
        2,
        [
         [
          "in",
          "first_even"
         ],
         [
          "list",
          "[3, 8, 10]"
         ],
         [
          "n",
          "8"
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
          "first_even"
         ],
         [
          "list",
          "[3, 8, 10]"
         ],
         [
          "n",
          "8"
         ]
        ],
        "",
        "8 is."
       ],
       [
        4,
        [
         [
          "in",
          "first_even"
         ],
         [
          "list",
          "[3, 8, 10]"
         ],
         [
          "n",
          "8"
         ],
         [
          "gives back",
          "Some(8)"
         ]
        ],
        "",
        "Leave at once. The 10 is never looked at."
       ],
       [
        11,
        [
         [
          "in",
          "main"
         ]
        ],
        "Some(8)\n",
        ""
       ]
      ],
      "ask": [
       "return an option",
       "not found"
      ]
     },
     {
      "kind": "learn",
      "title": "if let: only when it's there",
      "text": "If there's a saved high score, show it. If not, do nothing. With `match` you'd still have to write an arm for `None` that does nothing at all.\n\n`if let Some(n) = maybe { }` does it in one go: if there's something inside, take it out, call it `n`, and run the code. If it's `None`, skip it. You can add an `else` as well.\n\n**Use `match`** when both cases need real work. It also makes sure you don't forget one.",
      "walk": "fn main() {\n    let list = vec![4];\n    if let Some(n) = list.get(0) {\n        println!(\"First is {n}\");\n    }\n    if let Some(n) = list.get(1) {\n        println!(\"Second is {n}\");\n    }\n}",
      "short": "`if let Some(x) = maybe { }` runs only when there's something inside.",
      "trace": [
       [
        2,
        [
         [
          "list",
          "[4]"
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "list",
          "[4]"
         ],
         [
          "n",
          "4"
         ]
        ],
        "",
        "This is Some(4), so take out the 4 and go in."
       ],
       [
        4,
        [
         [
          "list",
          "[4]"
         ],
         [
          "n",
          "4"
         ]
        ],
        "First is 4\n",
        ""
       ],
       [
        6,
        [
         [
          "list",
          "[4]"
         ]
        ],
        "",
        "This is None. It doesn't fit Some(n), so skip it."
       ]
      ],
      "ask": [
       "what does if let do"
      ]
     },
     {
      "kind": "learn",
      "title": "A spare value",
      "text": "Nobody has set the volume yet, so use 5. No name typed? Then it's `Player`. Often there's a sensible value for \"nothing there\", and you don't want to write four lines for it.\n\n`.unwrap_or(0)` does it in one go. It gives you what's inside, or the spare value in the brackets if there's nothing.\n\nYou can `match` on text as well, one arm for each word. Anything might be typed, so you need a `_` arm at the end.\n\n**Take care:** a spare value hides that something was missing. If the thermometer is broken, showing 0 degrees is a lie. Then use `match` and say so.",
      "walk": "fn legs(animal: &str) -> Option<i32> {\n    match animal {\n        \"cat\" => Some(4),\n        \"bird\" => Some(2),\n        _ => None,\n    }\n}\n\nfn main() {\n    let a = legs(\"bird\").unwrap_or(0);\n    let b = legs(\"cloud\").unwrap_or(0);\n    println!(\"{a} {b}\");\n}",
      "short": "`.unwrap_or(0)` gives the value, or 0 if there is none.",
      "trace": [
       [
        10,
        [
         [
          "in",
          "main"
         ]
        ],
        "",
        ""
       ],
       [
        4,
        [
         [
          "in",
          "legs"
         ],
         [
          "animal",
          "\"bird\""
         ],
         [
          "gives back",
          "Some(2)"
         ]
        ],
        "",
        ""
       ],
       [
        10,
        [
         [
          "in",
          "main"
         ],
         [
          "a",
          "2"
         ]
        ],
        "",
        "There's a 2 inside, so we get it."
       ],
       [
        5,
        [
         [
          "in",
          "legs"
         ],
         [
          "animal",
          "\"cloud\""
         ],
         [
          "gives back",
          "None"
         ]
        ],
        "",
        ""
       ],
       [
        11,
        [
         [
          "in",
          "main"
         ],
         [
          "a",
          "2"
         ],
         [
          "b",
          "0"
         ]
        ],
        "",
        "Nothing inside, so we get the spare 0."
       ],
       [
        12,
        [
         [
          "in",
          "main"
         ],
         [
          "a",
          "2"
         ],
         [
          "b",
          "0"
         ]
        ],
        "2 0\n",
        ""
       ]
      ],
      "ask": [
       "unwrap_or",
       "default value"
      ]
     }
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "",
     "code": "fn main() {\n    let n: Option<i32> = None;\n    println!(\"{}\", n.unwrap_or(7));\n}\n",
     "options": [
      "None",
      "0",
      "7",
      "Error"
     ],
     "why": "There's nothing inside, so `unwrap_or` gives the spare value, 7.",
     "answer": 2
    }
   },
   {
    "id": "result",
    "title": "When things go wrong",
    "glyph": "Ok(5) or Err(e)",
    "blurb": "Errors you can plan for",
    "steps": [
     {
      "kind": "code",
      "title": "Don't crash",
      "id": "result-1",
      "text": "Type `cat` when this asks for your age. It crashes.\n\nUse `match` so that it prints `Please type a number` instead. For a real number it should still say how old you'll be next year.",
      "code": "use std::io;\n\nfn main() {\n    println!(\"How old are you?\");\n    let mut text = String::new();\n    io::stdin().read_line(&mut text).unwrap();\n\n    let age: i32 = text.trim().parse().unwrap();\n    println!(\"Next year you'll be {}\", age + 1);\n}\n",
      "check": "let x = run('cat');\nneed(/please type a number/i.test(x.out), `I typed cat and wanted Please type a number. I got: ${x.lines.at(-1)}`);\nx = run(10);\nneed(numbers(x.lines.at(-1)).includes(11), `I typed 10 and wanted 11. I got: ${x.lines.at(-1)}`);",
      "solution": "use std::io;\n\nfn main() {\n    println!(\"How old are you?\");\n    let mut text = String::new();\n    io::stdin().read_line(&mut text).unwrap();\n\n    match text.trim().parse::<i32>() {\n        Ok(age) => println!(\"Next year you'll be {}\", age + 1),\n        Err(_) => println!(\"Please type a number\"),\n    }\n}",
      "hints": [
       "`match text.trim().parse::<i32>() {` and then an arm for `Ok(age)` and one for `Err(_)`."
      ]
     },
     {
      "kind": "code",
      "title": "Pass it on with ?",
      "id": "result-2",
      "text": "`add` works for good numbers. Run it, then change `\"8\"` to `\"eight\"` and see how the problem travels back to `main`.",
      "code": "use std::num::ParseIntError;\n\nfn add(a: &str, b: &str) -> Result<i32, ParseIntError> {\n    let x: i32 = a.parse()?;\n    let y: i32 = b.parse()?;\n    Ok(x + y)\n}\n\nfn main() {\n    match add(\"5\", \"8\") {\n        Ok(n) => println!(\"Total {n}\"),\n        Err(e) => println!(\"Oops: {e}\"),\n    }\n}\n"
     },
     {
      "kind": "predict",
      "title": "Which arm?",
      "id": "result-3",
      "text": "",
      "code": "fn check(speed: i32) -> Result<i32, String> {\n    if speed > 100 {\n        return Err(\"too fast\".to_string());\n    }\n    Ok(speed * 2)\n}\n\nfn main() {\n    match check(150) {\n        Ok(n) => println!(\"{n}\"),\n        Err(e) => println!(\"{e}\"),\n    }\n}\n",
      "options": [
       "300",
       "150",
       "too fast",
       "Error"
      ],
      "why": "150 is over 100, so `check` gives back an `Err` with a message, and the second arm prints it.",
      "answer": 2
     },
     {
      "kind": "code",
      "title": "Final challenge: a careful motor",
      "id": "result-4",
      "text": "Write `set_speed`, which takes what someone typed and gives back a `Result<i32, String>`:\n\n- a number from 0 to 100 gives `Ok` with the number\n- a number outside that gives `Err(\"out of range\".to_string())`\n- anything else gives `Err(\"not a number\".to_string())`",
      "code": "fn set_speed(text: &str) -> Result<i32, String> {\n    todo!()\n}\n\nfn main() {\n    println!(\"{:?}\", set_speed(\"50\"));\n    println!(\"{:?}\", set_speed(\"500\"));\n    println!(\"{:?}\", set_speed(\"fast\"));\n}\n",
      "check": "const x = test('for t in [\"50\", \"0\", \"100\", \"500\", \"-1\", \"fast\", \"\"] { println!(\"{:?}\", set_speed(t)); }', 'fn set_speed(text: &str) -> Result<i32, String>');\n[['50', 'Ok(50)'], ['0', 'Ok(0)'], ['100', 'Ok(100)'], ['500', 'Err(\"out of range\")'], ['-1', 'Err(\"out of range\")'], ['fast', 'Err(\"not a number\")'], ['', 'Err(\"not a number\")']].forEach(([t, w], i) => need(x.lines[i] === w, `set_speed(\"${t}\") should be ${w}, but I got ${x.lines[i]}.`));",
      "solution": "fn set_speed(text: &str) -> Result<i32, String> {\n    match text.parse::<i32>() {\n        Ok(n) => {\n            if n < 0 || n > 100 {\n                Err(\"out of range\".to_string())\n            } else {\n                Ok(n)\n            }\n        }\n        Err(_) => Err(\"not a number\".to_string()),\n    }\n}\n\nfn main() {\n    println!(\"{:?}\", set_speed(\"50\"));\n    println!(\"{:?}\", set_speed(\"500\"));\n    println!(\"{:?}\", set_speed(\"fast\"));\n}",
      "hints": [
       "Match on `text.parse::<i32>()`. What goes in the `Ok(n)` arm?",
       "The `Ok(n)` arm can hold an `if`: `if n < 0 || n > 100 { Err(...) } else { Ok(n) }`"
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
     4
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "Result: it worked, or here's why not",
      "text": "You ask for an age, and someone types `twelve`. Until now your program crashed. A real one says \"please type a number\" and asks again. For that, it has to know that something went wrong, without falling over.\n\n`Option` says \"nothing there\". `Result` goes further and can say **what went wrong**. It's either `Ok(value)` or `Err(problem)`.\n\nPython uses `try` and `except`, and you have to guess what might fail. In Rust the type tells you.\n\n`.parse()` gives back a Result, because the text might not be a number. `.unwrap()` crashes if it went wrong. With `match` you can say what to do instead.\n\n`for text in [\"12\", \"cat\"]` goes through a short list in plain `[ ]`. That's an array: like a Vec, but its size is fixed.\n\nThere's no variable here to put `: i32` on, so the type goes inside the call: `text.parse::<i32>()`.\n\n**Use it for** things outside your control: what people type, a file that may be gone, a lost internet connection. **`.unwrap()` is fine** in a quick test that only you will run.",
      "walk": "fn main() {\n    for text in [\"12\", \"cat\"] {\n        match text.parse::<i32>() {\n            Ok(n) => println!(\"{}\", n + 1),\n            Err(_) => println!(\"not a number\"),\n        }\n    }\n}",
      "short": "`Result` is `Ok(value)` or `Err(problem)`. Use `match` to handle both. `.unwrap_or(0)` works too.",
      "trace": [
       [
        2,
        [
         [
          "text",
          "\"12\""
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "text",
          "\"12\""
         ]
        ],
        "",
        "parse gives back Ok(12)."
       ],
       [
        4,
        [
         [
          "text",
          "\"12\""
         ],
         [
          "n",
          "12"
         ]
        ],
        "13\n",
        "It worked. Take out the 12 and use it."
       ],
       [
        2,
        [
         [
          "text",
          "\"cat\""
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "text",
          "\"cat\""
         ]
        ],
        "",
        "parse gives back an Err."
       ],
       [
        5,
        [
         [
          "text",
          "\"cat\""
         ]
        ],
        "not a number\n",
        "_ means we don't care what the error says."
       ]
      ],
      "ask": [
       "what is a result",
       "what is Ok",
       "what is Err",
       "handle an error",
       "try except in rust"
      ]
     },
     {
      "kind": "learn",
      "title": "? passes a problem on",
      "text": "A function reads three numbers from text, and each one might be wrong. That's three `match` blocks for one small sum, and the sum gets lost between them. Often the function can't fix the problem anyway. It can only tell whoever called it.\n\n- Without `?`: `let n: i32 = match text.parse() { Ok(n) => n, Err(e) => return Err(e) };`\n- With `?`: `let n: i32 = text.parse()?;`\n\nBoth lines do the same thing. You can use `?` in a function that gives back a Result:\n\n- if it worked, you get the value and carry on\n- if it went wrong, the function stops there and gives the `Err` to whoever called it\n\nAt the end, wrap the good answer in `Ok(...)`.\n\nThe type needs both halves: `Result<i32, ParseIntError>` is a whole number, or the problem that `parse` had. That second type comes from `use std::num::ParseIntError;`.\n\n**Use it when** someone further up can deal with the problem better. **Use `match`** in the place where you really do something about it, like asking again.",
      "walk": "use std::num::ParseIntError;\n\nfn twice(text: &str) -> Result<i32, ParseIntError> {\n    let n: i32 = text.parse()?;\n    Ok(n * 2)\n}\n\nfn main() {\n    println!(\"{:?}\", twice(\"6\"));\n    println!(\"{}\", twice(\"six\").is_err());\n}",
      "short": "`let n: i32 = text.parse()?;` gives you the number, or leaves the function with the problem.",
      "trace": [
       [
        9,
        [
         [
          "in",
          "main"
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
          "twice"
         ],
         [
          "text",
          "\"6\""
         ]
        ],
        "",
        ""
       ],
       [
        4,
        [
         [
          "in",
          "twice"
         ],
         [
          "text",
          "\"6\""
         ],
         [
          "n",
          "6"
         ]
        ],
        "",
        "It worked, so ? hands us the 6."
       ],
       [
        5,
        [
         [
          "in",
          "twice"
         ],
         [
          "text",
          "\"6\""
         ],
         [
          "n",
          "6"
         ],
         [
          "gives back",
          "Ok(12)"
         ]
        ],
        "",
        ""
       ],
       [
        9,
        [
         [
          "in",
          "main"
         ]
        ],
        "Ok(12)\n",
        ""
       ],
       [
        3,
        [
         [
          "in",
          "twice"
         ],
         [
          "text",
          "\"six\""
         ]
        ],
        "",
        ""
       ],
       [
        4,
        [
         [
          "in",
          "twice"
         ],
         [
          "text",
          "\"six\""
         ],
         [
          "gives back",
          "Err"
         ]
        ],
        "",
        "It went wrong. ? leaves the function here, so line 5 never runs."
       ],
       [
        10,
        [
         [
          "in",
          "main"
         ]
        ],
        "true\n",
        "is_err() asks if it's an Err."
       ]
      ],
      "ask": [
       "what does ? do",
       "what does ? do",
       "question mark"
      ]
     },
     {
      "kind": "learn",
      "title": "Make your own Result",
      "text": "An oven set to 300 degrees is a perfectly good number, but a bad idea. `.parse()` can't know that. Only you know the rules of your program, so sometimes you have to say no yourself, and say why.\n\nYour own function can say what went wrong, in your own words. `Result<i32, String>` means \"a whole number, or some text about the problem\".\n\n- `Ok(n)` when all is well\n- `Err(\"too hot\".to_string())` when it isn't. The text has to be a String\n\nAn arm of a `match` can hold a whole `{ }` block, and there can be an `if` in it.\n\n**Use it when** the reason matters to someone: \"too hot\" and \"not a number\" need different answers. **If there's only one way to fail**, like not finding something, an Option is enough.",
      "walk": "fn oven(typed: &str) -> Result<i32, String> {\n    match typed.parse::<i32>() {\n        Ok(n) => {\n            if n > 250 {\n                Err(\"too hot\".to_string())\n            } else {\n                Ok(n)\n            }\n        }\n        Err(_) => Err(\"no idea\".to_string()),\n    }\n}\n\nfn main() {\n    match oven(\"300\") {\n        Ok(n) => println!(\"Set to {n}\"),\n        Err(why) => println!(\"No: {why}\"),\n    }\n}",
      "short": "Give back `Ok(value)` or `Err(\"what went wrong\".to_string())`.",
      "trace": [
       [
        15,
        [
         [
          "in",
          "main"
         ]
        ],
        "",
        ""
       ],
       [
        1,
        [
         [
          "in",
          "oven"
         ],
         [
          "typed",
          "\"300\""
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "in",
          "oven"
         ],
         [
          "typed",
          "\"300\""
         ]
        ],
        "",
        "parse gives Ok(300)."
       ],
       [
        3,
        [
         [
          "in",
          "oven"
         ],
         [
          "typed",
          "\"300\""
         ],
         [
          "n",
          "300"
         ]
        ],
        "",
        "This arm has a whole block."
       ],
       [
        4,
        [
         [
          "in",
          "oven"
         ],
         [
          "typed",
          "\"300\""
         ],
         [
          "n",
          "300"
         ]
        ],
        "",
        "It's a number, but is it more than 250? Yes."
       ],
       [
        5,
        [
         [
          "in",
          "oven"
         ],
         [
          "typed",
          "\"300\""
         ],
         [
          "n",
          "300"
         ],
         [
          "gives back",
          "Err(\"too hot\")"
         ]
        ],
        "",
        "Our own words about the problem."
       ],
       [
        17,
        [
         [
          "in",
          "main"
         ],
         [
          "why",
          "\"too hot\""
         ]
        ],
        "No: too hot\n",
        "The second arm fits, and why is the text inside."
       ]
      ],
      "ask": [
       "return an error"
      ]
     }
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "",
     "code": "fn main() {\n    let n: i32 = \"4x\".parse().unwrap_or(-1);\n    println!(\"{n}\");\n}\n",
     "options": [
      "4",
      "4x",
      "-1",
      "Error"
     ],
     "why": "`4x` isn't a number, so `parse` gives an Err and `unwrap_or` uses -1.",
     "answer": 2
    }
   },
   {
    "id": "traits",
    "title": "Traits",
    "glyph": "trait Speak { }",
    "blurb": "A promise that types can make",
    "steps": [
     {
      "kind": "code",
      "title": "Add a cat",
      "id": "traits-1",
      "text": "Make a struct `Cat` that keeps the `Speak` promise with `Meow`, and call `talk` with one.",
      "code": "trait Speak {\n    fn sound(&self) -> String;\n}\n\nstruct Dog;\n\nimpl Speak for Dog {\n    fn sound(&self) -> String {\n        \"Woof\".to_string()\n    }\n}\n\nfn talk(thing: &impl Speak) {\n    println!(\"{}!\", thing.sound());\n}\n\nfn main() {\n    talk(&Dog);\n}\n",
      "check": "const x = test('println!(\"{} {}\", Dog.sound(), Cat {}.sound());', 'struct Cat; with impl Speak for Cat');\nneed(/^woof!? meow!?$/i.test(x.lines[0]), `A Dog says Woof and a Cat says Meow. I got ${x.lines[0]}.`);\nneed(lines.some(l => /^meow!*$/i.test(l)), 'Your Cat works. Now call talk with one in main.');",
      "solution": "trait Speak {\n    fn sound(&self) -> String;\n}\n\nstruct Dog;\nstruct Cat;\n\nimpl Speak for Dog {\n    fn sound(&self) -> String {\n        \"Woof\".to_string()\n    }\n}\n\nimpl Speak for Cat {\n    fn sound(&self) -> String {\n        \"Meow\".to_string()\n    }\n}\n\nfn talk(thing: &impl Speak) {\n    println!(\"{}!\", thing.sound());\n}\n\nfn main() {\n    talk(&Dog);\n    talk(&Cat);\n}",
      "hints": [
       "Copy the two Dog parts, `struct Dog;` and the whole `impl`, and change them."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: any shape",
      "id": "traits-2",
      "text": "Two shapes, one promise. Finish the program so that both `Square` and `Rect` have an `area`, and `describe` works for either.\n\nIt should print `Area 16` and `Area 15`.",
      "code": "trait Shape {\n    fn area(&self) -> i32;\n}\n\nstruct Square {\n    side: i32,\n}\n\nstruct Rect {\n    width: i32,\n    height: i32,\n}\n\nfn describe(shape: &impl Shape) {\n    println!(\"Area {}\", shape.area());\n}\n\nfn main() {\n    describe(&Square { side: 4 });\n    describe(&Rect { width: 3, height: 5 });\n}\n",
      "check": "need(lines.includes('Area 16') && lines.includes('Area 15'), `I want Area 16 and Area 15. You printed: ${lines.join(' / ')}`);\nconst x = test('println!(\"{} {}\", Square { side: 7 }.area(), Rect { width: 2, height: 9 }.area());', 'area(&self) -> i32 for Square and for Rect');\nneed(x.lines[0] === '49 18', `A square of side 7 has area 49, and a 2 by 9 rectangle has 18. I got ${x.lines[0]}.`);",
      "solution": "trait Shape {\n    fn area(&self) -> i32;\n}\n\nstruct Square {\n    side: i32,\n}\n\nstruct Rect {\n    width: i32,\n    height: i32,\n}\n\nimpl Shape for Square {\n    fn area(&self) -> i32 {\n        self.side * self.side\n    }\n}\n\nimpl Shape for Rect {\n    fn area(&self) -> i32 {\n        self.width * self.height\n    }\n}\n\nfn describe(shape: &impl Shape) {\n    println!(\"Area {}\", shape.area());\n}\n\nfn main() {\n    describe(&Square { side: 4 });\n    describe(&Rect { width: 3, height: 5 });\n}",
      "hints": [
       "You need two blocks: `impl Shape for Square { ... }` and `impl Shape for Rect { ... }`.",
       "Inside, `self.side` is the square's side."
      ]
     }
    ],
    "flow": [
     "L1",
     "L2",
     1,
     2
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "A shared promise",
      "text": "Your game has dogs, robots and doors, and all of them can make a sound. If each has its own name for it, like `bark`, `beep` and `creak`, the rest of the game has to know them all.\n\nSo agree on one name. A `trait` is a list of things a type **promises** it can do.\n\n- `trait Speak { fn sound(&self) -> String; }` lists what's promised. There's only a `;` where the code would be\n- `impl Speak for Dog { ... }` keeps the promise, in the Dog's own way\n\nA struct doesn't need any fields. `struct Dog;` with a semicolon is fine.\n\n**Use it when** different types should be used in the same way. Real robots do this too: a `Sensor` trait can let the same program work with a sonar or a laser. **Don't bother** when you only have one type. A plain method is enough.",
      "walk": "trait Speak {\n    fn sound(&self) -> String;\n}\n\nstruct Dog;\n\nimpl Speak for Dog {\n    fn sound(&self) -> String {\n        \"Woof\".to_string()\n    }\n}\n\nstruct Robot {\n    id: i32,\n}\n\nimpl Speak for Robot {\n    fn sound(&self) -> String {\n        format!(\"Beep {}\", self.id)\n    }\n}\n\nfn main() {\n    println!(\"{}\", Dog.sound());\n    println!(\"{}\", Robot { id: 7 }.sound());\n}",
      "short": "A `trait` lists methods. `impl Trait for Type { }` writes them for one type.",
      "trace": [
       [
        24,
        [
         [
          "in",
          "main"
         ]
        ],
        "",
        ""
       ],
       [
        8,
        [
         [
          "in",
          "Dog's sound"
         ]
        ],
        "",
        "Rust picks the Dog's version."
       ],
       [
        9,
        [
         [
          "in",
          "Dog's sound"
         ],
         [
          "gives back",
          "\"Woof\""
         ]
        ],
        "",
        ""
       ],
       [
        24,
        [
         [
          "in",
          "main"
         ]
        ],
        "Woof\n",
        ""
       ],
       [
        18,
        [
         [
          "in",
          "Robot's sound"
         ],
         [
          "self.id",
          "7"
         ]
        ],
        "",
        "This time it's the Robot's version, and it can use the Robot's fields."
       ],
       [
        19,
        [
         [
          "in",
          "Robot's sound"
         ],
         [
          "self.id",
          "7"
         ],
         [
          "gives back",
          "\"Beep 7\""
         ]
        ],
        "",
        ""
       ],
       [
        25,
        [
         [
          "in",
          "main"
         ]
        ],
        "Beep 7\n",
        ""
       ]
      ],
      "ask": [
       "what is a trait",
       "interface",
       "impl for",
       "inheritance in rust"
      ]
     },
     {
      "kind": "learn",
      "title": "Anything that keeps the promise",
      "text": "Say you want to print a line about each vehicle. Without traits you'd write `check_bike`, `check_car` and `check_truck`, all with the same code inside. With every new vehicle you'd write one more.\n\nWith a trait, one function can ask for \"anything that has wheels\". Write the type as `&impl Wheels`. It doesn't care whether it gets a Bike or a Truck. It only knows that `.count()` will work.\n\nThat's the point of traits: write the function once, and use it for types that don't even exist yet.\n\nYou've used a trait already. `#[derive(Debug)]` keeps the promise that `{:?}` needs.",
      "walk": "trait Wheels {\n    fn count(&self) -> i32;\n}\n\nstruct Bike;\n\nimpl Wheels for Bike {\n    fn count(&self) -> i32 {\n        2\n    }\n}\n\nfn check(thing: &impl Wheels) {\n    println!(\"{} wheels\", thing.count());\n}\n\nfn main() {\n    check(&Bike);\n}",
      "short": "`fn f(thing: &impl Trait)` accepts any type that keeps the promise.",
      "trace": [
       [
        18,
        [
         [
          "in",
          "main"
         ]
        ],
        "",
        "Call check with a Bike."
       ],
       [
        13,
        [
         [
          "in",
          "check"
         ],
         [
          "thing",
          "& to a Bike"
         ]
        ],
        "",
        "A Bike keeps the Wheels promise, so it's allowed in."
       ],
       [
        9,
        [
         [
          "in",
          "Bike's count"
         ],
         [
          "gives back",
          "2"
         ]
        ],
        "",
        ""
       ],
       [
        14,
        [
         [
          "in",
          "check"
         ],
         [
          "thing",
          "& to a Bike"
         ]
        ],
        "2 wheels\n",
        "A Car would work here too, as soon as it keeps the promise."
       ]
      ],
      "ask": [
       "generic",
       "any type",
       "impl trait"
      ]
     }
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "",
     "code": "trait Area {\n    fn area(&self) -> i32;\n}\n\nstruct Square {\n    side: i32,\n}\n\nimpl Area for Square {\n    fn area(&self) -> i32 {\n        self.side * self.side\n    }\n}\n\nfn main() {\n    println!(\"{}\", Square { side: 5 }.area());\n}\n",
     "options": [
      "5",
      "10",
      "25",
      "Error"
     ],
     "why": "Square keeps the promise with side times side, and 5 × 5 is 25.",
     "answer": 2
    }
   }
  ]
 },
 {
  "id": "robots",
  "title": "Robot lab",
  "blurb": "Drive a robot on screen with real Rust. Many real robots run Rust too.",
  "topics": [
   {
    "id": "drive",
    "title": "Drive",
    "glyph": "robot::forward(3)",
    "blurb": "Steer the robot to the flag",
    "steps": [
     {
      "kind": "code",
      "title": "First drive",
      "id": "drive-1",
      "text": "Run it. Then get the robot to the flag.",
      "world": "#########\n#>.....G#\n#########",
      "code": "fn main() {\n    robot::forward(3);\n}\n",
      "check": "need(world.atGoal, 'Not at the flag yet. Count the squares.');",
      "solution": "fn main() {\n    robot::forward(6);\n}",
      "hints": [
       "The flag is 6 squares from the start."
      ]
     },
     {
      "kind": "code",
      "title": "Corners",
      "id": "drive-2",
      "text": "It turns from the **robot's** point of view, not yours.",
      "world": "#######\n#>....#\n#####.#\n#.....#\n#.#####\n#....G#\n#######",
      "code": "fn main() {\n    robot::forward(4);\n    robot::right();\n    robot::forward(2);\n}\n",
      "check": "need(world.atGoal, 'Keep going until it reaches the flag.');",
      "solution": "fn main() {\n    robot::forward(4);\n    robot::right();\n    robot::forward(2);\n    robot::right();\n    robot::forward(4);\n    robot::left();\n    robot::forward(2);\n    robot::left();\n    robot::forward(4);\n}",
      "hints": [
       "After going down 2, the robot faces down the screen. To go left on the screen, which way does it turn?",
       "It's right, forward 4, then left, forward 2, left, forward 4."
      ]
     },
     {
      "kind": "arrange",
      "title": "Round the block",
      "id": "drive-3",
      "text": "Put the lines in order so that the robot drives round the block and picks up all three bolts. One line isn't needed.",
      "world": "#######\n#>...*#\n#.###.#\n#.###.#\n#.###.#\n#*...*#\n#######",
      "code": "fn main() {\n    for _side in 0..3 {\n        robot::forward(4);\n        robot::pick_up();\n        robot::right();\n    }\n}\n",
      "extra": "        robot::left();",
      "check": "need(world.boltsLeft === 0, `There are ${world.boltsLeft} bolts left.`);"
     },
     {
      "kind": "code",
      "title": "The staircase",
      "id": "drive-4",
      "text": "This path repeats. Use a loop so that `robot::forward` appears no more than **twice** in your program.",
      "world": "#######\n#>.####\n##..###\n###..##\n####..#\n#####G#\n#######",
      "code": "fn main() {\n    robot::forward(1);\n    robot::right();\n    robot::forward(1);\n    robot::left();\n}\n",
      "check": "need(world.atGoal, 'Not at the flag yet.');\nneed((bare.match(/\\bforward\\b/g) || []).length <= 2, 'It gets there. Can you do it with a loop, so that forward is written only twice?');",
      "solution": "fn main() {\n    for _ in 0..4 {\n        robot::forward(1);\n        robot::right();\n        robot::forward(1);\n        robot::left();\n    }\n}",
      "hints": [
       "Those 4 lines happen again and again. How many times?"
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: your own moves",
      "id": "drive-5",
      "text": "Collect all the bolts, then stop on the flag. Write a function for the part that repeats, and call it.",
      "world": "###########\n#>.*.*.*.##\n########.##\n##.*.*.*.##\n##.########\n##.*.*.*.G#\n###########",
      "code": "fn collect_row() {\n    robot::forward(2);\n    robot::pick_up();\n}\n\nfn main() {\n    collect_row();\n}\n",
      "check": "need(world.boltsLeft === 0, `There are ${world.boltsLeft} bolts left.`);\nneed(world.atGoal, 'All bolts collected! Now stop on the flag.');\nneed((bare.match(/\\bfn\\b/g) || []).length > 1, 'Use a function for the part that repeats.');",
      "solution": "fn collect_row(gap: i32) {\n    robot::forward(gap);\n    robot::pick_up();\n    robot::forward(2);\n    robot::pick_up();\n    robot::forward(2);\n    robot::pick_up();\n    robot::forward(1);\n}\n\nfn main() {\n    collect_row(2);\n    robot::right();\n    robot::forward(2);\n    robot::right();\n    collect_row(1);\n    robot::left();\n    robot::forward(2);\n    robot::left();\n    collect_row(1);\n    robot::forward(1);\n}",
      "hints": [
       "The bolts are 2 squares apart on every row. The first row starts 2 squares before its first bolt.",
       "A row is 3 times (forward 2, pick up). After row one, go forward 1, right, forward 2, right to face the next row. Then the first bolt is only 1 square away.",
       "Give your function a number for the first gap: `fn collect_row(gap: i32) {`."
      ]
     }
    ],
    "flow": [
     "L1",
     1,
     2,
     "L2",
     3,
     4,
     "L3",
     5
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "Talking to the robot",
      "text": "You can't see a mistake in a list of numbers very easily. You can see a robot driving into a wall. It's also how real robots are programmed: someone wrote functions that turn the motors, and you call them by name.\n\nThis kit gives you a `robot` module with functions that drive the robot on screen. Two colons mean \"inside\": `robot::forward` is the function `forward` inside `robot`.\n\n- `robot::forward(3)` drives 3 squares, and `robot::back(1)` reverses\n- `robot::left()` and `robot::right()` turn on the spot\n\nLeft and right are from the **robot's** point of view. If it hits a wall, the program stops.",
      "walk": "fn main() {\n    for side in 1..=2 {\n        robot::forward(3);\n        robot::left();\n    }\n}",
      "short": "`robot::forward(n)`, `robot::back(n)`, `robot::left()` and `robot::right()`.",
      "trace": [
       [
        1,
        [
         [
          "robot faces",
          "right"
         ]
        ],
        "",
        "It starts facing right."
       ],
       [
        2,
        [
         [
          "side",
          "1"
         ],
         [
          "robot faces",
          "right"
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "side",
          "1"
         ],
         [
          "robot faces",
          "right"
         ]
        ],
        "",
        "It drives 3 squares."
       ],
       [
        4,
        [
         [
          "side",
          "1"
         ],
         [
          "robot faces",
          "up"
         ]
        ],
        "",
        "A left turn from facing right points it up the screen."
       ],
       [
        2,
        [
         [
          "side",
          "2"
         ],
         [
          "robot faces",
          "up"
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "side",
          "2"
         ],
         [
          "robot faces",
          "up"
         ]
        ],
        "",
        "So this time forward means up."
       ],
       [
        4,
        [
         [
          "side",
          "2"
         ],
         [
          "robot faces",
          "left"
         ]
        ],
        "",
        "Another left turn. Now it faces back the way it came."
       ]
      ],
      "ask": [
       "move the robot",
       "turn the robot",
       "how do I use the robot"
      ]
     },
     {
      "kind": "learn",
      "title": "Bolts, and moves that repeat",
      "text": "A robot that mows a lawn drives the same strip over and over. You wouldn't write down every strip. You'd describe one, and say how many.\n\nSome maps have bolts lying around. Drive **onto** a bolt, then call `robot::pick_up()`. If there's no bolt on that square, the program stops.\n\nWhen the same moves come back, put them in a loop. Write down one round first, and check that the robot is ready for the next round: it has to end up facing the right way.",
      "walk": "fn main() {\n    for _ in 0..2 {\n        robot::forward(2);\n        robot::left();\n        robot::forward(1);\n        robot::right();\n    }\n}",
      "short": "Find the part that repeats, make sure it ends ready for the next round, and put it in a loop.",
      "trace": [
       [
        2,
        [
         [
          "robot faces",
          "right"
         ]
        ],
        "",
        "Round one. The _ means that we don't need the number."
       ],
       [
        3,
        [
         [
          "robot faces",
          "right"
         ]
        ],
        "",
        "Two squares to the right."
       ],
       [
        4,
        [
         [
          "robot faces",
          "up"
         ]
        ],
        "",
        ""
       ],
       [
        5,
        [
         [
          "robot faces",
          "up"
         ]
        ],
        "",
        "One square up."
       ],
       [
        6,
        [
         [
          "robot faces",
          "right"
         ]
        ],
        "",
        "Facing right again, so it's ready for the next round."
       ],
       [
        2,
        [
         [
          "robot faces",
          "right"
         ]
        ],
        "",
        "Round two, just the same."
       ],
       [
        3,
        [
         [
          "robot faces",
          "right"
         ]
        ],
        "",
        ""
       ],
       [
        4,
        [
         [
          "robot faces",
          "up"
         ]
        ],
        "",
        ""
       ],
       [
        5,
        [
         [
          "robot faces",
          "up"
         ]
        ],
        "",
        ""
       ],
       [
        6,
        [
         [
          "robot faces",
          "right"
         ]
        ],
        "",
        ""
       ]
      ],
      "ask": [
       "pick up a bolt",
       "repeat robot moves"
      ]
     },
     {
      "kind": "learn",
      "title": "Teach the robot a move",
      "text": "`left, left` in the middle of a long program: what was that for? `turn_round()` tells you. A name saves the next reader from working it out, and that reader is often you.\n\nA function is a good home for moves that you need in several places. It can have no inputs at all, with empty brackets: `fn turn_round() { }`. Or it takes a number, so that each call can be a little different.",
      "walk": "fn turn_round() {\n    robot::left();\n    robot::left();\n}\n\nfn there_and_back(squares: i32) {\n    robot::forward(squares);\n    turn_round();\n    robot::forward(squares);\n}\n\nfn main() {\n    there_and_back(3);\n}",
      "short": "`fn my_move(squares: i32) { }` gives a name to a group of moves.",
      "trace": [
       [
        13,
        [
         [
          "in",
          "main"
         ],
         [
          "robot faces",
          "right"
         ]
        ],
        "",
        ""
       ],
       [
        6,
        [
         [
          "in",
          "there_and_back"
         ],
         [
          "squares",
          "3"
         ]
        ],
        "",
        "The 3 goes into squares."
       ],
       [
        7,
        [
         [
          "in",
          "there_and_back"
         ],
         [
          "squares",
          "3"
         ]
        ],
        "",
        ""
       ],
       [
        8,
        [
         [
          "in",
          "there_and_back"
         ],
         [
          "squares",
          "3"
         ]
        ],
        "",
        "A function can call another one."
       ],
       [
        2,
        [
         [
          "in",
          "turn_round"
         ],
         [
          "robot faces",
          "up"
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
          "turn_round"
         ],
         [
          "robot faces",
          "left"
         ]
        ],
        "",
        "Two lefts make it face the other way."
       ],
       [
        9,
        [
         [
          "in",
          "there_and_back"
         ],
         [
          "squares",
          "3"
         ]
        ],
        "",
        "It's back where it started."
       ]
      ],
      "ask": [
       "robot function"
      ]
     }
    ]
   },
   {
    "id": "sensors",
    "title": "Sensors",
    "glyph": "robot::distance()",
    "blurb": "Let the robot look before it moves",
    "steps": [
     {
      "kind": "code",
      "title": "How far is the wall?",
      "id": "sensors-1",
      "text": "Run it. Then turn again and measure the other two directions.",
      "world": "#########\n#...>...#\n#.......#\n#.......#\n#########",
      "code": "fn main() {\n    println!(\"Ahead: {}\", robot::distance());\n    robot::right();\n    println!(\"Down: {}\", robot::distance());\n}\n"
     },
     {
      "kind": "code",
      "title": "Stop at any wall",
      "id": "sensors-2",
      "text": "Use a `while` loop that drives until the wall is right in front. I'll test it in other corridors too.",
      "world": "#########\n#>.....G#\n#########",
      "code": "fn main() {\n    robot::forward(1);\n}\n",
      "check": "need(world.atGoal, 'It should drive all the way to the wall.');\nfor (const m of ['####\\n#>G#\\n####', '############\\n#>........G#\\n############']) {\n  const w = runWorld(m);\n  need(!w.error && w.world?.atGoal, 'It works here, but not in a corridor with a different length.');\n}",
      "solution": "fn main() {\n    while robot::distance() > 0 {\n        robot::forward(1);\n    }\n}",
      "hints": [
       "While the distance is above 0, go forward 1."
      ]
     },
     {
      "kind": "code",
      "title": "Follow the colours",
      "id": "sensors-3",
      "text": "Here **red** means turn right and **blue** means turn left. Drive until you reach **green**. `!=` means \"not the same as\".",
      "world": "########\n#>...r##\n#####.##\n##b..r##\n##.#####\n##b...g#\n########",
      "code": "fn main() {\n    while robot::colour() != \"green\" {\n        robot::forward(1);\n    }\n}\n",
      "check": "need(world.colour === 'green', \"The robot hasn't reached the green square.\");\nconst w = runWorld('######\\n#>.r##\\n###.##\\n###bg#\\n######');\nneed(!w.error && w.world?.colour === 'green', 'It works here, but not on another coloured track.');",
      "solution": "fn main() {\n    while robot::colour() != \"green\" {\n        robot::forward(1);\n        match robot::colour() {\n            \"red\" => robot::right(),\n            \"blue\" => robot::left(),\n            _ => {}\n        }\n    }\n}",
      "hints": [
       "After each move, look at the colour and turn if you need to.",
       "`match robot::colour() { \"red\" => robot::right(), \"blue\" => robot::left(), _ => {} }`. The `{}` means \"do nothing\"."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: unknown corridor",
      "id": "sensors-4",
      "text": "The corridor bends, and you don't know which way. Get to the flag in **any** corridor like this.",
      "world": "########\n#>...###\n####.###\n####...#\n######.#\n#G.....#\n########",
      "code": "fn main() {\n    while !robot::at_goal() {\n        if robot::distance() > 0 {\n            robot::forward(1);\n        }\n    }\n}\n",
      "check": "need(world.atGoal, 'Not at the flag yet.');\nfor (const m of ['######\\n###G##\\n###.##\\n#>..##\\n######', '#######\\n#...###\\n#.#.###\\n#G#.###\\n###.###\\n###^###\\n#######']) {\n  const w = runWorld(m);\n  need(!w.error && w.world?.atGoal, 'It works here, but got stuck in a different corridor.');\n}",
      "solution": "fn main() {\n    while !robot::at_goal() {\n        if robot::distance() > 0 {\n            robot::forward(1);\n        } else {\n            robot::left();\n            if robot::distance() == 0 {\n                robot::right();\n                robot::right();\n            }\n        }\n    }\n}",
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
     "L2",
     3,
     "L3",
     4
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "Ask, then act",
      "text": "Suppose you program `forward(5)`, and then somebody moves a chair. A robot with a fixed plan drives into it. A robot vacuum works in every home, because it doesn't need to know the room before it starts.\n\nSuch robots measure, decide, move a little, and measure again. That's called a sense and act loop.\n\n- `robot::distance()` is how many clear squares are ahead. 0 means there's a wall right in front\n- `robot::colour()` is the colour of the floor: `\"red\"`, `\"blue\"`, `\"green\"` or `\"none\"`\n- `robot::at_goal()` is true on the flag\n- `robot::on_bolt()` is true on a bolt\n\n**A fixed plan is fine** when nothing ever changes, like a machine that always puts the same lid on the same jar.",
      "walk": "fn main() {\n    while robot::distance() > 7 {\n        robot::forward(1);\n    }\n    println!(\"Stopped\");\n}",
      "short": "Measure, decide, move a little, measure again.",
      "trace": [
       [
        2,
        [
         [
          "distance",
          "9"
         ]
        ],
        "",
        "Measure. 9 is more than 7, so go in."
       ],
       [
        3,
        [
         [
          "distance",
          "8"
         ]
        ],
        "",
        "Drive one square. The wall is closer now."
       ],
       [
        2,
        [
         [
          "distance",
          "8"
         ]
        ],
        "",
        "Measure again. 8 is still more than 7."
       ],
       [
        3,
        [
         [
          "distance",
          "7"
         ]
        ],
        "",
        "One more square."
       ],
       [
        2,
        [
         [
          "distance",
          "7"
         ]
        ],
        "",
        "7 isn't more than 7, so the loop ends."
       ],
       [
        5,
        [
         [
          "distance",
          "7"
         ]
        ],
        "Stopped\n",
        ""
       ]
      ],
      "ask": [
       "stop before the wall",
       "robot crashes",
       "sensor",
       "distance",
       "robot bumps into the wall"
      ]
     },
     {
      "kind": "learn",
      "title": "Choose by colour",
      "text": "In some warehouses, robots follow marks on the floor. The marks tell them where to turn. If someone wants a different route, they change the marks, not the program.\n\nYour robot can do that too. `robot::colour()` gives you text, and `match` can choose by text.\n\nIf you only want to **do** something for a few colours, the other colours still need an arm. `_ => {}` is for \"anything else\", and the empty brackets mean \"do nothing\".",
      "walk": "fn main() {\n    for floor in [\"red\", \"none\", \"blue\"] {\n        match floor {\n            \"red\" => println!(\"right\"),\n            \"blue\" => println!(\"left\"),\n            _ => {}\n        }\n    }\n}",
      "short": "`match robot::colour() { \"red\" => ..., _ => {} }`. The `{}` does nothing.",
      "trace": [
       [
        2,
        [
         [
          "floor",
          "\"red\""
         ]
        ],
        "",
        ""
       ],
       [
        4,
        [
         [
          "floor",
          "\"red\""
         ]
        ],
        "right\n",
        ""
       ],
       [
        2,
        [
         [
          "floor",
          "\"none\""
         ]
        ],
        "",
        ""
       ],
       [
        6,
        [
         [
          "floor",
          "\"none\""
         ]
        ],
        "",
        "Neither red nor blue, so do nothing."
       ],
       [
        2,
        [
         [
          "floor",
          "\"blue\""
         ]
        ],
        "",
        ""
       ],
       [
        5,
        [
         [
          "floor",
          "\"blue\""
         ]
        ],
        "left\n",
        ""
       ]
      ],
      "ask": [
       "colour",
       "follow colours"
      ]
     },
     {
      "kind": "learn",
      "title": "Look before you choose",
      "text": "At a crossing you look left and right before you go. Your robot has only one sensor, and it points forward. Many cheap robots are like that, so they turn to look.\n\nTo find out if the left is open, turn left and measure. If it's blocked, turn back.\n\nFrom facing left, one right points it ahead again, and a second right points it to the other side.",
      "walk": "fn main() {\n    robot::left();\n    println!(\"Left: {}\", robot::distance());\n    robot::right();\n    robot::right();\n    println!(\"Right: {}\", robot::distance());\n}",
      "short": "Turn, measure, and turn back if it's blocked.",
      "trace": [
       [
        1,
        [
         [
          "robot faces",
          "right"
         ]
        ],
        "",
        "In an empty room."
       ],
       [
        2,
        [
         [
          "robot faces",
          "up"
         ]
        ],
        "",
        "Its left is up the screen."
       ],
       [
        3,
        [
         [
          "robot faces",
          "up"
         ]
        ],
        "Left: 3\n",
        ""
       ],
       [
        4,
        [
         [
          "robot faces",
          "right"
         ]
        ],
        "",
        "One right, and it faces ahead again."
       ],
       [
        5,
        [
         [
          "robot faces",
          "down"
         ]
        ],
        "",
        "Another right, and it looks to the other side."
       ],
       [
        6,
        [
         [
          "robot faces",
          "down"
         ]
        ],
        "Right: 1\n",
        ""
       ]
      ],
      "ask": [
       "look both ways",
       "robot is stuck"
      ]
     }
    ]
   },
   {
    "id": "maze",
    "title": "Maze solver",
    "glyph": "right-hand rule",
    "blurb": "Get out of mazes nobody has mapped",
    "steps": [
     {
      "kind": "code",
      "title": "Look around",
      "id": "maze-1",
      "text": "Finish `look`, so that it measures ahead, left and right. The robot must end up facing the way it started.",
      "world": "#######\n#..#..#\n#..>..#\n#.....#\n#.....#\n#######",
      "code": "#[derive(Debug)]\nstruct View {\n    ahead: i32,\n    left: i32,\n    right: i32,\n}\n\nfn look() -> View {\n    let ahead = robot::distance();\n    View { ahead, left: 0, right: 0 }\n}\n\nfn main() {\n    println!(\"{:?}\", look());\n}\n",
      "check": "const go = m => test('let v = look(); println!(\"{} {} {}\", v.ahead, v.left, v.right);', 'look() -> View', {world: m});\nlet x = go('#######\\n#..#..#\\n#..>..#\\n#.....#\\n#.....#\\n#######');\nneed(x.lines[0] === '2 0 2', `I want ahead 2, left 0, right 2. I got ${x.lines[0]}.`);\nneed(x.world.facing === 'east', 'The robot should end up facing the way it started.');\nx = go('#####\\n#...#\\n#...#\\n#>..#\\n#####');\nneed(x.lines[0] === '2 2 0', 'It works here, but not in another room.');",
      "solution": "#[derive(Debug)]\nstruct View {\n    ahead: i32,\n    left: i32,\n    right: i32,\n}\n\nfn look() -> View {\n    let ahead = robot::distance();\n    robot::left();\n    let left = robot::distance();\n    robot::right();\n    robot::right();\n    let right = robot::distance();\n    robot::left();\n    View { ahead, left, right }\n}\n\nfn main() {\n    println!(\"{:?}\", look());\n}",
      "hints": [
       "Turn left and measure. Then two rights to face the other side, measure, and turn back.",
       "`View { ahead, left, right }` is short for `View { ahead: ahead, left: left, right: right }`."
      ]
     },
     {
      "kind": "code",
      "title": "The right-hand rule",
      "id": "maze-2",
      "text": "The first rule is written already. `right_is_open` turns to feel for the wall, and turns back. Add the other two rules.",
      "world": "#########\n#>..#...#\n###.#.#.#\n#...#.#.#\n#.###.#.#\n#.....#G#\n#########",
      "code": "fn right_is_open() -> bool {\n    robot::right();\n    let open = robot::distance() > 0;\n    robot::left();\n    open\n}\n\nfn main() {\n    while !robot::at_goal() {\n        if right_is_open() {\n            robot::right();\n            robot::forward(1);\n        }\n    }\n}\n",
      "check": "need(world.atGoal, 'Not out of the maze yet.');\nconst w = runWorld('#######\\n#>..#.#\\n###...#\\n#...#.#\\n#.###.#\\n#....G#\\n#######');\nneed(!w.error && w.world?.atGoal, 'It solved this maze, but not my secret one.');",
      "solution": "fn right_is_open() -> bool {\n    robot::right();\n    let open = robot::distance() > 0;\n    robot::left();\n    open\n}\n\nfn main() {\n    while !robot::at_goal() {\n        if right_is_open() {\n            robot::right();\n            robot::forward(1);\n        } else if robot::distance() > 0 {\n            robot::forward(1);\n        } else {\n            robot::left();\n        }\n    }\n}",
      "hints": [
       "You need an `else if` and an `else`, one for each of the other two rules."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: count the steps",
      "id": "maze-3",
      "text": "Solve this maze, and when you arrive print how many squares you moved, like `Moved 12 squares`.\n\nBring your code from the last step.",
      "carry": true,
      "world": "###########\n#>....#...#\n#.###.#.#.#\n#.#.....#.#\n#.#.###.#.#\n#...#...#G#\n###########",
      "check": "need(world.atGoal, 'Not out of the maze yet.');\nconst end = r => numbers(r.lines.slice(-3).join(' '));\nneed(end({lines}).includes(world.moves), `The robot really moved ${world.moves} squares. Print that number at the end.`);\nconst w = runWorld('#######\\n#>..#.#\\n###...#\\n#...#.#\\n#.###.#\\n#....G#\\n#######');\nneed(!w.error && w.world?.atGoal && end(w).includes(w.world.moves), 'It works in this maze, but the count was wrong in another one.');",
      "solution": "fn right_is_open() -> bool {\n    robot::right();\n    let open = robot::distance() > 0;\n    robot::left();\n    open\n}\n\nfn main() {\n    let mut moves = 0;\n    while !robot::at_goal() {\n        if right_is_open() {\n            robot::right();\n            robot::forward(1);\n            moves += 1;\n        } else if robot::distance() > 0 {\n            robot::forward(1);\n            moves += 1;\n        } else {\n            robot::left();\n        }\n    }\n    println!(\"Moved {moves} squares\");\n}",
      "hints": [
       "Keep a `let mut moves = 0;` in `main`, and add 1 whenever you call `forward(1)`."
      ],
      "code": "fn right_is_open() -> bool {\n    robot::right();\n    let open = robot::distance() > 0;\n    robot::left();\n    open\n}\n\nfn main() {\n    while !robot::at_goal() {\n        if right_is_open() {\n            robot::right();\n            robot::forward(1);\n        } else if robot::distance() > 0 {\n            robot::forward(1);\n        } else {\n            robot::left();\n        }\n    }\n}\n"
     }
    ],
    "flow": [
     "L1",
     1,
     "L2",
     2,
     3
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "Give back a whole report",
      "text": "Looking around takes several moves. If you need the result in three places, you don't want to do all that turning three times. Look once, keep the answers, and pass them round.\n\nYou could give back three numbers as a tuple. But then it's easy to mix up left and right. In a struct, each number has a name.\n\nWhen a variable has the same name as the field, you can write it once: `Report { left, right }` is short for `Report { left: left, right: right }`.\n\nAfter looking around, leave the robot facing the way it was. Then whoever called the function doesn't get a surprise.\n\n**Real robots send reports like this** all the time, with the battery level, the position and every sensor in one struct.",
      "walk": "#[derive(Debug)]\nstruct Report {\n    ahead: i32,\n    left: i32,\n}\n\nfn check() -> Report {\n    let ahead = robot::distance();\n    robot::left();\n    let left = robot::distance();\n    robot::right();\n    Report { ahead, left }\n}\n\nfn main() {\n    let r = check();\n    println!(\"{:?} {}\", r, r.left);\n}",
      "short": "Pack several answers into a struct. `Report { ahead, left }` uses variables with the same names.",
      "trace": [
       [
        16,
        [
         [
          "in",
          "main"
         ]
        ],
        "",
        "In an empty room."
       ],
       [
        8,
        [
         [
          "in",
          "check"
         ],
         [
          "ahead",
          "9"
         ]
        ],
        "",
        ""
       ],
       [
        9,
        [
         [
          "in",
          "check"
         ],
         [
          "ahead",
          "9"
         ]
        ],
        "",
        "Turn to look."
       ],
       [
        10,
        [
         [
          "in",
          "check"
         ],
         [
          "ahead",
          "9"
         ],
         [
          "left",
          "3"
         ]
        ],
        "",
        ""
       ],
       [
        11,
        [
         [
          "in",
          "check"
         ],
         [
          "ahead",
          "9"
         ],
         [
          "left",
          "3"
         ]
        ],
        "",
        "Turn back, as if nothing had happened."
       ],
       [
        12,
        [
         [
          "in",
          "check"
         ],
         [
          "ahead",
          "9"
         ],
         [
          "left",
          "3"
         ],
         [
          "gives back",
          "Report { ahead: 9, left: 3 }"
         ]
        ],
        "",
        "Both numbers in one value."
       ],
       [
        16,
        [
         [
          "in",
          "main"
         ],
         [
          "r",
          "Report { ahead: 9, left: 3 }"
         ]
        ],
        "",
        ""
       ],
       [
        17,
        [
         [
          "in",
          "main"
         ],
         [
          "r",
          "Report { ahead: 9, left: 3 }"
         ]
        ],
        "Report { ahead: 9, left: 3 } 3\n",
        ""
       ]
      ],
      "ask": [
       "look left and right",
       "return a struct"
      ]
     },
     {
      "kind": "learn",
      "title": "Keep your hand on the wall",
      "text": "You could write down the way through one maze, turn by turn. But that's no use in the next maze. A set of **rules** can work in mazes that nobody has shown you.\n\nIn many mazes you can always get out by keeping your right hand on the wall. At every square, try these in order:\n\n- if the right is open, turn right and go\n- if not, and ahead is open, go\n- if not, turn left\n\nA plan made of clear rules like that is called an algorithm.\n\n**It doesn't always work.** If the goal stands in the middle of a room, away from the walls you're following, you can go round for ever. It's simple, though, and it needs no map and no memory.",
      "walk": "fn choose(right_open: bool, ahead_open: bool) {\n    if right_open {\n        println!(\"turn right and go\");\n    } else if ahead_open {\n        println!(\"go\");\n    } else {\n        println!(\"turn left\");\n    }\n}\n\nfn main() {\n    choose(false, true);\n    choose(false, false);\n}",
      "short": "Right if you can, else ahead if you can, else turn left. Repeat.",
      "trace": [
       [
        12,
        [
         [
          "in",
          "main"
         ]
        ],
        "",
        ""
       ],
       [
        1,
        [
         [
          "in",
          "choose"
         ],
         [
          "right_open",
          "false"
         ],
         [
          "ahead_open",
          "true"
         ]
        ],
        "",
        "Wall on the right, open ahead."
       ],
       [
        2,
        [
         [
          "in",
          "choose"
         ],
         [
          "right_open",
          "false"
         ],
         [
          "ahead_open",
          "true"
         ]
        ],
        "",
        "Is the right open? No."
       ],
       [
        4,
        [
         [
          "in",
          "choose"
         ],
         [
          "right_open",
          "false"
         ],
         [
          "ahead_open",
          "true"
         ]
        ],
        "",
        "Is it open ahead? Yes."
       ],
       [
        5,
        [
         [
          "in",
          "choose"
         ],
         [
          "right_open",
          "false"
         ],
         [
          "ahead_open",
          "true"
         ]
        ],
        "go\n",
        ""
       ],
       [
        1,
        [
         [
          "in",
          "choose"
         ],
         [
          "right_open",
          "false"
         ],
         [
          "ahead_open",
          "false"
         ]
        ],
        "",
        "A corner. Both are blocked."
       ],
       [
        7,
        [
         [
          "in",
          "choose"
         ],
         [
          "right_open",
          "false"
         ],
         [
          "ahead_open",
          "false"
         ]
        ],
        "turn left\n",
        "After turning left, the robot asks again from there."
       ]
      ],
      "ask": [
       "solve a maze",
       "get out of a maze"
      ]
     }
    ]
   },
   {
    "id": "states",
    "title": "State machines",
    "glyph": "enum State { }",
    "blurb": "How real robots make up their minds",
    "steps": [
     {
      "kind": "code",
      "title": "Traffic light",
      "id": "states-1",
      "text": "Finish `next`, so that green goes to orange, orange to red, and red to green.",
      "code": "#[derive(Debug)]\nenum Light {\n    Green,\n    Orange,\n    Red,\n}\n\nfn next(light: Light) -> Light {\n    match light {\n        Light::Green => Light::Orange,\n        _ => Light::Green,\n    }\n}\n\nfn main() {\n    let mut light = Light::Green;\n    for _ in 0..4 {\n        println!(\"{:?}\", light);\n        light = next(light);\n    }\n}\n",
      "check": "const x = test('for l in [Light::Green, Light::Orange, Light::Red] { println!(\"{:?}\", next(l)); }', 'fn next(light: Light) -> Light');\n[['Green', 'Orange'], ['Orange', 'Red'], ['Red', 'Green']].forEach(([a, b], i) => need(x.lines[i] === b, `After ${a} comes ${b}, but I got ${x.lines[i]}.`));",
      "solution": "#[derive(Debug)]\nenum Light {\n    Green,\n    Orange,\n    Red,\n}\n\nfn next(light: Light) -> Light {\n    match light {\n        Light::Green => Light::Orange,\n        Light::Orange => Light::Red,\n        Light::Red => Light::Green,\n    }\n}\n\nfn main() {\n    let mut light = Light::Green;\n    for _ in 0..4 {\n        println!(\"{:?}\", light);\n        light = next(light);\n    }\n}",
      "hints": [
       "Write one arm for each colour, instead of `_`."
      ]
     },
     {
      "kind": "predict",
      "title": "Follow the states",
      "id": "states-2",
      "text": "",
      "code": "enum Door {\n    Open,\n    Closed,\n    Locked,\n}\n\nfn push(d: Door) -> Door {\n    match d {\n        Door::Closed => Door::Open,\n        other => other,\n    }\n}\n\nfn main() {\n    let d = push(push(Door::Closed));\n    match d {\n        Door::Open => println!(\"open\"),\n        Door::Closed => println!(\"closed\"),\n        Door::Locked => println!(\"locked\"),\n    }\n}\n",
      "options": [
       "closed",
       "open",
       "locked",
       "Error"
      ],
      "why": "The first push opens it. The second push hits the `other` arm, which gives back whatever it got, so it stays open.",
      "answer": 1
     },
     {
      "kind": "code",
      "title": "Final challenge: collector robot",
      "id": "states-3",
      "text": "The robot is always in one of three states:\n\n- `Search`: on a bolt, change to `Collect`. If not, and there's a wall ahead, change to `Turn`. If neither, drive forward 1 and keep searching\n- `Collect`: pick up the bolt, then `Search` again\n- `Turn`: turn right, then `Search` again\n\nIt should stop when it reaches the flag. Fill in the three arms.",
      "world": "#########\n#>..*..*#\n#.#####.#\n#G#####*#\n#.#####.#\n#..*....#\n#########",
      "code": "enum State {\n    Search,\n    Collect,\n    Turn,\n}\n\nfn main() {\n    let mut state = State::Search;\n\n    while !robot::at_goal() {\n        state = match state {\n            State::Search => {\n                robot::forward(1);\n                State::Search\n            }\n            State::Collect => State::Search,\n            State::Turn => State::Search,\n        };\n    }\n    println!(\"Finished\");\n}\n",
      "check": "need(world.atGoal, 'Not at the flag yet.');\nneed(world.boltsLeft === 0, `It reached the flag, but left ${world.boltsLeft} bolts behind.`);\nconst w = runWorld('######\\n#>.*.#\\n####*#\\n#G*..#\\n######');\nneed(!w.error && w.world?.atGoal && w.world.boltsLeft === 0, 'It works here, but not on another track.');",
      "solution": "enum State {\n    Search,\n    Collect,\n    Turn,\n}\n\nfn main() {\n    let mut state = State::Search;\n\n    while !robot::at_goal() {\n        state = match state {\n            State::Search => {\n                if robot::on_bolt() {\n                    State::Collect\n                } else if robot::distance() == 0 {\n                    State::Turn\n                } else {\n                    robot::forward(1);\n                    State::Search\n                }\n            }\n            State::Collect => {\n                robot::pick_up();\n                State::Search\n            }\n            State::Turn => {\n                robot::right();\n                State::Search\n            }\n        };\n    }\n    println!(\"Finished\");\n}",
      "hints": [
       "In `Search`, ask in this order: am I on a bolt? Is there a wall ahead? Only then drive.",
       "`robot::distance() == 0` means there's a wall right in front.",
       "`Search` can be: if on a bolt, `State::Collect`. Else if the distance is 0, `State::Turn`. Else drive 1 and stay in `State::Search`."
      ]
     }
    ],
    "flow": [
     "L1",
     1,
     "L2",
     2,
     "L3",
     3
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "Always in one state",
      "text": "You could describe a robot with a row of bools: `is_driving`, `is_charging`, `is_done`. But what if two of them are true at once? Driving while plugged in is a bug that a row of bools lets through.\n\nSo robots, traffic lights and game characters are often built as state machines. At any moment they're in exactly **one** state, and there are rules for moving to the next.\n\nAn `enum` is perfect for this. The robot can't be in a state that doesn't exist, and `match` makes sure that you have a plan for every one.\n\n`state = match state { ... }` looks at the old state and stores the new one.\n\n**Use it when** the right thing to do depends on what's going on now. A washing machine has filling, washing and spinning. **Don't bother** for a plain yes or no, like a lamp that's on or off. One bool does that.",
      "walk": "#[derive(Debug)]\nenum State {\n    Resting,\n    Driving,\n    Done,\n}\n\nfn main() {\n    let mut state = State::Resting;\n    for _ in 0..3 {\n        state = match state {\n            State::Resting => State::Driving,\n            State::Driving => State::Done,\n            State::Done => State::Done,\n        };\n        println!(\"{:?}\", state);\n    }\n}",
      "short": "Put the states in an `enum`, and use `match` to choose the next one.",
      "trace": [
       [
        9,
        [
         [
          "state",
          "Resting"
         ]
        ],
        "",
        "Start in one state."
       ],
       [
        12,
        [
         [
          "state",
          "Driving"
         ]
        ],
        "",
        "From Resting, the rule says Driving is next."
       ],
       [
        16,
        [
         [
          "state",
          "Driving"
         ]
        ],
        "Driving\n",
        ""
       ],
       [
        13,
        [
         [
          "state",
          "Done"
         ]
        ],
        "",
        "From Driving, Done is next."
       ],
       [
        16,
        [
         [
          "state",
          "Done"
         ]
        ],
        "Done\n",
        ""
       ],
       [
        14,
        [
         [
          "state",
          "Done"
         ]
        ],
        "",
        "Done stays Done."
       ],
       [
        16,
        [
         [
          "state",
          "Done"
         ]
        ],
        "Done\n",
        ""
       ]
      ],
      "ask": [
       "state machine",
       "traffic light"
      ]
     },
     {
      "kind": "learn",
      "title": "Catch all the rest, by name",
      "text": "A volume button goes up by 1, except at 10, where it stays. There's one special case, and for all the others you need the number itself.\n\n`_` fits anything, but throws it away. If you want to **use** what you caught, write a name instead. Any name works. People often write `other`.\n\nSo `other => other + 1` means \"whatever it was, give back one more\". And `other => other` gives it back as it is.",
      "walk": "fn louder(volume: i32) -> i32 {\n    match volume {\n        10 => 10,\n        other => other + 1,\n    }\n}\n\nfn main() {\n    println!(\"{} {}\", louder(10), louder(6));\n}",
      "short": "A name in a `match` arm catches anything, and you can use it.",
      "trace": [
       [
        8,
        [
         [
          "in",
          "main"
         ]
        ],
        "",
        ""
       ],
       [
        1,
        [
         [
          "in",
          "louder"
         ],
         [
          "volume",
          "10"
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
          "louder"
         ],
         [
          "volume",
          "10"
         ],
         [
          "gives back",
          "10"
         ]
        ],
        "",
        "Already at the top, so it stays."
       ],
       [
        1,
        [
         [
          "in",
          "louder"
         ],
         [
          "volume",
          "6"
         ]
        ],
        "",
        ""
       ],
       [
        4,
        [
         [
          "in",
          "louder"
         ],
         [
          "volume",
          "6"
         ],
         [
          "other",
          "6"
         ],
         [
          "gives back",
          "7"
         ]
        ],
        "",
        "Anything else is caught in other, so we can add 1 to it."
       ],
       [
        9,
        [
         [
          "in",
          "main"
         ]
        ],
        "10 7\n",
        ""
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "States that do things",
      "text": "Changing a word from `Go` to `Turn` doesn't move a robot. The states only become useful when each one also **does** something.\n\nSo each state does some work **and** picks the next state. Put both in a `{ }` block. The work comes first, with semicolons. The next state is the last line, without one.\n\nThere can be an `if` in a block too, to choose between several next states.\n\n**The good part:** when the robot turns at the wrong time, you know where to look. Everything about turning is in one arm.",
      "walk": "enum State {\n    Go,\n    Turn,\n}\n\nfn main() {\n    let mut state = State::Go;\n    for _ in 0..2 {\n        state = match state {\n            State::Go => {\n                robot::forward(2);\n                State::Turn\n            }\n            State::Turn => {\n                robot::right();\n                State::Go\n            }\n        };\n    }\n}",
      "short": "An arm can be `State::Go => { do things; State::Next }`. The last line is the next state.",
      "trace": [
       [
        7,
        [
         [
          "state",
          "Go"
         ],
         [
          "robot faces",
          "right"
         ]
        ],
        "",
        ""
       ],
       [
        11,
        [
         [
          "state",
          "Go"
         ],
         [
          "robot faces",
          "right"
         ]
        ],
        "",
        "In state Go, drive first."
       ],
       [
        12,
        [
         [
          "state",
          "Turn"
         ],
         [
          "robot faces",
          "right"
         ]
        ],
        "",
        "Then say which state is next."
       ],
       [
        15,
        [
         [
          "state",
          "Turn"
         ],
         [
          "robot faces",
          "down"
         ]
        ],
        "",
        "Second time round we're in state Turn."
       ],
       [
        16,
        [
         [
          "state",
          "Go"
         ],
         [
          "robot faces",
          "down"
         ]
        ],
        "",
        "And back to Go."
       ]
      ]
     }
    ]
   },
   {
    "id": "turtle",
    "title": "Turtle art",
    "glyph": "t.forward(50.0)",
    "blurb": "Draw shapes and patterns with code",
    "steps": [
     {
      "kind": "code",
      "title": "First lines",
      "id": "turtle-1",
      "text": "Run it. Then change the colour, and try `t.set_pen_size(6.0);`.",
      "code": "use turtle::Turtle;\n\nfn main() {\n    let mut t = Turtle::new();\n    t.set_pen_color(\"royalblue\");\n    t.forward(80.0);\n    t.left(90.0);\n    t.forward(40.0);\n}\n"
     },
     {
      "kind": "code",
      "title": "A square",
      "id": "turtle-2",
      "text": "Draw a square with sides of any length. Use a loop, so that you write each line only once.",
      "code": "use turtle::Turtle;\n\nfn main() {\n    let mut t = Turtle::new();\n    t.forward(80.0);\n    t.left(90.0);\n}\n",
      "check": "need(segments >= 4, `A square has 4 sides. You drew ${segments}.`);\nneed(closed, \"The shape isn't closed. The last side should end where the first one began.\");\nneed(headings.size === 4, 'Turn 90 degrees at each corner.');\nconst long = events.filter(e => e[0] === 'line').map(e => Math.hypot(e[3] - e[1], e[4] - e[2]));\nneed(long.every(l => Math.abs(l - long[0]) < 0.5), 'That has square corners, but in a square all 4 sides are the same length.');\nneed(has(/\\b(for|while|loop)\\b/), 'That works. Now do it with a loop.');",
      "solution": "use turtle::Turtle;\n\nfn main() {\n    let mut t = Turtle::new();\n    for _ in 0..4 {\n        t.forward(80.0);\n        t.left(90.0);\n    }\n}",
      "hints": [
       "The same two lines, 4 times: `for _ in 0..4 {`. The `_` means you don't need the number."
      ]
     },
     {
      "kind": "code",
      "title": "Any shape",
      "id": "turtle-3",
      "text": "Finish `polygon`, which draws a shape with any number of sides.",
      "code": "use turtle::Turtle;\n\nfn polygon(t: &mut Turtle, sides: i32) {\n    t.forward(40.0);\n}\n\nfn main() {\n    let mut t = Turtle::new();\n    polygon(&mut t, 6);\n}\n",
      "check": "for (const n of [6, 3, 5]) {\n  const x = test(`let mut t = Turtle::new(); polygon(&mut t, ${n});`, 'fn polygon(t: &mut Turtle, sides: i32)');\n  need(x.segments === n, `polygon with ${n} sides drew ${x.segments} lines.`);\n  need(x.closed, `polygon with ${n} sides didn't end where it started. Check the turn: 360 divided by the sides.`);\n}",
      "solution": "use turtle::Turtle;\n\nfn polygon(t: &mut Turtle, sides: i32) {\n    for _ in 0..sides {\n        t.forward(40.0);\n        t.left(360.0 / sides as f64);\n    }\n}\n\nfn main() {\n    let mut t = Turtle::new();\n    polygon(&mut t, 6);\n}",
      "hints": [
       "Each turn is 360 divided by the number of sides. `sides` is an `i32`, but `left` wants an `f64`.",
       "`t.left(360.0 / sides as f64);`"
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: a pattern",
      "id": "turtle-4",
      "text": "Make a pattern with at least 30 lines and at least 2 colours, using a loop **inside** a loop.\n\nOne idea: draw a square, turn a little, and draw it again, many times over.",
      "code": "use turtle::Turtle;\n\nfn main() {\n    let mut t = Turtle::new();\n    for i in 0..4 {\n        t.forward(80.0);\n        t.left(90.0);\n    }\n}\n",
      "check": "const lines2 = events.filter(e => e[0] === 'line');\nneed(lines2.length >= 30, `Your pattern has ${lines2.length} lines so far. Get to 30 or more.`);\nneed(new Set(lines2.map(e => e[5])).size >= 2, 'Use at least 2 colours.');\n// The code between the { } after each place that matches, to see what is inside what.\nconst blocks = re => [...bare.matchAll(re)].map(m => { let i = bare.indexOf('{', m.index), d = 0, j = i; do { d += (bare[j] === '{') - (bare[j] === '}'); j++; } while (d && j < bare.length); return [m[1], bare.slice(i, j)]; });\nconst loops = /\\b(for|while|loop)\\b/, own = blocks(/\\bfn\\s+(\\w+)/g).filter(([, b]) => loops.test(b)).map(([n]) => n);\nneed(blocks(/\\b(for|while|loop)\\b/g).some(([, b]) => loops.test(b) || own.some(n => b.includes(n + '('))), 'Use a loop inside another loop.');",
      "solution": "use turtle::Turtle;\n\nfn main() {\n    let mut t = Turtle::new();\n    for i in 0..12 {\n        if i % 2 == 0 {\n            t.set_pen_color(\"tomato\");\n        } else {\n            t.set_pen_color(\"royalblue\");\n        }\n        for _ in 0..4 {\n            t.forward(80.0);\n            t.left(90.0);\n        }\n        t.left(30.0);\n    }\n}",
      "hints": [
       "The outer loop can run 12 times. Inside it, draw a square with another loop, and then turn 30 degrees.",
       "To swap colours: `if i % 2 == 0 { t.set_pen_color(\"tomato\"); } else { t.set_pen_color(\"royalblue\"); }`"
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
     4
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "A pen that you drive",
      "text": "Text can tell you that your loop ran six times. A drawing shows you whether you got the corner right. You also see what a small change does, straight away.\n\nThe turtle is a pen that you drive. Bring it in with `use turtle::Turtle;` and make one with `Turtle::new()`. It draws a line wherever it goes.\n\nIt starts in the middle, facing right. All its numbers are `f64`, so write `50.0`, not `50`. It also needs `mut`, because moving changes it.\n\n- `t.forward(50.0)` and `t.backward(50.0)`\n- `t.left(90.0)` and `t.right(90.0)` turn by that many degrees\n- `t.set_pen_color(\"red\")`, `t.set_pen_size(4.0)`\n- `t.pen_up()`, `t.pen_down()`, `t.circle(40.0)`\n\n**The same idea in real life:** plotters, laser cutters and 3D printers also follow a list of small moves, like \"pen up, go there, pen down\".",
      "walk": "use turtle::Turtle;\n\nfn main() {\n    let mut t = Turtle::new();\n    t.forward(50.0);\n    t.left(90.0);\n    t.forward(20.0);\n}",
      "short": "`let mut t = Turtle::new();` then `t.forward(50.0)` and `t.left(90.0)`. Remember the `.0`.",
      "trace": [
       [
        4,
        [
         [
          "place",
          "0, 0"
         ],
         [
          "facing",
          "right"
         ]
        ],
        "",
        "A turtle in the middle of the page."
       ],
       [
        5,
        [
         [
          "place",
          "50, 0"
         ],
         [
          "facing",
          "right"
         ]
        ],
        "",
        "It draws a line 50 long."
       ],
       [
        6,
        [
         [
          "place",
          "50, 0"
         ],
         [
          "facing",
          "up"
         ]
        ],
        "",
        "A quarter turn to the left."
       ],
       [
        7,
        [
         [
          "place",
          "50, 20"
         ],
         [
          "facing",
          "up"
         ]
        ],
        "",
        "Now forward goes up the page."
       ]
      ],
      "ask": [
       "draw something",
       "draw a picture",
       "pen colour",
       "how do I use the turtle"
      ]
     },
     {
      "kind": "learn",
      "title": "Once round is 360",
      "text": "You could try out numbers until a shape closes, and do it again for each new shape. Or you can find the rule, and then one function draws them all, even one with 50 sides.\n\nHere's the rule. When a shape is finished, the turtle has turned all the way round once. That's 360 degrees. So each corner is 360 divided by the number of sides: 90 for a square, 120 for a triangle.\n\nThe turtle wants decimals, so a whole number of sides needs `as f64` in the sum.\n\nTo let a function draw, lend it the turtle with `&mut`, because moving changes it: `fn draw(t: &mut Turtle)`, called with `draw(&mut t)`.",
      "walk": "use turtle::Turtle;\n\nfn corner(t: &mut Turtle, sides: i32) {\n    let turn = 360.0 / sides as f64;\n    println!(\"Turn {turn}\");\n    t.forward(60.0);\n    t.left(turn);\n}\n\nfn main() {\n    let mut t = Turtle::new();\n    corner(&mut t, 3);\n}",
      "short": "Each turn is `360.0 / sides as f64`. Lend the turtle with `&mut t`.",
      "trace": [
       [
        11,
        [
         [
          "in",
          "main"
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
          "corner"
         ],
         [
          "t",
          "&mut to the turtle"
         ],
         [
          "sides",
          "3"
         ]
        ],
        "",
        "The turtle is lent, with permission to change."
       ],
       [
        4,
        [
         [
          "in",
          "corner"
         ],
         [
          "sides",
          "3"
         ],
         [
          "turn",
          "120"
         ]
        ],
        "",
        "360 shared between 3 corners."
       ],
       [
        5,
        [
         [
          "in",
          "corner"
         ],
         [
          "sides",
          "3"
         ],
         [
          "turn",
          "120"
         ]
        ],
        "Turn 120\n",
        ""
       ],
       [
        6,
        [
         [
          "in",
          "corner"
         ],
         [
          "sides",
          "3"
         ],
         [
          "turn",
          "120"
         ]
        ],
        "",
        "One side of the shape."
       ],
       [
        7,
        [
         [
          "in",
          "corner"
         ],
         [
          "sides",
          "3"
         ],
         [
          "turn",
          "120"
         ]
        ],
        "",
        "One corner. Do these two lines 3 times, and you have a triangle."
       ]
      ],
      "ask": [
       "draw a square",
       "draw a star",
       "angle",
       "draw a shape"
      ]
     },
     {
      "kind": "learn",
      "title": "A loop inside a loop",
      "text": "A cinema has rows, and each row has seats. A week has days, and each day has hours. To visit every seat, you go through all the seats of row 1, then all the seats of row 2, and so on. One loop can't easily do that.\n\nSo put a loop inside another loop. Then the inner one runs all the way through each time the outer one goes round once.\n\nThat's how patterns are made: the inner loop draws one shape, and the outer loop draws it again and again, turned a little each time.\n\nTo swap between two colours, ask if the outer number is even: `i % 2 == 0`.\n\n**Use it for** grids, tables, pixels in a picture, and patterns. **Watch the numbers:** 1,000 rounds inside 1,000 rounds is a million, and that takes time.",
      "walk": "fn main() {\n    for i in 0..2 {\n        let colour = if i % 2 == 0 { \"red\" } else { \"blue\" };\n        for side in 1..=2 {\n            println!(\"{colour} {side}\");\n        }\n    }\n}",
      "short": "The inner loop runs fully for each round of the outer loop.",
      "trace": [
       [
        2,
        [
         [
          "i",
          "0"
         ]
        ],
        "",
        "The outer loop starts."
       ],
       [
        3,
        [
         [
          "i",
          "0"
         ],
         [
          "colour",
          "\"red\""
         ]
        ],
        "",
        "0 is even."
       ],
       [
        4,
        [
         [
          "i",
          "0"
         ],
         [
          "colour",
          "\"red\""
         ],
         [
          "side",
          "1"
         ]
        ],
        "",
        "The inner loop starts."
       ],
       [
        5,
        [
         [
          "i",
          "0"
         ],
         [
          "colour",
          "\"red\""
         ],
         [
          "side",
          "1"
         ]
        ],
        "red 1\n",
        ""
       ],
       [
        4,
        [
         [
          "i",
          "0"
         ],
         [
          "colour",
          "\"red\""
         ],
         [
          "side",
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
          "i",
          "0"
         ],
         [
          "colour",
          "\"red\""
         ],
         [
          "side",
          "2"
         ]
        ],
        "red 2\n",
        "The inner loop is done. Back to the outer one."
       ],
       [
        2,
        [
         [
          "i",
          "1"
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "i",
          "1"
         ],
         [
          "colour",
          "\"blue\""
         ]
        ],
        "",
        "1 isn't even."
       ],
       [
        4,
        [
         [
          "i",
          "1"
         ],
         [
          "colour",
          "\"blue\""
         ],
         [
          "side",
          "1"
         ]
        ],
        "",
        "The inner loop starts all over."
       ],
       [
        5,
        [
         [
          "i",
          "1"
         ],
         [
          "colour",
          "\"blue\""
         ],
         [
          "side",
          "1"
         ]
        ],
        "blue 1\n",
        ""
       ],
       [
        4,
        [
         [
          "i",
          "1"
         ],
         [
          "colour",
          "\"blue\""
         ],
         [
          "side",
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
          "i",
          "1"
         ],
         [
          "colour",
          "\"blue\""
         ],
         [
          "side",
          "2"
         ]
        ],
        "blue 2\n",
        ""
       ]
      ],
      "ask": [
       "nested loop",
       "pattern",
       "grid"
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
      "title": "One guess",
      "id": "guess-1",
      "text": "`ask` is ready for you. It's the helper from the Input topic. The computer picks a number from 1 to 20. Keep the name `secret`, so that I can try your game with a number I know.\n\nTell the player whether their guess is `Too low`, `Too high` or `Correct`.",
      "code": "use std::io;\n\nfn ask(question: &str) -> String {\n    println!(\"{question}\");\n    let mut answer = String::new();\n    io::stdin().read_line(&mut answer).unwrap();\n    answer.trim().to_string()\n}\n\nfn main() {\n    let secret = rand::random_range(1..=20);\n    let guess: i32 = ask(\"Guess 1 to 20\").parse().unwrap();\n\n    println!(\"It was {secret}\");\n}\n",
      "check": "const said = (s, g) => withValues({secret: s}, {inputs: [String(g)]}).out.toLowerCase();\nneed(/low/.test(said(9, 3)), 'When the secret is 9 and I guess 3, it should say Too low.');\nneed(/high/.test(said(9, 15)), 'When the secret is 9 and I guess 15, it should say Too high.');\nconst x = said(9, 9);\nneed(/correct/.test(x) && !/too (low|high)/.test(x), 'When the secret is 9 and I guess 9, it should say Correct.');",
      "answers": [
       "15",
       "19",
       "12",
       "5"
      ],
      "solution": "use std::io;\n\nfn ask(question: &str) -> String {\n    println!(\"{question}\");\n    let mut answer = String::new();\n    io::stdin().read_line(&mut answer).unwrap();\n    answer.trim().to_string()\n}\n\nfn main() {\n    let secret = rand::random_range(1..=20);\n    let guess: i32 = ask(\"Guess 1 to 20\").parse().unwrap();\n\n    if guess < secret {\n        println!(\"Too low\");\n    } else if guess > secret {\n        println!(\"Too high\");\n    } else {\n        println!(\"Correct\");\n    }\n}",
      "hints": [
       "Use `if`, `else if` and `else`, and compare `guess` with `secret`."
      ]
     },
     {
      "kind": "code",
      "title": "Until it's right",
      "id": "guess-2",
      "text": "Put the guessing in a `loop`, so that the player can keep trying. `break` when they get it.\n\nDon't show the secret any more.",
      "carry": true,
      "check": "const x = withValues({secret: 9}, {inputs: ['3', '15', '9']});\nneed(/low[^]*high[^]*correct/i.test(x.out), `With the secret 9, I guessed 3, 15 and 9. I wanted low, high, correct. I got: ${x.lines.join(' / ')}`);",
      "answers": [
       "15",
       "19",
       "12",
       "5"
      ],
      "solution": "use std::io;\n\nfn ask(question: &str) -> String {\n    println!(\"{question}\");\n    let mut answer = String::new();\n    io::stdin().read_line(&mut answer).unwrap();\n    answer.trim().to_string()\n}\n\nfn main() {\n    let secret = rand::random_range(1..=20);\n\n    loop {\n        let guess: i32 = ask(\"Guess 1 to 20\").parse().unwrap();\n\n        if guess < secret {\n            println!(\"Too low\");\n        } else if guess > secret {\n            println!(\"Too high\");\n        } else {\n            println!(\"Correct\");\n            break;\n        }\n    }\n}",
      "hints": [
       "The line that asks for a guess has to be inside the loop. The line that picks the secret has to be outside."
      ],
      "code": "use std::io;\n\nfn ask(question: &str) -> String {\n    println!(\"{question}\");\n    let mut answer = String::new();\n    io::stdin().read_line(&mut answer).unwrap();\n    answer.trim().to_string()\n}\n\nfn main() {\n    let secret = rand::random_range(1..=20);\n    let guess: i32 = ask(\"Guess 1 to 20\").parse().unwrap();\n\n    if guess < secret {\n        println!(\"Too low\");\n    } else if guess > secret {\n        println!(\"Too high\");\n    } else {\n        println!(\"Correct\");\n    }\n}\n"
     },
     {
      "kind": "code",
      "title": "No more crashes",
      "id": "guess-3",
      "text": "Type `banana` as a guess and the game crashes. Use `match` on the parse. If it isn't a number, say `Numbers only` and go round again.",
      "carry": true,
      "check": "const x = withValues({secret: 9}, {inputs: ['banana', '15', '9']});\nneed(/numbers only/i.test(x.out), `I typed banana and wanted Numbers only. I got: ${x.lines.join(' / ')}`);\nneed(/high[^]*correct/i.test(x.out), 'After a wrong word, the game should carry on as before.');",
      "answers": [
       "15",
       "19",
       "12",
       "5"
      ],
      "solution": "use std::io;\n\nfn ask(question: &str) -> String {\n    println!(\"{question}\");\n    let mut answer = String::new();\n    io::stdin().read_line(&mut answer).unwrap();\n    answer.trim().to_string()\n}\n\nfn main() {\n    let secret = rand::random_range(1..=20);\n\n    loop {\n        let guess: i32 = match ask(\"Guess 1 to 20\").parse() {\n            Ok(n) => n,\n            Err(_) => {\n                println!(\"Numbers only\");\n                continue;\n            }\n        };\n\n        if guess < secret {\n            println!(\"Too low\");\n        } else if guess > secret {\n            println!(\"Too high\");\n        } else {\n            println!(\"Correct\");\n            break;\n        }\n    }\n}",
      "hints": [
       "`let guess: i32 = match ask(\"Guess 1 to 20\").parse() {`",
       "The arms are `Ok(n) => n,` and `Err(_) => { println!(\"Numbers only\"); continue; }`. Don't forget the `;` after the match."
      ],
      "code": "use std::io;\n\nfn ask(question: &str) -> String {\n    println!(\"{question}\");\n    let mut answer = String::new();\n    io::stdin().read_line(&mut answer).unwrap();\n    answer.trim().to_string()\n}\n\nfn main() {\n    let secret = rand::random_range(1..=20);\n\n    loop {\n        let guess: i32 = ask(\"Guess 1 to 20\").parse().unwrap();\n\n        if guess < secret {\n            println!(\"Too low\");\n        } else if guess > secret {\n            println!(\"Too high\");\n        } else {\n            println!(\"Correct\");\n            break;\n        }\n    }\n}\n"
     },
     {
      "kind": "code",
      "title": "Final piece: keep score",
      "id": "guess-4",
      "text": "Count the guesses, and finish with a line like `You took 3 guesses`. Typing a word instead of a number doesn't count.\n\nThen make the game yours: change the range, add jokes, or say when they're very close.",
      "carry": true,
      "check": "let x = withValues({secret: 9}, {inputs: ['3', '15', '9']});\nneed(numbers(x.lines.slice(-4).join(' ')).includes(3), `I took 3 guesses. The end of your game was: ${x.lines.slice(-4).join(' / ')}`);\nx = withValues({secret: 9}, {inputs: ['3', 'banana', '15', '10', '9']});\nneed(numbers(x.lines.slice(-4).join(' ')).includes(4), `I took 4 guesses and typed one word. The end of your game was: ${x.lines.slice(-4).join(' / ')}`);",
      "answers": [
       "15",
       "19",
       "12",
       "5"
      ],
      "solution": "use std::io;\n\nfn ask(question: &str) -> String {\n    println!(\"{question}\");\n    let mut answer = String::new();\n    io::stdin().read_line(&mut answer).unwrap();\n    answer.trim().to_string()\n}\n\nfn main() {\n    let secret = rand::random_range(1..=20);\n    let mut guesses = 0;\n\n    loop {\n        let guess: i32 = match ask(\"Guess 1 to 20\").parse() {\n            Ok(n) => n,\n            Err(_) => {\n                println!(\"Numbers only\");\n                continue;\n            }\n        };\n        guesses += 1;\n\n        if guess < secret {\n            println!(\"Too low\");\n        } else if guess > secret {\n            println!(\"Too high\");\n        } else {\n            println!(\"Correct\");\n            break;\n        }\n    }\n    println!(\"You took {guesses} guesses\");\n}",
      "hints": [
       "Make `let mut guesses = 0;` before the loop. Add 1 after the `match`, where you know that it's a number."
      ],
      "code": "use std::io;\n\nfn ask(question: &str) -> String {\n    println!(\"{question}\");\n    let mut answer = String::new();\n    io::stdin().read_line(&mut answer).unwrap();\n    answer.trim().to_string()\n}\n\nfn main() {\n    let secret = rand::random_range(1..=20);\n\n    loop {\n        let guess: i32 = match ask(\"Guess 1 to 20\").parse() {\n            Ok(n) => n,\n            Err(_) => {\n                println!(\"Numbers only\");\n                continue;\n            }\n        };\n\n        if guess < secret {\n            println!(\"Too low\");\n        } else if guess > secret {\n            println!(\"Too high\");\n        } else {\n            println!(\"Correct\");\n            break;\n        }\n    }\n}\n"
     }
    ],
    "flow": [
     "L1",
     1,
     "L2",
     2,
     "L3",
     3,
     4
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "Plan it before you build it",
      "text": "If you type a whole game in one go and it doesn't work, the mistake could be anywhere. If you add one small part and it stops working, you know where the mistake is.\n\nSo say the plan in plain words first:\n\n- the computer picks a secret number\n- ask for a guess\n- say higher or lower\n- repeat until it's right\n\nEach line becomes a few lines of code. Get one working, run it, and only then start the next.\n\nRandom numbers come from `rand::random_range(1..=20)`. On a real computer, `rand` is an extra package that you add to your project. In this kit it's built in.\n\n**You don't need a plan** for five lines. As soon as you can't hold the whole program in your head, you do. Professional programmers do this too.",
      "walk": "fn main() {\n    let secret = 12;\n    for guess in [10, 15, 12] {\n        if guess < secret {\n            println!(\"Higher\");\n        } else if guess > secret {\n            println!(\"Lower\");\n        } else {\n            println!(\"Got it\");\n        }\n    }\n}",
      "short": "Write the plan in words, then build and test one line of it at a time.",
      "trace": [
       [
        2,
        [
         [
          "secret",
          "12"
         ]
        ],
        "",
        "Not random, so that we can follow it."
       ],
       [
        3,
        [
         [
          "secret",
          "12"
         ],
         [
          "guess",
          "10"
         ]
        ],
        "",
        ""
       ],
       [
        4,
        [
         [
          "secret",
          "12"
         ],
         [
          "guess",
          "10"
         ]
        ],
        "",
        "10 is less than 12."
       ],
       [
        5,
        [
         [
          "secret",
          "12"
         ],
         [
          "guess",
          "10"
         ]
        ],
        "Higher\n",
        ""
       ],
       [
        3,
        [
         [
          "secret",
          "12"
         ],
         [
          "guess",
          "15"
         ]
        ],
        "",
        ""
       ],
       [
        6,
        [
         [
          "secret",
          "12"
         ],
         [
          "guess",
          "15"
         ]
        ],
        "",
        "Not less. Is it more? Yes."
       ],
       [
        7,
        [
         [
          "secret",
          "12"
         ],
         [
          "guess",
          "15"
         ]
        ],
        "Lower\n",
        ""
       ],
       [
        3,
        [
         [
          "secret",
          "12"
         ],
         [
          "guess",
          "12"
         ]
        ],
        "",
        ""
       ],
       [
        9,
        [
         [
          "secret",
          "12"
         ],
         [
          "guess",
          "12"
         ]
        ],
        "Got it\n",
        "Not less and not more, so it must be equal."
       ]
      ],
      "ask": [
       "guess the number",
       "make a game",
       "random number",
       "roll a dice"
      ]
     },
     {
      "kind": "learn",
      "title": "Go round until it's right",
      "text": "How many guesses will the player need? Maybe one, maybe nine. You can't know, so you can't count the rounds before you start.\n\nThat's a job for `loop`, which goes round until it meets `break`. In a game, `break` goes in the choice that ends the game.\n\nThink about what belongs where. Whatever should happen **once**, like picking the secret, goes before the loop. Whatever should happen **every time**, like asking, goes inside.",
      "walk": "fn main() {\n    let target = 3;\n    let mut jump = 1;\n    loop {\n        println!(\"Jump {jump}\");\n        if jump < target {\n            jump += 1;\n        } else {\n            println!(\"Made it\");\n            break;\n        }\n    }\n}",
      "short": "Once: before the loop. Every time: inside. `break` in the choice that ends it.",
      "trace": [
       [
        2,
        [
         [
          "target",
          "3"
         ]
        ],
        "",
        "Once only, so it's before the loop."
       ],
       [
        3,
        [
         [
          "target",
          "3"
         ],
         [
          "jump",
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
          "target",
          "3"
         ],
         [
          "jump",
          "1"
         ]
        ],
        "Jump 1\n",
        "Every time, so it's inside."
       ],
       [
        7,
        [
         [
          "target",
          "3"
         ],
         [
          "jump",
          "2"
         ]
        ],
        "",
        "Not there yet. Go round again."
       ],
       [
        5,
        [
         [
          "target",
          "3"
         ],
         [
          "jump",
          "2"
         ]
        ],
        "Jump 2\n",
        ""
       ],
       [
        7,
        [
         [
          "target",
          "3"
         ],
         [
          "jump",
          "3"
         ]
        ],
        "",
        ""
       ],
       [
        5,
        [
         [
          "target",
          "3"
         ],
         [
          "jump",
          "3"
         ]
        ],
        "Jump 3\n",
        ""
       ],
       [
        9,
        [
         [
          "target",
          "3"
         ],
         [
          "jump",
          "3"
         ]
        ],
        "Made it\n",
        ""
       ],
       [
        10,
        [
         [
          "target",
          "3"
         ],
         [
          "jump",
          "3"
         ]
        ],
        "",
        "break leaves the loop."
       ]
      ],
      "ask": [
       "count the guesses",
       "keep guessing"
      ]
     },
     {
      "kind": "learn",
      "title": "Skip a bad answer",
      "text": "One typing mistake shouldn't end the whole game, or count as a guess. You want to say \"that's not a number\" and just ask again.\n\nThat's what `continue` is for. It jumps straight back to the top of a loop and skips whatever comes after it. It's the other half of `break`.\n\nTogether with `match` it makes a good guard. `match` gives you the number when the text is fine. When it isn't, that arm says something and jumps back, so the rest of the loop only ever sees real numbers.\n\n**Use it to** get odd cases out of the way first. **Without it**, the rest of the loop would have to sit inside one more pair of brackets.",
      "walk": "fn main() {\n    let mut total = 0;\n    for text in [\"5\", \"cat\", \"2\"] {\n        let n: i32 = match text.parse() {\n            Ok(n) => n,\n            Err(_) => {\n                println!(\"Skip {text}\");\n                continue;\n            }\n        };\n        total += n;\n    }\n    println!(\"{total}\");\n}",
      "short": "`Err(_) => { println!(\"...\"); continue; }` skips a bad answer. Don't forget the `;` after the match.",
      "trace": [
       [
        2,
        [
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
          "total",
          "0"
         ],
         [
          "text",
          "\"5\""
         ]
        ],
        "",
        ""
       ],
       [
        5,
        [
         [
          "total",
          "0"
         ],
         [
          "text",
          "\"5\""
         ],
         [
          "n",
          "5"
         ]
        ],
        "",
        "It worked, so the match gives us the 5."
       ],
       [
        11,
        [
         [
          "total",
          "5"
         ],
         [
          "text",
          "\"5\""
         ],
         [
          "n",
          "5"
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "total",
          "5"
         ],
         [
          "text",
          "\"cat\""
         ]
        ],
        "",
        ""
       ],
       [
        7,
        [
         [
          "total",
          "5"
         ],
         [
          "text",
          "\"cat\""
         ]
        ],
        "Skip cat\n",
        "It went wrong."
       ],
       [
        8,
        [
         [
          "total",
          "5"
         ],
         [
          "text",
          "\"cat\""
         ]
        ],
        "",
        "Back to the top. Line 11 is skipped."
       ],
       [
        3,
        [
         [
          "total",
          "5"
         ],
         [
          "text",
          "\"2\""
         ]
        ],
        "",
        ""
       ],
       [
        5,
        [
         [
          "total",
          "5"
         ],
         [
          "text",
          "\"2\""
         ],
         [
          "n",
          "2"
         ]
        ],
        "",
        ""
       ],
       [
        11,
        [
         [
          "total",
          "7"
         ],
         [
          "text",
          "\"2\""
         ],
         [
          "n",
          "2"
         ]
        ],
        "",
        ""
       ],
       [
        13,
        [
         [
          "total",
          "7"
         ]
        ],
        "7\n",
        ""
       ]
      ],
      "ask": [
       "what does continue do",
       "user types rubbish",
       "skip a round"
      ]
     }
    ]
   },
   {
    "id": "cipher",
    "title": "Secret codes",
    "glyph": "\"khoor\"",
    "blurb": "Send messages nobody else can read",
    "steps": [
     {
      "kind": "code",
      "title": "Shift one letter",
      "id": "cipher-1",
      "text": "Julius Caesar hid his messages by moving every letter along the alphabet. With a shift of 3, a becomes d.\n\nFinish `shift`, which moves one small letter by `n`. After z it goes back to a. `n` is from 0 to 25.",
      "code": "fn shift(letter: char, n: u8) -> char {\n    let place = letter as u8 - b'a';\n    letter\n}\n\nfn main() {\n    println!(\"{}\", shift('a', 3));\n    println!(\"{}\", shift('y', 3));\n}\n",
      "check": "const x = test(\"for (l, n) in [('a', 3), ('y', 3), ('m', 0), ('z', 1), ('z', 25)] { println!(\\\"{}\\\", shift(l, n)); }\", 'fn shift(letter: char, n: u8) -> char');\n[['a', 3, 'd'], ['y', 3, 'b'], ['m', 0, 'm'], ['z', 1, 'a'], ['z', 25, 'y']].forEach(([l, n, w], i) => need(x.lines[i] === w, `shift('${l}', ${n}) should be ${w}, but I got ${x.lines[i]}.`));",
      "solution": "fn shift(letter: char, n: u8) -> char {\n    let place = letter as u8 - b'a';\n    ((place + n) % 26 + b'a') as char\n}\n\nfn main() {\n    println!(\"{}\", shift('a', 3));\n    println!(\"{}\", shift('y', 3));\n}",
      "hints": [
       "Add `n` to `place`, and use `% 26` to wrap round.",
       "Then add `b'a'` again and turn it into a letter with `as char`. The walkthrough does the same thing."
      ]
     },
     {
      "kind": "code",
      "title": "A whole message",
      "id": "cipher-2",
      "text": "Write `encode`, which shifts every small letter in a message and leaves everything else alone, such as spaces and `!`.",
      "carry": true,
      "check": "const x = test('println!(\"{}\", encode(\"hello\", 3)); println!(\"{}\", encode(\"zip it, now!\", 1)); println!(\"{}\", encode(\"\", 5));', 'fn encode(text: &str, n: u8) -> String');\nneed(x.lines[0] === 'khoor', `encode(\"hello\", 3) should be khoor, but I got ${x.lines[0]}.`);\nneed(x.lines[1] === 'ajq ju, opx!', `encode(\"zip it, now!\", 1) should be ajq ju, opx! but I got ${x.lines[1]}.`);",
      "solution": "fn shift(letter: char, n: u8) -> char {\n    let place = letter as u8 - b'a';\n    ((place + n) % 26 + b'a') as char\n}\n\nfn encode(text: &str, n: u8) -> String {\n    let mut out = String::new();\n    for c in text.chars() {\n        if c.is_ascii_lowercase() {\n            out.push(shift(c, n));\n        } else {\n            out.push(c);\n        }\n    }\n    out\n}\n\nfn main() {\n    println!(\"{}\", encode(\"hello\", 3));\n}",
      "hints": [
       "Start with `fn encode(text: &str, n: u8) -> String {` and an empty `let mut out = String::new();`.",
       "Loop with `for c in text.chars()`. Then `out.push(shift(c, n))` for small letters, and `out.push(c)` for the rest."
      ],
      "code": "fn shift(letter: char, n: u8) -> char {\n    let place = letter as u8 - b'a';\n    ((place + n) % 26 + b'a') as char\n}\n\nfn main() {\n    println!(\"{}\", shift('a', 3));\n    println!(\"{}\", shift('y', 3));\n}\n"
     },
     {
      "kind": "code",
      "title": "Read it again",
      "id": "cipher-3",
      "text": "Write `decode`, which turns a secret message back. It takes the same number that was used to hide it. You don't need new maths, because `encode` can do the work.",
      "carry": true,
      "check": "const x = test('println!(\"{}\", decode(\"khoor\", 3)); println!(\"{}\", decode(&encode(\"meet at noon!\", 11), 11)); println!(\"{}\", decode(\"abc\", 0));', 'fn decode(text: &str, n: u8) -> String');\nneed(x.lines[0] === 'hello', `decode(\"khoor\", 3) should be hello, but I got ${x.lines[0]}.`);\nneed(x.lines[1] === 'meet at noon!', 'Decoding with the same number should bring any message back.');\nneed(x.lines[2] === 'abc', 'A shift of 0 should leave the message alone.');",
      "solution": "fn shift(letter: char, n: u8) -> char {\n    let place = letter as u8 - b'a';\n    ((place + n) % 26 + b'a') as char\n}\n\nfn encode(text: &str, n: u8) -> String {\n    let mut out = String::new();\n    for c in text.chars() {\n        if c.is_ascii_lowercase() {\n            out.push(shift(c, n));\n        } else {\n            out.push(c);\n        }\n    }\n    out\n}\n\nfn decode(text: &str, n: u8) -> String {\n    encode(text, 26 - n)\n}\n\nfn main() {\n    let secret = encode(\"hello\", 3);\n    println!(\"{secret}\");\n    println!(\"{}\", decode(&secret, 3));\n}",
      "hints": [
       "Decoding 3 is the same as encoding 23. How do you get from 3 to 23?",
       "`encode(text, 26 - n)`"
      ],
      "code": "fn shift(letter: char, n: u8) -> char {\n    let place = letter as u8 - b'a';\n    ((place + n) % 26 + b'a') as char\n}\n\nfn encode(text: &str, n: u8) -> String {\n    let mut out = String::new();\n    for c in text.chars() {\n        if c.is_ascii_lowercase() {\n            out.push(shift(c, n));\n        } else {\n            out.push(c);\n        }\n    }\n    out\n}\n\nfn main() {\n    println!(\"{}\", encode(\"hello\", 3));\n}\n"
     },
     {
      "kind": "code",
      "title": "Final piece: crack the code",
      "id": "cipher-4",
      "text": "You found a secret message, but not its number: `wkh nhb lv xqghu wkh pdw`.\n\nThere are only 26 numbers to try. Print the message decoded with every one, find the line that makes sense, and send someone a secret of your own.",
      "carry": true,
      "check": "need(/the key is under the mat/.test(out), \"None of your lines is the real message yet. Try decode with every number from 0 to 25.\");\nneed(has(/\\b(for|while|loop)\\b[^]*\\bfn main\\b|\\bfn main\\b[^]*\\b(for|while|loop)\\b/) && (bare.match(/\\bdecode\\s*\\(/g) || []).length > 1, 'Let the computer do the work: use a loop that calls decode with every number.');",
      "solution": "fn shift(letter: char, n: u8) -> char {\n    let place = letter as u8 - b'a';\n    ((place + n) % 26 + b'a') as char\n}\n\nfn encode(text: &str, n: u8) -> String {\n    let mut out = String::new();\n    for c in text.chars() {\n        if c.is_ascii_lowercase() {\n            out.push(shift(c, n));\n        } else {\n            out.push(c);\n        }\n    }\n    out\n}\n\nfn decode(text: &str, n: u8) -> String {\n    encode(text, 26 - n)\n}\n\nfn main() {\n    let message = \"wkh nhb lv xqghu wkh pdw\";\n    for n in 0..26 {\n        println!(\"{n}: {}\", decode(message, n));\n    }\n}",
      "hints": [
       "In `main`: `for n in 0..26 {`, and print `decode(message, n)` inside."
      ],
      "code": "fn shift(letter: char, n: u8) -> char {\n    let place = letter as u8 - b'a';\n    ((place + n) % 26 + b'a') as char\n}\n\nfn encode(text: &str, n: u8) -> String {\n    let mut out = String::new();\n    for c in text.chars() {\n        if c.is_ascii_lowercase() {\n            out.push(shift(c, n));\n        } else {\n            out.push(c);\n        }\n    }\n    out\n}\n\nfn decode(text: &str, n: u8) -> String {\n    encode(text, 26 - n)\n}\n\nfn main() {\n    let secret = encode(\"hello\", 3);\n    println!(\"{secret}\");\n    println!(\"{}\", decode(&secret, 3));\n}\n"
     }
    ],
    "flow": [
     "L1",
     1,
     "L2",
     2,
     "L3",
     3,
     4
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "Letters are numbers",
      "text": "How do you move a letter three places on? You could write 26 arms: a becomes d, b becomes e, and so on. And then 26 more for the next secret code. Adding 3 would be much easier, if letters were numbers.\n\nInside a computer, they are. `a` is 97, `b` is 98, and so on up to `z`, which is 122.\n\n`b'a'` is the number for the letter a, stored as a `u8`. You can do maths with it and turn it back with `as char`.\n\nTo shift a letter and stay in the alphabet: take away 97 so that a is 0, add the shift, and use `% 26` so that z wraps round to a. Then add 97 again.\n\n**This is also how** a computer can sort words: it compares the numbers. Capitals have smaller numbers, so `Zoe` comes before `adam`.",
      "walk": "fn main() {\n    let letter = 'y';\n    let place = letter as u8 - b'a';\n    let moved = (place + 3) % 26;\n    let secret = (moved + b'a') as char;\n    println!(\"{secret}\");\n}",
      "short": "`letter as u8 - b'a'` gives 0 to 25. Add the shift, `% 26`, then go back with `+ b'a'` and `as char`.",
      "trace": [
       [
        2,
        [
         [
          "letter",
          "'y'"
         ]
        ],
        "",
        "One letter goes in single quotes."
       ],
       [
        3,
        [
         [
          "letter",
          "'y'"
         ],
         [
          "place",
          "24"
         ]
        ],
        "",
        "121 - 97. Counting from 0, y is number 24."
       ],
       [
        4,
        [
         [
          "letter",
          "'y'"
         ],
         [
          "place",
          "24"
         ],
         [
          "moved",
          "1"
         ]
        ],
        "",
        "27 is too far, so % 26 wraps it round to 1."
       ],
       [
        5,
        [
         [
          "letter",
          "'y'"
         ],
         [
          "place",
          "24"
         ],
         [
          "moved",
          "1"
         ],
         [
          "secret",
          "'b'"
         ]
        ],
        "",
        "1 + 97 is 98, which is b."
       ],
       [
        6,
        [
         [
          "letter",
          "'y'"
         ],
         [
          "place",
          "24"
         ],
         [
          "moved",
          "1"
         ],
         [
          "secret",
          "'b'"
         ]
        ],
        "b\n",
        ""
       ]
      ],
      "ask": [
       "letter to number",
       "next letter",
       "ascii",
       "what is b'a'"
      ]
     },
     {
      "kind": "learn",
      "title": "Build new text, letter by letter",
      "text": "A chat app hides bad words with stars. A secret code swaps every letter. In both, each letter of the old text decides what goes into the new one.\n\nTo do that, start with an empty String and go through the old text. Look at each letter, and push something onto the new String. The old message stays as it was, in case you still need it.\n\n`c.is_ascii_lowercase()` is true for the small letters a to z. Everything else, like spaces, `!` and capitals, can be pushed as it is.",
      "walk": "fn hide(text: &str) -> String {\n    let mut out = String::new();\n    for c in text.chars() {\n        if c.is_ascii_lowercase() {\n            out.push('x');\n        } else {\n            out.push(c);\n        }\n    }\n    out\n}\n\nfn main() {\n    println!(\"{}\", hide(\"Hi!\"));\n}",
      "short": "Start with `String::new()`, loop over `text.chars()`, and `push` each new letter.",
      "trace": [
       [
        14,
        [
         [
          "in",
          "main"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "in",
          "hide"
         ],
         [
          "text",
          "\"Hi!\""
         ],
         [
          "out",
          "\"\""
         ]
        ],
        "",
        "Start with nothing."
       ],
       [
        3,
        [
         [
          "in",
          "hide"
         ],
         [
          "text",
          "\"Hi!\""
         ],
         [
          "out",
          "\"\""
         ],
         [
          "c",
          "'H'"
         ]
        ],
        "",
        ""
       ],
       [
        7,
        [
         [
          "in",
          "hide"
         ],
         [
          "text",
          "\"Hi!\""
         ],
         [
          "out",
          "\"H\""
         ],
         [
          "c",
          "'H'"
         ]
        ],
        "",
        "A capital isn't a small letter, so it stays."
       ],
       [
        3,
        [
         [
          "in",
          "hide"
         ],
         [
          "text",
          "\"Hi!\""
         ],
         [
          "out",
          "\"H\""
         ],
         [
          "c",
          "'i'"
         ]
        ],
        "",
        ""
       ],
       [
        5,
        [
         [
          "in",
          "hide"
         ],
         [
          "text",
          "\"Hi!\""
         ],
         [
          "out",
          "\"Hx\""
         ],
         [
          "c",
          "'i'"
         ]
        ],
        "",
        "A small letter is swapped."
       ],
       [
        3,
        [
         [
          "in",
          "hide"
         ],
         [
          "text",
          "\"Hi!\""
         ],
         [
          "out",
          "\"Hx\""
         ],
         [
          "c",
          "'!'"
         ]
        ],
        "",
        ""
       ],
       [
        7,
        [
         [
          "in",
          "hide"
         ],
         [
          "text",
          "\"Hi!\""
         ],
         [
          "out",
          "\"Hx!\""
         ],
         [
          "c",
          "'!'"
         ]
        ],
        "",
        ""
       ],
       [
        10,
        [
         [
          "in",
          "hide"
         ],
         [
          "text",
          "\"Hi!\""
         ],
         [
          "out",
          "\"Hx!\""
         ],
         [
          "gives back",
          "\"Hx!\""
         ]
        ],
        "",
        ""
       ],
       [
        14,
        [
         [
          "in",
          "main"
         ]
        ],
        "Hx!\n",
        ""
       ]
      ],
      "ask": [
       "go through each letter",
       "loop over text",
       "chars",
       "reverse a word"
      ]
     },
     {
      "kind": "learn",
      "title": "Once round the alphabet",
      "text": "A secret message is only useful if your friend can read it. So you need a way back. You could write a second function that does everything in reverse, but then you have two functions to test and keep the same.\n\nThere's a trick. The alphabet is a circle with 26 letters. Move 26 steps, and you're back where you started.\n\nSo there are two ways back. After 3 steps forward you could go 3 steps back, or go on for another 23, because 3 + 23 = 26.\n\nYou already have a function that goes forward, so you can use it to go back as well.\n\n**Clocks work like this too.** 3 hours before 1 o'clock is the same as 9 hours after it.",
      "walk": "fn main() {\n    let start = 24;\n    let secret = (start + 3) % 26;\n    let back = (secret + 23) % 26;\n    println!(\"{start} {secret} {back}\");\n}",
      "short": "Going `n` forward and then `26 - n` forward brings you back to the start.",
      "trace": [
       [
        2,
        [
         [
          "start",
          "24"
         ]
        ],
        "",
        "The letter y."
       ],
       [
        3,
        [
         [
          "start",
          "24"
         ],
         [
          "secret",
          "1"
         ]
        ],
        "",
        "27 wraps round to 1, which is b."
       ],
       [
        4,
        [
         [
          "start",
          "24"
         ],
         [
          "secret",
          "1"
         ],
         [
          "back",
          "24"
         ]
        ],
        "",
        "Another 23 steps, and we're at y again."
       ],
       [
        5,
        [
         [
          "start",
          "24"
         ],
         [
          "secret",
          "1"
         ],
         [
          "back",
          "24"
         ]
        ],
        "24 1 24\n",
        ""
       ]
      ],
      "ask": [
       "secret code",
       "caesar cipher",
       "encrypt"
      ]
     }
    ]
   },
   {
    "id": "remote",
    "title": "Remote control",
    "glyph": "\"f3 r f2\"",
    "blurb": "Run a robot from typed commands",
    "steps": [
     {
      "kind": "code",
      "title": "Read one command",
      "id": "remote-1",
      "text": "Finish `read`, which turns one code into a `Command`:\n\n- `l` is `Left` and `r` is `Right`\n- `f` with a number, like `f3`, is `Forward(3)`\n- anything else is `None`",
      "code": "#[derive(Debug)]\nenum Command {\n    Forward(i32),\n    Left,\n    Right,\n}\n\nfn read(code: &str) -> Option<Command> {\n    if code == \"l\" {\n        return Some(Command::Left);\n    }\n    None\n}\n\nfn main() {\n    for code in [\"l\", \"r\", \"f3\", \"f12\", \"fx\", \"dance\"] {\n        println!(\"{code}: {:?}\", read(code));\n    }\n}\n",
      "check": "const x = test('for c in [\"l\", \"r\", \"f3\", \"f12\", \"fx\", \"dance\", \"f\", \"\"] { println!(\"{:?}\", read(c)); }', 'fn read(code: &str) -> Option<Command>, with #[derive(Debug)] on Command');\n[['l', 'Some(Left)'], ['r', 'Some(Right)'], ['f3', 'Some(Forward(3))'], ['f12', 'Some(Forward(12))'], ['fx', 'None'], ['dance', 'None'], ['f', 'None'], ['', 'None']].forEach(([c, w], i) => need(x.lines[i] === w, `read(\"${c}\") should be ${w}, but I got ${x.lines[i]}.`));",
      "solution": "#[derive(Debug)]\nenum Command {\n    Forward(i32),\n    Left,\n    Right,\n}\n\nfn read(code: &str) -> Option<Command> {\n    if code == \"l\" {\n        return Some(Command::Left);\n    }\n    if code == \"r\" {\n        return Some(Command::Right);\n    }\n    if code.starts_with(\"f\") {\n        if let Ok(n) = code[1..].parse() {\n            return Some(Command::Forward(n));\n        }\n    }\n    None\n}\n\nfn main() {\n    for code in [\"l\", \"r\", \"f3\", \"f12\", \"fx\", \"dance\"] {\n        println!(\"{code}: {:?}\", read(code));\n    }\n}",
      "hints": [
       "Do the same for `r`. For f, check `if code.starts_with(\"f\")`.",
       "Inside that `if`: `if let Ok(n) = code[1..].parse() { return Some(Command::Forward(n)); }`"
      ]
     },
     {
      "kind": "code",
      "title": "Drive with it",
      "id": "remote-2",
      "text": "Write `run`, which takes a line of codes like `\"f3 r f2\"` and drives the robot. Skip any code that makes no sense. Then call it in `main` with the codes that lead to the flag.",
      "carry": true,
      "world": "########\n#>.....#\n#.####.#\n#.#G...#\n########",
      "check": "need(world, 'Call run in main, with a line of codes, so that the robot moves.');\nneed(world.atGoal, 'Not at the flag yet.');\nconst x = test('run(\"f2 dance r f1\");', 'fn run(line: &str)', {world: '#####\\n#>..#\\n###.#\\n#####'});\nneed(x.world.here === '3,2', 'I tried run(\"f2 dance r f1\") in another room, and the robot ended up in the wrong place.');",
      "solution": "#[derive(Debug)]\nenum Command {\n    Forward(i32),\n    Left,\n    Right,\n}\n\nfn read(code: &str) -> Option<Command> {\n    if code == \"l\" {\n        return Some(Command::Left);\n    }\n    if code == \"r\" {\n        return Some(Command::Right);\n    }\n    if code.starts_with(\"f\") {\n        if let Ok(n) = code[1..].parse() {\n            return Some(Command::Forward(n));\n        }\n    }\n    None\n}\n\nfn run(line: &str) {\n    for code in line.split_whitespace() {\n        match read(code) {\n            Some(Command::Forward(n)) => robot::forward(n),\n            Some(Command::Left) => robot::left(),\n            Some(Command::Right) => robot::right(),\n            None => println!(\"I don't know {code}\"),\n        }\n    }\n}\n\nfn main() {\n    run(\"f5 r f2 r f3\");\n}",
      "hints": [
       "`fn run(line: &str) {`, then `for code in line.split_whitespace() {`, then `match read(code) {`.",
       "The arms look like `Some(Command::Forward(n)) => robot::forward(n),`. The last one is `None => println!(\"I don't know {code}\"),`.",
       "The way to the flag is `f5 r f2 r f3`."
      ],
      "code": "#[derive(Debug)]\nenum Command {\n    Forward(i32),\n    Left,\n    Right,\n}\n\nfn read(code: &str) -> Option<Command> {\n    if code == \"l\" {\n        return Some(Command::Left);\n    }\n    if code == \"r\" {\n        return Some(Command::Right);\n    }\n    if code.starts_with(\"f\") {\n        if let Ok(n) = code[1..].parse() {\n            return Some(Command::Forward(n));\n        }\n    }\n    None\n}\n\nfn main() {\n    for code in [\"l\", \"r\", \"f3\", \"f12\", \"fx\", \"dance\"] {\n        println!(\"{code}: {:?}\", read(code));\n    }\n}\n"
     },
     {
      "kind": "code",
      "title": "Final piece: live control",
      "id": "remote-3",
      "text": "Now drive it by typing. In `main`, ask for a line of codes, run it, and ask again until the robot is on the flag. Typing `stop` ends the program too.\n\nAfter that, add codes of your own. What about `b2` for back, or `spin`?",
      "carry": true,
      "world": "#######\n#>....#\n#####.#\n#G....#\n#######",
      "check": "let x = run('f4 r', 'f2 r f4');\nneed(x.world?.atGoal, 'I typed f4 r and then f2 r f4, and the robot should be on the flag.');\nx = run('f2', 'stop');\nneed(x.world?.here === '3,1', 'I typed f2 and then stop. It should drive 2 squares and then end.');",
      "solution": "use std::io;\n\n#[derive(Debug)]\nenum Command {\n    Forward(i32),\n    Left,\n    Right,\n}\n\nfn read(code: &str) -> Option<Command> {\n    if code == \"l\" {\n        return Some(Command::Left);\n    }\n    if code == \"r\" {\n        return Some(Command::Right);\n    }\n    if code.starts_with(\"f\") {\n        if let Ok(n) = code[1..].parse() {\n            return Some(Command::Forward(n));\n        }\n    }\n    None\n}\n\nfn run(line: &str) {\n    for code in line.split_whitespace() {\n        match read(code) {\n            Some(Command::Forward(n)) => robot::forward(n),\n            Some(Command::Left) => robot::left(),\n            Some(Command::Right) => robot::right(),\n            None => println!(\"I don't know {code}\"),\n        }\n    }\n}\n\nfn main() {\n    while !robot::at_goal() {\n        println!(\"Codes, or stop?\");\n        let mut line = String::new();\n        io::stdin().read_line(&mut line).unwrap();\n        if line.trim() == \"stop\" {\n            break;\n        }\n        run(&line);\n    }\n    println!(\"Done\");\n}",
      "hints": [
       "You need `use std::io;` at the top, and the four steps for reading a line.",
       "Use `while !robot::at_goal() { ... }`. Inside, read a line, `break` if the trimmed text is `\"stop\"`, and otherwise `run(...)` it."
      ],
      "code": "#[derive(Debug)]\nenum Command {\n    Forward(i32),\n    Left,\n    Right,\n}\n\nfn read(code: &str) -> Option<Command> {\n    if code == \"l\" {\n        return Some(Command::Left);\n    }\n    if code == \"r\" {\n        return Some(Command::Right);\n    }\n    if code.starts_with(\"f\") {\n        if let Ok(n) = code[1..].parse() {\n            return Some(Command::Forward(n));\n        }\n    }\n    None\n}\n\nfn run(line: &str) {\n    for code in line.split_whitespace() {\n        match read(code) {\n            Some(Command::Forward(n)) => robot::forward(n),\n            Some(Command::Left) => robot::left(),\n            Some(Command::Right) => robot::right(),\n            None => println!(\"I don't know {code}\"),\n        }\n    }\n}\n\nfn main() {\n    run(\"f5 r f2 r f3\");\n}\n"
     }
    ],
    "flow": [
     "L1",
     "L2",
     1,
     "L3",
     2,
     "L4",
     3
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "From text to meaning",
      "text": "Real robots often get their orders as text, over a cable or by radio. A remote control might send short codes, like `f3` for \"forward 3\". The program has to turn that text into something it understands. This is called parsing.\n\nIt works in two clean steps:\n\n- turn the text into an `enum` value, or say that it makes no sense\n- `match` on the enum and do it\n\nKeeping the steps apart means that the robot code never has to deal with bad text.\n\n`&code[1..]` is the text from position 1 to the end: everything but the first letter.\n\n**You use parsing all day.** A web page, a search and the Rust code you type here all start out as plain text that a program has to understand.\n\nThe example only does the number part. The next page builds the enum.",
      "walk": "fn main() {\n    let code = \"f3\";\n    let rest = &code[1..];\n    let n: Option<i32> = rest.parse().ok();\n    match n {\n        Some(n) => println!(\"forward {n}\"),\n        None => println!(\"what?\"),\n    }\n}",
      "short": "Text first becomes an enum. Then `match` on the enum does the work.",
      "trace": [
       [
        2,
        [
         [
          "code",
          "\"f3\""
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "code",
          "\"f3\""
         ],
         [
          "rest",
          "\"3\""
         ]
        ],
        "",
        "Everything after the first letter."
       ],
       [
        4,
        [
         [
          "code",
          "\"f3\""
         ],
         [
          "rest",
          "\"3\""
         ],
         [
          "n",
          "Some(3)"
         ]
        ],
        "",
        ".ok() turns a Result into an Option: Some if it worked, None if not."
       ],
       [
        6,
        [
         [
          "code",
          "\"f3\""
         ],
         [
          "rest",
          "\"3\""
         ],
         [
          "n",
          "Some(3)"
         ]
        ],
        "forward 3\n",
        ""
       ]
      ],
      "ask": [
       "read a command",
       "text to enum"
      ]
     },
     {
      "kind": "learn",
      "title": "Maybe a command",
      "text": "What should a robot do with the code `fx`? Guessing is dangerous, and crashing isn't much better. It should say that it doesn't understand, and wait. So the function that reads a code gives back an Option: `Some(command)` if it understood, and `None` if not.\n\nTest the easy codes with `==`. For a code with a number, look at how it starts, and then try to parse the rest. `if let Ok(n) = ...` only goes in when the rest really is a number.",
      "walk": "#[derive(Debug)]\nenum Light {\n    Off,\n    Level(i32),\n}\n\nfn read(code: &str) -> Option<Light> {\n    if code == \"off\" {\n        return Some(Light::Off);\n    }\n    if code.starts_with(\"v\") {\n        if let Ok(n) = code[1..].parse() {\n            return Some(Light::Level(n));\n        }\n    }\n    None\n}\n\nfn main() {\n    println!(\"{:?}\", read(\"v40\"));\n    println!(\"{:?}\", read(\"vx\"));\n}",
      "short": "`if let Ok(n) = code[1..].parse() { return Some(...); }`, and `None` at the end.",
      "trace": [
       [
        20,
        [
         [
          "in",
          "main"
         ]
        ],
        "",
        ""
       ],
       [
        8,
        [
         [
          "in",
          "read"
         ],
         [
          "code",
          "\"v40\""
         ]
        ],
        "",
        "Not off."
       ],
       [
        11,
        [
         [
          "in",
          "read"
         ],
         [
          "code",
          "\"v40\""
         ]
        ],
        "",
        "It starts with v."
       ],
       [
        12,
        [
         [
          "in",
          "read"
         ],
         [
          "code",
          "\"v40\""
         ],
         [
          "n",
          "40"
         ]
        ],
        "",
        "The rest is 40, and that's a number."
       ],
       [
        13,
        [
         [
          "in",
          "read"
         ],
         [
          "code",
          "\"v40\""
         ],
         [
          "n",
          "40"
         ],
         [
          "gives back",
          "Some(Level(40))"
         ]
        ],
        "",
        ""
       ],
       [
        20,
        [
         [
          "in",
          "main"
         ]
        ],
        "Some(Level(40))\n",
        ""
       ],
       [
        11,
        [
         [
          "in",
          "read"
         ],
         [
          "code",
          "\"vx\""
         ]
        ],
        "",
        "It starts with v as well."
       ],
       [
        12,
        [
         [
          "in",
          "read"
         ],
         [
          "code",
          "\"vx\""
         ]
        ],
        "",
        "But x isn't a number, so don't go in."
       ],
       [
        16,
        [
         [
          "in",
          "read"
         ],
         [
          "code",
          "\"vx\""
         ],
         [
          "gives back",
          "None"
         ]
        ],
        "",
        ""
       ],
       [
        21,
        [
         [
          "in",
          "main"
         ]
        ],
        "None\n",
        ""
       ]
      ],
      "ask": [
       "wrong command"
      ]
     },
     {
      "kind": "learn",
      "title": "One line, many commands",
      "text": "Sending one order and waiting for the next is slow. You'd rather send the whole trip at once: `f3 r f2`. Then the program has to find out where one order ends and the next begins.\n\n`line.split_whitespace()` cuts text at the spaces and gives you the pieces, one at a time. It's like `.split()` in Python.\n\nOne arm of a `match` can look inside two boxes at once. `Some(Light::Level(n)) =>` fits when there **is** a command and that command is a Level, and it takes out the number too.\n\n**The same trick** counts the words in a story, or splits a full name into its parts.",
      "walk": "enum Step {\n    Up(i32),\n    Rest,\n}\n\nfn read(code: &str) -> Option<Step> {\n    if code == \"z\" {\n        return Some(Step::Rest);\n    }\n    if let Ok(n) = code.parse() {\n        return Some(Step::Up(n));\n    }\n    None\n}\n\nfn main() {\n    for code in \"5 z hm\".split_whitespace() {\n        match read(code) {\n            Some(Step::Up(n)) => println!(\"up {n}\"),\n            Some(Step::Rest) => println!(\"rest\"),\n            None => println!(\"{code}?\"),\n        }\n    }\n}",
      "short": "`for code in line.split_whitespace()` visits each word. `Some(Kind::Name(n)) =>` opens both boxes.",
      "trace": [
       [
        17,
        [
         [
          "code",
          "\"5\""
         ]
        ],
        "",
        "The first piece."
       ],
       [
        18,
        [
         [
          "code",
          "\"5\""
         ]
        ],
        "",
        "read gives back Some(Up(5))."
       ],
       [
        19,
        [
         [
          "code",
          "\"5\""
         ],
         [
          "n",
          "5"
         ]
        ],
        "up 5\n",
        "Both boxes are opened at once."
       ],
       [
        17,
        [
         [
          "code",
          "\"z\""
         ]
        ],
        "",
        ""
       ],
       [
        20,
        [
         [
          "code",
          "\"z\""
         ]
        ],
        "rest\n",
        ""
       ],
       [
        17,
        [
         [
          "code",
          "\"hm\""
         ]
        ],
        "",
        ""
       ],
       [
        21,
        [
         [
          "code",
          "\"hm\""
         ]
        ],
        "hm?\n",
        "read gave back None."
       ]
      ],
      "ask": [
       "split text",
       "split_whitespace"
      ]
     },
     {
      "kind": "learn",
      "title": "Ask again and again",
      "text": "You wouldn't want to start a remote control again after each button. It should do what you say, then wait for the next order, until you switch it off.\n\nSo in a live program, asking goes inside the loop. Make a **new** empty String each time, or the next line is added after the old one.\n\nThere are two ways to end: the test of the `while`, and a `break` when someone types a special word. The four steps for asking are the ones from the Input topic, with `use std::io;` on the first line.\n\nA line you've read still has its Enter key at the end. `.trim()` it before you compare it with a word.",
      "walk": "fn main() {\n    let mut energy = 2;\n    for typed in [\"run\\n\", \"stop\\n\", \"run\\n\"] {\n        if typed.trim() == \"stop\" {\n            break;\n        }\n        energy -= 1;\n        println!(\"{} left\", energy);\n    }\n    println!(\"Bye\");\n}",
      "short": "Read a fresh line inside the loop, `.trim()` it, and `break` on the word that ends the program.",
      "trace": [
       [
        2,
        [
         [
          "energy",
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
          "energy",
          "2"
         ],
         [
          "typed",
          "\"run\\n\""
         ]
        ],
        "",
        "Pretend someone typed run and pressed Enter."
       ],
       [
        4,
        [
         [
          "energy",
          "2"
         ],
         [
          "typed",
          "\"run\\n\""
         ]
        ],
        "",
        "Without the Enter, it's run. Not stop."
       ],
       [
        7,
        [
         [
          "energy",
          "1"
         ],
         [
          "typed",
          "\"run\\n\""
         ]
        ],
        "",
        ""
       ],
       [
        8,
        [
         [
          "energy",
          "1"
         ],
         [
          "typed",
          "\"run\\n\""
         ]
        ],
        "1 left\n",
        ""
       ],
       [
        3,
        [
         [
          "energy",
          "1"
         ],
         [
          "typed",
          "\"stop\\n\""
         ]
        ],
        "",
        ""
       ],
       [
        4,
        [
         [
          "energy",
          "1"
         ],
         [
          "typed",
          "\"stop\\n\""
         ]
        ],
        "",
        "Yes, stop."
       ],
       [
        5,
        [
         [
          "energy",
          "1"
         ],
         [
          "typed",
          "\"stop\\n\""
         ]
        ],
        "",
        "Leave the loop. The last run is never read."
       ],
       [
        10,
        [
         [
          "energy",
          "1"
         ]
        ],
        "Bye\n",
        ""
       ]
      ],
      "ask": [
       "keep asking",
       "quit when they type stop"
      ]
     }
    ]
   },
   {
    "id": "adventure",
    "title": "Text adventure",
    "glyph": "> north",
    "blurb": "Build a world to explore",
    "steps": [
     {
      "kind": "code",
      "title": "The map",
      "id": "adventure-1",
      "text": "Finish `go`, so that this map works:\n\n- the Lab is `north` of the Hall, and the Hall is `south` of the Lab\n- the Garden is `east` of the Hall, and the Hall is `west` of the Garden\n- any other word leaves you where you are",
      "code": "#[derive(Clone, Copy, PartialEq, Debug)]\nenum Room {\n    Hall,\n    Lab,\n    Garden,\n}\n\nfn go(room: Room, word: &str) -> Room {\n    match (room, word) {\n        (Room::Hall, \"north\") => Room::Lab,\n        _ => room,\n    }\n}\n\nfn main() {\n    let mut room = Room::Hall;\n    for word in [\"north\", \"south\", \"east\", \"east\"] {\n        room = go(room, word);\n        println!(\"{word}: {:?}\", room);\n    }\n}\n",
      "check": "const T = [['Hall', 'north', 'Lab'], ['Lab', 'south', 'Hall'], ['Hall', 'east', 'Garden'], ['Garden', 'west', 'Hall'], ['Lab', 'north', 'Lab'], ['Garden', 'dance', 'Garden'], ['Hall', 'west', 'Hall']];\nconst x = test(T.map(([r, w]) => `println!(\"{:?}\", go(Room::${r}, \"${w}\"));`).join('\\n'), 'fn go(room: Room, word: &str) -> Room, with rooms Hall, Lab and Garden');\nT.forEach(([r, w, e], i) => need(x.lines[i] === e, `From the ${r}, ${w} should take you to the ${e}, but I got ${x.lines[i]}.`));",
      "solution": "#[derive(Clone, Copy, PartialEq, Debug)]\nenum Room {\n    Hall,\n    Lab,\n    Garden,\n}\n\nfn go(room: Room, word: &str) -> Room {\n    match (room, word) {\n        (Room::Hall, \"north\") => Room::Lab,\n        (Room::Lab, \"south\") => Room::Hall,\n        (Room::Hall, \"east\") => Room::Garden,\n        (Room::Garden, \"west\") => Room::Hall,\n        _ => room,\n    }\n}\n\nfn main() {\n    let mut room = Room::Hall;\n    for word in [\"north\", \"south\", \"east\", \"east\"] {\n        room = go(room, word);\n        println!(\"{word}: {:?}\", room);\n    }\n}",
      "hints": [
       "You need one arm for each way through a door. That's four in all."
      ]
     },
     {
      "kind": "code",
      "title": "Walk around",
      "id": "adventure-2",
      "text": "Make it a game that you type into. Write `describe`, which gives back a sentence about a room as a `&'static str`. Any words you like, but different for each room.\n\nThen change `main`: print the description, read a word, go there, and repeat until the player types `quit`.",
      "carry": true,
      "check": "const d = test('for r in [Room::Hall, Room::Lab, Room::Garden] { println!(\"{}\", describe(r)); }', \"fn describe(room: Room) -> &'static str\");\nneed(d.lines.length >= 3 && new Set(d.lines).size === d.lines.length, 'describe should give a different sentence for each room.');\nconst [hall, lab, garden] = d.lines;\nconst x = run('north', 'south', 'east', 'quit');\nlet at = -1; for (const [s, n] of [[hall, 'Hall'], [lab, 'Lab'], [hall, 'Hall'], [garden, 'Garden']]) { at = x.out.toLowerCase().indexOf(s.toLowerCase(), at + 1); need(at >= 0, `I typed north, south, east, quit. I expected to see the Hall, Lab, Hall and Garden described in that order, and the ${n} was missing.`); }",
      "solution": "use std::io;\n\n#[derive(Clone, Copy, PartialEq, Debug)]\nenum Room {\n    Hall,\n    Lab,\n    Garden,\n}\n\nfn go(room: Room, word: &str) -> Room {\n    match (room, word) {\n        (Room::Hall, \"north\") => Room::Lab,\n        (Room::Lab, \"south\") => Room::Hall,\n        (Room::Hall, \"east\") => Room::Garden,\n        (Room::Garden, \"west\") => Room::Hall,\n        _ => room,\n    }\n}\n\nfn describe(room: Room) -> &'static str {\n    match room {\n        Room::Hall => \"A dusty hall. Doors lead north and east.\",\n        Room::Lab => \"A lab full of blinking robots. The door is south.\",\n        Room::Garden => \"A sunny garden with a locked gate. The hall is west.\",\n    }\n}\n\nfn main() {\n    let mut room = Room::Hall;\n    loop {\n        println!(\"{}\", describe(room));\n        let mut word = String::new();\n        io::stdin().read_line(&mut word).unwrap();\n        let word = word.trim();\n        if word == \"quit\" {\n            break;\n        }\n        room = go(room, word);\n    }\n}",
      "hints": [
       "`fn describe(room: Room) -> &'static str { match room { Room::Hall => \"A dusty hall.\", ... } }`",
       "In `main`, use a `loop`. You know the four steps for reading a line from the Input topic. Make the new String **inside** the loop. `break` when the word is `\"quit\"`."
      ],
      "code": "#[derive(Clone, Copy, PartialEq, Debug)]\nenum Room {\n    Hall,\n    Lab,\n    Garden,\n}\n\nfn go(room: Room, word: &str) -> Room {\n    match (room, word) {\n        (Room::Hall, \"north\") => Room::Lab,\n        (Room::Lab, \"south\") => Room::Hall,\n        (Room::Hall, \"east\") => Room::Garden,\n        (Room::Garden, \"west\") => Room::Hall,\n        _ => room,\n    }\n}\n\nfn main() {\n    let mut room = Room::Hall;\n    for word in [\"north\", \"south\", \"east\", \"east\"] {\n        room = go(room, word);\n        println!(\"{word}: {:?}\", room);\n    }\n}\n"
     },
     {
      "kind": "code",
      "title": "Final piece: a key and a gate",
      "id": "adventure-3",
      "text": "Give the game a goal. There's a key in the Lab and a locked gate in the Garden.\n\n- typing `take` in the Lab picks up the key\n- typing `open` in the Garden with the key prints `You win` and ends the game\n- `open` without the key doesn't win\n\nAfter that, it's your world. Add rooms, robots and jokes.",
      "carry": true,
      "check": "let x = run('north', 'take', 'south', 'east', 'open');\nneed(/you('ve| have)? w[io]n/i.test(x.out), 'I typed north, take, south, east, open. I had the key, so it should print You win.');\nx = run('east', 'open', 'quit');\nneed(!/you('ve| have)? w[io]n/i.test(x.out), 'I typed east, open, quit. I never had the key, but I still won.');\nx = run('take', 'east', 'open', 'quit');\nneed(!/you('ve| have)? w[io]n/i.test(x.out), \"I typed take in the Hall, where there's no key, and I still won.\");",
      "solution": "use std::io;\n\n#[derive(Clone, Copy, PartialEq, Debug)]\nenum Room {\n    Hall,\n    Lab,\n    Garden,\n}\n\nfn go(room: Room, word: &str) -> Room {\n    match (room, word) {\n        (Room::Hall, \"north\") => Room::Lab,\n        (Room::Lab, \"south\") => Room::Hall,\n        (Room::Hall, \"east\") => Room::Garden,\n        (Room::Garden, \"west\") => Room::Hall,\n        _ => room,\n    }\n}\n\nfn describe(room: Room) -> &'static str {\n    match room {\n        Room::Hall => \"A dusty hall. Doors lead north and east.\",\n        Room::Lab => \"A lab full of blinking robots. A key hangs on the wall. The door is south.\",\n        Room::Garden => \"A sunny garden with a locked gate. The hall is west.\",\n    }\n}\n\nfn main() {\n    let mut room = Room::Hall;\n    let mut has_key = false;\n    loop {\n        println!(\"{}\", describe(room));\n        let mut word = String::new();\n        io::stdin().read_line(&mut word).unwrap();\n        let word = word.trim();\n        if word == \"quit\" {\n            break;\n        }\n        if word == \"take\" && room == Room::Lab {\n            has_key = true;\n            println!(\"You take the key.\");\n        }\n        if word == \"open\" && room == Room::Garden {\n            if has_key {\n                println!(\"The gate swings open. You win!\");\n                break;\n            }\n            println!(\"It's locked.\");\n        }\n        room = go(room, word);\n    }\n}",
      "hints": [
       "Keep `let mut has_key = false;` in `main`, before the loop.",
       "Rooms can be compared because of PartialEq: `if word == \"take\" && room == Room::Lab { has_key = true; }`",
       "Do the same for `open`, with `&& has_key`, and `break` after printing."
      ],
      "code": "use std::io;\n\n#[derive(Clone, Copy, PartialEq, Debug)]\nenum Room {\n    Hall,\n    Lab,\n    Garden,\n}\n\nfn go(room: Room, word: &str) -> Room {\n    match (room, word) {\n        (Room::Hall, \"north\") => Room::Lab,\n        (Room::Lab, \"south\") => Room::Hall,\n        (Room::Hall, \"east\") => Room::Garden,\n        (Room::Garden, \"west\") => Room::Hall,\n        _ => room,\n    }\n}\n\nfn describe(room: Room) -> &'static str {\n    match room {\n        Room::Hall => \"A dusty hall. Doors lead north and east.\",\n        Room::Lab => \"A lab full of blinking robots. The door is south.\",\n        Room::Garden => \"A sunny garden with a locked gate. The hall is west.\",\n    }\n}\n\nfn main() {\n    let mut room = Room::Hall;\n    loop {\n        println!(\"{}\", describe(room));\n        let mut word = String::new();\n        io::stdin().read_line(&mut word).unwrap();\n        let word = word.trim();\n        if word == \"quit\" {\n            break;\n        }\n        room = go(room, word);\n    }\n}\n"
     }
    ],
    "flow": [
     "L1",
     1,
     "L2",
     "L3",
     2,
     "L4",
     3
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "A world made of types",
      "text": "You could number the rooms: 0 is the hall, 1 is the lab. Then one day your code sends the player to room 7, which doesn't exist. With names in an enum, that can't happen.\n\nA text adventure is a state machine, like your robot. The state is the room you're in, and what you type decides the next room.\n\nThe new room depends on two things: where you are and what you type. `match` can look at **two things at once** if you put them in brackets: the room and the word.\n\n`#[derive(Clone, Copy, PartialEq)]` makes three promises about Room. Clone and Copy mean it's copied like a number instead of moving. PartialEq lets you compare rooms with `==`.",
      "walk": "#[derive(Clone, Copy, PartialEq, Debug)]\nenum Room {\n    Hall,\n    Lab,\n}\n\nfn go(room: Room, word: &str) -> Room {\n    match (room, word) {\n        (Room::Hall, \"north\") => Room::Lab,\n        (Room::Lab, \"south\") => Room::Hall,\n        _ => room,\n    }\n}\n\nfn main() {\n    let a = go(Room::Hall, \"north\");\n    let b = go(a, \"west\");\n    println!(\"{:?} {:?}\", a, b);\n}",
      "short": "`match (room, word)` picks the next room from where you are and what you typed.",
      "trace": [
       [
        7,
        [
         [
          "in",
          "go"
         ],
         [
          "room",
          "Hall"
         ],
         [
          "word",
          "\"north\""
         ]
        ],
        "",
        "Called with the Hall and north."
       ],
       [
        9,
        [
         [
          "in",
          "go"
         ],
         [
          "room",
          "Hall"
         ],
         [
          "word",
          "\"north\""
         ],
         [
          "gives back",
          "Lab"
         ]
        ],
        "",
        "Both parts fit this arm."
       ],
       [
        16,
        [
         [
          "in",
          "main"
         ],
         [
          "a",
          "Lab"
         ]
        ],
        "",
        ""
       ],
       [
        7,
        [
         [
          "in",
          "go"
         ],
         [
          "room",
          "Lab"
         ],
         [
          "word",
          "\"west\""
         ]
        ],
        "",
        ""
       ],
       [
        11,
        [
         [
          "in",
          "go"
         ],
         [
          "room",
          "Lab"
         ],
         [
          "word",
          "\"west\""
         ],
         [
          "gives back",
          "Lab"
         ]
        ],
        "",
        "Nothing fits, so _ says stay where you are."
       ],
       [
        17,
        [
         [
          "in",
          "main"
         ],
         [
          "a",
          "Lab"
         ],
         [
          "b",
          "Lab"
         ]
        ],
        "",
        ""
       ],
       [
        18,
        [
         [
          "in",
          "main"
         ],
         [
          "a",
          "Lab"
         ],
         [
          "b",
          "Lab"
         ]
        ],
        "Lab Lab\n",
        ""
       ]
      ],
      "ask": [
       "text adventure",
       "rooms",
       "make an adventure game"
      ]
     },
     {
      "kind": "learn",
      "title": "Text for every room",
      "text": "You could print the description in every place where the player enters a room. Then a small change to the hall means a hunt through the whole program. One function that knows all the texts is easier to look after.\n\nA function that gives back text from a `match` needs a type for it. For text that's written in the program itself, that's `&'static str`. It looks odd, but it only means \"text that's always there\".\n\n`&str` alone isn't enough here, because Rust wants to know that the text won't disappear when the function ends.",
      "walk": "fn sign(floor: i32) -> &'static str {\n    match floor {\n        0 => \"Way out\",\n        1 => \"Toys\",\n        _ => \"Staff only\",\n    }\n}\n\nfn main() {\n    println!(\"{}\", sign(1));\n}",
      "short": "`fn describe(room: Room) -> &'static str` gives back text that's written in the program.",
      "trace": [
       [
        10,
        [
         [
          "in",
          "main"
         ]
        ],
        "",
        ""
       ],
       [
        4,
        [
         [
          "in",
          "sign"
         ],
         [
          "floor",
          "1"
         ],
         [
          "gives back",
          "\"Toys\""
         ]
        ],
        "",
        ""
       ],
       [
        10,
        [
         [
          "in",
          "main"
         ]
        ],
        "Toys\n",
        ""
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "The game loop",
      "text": "A program that runs from top to bottom is over in a blink. A game has to stay alive: it waits for you, reacts, and waits again.\n\nSo nearly every game has the same loop in the middle:\n\n- show where you are\n- read what the player types\n- change the world\n\nThen round again. The state lives in a `mut` variable **before** the loop, so that it's remembered from one round to the next. One word, like `quit`, breaks out.\n\n**It's not only for text games.** A racing game does the same thing about 60 times a second: read the buttons, move the cars, draw the picture.",
      "walk": "fn main() {\n    let mut floor = 0;\n    for word in [\"up\", \"sing\", \"quit\"] {\n        println!(\"Floor {floor}\");\n        if word == \"quit\" {\n            break;\n        }\n        floor = match word {\n            \"up\" => floor + 1,\n            _ => floor,\n        };\n    }\n}",
      "short": "Show, read, change, and round again. The state lives before the loop.",
      "trace": [
       [
        2,
        [
         [
          "floor",
          "0"
         ]
        ],
        "",
        "The state, before the loop."
       ],
       [
        3,
        [
         [
          "floor",
          "0"
         ],
         [
          "word",
          "\"up\""
         ]
        ],
        "",
        "Pretend someone typed these three words."
       ],
       [
        4,
        [
         [
          "floor",
          "0"
         ],
         [
          "word",
          "\"up\""
         ]
        ],
        "Floor 0\n",
        "Show."
       ],
       [
        8,
        [
         [
          "floor",
          "1"
         ],
         [
          "word",
          "\"up\""
         ]
        ],
        "",
        "Change."
       ],
       [
        3,
        [
         [
          "floor",
          "1"
         ],
         [
          "word",
          "\"sing\""
         ]
        ],
        "",
        ""
       ],
       [
        4,
        [
         [
          "floor",
          "1"
         ],
         [
          "word",
          "\"sing\""
         ]
        ],
        "Floor 1\n",
        ""
       ],
       [
        8,
        [
         [
          "floor",
          "1"
         ],
         [
          "word",
          "\"sing\""
         ]
        ],
        "",
        "Nothing fits, so stay."
       ],
       [
        3,
        [
         [
          "floor",
          "1"
         ],
         [
          "word",
          "\"quit\""
         ]
        ],
        "",
        ""
       ],
       [
        4,
        [
         [
          "floor",
          "1"
         ],
         [
          "word",
          "\"quit\""
         ]
        ],
        "Floor 1\n",
        ""
       ],
       [
        6,
        [
         [
          "floor",
          "1"
         ],
         [
          "word",
          "\"quit\""
         ]
        ],
        "",
        ""
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Remember what happened",
      "text": "You pick up a key in the lab. Later, in the hall, the door should open. By then the lab is long gone from the screen, so the program has to remember the key itself.\n\nA program remembers things in variables. A `bool` that starts as `false` is good for \"has the player got it yet?\".\n\nBecause Room has `PartialEq`, you can ask `room == Room::Lab`, and join it to other questions with `&&`.\n\n**Use a `bool`** for one thing with yes or no. **If the player can carry lots of things**, use a Vec of what's in the bag.",
      "walk": "#[derive(Clone, Copy, PartialEq)]\nenum Room {\n    Hall,\n    Cave,\n}\n\nfn main() {\n    let mut has_lamp = false;\n    let mut room = Room::Hall;\n    if room == Room::Hall {\n        has_lamp = true;\n    }\n    room = Room::Cave;\n    if room == Room::Cave && has_lamp {\n        println!(\"You can see!\");\n    }\n}",
      "short": "`let mut has_key = false;` remembers. `if room == Room::Lab && has_key { }` asks.",
      "trace": [
       [
        8,
        [
         [
          "has_lamp",
          "false"
         ]
        ],
        "",
        "Not yet."
       ],
       [
        9,
        [
         [
          "has_lamp",
          "false"
         ],
         [
          "room",
          "Hall"
         ]
        ],
        "",
        ""
       ],
       [
        10,
        [
         [
          "has_lamp",
          "false"
         ],
         [
          "room",
          "Hall"
         ]
        ],
        "",
        "Are we in the Hall? Yes."
       ],
       [
        11,
        [
         [
          "has_lamp",
          "true"
         ],
         [
          "room",
          "Hall"
         ]
        ],
        "",
        "Remember it."
       ],
       [
        13,
        [
         [
          "has_lamp",
          "true"
         ],
         [
          "room",
          "Cave"
         ]
        ],
        "",
        ""
       ],
       [
        14,
        [
         [
          "has_lamp",
          "true"
         ],
         [
          "room",
          "Cave"
         ]
        ],
        "",
        "Both are true."
       ],
       [
        15,
        [
         [
          "has_lamp",
          "true"
         ],
         [
          "room",
          "Cave"
         ]
        ],
        "You can see!\n",
        ""
       ]
      ]
     }
    ]
   }
  ]
 }
];
(window.ASKS ??= {})["rust"] = {
 "errors": [
  [
   "E0382|borrow of moved value|use of moved value|moved to a new owner",
   "own",
   "One owner at a time",
   "The value was moved to a new owner, so the old name can't use it any more. Lend it with &, or make a copy with .clone()."
  ],
  [
   "E0384|twice to immutable variable|only be set once",
   "vars",
   "let mut makes one you can change",
   "A variable made with let stays the same. Write let mut if you want to change it later."
  ],
  [
   "E0596|E0594|as mutable, as it is not|which is behind a `&`",
   "vars",
   "let mut makes one you can change",
   "Only things marked mut can be changed. Look at where it's made, or at the & that borrows it."
  ],
  [
   "E0499|E0502|E0506|also borrowed as|more than once at a time",
   "mutborrow",
   "One writer, or many readers",
   "Something is still using this value, so it can't be changed yet. Finish with the first borrow, then start the next."
  ],
  [
   "E0505|E0507|E0515|E0597|E0106|does not live long enough|out of .* behind a shared",
   "borrow",
   "Lend it with &",
   "A borrow can't outlast the thing it borrows, and what's borrowed can't be given away. Giving back the value itself, or a copy with .clone(), is usually easier."
  ],
  [
   "E0308|mismatched types",
   "debug",
   "How to read a Rust error",
   "Rust wanted one type here and found another. The message names both: \"expected\" is what it wanted, \"found\" is what it got."
  ],
  [
   "cannot find (?:value|function) `(\\w+)`",
   "vars",
   "let makes a variable",
   "Rust doesn't know the name $1. Check the spelling. If it's text, it needs double quotes. If it's a variable, make it first with let."
  ],
  [
   "undeclared type `?HashMap",
   "maps",
   "Rust's dictionary",
   "HashMap has to be fetched first. Put use std::collections::HashMap; at the top."
  ],
  [
   "E0425",
   "vars",
   "let makes a variable",
   "Rust doesn't know a name in this line. Check the spelling. If it's a variable, make it first with let."
  ],
  [
   "E0004|non-exhaustive|doesn't cover every case",
   "enums",
   "match picks one",
   "The match doesn't cover every case. Add the missing one, or use _ for everything else."
  ],
  [
   "E0599|no method named|no function or associated item",
   "text",
   "Text tools use a dot",
   "This kind of value has nothing with that name after the dot. Check the spelling."
  ],
  [
   "E0061|arguments to this function|this function takes",
   "functions",
   "Give an input a type",
   "The number of values in the brackets doesn't match what the function asks for."
  ],
  [
   "E0277.*(Display|Debug)|doesn't implement",
   "structs",
   "Your own type",
   "println! doesn't know how to show this. Try {:?}. For your own type, put #[derive(Debug)] on the line above it."
  ],
  [
   "cannot be indexed by",
   "vecs",
   "Vec, Rust's list",
   "A position in a list has to be a usize. Add as usize to the number."
  ],
  [
   "can't compare|cannot compare",
   "input",
   "From text to a number",
   "These two types can't be compared. If one is text and one is a number, turn the text into a number with .parse().unwrap()."
  ],
  [
   "cannot (add|subtract|multiply|divide).*(str|String)",
   "input",
   "From text to a number",
   "One of these is text and the other is a number. Turn the text into a number with .parse().unwrap(), or join them with format!."
  ],
  [
   "E0277|cannot (add|subtract|multiply|divide)|E0369",
   "numbers",
   "Two families of numbers",
   "These two types can't be used together. Whole numbers and decimals don't mix until you change one with as. Text and numbers don't mix either."
  ],
  [
   "E0282|E0283|type annotations needed",
   "input",
   "From text to a number",
   "Rust can't work out the type. Say what it is, like let n: i32 = ..."
  ],
  [
   "E0063|E0560|missing field|has no field",
   "structs",
   "Your own type",
   "Every field of a struct needs a value, with the same name as in the struct."
  ],
  [
   "E0601|main.* not found",
   "print",
   "What every Rust program looks like",
   "Every Rust program needs fn main() { } to start from."
  ],
  [
   "E0381|isn't initialized",
   "vars",
   "let makes a variable",
   "The variable has a name but no value yet. Give it one first."
  ],
  [
   "index out of bounds|isn't in the list",
   "vecs",
   "Vec, Rust's list",
   "That position isn't in the list. Counting starts at 0, so the last one is the length minus 1."
  ],
  [
   "divide by zero|by zero",
   "numbers",
   "Dividing whole numbers",
   "Nothing can be divided by 0. Check for 0 with an if first."
  ],
  [
   "overflowed its stack",
   "functions",
   "Get an answer back",
   "A function kept calling itself and never stopped. It needs an if that ends it."
  ],
  [
   "with overflow|arithmetic.*overflow|out of range for",
   "numbers",
   "Big and small boxes for numbers",
   "The number doesn't fit in its type. Use a bigger type, like i64, or check before you add."
  ],
  [
   "ParseIntError|ParseFloatError|invalid digit",
   "input",
   "From text to a number",
   "The text wasn't a number, so it couldn't be turned into one. Use .trim() first, and match or unwrap_or if people may type anything."
  ],
  [
   "called `Option::unwrap",
   "option",
   "A spare value",
   "There was nothing inside this Option, so unwrap stopped the program. Use match, if let or unwrap_or."
  ],
  [
   "called `Result::unwrap",
   "result",
   "Result: it worked, or here's why not",
   "This Result held an error, so unwrap stopped the program. Use match to deal with both cases."
  ],
  [
   "call stack|kept calling itself",
   "functions",
   "Get an answer back",
   "A function kept calling itself and never stopped. It needs an if that ends it."
  ],
  [
   "never ends|went on and on",
   "while",
   "loop and break",
   "The program kept running for a long time, so it was stopped. Something inside the loop has to change, or it needs a break."
  ],
  [
   "bumped into|crashed into",
   "sensors",
   "Ask, then act",
   "The robot drove into something. Let it look before each step."
  ],
  [
   "expected `;`|expected one of|unclosed delimiter|mismatched closing|unterminated|this file contains",
   "print",
   "When Rust says no",
   "Something is missing here. Look for a semicolon, a bracket or a quote, on that line or the one above it."
  ],
  [
   "panicked",
   "debug",
   "Two kinds of trouble",
   "The program started, then hit something it couldn't do and stopped. The message says what."
  ]
 ],
 "try": [
  "How do I change a variable?",
  "What does borrow mean?",
  "What does mut mean?",
  "How do I make a list?"
 ],
 "unknown": [
  "debug",
  "How to read a Rust error"
 ]
};
