// Made by build.py from packs/python/content. Edit those, not this.
(window.LESSONS ??= {})["python"] = [
 {
  "id": "basics",
  "title": "The basics",
  "blurb": "You probably know a lot of this already. Dip in anywhere, or take the quick check to clear it in a few minutes.",
  "topics": [
   {
    "id": "print",
    "title": "Print",
    "glyph": "print()",
    "blurb": "Make the computer talk",
    "steps": [
     {
      "kind": "code",
      "title": "Say something",
      "id": "print-1",
      "text": "`print()` shows whatever you put in the brackets. Words need quotes. Numbers don't.\n\nAnything after a `#` is a note for people. Python skips it.\n\nPress **Run**. Then change the words and run it again.",
      "code": "# This line is a note. Python skips it.\nprint(\"Hello, workshop!\")\nprint(2026)\nprint(\"Motors:\", 2)\n"
     },
     {
      "kind": "predict",
      "title": "Text or maths?",
      "id": "print-2",
      "text": "",
      "code": "print(\"2\" + \"2\")\n",
      "options": [
       "4",
       "22",
       "2 + 2",
       "Error"
      ],
      "why": "The quotes make them text. Adding two pieces of text sticks them together.",
      "answer": 1
     },
     {
      "kind": "code",
      "title": "Control the gaps",
      "id": "print-3",
      "text": "`print()` normally puts a space between things and starts a new line at the end. You can change both with `sep` and `end`.\n\nChange the code so it prints `3...2...1...GO` on **one line**.",
      "code": "print(3, 2, 1, \"GO\")\n",
      "check": "need(lines == [\"3...2...1...GO\"], f\"I want exactly 3...2...1...GO. You printed: {out.strip()}\")",
      "solution": "print(3, 2, 1, \"GO\", sep=\"...\")",
      "hints": [
       "The thing between each item is three dots. Which setting controls what goes between?",
       "Add `sep=\"...\"` inside the brackets, after a comma."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: draw with letters",
      "id": "print-4",
      "text": "Print this robot face. It has to match exactly, spaces included.\n\n`[=====]`\n`| o o |`\n`|  -  |`\n`[=====]`",
      "code": "print(\"[=====]\")\n",
      "check": "want = [\"[=====]\", \"| o o |\", \"|  -  |\", \"[=====]\"]\nneed(len(lines) == 4, f\"The face has 4 lines. You printed {len(lines)}.\")\nfor i, (a, b) in enumerate(zip(lines, want), 1):\n    need(a == b, f\"Line {i} should be {b} but you have {a}\")",
      "solution": "print(\"[=====]\")\nprint(\"| o o |\")\nprint(\"|  -  |\")\nprint(\"[=====]\")",
      "hints": [
       "Use one `print()` for each line of the face."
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
      "title": "What a program is",
      "text": "A program is a list of instructions. The computer follows them one at a time, from top to bottom, exactly as written. It never guesses what you meant.\n\n`print()` is the instruction that shows something on the screen. The brackets hold what to show.",
      "walk": "print(\"Hello\")\nprint(\"I have\", 2, \"motors\")\nprint(\"Bye\")",
      "short": "Python runs line by line, top to bottom. Text goes in quotes. `print()` shows it.",
      "trace": [
       [
        1,
        [],
        "Hello\n",
        "Python reads line 1 and shows the text. The quotes don't get printed."
       ],
       [
        2,
        [],
        "I have 2 motors\n",
        "Commas let you print several things. Python puts a space between them."
       ],
       [
        3,
        [],
        "Bye\n",
        "Then the last line. The program ends when there are no more lines."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Text or number?",
      "text": "Quotes make something **text**. Without quotes, `2` is a number that Python can count with. With quotes, `\"2\"` is only a shape on paper, like a sticker.\n\nSo `+` does two jobs. Between numbers it adds. Between pieces of text it sticks them together.",
      "walk": "print(3 + 4)\nprint(\"3\" + \"4\")\nprint(\"robot\" + \"arm\")\nprint(\"ha\" * 3)",
      "short": "Quotes mean text. `+` adds numbers, but joins text.",
      "trace": [
       [
        1,
        [],
        "7\n",
        "Two numbers, so add them."
       ],
       [
        2,
        [],
        "34\n",
        "Two pieces of text, so stick them together."
       ],
       [
        3,
        [],
        "robotarm\n",
        "The same with words. No space unless you put one in."
       ],
       [
        4,
        [],
        "hahaha\n",
        "Text times 3 is the text three times."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "sep and end",
      "text": "`print()` has two settings you can change. `sep` is what goes **between** the things. `end` is what goes **after** the last one. Normally `sep` is a space and `end` starts a new line.",
      "walk": "print(\"A\", \"B\", \"C\", sep=\"-\")\nprint(\"left\", end=\" \")\nprint(\"right\")",
      "short": "`sep=\"-\"` changes the gaps. `end=\" \"` keeps the next print on the same line.",
      "trace": [
       [
        1,
        [],
        "A-B-C\n",
        "The dashes go between the items."
       ],
       [
        2,
        [],
        "left ",
        "`end=\" \"` means don't start a new line. Just add a space."
       ],
       [
        3,
        [],
        "right\n",
        "So this carries on along the same line."
       ]
      ]
     }
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "",
     "code": "print(\"Go\", \"robot\", sep=\"-\")\n",
     "options": [
      "Go robot",
      "Go-robot",
      "\"Go\"-\"robot\"",
      "Error"
     ],
     "why": "`sep` sets what goes between the things you print.",
     "answer": 1
    }
   },
   {
    "id": "vars",
    "title": "Variables",
    "glyph": "speed = 5",
    "blurb": "Names for things you want to keep",
    "steps": [
     {
      "kind": "code",
      "title": "Give it a name",
      "id": "vars-1",
      "text": "A variable is a box with a name. Use the name and Python looks in the box.\n\nRun it, then change `speed` to 80. Notice that you only have to change it in one place.",
      "code": "speed = 50\nprint(\"Left motor:\", speed)\nprint(\"Right motor:\", speed)\n"
     },
     {
      "kind": "predict",
      "title": "Which value wins?",
      "id": "vars-2",
      "text": "",
      "code": "power = 10\npower = power + 5\npower = power * 2\nprint(power)\n",
      "options": [
       "10",
       "25",
       "30",
       "20"
      ],
      "why": "Python works from top to bottom: 10, then 15, then 30. The right side is worked out first, then stored.",
      "answer": 2
     },
     {
      "kind": "code",
      "title": "Fix the swap",
      "id": "vars-3",
      "text": "This should swap the two motor speeds, but both end up the same. Fix it.",
      "code": "left = 30\nright = 70\n\nleft = right\nright = left\n\nprint(left, right)\n",
      "check": "need(ns.get(\"left\") == 70 and ns.get(\"right\") == 30, f\"left should be 70 and right should be 30. Yours are {ns.get('left')} and {ns.get('right')}.\")\nneed(code.count(\"70\") == 1 and code.count(\"30\") == 1, \"Swap them without typing the numbers 30 or 70 again.\")",
      "solution": "left = 30\nright = 70\n\nspare = left\nleft = right\nright = spare\n\nprint(left, right)",
      "hints": [
       "After `left = right`, the number 30 is gone. Save it somewhere first.",
       "Try a spare variable: `spare = left`. Python also has a shortcut: `left, right = right, left`."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: battery log",
      "id": "vars-4",
      "text": "A battery starts at 100. It loses 15, then loses 20, then gains 5 from charging.\n\nUse **one** variable called `battery`, update it three times, and print it after each change. You should see 85, 65, 70.",
      "code": "battery = 100\n",
      "check": "need([l.split()[-1] if l.split() else \"\" for l in lines] == [\"85\", \"65\", \"70\"], \"I want three lines ending in 85, 65 and 70.\")\nneed(ns.get(\"battery\") == 70, \"At the end, battery should be 70.\")\nneed(code.count(\"battery\") >= 7, \"Update battery using its old value, like battery = battery - 15.\")",
      "solution": "battery = 100\nbattery -= 15\nprint(battery)\nbattery -= 20\nprint(battery)\nbattery += 5\nprint(battery)",
      "hints": [
       "`battery = battery - 15` takes 15 away. The short way is `battery -= 15`."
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
      "title": "A name for a value",
      "text": "Think of a variable as a labelled box. `speed = 5` makes a box called speed and puts 5 in it. Later, when you write `speed`, Python looks in the box.\n\nThe `=` doesn't mean \"equal\" like in maths. It means **put this value in this box**.",
      "walk": "speed = 5\ntime = 3\ndistance = speed * time\nspeed = 10\nprint(distance)",
      "short": "`name = value` stores a value. The right side is worked out first. Changing one box later doesn't change the others.",
      "trace": [
       [
        1,
        [
         [
          "speed",
          "5"
         ]
        ],
        "",
        "A new box called speed, holding 5."
       ],
       [
        2,
        [
         [
          "speed",
          "5"
         ],
         [
          "time",
          "3"
         ]
        ],
        "",
        "Another box."
       ],
       [
        3,
        [
         [
          "speed",
          "5"
         ],
         [
          "time",
          "3"
         ],
         [
          "distance",
          "15"
         ]
        ],
        "",
        "Python looks in both boxes, works out 5 times 3, and stores 15."
       ],
       [
        4,
        [
         [
          "speed",
          "10"
         ],
         [
          "time",
          "3"
         ],
         [
          "distance",
          "15"
         ]
        ],
        "",
        "speed changes to 10. Look at distance: it stays the same."
       ],
       [
        5,
        [
         [
          "speed",
          "10"
         ],
         [
          "time",
          "3"
         ],
         [
          "distance",
          "15"
         ]
        ],
        "15\n",
        "distance was worked out earlier, so it's still 15."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Updating a variable",
      "text": "`score = score + 1` looks impossible in maths. In Python it's fine, because the right side happens first: take the old score, add 1, store the answer back in the same box.\n\nIt's so common that there's a short way: `score += 1`. There's `-=`, `*=` and `/=` too.",
      "walk": "score = 0\nscore = score + 10\nscore += 5\nscore -= 3\nprint(score)",
      "short": "`x += 5` means \"add 5 to x\". `-=`, `*=` and `/=` work the same way.",
      "trace": [
       [
        1,
        [
         [
          "score",
          "0"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "score",
          "10"
         ]
        ],
        "",
        "Old score is 0. 0 + 10 is 10. Store it back."
       ],
       [
        3,
        [
         [
          "score",
          "15"
         ]
        ],
        "",
        "The short way. The same as `score = score + 5`."
       ],
       [
        4,
        [
         [
          "score",
          "12"
         ]
        ],
        "",
        "`-=` takes away."
       ],
       [
        5,
        [
         [
          "score",
          "12"
         ]
        ],
        "12\n",
        ""
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Swapping two boxes",
      "text": "You have juice in one cup and milk in another, and want to swap them. You can't pour one into the other. You need a **third cup**.\n\nIt's the same with variables. Putting a new value in a box throws the old one away, so save it somewhere first.",
      "walk": "juice = \"red cup\"\nmilk = \"blue cup\"\nspare = juice\njuice = milk\nmilk = spare\nprint(juice, milk)",
      "short": "A new value wipes out the old one. Save it in a spare variable first.",
      "trace": [
       [
        1,
        [
         [
          "juice",
          "'red cup'"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "juice",
          "'red cup'"
         ],
         [
          "milk",
          "'blue cup'"
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "juice",
          "'red cup'"
         ],
         [
          "milk",
          "'blue cup'"
         ],
         [
          "spare",
          "'red cup'"
         ]
        ],
        "",
        "Keep a copy of the first value in a spare box."
       ],
       [
        4,
        [
         [
          "juice",
          "'blue cup'"
         ],
         [
          "milk",
          "'blue cup'"
         ],
         [
          "spare",
          "'red cup'"
         ]
        ],
        "",
        "Now it's safe to replace it."
       ],
       [
        5,
        [
         [
          "juice",
          "'blue cup'"
         ],
         [
          "milk",
          "'red cup'"
         ],
         [
          "spare",
          "'red cup'"
         ]
        ],
        "",
        "Get the saved value back out of the spare."
       ],
       [
        6,
        [
         [
          "juice",
          "'blue cup'"
         ],
         [
          "milk",
          "'red cup'"
         ],
         [
          "spare",
          "'red cup'"
         ]
        ],
        "blue cup red cup\n",
        "Swapped."
       ]
      ]
     }
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "",
     "code": "a = 5\nb = a\na = 10\nprint(b)\n",
     "options": [
      "5",
      "10",
      "a",
      "Error"
     ],
     "why": "`b = a` copies the value at that moment. Changing `a` later does not change `b`.",
     "answer": 0
    }
   },
   {
    "id": "numbers",
    "title": "Numbers",
    "glyph": "17 // 5",
    "blurb": "Maths that robots need",
    "steps": [
     {
      "kind": "code",
      "title": "Every maths sign",
      "id": "numbers-1",
      "text": "Run this. Before you look, guess which lines give a decimal.\n\nTry changing 7 and 2 to other numbers.",
      "code": "print(\"add     \", 7 + 2)\nprint(\"times   \", 7 * 2)\nprint(\"divide  \", 7 / 2)\nprint(\"whole   \", 7 // 2)\nprint(\"left    \", 7 % 2)\nprint(\"power   \", 7 ** 2)\n"
     },
     {
      "kind": "predict",
      "title": "Which goes first?",
      "id": "numbers-2",
      "text": "",
      "code": "print(2 + 3 * 4)\n",
      "options": [
       "20",
       "14",
       "24",
       "9"
      ],
      "why": "Multiplying happens before adding, like in maths class. Use brackets to change the order.",
      "answer": 1
     },
     {
      "kind": "code",
      "title": "How many turns?",
      "id": "numbers-3",
      "text": "A robot wheel travels 20 cm in one full turn. The robot needs to go 150 cm.\n\nWork out `turns`, the number of wheel turns, and print it. Let Python do the maths.",
      "code": "distance = 150\nper_turn = 20\nturns = 0\nprint(turns)\n",
      "check": "need(ns.get(\"turns\") == 7.5, f\"turns should be 7.5, yours is {ns.get('turns')}.\")\nneed(\"7.5\" not in code, \"Let Python work out 7.5 from distance and per_turn.\")\nneed(7.5 in numbers(out), \"Print turns too.\")",
      "solution": "distance = 150\nper_turn = 20\nturns = distance / per_turn\nprint(turns)",
      "hints": [
       "How many 20s fit in 150? Which sign gives decimals?"
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: seconds to minutes",
      "id": "numbers-4",
      "text": "A robot ran for 500 seconds. Print it as minutes and seconds: `8 min 20 sec`.\n\nIt has to work if someone changes `total` too.",
      "code": "total = 500\n",
      "check": "r = with_values(total=500)\nneed(r.lines and r.lines[-1] == \"8 min 20 sec\", f\"For 500 seconds I want 8 min 20 sec. I got: {r.out.strip()}\")\nr = with_values(total=135)\nneed(r.lines and r.lines[-1] == \"2 min 15 sec\", \"It works for 500, but when I changed total to 135 I didn't get 2 min 15 sec.\")",
      "solution": "total = 500\nminutes = total // 60\nseconds = total % 60\nprint(minutes, \"min\", seconds, \"sec\")",
      "hints": [
       "`total // 60` gives whole minutes.",
       "`total % 60` gives the seconds left over."
      ]
     }
    ],
    "flow": [
     "L1",
     "L2",
     1,
     2,
     3,
     "L3",
     4
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "Two kinds of dividing",
      "text": "Say you have 17 sweets and bags that hold 5. You can ask two questions:\n\n- How many **full bags**? 3. That's `17 // 5`.\n- How many are **left over**? 2. That's `17 % 5`.\n\nNormal dividing, `17 / 5`, gives 3.4, which is no use for bags.",
      "walk": "sweets = 17\nbags = sweets // 5\nleft = sweets % 5\nexact = sweets / 5\nprint(bags, left, exact)",
      "short": "`//` for whole times, `%` for what's left, `/` for the exact answer.",
      "trace": [
       [
        1,
        [
         [
          "sweets",
          "17"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "sweets",
          "17"
         ],
         [
          "bags",
          "3"
         ]
        ],
        "",
        "`//` counts the full bags."
       ],
       [
        3,
        [
         [
          "sweets",
          "17"
         ],
         [
          "bags",
          "3"
         ],
         [
          "left",
          "2"
         ]
        ],
        "",
        "`%` gives what's left over. It's called the remainder."
       ],
       [
        4,
        [
         [
          "sweets",
          "17"
         ],
         [
          "bags",
          "3"
         ],
         [
          "left",
          "2"
         ],
         [
          "exact",
          "3.4"
         ]
        ],
        "",
        "`/` gives the exact answer, as a decimal."
       ],
       [
        5,
        [
         [
          "sweets",
          "17"
         ],
         [
          "bags",
          "3"
         ],
         [
          "left",
          "2"
         ],
         [
          "exact",
          "3.4"
         ]
        ],
        "3 2 3.4\n",
        ""
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Maths signs, and which goes first",
      "text": "`+` and `-` look the way you know. Times is `*` and divide is `/`. Two stars, `**`, mean \"to the power of\", so `5 ** 2` is 5 times 5.\n\nPython does `*` and `/` **before** `+` and `-`, just like in maths class. Brackets go first of all.",
      "walk": "print(10 - 2 * 3)\nprint((10 - 2) * 3)\nprint(5 ** 2)\nprint(8 / 2)",
      "short": "`*` and `/` go before `+` and `-`. Use brackets to choose the order yourself.",
      "trace": [
       [
        1,
        [],
        "4\n",
        "Times first: 2 * 3 is 6. Then 10 - 6."
       ],
       [
        2,
        [],
        "24\n",
        "Brackets first: 10 - 2 is 8. Then times 3."
       ],
       [
        3,
        [],
        "25\n",
        "5 times 5."
       ],
       [
        4,
        [],
        "4.0\n",
        "Dividing with `/` always gives a decimal, even when it comes out even."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "What % is good for",
      "text": "`%` looks odd, but coders use it all the time. If `n % 2` is 0, nothing is left over after sharing by 2, so `n` is even. It also makes numbers go round in a circle, like a clock.",
      "walk": "n = 14\nprint(n % 2)\nhour = 22\nhour = (hour + 5) % 24\nprint(hour)",
      "short": "`n % 2 == 0` tests for even. `% 24` wraps round after 23.",
      "trace": [
       [
        1,
        [
         [
          "n",
          "14"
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
          "14"
         ]
        ],
        "0\n",
        "0 left over, so 14 is even."
       ],
       [
        3,
        [
         [
          "n",
          "14"
         ],
         [
          "hour",
          "22"
         ]
        ],
        "",
        ""
       ],
       [
        4,
        [
         [
          "n",
          "14"
         ],
         [
          "hour",
          "3"
         ]
        ],
        "",
        "22 + 5 is 27. There are only 24 hours, so take 24 away: 3 in the morning."
       ],
       [
        5,
        [
         [
          "n",
          "14"
         ],
         [
          "hour",
          "3"
         ]
        ],
        "3\n",
        ""
       ]
      ]
     }
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "",
     "code": "print(17 // 5, 17 % 5)\n",
     "options": [
      "3.4 2",
      "3 2",
      "3 0.4",
      "2 3"
     ],
     "why": "`//` is how many whole times 5 fits. `%` is what's left over.",
     "answer": 1
    }
   },
   {
    "id": "text",
    "title": "Text",
    "glyph": "f\"{name}\"",
    "blurb": "Build sentences with f-strings",
    "steps": [
     {
      "kind": "code",
      "title": "Meet the f-string",
      "id": "text-1",
      "text": "Put an `f` before the quotes, then drop variables into `{ }`. It beats lots of commas and plus signs.\n\nRun it. Then add the robot's top speed to the sentence.",
      "code": "name = \"Bolt\"\nwheels = 4\ntop_speed = 12\nprint(f\"{name} has {wheels} wheels.\")\n"
     },
     {
      "kind": "predict",
      "title": "Spot the missing f",
      "id": "text-2",
      "text": "",
      "code": "bot = \"Zip\"\nprint(\"Hello {bot}\")\n",
      "options": [
       "Hello Zip",
       "Hello {bot}",
       "Hello bot",
       "Error"
      ],
      "why": "Without the `f`, it's plain text and the braces are printed as they are.",
      "answer": 1
     },
     {
      "kind": "code",
      "title": "Tidy decimals",
      "id": "text-3",
      "text": "Sensors give messy numbers. `{value:.1f}` shows one digit after the dot.\n\nMake it print `Distance: 23.46 cm`, with two digits after the dot.",
      "code": "reading = 23.456789\nprint(f\"Distance: {reading} cm\")\n",
      "check": "need(lines == [\"Distance: 23.46 cm\"], f\"I want: Distance: 23.46 cm. You printed: {out.strip()}\")\nneed(\"23.456789\" in src, \"Leave the reading as it is and tidy it when you print.\")",
      "solution": "reading = 23.456789\nprint(f\"Distance: {reading:.2f} cm\")",
      "hints": [
       "The number before the `f` says how many digits."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: name badge",
      "id": "text-4",
      "text": "Make a badge from the two variables. It should print exactly:\n\n`*** MIRA ***`\n`Mira has 4 letters`\n\nUse `.upper()` for capitals and `len()` to count letters. It has to work for any name.",
      "code": "name = \"Mira\"\n",
      "check": "need(with_values(name=\"Mira\").lines == [\"*** MIRA ***\", \"Mira has 4 letters\"], \"With the name Mira, compare your two lines with the example, letter by letter.\")\nr = with_values(name=\"Robin\")\nneed(r.lines == [\"*** ROBIN ***\", \"Robin has 5 letters\"], \"It works for Mira, but not when I change the name to Robin.\")",
      "solution": "name = \"Mira\"\nprint(f\"*** {name.upper()} ***\")\nprint(f\"{name} has {len(name)} letters\")",
      "hints": [
       "You can call things inside the braces: `{name.upper()}`."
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
      "title": "Joining text and values",
      "text": "Computers treat text and numbers as different kinds of thing. You can't add `\"Score: \"` and `5`. An f-string solves this: put `f` before the quotes and Python fills in whatever is in the `{ }`.\n\nIt's like a form with blanks to fill in.",
      "walk": "name = \"Zip\"\npoints = 7\nline = f\"{name} has {points} points\"\nprint(line)\nprint(f\"Double is {points * 2}\")",
      "short": "`f\"Hi {name}\"` puts the value of name into the text. Forget the `f` and you see the braces.",
      "trace": [
       [
        1,
        [
         [
          "name",
          "'Zip'"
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
          "'Zip'"
         ],
         [
          "points",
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
          "name",
          "'Zip'"
         ],
         [
          "points",
          "7"
         ],
         [
          "line",
          "'Zip has 7 points'"
         ]
        ],
        "",
        "Python fills each blank from the boxes, and makes one piece of text."
       ],
       [
        4,
        [
         [
          "name",
          "'Zip'"
         ],
         [
          "points",
          "7"
         ],
         [
          "line",
          "'Zip has 7 points'"
         ]
        ],
        "Zip has 7 points\n",
        ""
       ],
       [
        5,
        [
         [
          "name",
          "'Zip'"
         ],
         [
          "points",
          "7"
         ],
         [
          "line",
          "'Zip has 7 points'"
         ]
        ],
        "Double is 14\n",
        "You can do sums inside the braces too."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Tidy decimals",
      "text": "Sensors and sums give long decimals. Inside the `{ }` of an f-string, add a colon and a format after the value. `.1f` means \"one digit after the dot\".\n\nIt only changes how the number is **shown**. The variable keeps its full value.",
      "walk": "temp = 21.6789\nprint(f\"{temp:.1f}\")\nprint(f\"{temp:.3f}\")\nprint(f\"{temp:.0f}\")\nprint(temp)",
      "short": "`{value:.1f}` shows one digit after the dot. Change the 1 for more or fewer.",
      "trace": [
       [
        1,
        [
         [
          "temp",
          "21.6789"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "temp",
          "21.6789"
         ]
        ],
        "21.7\n",
        "One digit after the dot. Python rounds it for you."
       ],
       [
        3,
        [
         [
          "temp",
          "21.6789"
         ]
        ],
        "21.679\n",
        "Three digits."
       ],
       [
        4,
        [
         [
          "temp",
          "21.6789"
         ]
        ],
        "22\n",
        "None at all."
       ],
       [
        5,
        [
         [
          "temp",
          "21.6789"
         ]
        ],
        "21.6789\n",
        "The real value hasn't changed."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Text has tools",
      "text": "Text comes with tools built in. You use them with a dot: `name.upper()`. The original doesn't change. You get a new piece of text back, so store it if you want to keep it.",
      "walk": "word = \"robot\"\nloud = word.upper()\nsize = len(word)\nprint(word, loud, size)",
      "short": "`.upper()`, `.lower()`, `.strip()` and `.replace()` give back new text. `len()` counts letters.",
      "trace": [
       [
        1,
        [
         [
          "word",
          "'robot'"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "word",
          "'robot'"
         ],
         [
          "loud",
          "'ROBOT'"
         ]
        ],
        "",
        "`.upper()` gives a new text in capitals."
       ],
       [
        3,
        [
         [
          "word",
          "'robot'"
         ],
         [
          "loud",
          "'ROBOT'"
         ],
         [
          "size",
          "5"
         ]
        ],
        "",
        "`len()` counts the characters."
       ],
       [
        4,
        [
         [
          "word",
          "'robot'"
         ],
         [
          "loud",
          "'ROBOT'"
         ],
         [
          "size",
          "5"
         ]
        ],
        "robot ROBOT 5\n",
        "word is still in small letters."
       ]
      ]
     }
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "",
     "code": "n = 3\nprint(f\"{n} bots, {n * 2} wheels\")\n",
     "options": [
      "{n} bots, {n * 2} wheels",
      "3 bots, 6 wheels",
      "n bots, 6 wheels",
      "Error"
     ],
     "why": "In an f-string, anything inside `{ }` is worked out and dropped into the text.",
     "answer": 1
    }
   },
   {
    "id": "input",
    "title": "Input",
    "glyph": "input()",
    "blurb": "Ask a question, use the answer",
    "steps": [
     {
      "kind": "code",
      "title": "Ask and answer",
      "id": "input-1",
      "text": "`input()` waits for you to type something. Run it and answer in the output box.",
      "code": "name = input(\"What's your robot called? \")\nprint(f\"Powering up {name}...\")\n"
     },
     {
      "kind": "code",
      "title": "Fix the adder",
      "id": "input-2",
      "text": "This should add two numbers, but 2 and 3 gives 23. Fix it.",
      "code": "a = input(\"First number: \")\nb = input(\"Second number: \")\nprint(a + b)\n",
      "check": "need(5 in numbers(run(\"2\", \"3\").lines[-1]), f\"I typed 2 and 3 and got: {run('2', '3').lines[-1]}\")\nneed(41 in numbers(run(\"40\", \"1\").lines[-1]), \"I typed 40 and 1 and didn't get 41.\")",
      "solution": "a = int(input(\"First number: \"))\nb = int(input(\"Second number: \"))\nprint(a + b)",
      "hints": [
       "What `input()` gives you is text, even if it looks like a number.",
       "Wrap each one: `int(input(\"First number: \"))`."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: trip planner",
      "id": "input-3",
      "text": "Ask for a distance in cm, then a speed in cm per second (in that order). Print how many seconds the trip takes.\n\nFor 100 and 20 the last line should be `5.0 seconds`.",
      "code": "distance = input(\"Distance in cm: \")\n",
      "check": "r = run(\"100\", \"20\")\nneed(5 in numbers(r.lines[-1]) and \"second\" in r.lines[-1].lower(), f\"For 100 and 20 I want 5.0 seconds. I got: {r.lines[-1] if r.lines else 'nothing'}\")\nr = run(\"45\", \"10\")\nneed(4.5 in numbers(r.lines[-1]), \"For 45 and 10 I want 4.5 seconds.\")",
      "solution": "distance = float(input(\"Distance in cm: \"))\nspeed = float(input(\"Speed in cm per second: \"))\nprint(f\"{distance / speed} seconds\")",
      "hints": [
       "Time is distance divided by speed.",
       "Turn both answers into numbers with `int()` or `float()` first."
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
      "title": "input gives you text",
      "text": "`input(\"Name? \")` shows a question, waits, and hands you what the person typed.\n\nThe surprise is that it's **always text**, even if they type 5. Text `\"5\"` and the number `5` are different things, like a drawing of an apple and an apple. `int()` turns the text into a number.\n\nBelow, pretend the person typed 5.",
      "walk": "typed = \"5\"\nprint(typed * 2)\nnumber = int(typed)\nprint(number * 2)",
      "short": "Use `int(input(\"...\"))` for whole numbers and `float(input(\"...\"))` for decimals.",
      "trace": [
       [
        1,
        [
         [
          "typed",
          "'5'"
         ]
        ],
        "",
        "This is what `input()` gives you: 5 with quotes round it."
       ],
       [
        2,
        [
         [
          "typed",
          "'5'"
         ]
        ],
        "55\n",
        "Text times 2 is the text twice."
       ],
       [
        3,
        [
         [
          "typed",
          "'5'"
         ],
         [
          "number",
          "5"
         ]
        ],
        "",
        "`int()` makes a real number. The quotes are gone."
       ],
       [
        4,
        [
         [
          "typed",
          "'5'"
         ],
         [
          "number",
          "5"
         ]
        ],
        "10\n",
        "Now the sum works."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Decimals from input",
      "text": "`int()` only understands whole numbers. If someone may type 2.5, use `float()`, which makes a decimal number. It's fine with whole numbers too.\n\nYou can put `float()` right round the `input()`: the inside runs first, then the outside. Below, pretend the person typed 2.5.",
      "walk": "typed = \"2.5\"\nlength = float(typed)\nprint(length * 2)\nprint(f\"{length / 2} metres\")",
      "short": "`int()` for whole numbers, `float()` for decimals. Both can wrap `input()`: `float(input(\"Length? \"))`.",
      "trace": [
       [
        1,
        [
         [
          "typed",
          "'2.5'"
         ]
        ],
        "",
        "What `input()` would give you: text."
       ],
       [
        2,
        [
         [
          "typed",
          "'2.5'"
         ],
         [
          "length",
          "2.5"
         ]
        ],
        "",
        "Now it's a decimal number."
       ],
       [
        3,
        [
         [
          "typed",
          "'2.5'"
         ],
         [
          "length",
          "2.5"
         ]
        ],
        "5.0\n",
        "So sums work."
       ],
       [
        4,
        [
         [
          "typed",
          "'2.5'"
         ],
         [
          "length",
          "2.5"
         ]
        ],
        "1.25 metres\n",
        "And you can put a sum inside an f-string."
       ]
      ]
     }
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "What happens if the person types 5?",
     "code": "n = input(\"Number? \")\nprint(n * 2)\n",
     "options": [
      "10",
      "55",
      "5 5",
      "Error"
     ],
     "answers": [
      "5"
     ],
     "why": "`input()` always gives text. Text times 2 is the text twice. Use `int()` to turn it into a number.",
     "answer": 1
    }
   },
   {
    "id": "if",
    "title": "Decisions",
    "glyph": "if x < 10:",
    "blurb": "Do different things at different times",
    "steps": [
     {
      "kind": "code",
      "title": "If, elif, else",
      "id": "if-1",
      "text": "Python checks from the top and runs the **first** branch that is true. Then it skips the rest.\n\nYou can compare with:\n\n- `<` less than, `>` more than\n- `<=` less than or the same, `>=` more than or the same\n- `==` the same, `!=` not the same\n\nOne `=` stores a value. Two `==` ask a question.\n\nChange `distance` until you have seen all three messages.",
      "code": "distance = 15\n\nif distance < 10:\n    print(\"STOP! Wall ahead\")\nelif distance < 30:\n    print(\"Slow down\")\nelse:\n    print(\"Full speed\")\n"
     },
     {
      "kind": "predict",
      "title": "Two ifs",
      "id": "if-2",
      "text": "",
      "code": "battery = 15\nif battery < 50:\n    print(\"low\", end=\" \")\nif battery < 20:\n    print(\"very low\", end=\" \")\n",
      "options": [
       "low",
       "very low",
       "low very low",
       "nothing"
      ],
      "why": "These are two separate `if`s, so both get checked. With `elif`, only the first would run.",
      "answer": 2
     },
     {
      "kind": "arrange",
      "title": "Put it in order",
      "id": "if-3",
      "text": "Build a program that prints `Charge me` when the battery is under 20 and `Ready` when it isn't. One line is not needed.",
      "code": "battery = 12\nif battery < 20:\n    print(\"Charge me\")\nelse:\n    print(\"Ready\")\n",
      "extra": "if battery > 20:",
      "check": "for b, want in [(12, \"Charge me\"), (50, \"Ready\"), (20, \"Ready\")]:\n    r = with_values(battery=b)\n    need(r.out.strip() == want, f\"When the battery is {'exactly ' if b == 20 else ''}{b}, it should print {want}.\")"
     },
     {
      "kind": "code",
      "title": "Two things at once",
      "id": "if-4",
      "text": "`and` needs both parts to be true. `or` needs at least one. `not` flips it.\n\nThe robot may drive only if the battery is above 20 **and** the path is clear. Fix the condition.",
      "code": "battery = 10\npath_clear = True\n\nif battery > 20 or path_clear:\n    print(\"Drive\")\nelse:\n    print(\"Wait\")\n",
      "check": "def t(b, p):\n    return with_values(battery=b, path_clear=p).out.strip()\nneed(t(10, True) == \"Wait\", \"With battery 10 and a clear path it should print Wait.\")\nneed(t(90, True) == \"Drive\", \"With battery 90 and a clear path it should print Drive.\")\nneed(t(90, False) == \"Wait\", \"With battery 90 and a blocked path it should print Wait.\")",
      "solution": "battery = 10\npath_clear = True\n\nif battery > 20 and path_clear:\n    print(\"Drive\")\nelse:\n    print(\"Wait\")",
      "hints": [
       "Only one word needs to change."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: light sensor",
      "id": "if-5",
      "text": "Ask for a light reading from 0 to 100. Print:\n\n- `dark` if it's under 30\n- `normal` from 30 to 70\n- `bright` above 70\n- `broken sensor` if it's below 0 or above 100",
      "code": "light = int(input(\"Light reading: \"))\n",
      "check": "for v, want in [(\"10\",\"dark\"),(\"30\",\"normal\"),(\"70\",\"normal\"),(\"71\",\"bright\"),(\"100\",\"bright\"),(\"-5\",\"broken sensor\"),(\"120\",\"broken sensor\"),(\"0\",\"dark\")]:\n    r = run(v)\n    need(r.lines and r.lines[-1].endswith(want), f\"For {v} I want {want}. I got: {r.lines[-1] if r.lines else 'nothing'}\")",
      "solution": "light = int(input(\"Light reading: \"))\nif light < 0 or light > 100:\n    print(\"broken sensor\")\nelif light < 30:\n    print(\"dark\")\nelif light <= 70:\n    print(\"normal\")\nelse:\n    print(\"bright\")",
      "hints": [
       "Check for the broken sensor first. Then the rest gets easier.",
       "`if light < 0 or light > 100:`"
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
     4,
     5
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "Asking yes or no questions",
      "text": "Before Python can decide, it has to ask a question with a yes or no answer. In Python the answers are `True` and `False`.\n\n`battery < 20` asks \"is battery less than 20?\" You can ask about text too: `colour == \"red\"`.",
      "walk": "battery = 15\nlow = battery < 20\nfull = battery == 100\nprint(low, full)",
      "short": "`<`, `>`, `<=`, `>=`, `==` and `!=` ask questions. The answer is True or False. One `=` stores, two `==` ask.",
      "trace": [
       [
        1,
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
        2,
        [
         [
          "battery",
          "15"
         ],
         [
          "low",
          "True"
         ]
        ],
        "",
        "Is 15 less than 20? Yes, so the answer is True."
       ],
       [
        3,
        [
         [
          "battery",
          "15"
         ],
         [
          "low",
          "True"
         ],
         [
          "full",
          "False"
         ]
        ],
        "",
        "`==` asks \"are these the same?\" 15 isn't 100, so False."
       ],
       [
        4,
        [
         [
          "battery",
          "15"
         ],
         [
          "low",
          "True"
         ],
         [
          "full",
          "False"
         ]
        ],
        "True False\n",
        ""
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "if, elif, else",
      "text": "Think of `if` as a fork in the road. Python takes **one** path. It checks each question from the top, and goes down the first path where the answer is yes.\n\nThe colon says \"here's what to do\", and the lines pushed in belong to that path.",
      "walk": "light = 45\nif light < 30:\n    print(\"dark\")\nelif light < 70:\n    print(\"normal\")\nelse:\n    print(\"bright\")\nprint(\"done\")",
      "short": "Only the first true branch runs. `else` catches everything left. Indented lines belong to the branch above them.",
      "trace": [
       [
        1,
        [
         [
          "light",
          "45"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "light",
          "45"
         ]
        ],
        "",
        "Is 45 less than 30? No. Skip the lines pushed in."
       ],
       [
        4,
        [
         [
          "light",
          "45"
         ]
        ],
        "",
        "Is 45 less than 70? Yes! Go down this path."
       ],
       [
        5,
        [
         [
          "light",
          "45"
         ]
        ],
        "normal\n",
        "The other path, `else`, is skipped."
       ],
       [
        8,
        [
         [
          "light",
          "45"
         ]
        ],
        "done\n",
        "This line isn't pushed in, so it always runs."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "One chain, or separate ifs?",
      "text": "`if`, `elif` and `else` make one chain, and only **one** part of a chain runs. But a new `if` starts a new question. Python asks it whatever happened before.",
      "walk": "age = 12\nif age > 10:\n    print(\"chain A\")\nelif age > 5:\n    print(\"chain B\")\nif age > 5:\n    print(\"a new question\")",
      "short": "`elif` belongs to the chain above it. A new `if` is always asked.",
      "trace": [
       [
        1,
        [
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
          "age",
          "12"
         ]
        ],
        "",
        "Is 12 more than 10? Yes."
       ],
       [
        3,
        [
         [
          "age",
          "12"
         ]
        ],
        "chain A\n",
        "So this part runs, and the `elif` is skipped."
       ],
       [
        6,
        [
         [
          "age",
          "12"
         ]
        ],
        "",
        "A new `if`. Python asks again. Yes."
       ],
       [
        7,
        [
         [
          "age",
          "12"
         ]
        ],
        "a new question\n",
        "So this runs as well."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "and, or, not",
      "text": "Sometimes one question isn't enough.\n\n- `and` is strict: **both** must be true.\n- `or` is easy-going: **one** is enough.\n- `not` flips the answer.",
      "walk": "charged = True\nblocked = True\ngo = charged and not blocked\nwarn = blocked or not charged\nprint(go, warn)",
      "short": "`and` needs both. `or` needs one. `not` swaps True and False.",
      "trace": [
       [
        1,
        [
         [
          "charged",
          "True"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "charged",
          "True"
         ],
         [
          "blocked",
          "True"
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "charged",
          "True"
         ],
         [
          "blocked",
          "True"
         ],
         [
          "go",
          "False"
         ]
        ],
        "",
        "charged is True, but not blocked is False. `and` needs both, so False."
       ],
       [
        4,
        [
         [
          "charged",
          "True"
         ],
         [
          "blocked",
          "True"
         ],
         [
          "go",
          "False"
         ],
         [
          "warn",
          "True"
         ]
        ],
        "",
        "blocked is True. One is enough for `or`."
       ],
       [
        5,
        [
         [
          "charged",
          "True"
         ],
         [
          "blocked",
          "True"
         ],
         [
          "go",
          "False"
         ],
         [
          "warn",
          "True"
         ]
        ],
        "False True\n",
        ""
       ]
      ]
     }
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "",
     "code": "d = 10\nif d < 10:\n    print(\"stop\")\nelif d < 20:\n    print(\"slow\")\nelse:\n    print(\"go\")\n",
     "options": [
      "stop",
      "slow",
      "go",
      "slow go"
     ],
     "why": "10 is not less than 10, so Python moves on to the `elif`. Only one branch runs.",
     "answer": 1
    }
   },
   {
    "id": "for",
    "title": "For loops",
    "glyph": "for i in",
    "blurb": "Repeat without copy and paste",
    "steps": [
     {
      "kind": "code",
      "title": "Count it out",
      "id": "for-1",
      "text": "`range(5)` gives 0, 1, 2, 3, 4. It starts at 0 and stops **before** 5.\n\nRun it. Then try `range(3)` and `range(10)`.",
      "code": "for i in range(5):\n    print(\"Step\", i)\nprint(\"Done\")\n"
     },
     {
      "kind": "predict",
      "title": "Inside or outside?",
      "id": "for-2",
      "text": "",
      "code": "for i in range(3):\n    print(\"beep\", end=\" \")\nprint(\"boop\")\n",
      "options": [
       "beep boop beep boop beep boop",
       "beep beep beep boop",
       "beep boop",
       "beep beep boop"
      ],
      "why": "Only the indented line is inside the loop. `boop` waits until the loop has finished.",
      "answer": 1
     },
     {
      "kind": "predict",
      "title": "Which numbers?",
      "id": "for-range",
      "text": "",
      "code": "for n in range(3, 6):\n    print(n, end=\" \")\n",
      "options": [
       "3 4 5 6",
       "3 4 5",
       "0 1 2 3 4 5",
       "4 5 6"
      ],
      "why": "It starts at 3 and stops before 6, so 6 is never printed.",
      "answer": 1
     },
     {
      "kind": "code",
      "title": "Add as you go",
      "id": "for-3",
      "text": "To add things up, start a variable at 0 before the loop and add to it inside.\n\nMake `total` the sum of every number from 1 to 100, then print it.",
      "code": "total = 0\nfor n in range(1, 10):\n    total = n\nprint(total)\n",
      "check": "need(\"total\" in ns, \"Keep the answer in a variable called total.\")\nneed(ns.get(\"total\") == 5050, f\"The answer is not {ns.get('total')} yet. Check that you add to total and that the loop reaches 100.\")\nneed(has(\"For\", \"While\"), \"Use a loop.\")\nneed(5050 in numbers(out), \"Print total too.\")",
      "solution": "total = 0\nfor n in range(1, 101):\n    total += n\nprint(total)",
      "hints": [
       "Two things are wrong. `total = n` forgets the old total.",
       "`range(1, 10)` stops at 9. Where should it stop to include 100?"
      ]
     },
     {
      "kind": "code",
      "title": "Loops inside loops",
      "id": "for-4",
      "text": "The inner loop runs all the way through each time the outer loop goes round once.\n\nChange this to print a staircase with 5 rows: one `#`, then two, up to five.",
      "code": "for row in range(3):\n    for col in range(3):\n        print(\"#\", end=\"\")\n    print()\n",
      "check": "need(lines == [\"#\" * n for n in range(1, 6)], \"I want 5 rows, going from # to #####.\")",
      "solution": "for row in range(1, 6):\n    for col in range(row):\n        print(\"#\", end=\"\")\n    print()",
      "hints": [
       "The number of `#` depends on which row you're on.",
       "Let `row` go from 1 to 5, then use `range(row)` for the inner loop."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: FizzBuzz",
      "id": "for-5",
      "text": "A famous one. Go through the numbers 1 to 20 and print one line for each:\n\n- `Fizz` if it divides by 3\n- `Buzz` if it divides by 5\n- `FizzBuzz` if it divides by both\n- otherwise the number",
      "code": "for n in range(1, 21):\n    print(n)\n",
      "check": "want = [\"FizzBuzz\" if n % 15 == 0 else \"Fizz\" if n % 3 == 0 else \"Buzz\" if n % 5 == 0 else str(n) for n in range(1, 21)]\nneed(len(lines) == 20, f\"I want 20 lines. You printed {len(lines)}.\")\nfor n, (a, b) in enumerate(zip(lines, want), 1):\n    need(a == b, f\"For {n} I want {b}, but you printed {a}.\")",
      "solution": "for n in range(1, 21):\n    if n % 3 == 0 and n % 5 == 0:\n        print(\"FizzBuzz\")\n    elif n % 3 == 0:\n        print(\"Fizz\")\n    elif n % 5 == 0:\n        print(\"Buzz\")\n    else:\n        print(n)",
      "hints": [
       "`n % 3 == 0` is true when n divides by 3.",
       "Test for both first. If you test for 3 first, 15 never gets to FizzBuzz."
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
     "L4",
     5,
     "L5",
     6
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "Doing something many times",
      "text": "Instead of writing a line five times, tell Python to repeat it. In `for i in range(3):`, Python makes a variable `i` and gives it a new value each time round: 0, then 1, then 2.\n\nWhy start at 0? Computers count from 0. `range(3)` still gives you three numbers.",
      "walk": "for i in range(3):\n    print(\"Lap\", i)\nprint(\"Finished\")",
      "short": "`for i in range(n):` runs the pushed-in lines n times, with i going from 0 up to n - 1.",
      "trace": [
       [
        1,
        [
         [
          "i",
          "0"
         ]
        ],
        "",
        "i starts at 0."
       ],
       [
        2,
        [
         [
          "i",
          "0"
         ]
        ],
        "Lap 0\n",
        "The pushed-in line runs with this i."
       ],
       [
        1,
        [
         [
          "i",
          "1"
         ]
        ],
        "",
        "i gets the next number from range."
       ],
       [
        2,
        [
         [
          "i",
          "1"
         ]
        ],
        "Lap 1\n",
        "The pushed-in line runs with this i."
       ],
       [
        1,
        [
         [
          "i",
          "2"
         ]
        ],
        "",
        "i gets the next number from range."
       ],
       [
        2,
        [
         [
          "i",
          "2"
         ]
        ],
        "Lap 2\n",
        "The pushed-in line runs with this i."
       ],
       [
        1,
        [
         [
          "i",
          "2"
         ]
        ],
        "",
        "There are no numbers left, so the loop ends."
       ],
       [
        3,
        [
         [
          "i",
          "2"
         ]
        ],
        "Finished\n",
        "Outside the loop, so it runs once."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Start, stop and step",
      "text": "`range` doesn't have to start at 0. Give it two numbers and you choose where it starts and where it stops: `range(2, 5)`. It still stops **before** the last one.\n\nA third number is the size of the step. `range(0, 10, 2)` goes up in twos. With a minus, it counts down.",
      "walk": "for n in range(2, 5):\n    print(n, end=\" \")\nprint()\nfor n in range(3, 0, -1):\n    print(n, end=\" \")",
      "short": "`range(start, stop, step)`. It starts at start and stops before stop.",
      "trace": [
       [
        1,
        [
         [
          "n",
          "2"
         ]
        ],
        "",
        "The next number: start at 2, stop before 5."
       ],
       [
        2,
        [
         [
          "n",
          "2"
         ]
        ],
        "2 ",
        "Print it on the same line."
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
        "The next number: start at 2, stop before 5."
       ],
       [
        2,
        [
         [
          "n",
          "3"
         ]
        ],
        "3 ",
        "Print it on the same line."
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
        "The next number: start at 2, stop before 5."
       ],
       [
        2,
        [
         [
          "n",
          "4"
         ]
        ],
        "4 ",
        "Print it on the same line."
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
        "The next would be 5, so stop."
       ],
       [
        3,
        [
         [
          "n",
          "4"
         ]
        ],
        "\n",
        "Start a new line."
       ],
       [
        4,
        [
         [
          "n",
          "3"
         ]
        ],
        "",
        "Start at 3 and go down 1 each time."
       ],
       [
        5,
        [
         [
          "n",
          "3"
         ]
        ],
        "3 ",
        "Print it on the same line."
       ],
       [
        4,
        [
         [
          "n",
          "2"
         ]
        ],
        "",
        "Start at 3 and go down 1 each time."
       ],
       [
        5,
        [
         [
          "n",
          "2"
         ]
        ],
        "2 ",
        "Print it on the same line."
       ],
       [
        4,
        [
         [
          "n",
          "1"
         ]
        ],
        "",
        "Start at 3 and go down 1 each time."
       ],
       [
        5,
        [
         [
          "n",
          "1"
         ]
        ],
        "1 ",
        "Print it on the same line."
       ],
       [
        4,
        [
         [
          "n",
          "1"
         ]
        ],
        "",
        "The next would be 0, so stop."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Adding up in a loop",
      "text": "A very useful pattern: make a box **before** the loop, change it **inside** the loop, use it **after** the loop. Coders call the box an accumulator, but it's just a running total.",
      "walk": "total = 0\nfor n in range(1, 4):\n    total += n\nprint(total)",
      "short": "Start at 0 before the loop, add inside it, print after it.",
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
        "Start at nothing."
       ],
       [
        2,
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
        "Take the next number."
       ],
       [
        3,
        [
         [
          "total",
          "1"
         ],
         [
          "n",
          "1"
         ]
        ],
        "",
        "Add it to the running total."
       ],
       [
        2,
        [
         [
          "total",
          "1"
         ],
         [
          "n",
          "2"
         ]
        ],
        "",
        "Take the next number."
       ],
       [
        3,
        [
         [
          "total",
          "3"
         ],
         [
          "n",
          "2"
         ]
        ],
        "",
        "Add it to the running total."
       ],
       [
        2,
        [
         [
          "total",
          "3"
         ],
         [
          "n",
          "3"
         ]
        ],
        "",
        "Take the next number."
       ],
       [
        3,
        [
         [
          "total",
          "6"
         ],
         [
          "n",
          "3"
         ]
        ],
        "",
        "Add it to the running total."
       ],
       [
        2,
        [
         [
          "total",
          "6"
         ],
         [
          "n",
          "3"
         ]
        ],
        "",
        "No more numbers. The loop is done."
       ],
       [
        4,
        [
         [
          "total",
          "6"
         ],
         [
          "n",
          "3"
         ]
        ],
        "6\n",
        "1 + 2 + 3 is 6."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "A loop inside a loop",
      "text": "Think of a clock. The minute hand goes all the way round before the hour hand moves once. With loops, the inner one runs from start to finish for every single step of the outer one.",
      "walk": "for row in range(2):\n    for col in range(3):\n        print(row, col, end=\"  \")\n    print()",
      "short": "The inner loop does all its rounds each time the outer loop does one. Rows outside, columns inside.",
      "trace": [
       [
        1,
        [
         [
          "row",
          "0"
         ]
        ],
        "",
        "The outer loop takes its next step."
       ],
       [
        2,
        [
         [
          "row",
          "0"
         ],
         [
          "col",
          "0"
         ]
        ],
        "",
        "The inner loop moves on."
       ],
       [
        3,
        [
         [
          "row",
          "0"
         ],
         [
          "col",
          "0"
         ]
        ],
        "0 0  ",
        "Look how col changes quickly and row slowly."
       ],
       [
        2,
        [
         [
          "row",
          "0"
         ],
         [
          "col",
          "1"
         ]
        ],
        "",
        "The inner loop moves on."
       ],
       [
        3,
        [
         [
          "row",
          "0"
         ],
         [
          "col",
          "1"
         ]
        ],
        "0 1  ",
        "Look how col changes quickly and row slowly."
       ],
       [
        2,
        [
         [
          "row",
          "0"
         ],
         [
          "col",
          "2"
         ]
        ],
        "",
        "The inner loop moves on."
       ],
       [
        3,
        [
         [
          "row",
          "0"
         ],
         [
          "col",
          "2"
         ]
        ],
        "0 2  ",
        "Look how col changes quickly and row slowly."
       ],
       [
        2,
        [
         [
          "row",
          "0"
         ],
         [
          "col",
          "2"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ],
       [
        4,
        [
         [
          "row",
          "0"
         ],
         [
          "col",
          "2"
         ]
        ],
        "\n",
        "After each row, start a new line."
       ],
       [
        1,
        [
         [
          "row",
          "1"
         ],
         [
          "col",
          "2"
         ]
        ],
        "",
        "The outer loop takes its next step."
       ],
       [
        2,
        [
         [
          "row",
          "1"
         ],
         [
          "col",
          "0"
         ]
        ],
        "",
        "The inner loop moves on."
       ],
       [
        3,
        [
         [
          "row",
          "1"
         ],
         [
          "col",
          "0"
         ]
        ],
        "1 0  ",
        "Look how col changes quickly and row slowly."
       ],
       [
        2,
        [
         [
          "row",
          "1"
         ],
         [
          "col",
          "1"
         ]
        ],
        "",
        "The inner loop moves on."
       ],
       [
        3,
        [
         [
          "row",
          "1"
         ],
         [
          "col",
          "1"
         ]
        ],
        "1 1  ",
        "Look how col changes quickly and row slowly."
       ],
       [
        2,
        [
         [
          "row",
          "1"
         ],
         [
          "col",
          "2"
         ]
        ],
        "",
        "The inner loop moves on."
       ],
       [
        3,
        [
         [
          "row",
          "1"
         ],
         [
          "col",
          "2"
         ]
        ],
        "1 2  ",
        "Look how col changes quickly and row slowly."
       ],
       [
        2,
        [
         [
          "row",
          "1"
         ],
         [
          "col",
          "2"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ],
       [
        4,
        [
         [
          "row",
          "1"
         ],
         [
          "col",
          "2"
         ]
        ],
        "\n",
        "After each row, start a new line."
       ],
       [
        1,
        [
         [
          "row",
          "1"
         ],
         [
          "col",
          "2"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Asking about every number",
      "text": "Put an `if` inside a loop and you can treat each number differently. To test whether a number divides exactly by another, see if nothing is left over: `n % 4 == 0`.\n\nThe order of the questions matters. Python stops at the first yes, so ask the **strictest** question first.",
      "walk": "for n in [6, 8, 7]:\n    if n % 2 == 0 and n % 4 == 0:\n        print(n, \"by 2 and 4\")\n    elif n % 2 == 0:\n        print(n, \"by 2 only\")\n    else:\n        print(n, \"no\")",
      "short": "`n % 4 == 0` asks \"does n divide by 4?\" Put the strictest question first.",
      "trace": [
       [
        1,
        [
         [
          "n",
          "6"
         ]
        ],
        "",
        "Take the next number. The square brackets hold a list of numbers."
       ],
       [
        2,
        [
         [
          "n",
          "6"
         ]
        ],
        "",
        "Does it divide by both? This is the strictest question, so it's first."
       ],
       [
        4,
        [
         [
          "n",
          "6"
         ]
        ],
        "",
        "Not both. Does it at least divide by 2?"
       ],
       [
        5,
        [
         [
          "n",
          "6"
         ]
        ],
        "6 by 2 only\n",
        "Yes, just that."
       ],
       [
        1,
        [
         [
          "n",
          "8"
         ]
        ],
        "",
        "Take the next number. The square brackets hold a list of numbers."
       ],
       [
        2,
        [
         [
          "n",
          "8"
         ]
        ],
        "",
        "Does it divide by both? This is the strictest question, so it's first."
       ],
       [
        3,
        [
         [
          "n",
          "8"
         ]
        ],
        "8 by 2 and 4\n",
        "Yes, both."
       ],
       [
        1,
        [
         [
          "n",
          "7"
         ]
        ],
        "",
        "Take the next number. The square brackets hold a list of numbers."
       ],
       [
        2,
        [
         [
          "n",
          "7"
         ]
        ],
        "",
        "Does it divide by both? This is the strictest question, so it's first."
       ],
       [
        4,
        [
         [
          "n",
          "7"
         ]
        ],
        "",
        "Not both. Does it at least divide by 2?"
       ],
       [
        7,
        [
         [
          "n",
          "7"
         ]
        ],
        "7 no\n",
        "Neither question was a yes."
       ],
       [
        1,
        [
         [
          "n",
          "7"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ]
      ]
     }
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "",
     "code": "for i in range(1, 6, 2):\n    print(i, end=\" \")\n",
     "options": [
      "1 2 3 4 5",
      "1 3 5",
      "2 4 6",
      "1 6 2"
     ],
     "why": "Start at 1, stop before 6, go up in 2s.",
     "answer": 1
    }
   },
   {
    "id": "while",
    "title": "While loops",
    "glyph": "while True:",
    "blurb": "Keep going until something changes",
    "steps": [
     {
      "kind": "code",
      "title": "Until it's empty",
      "id": "while-1",
      "text": "A `for` loop is good when you know how many times. A `while` loop is good when you don't.\n\nRun it. How many laps does the robot get if each one costs 13?",
      "code": "battery = 100\nlaps = 0\nwhile battery >= 20:\n    battery -= 20\n    laps += 1\n    print(f\"Lap {laps}, battery {battery}\")\n"
     },
     {
      "kind": "code",
      "title": "Stop the runaway",
      "id": "while-2",
      "text": "This loop never ends. Run it if you like, then press **Stop**. Fix it so it counts 5, 4, 3, 2, 1 and then prints `Lift off`.",
      "code": "count = 5\nwhile count > 0:\n    print(count)\nprint(\"Lift off\")\n",
      "check": "need(lines == [\"5\", \"4\", \"3\", \"2\", \"1\", \"Lift off\"], \"I want 5 4 3 2 1 and then Lift off, each on its own line.\")",
      "solution": "count = 5\nwhile count > 0:\n    print(count)\n    count -= 1\nprint(\"Lift off\")",
      "hints": [
       "What changes `count`? Nothing yet."
      ]
     },
     {
      "kind": "predict",
      "title": "break",
      "id": "while-3",
      "text": "",
      "code": "while True:\n    print(\"scan\", end=\" \")\n    break\n    print(\"drive\", end=\" \")\nprint(\"done\")\n",
      "options": [
       "scan drive done",
       "scan done",
       "scan scan scan",
       "done"
      ],
      "why": "`break` leaves the loop straight away, so `drive` is never reached.",
      "answer": 1
     },
     {
      "kind": "code",
      "title": "Final challenge: command loop",
      "id": "while-4",
      "text": "Robots often run a loop that waits for commands. Keep asking for a command until the person types `stop`. Then print how many commands came before it, like `3 commands`.",
      "code": "count = 0\n",
      "check": "r = run(\"go\", \"left\", \"go\", \"stop\")\nneed(r.lines and r.lines[-1].endswith(\"3 commands\"), f\"I typed go, left, go, stop and want 3 commands. I got: {r.lines[-1] if r.lines else 'nothing'}\")\nr = run(\"stop\")\nneed(r.lines[-1].endswith(\"0 commands\"), \"If I type stop straight away, I want 0 commands.\")",
      "solution": "count = 0\nwhile True:\n    command = input(\"Command: \")\n    if command == \"stop\":\n        break\n    count += 1\nprint(f\"{count} commands\")",
      "hints": [
       "Start with `while True:` and ask inside the loop.",
       "If the command is `\"stop\"`, use `break`. Otherwise add 1 to `count`."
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
      "title": "Repeat while it's true",
      "text": "A `for` loop knows how many times. A `while` loop doesn't. It asks a question before each round and keeps going as long as the answer is yes, like stirring paint until it's mixed.\n\nSomething inside the loop has to change, or the answer never becomes no.",
      "walk": "battery = 50\nlaps = 0\nwhile battery > 15:\n    battery -= 20\n    laps += 1\nprint(laps, \"laps\")",
      "short": "`while question:` repeats as long as the answer is yes. Make sure something in the loop changes.",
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
         ],
         [
          "laps",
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
          "battery",
          "50"
         ],
         [
          "laps",
          "0"
         ]
        ],
        "",
        "Is the battery above 15? Yes, so go round again."
       ],
       [
        4,
        [
         [
          "battery",
          "30"
         ],
         [
          "laps",
          "0"
         ]
        ],
        "",
        "This is what makes the loop end one day."
       ],
       [
        5,
        [
         [
          "battery",
          "30"
         ],
         [
          "laps",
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
          "battery",
          "30"
         ],
         [
          "laps",
          "1"
         ]
        ],
        "",
        "Is the battery above 15? Yes, so go round again."
       ],
       [
        4,
        [
         [
          "battery",
          "10"
         ],
         [
          "laps",
          "1"
         ]
        ],
        "",
        "This is what makes the loop end one day."
       ],
       [
        5,
        [
         [
          "battery",
          "10"
         ],
         [
          "laps",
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
          "battery",
          "10"
         ],
         [
          "laps",
          "2"
         ]
        ],
        "",
        "10 is not above 15. Stop looping."
       ],
       [
        6,
        [
         [
          "battery",
          "10"
         ],
         [
          "laps",
          "2"
         ]
        ],
        "2 laps\n",
        "Carry on after the loop."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Leaving early with break",
      "text": "`while True:` would run for ever. `break` is the emergency exit: it jumps straight out of the loop. It's handy when you only find out in the middle that it's time to stop.",
      "walk": "distance = 30\nwhile True:\n    distance -= 10\n    if distance < 15:\n        break\n    print(\"driving\", distance)\nprint(\"stopped at\", distance)",
      "short": "`break` ends the loop at once. The next line to run is the first one after the loop.",
      "trace": [
       [
        1,
        [
         [
          "distance",
          "30"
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
          "30"
         ]
        ],
        "",
        "Always true, so always go round."
       ],
       [
        3,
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
        4,
        [
         [
          "distance",
          "20"
         ]
        ],
        "",
        "Time to stop?"
       ],
       [
        6,
        [
         [
          "distance",
          "20"
         ]
        ],
        "driving 20\n",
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
        "Always true, so always go round."
       ],
       [
        3,
        [
         [
          "distance",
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
          "distance",
          "10"
         ]
        ],
        "",
        "Time to stop?"
       ],
       [
        5,
        [
         [
          "distance",
          "10"
         ]
        ],
        "",
        "Yes. Jump out, right past the print."
       ],
       [
        7,
        [
         [
          "distance",
          "10"
         ]
        ],
        "stopped at 10\n",
        ""
       ]
      ]
     }
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "",
     "code": "n = 20\nwhile n > 5:\n    n = n // 2\nprint(n)\n",
     "options": [
      "20",
      "10",
      "5",
      "2"
     ],
     "why": "20, 10, 5. Now 5 > 5 is false, so the loop stops.",
     "answer": 2
    }
   }
  ]
 },
 {
  "id": "toolbox",
  "title": "The toolbox",
  "blurb": "The jump from \"it works\" to \"I can build anything\". Good place to start if you've been coding for a while.",
  "topics": [
   {
    "id": "functions",
    "title": "Functions",
    "glyph": "def go():",
    "blurb": "Teach Python a new word",
    "steps": [
     {
      "kind": "code",
      "title": "Stop repeating yourself",
      "id": "functions-1",
      "text": "Without functions, a robot program gets long and samey. With one, you name a job once and use it anywhere.\n\nRun it. Then add a third corner by calling `corner` again with your own numbers.",
      "code": "def corner(power, seconds):\n    print(f\"left motor {power}, right motor -{power}\")\n    print(f\"wait {seconds}\")\n    print(\"stop\")\n\ncorner(50, 0.8)\ncorner(80, 0.5)\n"
     },
     {
      "kind": "predict",
      "title": "Print or return?",
      "id": "functions-2",
      "text": "",
      "code": "def add(a, b):\n    return a + b\n\nx = add(2, 3)\ny = add(x, 10)\nprint(y)\n",
      "options": [
       "5",
       "23",
       "15",
       "None"
      ],
      "why": "`return` hands the answer back, so you can store it in `x` and use it again. `print` only shows it.",
      "answer": 2
     },
     {
      "kind": "code",
      "title": "Give back an answer",
      "id": "functions-3",
      "text": "Write a function `turns(distance, wheel)` that **returns** how many wheel turns are needed to go `distance` cm if one turn covers `wheel` cm.\n\n`pass` means \"nothing here yet\". Replace it with your own code.",
      "code": "def turns(distance, wheel):\n    pass\n\nprint(turns(150, 20))\n",
      "check": "f = fn(\"turns\")\nneed(call(f, 150, 20) is not None, \"Your function gives back None. Use return, not print.\")\nneed(call(f, 150, 20) == 7.5, f\"turns(150, 20) should be 7.5, not {call(f, 150, 20)}.\")\nneed(call(f, 90, 30) == 3, \"turns(90, 30) should be 3.\")",
      "solution": "def turns(distance, wheel):\n    return distance / wheel\n\nprint(turns(150, 20))",
      "hints": [
       "How many wheels fit into the distance? Divide, and put `return` in front."
      ]
     },
     {
      "kind": "code",
      "title": "Default values",
      "id": "functions-4",
      "text": "`def move(distance, speed=50)` means speed is 50 unless you say otherwise.\n\nChange `beep` so that `beep()` prints `beep` once and `beep(3)` prints `beep beep beep` on one line.",
      "code": "def beep(times):\n    print(\"beep\")\n\nbeep(3)\n",
      "check": "need(shown(fn(\"beep\"), 3).strip() == \"beep beep beep\", \"beep(3) should print beep beep beep on one line.\")\nneed(shown(fn(\"beep\")).strip() == \"beep\", \"beep() with empty brackets should print beep once.\")",
      "solution": "def beep(times=1):\n    for i in range(times):\n        print(\"beep\", end=\" \")\n    print()\n\nbeep(3)\nbeep()",
      "hints": [
       "Give `times` a default: `def beep(times=1):`",
       "Text times a number repeats it: `\"beep \" * times`. A loop with `end=\" \"` works too."
      ]
     },
     {
      "kind": "predict",
      "title": "What's inside stays inside",
      "id": "functions-5",
      "text": "",
      "code": "speed = 10\n\ndef boost():\n    speed = 99\n\nboost()\nprint(speed)\n",
      "options": [
       "10",
       "99",
       "109",
       "Error"
      ],
      "why": "The `speed` inside the function is a new, separate variable. It vanishes when the function ends. To get a value out, `return` it.",
      "answer": 0
     },
     {
      "kind": "code",
      "title": "Final challenge: safe speed",
      "id": "functions-6",
      "text": "Motor power must stay between -100 and 100. Write `clamp(value, low, high)` that returns `low` if the value is too small, `high` if it's too big, and the value itself if it's fine.\n\nYou'll use this one in real robots.",
      "code": "def clamp(value, low, high):\n    return value\n\nprint(clamp(150, -100, 100))\n",
      "check": "f = fn(\"clamp\")\nfor a, want in [((150,-100,100),100),((-300,-100,100),-100),((42,-100,100),42),((5,10,20),10),((20,10,20),20)]:\n    need(call(f, *a) == want, f\"clamp{a} should be {want}, not {call(f, *a)}.\")",
      "solution": "def clamp(value, low, high):\n    if value < low:\n        return low\n    if value > high:\n        return high\n    return value\n\nprint(clamp(150, -100, 100))",
      "hints": [
       "Two `if`s, each with its own `return`, then a last `return value`."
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
     5,
     "L5",
     6
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "Make your own command",
      "text": "A function is like a recipe. Writing the recipe with `def` doesn't cook anything. You cook when you **call** it, with its name and brackets.\n\nWatch the order: Python skips over the `def`, and jumps back into it when it's called.",
      "walk": "def cheer(name):\n    print(\"Go\", name)\n\ncheer(\"Ash\")\ncheer(\"Bit\")",
      "short": "`def` teaches Python a new command. `name()` with brackets runs it. What you put in the brackets goes into the function's own variables.",
      "trace": [
       [
        1,
        [],
        "",
        "Python learns the recipe. Nothing is printed yet."
       ],
       [
        4,
        [],
        "",
        "Call it. \"Ash\" goes into the box called name."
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
          "'Ash'"
         ]
        ],
        "Go Ash\n",
        "Now we're inside the function, with its own box."
       ],
       [
        5,
        [],
        "",
        "Call it again with something else."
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
          "'Bit'"
         ]
        ],
        "Go Bit\n",
        "Now we're inside the function, with its own box."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Getting an answer back",
      "text": "Some functions do a job. Others work something out and hand it back, like a calculator. `return` hands back the answer, and the call turns into that value.\n\n`print` shows a value to a person. `return` gives it to your program. They're not the same.",
      "walk": "def area(w, h):\n    return w * h\n\na = area(3, 4)\nb = area(a, 2)\nprint(b)",
      "short": "`return` gives a value back to the place that called the function, and ends the function. With no `return`, you get `None`.",
      "trace": [
       [
        1,
        [],
        "",
        "Learn the recipe."
       ],
       [
        4,
        [],
        "",
        "Go into the function with 3 and 4."
       ],
       [
        2,
        [
         [
          "in",
          "area"
         ],
         [
          "w",
          "3"
         ],
         [
          "h",
          "4"
         ],
         [
          "gives back",
          "12"
         ]
        ],
        "",
        "Work it out and hand it back. The function ends here."
       ],
       [
        4,
        [
         [
          "a",
          "12"
         ]
        ],
        "",
        "Back on this line, now that the function has finished."
       ],
       [
        5,
        [
         [
          "a",
          "12"
         ]
        ],
        "",
        "The first answer landed in a. Now use it in the next call."
       ],
       [
        2,
        [
         [
          "in",
          "area"
         ],
         [
          "w",
          "12"
         ],
         [
          "h",
          "2"
         ],
         [
          "gives back",
          "24"
         ]
        ],
        "",
        "Work it out and hand it back. The function ends here."
       ],
       [
        5,
        [
         [
          "a",
          "12"
         ],
         [
          "b",
          "24"
         ]
        ],
        "",
        "Back on this line, now that the function has finished."
       ],
       [
        6,
        [
         [
          "a",
          "12"
         ],
         [
          "b",
          "24"
         ]
        ],
        "24\n",
        "24. You couldn't do this if area only printed."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Inputs with a usual value",
      "text": "Order a pizza and you get the normal size, unless you say something else. Functions can do that too: `size=\"normal\"` in the `def` is the usual value. Give another one in the call and it's used instead.",
      "walk": "def pizza(top, size=\"normal\"):\n    print(size, \"pizza with\", top)\n\npizza(\"cheese\")\npizza(\"corn\", \"big\")\nprint(\"yum \" * 2)",
      "short": "`def f(x, size=1):` makes size 1 unless the call says otherwise.",
      "trace": [
       [
        1,
        [],
        "",
        "size has a usual value. top doesn't, so you must always give it."
       ],
       [
        4,
        [],
        "",
        "No size given."
       ],
       [
        2,
        [
         [
          "in",
          "pizza"
         ],
         [
          "top",
          "'cheese'"
         ],
         [
          "size",
          "'normal'"
         ]
        ],
        "normal pizza with cheese\n",
        "So size is the usual one."
       ],
       [
        5,
        [],
        "",
        "This time, say the size."
       ],
       [
        2,
        [
         [
          "in",
          "pizza"
         ],
         [
          "top",
          "'corn'"
         ],
         [
          "size",
          "'big'"
         ]
        ],
        "big pizza with corn\n",
        "The value from the call wins."
       ],
       [
        6,
        [],
        "yum yum \n",
        "By the way: text times 2 repeats the text."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "What happens inside, stays inside",
      "text": "A function has its own private boxes. If it makes a variable called `score`, that's a **new** box, even if there's already one outside with the same name. When the function ends, its boxes are thrown away.\n\nTo get something out, use `return`.",
      "walk": "score = 5\n\ndef play():\n    score = 100\n    print(\"inside\", score)\n\nplay()\nprint(\"outside\", score)",
      "short": "Variables made inside a function are private to it.",
      "trace": [
       [
        1,
        [
         [
          "score",
          "5"
         ]
        ],
        "",
        "A box outside."
       ],
       [
        3,
        [
         [
          "score",
          "5"
         ]
        ],
        "",
        ""
       ],
       [
        7,
        [
         [
          "score",
          "5"
         ]
        ],
        "",
        "Go into the function."
       ],
       [
        4,
        [
         [
          "in",
          "play"
         ],
         [
          "score",
          "100"
         ]
        ],
        "",
        "A new, private box with the same name."
       ],
       [
        5,
        [
         [
          "in",
          "play"
         ],
         [
          "score",
          "100"
         ]
        ],
        "inside 100\n",
        "Inside, you see the private one."
       ],
       [
        8,
        [
         [
          "score",
          "5"
         ]
        ],
        "outside 5\n",
        "The private box is gone. The one outside never changed."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Return ends the function",
      "text": "`return` does two things at once: it hands back the answer, and it **stops** the function. Lines after it don't run. So you can deal with special cases first, one `if` at a time, and put the normal case last.",
      "walk": "def ticket(age):\n    if age < 4:\n        return \"free\"\n    if age < 16:\n        return \"half price\"\n    return \"full price\"\n\nprint(ticket(2))\nprint(ticket(40))",
      "short": "`return` leaves the function at once. Special cases first, normal case last.",
      "trace": [
       [
        1,
        [],
        "",
        ""
       ],
       [
        8,
        [],
        "",
        ""
       ],
       [
        2,
        [
         [
          "in",
          "ticket"
         ],
         [
          "age",
          "2"
         ]
        ],
        "",
        "Is 2 less than 4? Yes."
       ],
       [
        3,
        [
         [
          "in",
          "ticket"
         ],
         [
          "age",
          "2"
         ],
         [
          "gives back",
          "'free'"
         ]
        ],
        "",
        "Hand back the answer and leave. Nothing below runs."
       ],
       [
        8,
        [],
        "free\n",
        "Back on this line, now that the function has finished."
       ],
       [
        9,
        [],
        "",
        ""
       ],
       [
        2,
        [
         [
          "in",
          "ticket"
         ],
         [
          "age",
          "40"
         ]
        ],
        "",
        "Is 40 less than 4? No, so go on."
       ],
       [
        4,
        [
         [
          "in",
          "ticket"
         ],
         [
          "age",
          "40"
         ]
        ],
        "",
        "Less than 16? No."
       ],
       [
        6,
        [
         [
          "in",
          "ticket"
         ],
         [
          "age",
          "40"
         ],
         [
          "gives back",
          "'full price'"
         ]
        ],
        "",
        "We only get here if nothing above returned."
       ],
       [
        9,
        [],
        "full price\n",
        "Back on this line, now that the function has finished."
       ]
      ]
     }
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "",
     "code": "def double(n):\n    n * 2\n\nprint(double(4))\n",
     "options": [
      "8",
      "4",
      "None",
      "Error"
     ],
     "why": "There's no `return`, so the function gives back `None`.",
     "answer": 2
    }
   },
   {
    "id": "lists",
    "title": "Lists",
    "glyph": "[3, 1, 2]",
    "blurb": "Keep lots of things in order",
    "steps": [
     {
      "kind": "code",
      "title": "A row of boxes",
      "id": "lists-1",
      "text": "A list keeps things in order. Count from 0, so `readings[0]` is the first. `readings[-1]` is the last.\n\n`max()` finds the biggest number in a list. `readings[1:3]` cuts out a piece: positions 1 and 2.\n\nRun it, then use `readings.append(50)` to add a reading before the prints.",
      "code": "readings = [42, 38, 35, 60]\nprint(\"First:\", readings[0])\nprint(\"Last:\", readings[-1])\nprint(\"How many:\", len(readings))\nprint(\"Biggest:\", max(readings))\nprint(\"Middle two:\", readings[1:3])\n"
     },
     {
      "kind": "predict",
      "title": "Counting from zero",
      "id": "lists-2",
      "text": "",
      "code": "bots = [\"Ash\", \"Bit\", \"Cog\", \"Dot\"]\nprint(bots[2])\n",
      "options": [
       "Bit",
       "Cog",
       "Dot",
       "Error"
      ],
      "why": "Ash is 0, Bit is 1, Cog is 2.",
      "answer": 1
     },
     {
      "kind": "code",
      "title": "Go through a list",
      "id": "lists-3",
      "text": "`for r in readings:` gives you each item, one at a time.\n\nCount how many readings are under 20 (too close to the wall). Store it in `close` and print it.",
      "code": "readings = [45, 12, 30, 8, 19, 20, 55]\nclose = 0\n",
      "check": "need(ns.get(\"close\") == 3, f\"There are 3 readings under 20. You have {ns.get('close')}.\")\nneed(has(\"For\", \"While\", \"ListComp\", \"GeneratorExp\"), \"Let a loop do the counting.\")\nneed(3 in numbers(out), \"Print the answer too.\")",
      "solution": "readings = [45, 12, 30, 8, 19, 20, 55]\nclose = 0\nfor r in readings:\n    if r < 20:\n        close += 1\nprint(close)",
      "hints": [
       "Loop through `readings`. Inside, use `if r < 20:`."
      ]
     },
     {
      "kind": "code",
      "title": "Build a new list",
      "id": "lists-4",
      "text": "Start with an empty list and `append` to it. This is how you filter, clean or change data.\n\nSensors sometimes give -1 when they fail. Make `good` a list of only the real readings.",
      "code": "readings = [31, -1, 28, 27, -1, -1, 25]\ngood = []\nprint(good)\n",
      "check": "need(ns.get(\"good\") == [31, 28, 27, 25], f\"good should be [31, 28, 27, 25]. Yours is {ns.get('good')}.\")\nneed(has(\"For\", \"While\", \"ListComp\"), \"Use a loop, so it would work for a thousand readings.\")",
      "solution": "readings = [31, -1, 28, 27, -1, -1, 25]\ngood = []\nfor r in readings:\n    if r != -1:\n        good.append(r)\nprint(good)",
      "hints": [
       "Loop, test, then `good.append(r)`."
      ]
     },
     {
      "kind": "predict",
      "title": "Copy or same list?",
      "id": "lists-copy",
      "text": "",
      "code": "team = [\"Ash\", \"Bit\"]\nspare = team.copy()\nboss = team\nboss.append(\"Cog\")\nprint(len(team), len(spare))\n",
      "options": [
       "2 2",
       "3 3",
       "3 2",
       "2 3"
      ],
      "why": "boss and team are one list with two names, so team grew too. spare is a real copy, so it didn't.",
      "answer": 2
     },
     {
      "kind": "code",
      "title": "Final challenge: smooth sensor",
      "id": "lists-5",
      "text": "Sensors wobble. Averaging the latest few readings makes them steady.\n\nWrite `smooth(readings)` that returns the average of the **last 3** readings. If there are fewer than 3, average what you have. If the list is empty, return 0.",
      "code": "def smooth(readings):\n    return 0\n\nprint(smooth([10, 50, 20, 30, 40]))\n",
      "check": "f = fn(\"smooth\")\nneed(call(f, [10, 50, 20, 30, 40]) == 30, f\"The last three are 20, 30, 40, so I want 30. I got {call(f, [10,50,20,30,40])}.\")\nneed(call(f, [10, 20]) == 15, \"For [10, 20] I want 15.\")\nneed(call(f, []) == 0, \"For an empty list I want 0.\")",
      "solution": "def smooth(readings):\n    last = readings[-3:]\n    if len(last) == 0:\n        return 0\n    return sum(last) / len(last)\n\nprint(smooth([10, 50, 20, 30, 40]))",
      "hints": [
       "`readings[-3:]` is the last three, or fewer if there aren't three.",
       "Average is `sum(last) / len(last)`. What if `len(last)` is 0?"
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
     5,
     "L4",
     6
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "Many values, one name",
      "text": "A list is a row of numbered boxes with one name. The numbers start at 0. So the first item is `[0]`, the second is `[1]`, and `[-1]` is a quick way to reach the last.",
      "walk": "bots = [\"Ash\", \"Bit\"]\nprint(bots[0])\nbots.append(\"Cog\")\nbots[1] = \"Bee\"\nprint(bots[-1], len(bots))",
      "short": "`[0]` is the first item, `[-1]` the last. `.append(x)` adds one. `len()` counts them.",
      "trace": [
       [
        1,
        [
         [
          "bots",
          "['Ash', 'Bit']"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "bots",
          "['Ash', 'Bit']"
         ]
        ],
        "Ash\n",
        "Position 0 is the first one."
       ],
       [
        3,
        [
         [
          "bots",
          "['Ash', 'Bit', 'Cog']"
         ]
        ],
        "",
        "`.append()` adds to the end."
       ],
       [
        4,
        [
         [
          "bots",
          "['Ash', 'Bee', 'Cog']"
         ]
        ],
        "",
        "You can change what's in a box."
       ],
       [
        5,
        [
         [
          "bots",
          "['Ash', 'Bee', 'Cog']"
         ]
        ],
        "Cog 3\n",
        "Three items now."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Visit every item",
      "text": "`for r in readings:` puts each item into `r`, one after another. You don't need positions at all. Add an `if` and you can pick out the ones you want.",
      "walk": "readings = [12, 40, 8]\nclose = []\nfor r in readings:\n    if r < 20:\n        close.append(r)\nprint(close)",
      "short": "`for item in list:` visits every item in order. Start with `[]` and append to build a new list.",
      "trace": [
       [
        1,
        [
         [
          "readings",
          "[12, 40, 8]"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "readings",
          "[12, 40, 8]"
         ],
         [
          "close",
          "[]"
         ]
        ],
        "",
        "An empty list, ready to fill."
       ],
       [
        3,
        [
         [
          "readings",
          "[12, 40, 8]"
         ],
         [
          "close",
          "[]"
         ],
         [
          "r",
          "12"
         ]
        ],
        "",
        "r becomes the next item."
       ],
       [
        4,
        [
         [
          "readings",
          "[12, 40, 8]"
         ],
         [
          "close",
          "[]"
         ],
         [
          "r",
          "12"
         ]
        ],
        "",
        "Is this one close?"
       ],
       [
        5,
        [
         [
          "readings",
          "[12, 40, 8]"
         ],
         [
          "close",
          "[12]"
         ],
         [
          "r",
          "12"
         ]
        ],
        "",
        "Yes, keep it."
       ],
       [
        3,
        [
         [
          "readings",
          "[12, 40, 8]"
         ],
         [
          "close",
          "[12]"
         ],
         [
          "r",
          "40"
         ]
        ],
        "",
        "r becomes the next item."
       ],
       [
        4,
        [
         [
          "readings",
          "[12, 40, 8]"
         ],
         [
          "close",
          "[12]"
         ],
         [
          "r",
          "40"
         ]
        ],
        "",
        "Is this one close?"
       ],
       [
        3,
        [
         [
          "readings",
          "[12, 40, 8]"
         ],
         [
          "close",
          "[12]"
         ],
         [
          "r",
          "8"
         ]
        ],
        "",
        "r becomes the next item."
       ],
       [
        4,
        [
         [
          "readings",
          "[12, 40, 8]"
         ],
         [
          "close",
          "[12]"
         ],
         [
          "r",
          "8"
         ]
        ],
        "",
        "Is this one close?"
       ],
       [
        5,
        [
         [
          "readings",
          "[12, 40, 8]"
         ],
         [
          "close",
          "[12, 8]"
         ],
         [
          "r",
          "8"
         ]
        ],
        "",
        "Yes, keep it."
       ],
       [
        3,
        [
         [
          "readings",
          "[12, 40, 8]"
         ],
         [
          "close",
          "[12, 8]"
         ],
         [
          "r",
          "8"
         ]
        ],
        "",
        "No items left."
       ],
       [
        6,
        [
         [
          "readings",
          "[12, 40, 8]"
         ],
         [
          "close",
          "[12, 8]"
         ],
         [
          "r",
          "8"
         ]
        ],
        "[12, 8]\n",
        ""
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "One list, two names",
      "text": "Here's a trap that catches everyone. `b = a` doesn't copy a list. It gives the **same** list a second name, like calling one dog Rex and Rexy. Change it through one name and you see it through the other.",
      "walk": "a = [1, 2]\nb = a\nc = a.copy()\nb.append(3)\nprint(a, c)",
      "short": "`b = a` shares the list. `b = a.copy()` makes a new one.",
      "trace": [
       [
        1,
        [
         [
          "a",
          "[1, 2]"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "a",
          "[1, 2]"
         ],
         [
          "b",
          "[1, 2]"
         ]
        ],
        "",
        "No copy here. a and b are two names for one list."
       ],
       [
        3,
        [
         [
          "a",
          "[1, 2]"
         ],
         [
          "b",
          "[1, 2]"
         ],
         [
          "c",
          "[1, 2]"
         ]
        ],
        "",
        "This makes a real, separate copy."
       ],
       [
        4,
        [
         [
          "a",
          "[1, 2, 3]"
         ],
         [
          "b",
          "[1, 2, 3]"
         ],
         [
          "c",
          "[1, 2]"
         ]
        ],
        "",
        "We only touched b. Look at a!"
       ],
       [
        5,
        [
         [
          "a",
          "[1, 2, 3]"
         ],
         [
          "b",
          "[1, 2, 3]"
         ],
         [
          "c",
          "[1, 2]"
         ]
        ],
        "[1, 2, 3] [1, 2]\n",
        "The copy didn't change."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "The last few",
      "text": "A slice cuts a piece out of a list: `days[1:3]` starts at 1 and stops before 3. Leave out the end and it goes on to the end. With a minus you count from the back, so `days[-2:]` is the last two.\n\n`sum()` adds up a list and `len()` counts it. Sum divided by count is the average.",
      "walk": "days = [4, 9, 2, 8, 6]\nprint(days[1:3])\nlast = days[-2:]\nprint(last)\nprint(sum(last) / len(last))\nprint([7][-2:])",
      "short": "`list[-2:]` is the last two. `sum(x) / len(x)` is the average, as long as the list isn't empty.",
      "trace": [
       [
        1,
        [
         [
          "days",
          "[4, 9, 2, 8, 6]"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "days",
          "[4, 9, 2, 8, 6]"
         ]
        ],
        "[9, 2]\n",
        "Positions 1 and 2."
       ],
       [
        3,
        [
         [
          "days",
          "[4, 9, 2, 8, 6]"
         ],
         [
          "last",
          "[8, 6]"
         ]
        ],
        "",
        "From two before the end, up to the end."
       ],
       [
        4,
        [
         [
          "days",
          "[4, 9, 2, 8, 6]"
         ],
         [
          "last",
          "[8, 6]"
         ]
        ],
        "[8, 6]\n",
        ""
       ],
       [
        5,
        [
         [
          "days",
          "[4, 9, 2, 8, 6]"
         ],
         [
          "last",
          "[8, 6]"
         ]
        ],
        "7.0\n",
        "14 shared by 2: the average."
       ],
       [
        6,
        [
         [
          "days",
          "[4, 9, 2, 8, 6]"
         ],
         [
          "last",
          "[8, 6]"
         ]
        ],
        "[7]\n",
        "Only one item to give, so you get one. No error."
       ]
      ]
     }
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "",
     "code": "a = [1, 2, 3]\nb = a\nb.append(4)\nprint(len(a))\n",
     "options": [
      "3",
      "4",
      "1",
      "Error"
     ],
     "why": "`b = a` doesn't copy a list. Both names point to the same one. Use `a.copy()` for a real copy.",
     "answer": 1
    }
   },
   {
    "id": "dicts",
    "title": "Dictionaries",
    "glyph": "{\"a\": 1}",
    "blurb": "Look things up by name",
    "steps": [
     {
      "kind": "code",
      "title": "Names, not numbers",
      "id": "dicts-1",
      "text": "In a list you find things by position. In a dictionary you find them by **key**.\n\nRun it. Then add a `\"colour\"` for the robot and print it.",
      "code": "robot = {\"name\": \"Bolt\", \"wheels\": 4, \"battery\": 80}\nprint(robot[\"name\"])\nrobot[\"battery\"] -= 5\nprint(robot)\n\nfor key, value in robot.items():\n    print(key, \"is\", value)\n"
     },
     {
      "kind": "predict",
      "title": "Missing key",
      "id": "dicts-2",
      "text": "",
      "code": "stock = {\"gear\": 4}\nprint(stock.get(\"bolt\", 0))\n",
      "options": [
       "0",
       "None",
       "4",
       "Error"
      ],
      "why": "`.get()` lets you choose what to give back if the key isn't there. `stock[\"bolt\"]` would be an error.",
      "answer": 0
     },
     {
      "kind": "code",
      "title": "A dictionary instead of ten ifs",
      "id": "dicts-3",
      "text": "This program has a long `if` chain. Replace the chain with a dictionary called `moves` so that adding a command takes one line.\n\nIt should behave the same, including `unknown` for anything else.",
      "code": "def action(command):\n    if command == \"f\":\n        return \"forward\"\n    elif command == \"b\":\n        return \"back\"\n    elif command == \"l\":\n        return \"turn left\"\n    elif command == \"r\":\n        return \"turn right\"\n    else:\n        return \"unknown\"\n\nprint(action(\"l\"))\n",
      "check": "f = fn(\"action\")\nfor k, want in [(\"f\",\"forward\"),(\"b\",\"back\"),(\"l\",\"turn left\"),(\"r\",\"turn right\"),(\"x\",\"unknown\")]:\n    need(call(f, k) == want, f'action(\"{k}\") should be {want}.')\nneed(not has(\"If\"), \"It works. Now do it with no if at all.\")\nneed(has(\"Dict\"), \"Use a dictionary called moves.\")",
      "solution": "moves = {\n    \"f\": \"forward\",\n    \"b\": \"back\",\n    \"l\": \"turn left\",\n    \"r\": \"turn right\",\n}\n\ndef action(command):\n    return moves.get(command, \"unknown\")\n\nprint(action(\"l\"))",
      "hints": [
       "`moves = {\"f\": \"forward\", ...}`",
       "`.get(command, \"unknown\")` handles the last case."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: count the parts",
      "id": "dicts-4",
      "text": "Write `count(parts)` that takes a list and returns a dictionary of how many there are of each.\n\n`count([\"gear\", \"bolt\", \"gear\"])` gives `{\"gear\": 2, \"bolt\": 1}`.",
      "code": "def count(parts):\n    totals = {}\n    return totals\n\nprint(count([\"gear\", \"bolt\", \"gear\"]))\n",
      "check": "f = fn(\"count\")\ngot = call(f, [\"gear\", \"bolt\", \"gear\"])\nneed(got == {\"gear\": 2, \"bolt\": 1}, f\"I got {got}.\")\nneed(call(f, list(\"abcabca\")) == {\"a\": 3, \"b\": 2, \"c\": 2}, \"It didn't work for a longer list.\")\nneed(call(f, []) == {}, \"An empty list should give an empty dictionary.\")",
      "solution": "def count(parts):\n    totals = {}\n    for p in parts:\n        totals[p] = totals.get(p, 0) + 1\n    return totals\n\nprint(count([\"gear\", \"bolt\", \"gear\"]))",
      "hints": [
       "Loop over the parts. The first time you see one there's no key yet.",
       "`totals[p] = totals.get(p, 0) + 1`"
      ]
     }
    ],
    "flow": [
     "L1",
     "L2",
     1,
     2,
     3,
     "L3",
     4
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "Look things up by name",
      "text": "In a real dictionary you look up a word to find its meaning. In Python's, you look up a **key** to find its **value**. You don't need to know where it is, only what it's called.",
      "walk": "stock = {\"gear\": 4, \"bolt\": 9}\nprint(stock[\"bolt\"])\nstock[\"gear\"] -= 1\nstock[\"belt\"] = 2\nprint(\"motor\" in stock)\nprint(stock.get(\"motor\", 0))",
      "short": "`d[\"key\"]` finds a value. `d[\"key\"] = x` adds or changes one. `.get(key, 0)` is safe when it might not be there.",
      "trace": [
       [
        1,
        [
         [
          "stock",
          "{'gear': 4, 'bolt': 9}"
         ]
        ],
        "",
        "Two pairs. The key is before the colon, the value after it."
       ],
       [
        2,
        [
         [
          "stock",
          "{'gear': 4, 'bolt': 9}"
         ]
        ],
        "9\n",
        "Look up \"bolt\"."
       ],
       [
        3,
        [
         [
          "stock",
          "{'gear': 3, 'bolt': 9}"
         ]
        ],
        "",
        "Change the value for a key."
       ],
       [
        4,
        [
         [
          "stock",
          "{'gear': 3, 'bolt': 9, 'belt': 2}"
         ]
        ],
        "",
        "A new key makes a new pair."
       ],
       [
        5,
        [
         [
          "stock",
          "{'gear': 3, 'bolt': 9, 'belt': 2}"
         ]
        ],
        "False\n",
        "`in` asks whether the key is there."
       ],
       [
        6,
        [
         [
          "stock",
          "{'gear': 3, 'bolt': 9, 'belt': 2}"
         ]
        ],
        "0\n",
        "`.get()` gives 0 instead of an error when it's missing."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Go through a dictionary",
      "text": "A `for` loop over `.items()` gives you two things each time round: the key and its value. So you need two names in the `for`.",
      "walk": "ages = {\"Ada\": 10, \"Ben\": 12}\nfor name, age in ages.items():\n    print(name, \"is\", age)",
      "short": "`for key, value in d.items():` visits every pair.",
      "trace": [
       [
        1,
        [
         [
          "ages",
          "{'Ada': 10, 'Ben': 12}"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "ages",
          "{'Ada': 10, 'Ben': 12}"
         ],
         [
          "name",
          "'Ada'"
         ],
         [
          "age",
          "10"
         ]
        ],
        "",
        "The next pair: the key goes in name, the value in age."
       ],
       [
        3,
        [
         [
          "ages",
          "{'Ada': 10, 'Ben': 12}"
         ],
         [
          "name",
          "'Ada'"
         ],
         [
          "age",
          "10"
         ]
        ],
        "Ada is 10\n",
        "Use both."
       ],
       [
        2,
        [
         [
          "ages",
          "{'Ada': 10, 'Ben': 12}"
         ],
         [
          "name",
          "'Ben'"
         ],
         [
          "age",
          "12"
         ]
        ],
        "",
        "The next pair: the key goes in name, the value in age."
       ],
       [
        3,
        [
         [
          "ages",
          "{'Ada': 10, 'Ben': 12}"
         ],
         [
          "name",
          "'Ben'"
         ],
         [
          "age",
          "12"
         ]
        ],
        "Ben is 12\n",
        "Use both."
       ],
       [
        2,
        [
         [
          "ages",
          "{'Ada': 10, 'Ben': 12}"
         ],
         [
          "name",
          "'Ben'"
         ],
         [
          "age",
          "12"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Counting with a dictionary",
      "text": "How would you count votes on paper? Write each name once and add a mark beside it. A dictionary does the same: names are keys, counts are values.",
      "walk": "votes = [\"red\", \"blue\", \"red\"]\ncount = {}\nfor v in votes:\n    count[v] = count.get(v, 0) + 1\nprint(count)",
      "short": "`count[x] = count.get(x, 0) + 1` counts anything.",
      "trace": [
       [
        1,
        [
         [
          "votes",
          "['red', 'blue', 'red']"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "votes",
          "['red', 'blue', 'red']"
         ],
         [
          "count",
          "{}"
         ]
        ],
        "",
        "A blank sheet of paper."
       ],
       [
        3,
        [
         [
          "votes",
          "['red', 'blue', 'red']"
         ],
         [
          "count",
          "{}"
         ],
         [
          "v",
          "'red'"
         ]
        ],
        "",
        "Read the next vote."
       ],
       [
        4,
        [
         [
          "votes",
          "['red', 'blue', 'red']"
         ],
         [
          "count",
          "{'red': 1}"
         ],
         [
          "v",
          "'red'"
         ]
        ],
        "",
        "Get the old count, or 0 if it's new. Add 1. Store it."
       ],
       [
        3,
        [
         [
          "votes",
          "['red', 'blue', 'red']"
         ],
         [
          "count",
          "{'red': 1}"
         ],
         [
          "v",
          "'blue'"
         ]
        ],
        "",
        "Read the next vote."
       ],
       [
        4,
        [
         [
          "votes",
          "['red', 'blue', 'red']"
         ],
         [
          "count",
          "{'red': 1, 'blue': 1}"
         ],
         [
          "v",
          "'blue'"
         ]
        ],
        "",
        "Get the old count, or 0 if it's new. Add 1. Store it."
       ],
       [
        3,
        [
         [
          "votes",
          "['red', 'blue', 'red']"
         ],
         [
          "count",
          "{'red': 1, 'blue': 1}"
         ],
         [
          "v",
          "'red'"
         ]
        ],
        "",
        "Read the next vote."
       ],
       [
        4,
        [
         [
          "votes",
          "['red', 'blue', 'red']"
         ],
         [
          "count",
          "{'red': 2, 'blue': 1}"
         ],
         [
          "v",
          "'red'"
         ]
        ],
        "",
        "Get the old count, or 0 if it's new. Add 1. Store it."
       ],
       [
        3,
        [
         [
          "votes",
          "['red', 'blue', 'red']"
         ],
         [
          "count",
          "{'red': 2, 'blue': 1}"
         ],
         [
          "v",
          "'red'"
         ]
        ],
        "",
        "No votes left."
       ],
       [
        5,
        [
         [
          "votes",
          "['red', 'blue', 'red']"
         ],
         [
          "count",
          "{'red': 2, 'blue': 1}"
         ],
         [
          "v",
          "'red'"
         ]
        ],
        "{'red': 2, 'blue': 1}\n",
        ""
       ]
      ]
     }
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "",
     "code": "stock = {\"gear\": 4}\nstock[\"gear\"] += 1\nstock[\"bolt\"] = 9\nprint(len(stock), stock[\"gear\"])\n",
     "options": [
      "1 5",
      "2 5",
      "2 4",
      "Error"
     ],
     "why": "One key was updated and one was added, so there are 2 keys and `gear` is 5.",
     "answer": 1
    }
   },
   {
    "id": "strings",
    "title": "Text tricks",
    "glyph": "s.split()",
    "blurb": "Take text apart and put it back together",
    "steps": [
     {
      "kind": "code",
      "title": "Slices",
      "id": "strings-1",
      "text": "Text works like a list of letters. `[start:stop]` cuts out a piece, and `[::-1]` runs backwards. `\"shop\" in word` asks if that piece is somewhere inside.\n\nRun it and try your own name.",
      "code": "word = \"workshop\"\nprint(word[0])\nprint(word[:4])\nprint(word[4:])\nprint(word[::-1])\nprint(\"shop\" in word)\n"
     },
     {
      "kind": "code",
      "title": "Split a command",
      "id": "strings-2",
      "text": "Robots often get commands as text, like `\"move 30\"`. `.split()` turns that into a list: `[\"move\", \"30\"]`.\n\nWrite `parse(text)` that returns the command and the number as two values: `parse(\"move 30\")` returns `(\"move\", 30)`. The 30 must be a real number.",
      "code": "def parse(text):\n    parts = text.split()\n    return parts\n\nprint(parse(\"move 30\"))\n",
      "check": "f = fn(\"parse\")\ngot = call(f, \"move 30\")\nneed(isinstance(got, (tuple, list)), \"parse should return two values, like return a, b.\")\ngot = tuple(got)\nneed(got != (\"move\", \"30\"), \"Nearly. The 30 is still text. Turn it into a number.\")\nneed(got == (\"move\", 30), f'I want (\"move\", 30) and got {got!r}.')\nneed(tuple(call(f, \"turn -90\")) == (\"turn\", -90), 'parse(\"turn -90\") should give (\"turn\", -90).')",
      "solution": "def parse(text):\n    name, number = text.split()\n    return name, int(number)\n\nprint(parse(\"move 30\"))",
      "hints": [
       "`return a, b` gives back two values at once."
      ]
     },
     {
      "kind": "code",
      "title": "Join it up",
      "id": "strings-3",
      "text": "`.join()` is the opposite of split. The text in front goes between the items.\n\nPrint the parts as `gear > belt > wheel`.",
      "code": "parts = [\"gear\", \"belt\", \"wheel\"]\nprint(parts)\n",
      "check": "need(lines[-1:] == [\"gear > belt > wheel\"], \"The last line should be: gear > belt > wheel\")\nneed(code.count(\"gear\") == 1, \"Build it from the list, not by typing it out.\")",
      "solution": "parts = [\"gear\", \"belt\", \"wheel\"]\nprint(\" > \".join(parts))",
      "hints": [
       "`\" > \".join(...)`"
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: palindrome",
      "id": "strings-4",
      "text": "A palindrome reads the same both ways, like `level`. Write `is_palindrome(text)` that returns `True` or `False`. Ignore capitals and spaces, so `Never odd or even` counts.",
      "code": "def is_palindrome(text):\n    return False\n\nprint(is_palindrome(\"Never odd or even\"))\n",
      "check": "f = fn(\"is_palindrome\")\nfor t, want in [(\"level\",True),(\"robot\",False),(\"Never odd or even\",True),(\"Racecar\",True),(\"ab\",False)]:\n    need(call(f, t) == want, f'is_palindrome(\"{t}\") should be {want}.')",
      "solution": "def is_palindrome(text):\n    clean = text.lower().replace(\" \", \"\")\n    return clean == clean[::-1]\n\nprint(is_palindrome(\"Never odd or even\"))",
      "hints": [
       "Clean it up first: `.lower()` and `.replace(\" \", \"\")`.",
       "Then compare the text with itself backwards."
      ]
     }
    ],
    "flow": [
     "L1",
     1,
     "L2",
     "L3",
     2,
     3,
     "L4",
     4
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "Cutting text into pieces",
      "text": "Each letter has a position, starting at 0. `word[1:4]` starts at 1 and stops **before** 4.\n\nIt helps to imagine the numbers between the letters, where scissors would cut.",
      "walk": "word = \"robot\"\nprint(word[0])\nprint(word[1:4])\nprint(word[:2])\nprint(word[-1])",
      "short": "`text[start:stop]` cuts out a piece, not including stop. Leave a side empty to go all the way.",
      "trace": [
       [
        1,
        [
         [
          "word",
          "'robot'"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "word",
          "'robot'"
         ]
        ],
        "r\n",
        "Position 0 is the first letter."
       ],
       [
        3,
        [
         [
          "word",
          "'robot'"
         ]
        ],
        "obo\n",
        "Positions 1, 2 and 3."
       ],
       [
        4,
        [
         [
          "word",
          "'robot'"
         ]
        ],
        "ro\n",
        "Nothing before the colon means \"from the start\"."
       ],
       [
        5,
        [
         [
          "word",
          "'robot'"
         ]
        ],
        "t\n",
        "Negative numbers count from the end."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "split and join",
      "text": "`.split()` breaks a line into a list of words. `\", \".join(list)` glues a list back into one piece of text. They're opposites.",
      "walk": "line = \"move 30\"\nparts = line.split()\nsteps = int(parts[1])\nprint(steps + 1)\nprint(\"-\".join(parts))",
      "short": "`text.split()` makes a list. `\"-\".join(list)` makes text.",
      "trace": [
       [
        1,
        [
         [
          "line",
          "'move 30'"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "line",
          "'move 30'"
         ],
         [
          "parts",
          "['move', '30']"
         ]
        ],
        "",
        "Cut at the spaces. Now it's a list."
       ],
       [
        3,
        [
         [
          "line",
          "'move 30'"
         ],
         [
          "parts",
          "['move', '30']"
         ],
         [
          "steps",
          "30"
         ]
        ],
        "",
        "The second part is still text, so make it a number."
       ],
       [
        4,
        [
         [
          "line",
          "'move 30'"
         ],
         [
          "parts",
          "['move', '30']"
         ],
         [
          "steps",
          "30"
         ]
        ],
        "31\n",
        ""
       ],
       [
        5,
        [
         [
          "line",
          "'move 30'"
         ],
         [
          "parts",
          "['move', '30']"
         ],
         [
          "steps",
          "30"
         ]
        ],
        "move-30\n",
        "Glue them together with a dash between."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Two answers at once",
      "text": "A function can hand back two values with a comma between them. They travel together, like two things in one bag. The bag is called a **tuple** and looks like `(\"left\", 5)`.",
      "walk": "def first_last(word):\n    return word[0], word[-1]\n\nboth = first_last(\"robot\")\na, b = first_last(\"gear\")\nprint(both, a, b)",
      "short": "`return a, b` hands back both. Catch them with `x, y = f()`.",
      "trace": [
       [
        1,
        [],
        "",
        ""
       ],
       [
        4,
        [],
        "",
        ""
       ],
       [
        2,
        [
         [
          "in",
          "first_last"
         ],
         [
          "word",
          "'robot'"
         ],
         [
          "gives back",
          "('r', 't')"
         ]
        ],
        "",
        "Hand back two things."
       ],
       [
        4,
        [
         [
          "both",
          "('r', 't')"
         ]
        ],
        "",
        "Kept in one variable, they stay together."
       ],
       [
        5,
        [
         [
          "both",
          "('r', 't')"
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
          "first_last"
         ],
         [
          "word",
          "'gear'"
         ],
         [
          "gives back",
          "('g', 'r')"
         ]
        ],
        "",
        "Hand back two things."
       ],
       [
        5,
        [
         [
          "both",
          "('r', 't')"
         ],
         [
          "a",
          "'g'"
         ],
         [
          "b",
          "'r'"
         ]
        ],
        "",
        "With two names, each one gets its own."
       ],
       [
        6,
        [
         [
          "both",
          "('r', 't')"
         ],
         [
          "a",
          "'g'"
         ],
         [
          "b",
          "'r'"
         ]
        ],
        "('r', 't') g r\n",
        ""
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Clean before you compare",
      "text": "To Python, `\"Mum\"` and `\"mum \"` are different. Before comparing, clean both sides the same way.\n\n- `.lower()` makes small letters\n- `.replace(\"-\", \"\")` swaps every `-` for nothing, so they disappear\n- `[::-1]` turns text back to front",
      "walk": "code = \"AB-ba\"\nclean = code.lower().replace(\"-\", \"\")\nback = \"stop\"[::-1]\nprint(clean, back)\nprint(\"Hi\" == \"hi\")\nprint(\"Hi\".lower() == \"hi\")",
      "short": "Clean first, then compare. `==` gives you `True` or `False`, ready to return.",
      "trace": [
       [
        1,
        [
         [
          "code",
          "'AB-ba'"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "code",
          "'AB-ba'"
         ],
         [
          "clean",
          "'abba'"
         ]
        ],
        "",
        "One tool after the other, from left to right."
       ],
       [
        3,
        [
         [
          "code",
          "'AB-ba'"
         ],
         [
          "clean",
          "'abba'"
         ],
         [
          "back",
          "'pots'"
         ]
        ],
        "",
        "Back to front."
       ],
       [
        4,
        [
         [
          "code",
          "'AB-ba'"
         ],
         [
          "clean",
          "'abba'"
         ],
         [
          "back",
          "'pots'"
         ]
        ],
        "abba pots\n",
        ""
       ],
       [
        5,
        [
         [
          "code",
          "'AB-ba'"
         ],
         [
          "clean",
          "'abba'"
         ],
         [
          "back",
          "'pots'"
         ]
        ],
        "False\n",
        "A question with `==`. Capitals make them different."
       ],
       [
        6,
        [
         [
          "code",
          "'AB-ba'"
         ],
         [
          "clean",
          "'abba'"
         ],
         [
          "back",
          "'pots'"
         ]
        ],
        "True\n",
        "Cleaned first, they're the same."
       ]
      ]
     }
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "",
     "code": "print(\"robot\"[1:4])\n",
     "options": [
      "rob",
      "obo",
      "obot",
      "robo"
     ],
     "why": "Start at position 1 and stop before position 4.",
     "answer": 1
    }
   },
   {
    "id": "loops2",
    "title": "Loop power-ups",
    "glyph": "[x*2 for x]",
    "blurb": "enumerate, zip and one-line lists",
    "steps": [
     {
      "kind": "code",
      "title": "Number the items",
      "id": "loops2-1",
      "text": "When you need the position **and** the item, use `enumerate`. When you have two lists that match up, use `zip`.\n\nRun it, then make the numbers start at 1 with `enumerate(bots, 1)`.",
      "code": "bots = [\"Ash\", \"Bit\", \"Cog\"]\nscores = [12, 30, 7]\n\nfor i, bot in enumerate(bots):\n    print(i, bot)\n\nfor bot, score in zip(bots, scores):\n    print(f\"{bot} scored {score}\")\n"
     },
     {
      "kind": "code",
      "title": "The one-line list",
      "id": "loops2-2",
      "text": "This pattern is so common that Python has a short form:\n\n`good = [r for r in readings if r > 0]`\n\nRead it as \"r, for each r in readings, if r is above 0\".\n\nTurn the loop below into one line that makes the same `cm` list.",
      "code": "mm = [120, 45, 300, 88]\ncm = []\nfor m in mm:\n    cm.append(m / 10)\nprint(cm)\n",
      "check": "need(ns.get(\"cm\") == [12.0, 4.5, 30.0, 8.8], f\"cm should be [12.0, 4.5, 30.0, 8.8]. Yours is {ns.get('cm')}.\")\nneed(has(\"ListComp\") and \"append\" not in code, \"That works. Now do it in one line, with the loop inside the square brackets.\")",
      "solution": "mm = [120, 45, 300, 88]\ncm = [m / 10 for m in mm]\nprint(cm)",
      "hints": [
       "`[ what you want  for each one  in the list ]`"
      ]
     },
     {
      "kind": "code",
      "title": "Sort by anything",
      "id": "loops2-3",
      "text": "`sorted(list, key=...)` sorts by whatever the key function gives. `reverse=True` puts the biggest first.\n\nSort the robots by score, highest first, and print one per line like `Bit 30`.",
      "code": "results = [(\"Ash\", 12), (\"Bit\", 30), (\"Cog\", 7), (\"Dot\", 21)]\n\ndef score(entry):\n    return entry[1]\n\nfor name, points in results:\n    print(name, points)\n",
      "check": "need(lines == [\"Bit 30\", \"Dot 21\", \"Ash 12\", \"Cog 7\"], \"I want Bit, Dot, Ash, Cog, each with the score after it.\")\nneed(calls(\"sorted\", \"sort\"), \"Let Python do the sorting with sorted().\")",
      "solution": "results = [(\"Ash\", 12), (\"Bit\", 30), (\"Cog\", 7), (\"Dot\", 21)]\n\ndef score(entry):\n    return entry[1]\n\nfor name, points in sorted(results, key=score, reverse=True):\n    print(name, points)",
      "hints": [
       "`sorted(results, key=score, reverse=True)`"
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: podium",
      "id": "loops2-4",
      "text": "Write `podium(names, times)`. The two lists match up. Return a list of the names of the 3 **fastest** (smallest time first).",
      "code": "def podium(names, times):\n    return names\n\nprint(podium([\"Ash\", \"Bit\", \"Cog\", \"Dot\"], [9.1, 7.4, 8.8, 7.9]))\n",
      "check": "f = fn(\"podium\")\ngot = call(f, [\"Ash\", \"Bit\", \"Cog\", \"Dot\"], [9.1, 7.4, 8.8, 7.9])\nneed(got == [\"Bit\", \"Dot\", \"Cog\"], f\"I want ['Bit', 'Dot', 'Cog'] and got {got}.\")\nneed(call(f, [\"Z\", \"A\"], [1, 2]) == [\"Z\", \"A\"], \"With two robots, Z in 1 second and A in 2, I want ['Z', 'A'].\")",
      "solution": "def podium(names, times):\n    pairs = sorted(zip(times, names))\n    best = []\n    for time, name in pairs[:3]:\n        best.append(name)\n    return best\n\nprint(podium([\"Ash\", \"Bit\", \"Cog\", \"Dot\"], [9.1, 7.4, 8.8, 7.9]))",
      "hints": [
       "`zip(times, names)` makes pairs. Sorting pairs sorts by the first thing in each.",
       "Then take the first 3 and pull out just the names."
      ]
     }
    ],
    "flow": [
     "L1",
     "L2",
     1,
     2,
     "L3",
     "L4",
     3,
     "L5",
     4
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "One-line lists",
      "text": "You already know how to build a list with a loop and `append`. Python has a shorter way to write it. Read it from the middle: **for** each n in the list, give me n times 2.\n\nBoth versions here do exactly the same thing.",
      "walk": "nums = [1, 2, 3]\nlong = []\nfor n in nums:\n    long.append(n * 2)\nshort = [x * 2 for x in nums]\nodd = [x for x in nums if x % 2 == 1]\nprint(short, odd)",
      "short": "`[what for item in list if test]`",
      "trace": [
       [
        1,
        [
         [
          "nums",
          "[1, 2, 3]"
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
          "[1, 2, 3]"
         ],
         [
          "long",
          "[]"
         ]
        ],
        "",
        "The long way first."
       ],
       [
        3,
        [
         [
          "nums",
          "[1, 2, 3]"
         ],
         [
          "long",
          "[]"
         ],
         [
          "n",
          "1"
         ]
        ],
        "",
        "Take the next number."
       ],
       [
        4,
        [
         [
          "nums",
          "[1, 2, 3]"
         ],
         [
          "long",
          "[2]"
         ],
         [
          "n",
          "1"
         ]
        ],
        "",
        "Double it and add it."
       ],
       [
        3,
        [
         [
          "nums",
          "[1, 2, 3]"
         ],
         [
          "long",
          "[2]"
         ],
         [
          "n",
          "2"
         ]
        ],
        "",
        "Take the next number."
       ],
       [
        4,
        [
         [
          "nums",
          "[1, 2, 3]"
         ],
         [
          "long",
          "[2, 4]"
         ],
         [
          "n",
          "2"
         ]
        ],
        "",
        "Double it and add it."
       ],
       [
        3,
        [
         [
          "nums",
          "[1, 2, 3]"
         ],
         [
          "long",
          "[2, 4]"
         ],
         [
          "n",
          "3"
         ]
        ],
        "",
        "Take the next number."
       ],
       [
        4,
        [
         [
          "nums",
          "[1, 2, 3]"
         ],
         [
          "long",
          "[2, 4, 6]"
         ],
         [
          "n",
          "3"
         ]
        ],
        "",
        "Double it and add it."
       ],
       [
        3,
        [
         [
          "nums",
          "[1, 2, 3]"
         ],
         [
          "long",
          "[2, 4, 6]"
         ],
         [
          "n",
          "3"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ],
       [
        5,
        [
         [
          "nums",
          "[1, 2, 3]"
         ],
         [
          "long",
          "[2, 4, 6]"
         ],
         [
          "n",
          "3"
         ],
         [
          "short",
          "[2, 4, 6]"
         ]
        ],
        "",
        "The same thing, in one line."
       ],
       [
        6,
        [
         [
          "nums",
          "[1, 2, 3]"
         ],
         [
          "long",
          "[2, 4, 6]"
         ],
         [
          "n",
          "3"
         ],
         [
          "short",
          "[2, 4, 6]"
         ],
         [
          "odd",
          "[1, 3]"
         ]
        ],
        "",
        "An `if` at the end keeps only some of them."
       ],
       [
        7,
        [
         [
          "nums",
          "[1, 2, 3]"
         ],
         [
          "long",
          "[2, 4, 6]"
         ],
         [
          "n",
          "3"
         ],
         [
          "short",
          "[2, 4, 6]"
         ],
         [
          "odd",
          "[1, 3]"
         ]
        ],
        "[2, 4, 6] [1, 3]\n",
        ""
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "enumerate and zip",
      "text": "Two helpers for loops:\n\n- `enumerate` gives you the **position** and the item together.\n- `zip` joins two lists like a zip on a jacket, one tooth from each side.",
      "walk": "bots = [\"Ash\", \"Bit\"]\npoints = [7, 9]\nfor i, bot in enumerate(bots):\n    print(i, bot)\nfor bot, p in zip(bots, points):\n    print(bot, p)",
      "short": "`for i, x in enumerate(list)` when you need the position. `for a, b in zip(list1, list2)` for two lists side by side.",
      "trace": [
       [
        1,
        [
         [
          "bots",
          "['Ash', 'Bit']"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "bots",
          "['Ash', 'Bit']"
         ],
         [
          "points",
          "[7, 9]"
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "bots",
          "['Ash', 'Bit']"
         ],
         [
          "points",
          "[7, 9]"
         ],
         [
          "i",
          "0"
         ],
         [
          "bot",
          "'Ash'"
         ]
        ],
        "",
        "Two variables are filled at once: the position and the name."
       ],
       [
        4,
        [
         [
          "bots",
          "['Ash', 'Bit']"
         ],
         [
          "points",
          "[7, 9]"
         ],
         [
          "i",
          "0"
         ],
         [
          "bot",
          "'Ash'"
         ]
        ],
        "0 Ash\n",
        ""
       ],
       [
        3,
        [
         [
          "bots",
          "['Ash', 'Bit']"
         ],
         [
          "points",
          "[7, 9]"
         ],
         [
          "i",
          "1"
         ],
         [
          "bot",
          "'Bit'"
         ]
        ],
        "",
        "Two variables are filled at once: the position and the name."
       ],
       [
        4,
        [
         [
          "bots",
          "['Ash', 'Bit']"
         ],
         [
          "points",
          "[7, 9]"
         ],
         [
          "i",
          "1"
         ],
         [
          "bot",
          "'Bit'"
         ]
        ],
        "1 Bit\n",
        ""
       ],
       [
        3,
        [
         [
          "bots",
          "['Ash', 'Bit']"
         ],
         [
          "points",
          "[7, 9]"
         ],
         [
          "i",
          "1"
         ],
         [
          "bot",
          "'Bit'"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ],
       [
        5,
        [
         [
          "bots",
          "['Ash', 'Bit']"
         ],
         [
          "points",
          "[7, 9]"
         ],
         [
          "i",
          "1"
         ],
         [
          "bot",
          "'Ash'"
         ],
         [
          "p",
          "7"
         ]
        ],
        "",
        "Now one item from each list."
       ],
       [
        6,
        [
         [
          "bots",
          "['Ash', 'Bit']"
         ],
         [
          "points",
          "[7, 9]"
         ],
         [
          "i",
          "1"
         ],
         [
          "bot",
          "'Ash'"
         ],
         [
          "p",
          "7"
         ]
        ],
        "Ash 7\n",
        ""
       ],
       [
        5,
        [
         [
          "bots",
          "['Ash', 'Bit']"
         ],
         [
          "points",
          "[7, 9]"
         ],
         [
          "i",
          "1"
         ],
         [
          "bot",
          "'Bit'"
         ],
         [
          "p",
          "9"
         ]
        ],
        "",
        "Now one item from each list."
       ],
       [
        6,
        [
         [
          "bots",
          "['Ash', 'Bit']"
         ],
         [
          "points",
          "[7, 9]"
         ],
         [
          "i",
          "1"
         ],
         [
          "bot",
          "'Bit'"
         ],
         [
          "p",
          "9"
         ]
        ],
        "Bit 9\n",
        ""
       ],
       [
        5,
        [
         [
          "bots",
          "['Ash', 'Bit']"
         ],
         [
          "points",
          "[7, 9]"
         ],
         [
          "i",
          "1"
         ],
         [
          "bot",
          "'Bit'"
         ],
         [
          "p",
          "9"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Putting things in order",
      "text": "`sorted()` takes a list and gives you a **new** list in order, smallest first. Words go in ABC order. The old list stays as it was.\n\nIt's like tidying a copy of your bookshelf: the real shelf hasn't changed.",
      "walk": "nums = [5, 2, 9]\nprint(sorted(nums))\nprint(sorted(nums, reverse=True))\nprint(sorted(nums)[:2])\nprint(nums)",
      "short": "`sorted(list)` gives a new list in order. Add `reverse=True` for biggest first.",
      "trace": [
       [
        1,
        [
         [
          "nums",
          "[5, 2, 9]"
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
          "[5, 2, 9]"
         ]
        ],
        "[2, 5, 9]\n",
        "Smallest first."
       ],
       [
        3,
        [
         [
          "nums",
          "[5, 2, 9]"
         ]
        ],
        "[9, 5, 2]\n",
        "`reverse=True` turns it round: biggest first."
       ],
       [
        4,
        [
         [
          "nums",
          "[5, 2, 9]"
         ]
        ],
        "[2, 5]\n",
        "Sort, then cut out the first two."
       ],
       [
        5,
        [
         [
          "nums",
          "[5, 2, 9]"
         ]
        ],
        "[5, 2, 9]\n",
        "The old list is still in its own order."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Sorting your own way",
      "text": "`sorted()` puts things in order. But which order, for a list of pairs? With `key=` you give it a small function that says what to look at. `sorted` calls it for every item, then sorts by the answers.",
      "walk": "scores = [(\"Ash\", 7), (\"Bit\", 9)]\n\ndef points(pair):\n    return pair[1]\n\nbest = sorted(scores, key=points, reverse=True)\nprint(best[0][0])",
      "short": "`sorted(list, key=function)` sorts by what the function returns. Notice there are no brackets after the function's name.",
      "trace": [
       [
        1,
        [
         [
          "scores",
          "[('Ash', 7), ('Bit', 9)]"
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "scores",
          "[('Ash', 7), ('Bit', 9)]"
         ]
        ],
        "",
        "This function answers: \"what should I sort this by?\""
       ],
       [
        6,
        [
         [
          "scores",
          "[('Ash', 7), ('Bit', 9)]"
         ]
        ],
        "",
        "Python asks points() about each pair."
       ],
       [
        4,
        [
         [
          "in",
          "points"
         ],
         [
          "pair",
          "('Ash', 7)"
         ],
         [
          "gives back",
          "7"
         ]
        ],
        "",
        "For this pair, sort by the number."
       ],
       [
        4,
        [
         [
          "in",
          "points"
         ],
         [
          "pair",
          "('Bit', 9)"
         ],
         [
          "gives back",
          "9"
         ]
        ],
        "",
        "For this pair, sort by the number."
       ],
       [
        6,
        [
         [
          "scores",
          "[('Ash', 7), ('Bit', 9)]"
         ],
         [
          "best",
          "[('Bit', 9), ('Ash', 7)]"
         ]
        ],
        "",
        "Back on this line, now that the function has finished."
       ],
       [
        7,
        [
         [
          "scores",
          "[('Ash', 7), ('Bit', 9)]"
         ],
         [
          "best",
          "[('Bit', 9), ('Ash', 7)]"
         ]
        ],
        "Bit\n",
        "`reverse=True` put the biggest first."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Sorting two lists together",
      "text": "If you sort a list of times alone, you forget whose time it was. So tie each time to its name first. `zip` makes the pairs, and `list()` lets you keep them.\n\n`sorted()` compares pairs by their **first** part. So put the thing you're sorting by first.",
      "walk": "ages = [12, 9]\nkids = [\"Ada\", \"Ben\"]\npairs = list(zip(ages, kids))\nprint(pairs)\nin_order = sorted(pairs)\nprint(in_order[0])\nprint(in_order[0][1])",
      "short": "`sorted(zip(numbers, names))` sorts by the numbers and keeps the names attached.",
      "trace": [
       [
        1,
        [
         [
          "ages",
          "[12, 9]"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "ages",
          "[12, 9]"
         ],
         [
          "kids",
          "['Ada', 'Ben']"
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
          "[12, 9]"
         ],
         [
          "kids",
          "['Ada', 'Ben']"
         ],
         [
          "pairs",
          "[(12, 'Ada'), (9, 'Ben')]"
         ]
        ],
        "",
        "One pair for each kid, with the age first."
       ],
       [
        4,
        [
         [
          "ages",
          "[12, 9]"
         ],
         [
          "kids",
          "['Ada', 'Ben']"
         ],
         [
          "pairs",
          "[(12, 'Ada'), (9, 'Ben')]"
         ]
        ],
        "[(12, 'Ada'), (9, 'Ben')]\n",
        ""
       ],
       [
        5,
        [
         [
          "ages",
          "[12, 9]"
         ],
         [
          "kids",
          "['Ada', 'Ben']"
         ],
         [
          "pairs",
          "[(12, 'Ada'), (9, 'Ben')]"
         ],
         [
          "in_order",
          "[(9, 'Ben'), (12, 'Ada')]"
         ]
        ],
        "",
        "Sorted by age. The names travel with them."
       ],
       [
        6,
        [
         [
          "ages",
          "[12, 9]"
         ],
         [
          "kids",
          "['Ada', 'Ben']"
         ],
         [
          "pairs",
          "[(12, 'Ada'), (9, 'Ben')]"
         ],
         [
          "in_order",
          "[(9, 'Ben'), (12, 'Ada')]"
         ]
        ],
        "(9, 'Ben')\n",
        "The first pair: the youngest."
       ],
       [
        7,
        [
         [
          "ages",
          "[12, 9]"
         ],
         [
          "kids",
          "['Ada', 'Ben']"
         ],
         [
          "pairs",
          "[(12, 'Ada'), (9, 'Ben')]"
         ],
         [
          "in_order",
          "[(9, 'Ben'), (12, 'Ada')]"
         ]
        ],
        "Ben\n",
        "The second part of that pair: just the name."
       ]
      ]
     }
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "",
     "code": "print([n * n for n in range(5) if n % 2 == 1])\n",
     "options": [
      "[0, 4, 16]",
      "[1, 9]",
      "[1, 3]",
      "[1, 9, 25]"
     ],
     "why": "Of 0 to 4, only 1 and 3 are odd. Their squares are 1 and 9.",
     "answer": 1
    }
   },
   {
    "id": "debug",
    "title": "Bug hunting",
    "glyph": "Error:",
    "blurb": "Read errors, find bugs, survive surprises",
    "steps": [
     {
      "kind": "code",
      "title": "Errors are clues",
      "id": "debug-1",
      "text": "An error tells you the **type** of problem and the **line**. Start with the line number.\n\nThere are three bugs here. Run, read, fix, repeat. It should print `Average: 20.0`.",
      "code": "readings = [10, 20, 30\ntotal = 0\nfor r in reading:\n    total += r\nprint(\"Average: \" + total / len(readings))\n",
      "check": "need(lines == [\"Average: 20.0\"], f\"I want Average: 20.0. You printed: {out.strip()}\")",
      "solution": "readings = [10, 20, 30]\ntotal = 0\nfor r in readings:\n    total += r\nprint(f\"Average: {total / len(readings)}\")",
      "hints": [
       "Bug 1: count the opening and closing brackets.",
       "Bug 2: is it `reading` or `readings`? Bug 3: you can't `+` text and a number. An f-string can help."
      ]
     },
     {
      "kind": "code",
      "title": "No error, still wrong",
      "id": "debug-2",
      "text": "The sneakiest bugs don't crash. `biggest` should return the biggest number, but it gets this wrong. Add `print()` calls inside the loop to watch what happens, then fix it.",
      "code": "def biggest(numbers):\n    best = 0\n    for n in numbers:\n        if n > best:\n            best = n\n    return best\n\nprint(biggest([-5, -2, -9]))\n",
      "check": "f = fn(\"biggest\")\nneed(call(f, [-5, -2, -9]) == -2, f\"For [-5, -2, -9] I want -2 and got {call(f, [-5,-2,-9])}.\")\nneed(call(f, [3, 8, 1]) == 8, \"It should still work for [3, 8, 1].\")",
      "solution": "def biggest(numbers):\n    best = numbers[0]\n    for n in numbers:\n        if n > best:\n            best = n\n    return best\n\nprint(biggest([-5, -2, -9]))",
      "hints": [
       "Is 0 even in the list? What would be a fairer starting value?"
      ]
     },
     {
      "kind": "code",
      "title": "Off by one",
      "id": "debug-3",
      "text": "The robot should visit every checkpoint, but it misses one. Find out why.",
      "code": "checkpoints = [\"A\", \"B\", \"C\", \"D\"]\nfor i in range(1, len(checkpoints)):\n    print(\"Visiting\", checkpoints[i])\n",
      "check": "need(lines == [\"Visiting \" + c for c in \"ABCD\"], \"It should visit A, B, C and D.\")",
      "solution": "checkpoints = [\"A\", \"B\", \"C\", \"D\"]\nfor i in range(len(checkpoints)):\n    print(\"Visiting\", checkpoints[i])",
      "hints": [
       "What's the position of the first item in a list?"
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: unbreakable input",
      "id": "debug-4",
      "text": "Typing `abc` crashes this program. Write `ask_number(question)` so that it keeps asking until it gets a whole number, then returns it.\n\nWhen the answer is no good, print `Not a number`.",
      "code": "def ask_number(question):\n    return int(input(question))\n\nspeed = ask_number(\"Speed? \")\nprint(\"Speed is\", speed)\n",
      "check": "r = run(\"abc\", \"\", \"42\")\nneed(r.error is None, \"I typed abc, then nothing, then 42, and it crashed.\")\nneed(r.out.count(\"Not a number\") == 2, \"It should say Not a number once for each bad answer.\")\nneed(r.lines[-1].endswith(\"Speed is 42\"), \"At the end I want Speed is 42.\")\nneed(run(\"7\").lines[-1].endswith(\"Speed is 7\"), \"A good answer first time should just work.\")",
      "solution": "def ask_number(question):\n    while True:\n        try:\n            return int(input(question))\n        except ValueError:\n            print(\"Not a number\")\n\nspeed = ask_number(\"Speed? \")\nprint(\"Speed is\", speed)",
      "hints": [
       "Put `try` and `except ValueError` inside a `while True` loop.",
       "A `return` inside the loop ends the loop and the function together."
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
     "L4",
     4
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "Reading an error",
      "text": "An error isn't the computer being angry. It's a note saying where it got stuck. Look for two things:\n\n- the **line number**: where to look\n- the **last line**: what went wrong\n\n`NameError` means a name it doesn't know, often a spelling slip. `TypeError` means two kinds of thing that don't mix. `IndexError` means a position that isn't in the list. `SyntaxError` means it couldn't even read the line.\n\nWhen there's no error but the answer is wrong, add a `print()` to see what's in your variables. Here, that shows the mistake at once.",
      "walk": "prices = [3, 5]\ntotal = 0\nfor p in prices:\n    total = p\n    print(\"total is\", total)",
      "short": "Read the line number, then the message. No error but a wrong answer? Print your variables inside the loop.",
      "trace": [
       [
        1,
        [
         [
          "prices",
          "[3, 5]"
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
          "[3, 5]"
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
          "[3, 5]"
         ],
         [
          "total",
          "0"
         ],
         [
          "p",
          "3"
         ]
        ],
        "",
        "Take the next price."
       ],
       [
        4,
        [
         [
          "prices",
          "[3, 5]"
         ],
         [
          "total",
          "3"
         ],
         [
          "p",
          "3"
         ]
        ],
        "",
        "Is this right? It should add."
       ],
       [
        5,
        [
         [
          "prices",
          "[3, 5]"
         ],
         [
          "total",
          "3"
         ],
         [
          "p",
          "3"
         ]
        ],
        "total is 3\n",
        "The print shows that the old total is lost each time. It should be `total += p`."
       ],
       [
        3,
        [
         [
          "prices",
          "[3, 5]"
         ],
         [
          "total",
          "3"
         ],
         [
          "p",
          "5"
         ]
        ],
        "",
        "Take the next price."
       ],
       [
        4,
        [
         [
          "prices",
          "[3, 5]"
         ],
         [
          "total",
          "5"
         ],
         [
          "p",
          "5"
         ]
        ],
        "",
        "Is this right? It should add."
       ],
       [
        5,
        [
         [
          "prices",
          "[3, 5]"
         ],
         [
          "total",
          "5"
         ],
         [
          "p",
          "5"
         ]
        ],
        "total is 5\n",
        "The print shows that the old total is lost each time. It should be `total += p`."
       ],
       [
        3,
        [
         [
          "prices",
          "[3, 5]"
         ],
         [
          "total",
          "5"
         ],
         [
          "p",
          "5"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "One too many, one too few",
      "text": "The most common bug in the world is being off by one. Items count from 0, and `range` stops **before** its end. So for a list of 3 things, `range(3)` gives 0, 1, 2: exactly the right positions.\n\nCheck the ends: what's the first position, and what's the last?",
      "walk": "bags = [\"red\", \"blue\", \"tan\"]\nprint(len(bags))\nprint(list(range(3)))\nprint(list(range(3 - 1)))\nprint(bags[0], bags[2])",
      "short": "Positions go from 0 to `len(x) - 1`. When something is missing, check the first and last.",
      "trace": [
       [
        1,
        [
         [
          "bags",
          "['red', 'blue', 'tan']"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "bags",
          "['red', 'blue', 'tan']"
         ]
        ],
        "3\n",
        "Three items."
       ],
       [
        3,
        [
         [
          "bags",
          "['red', 'blue', 'tan']"
         ]
        ],
        "[0, 1, 2]\n",
        "The right positions, from first to last."
       ],
       [
        4,
        [
         [
          "bags",
          "['red', 'blue', 'tan']"
         ]
        ],
        "[0, 1]\n",
        "One too few. The last one would be missed."
       ],
       [
        5,
        [
         [
          "bags",
          "['red', 'blue', 'tan']"
         ]
        ],
        "red tan\n",
        "The first is 0. The last is one less than the length."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Catching an error",
      "text": "Sometimes you know a line might fail, like turning typed text into a number. `try` means \"have a go\". If it fails, Python jumps to `except` and the program carries on.",
      "walk": "answers = [\"12\", \"ten\"]\nfor a in answers:\n    try:\n        n = int(a)\n        print(\"got\", n)\n    except ValueError:\n        print(\"not a number\")",
      "short": "Put the risky line in `try`. Say which error you expect: `except ValueError:`.",
      "trace": [
       [
        1,
        [
         [
          "answers",
          "['12', 'ten']"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "answers",
          "['12', 'ten']"
         ],
         [
          "a",
          "'12'"
         ]
        ],
        "",
        "Take the next answer."
       ],
       [
        3,
        [
         [
          "answers",
          "['12', 'ten']"
         ],
         [
          "a",
          "'12'"
         ]
        ],
        "",
        "Have a go."
       ],
       [
        4,
        [
         [
          "answers",
          "['12', 'ten']"
         ],
         [
          "a",
          "'12'"
         ],
         [
          "n",
          "12"
         ]
        ],
        "",
        "Can this be a number?"
       ],
       [
        5,
        [
         [
          "answers",
          "['12', 'ten']"
         ],
         [
          "a",
          "'12'"
         ],
         [
          "n",
          "12"
         ]
        ],
        "got 12\n",
        "That worked, so carry on inside try."
       ],
       [
        2,
        [
         [
          "answers",
          "['12', 'ten']"
         ],
         [
          "a",
          "'ten'"
         ],
         [
          "n",
          "12"
         ]
        ],
        "",
        "Take the next answer."
       ],
       [
        3,
        [
         [
          "answers",
          "['12', 'ten']"
         ],
         [
          "a",
          "'ten'"
         ],
         [
          "n",
          "12"
         ]
        ],
        "",
        "Have a go."
       ],
       [
        4,
        [
         [
          "answers",
          "['12', 'ten']"
         ],
         [
          "a",
          "'ten'"
         ],
         [
          "n",
          "12"
         ]
        ],
        "",
        "No! Python leaves this line and looks for an except."
       ],
       [
        6,
        [
         [
          "answers",
          "['12', 'ten']"
         ],
         [
          "a",
          "'ten'"
         ],
         [
          "n",
          "12"
         ]
        ],
        "",
        "Is this the kind of error that happened? Yes."
       ],
       [
        7,
        [
         [
          "answers",
          "['12', 'ten']"
         ],
         [
          "a",
          "'ten'"
         ],
         [
          "n",
          "12"
         ]
        ],
        "not a number\n",
        "The program is still running."
       ],
       [
        2,
        [
         [
          "answers",
          "['12', 'ten']"
         ],
         [
          "a",
          "'ten'"
         ],
         [
          "n",
          "12"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Keep trying until it works",
      "text": "Put `try` inside `while True`, and you can ask again and again. When it works, `return` (or `break`) leaves the loop. When it fails, the loop simply goes round again.\n\nBelow, the list stands for what someone types: first a word, then a number.",
      "walk": "typed = [\"six\", \"6\"]\n\ndef get_number():\n    while True:\n        text = typed.pop(0)\n        try:\n            return int(text)\n        except ValueError:\n            print(\"Try again\")\n\nprint(get_number())",
      "short": "`while True`, then `try`. `return` when it works, a message when it doesn't.",
      "trace": [
       [
        1,
        [
         [
          "typed",
          "['six', '6']"
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "typed",
          "['six', '6']"
         ]
        ],
        "",
        ""
       ],
       [
        11,
        [
         [
          "typed",
          "['six', '6']"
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
          "get_number"
         ],
         [
          "typed",
          "['six', '6']"
         ]
        ],
        "",
        "Go round for as long as it takes."
       ],
       [
        5,
        [
         [
          "in",
          "get_number"
         ],
         [
          "typed",
          "['6']"
         ],
         [
          "text",
          "'six'"
         ]
        ],
        "",
        "`.pop(0)` takes the first thing out of the list and hands it to you."
       ],
       [
        6,
        [
         [
          "in",
          "get_number"
         ],
         [
          "typed",
          "['6']"
         ],
         [
          "text",
          "'six'"
         ]
        ],
        "",
        "Have a go."
       ],
       [
        7,
        [
         [
          "in",
          "get_number"
         ],
         [
          "typed",
          "['6']"
         ],
         [
          "text",
          "'six'"
         ]
        ],
        "",
        "\"six\" isn't a number, so Python jumps to except."
       ],
       [
        8,
        [
         [
          "in",
          "get_number"
         ],
         [
          "typed",
          "['6']"
         ],
         [
          "text",
          "'six'"
         ]
        ],
        "",
        "Yes, that kind of error."
       ],
       [
        9,
        [
         [
          "in",
          "get_number"
         ],
         [
          "typed",
          "['6']"
         ],
         [
          "text",
          "'six'"
         ]
        ],
        "Try again\n",
        "Say so, and go round again."
       ],
       [
        4,
        [
         [
          "in",
          "get_number"
         ],
         [
          "typed",
          "['6']"
         ],
         [
          "text",
          "'six'"
         ]
        ],
        "",
        "Go round for as long as it takes."
       ],
       [
        5,
        [
         [
          "in",
          "get_number"
         ],
         [
          "typed",
          "[]"
         ],
         [
          "text",
          "'6'"
         ]
        ],
        "",
        "`.pop(0)` takes the first thing out of the list and hands it to you."
       ],
       [
        6,
        [
         [
          "in",
          "get_number"
         ],
         [
          "typed",
          "[]"
         ],
         [
          "text",
          "'6'"
         ]
        ],
        "",
        "Have a go."
       ],
       [
        7,
        [
         [
          "in",
          "get_number"
         ],
         [
          "typed",
          "[]"
         ],
         [
          "text",
          "'6'"
         ],
         [
          "gives back",
          "6"
         ]
        ],
        "",
        "This time it works. return leaves the loop and the function."
       ],
       [
        11,
        [
         [
          "typed",
          "[]"
         ]
        ],
        "6\n",
        "Back on this line, now that the function has finished."
       ]
      ]
     }
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "",
     "code": "try:\n    n = int(\"ten\")\n    print(\"A\", end=\" \")\nexcept ValueError:\n    print(\"B\", end=\" \")\nprint(\"C\")\n",
     "options": [
      "A C",
      "A B C",
      "B C",
      "Error"
     ],
     "why": "`int(\"ten\")` fails, so Python jumps straight to `except`. `A` is skipped, then the program carries on.",
     "answer": 2
    }
   },
   {
    "id": "modules",
    "title": "Modules",
    "glyph": "import",
    "blurb": "Borrow code that's already written",
    "steps": [
     {
      "kind": "code",
      "title": "Roll the dice",
      "id": "modules-1",
      "text": "`import` brings in extra tools. `random` picks things for you. Every run is different.\n\nRun it a few times. Then make it roll two dice and print the total.",
      "code": "import random\n\nprint(\"Dice:\", random.randint(1, 6))\nprint(\"Bot:\", random.choice([\"Ash\", \"Bit\", \"Cog\"]))\n"
     },
     {
      "kind": "code",
      "title": "Is the dice fair?",
      "id": "modules-2",
      "text": "Computers are good at doing things thousands of times. Roll a dice 6000 times and count each number.\n\nFill in the loop so `counts` holds how many times each number came up.",
      "code": "import random\n\ncounts = {1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0}\n\nfor n, c in counts.items():\n    print(n, \"#\" * (c // 50), c)\n",
      "check": "c = ns.get(\"counts\")\nneed(isinstance(c, dict), \"Keep counts as a dictionary.\")\nneed(sum(c.values()) == 6000, f\"The counts should add up to 6000. Yours add up to {sum(c.values())}.\")\nneed(len(c) == 6 and all(800 < v < 1200 for v in c.values()), \"Each number from 1 to 6 should come up about 1000 times.\")",
      "solution": "import random\n\ncounts = {1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0}\n\nfor i in range(6000):\n    counts[random.randint(1, 6)] += 1\n\nfor n, c in counts.items():\n    print(n, \"#\" * (c // 50), c)",
      "hints": [
       "`for i in range(6000):` then roll, then add 1 to the count for that number."
      ]
     },
     {
      "kind": "code",
      "title": "Timing",
      "id": "modules-3",
      "text": "`time.sleep()` pauses. Robots use it all the time. Run this traffic light, then change the timings.",
      "code": "import time\n\nfor colour in [\"red\", \"green\", \"yellow\", \"red\"]:\n    print(colour)\n    time.sleep(0.7)\n"
     },
     {
      "kind": "code",
      "title": "Final challenge: password maker",
      "id": "modules-4",
      "text": "Write `password(length)` that returns a random password made of letters and numbers.\n\nThe `string` module has `string.ascii_letters` and `string.digits` ready for you.",
      "code": "import random\nimport string\n\ndef password(length):\n    return \"secret\"\n\nprint(password(12))\n",
      "check": "f = fn(\"password\")\na, b = call(f, 12), call(f, 12)\nneed(isinstance(a, str) and len(a) == 12, \"password(12) should return text with 12 characters.\")\nneed(len(set(call(f, 200))) > 10, \"Every character should be picked at random, not the same one again and again.\")\nneed(a != b, \"I called it twice and got the same password. It should be random.\")\nneed(len(call(f, 30)) == 30, \"password(30) should have 30 characters.\")\nneed(\"\".join(call(f, 200)).isalnum(), \"Use only letters and numbers.\")\nneed(any(c.isdigit() for c in call(f, 300)), \"Some characters should be numbers.\")",
      "solution": "import random\nimport string\n\ndef password(length):\n    letters = string.ascii_letters + string.digits\n    result = \"\"\n    for i in range(length):\n        result += random.choice(letters)\n    return result\n\nprint(password(12))",
      "hints": [
       "Put all the allowed characters in one string: `string.ascii_letters + string.digits`.",
       "Pick one at a time with `random.choice()`, which works on text too, and add it to the result."
      ]
     }
    ],
    "flow": [
     "L1",
     "L2",
     1,
     2,
     "L3",
     3,
     "L4",
     4
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "Borrowing tools",
      "text": "Python keeps extra tools in separate boxes called modules, so your program isn't cluttered. `import math` brings a box to your desk. `math.sqrt` means \"the sqrt tool from the math box\".",
      "walk": "import math\nfrom math import floor\n\nside = math.sqrt(50)\nprint(round(side, 2))\nprint(floor(side))",
      "short": "`import box`, then `box.tool()`. Or `from box import tool`, then `tool()`. Useful boxes: `random`, `math`, `time`, `string`.",
      "trace": [
       [
        1,
        [],
        "",
        "Bring the whole box."
       ],
       [
        2,
        [],
        "",
        "Or take out just one tool, and use it without the box's name."
       ],
       [
        4,
        [
         [
          "side",
          "7.0710678118654755"
         ]
        ],
        "",
        "Use a tool from the box."
       ],
       [
        5,
        [
         [
          "side",
          "7.0710678118654755"
         ]
        ],
        "7.07\n",
        "`round(side, 2)` keeps two digits after the dot."
       ],
       [
        6,
        [
         [
          "side",
          "7.0710678118654755"
         ]
        ],
        "7\n",
        "`floor` always rounds down."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Random things",
      "text": "The `random` module picks things for you, like a dice or a lucky dip.\n\n- `random.randint(1, 6)` gives a whole number from 1 to 6. Both ends can come up.\n- `random.choice(list)` picks one item.\n\n`random.seed(3)` below makes it pick the same things every time, so that this page is always right. You normally leave it out.",
      "walk": "import random\nrandom.seed(3)\nroll = random.randint(1, 6)\npet = random.choice([\"cat\", \"dog\", \"fish\"])\nprint(roll, pet)",
      "short": "`random.randint(a, b)` for a number, `random.choice(list)` for an item.",
      "trace": [
       [
        1,
        [],
        "",
        "Bring the box of tools."
       ],
       [
        2,
        [],
        "",
        ""
       ],
       [
        3,
        [
         [
          "roll",
          "2"
         ]
        ],
        "",
        "Any whole number from 1 to 6."
       ],
       [
        4,
        [
         [
          "roll",
          "2"
         ],
         [
          "pet",
          "'fish'"
         ]
        ],
        "",
        "One item from the list."
       ],
       [
        5,
        [
         [
          "roll",
          "2"
         ],
         [
          "pet",
          "'fish'"
         ]
        ],
        "2 fish\n",
        ""
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Waiting",
      "text": "Computers are so fast that you often have to slow them down. `time.sleep(2)` makes the program wait for 2 seconds. On a real robot, that's how long a motor keeps running before the next line.",
      "walk": "import time\nprint(\"Ready\")\ntime.sleep(0.1)\nprint(\"Go\")",
      "short": "`import time`, then `time.sleep(seconds)`.",
      "trace": [
       [
        1,
        [],
        "",
        "The box with time tools."
       ],
       [
        2,
        [],
        "Ready\n",
        ""
       ],
       [
        3,
        [],
        "",
        "Nothing happens for a tenth of a second."
       ],
       [
        4,
        [],
        "Go\n",
        "Then the program goes on."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Building text bit by bit",
      "text": "You know how to add up numbers in a loop. Text works the same way: start with empty text, `\"\"`, and stick a bit on each time round.",
      "walk": "word = \"\"\nfor i in range(3):\n    word = word + \"z\"\nprint(word)\nletters = \"ab\" + \"12\"\nprint(letters)",
      "short": "Start with `\"\"`, then `text += something` in a loop.",
      "trace": [
       [
        1,
        [
         [
          "word",
          "''"
         ]
        ],
        "",
        "Empty text: nothing in it yet."
       ],
       [
        2,
        [
         [
          "word",
          "''"
         ],
         [
          "i",
          "0"
         ]
        ],
        "",
        "Three times round."
       ],
       [
        3,
        [
         [
          "word",
          "'z'"
         ],
         [
          "i",
          "0"
         ]
        ],
        "",
        "Stick one more on the end."
       ],
       [
        2,
        [
         [
          "word",
          "'z'"
         ],
         [
          "i",
          "1"
         ]
        ],
        "",
        "Three times round."
       ],
       [
        3,
        [
         [
          "word",
          "'zz'"
         ],
         [
          "i",
          "1"
         ]
        ],
        "",
        "Stick one more on the end."
       ],
       [
        2,
        [
         [
          "word",
          "'zz'"
         ],
         [
          "i",
          "2"
         ]
        ],
        "",
        "Three times round."
       ],
       [
        3,
        [
         [
          "word",
          "'zzz'"
         ],
         [
          "i",
          "2"
         ]
        ],
        "",
        "Stick one more on the end."
       ],
       [
        2,
        [
         [
          "word",
          "'zzz'"
         ],
         [
          "i",
          "2"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ],
       [
        4,
        [
         [
          "word",
          "'zzz'"
         ],
         [
          "i",
          "2"
         ]
        ],
        "zzz\n",
        ""
       ],
       [
        5,
        [
         [
          "word",
          "'zzz'"
         ],
         [
          "i",
          "2"
         ],
         [
          "letters",
          "'ab12'"
         ]
        ],
        "",
        "Two groups of characters joined into one, to choose from."
       ],
       [
        6,
        [
         [
          "word",
          "'zzz'"
         ],
         [
          "i",
          "2"
         ],
         [
          "letters",
          "'ab12'"
         ]
        ],
        "ab12\n",
        ""
       ]
      ]
     }
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "",
     "code": "from math import sqrt\nprint(sqrt(49))\n",
     "options": [
      "7",
      "7.0",
      "sqrt(49)",
      "Error"
     ],
     "why": "`sqrt` always gives a decimal number, even when the answer is whole.",
     "answer": 1
    }
   }
  ]
 },
 {
  "id": "robots",
  "title": "Robot lab",
  "blurb": "Drive a robot on screen with real Python. The same ideas work on your real ones. Do Functions, Lists and Dictionaries in the toolbox first.",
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
      "text": "This robot lives on a grid and listens to your code. `robot.forward(3)` moves 3 squares.\n\nRun it. Then get it to the flag.",
      "world": "#########\n#>.....G#\n#########",
      "code": "import robot\n\nrobot.forward(3)\n",
      "check": "need(world.at_goal, \"Not at the flag yet. Count the squares.\")",
      "solution": "import robot\n\nrobot.forward(6)",
      "hints": [
       "The flag is 6 squares from the start."
      ]
     },
     {
      "kind": "code",
      "title": "Corners",
      "id": "drive-2",
      "text": "`robot.left()` and `robot.right()` turn on the spot. It turns from the **robot's** point of view, not yours.",
      "world": "#######\n#>....#\n#####.#\n#.....#\n#.#####\n#....G#\n#######",
      "code": "import robot\n\nrobot.forward(4)\nrobot.right()\nrobot.forward(2)\n",
      "check": "need(world.at_goal, \"Keep going until it reaches the flag.\")",
      "solution": "import robot\n\nrobot.forward(4)\nrobot.right()\nrobot.forward(2)\nrobot.right()\nrobot.forward(4)\nrobot.left()\nrobot.forward(2)\nrobot.left()\nrobot.forward(4)",
      "hints": [
       "After going down 2, the robot faces down the screen. To go left on the screen, which way does it turn?",
       "It's right, forward 4, then left, forward 2, left, forward 4."
      ]
     },
     {
      "kind": "arrange",
      "title": "Round the block",
      "id": "drive-3",
      "text": "Put the lines in order so the robot drives round three sides of the block and picks up all three bolts. One line is not needed.\n\n`robot.pick_up()` picks up the bolt on the robot's square. The robot has to be **on** the bolt first.",
      "world": "#######\n#>...*#\n#.###.#\n#.###.#\n#.###.#\n#*...*#\n#######",
      "code": "import robot\nfor side in range(3):\n    robot.forward(4)\n    robot.pick_up()\n    robot.right()\n",
      "extra": "    robot.left()",
      "check": "need(world.bolts_left == 0, f\"There are {world.bolts_left} bolts left.\")"
     },
     {
      "kind": "code",
      "title": "The staircase",
      "id": "drive-4",
      "text": "This path repeats. Use a `for` loop so the program stays short. Your challenge is 6 lines or fewer, not counting blank lines and notes.",
      "world": "#######\n#>.####\n##..###\n###..##\n####..#\n#####G#\n#######",
      "code": "import robot\n\nrobot.forward(1)\nrobot.right()\nrobot.forward(1)\nrobot.left()\n",
      "check": "need(world.at_goal, \"Not at the flag yet.\")\nn = len([l for l in code.splitlines() if l.strip()])\nneed(n <= 6, f\"It gets there in {n} lines. Can you do it in 6 or fewer with a loop?\")",
      "solution": "import robot\n\nfor step in range(4):\n    robot.forward(1)\n    robot.right()\n    robot.forward(1)\n    robot.left()",
      "hints": [
       "Which 4 lines happen again and again? How many times?"
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: your own moves",
      "id": "drive-5",
      "text": "Collect all the bolts, then stop on the flag. Write a function for the part that repeats, then call it.",
      "world": "###########\n#>.*.*.*.##\n########.##\n##.*.*.*.##\n##.########\n##.*.*.*.G#\n###########",
      "code": "import robot\n\ndef collect_row():\n    robot.forward(2)\n    robot.pick_up()\n\ncollect_row()\n",
      "check": "need(world.bolts_left == 0, f\"There are {world.bolts_left} bolts left.\")\nneed(world.at_goal, \"All bolts collected! Now stop on the flag.\")\nneed(has(\"FunctionDef\"), \"Use a function for the repeating part.\")",
      "solution": "import robot\n\ndef collect_row(gap):\n    robot.forward(gap)\n    robot.pick_up()\n    robot.forward(2)\n    robot.pick_up()\n    robot.forward(2)\n    robot.pick_up()\n    robot.forward(1)\n\ncollect_row(2)\nrobot.right()\nrobot.forward(2)\nrobot.right()\ncollect_row(1)\nrobot.left()\nrobot.forward(2)\nrobot.left()\ncollect_row(1)\nrobot.forward(1)",
      "hints": [
       "The bolts are 2 squares apart on every row. The first row starts 2 squares before its first bolt.",
       "A row is: 3 times (forward 2, pick up). After row one, the robot needs forward 1, right, forward 2, right to face the next row. Then the first bolt is only 1 square away.",
       "Give your function a number for the first gap: `def collect_row(gap):`."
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
      "title": "Thinking like the robot",
      "text": "The robot only knows where it is and which way it faces. `forward` changes where it is. `left` and `right` change only the way it faces.\n\nInside, a robot is just a few variables. Here it starts at column 1, row 1, facing right. Down the screen means a bigger row number.",
      "walk": "col, row = 1, 1\nfacing = \"right\"\ncol += 3\nfacing = \"down\"\nrow += 2\nprint(col, row, facing)",
      "short": "Turning and moving are separate. If you get lost, put your finger on the map and pretend to be the robot.",
      "trace": [
       [
        1,
        [
         [
          "col",
          "1"
         ],
         [
          "row",
          "1"
         ]
        ],
        "",
        "Column 1, row 1."
       ],
       [
        2,
        [
         [
          "col",
          "1"
         ],
         [
          "row",
          "1"
         ],
         [
          "facing",
          "'right'"
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "col",
          "4"
         ],
         [
          "row",
          "1"
         ],
         [
          "facing",
          "'right'"
         ]
        ],
        "",
        "`forward(3)` while facing right adds 3 to the column."
       ],
       [
        4,
        [
         [
          "col",
          "4"
         ],
         [
          "row",
          "1"
         ],
         [
          "facing",
          "'down'"
         ]
        ],
        "",
        "`right()` only turns it. It hasn't moved."
       ],
       [
        5,
        [
         [
          "col",
          "4"
         ],
         [
          "row",
          "3"
         ],
         [
          "facing",
          "'down'"
         ]
        ],
        "",
        "Now `forward(2)` goes down, so the row changes."
       ],
       [
        6,
        [
         [
          "col",
          "4"
         ],
         [
          "row",
          "3"
         ],
         [
          "facing",
          "'down'"
         ]
        ],
        "4 3 down\n",
        ""
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Spot the repeat",
      "text": "When you see the same moves again and again, find the smallest piece that repeats. Write it once and put it in a loop. Then count how many times it happens.",
      "walk": "moves = \"\"\nfor step in range(3):\n    moves += \"up \"\n    moves += \"across \"\nprint(moves)",
      "short": "Find the piece that repeats, then loop it.",
      "trace": [
       [
        1,
        [
         [
          "moves",
          "''"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "moves",
          "''"
         ],
         [
          "step",
          "0"
         ]
        ],
        "",
        "Do the piece three times."
       ],
       [
        3,
        [
         [
          "moves",
          "'up '"
         ],
         [
          "step",
          "0"
         ]
        ],
        "",
        "The first half of the piece."
       ],
       [
        4,
        [
         [
          "moves",
          "'up across '"
         ],
         [
          "step",
          "0"
         ]
        ],
        "",
        "The second half."
       ],
       [
        2,
        [
         [
          "moves",
          "'up across '"
         ],
         [
          "step",
          "1"
         ]
        ],
        "",
        "Do the piece three times."
       ],
       [
        3,
        [
         [
          "moves",
          "'up across up '"
         ],
         [
          "step",
          "1"
         ]
        ],
        "",
        "The first half of the piece."
       ],
       [
        4,
        [
         [
          "moves",
          "'up across up across '"
         ],
         [
          "step",
          "1"
         ]
        ],
        "",
        "The second half."
       ],
       [
        2,
        [
         [
          "moves",
          "'up across up across '"
         ],
         [
          "step",
          "2"
         ]
        ],
        "",
        "Do the piece three times."
       ],
       [
        3,
        [
         [
          "moves",
          "'up across up across up '"
         ],
         [
          "step",
          "2"
         ]
        ],
        "",
        "The first half of the piece."
       ],
       [
        4,
        [
         [
          "moves",
          "'up across up across up across '"
         ],
         [
          "step",
          "2"
         ]
        ],
        "",
        "The second half."
       ],
       [
        2,
        [
         [
          "moves",
          "'up across up across up across '"
         ],
         [
          "step",
          "2"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ],
       [
        5,
        [
         [
          "moves",
          "'up across up across up across '"
         ],
         [
          "step",
          "2"
         ]
        ],
        "up across up across up across \n",
        "Six moves from one short piece."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Name a group of moves",
      "text": "Dancers don't say every step. They say \"do the chorus\". A function does that for moves: write the group once, give it a name, and call it when you need it.\n\nIf one part is a little different each time, make it an input.",
      "walk": "def chorus(claps):\n    print(\"spin\")\n    print(\"clap \" * claps)\n\nchorus(2)\nprint(\"walk\")\nchorus(1)",
      "short": "Same moves again? Make a function. A small difference? Make it an input.",
      "trace": [
       [
        1,
        [],
        "",
        "Learn the group of moves. Nothing happens yet."
       ],
       [
        5,
        [],
        "",
        "Do the group, with 2 claps."
       ],
       [
        2,
        [
         [
          "in",
          "chorus"
         ],
         [
          "claps",
          "2"
         ]
        ],
        "spin\n",
        "This part is always the same."
       ],
       [
        3,
        [
         [
          "in",
          "chorus"
         ],
         [
          "claps",
          "2"
         ]
        ],
        "clap clap \n",
        "This part depends on the input."
       ],
       [
        6,
        [],
        "walk\n",
        "A move between the groups."
       ],
       [
        7,
        [],
        "",
        "The same group, with 1 clap."
       ],
       [
        2,
        [
         [
          "in",
          "chorus"
         ],
         [
          "claps",
          "1"
         ]
        ],
        "spin\n",
        "This part is always the same."
       ],
       [
        3,
        [
         [
          "in",
          "chorus"
         ],
         [
          "claps",
          "1"
         ]
        ],
        "clap \n",
        "This part depends on the input."
       ]
      ]
     }
    ]
   },
   {
    "id": "sensors",
    "title": "Sensors",
    "glyph": "distance()",
    "blurb": "Let the robot look before it moves",
    "steps": [
     {
      "kind": "code",
      "title": "How far is the wall?",
      "id": "sensors-1",
      "text": "`robot.distance()` says how many clear squares are ahead. 0 means there's a wall right in front.\n\nRun it. Then try calling it after a turn.",
      "world": "#########\n#...>...#\n#.......#\n#.......#\n#########",
      "code": "import robot\n\nprint(\"Ahead:\", robot.distance())\nrobot.right()\nprint(\"Down:\", robot.distance())\n"
     },
     {
      "kind": "code",
      "title": "Stop at any wall",
      "id": "sensors-2",
      "text": "You could count squares, but real robots don't know the map. Use a `while` loop that drives until the wall is right in front.\n\nI'll test it on other corridors too.",
      "world": "#########\n#>.....G#\n#########",
      "code": "import robot\n\nrobot.forward(1)\n",
      "check": "need(world.at_goal, \"It should drive all the way to the wall.\")\nw = run_world(\"####\\n#>G#\\n####\")\nneed(w.error is None and w.world.at_goal, \"It works here, but crashed or stopped early in a short corridor.\")\nw = run_world(\"############\\n#>........G#\\n############\")\nneed(w.world.at_goal, \"It works here, but didn't get to the end of a longer corridor.\")",
      "solution": "import robot\n\nwhile robot.distance() > 0:\n    robot.forward(1)",
      "hints": [
       "While the distance is above 0, go forward 1."
      ]
     },
     {
      "kind": "code",
      "title": "Follow the colours",
      "id": "sensors-3",
      "text": "`robot.colour()` tells you the colour of the floor under the robot: `\"red\"`, `\"blue\"`, `\"green\"` or `\"none\"`.\n\nHere **red** means turn right and **blue** means turn left. Drive until you reach **green**.",
      "world": "########\n#>...r##\n#####.##\n##b..r##\n##.#####\n##b...g#\n########",
      "code": "import robot\n\nwhile robot.colour() != \"green\":\n    robot.forward(1)\n",
      "check": "need(world.colour == \"green\", \"The robot hasn't reached the green square.\")\nw = run_world(\"######\\n#>.r##\\n###.##\\n###bg#\\n######\")\nneed(w.error is None and w.world.colour == \"green\", \"It works here, but not on another coloured track.\")",
      "solution": "import robot\n\nwhile robot.colour() != \"green\":\n    robot.forward(1)\n    if robot.colour() == \"red\":\n        robot.right()\n    elif robot.colour() == \"blue\":\n        robot.left()",
      "hints": [
       "After each move, look at the colour and turn if you need to."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: unknown corridor",
      "id": "sensors-4",
      "text": "The corridor bends, and you don't know which way. Get to the flag on **any** corridor like this. `robot.at_goal()` tells you when you've arrived.",
      "world": "########\n#>...###\n####.###\n####...#\n######.#\n#G.....#\n########",
      "code": "import robot\n\nwhile not robot.at_goal():\n    if robot.distance() > 0:\n        robot.forward(1)\n",
      "check": "need(world.at_goal, \"Not at the flag yet.\")\nfor m in [\"######\\n###G##\\n###.##\\n#>..##\\n######\", \"#######\\n#...###\\n#.#.###\\n#G#.###\\n###.###\\n###^###\\n#######\"]:\n    w = run_world(m)\n    need(w.error is None and w.world.at_goal, \"It works here, but got stuck in a different corridor.\")",
      "solution": "import robot\n\nwhile not robot.at_goal():\n    if robot.distance() > 0:\n        robot.forward(1)\n    else:\n        robot.left()\n        if robot.distance() == 0:\n            robot.right()\n            robot.right()",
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
      "title": "Sense, think, act",
      "text": "A program that counts squares works on one map only. Real robots do three things, again and again: **sense** (look), **think** (decide), **act** (move). That works on maps they've never seen.\n\nHere `ahead` is what `robot.distance()` would say.",
      "walk": "ahead = 3\nmoves = 0\nwhile ahead > 0:\n    ahead -= 1\n    moves += 1\nprint(\"wall after\", moves)",
      "short": "Put the sensor in the loop's question, so the robot looks again before every move.",
      "trace": [
       [
        1,
        [
         [
          "ahead",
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
          "ahead",
          "3"
         ],
         [
          "moves",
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
          "ahead",
          "3"
         ],
         [
          "moves",
          "0"
         ]
        ],
        "",
        "Sense: how far is the wall? Think: is there room?"
       ],
       [
        4,
        [
         [
          "ahead",
          "2"
         ],
         [
          "moves",
          "0"
         ]
        ],
        "",
        "Act: go forward 1, so the wall is one square closer."
       ],
       [
        5,
        [
         [
          "ahead",
          "2"
         ],
         [
          "moves",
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
          "ahead",
          "2"
         ],
         [
          "moves",
          "1"
         ]
        ],
        "",
        "Sense: how far is the wall? Think: is there room?"
       ],
       [
        4,
        [
         [
          "ahead",
          "1"
         ],
         [
          "moves",
          "1"
         ]
        ],
        "",
        "Act: go forward 1, so the wall is one square closer."
       ],
       [
        5,
        [
         [
          "ahead",
          "1"
         ],
         [
          "moves",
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
          "ahead",
          "1"
         ],
         [
          "moves",
          "2"
         ]
        ],
        "",
        "Sense: how far is the wall? Think: is there room?"
       ],
       [
        4,
        [
         [
          "ahead",
          "0"
         ],
         [
          "moves",
          "2"
         ]
        ],
        "",
        "Act: go forward 1, so the wall is one square closer."
       ],
       [
        5,
        [
         [
          "ahead",
          "0"
         ],
         [
          "moves",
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
          "ahead",
          "0"
         ],
         [
          "moves",
          "3"
         ]
        ],
        "",
        "0 squares ahead. Don't move."
       ],
       [
        6,
        [
         [
          "ahead",
          "0"
         ],
         [
          "moves",
          "3"
         ]
        ],
        "wall after 3\n",
        ""
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Follow the signs",
      "text": "You drive by looking at signs. A robot can too: it reads the floor under it and has a rule for each colour. After each step, look, decide, and go on.\n\nHere the list stands for the colours the robot finds.",
      "walk": "floor = [\"none\", \"yellow\", \"none\", \"white\"]\nat = 0\nwhile floor[at] != \"white\":\n    if floor[at] == \"yellow\":\n        print(\"turn\")\n    at += 1\nprint(\"stop at\", at)",
      "short": "In the loop: check the colour, do what it says, move on.",
      "trace": [
       [
        1,
        [
         [
          "floor",
          "['none', 'yellow', 'none', 'white']"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "floor",
          "['none', 'yellow', 'none', 'white']"
         ],
         [
          "at",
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
          "floor",
          "['none', 'yellow', 'none', 'white']"
         ],
         [
          "at",
          "0"
         ]
        ],
        "",
        "`!=` means \"not the same\". Are we at the end yet?"
       ],
       [
        4,
        [
         [
          "floor",
          "['none', 'yellow', 'none', 'white']"
         ],
         [
          "at",
          "0"
         ]
        ],
        "",
        "Is there a sign here?"
       ],
       [
        6,
        [
         [
          "floor",
          "['none', 'yellow', 'none', 'white']"
         ],
         [
          "at",
          "1"
         ]
        ],
        "",
        "Then go on to the next square."
       ],
       [
        3,
        [
         [
          "floor",
          "['none', 'yellow', 'none', 'white']"
         ],
         [
          "at",
          "1"
         ]
        ],
        "",
        "`!=` means \"not the same\". Are we at the end yet?"
       ],
       [
        4,
        [
         [
          "floor",
          "['none', 'yellow', 'none', 'white']"
         ],
         [
          "at",
          "1"
         ]
        ],
        "",
        "Is there a sign here?"
       ],
       [
        5,
        [
         [
          "floor",
          "['none', 'yellow', 'none', 'white']"
         ],
         [
          "at",
          "1"
         ]
        ],
        "turn\n",
        "Yes, so follow its rule."
       ],
       [
        6,
        [
         [
          "floor",
          "['none', 'yellow', 'none', 'white']"
         ],
         [
          "at",
          "2"
         ]
        ],
        "",
        "Then go on to the next square."
       ],
       [
        3,
        [
         [
          "floor",
          "['none', 'yellow', 'none', 'white']"
         ],
         [
          "at",
          "2"
         ]
        ],
        "",
        "`!=` means \"not the same\". Are we at the end yet?"
       ],
       [
        4,
        [
         [
          "floor",
          "['none', 'yellow', 'none', 'white']"
         ],
         [
          "at",
          "2"
         ]
        ],
        "",
        "Is there a sign here?"
       ],
       [
        6,
        [
         [
          "floor",
          "['none', 'yellow', 'none', 'white']"
         ],
         [
          "at",
          "3"
         ]
        ],
        "",
        "Then go on to the next square."
       ],
       [
        3,
        [
         [
          "floor",
          "['none', 'yellow', 'none', 'white']"
         ],
         [
          "at",
          "3"
         ]
        ],
        "",
        "Not true any more, so this loop ends."
       ],
       [
        7,
        [
         [
          "floor",
          "['none', 'yellow', 'none', 'white']"
         ],
         [
          "at",
          "3"
         ]
        ],
        "stop at 3\n",
        ""
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Try one way, then the other",
      "text": "In a dark corridor you feel a wall in front of you. You put a hand out to the left. A wall there too? Then the way on must be to the right.\n\nThe robot can only see straight ahead. So it has to **turn** to look, and turn again if it's blocked.",
      "walk": "room = {\"left\": 0, \"right\": 3}\nfacing = \"left\"\nif room[facing] == 0:\n    print(\"blocked\")\n    facing = \"right\"\nprint(\"go\", facing)",
      "short": "Turn and look. If it's blocked, turn to the other side.",
      "trace": [
       [
        1,
        [
         [
          "room",
          "{'left': 0, 'right': 3}"
         ]
        ],
        "",
        "What the robot will find: no room on the left, 3 squares on the right."
       ],
       [
        2,
        [
         [
          "room",
          "{'left': 0, 'right': 3}"
         ],
         [
          "facing",
          "'left'"
         ]
        ],
        "",
        "Turn left first, to look."
       ],
       [
        3,
        [
         [
          "room",
          "{'left': 0, 'right': 3}"
         ],
         [
          "facing",
          "'left'"
         ]
        ],
        "",
        "Is there no room this way?"
       ],
       [
        4,
        [
         [
          "room",
          "{'left': 0, 'right': 3}"
         ],
         [
          "facing",
          "'left'"
         ]
        ],
        "blocked\n",
        "Blocked, so this isn't the way."
       ],
       [
        5,
        [
         [
          "room",
          "{'left': 0, 'right': 3}"
         ],
         [
          "facing",
          "'right'"
         ]
        ],
        "",
        "Turn to the other side."
       ],
       [
        6,
        [
         [
          "room",
          "{'left': 0, 'right': 3}"
         ],
         [
          "facing",
          "'right'"
         ]
        ],
        "go right\n",
        "This way is open."
       ]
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
      "text": "Write `look()` that returns a dictionary with the distance `\"ahead\"`, `\"left\"` and `\"right\"`. The robot must finish facing the way it started.",
      "world": "#######\n#..#..#\n#..>..#\n#.....#\n#.....#\n#######",
      "code": "import robot\n\ndef look():\n    view = {\"ahead\": robot.distance()}\n    return view\n\nprint(look())\n",
      "check": "r = run_world(\"#######\\n#..#..#\\n#..>..#\\n#.....#\\n#.....#\\n#######\", 'result = look()')\nneed(r.error is None, \"look() crashed.\")\nneed(r.ns.get(\"result\") == {\"ahead\": 2, \"left\": 0, \"right\": 2}, f\"I want ahead 2, left 0, right 2. I got {r.ns.get('result')}.\")\nneed(world.facing == \"east\", \"The robot should end up facing the way it started.\")",
      "solution": "import robot\n\ndef look():\n    view = {\"ahead\": robot.distance()}\n    robot.left()\n    view[\"left\"] = robot.distance()\n    robot.right()\n    robot.right()\n    view[\"right\"] = robot.distance()\n    robot.left()\n    return view\n\nprint(look())",
      "hints": [
       "Turn left and measure. Then two rights to face the other side, measure, and turn back."
      ]
     },
     {
      "kind": "code",
      "title": "The right-hand rule",
      "id": "maze-2",
      "text": "In many mazes you can always get out by keeping your right hand on the wall. At every square:\n\n- if the right is open, turn right and go\n- if not, and ahead is open, go\n- if not, turn left\n\nFinish the code.",
      "world": "#########\n#>..#...#\n###.#.#.#\n#...#.#.#\n#.###.#.#\n#.....#G#\n#########",
      "code": "import robot\n\ndef right_is_open():\n    robot.right()\n    is_open = robot.distance() > 0\n    robot.left()\n    return is_open\n\nwhile not robot.at_goal():\n    if right_is_open():\n        robot.right()\n        robot.forward(1)\n",
      "check": "need(world.at_goal, \"Not out of the maze yet.\")\nw = run_world(\"#######\\n#>..#.#\\n###...#\\n#...#.#\\n#.###.#\\n#....G#\\n#######\")\nneed(w.error is None and w.world.at_goal, \"It solved this maze, but not my secret one.\")",
      "solution": "import robot\n\ndef right_is_open():\n    robot.right()\n    is_open = robot.distance() > 0\n    robot.left()\n    return is_open\n\nwhile not robot.at_goal():\n    if right_is_open():\n        robot.right()\n        robot.forward(1)\n    elif robot.distance() > 0:\n        robot.forward(1)\n    else:\n        robot.left()",
      "hints": [
       "You need an `elif` and an `else`, one for each of the other two rules."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: count the steps",
      "id": "maze-3",
      "text": "Solve this maze, and when you arrive print how many squares you moved, like `Moved 12 squares`.\n\nBring your code from the last step.",
      "carry": true,
      "world": "###########\n#>....#...#\n#.###.#.#.#\n#.#.....#.#\n#.#.###.#.#\n#...#...#G#\n###########",
      "check": "need(world.at_goal, \"Not out of the maze yet.\")\nneed(lines and lines[-1] == f\"Moved {world.moves} squares\", f\"The robot really moved {world.moves} squares. Print exactly: Moved {world.moves} squares\")",
      "solution": "import robot\n\nmoves = 0\n\ndef right_is_open():\n    robot.right()\n    is_open = robot.distance() > 0\n    robot.left()\n    return is_open\n\nwhile not robot.at_goal():\n    if right_is_open():\n        robot.right()\n        robot.forward(1)\n        moves += 1\n    elif robot.distance() > 0:\n        robot.forward(1)\n        moves += 1\n    else:\n        robot.left()\n\nprint(f\"Moved {moves} squares\")",
      "hints": [
       "Keep a counter that goes up whenever you call `forward(1)`. There are two places in your loop where the robot moves."
      ],
      "code": "import robot\n\ndef right_is_open():\n    robot.right()\n    is_open = robot.distance() > 0\n    robot.left()\n    return is_open\n\nwhile not robot.at_goal():\n    if right_is_open():\n        robot.right()\n        robot.forward(1)\n    elif robot.distance() > 0:\n        robot.forward(1)\n    else:\n        robot.left()\n"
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
      "title": "Look and come back",
      "text": "To see what's on its left, a robot has to turn its head, or its whole body. The rule for a good look: whatever you turn, **turn back**. Then the rest of the program can trust that nothing has changed.\n\nHere's the same idea with a list you peek into. Several answers come back together in a dictionary.",
      "walk": "def peek(row, at):\n    seen = {}\n    seen[\"here\"] = row[at]\n    at += 1\n    seen[\"next\"] = row[at]\n    at -= 1\n    return seen\n\nprint(peek([\"wall\", \"gap\"], 0))",
      "short": "Turn, look, turn back. Collect the answers in a dictionary.",
      "trace": [
       [
        1,
        [],
        "",
        ""
       ],
       [
        9,
        [],
        "",
        ""
       ],
       [
        2,
        [
         [
          "in",
          "peek"
         ],
         [
          "row",
          "['wall', 'gap']"
         ],
         [
          "at",
          "0"
         ],
         [
          "seen",
          "{}"
         ]
        ],
        "",
        "A dictionary to collect what we see."
       ],
       [
        3,
        [
         [
          "in",
          "peek"
         ],
         [
          "row",
          "['wall', 'gap']"
         ],
         [
          "at",
          "0"
         ],
         [
          "seen",
          "{'here': 'wall'}"
         ]
        ],
        "",
        "Look here."
       ],
       [
        4,
        [
         [
          "in",
          "peek"
         ],
         [
          "row",
          "['wall', 'gap']"
         ],
         [
          "at",
          "1"
         ],
         [
          "seen",
          "{'here': 'wall'}"
         ]
        ],
        "",
        "Move to look further."
       ],
       [
        5,
        [
         [
          "in",
          "peek"
         ],
         [
          "row",
          "['wall', 'gap']"
         ],
         [
          "at",
          "1"
         ],
         [
          "seen",
          "{'here': 'wall', 'next': 'gap'}"
         ]
        ],
        "",
        "Look there."
       ],
       [
        6,
        [
         [
          "in",
          "peek"
         ],
         [
          "row",
          "['wall', 'gap']"
         ],
         [
          "at",
          "0"
         ],
         [
          "seen",
          "{'here': 'wall', 'next': 'gap'}"
         ]
        ],
        "",
        "And go back to where we were."
       ],
       [
        7,
        [
         [
          "in",
          "peek"
         ],
         [
          "row",
          "['wall', 'gap']"
         ],
         [
          "at",
          "0"
         ],
         [
          "seen",
          "{'here': 'wall', 'next': 'gap'}"
         ],
         [
          "gives back",
          "{'here': 'wall', 'next': 'gap'}"
         ]
        ],
        "",
        "Hand back everything we saw."
       ],
       [
        9,
        [],
        "{'here': 'wall', 'next': 'gap'}\n",
        "Back on this line, now that the function has finished."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Keep a hand on the wall",
      "text": "Imagine you're in a dark maze. Put your right hand on the wall and walk, never letting go. If the maze's walls are all joined up, you'll reach the exit in the end. You might take the long way round.\n\nAs a rule for each square: try right first, then straight on, then left. This walk shows how the rule picks a way.",
      "walk": "right, ahead = False, True\nif right:\n    way = \"turn right and go\"\nelif ahead:\n    way = \"go straight on\"\nelse:\n    way = \"turn left\"\nprint(way)",
      "short": "Right if you can, else straight on, else turn left. Then look again.",
      "trace": [
       [
        1,
        [
         [
          "right",
          "False"
         ],
         [
          "ahead",
          "True"
         ]
        ],
        "",
        "What the robot sees: a wall on the right, a gap ahead."
       ],
       [
        2,
        [
         [
          "right",
          "False"
         ],
         [
          "ahead",
          "True"
         ]
        ],
        "",
        "Is the right open? No."
       ],
       [
        4,
        [
         [
          "right",
          "False"
         ],
         [
          "ahead",
          "True"
         ]
        ],
        "",
        "Is it open ahead? Yes."
       ],
       [
        5,
        [
         [
          "right",
          "False"
         ],
         [
          "ahead",
          "True"
         ],
         [
          "way",
          "'go straight on'"
         ]
        ],
        "",
        "So this rule wins."
       ],
       [
        8,
        [
         [
          "right",
          "False"
         ],
         [
          "ahead",
          "True"
         ],
         [
          "way",
          "'go straight on'"
         ]
        ],
        "go straight on\n",
        ""
       ]
      ]
     }
    ]
   },
   {
    "id": "turtle",
    "title": "Turtle art",
    "glyph": "circle(50)",
    "blurb": "Draw shapes and patterns with code",
    "steps": [
     {
      "kind": "code",
      "title": "Draw a shape",
      "id": "turtle-1",
      "text": "The turtle carries a pen. Move it and it draws.\n\nRun it. Then make a triangle with 3 sides. The turn is always 360 divided by the number of sides.",
      "code": "import turtle\n\nt = turtle.Turtle()\nt.pensize(4)\nt.color(\"blue\")\n\nfor side in range(4):\n    t.forward(100)\n    t.right(90)\n"
     },
     {
      "kind": "code",
      "title": "Any shape",
      "id": "turtle-2",
      "text": "Write `polygon(sides, length)` so it can draw any shape. Then draw a hexagon, which has 6 sides.",
      "code": "import turtle\n\nt = turtle.Turtle()\nt.pensize(3)\n\ndef polygon(sides, length):\n    for i in range(4):\n        t.forward(100)\n        t.right(90)\n\npolygon(6, 70)\n",
      "check": "need(segments == 6, f\"A hexagon has 6 sides. You drew {segments}.\")\nneed(closed, \"The shape should end where it started. Check the angle.\")\nr = run_src(src, tail=\"polygon(9, 40)\")\nneed(r.error is None, \"It draws a hexagon, but polygon(9, 40) crashed.\")\nlast = [e for e in r.events if e[0] == \"line\"][segments:]\nneed(len(last) == 9, f\"It draws a hexagon, but polygon(9, 40) drew {len(last)} sides, not 9.\")\ndef far(x1, y1, x2, y2): return ((x1 - x2) ** 2 + (y1 - y2) ** 2) ** 0.5\nneed(all(abs(far(*e[1:5]) - 40) < 0.5 for e in last), \"polygon(9, 40) should have sides 40 long. Is length used?\")\nneed(far(*last[0][1:3], *last[-1][3:5]) < 0.5, \"polygon(9, 40) didn't end where it started. Check the angle.\")",
      "solution": "import turtle\n\nt = turtle.Turtle()\nt.pensize(3)\n\ndef polygon(sides, length):\n    for i in range(sides):\n        t.forward(length)\n        t.right(360 / sides)\n\npolygon(6, 70)",
      "hints": [
       "Use `sides` in two places and `length` in one."
      ]
     },
     {
      "kind": "code",
      "title": "Spin it",
      "id": "turtle-3",
      "text": "Small turns make big patterns. Change the numbers and see what happens. What does 91 do? What about 144 or 170?",
      "code": "import turtle\n\nt = turtle.Turtle()\nt.pensize(2)\ncolours = [\"red\", \"orange\", \"blue\", \"green\"]\n\nfor i in range(80):\n    t.color(colours[i % 4])\n    t.forward(i * 2)\n    t.right(91)\n"
     },
     {
      "kind": "code",
      "title": "Functions that call themselves",
      "id": "turtle-4",
      "text": "A tree is a branch with two smaller trees on the end. So the function `tree` calls itself. This is called **recursion**. The `if` at the top stops it going on for ever.\n\n`penup()` lets the turtle move without drawing, and `pendown()` starts the drawing again.\n\nRun it, then change the angle or the 0.7.",
      "code": "import turtle\n\nt = turtle.Turtle()\nt.left(90)\nt.penup()\nt.back(130)\nt.pendown()\n\ndef tree(length):\n    if length < 8:\n        return\n    t.pensize(length / 10)\n    if length > 20:\n        t.color(\"brown\")\n    else:\n        t.color(\"green\")\n    t.forward(length)\n    t.left(28)\n    tree(length * 0.7)\n    t.right(56)\n    tree(length * 0.7)\n    t.left(28)\n    t.penup()\n    t.back(length)\n    t.pendown()\n\ntree(80)\n"
     },
     {
      "kind": "code",
      "title": "Final challenge: a flower",
      "id": "turtle-5",
      "text": "Draw a flower with at least 6 petals using **two** functions: `petal()` draws one petal, `flower()` calls `petal()` and turns between each one.\n\nYou decide what a petal looks like. Colours are up to you.",
      "code": "import turtle\n\nt = turtle.Turtle()\n\ndef petal():\n    t.circle(40)\n\npetal()\n",
      "check": "need(\"petal\" in ns and \"flower\" in ns, \"Make both functions: petal and flower.\")\nneed(segments >= 12, \"That's a small flower. Add more petals.\")\nneed(\"petal\" in def_src(\"flower\"), \"flower() should call petal().\")\nneed(len(headings) >= 6, \"Turn a bit between petals so they spread out. I want at least 6.\")",
      "solution": "import turtle\n\nt = turtle.Turtle()\n\ndef petal():\n    t.color(\"tomato\")\n    t.circle(40)\n\ndef flower(petals):\n    for i in range(petals):\n        petal()\n        t.left(360 / petals)\n\nflower(8)",
      "hints": [
       "In `flower()`, loop 6 times. Each time draw a petal and turn 60 degrees."
      ]
     }
    ],
    "flow": [
     "L1",
     1,
     2,
     3,
     "L2",
     4,
     5
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "Angles",
      "text": "The turtle turns in degrees. A full turn is 360. If it walks round any closed shape and ends up facing the way it started, it has turned 360 in total. So each corner of a shape with equal sides is 360 divided by the number of sides.",
      "walk": "sides = 6\nturn = 360 / sides\ntotal = 0\nfor i in range(sides):\n    total += turn\nprint(turn, total)",
      "short": "Turn by `360 / sides` at each corner.",
      "trace": [
       [
        1,
        [
         [
          "sides",
          "6"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "sides",
          "6"
         ],
         [
          "turn",
          "60.0"
         ]
        ],
        "",
        "Share the full turn between the corners."
       ],
       [
        3,
        [
         [
          "sides",
          "6"
         ],
         [
          "turn",
          "60.0"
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
          "sides",
          "6"
         ],
         [
          "turn",
          "60.0"
         ],
         [
          "total",
          "0"
         ],
         [
          "i",
          "0"
         ]
        ],
        "",
        "Next corner."
       ],
       [
        5,
        [
         [
          "sides",
          "6"
         ],
         [
          "turn",
          "60.0"
         ],
         [
          "total",
          "60.0"
         ],
         [
          "i",
          "0"
         ]
        ],
        "",
        "Add this corner's turn."
       ],
       [
        4,
        [
         [
          "sides",
          "6"
         ],
         [
          "turn",
          "60.0"
         ],
         [
          "total",
          "60.0"
         ],
         [
          "i",
          "1"
         ]
        ],
        "",
        "Next corner."
       ],
       [
        5,
        [
         [
          "sides",
          "6"
         ],
         [
          "turn",
          "60.0"
         ],
         [
          "total",
          "120.0"
         ],
         [
          "i",
          "1"
         ]
        ],
        "",
        "Add this corner's turn."
       ],
       [
        4,
        [
         [
          "sides",
          "6"
         ],
         [
          "turn",
          "60.0"
         ],
         [
          "total",
          "120.0"
         ],
         [
          "i",
          "2"
         ]
        ],
        "",
        "Next corner."
       ],
       [
        5,
        [
         [
          "sides",
          "6"
         ],
         [
          "turn",
          "60.0"
         ],
         [
          "total",
          "180.0"
         ],
         [
          "i",
          "2"
         ]
        ],
        "",
        "Add this corner's turn."
       ],
       [
        4,
        [
         [
          "sides",
          "6"
         ],
         [
          "turn",
          "60.0"
         ],
         [
          "total",
          "180.0"
         ],
         [
          "i",
          "3"
         ]
        ],
        "",
        "Next corner."
       ],
       [
        5,
        [
         [
          "sides",
          "6"
         ],
         [
          "turn",
          "60.0"
         ],
         [
          "total",
          "240.0"
         ],
         [
          "i",
          "3"
         ]
        ],
        "",
        "Add this corner's turn."
       ],
       [
        4,
        [
         [
          "sides",
          "6"
         ],
         [
          "turn",
          "60.0"
         ],
         [
          "total",
          "240.0"
         ],
         [
          "i",
          "4"
         ]
        ],
        "",
        "Next corner."
       ],
       [
        5,
        [
         [
          "sides",
          "6"
         ],
         [
          "turn",
          "60.0"
         ],
         [
          "total",
          "300.0"
         ],
         [
          "i",
          "4"
         ]
        ],
        "",
        "Add this corner's turn."
       ],
       [
        4,
        [
         [
          "sides",
          "6"
         ],
         [
          "turn",
          "60.0"
         ],
         [
          "total",
          "300.0"
         ],
         [
          "i",
          "5"
         ]
        ],
        "",
        "Next corner."
       ],
       [
        5,
        [
         [
          "sides",
          "6"
         ],
         [
          "turn",
          "60.0"
         ],
         [
          "total",
          "360.0"
         ],
         [
          "i",
          "5"
         ]
        ],
        "",
        "Add this corner's turn."
       ],
       [
        4,
        [
         [
          "sides",
          "6"
         ],
         [
          "turn",
          "60.0"
         ],
         [
          "total",
          "360.0"
         ],
         [
          "i",
          "5"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ],
       [
        6,
        [
         [
          "sides",
          "6"
         ],
         [
          "turn",
          "60.0"
         ],
         [
          "total",
          "360.0"
         ],
         [
          "i",
          "5"
         ]
        ],
        "60.0 360.0\n",
        "All the way round."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "A function that calls itself",
      "text": "Imagine two mirrors facing each other: a picture in a picture in a picture. A recursive function does a small part of the job, then calls **itself** for the rest.\n\nIt needs a way to stop. That's the `if` at the top.",
      "walk": "def countdown(n):\n    if n == 0:\n        return\n    print(n)\n    countdown(n - 1)\n\ncountdown(2)",
      "short": "Every recursive function needs a stopping `if`, and must call itself with something **smaller**.",
      "trace": [
       [
        1,
        [],
        "",
        ""
       ],
       [
        7,
        [],
        "",
        "Start it off."
       ],
       [
        2,
        [
         [
          "in",
          "countdown"
         ],
         [
          "n",
          "2"
         ]
        ],
        "",
        "Time to stop?"
       ],
       [
        4,
        [
         [
          "in",
          "countdown"
         ],
         [
          "n",
          "2"
         ]
        ],
        "2\n",
        "Do a small part of the job."
       ],
       [
        5,
        [
         [
          "in",
          "countdown"
         ],
         [
          "n",
          "2"
         ]
        ],
        "",
        "Then ask a new copy of the function to do the rest, with a smaller number."
       ],
       [
        2,
        [
         [
          "in",
          "countdown"
         ],
         [
          "n",
          "1"
         ]
        ],
        "",
        "Time to stop?"
       ],
       [
        4,
        [
         [
          "in",
          "countdown"
         ],
         [
          "n",
          "1"
         ]
        ],
        "1\n",
        "Do a small part of the job."
       ],
       [
        5,
        [
         [
          "in",
          "countdown"
         ],
         [
          "n",
          "1"
         ]
        ],
        "",
        "Then ask a new copy of the function to do the rest, with a smaller number."
       ],
       [
        2,
        [
         [
          "in",
          "countdown"
         ],
         [
          "n",
          "0"
         ]
        ],
        "",
        "Time to stop?"
       ],
       [
        3,
        [
         [
          "in",
          "countdown"
         ],
         [
          "n",
          "0"
         ]
        ],
        "",
        "Yes. Go back without calling again."
       ]
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "bigger",
  "title": "Bigger programs",
  "blurb": "How to keep a program tidy when it grows past one screen. Do the toolbox first.",
  "topics": [
   {
    "id": "tidy",
    "title": "Tidy up",
    "glyph": "def report():",
    "blurb": "Turn a long script into clear pieces",
    "steps": [
     {
      "kind": "predict",
      "title": "What runs first?",
      "id": "tidy-1",
      "text": "",
      "code": "def b():\n    print(\"b\", end=\" \")\n\ndef a():\n    print(\"a\", end=\" \")\n    b()\n\nprint(\"start\", end=\" \")\na()\n",
      "options": [
       "b a start",
       "start b a",
       "start a b",
       "a b start"
      ],
      "why": "`def` only teaches Python the function. Nothing inside it runs until it's called.",
      "answer": 2
     },
     {
      "kind": "code",
      "title": "Find the copies",
      "id": "tidy-2",
      "text": "This works, but the same three lines appear three times. If you change one, you must remember the others.\n\nWrite one function `drive(name, power, seconds)` and use it three times. The output must stay the same.",
      "code": "print(\"Moving forward\")\nprint(\"  power 60\")\nprint(\"  for 2 s\")\nprint(\"Moving back\")\nprint(\"  power 40\")\nprint(\"  for 1 s\")\nprint(\"Moving forward\")\nprint(\"  power 90\")\nprint(\"  for 3 s\")\n",
      "check": "need(lines == [\"Moving forward\",\"  power 60\",\"  for 2 s\",\"Moving back\",\"  power 40\",\"  for 1 s\",\"Moving forward\",\"  power 90\",\"  for 3 s\"], \"The output should be exactly the same as before.\")\nneed(\"drive\" in ns, \"Make a function called drive.\")\nneed(code.count(\"print(\") <= 3, \"Good. Now the print lines should only be inside drive().\")",
      "solution": "def drive(name, power, seconds):\n    print(f\"Moving {name}\")\n    print(f\"  power {power}\")\n    print(f\"  for {seconds} s\")\n\ndrive(\"forward\", 60, 2)\ndrive(\"back\", 40, 1)\ndrive(\"forward\", 90, 3)",
      "hints": [
       "Which parts change each time? Those become the inputs."
      ]
     },
     {
      "kind": "code",
      "title": "Data out, code in",
      "id": "tidy-3",
      "text": "Even better: put the plan in a list, and let a loop do the driving. Then changing the route means changing data, not code.\n\nUse `route` to print the same kind of lines: `forward 60`, `back 40`, `forward 90`, `left 30`.",
      "code": "route = [(\"forward\", 60), (\"back\", 40), (\"forward\", 90), (\"left\", 30)]\n\nprint(\"forward 60\")\n",
      "check": "need(lines == [\"forward 60\",\"back 40\",\"forward 90\",\"left 30\"], \"I want 4 lines, one for each step of the route.\")\nneed(has(\"For\"), \"Use a loop over route.\")\nr = with_values(route=[(\"forward\", 60), (\"back\", 40), (\"forward\", 90), (\"left\", 30), (\"back\", 5)])\nneed(r.lines[-1:] == [\"back 5\"], \"I added a step to route and it wasn't printed.\")",
      "solution": "route = [(\"forward\", 60), (\"back\", 40), (\"forward\", 90), (\"left\", 30)]\n\nfor move, power in route:\n    print(move, power)",
      "hints": [
       "`for move, power in route:`"
      ]
     },
     {
      "kind": "code",
      "title": "Test your own code",
      "id": "tidy-4",
      "text": "Pros write little tests that check their code. `assert` does nothing if something is true and stops the program if it isn't.\n\nSomeone wrote the tests. Write `to_power(percent)` so they all pass: 0 to 100 percent becomes 0 to 255, as a whole number, and anything outside is pulled back into range.\n\n`int()` cuts off the decimals: `int(127.5)` is 127.",
      "code": "def to_power(percent):\n    return percent\n\nassert to_power(0) == 0\nassert to_power(100) == 255\nassert to_power(50) == 127\nassert to_power(150) == 255\nassert to_power(-20) == 0\nprint(\"All tests passed\")\n",
      "check": "f = fn(\"to_power\")\nfor p, want in [(0,0),(100,255),(50,127),(150,255),(-20,0),(20,51)]:\n    need(call(f, p) == want, f\"to_power({p}) should be {want}.\")\nneed(\"All tests passed\" in out, \"Keep the tests in and let them pass.\")",
      "solution": "def to_power(percent):\n    if percent < 0:\n        percent = 0\n    if percent > 100:\n        percent = 100\n    return int(percent * 255 / 100)\n\nassert to_power(0) == 0\nassert to_power(100) == 255\nassert to_power(50) == 127\nassert to_power(150) == 255\nassert to_power(-20) == 0\nprint(\"All tests passed\")",
      "hints": [
       "Pull it into range first, with two `if`s, like `clamp` in Functions.",
       "Then `int(percent * 255 / 100)`."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: rescue this script",
      "id": "tidy-5",
      "text": "This program works but it's a mess. Rewrite it with:\n\n- `average(numbers)` that returns the average\n- `report(name, numbers)` that prints one line\n- a dictionary called `sensors` and a loop\n\nThe output must not change.",
      "code": "a = [10, 20, 30]\nt = 0\nfor x in a:\n    t = t + x\nprint(f\"left: {t / len(a)}\")\nb = [40, 60]\nt = 0\nfor x in b:\n    t = t + x\nprint(f\"right: {t / len(b)}\")\nc = [5, 5, 5, 9]\nt = 0\nfor x in c:\n    t = t + x\nprint(f\"front: {t / len(c)}\")\n",
      "check": "need(lines == [\"left: 20.0\", \"right: 50.0\", \"front: 6.0\"], \"The output should be the same three lines.\")\nneed(call(fn(\"average\"), [1, 2]) == 1.5, \"average([1, 2]) should return 1.5.\")\nneed(shown(fn(\"report\"), \"x\", [4, 6]).strip() == \"x: 5.0\", 'report(\"x\", [4, 6]) should print x: 5.0')\nneed(isinstance(ns.get(\"sensors\"), dict) and len(ns[\"sensors\"]) == 3, \"Put the three sensors in a dictionary called sensors.\")",
      "solution": "sensors = {\n    \"left\": [10, 20, 30],\n    \"right\": [40, 60],\n    \"front\": [5, 5, 5, 9],\n}\n\ndef average(numbers):\n    return sum(numbers) / len(numbers)\n\ndef report(name, numbers):\n    print(f\"{name}: {average(numbers)}\")\n\nfor name, numbers in sensors.items():\n    report(name, numbers)",
      "hints": [
       "`sensors = {\"left\": [10, 20, 30], ...}`",
       "`for name, numbers in sensors.items():` then call `report`."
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
     5
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "One job, one function",
      "text": "When a program gets long, it's hard to see what it does. Functions let you give each job a name. Then the main part reads like a to-do list.\n\nA good test: can you say what the function does in one short sentence, without \"and\"?",
      "walk": "def average(nums):\n    return sum(nums) / len(nums)\n\ndef report(name, nums):\n    print(name, average(nums))\n\nreport(\"left\", [2, 4])\nreport(\"right\", [9])",
      "short": "If you copy and paste code, make it a function. What changes becomes its inputs.",
      "trace": [
       [
        1,
        [],
        "",
        "One job: work out an average."
       ],
       [
        4,
        [],
        "",
        "One job: show a line. It asks average for help."
       ],
       [
        7,
        [],
        "",
        "This part reads like a to-do list."
       ],
       [
        5,
        [
         [
          "in",
          "report"
         ],
         [
          "name",
          "'left'"
         ],
         [
          "nums",
          "[2, 4]"
         ]
        ],
        "",
        "Ask average, then print."
       ],
       [
        2,
        [
         [
          "in",
          "average"
         ],
         [
          "nums",
          "[2, 4]"
         ],
         [
          "gives back",
          "3.0"
         ]
        ],
        "",
        "Give the answer back."
       ],
       [
        5,
        [
         [
          "in",
          "report"
         ],
         [
          "name",
          "'left'"
         ],
         [
          "nums",
          "[2, 4]"
         ]
        ],
        "left 3.0\n",
        "Back on this line, now that the function has finished."
       ],
       [
        8,
        [],
        "",
        ""
       ],
       [
        5,
        [
         [
          "in",
          "report"
         ],
         [
          "name",
          "'right'"
         ],
         [
          "nums",
          "[9]"
         ]
        ],
        "",
        "Ask average, then print."
       ],
       [
        2,
        [
         [
          "in",
          "average"
         ],
         [
          "nums",
          "[9]"
         ],
         [
          "gives back",
          "9.0"
         ]
        ],
        "",
        "Give the answer back."
       ],
       [
        5,
        [
         [
          "in",
          "report"
         ],
         [
          "name",
          "'right'"
         ],
         [
          "nums",
          "[9]"
         ]
        ],
        "right 9.0\n",
        "Back on this line, now that the function has finished."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Plans in a list",
      "text": "Instead of writing a line for every move, write the moves in a **list** and let one loop read it. It's like a shopping list: the shop trip stays the same, only the list changes.\n\nEach item can be a pair. Two names in the `for` take the pair apart.",
      "walk": "meal = [(\"soup\", 2), (\"cake\", 5)]\nfor dish, cost in meal:\n    print(dish, cost)",
      "short": "Put what changes in a list. Keep the code that uses it short.",
      "trace": [
       [
        1,
        [
         [
          "meal",
          "[('soup', 2), ('cake', 5)]"
         ]
        ],
        "",
        "The plan: two pairs."
       ],
       [
        2,
        [
         [
          "meal",
          "[('soup', 2), ('cake', 5)]"
         ],
         [
          "dish",
          "'soup'"
         ],
         [
          "cost",
          "2"
         ]
        ],
        "",
        "Take the next pair apart into dish and cost."
       ],
       [
        3,
        [
         [
          "meal",
          "[('soup', 2), ('cake', 5)]"
         ],
         [
          "dish",
          "'soup'"
         ],
         [
          "cost",
          "2"
         ]
        ],
        "soup 2\n",
        "One line of code for every dish."
       ],
       [
        2,
        [
         [
          "meal",
          "[('soup', 2), ('cake', 5)]"
         ],
         [
          "dish",
          "'cake'"
         ],
         [
          "cost",
          "5"
         ]
        ],
        "",
        "Take the next pair apart into dish and cost."
       ],
       [
        3,
        [
         [
          "meal",
          "[('soup', 2), ('cake', 5)]"
         ],
         [
          "dish",
          "'cake'"
         ],
         [
          "cost",
          "5"
         ]
        ],
        "cake 5\n",
        "One line of code for every dish."
       ],
       [
        2,
        [
         [
          "meal",
          "[('soup', 2), ('cake', 5)]"
         ],
         [
          "dish",
          "'cake'"
         ],
         [
          "cost",
          "5"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "assert, a tiny test",
      "text": "`assert` checks something you're sure about. If it's true, nothing happens. If it's false, the program stops there and tells you. So a few asserts will spot it when a later change breaks something.",
      "walk": "def double(n):\n    return n + n\n\nassert double(4) == 8\nassert double(0) == 0\nprint(\"all good\")",
      "short": "`assert call == answer`. Silence means it passed.",
      "trace": [
       [
        1,
        [],
        "",
        ""
       ],
       [
        4,
        [],
        "",
        "Is double(4) the same as 8? Yes, so nothing happens."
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
        ""
       ],
       [
        5,
        [],
        "",
        "Test the odd cases too, like 0."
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
          "0"
         ],
         [
          "gives back",
          "0"
         ]
        ],
        "",
        ""
       ],
       [
        6,
        [],
        "all good\n",
        "We only get here if every test passed."
       ]
      ]
     }
    ]
   },
   {
    "id": "classes",
    "title": "Classes",
    "glyph": "class Robot:",
    "blurb": "Build your own kind of thing",
    "steps": [
     {
      "kind": "code",
      "title": "A blueprint",
      "id": "classes-1",
      "text": "A **class** is a blueprint. From one blueprint you can make many robots, and each remembers its own facts.\n\n`__init__` runs when you make a new one. `self` means \"this robot\".\n\nRun it, then make a third robot.",
      "code": "class Robot:\n    def __init__(self, name, battery):\n        self.name = name\n        self.battery = battery\n\n    def drive(self, distance):\n        self.battery -= distance\n        print(f\"{self.name} drove {distance}, battery {self.battery}\")\n\nash = Robot(\"Ash\", 100)\nbit = Robot(\"Bit\", 50)\n\nash.drive(30)\nbit.drive(10)\nash.drive(5)\n"
     },
     {
      "kind": "predict",
      "title": "Separate or shared?",
      "id": "classes-2",
      "text": "",
      "code": "class Counter:\n    def __init__(self):\n        self.n = 0\n    def add(self):\n        self.n += 1\n\na = Counter()\nb = Counter()\na.add()\na.add()\nb.add()\nprint(a.n, b.n)\n",
      "options": [
       "3 3",
       "2 1",
       "2 2",
       "0 0"
      ],
      "why": "Each counter has its own `n`.",
      "answer": 1
     },
     {
      "kind": "code",
      "title": "Add a method",
      "id": "classes-3",
      "text": "Give `Robot` a `charge(amount)` method. It adds to the battery, but the battery can never go above 100.",
      "code": "class Robot:\n    def __init__(self, name, battery):\n        self.name = name\n        self.battery = battery\n\nbot = Robot(\"Ash\", 70)\nbot.charge(20)\nprint(bot.battery)\n",
      "check": "R = fn(\"Robot\")\nb = call(R, \"T\", 70)\ncall(b.charge, 20)\nneed(b.battery == 90, f\"70 and a charge of 20 should give 90, not {b.battery}.\")\ncall(b.charge, 50)\nneed(b.battery == 100, f\"It should stop at 100, not {b.battery}.\")",
      "solution": "class Robot:\n    def __init__(self, name, battery):\n        self.name = name\n        self.battery = battery\n\n    def charge(self, amount):\n        self.battery += amount\n        if self.battery > 100:\n            self.battery = 100\n\nbot = Robot(\"Ash\", 70)\nbot.charge(20)\nprint(bot.battery)",
      "hints": [
       "Methods go inside the class, indented, with `self` first: `def charge(self, amount):`"
      ]
     },
     {
      "kind": "code",
      "title": "A special kind of robot",
      "id": "classes-4",
      "text": "`class Digger(Robot):` makes a new class that gets everything `Robot` has, then adds more. This is **inheritance**.\n\nGive `Digger` a `dig()` method that costs 10 battery and prints `Bo is digging` (with its own name).",
      "code": "class Robot:\n    def __init__(self, name):\n        self.name = name\n        self.battery = 100\n\n    def beep(self):\n        print(f\"{self.name}: beep\")\n\nclass Digger(Robot):\n    pass\n\nbo = Digger(\"Bo\")\nbo.beep()\n",
      "check": "D = fn(\"Digger\")\nd = call(D, \"Kit\")\nneed(hasattr(d, \"dig\"), \"Digger needs a dig method.\")\nneed(shown(d.dig).strip() == \"Kit is digging\", \"For a Digger called Kit, dig() should print Kit is digging.\")\nneed(d.battery == 90, f\"After one dig the battery should be 90, not {d.battery}.\")\nneed(not hasattr(fn(\"Robot\"), \"dig\"), \"Put dig in Digger, so normal robots can't dig.\")",
      "solution": "class Robot:\n    def __init__(self, name):\n        self.name = name\n        self.battery = 100\n\n    def beep(self):\n        print(f\"{self.name}: beep\")\n\nclass Digger(Robot):\n    def dig(self):\n        self.battery -= 10\n        print(f\"{self.name} is digging\")\n\nbo = Digger(\"Bo\")\nbo.beep()\nbo.dig()",
      "hints": [
       "Replace `pass` with a `def dig(self):`."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: a motor class",
      "id": "classes-5",
      "text": "Write a class `Motor` that works like a real one:\n\n- `Motor(\"left\")` starts with `power` 0\n- `set(power)` changes the power, kept between -100 and 100\n- `stop()` sets it to 0\n- `status()` **returns** text like `left: 40`",
      "code": "class Motor:\n    pass\n\nm = Motor()\n",
      "check": "M = fn(\"Motor\")\nm = call(M, \"left\")\nneed(getattr(m, \"power\", None) == 0, \"A new motor should have power 0.\")\ncall(m.set, 40)\nneed(call(m.status) == \"left: 40\", f\"status() should return left: 40. I got {call(m.status)}.\")\ncall(m.set, 500); need(m.power == 100, \"set(500) should give power 100.\")\ncall(m.set, -500); need(m.power == -100, \"set(-500) should give power -100.\")\ncall(m.stop); need(m.power == 0, \"stop() should set power to 0.\")",
      "solution": "class Motor:\n    def __init__(self, name):\n        self.name = name\n        self.power = 0\n\n    def set(self, power):\n        if power > 100:\n            power = 100\n        if power < -100:\n            power = -100\n        self.power = power\n\n    def stop(self):\n        self.power = 0\n\n    def status(self):\n        return f\"{self.name}: {self.power}\"\n\nm = Motor(\"left\")\nm.set(40)\nprint(m.status())",
      "hints": [
       "Remember `self` in every method, and in front of every stored value.",
       "You wrote `clamp` in Functions. The same idea works in `set`."
      ]
     }
    ],
    "flow": [
     "L1",
     "L2",
     1,
     2,
     3,
     "L3",
     4,
     5
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "Things that know",
      "text": "One robot has a name and a battery. For ten robots you'd need twenty variables. A **class** keeps them together. The class is the blueprint, and each robot you build from it is an **object**.\n\n`__init__` runs when you build one, and sets it up. `self` means \"this robot, the one we're building\".",
      "walk": "class Robot:\n    def __init__(self, name):\n        self.name = name\n        self.battery = 100\n\nash = Robot(\"Ash\")\nbit = Robot(\"Bit\")\nash.battery = 70\nprint(ash.name, ash.battery)\nprint(bit.name, bit.battery)",
      "short": "`class` is the blueprint, `Robot(\"Ash\")` builds one, and `ash.battery` belongs to that one.",
      "trace": [
       [
        1,
        [],
        "",
        "Python reads the blueprint. No robot exists yet."
       ],
       [
        2,
        [
         [
          "in",
          "class Robot"
         ],
         [
          "__name__",
          "'__main__'"
         ]
        ],
        "",
        "It learns how to set up a new robot."
       ],
       [
        6,
        [],
        "",
        "Build a robot. `__init__` sets it up."
       ],
       [
        3,
        [
         [
          "in",
          "__init__"
         ],
         [
          "self",
          "Robot(name='Ash')"
         ],
         [
          "name",
          "'Ash'"
         ]
        ],
        "",
        "Store the name in this robot."
       ],
       [
        4,
        [
         [
          "in",
          "__init__"
         ],
         [
          "self",
          "Robot(name='Ash', battery=100)"
         ],
         [
          "name",
          "'Ash'"
         ]
        ],
        "",
        "And give it a full battery."
       ],
       [
        6,
        [
         [
          "ash",
          "Robot(name='Ash', battery=100)"
         ]
        ],
        "",
        "Back on this line, now that the function has finished."
       ],
       [
        7,
        [
         [
          "ash",
          "Robot(name='Ash', battery=100)"
         ]
        ],
        "",
        "Build another from the same blueprint."
       ],
       [
        3,
        [
         [
          "in",
          "__init__"
         ],
         [
          "self",
          "Robot(name='Bit')"
         ],
         [
          "name",
          "'Bit'"
         ]
        ],
        "",
        "Store the name in this robot."
       ],
       [
        4,
        [
         [
          "in",
          "__init__"
         ],
         [
          "self",
          "Robot(name='Bit', battery=100)"
         ],
         [
          "name",
          "'Bit'"
         ]
        ],
        "",
        "And give it a full battery."
       ],
       [
        7,
        [
         [
          "ash",
          "Robot(name='Ash', battery=100)"
         ],
         [
          "bit",
          "Robot(name='Bit', battery=100)"
         ]
        ],
        "",
        "Back on this line, now that the function has finished."
       ],
       [
        8,
        [
         [
          "ash",
          "Robot(name='Ash', battery=70)"
         ],
         [
          "bit",
          "Robot(name='Bit', battery=100)"
         ]
        ],
        "",
        "Change only ash's battery."
       ],
       [
        9,
        [
         [
          "ash",
          "Robot(name='Ash', battery=70)"
         ],
         [
          "bit",
          "Robot(name='Bit', battery=100)"
         ]
        ],
        "Ash 70\n",
        "Use a dot to look inside ash."
       ],
       [
        10,
        [
         [
          "ash",
          "Robot(name='Ash', battery=70)"
         ],
         [
          "bit",
          "Robot(name='Bit', battery=100)"
         ]
        ],
        "Bit 100\n",
        "bit has its own battery, still 100."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Things that do",
      "text": "Objects can **do** things too. A function inside a class is called a **method**. You call it with a dot: `rex.learn()`.\n\nYou never fill in `self` yourself. Python puts in the object before the dot, so the method knows which dog to change.",
      "walk": "class Dog:\n    def __init__(self):\n        self.tricks = 0\n\n    def learn(self):\n        self.tricks += 1\n\n    def report(self):\n        return f\"{self.tricks} tricks\"\n\nrex = Dog()\nrex.learn()\nrex.learn()\nprint(rex.report())",
      "short": "A method is a function inside a class, with `self` first. Call it with `thing.method()`.",
      "trace": [
       [
        1,
        [],
        "",
        "Python reads the blueprint."
       ],
       [
        2,
        [
         [
          "in",
          "class Dog"
         ],
         [
          "__name__",
          "'__main__'"
         ]
        ],
        "",
        "It learns how to set up a dog."
       ],
       [
        5,
        [
         [
          "in",
          "class Dog"
         ],
         [
          "__name__",
          "'__main__'"
         ]
        ],
        "",
        "It learns the learn method."
       ],
       [
        8,
        [
         [
          "in",
          "class Dog"
         ],
         [
          "__name__",
          "'__main__'"
         ]
        ],
        "",
        "It learns the report method."
       ],
       [
        11,
        [],
        "",
        "Build a dog."
       ],
       [
        3,
        [
         [
          "in",
          "__init__"
         ],
         [
          "self",
          "Dog(tricks=0)"
         ]
        ],
        "",
        "A new dog knows no tricks."
       ],
       [
        11,
        [
         [
          "rex",
          "Dog(tricks=0)"
         ]
        ],
        "",
        "Back on this line, now that the function has finished."
       ],
       [
        12,
        [
         [
          "rex",
          "Dog(tricks=0)"
         ]
        ],
        "",
        "The dog before the dot becomes self."
       ],
       [
        6,
        [
         [
          "in",
          "learn"
         ],
         [
          "self",
          "Dog(tricks=1)"
         ]
        ],
        "",
        "self is rex here, so rex knows one more."
       ],
       [
        12,
        [
         [
          "rex",
          "Dog(tricks=1)"
         ]
        ],
        "",
        "Back on this line, now that the function has finished."
       ],
       [
        13,
        [
         [
          "rex",
          "Dog(tricks=1)"
         ]
        ],
        "",
        "One more."
       ],
       [
        6,
        [
         [
          "in",
          "learn"
         ],
         [
          "self",
          "Dog(tricks=2)"
         ]
        ],
        "",
        "self is rex here, so rex knows one more."
       ],
       [
        13,
        [
         [
          "rex",
          "Dog(tricks=2)"
         ]
        ],
        "",
        "Back on this line, now that the function has finished."
       ],
       [
        14,
        [
         [
          "rex",
          "Dog(tricks=2)"
         ]
        ],
        "",
        "Ask rex, then print the answer."
       ],
       [
        9,
        [
         [
          "in",
          "report"
         ],
         [
          "self",
          "Dog(tricks=2)"
         ],
         [
          "gives back",
          "'2 tricks'"
         ]
        ],
        "",
        "A method can give back an answer, like any function."
       ],
       [
        14,
        [
         [
          "rex",
          "Dog(tricks=2)"
         ]
        ],
        "2 tricks\n",
        "Back on this line, now that the function has finished."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Building on another class",
      "text": "A digger is a robot with one more skill. You don't have to write the whole robot again. `class Digger(Robot):` starts with everything a Robot has.",
      "walk": "class Robot:\n    def beep(self):\n        print(\"beep\")\n\nclass Digger(Robot):\n    def dig(self):\n        print(\"digging\")\n\nd = Digger()\nd.beep()\nd.dig()",
      "short": "`class New(Old):` gets all of Old's methods. Add new ones, or write one again to change it.",
      "trace": [
       [
        1,
        [],
        "",
        ""
       ],
       [
        2,
        [
         [
          "in",
          "class Robot"
         ],
         [
          "__name__",
          "'__main__'"
         ]
        ],
        "",
        ""
       ],
       [
        5,
        [],
        "",
        "Everything in Robot, plus what's below."
       ],
       [
        6,
        [
         [
          "in",
          "class Digger"
         ],
         [
          "__name__",
          "'__main__'"
         ]
        ],
        "",
        ""
       ],
       [
        9,
        [
         [
          "d",
          "Digger()"
         ]
        ],
        "",
        "Build a digger."
       ],
       [
        10,
        [
         [
          "d",
          "Digger()"
         ]
        ],
        "",
        "Digger has no beep of its own, so Python looks in Robot."
       ],
       [
        3,
        [
         [
          "in",
          "beep"
         ],
         [
          "self",
          "Digger()"
         ]
        ],
        "beep\n",
        ""
       ],
       [
        11,
        [
         [
          "d",
          "Digger()"
         ]
        ],
        "",
        "This one is its own."
       ],
       [
        7,
        [
         [
          "in",
          "dig"
         ],
         [
          "self",
          "Digger()"
         ]
        ],
        "digging\n",
        ""
       ]
      ]
     }
    ]
   },
   {
    "id": "states",
    "title": "State machines",
    "glyph": "state = \"search\"",
    "blurb": "How real robots make up their minds",
    "steps": [
     {
      "kind": "code",
      "title": "One job at a time",
      "id": "states-1",
      "text": "A robot is always in one **state**, like searching, chasing or resting. Something happens, and it switches.\n\nRun it and follow the states. Then change the readings.",
      "code": "state = \"search\"\n\nfor distance in [90, 80, 25, 12, 5, 60]:\n    if state == \"search\" and distance < 30:\n        state = \"approach\"\n    elif state == \"approach\" and distance < 10:\n        state = \"grab\"\n    elif state == \"grab\":\n        state = \"search\"\n    print(distance, state)\n"
     },
     {
      "kind": "predict",
      "title": "Follow the state",
      "id": "states-2",
      "text": "",
      "code": "state = \"off\"\nfor button in [\"press\", \"press\", \"press\"]:\n    if state == \"off\":\n        state = \"slow\"\n    elif state == \"slow\":\n        state = \"fast\"\n    else:\n        state = \"off\"\nprint(state)\n",
      "options": [
       "slow",
       "fast",
       "off",
       "press"
      ],
      "why": "off, slow, fast, off. Three presses bring it back to the start.",
      "answer": 2
     },
     {
      "kind": "code",
      "title": "The rules in a table",
      "id": "states-3",
      "text": "Write the traffic light as a dictionary: which state comes after which. Then `next_state` needs no ifs.\n\nThe order is red, green, yellow, red.",
      "code": "after = {\"red\": \"green\"}\n\ndef next_state(state):\n    return after[state]\n\nlight = \"red\"\nfor i in range(6):\n    print(light)\n    light = next_state(light)\n",
      "check": "need(lines == [\"red\",\"green\",\"yellow\",\"red\",\"green\",\"yellow\"], \"I want red, green, yellow, red, green, yellow.\")\nneed(not has(\"If\"), \"Do it with the dictionary, no ifs.\")",
      "solution": "after = {\"red\": \"green\", \"green\": \"yellow\", \"yellow\": \"red\"}\n\ndef next_state(state):\n    return after[state]\n\nlight = \"red\"\nfor i in range(6):\n    print(light)\n    light = next_state(light)",
      "hints": [
       "Add two more pairs to `after`."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: patrol robot",
      "id": "states-4",
      "text": "The robot goes back and forth along the corridor picking up bolts. It has two states: `\"out\"` (heading away) and `\"home\"` (heading back).\n\n- In `\"out\"`: drive on, picking up any bolt. At the wall, turn round and switch to `\"home\"`.\n- In `\"home\"`: drive back to the wall, then stop.\n\n`robot.on_bolt()` tells you if there's a bolt here. It must work in any length of corridor.",
      "world": "##########\n#>.*..*.*#\n##########",
      "code": "import robot\n\nstate = \"out\"\n\nwhile state != \"done\":\n    if state == \"out\":\n        robot.forward(1)\n        state = \"done\"\n",
      "check": "need(world.bolts_left == 0, f\"There are {world.bolts_left} bolts left.\")\nneed(world.at_start, \"The robot should finish back where it started.\")\nw = run_world(\"#####\\n#>**#\\n#####\")\nneed(w.error is None and w.world.bolts_left == 0 and w.world.at_start, \"It works here, but not in a short corridor with two bolts.\")",
      "solution": "import robot\n\nstate = \"out\"\n\nwhile state != \"done\":\n    if state == \"out\":\n        if robot.distance() == 0:\n            robot.right()\n            robot.right()\n            state = \"home\"\n        else:\n            robot.forward(1)\n            if robot.on_bolt():\n                robot.pick_up()\n    elif state == \"home\":\n        if robot.distance() == 0:\n            state = \"done\"\n        else:\n            robot.forward(1)",
      "hints": [
       "In each state, first ask: is there a wall ahead? If yes, change state. If no, move.",
       "Turning round is two rights."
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
      "title": "What am I doing right now?",
      "text": "Think of a door: it's open, closed or locked. It's always exactly one of those, and only some changes make sense. You can't lock an open door.\n\nA state machine is a variable that holds \"what I'm doing now\", plus rules for when it changes. Many robots and game characters are built this way.",
      "walk": "state = \"sleep\"\nfor sound in [\"quiet\", \"bang\", \"quiet\"]:\n    if state == \"sleep\" and sound == \"bang\":\n        state = \"awake\"\n    elif state == \"awake\" and sound == \"quiet\":\n        state = \"sleep\"\n    print(state)",
      "short": "One variable for the state. Each rule says: in **this** state, when **this** happens, go to **that** state.",
      "trace": [
       [
        1,
        [
         [
          "state",
          "'sleep'"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "state",
          "'sleep'"
         ],
         [
          "sound",
          "'quiet'"
         ]
        ],
        "",
        "Something happens in the world."
       ],
       [
        3,
        [
         [
          "state",
          "'sleep'"
         ],
         [
          "sound",
          "'quiet'"
         ]
        ],
        "",
        "The rule depends on the state and on what happened."
       ],
       [
        5,
        [
         [
          "state",
          "'sleep'"
         ],
         [
          "sound",
          "'quiet'"
         ]
        ],
        "",
        "The other rule."
       ],
       [
        7,
        [
         [
          "state",
          "'sleep'"
         ],
         [
          "sound",
          "'quiet'"
         ]
        ],
        "sleep\n",
        ""
       ],
       [
        2,
        [
         [
          "state",
          "'sleep'"
         ],
         [
          "sound",
          "'bang'"
         ]
        ],
        "",
        "Something happens in the world."
       ],
       [
        3,
        [
         [
          "state",
          "'sleep'"
         ],
         [
          "sound",
          "'bang'"
         ]
        ],
        "",
        "The rule depends on the state and on what happened."
       ],
       [
        4,
        [
         [
          "state",
          "'awake'"
         ],
         [
          "sound",
          "'bang'"
         ]
        ],
        "",
        "Switch state."
       ],
       [
        7,
        [
         [
          "state",
          "'awake'"
         ],
         [
          "sound",
          "'bang'"
         ]
        ],
        "awake\n",
        ""
       ],
       [
        2,
        [
         [
          "state",
          "'awake'"
         ],
         [
          "sound",
          "'quiet'"
         ]
        ],
        "",
        "Something happens in the world."
       ],
       [
        3,
        [
         [
          "state",
          "'awake'"
         ],
         [
          "sound",
          "'quiet'"
         ]
        ],
        "",
        "The rule depends on the state and on what happened."
       ],
       [
        5,
        [
         [
          "state",
          "'awake'"
         ],
         [
          "sound",
          "'quiet'"
         ]
        ],
        "",
        "The other rule."
       ],
       [
        6,
        [
         [
          "state",
          "'sleep'"
         ],
         [
          "sound",
          "'quiet'"
         ]
        ],
        "",
        "Back to sleep."
       ],
       [
        7,
        [
         [
          "state",
          "'sleep'"
         ],
         [
          "sound",
          "'quiet'"
         ]
        ],
        "sleep\n",
        ""
       ],
       [
        2,
        [
         [
          "state",
          "'sleep'"
         ],
         [
          "sound",
          "'quiet'"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Rules in a dictionary",
      "text": "When every state has exactly one next state, you don't need a chain of ifs. Write the rules as a dictionary: the key is where you are, the value is where you go next.",
      "walk": "next_day = {\"Fri\": \"Sat\", \"Sat\": \"Sun\", \"Sun\": \"Fri\"}\nday = \"Fri\"\nfor i in range(3):\n    day = next_day[day]\n    print(day)",
      "short": "`state = after[state]` moves to the next state.",
      "trace": [
       [
        1,
        [
         [
          "next_day",
          "{'Fri': 'Sat', 'Sat': 'Sun', 'Sun': 'Fri'}"
         ]
        ],
        "",
        "Three rules. The last one goes back to the start."
       ],
       [
        2,
        [
         [
          "next_day",
          "{'Fri': 'Sat', 'Sat': 'Sun', 'Sun': 'Fri'}"
         ],
         [
          "day",
          "'Fri'"
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "next_day",
          "{'Fri': 'Sat', 'Sat': 'Sun', 'Sun': 'Fri'}"
         ],
         [
          "day",
          "'Fri'"
         ],
         [
          "i",
          "0"
         ]
        ],
        "",
        "Follow the rules three times."
       ],
       [
        4,
        [
         [
          "next_day",
          "{'Fri': 'Sat', 'Sat': 'Sun', 'Sun': 'Fri'}"
         ],
         [
          "day",
          "'Sat'"
         ],
         [
          "i",
          "0"
         ]
        ],
        "",
        "Look up where to go from here."
       ],
       [
        5,
        [
         [
          "next_day",
          "{'Fri': 'Sat', 'Sat': 'Sun', 'Sun': 'Fri'}"
         ],
         [
          "day",
          "'Sat'"
         ],
         [
          "i",
          "0"
         ]
        ],
        "Sat\n",
        ""
       ],
       [
        3,
        [
         [
          "next_day",
          "{'Fri': 'Sat', 'Sat': 'Sun', 'Sun': 'Fri'}"
         ],
         [
          "day",
          "'Sat'"
         ],
         [
          "i",
          "1"
         ]
        ],
        "",
        "Follow the rules three times."
       ],
       [
        4,
        [
         [
          "next_day",
          "{'Fri': 'Sat', 'Sat': 'Sun', 'Sun': 'Fri'}"
         ],
         [
          "day",
          "'Sun'"
         ],
         [
          "i",
          "1"
         ]
        ],
        "",
        "Look up where to go from here."
       ],
       [
        5,
        [
         [
          "next_day",
          "{'Fri': 'Sat', 'Sat': 'Sun', 'Sun': 'Fri'}"
         ],
         [
          "day",
          "'Sun'"
         ],
         [
          "i",
          "1"
         ]
        ],
        "Sun\n",
        ""
       ],
       [
        3,
        [
         [
          "next_day",
          "{'Fri': 'Sat', 'Sat': 'Sun', 'Sun': 'Fri'}"
         ],
         [
          "day",
          "'Sun'"
         ],
         [
          "i",
          "2"
         ]
        ],
        "",
        "Follow the rules three times."
       ],
       [
        4,
        [
         [
          "next_day",
          "{'Fri': 'Sat', 'Sat': 'Sun', 'Sun': 'Fri'}"
         ],
         [
          "day",
          "'Fri'"
         ],
         [
          "i",
          "2"
         ]
        ],
        "",
        "Look up where to go from here."
       ],
       [
        5,
        [
         [
          "next_day",
          "{'Fri': 'Sat', 'Sat': 'Sun', 'Sun': 'Fri'}"
         ],
         [
          "day",
          "'Fri'"
         ],
         [
          "i",
          "2"
         ]
        ],
        "Fri\n",
        ""
       ],
       [
        3,
        [
         [
          "next_day",
          "{'Fri': 'Sat', 'Sat': 'Sun', 'Sun': 'Fri'}"
         ],
         [
          "day",
          "'Fri'"
         ],
         [
          "i",
          "2"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ]
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "advanced",
  "title": "Advanced",
  "blurb": "Ideas that programmers use every day. Do the toolbox first, then pick any one. Each starts with a lesson.",
  "topics": [
   {
    "id": "sets",
    "title": "Sets and tuples",
    "glyph": "{1, 2} & {2, 3}",
    "blurb": "No repeats, and fast comparing",
    "steps": [
     {
      "kind": "predict",
      "title": "No repeats",
      "id": "sets-1",
      "text": "",
      "code": "print(len({3, 1, 3, 3}))\n",
      "options": [
       "4",
       "2",
       "3",
       "Error"
      ],
      "why": "A set drops repeats, so only 3 and 1 are left.",
      "answer": 1
     },
     {
      "kind": "code",
      "title": "Unique stops",
      "id": "sets-2",
      "text": "The robot logged every square it visited. Print how many **different** squares there are.\n\nRun it as it is first. Then use `set()`.",
      "code": "visited = [(0, 0), (0, 1), (1, 1), (0, 1), (0, 0), (2, 1)]\nprint(len(visited))\n",
      "check": "need(4 in numbers(out), \"There are 4 different squares in this log.\")\nr = with_values(visited=[(1, 1), (1, 1), (2, 2)])\nneed(2 in numbers(r.out), \"With another log that has 2 different squares, I didn't get 2.\")",
      "solution": "visited = [(0, 0), (0, 1), (1, 1), (0, 1), (0, 0), (2, 1)]\nprint(len(set(visited)))",
      "hints": [
       "`set(visited)` keeps one of each."
      ]
     },
     {
      "kind": "code",
      "title": "Shopping list",
      "id": "sets-3",
      "text": "Write `to_buy(need, have)`. It gets two **lists** of parts and returns a **sorted list** of what's needed but missing.",
      "code": "def to_buy(need, have):\n    return need\n\nprint(to_buy([\"motor\", \"gear\", \"belt\"], [\"gear\", \"bolt\"]))\n",
      "check": "f = fn(\"to_buy\")\ngot = call(f, [\"motor\", \"gear\", \"belt\"], [\"gear\", \"bolt\"])\nneed(got == [\"belt\", \"motor\"], f\"I want ['belt', 'motor'] and got {got!r}.\")\nneed(call(f, [\"a\", \"a\", \"b\"], [\"b\"]) == [\"a\"], \"to_buy(['a', 'a', 'b'], ['b']) should be ['a'], with no repeats.\")\nneed(call(f, [], [\"x\"]) == [], \"If nothing is needed, return an empty list.\")",
      "solution": "def to_buy(need, have):\n    return sorted(set(need) - set(have))\n\nprint(to_buy([\"motor\", \"gear\", \"belt\"], [\"gear\", \"bolt\"]))",
      "hints": [
       "Turn both lists into sets. Which sign means \"the first without the second\"?",
       "`sorted()` turns a set back into a list, in order."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: explore without repeats",
      "id": "sets-4",
      "text": "Drive the robot until it lands on a square it has **already been on**. Then stop and print `Loop found`. Use a set of `(x, y)` positions to remember.\n\nKeep your own `x` and `y`, starting at 0, 0. At every red square, turn right.\n\n`dx, dy` is the way the robot faces: `1, 0` means right, so x goes up by 1. When the robot turns, change them too.",
      "world": "#######\n#>...r#\n#.###.#\n#.###.#\n#r...r#\n#######",
      "code": "import robot\n\nx, y = 0, 0\ndx, dy = 1, 0\nseen = {(x, y)}\n\nrobot.forward(1)\nx += dx\ny += dy\nprint(x, y)\n",
      "check": "need(lines and lines[-1].strip().lower().startswith(\"loop found\"), \"At the end, print Loop found.\")\nneed(world.at_start, \"The first square it meets twice is where it started. It should stop there.\")\nneed(world.moves == 14, f\"One time round is 14 moves. The robot made {world.moves}.\")\nneed(has(\"Set\") or calls(\"set\"), \"Use a set to remember the squares.\")\nw = run_world(\"#####\\n#>.r#\\n#.#.#\\n#r.r#\\n#####\")\nneed(w.error is None and w.world.moves == 8 and \"loop found\" in w.out.lower(), \"It works here, but not on a smaller track.\")",
      "solution": "import robot\n\nx, y = 0, 0\ndx, dy = 1, 0\nseen = {(x, y)}\n\nwhile True:\n    robot.forward(1)\n    x += dx\n    y += dy\n    if (x, y) in seen:\n        print(\"Loop found\")\n        break\n    seen.add((x, y))\n    if robot.colour() == \"red\":\n        robot.right()\n        dx, dy = -dy, dx",
      "hints": [
       "Loop: move, update x and y, then check `(x, y) in seen`. If it's there, stop. If not, add it.",
       "Turning right when you face (dx, dy) gives `dx, dy = -dy, dx`."
      ]
     }
    ],
    "flow": [
     "L1",
     "L2",
     1,
     2,
     "L3",
     3,
     "L4",
     "L5",
     4
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "A bag with no repeats",
      "text": "A set is a bag of things where nothing appears twice, and order doesn't matter. Put the same thing in again and nothing happens. It's perfect for \"have I been here before?\"\n\n**Do these topics first:** Loop power-ups, and Drive and Sensors in the Robot lab.",
      "walk": "seen = set()\nfor spot in [\"A\", \"B\", \"A\"]:\n    if spot in seen:\n        print(\"been to\", spot)\n    seen.add(spot)\nprint(len(seen))",
      "short": "`set()` makes an empty one, `.add(x)` puts something in, `x in s` checks. No repeats, no order.",
      "trace": [
       [
        1,
        [
         [
          "seen",
          "set()"
         ]
        ],
        "",
        "An empty set. (`{}` would make a dictionary.)"
       ],
       [
        2,
        [
         [
          "seen",
          "set()"
         ],
         [
          "spot",
          "'A'"
         ]
        ],
        "",
        "Go to the next place."
       ],
       [
        3,
        [
         [
          "seen",
          "set()"
         ],
         [
          "spot",
          "'A'"
         ]
        ],
        "",
        "Is it in the bag already?"
       ],
       [
        5,
        [
         [
          "seen",
          "{'A'}"
         ],
         [
          "spot",
          "'A'"
         ]
        ],
        "",
        "Put it in. If it's there already, nothing changes."
       ],
       [
        2,
        [
         [
          "seen",
          "{'A'}"
         ],
         [
          "spot",
          "'B'"
         ]
        ],
        "",
        "Go to the next place."
       ],
       [
        3,
        [
         [
          "seen",
          "{'A'}"
         ],
         [
          "spot",
          "'B'"
         ]
        ],
        "",
        "Is it in the bag already?"
       ],
       [
        5,
        [
         [
          "seen",
          "{'A', 'B'}"
         ],
         [
          "spot",
          "'B'"
         ]
        ],
        "",
        "Put it in. If it's there already, nothing changes."
       ],
       [
        2,
        [
         [
          "seen",
          "{'A', 'B'}"
         ],
         [
          "spot",
          "'A'"
         ]
        ],
        "",
        "Go to the next place."
       ],
       [
        3,
        [
         [
          "seen",
          "{'A', 'B'}"
         ],
         [
          "spot",
          "'A'"
         ]
        ],
        "",
        "Is it in the bag already?"
       ],
       [
        4,
        [
         [
          "seen",
          "{'A', 'B'}"
         ],
         [
          "spot",
          "'A'"
         ]
        ],
        "been to A\n",
        "Yes, we've been here."
       ],
       [
        5,
        [
         [
          "seen",
          "{'A', 'B'}"
         ],
         [
          "spot",
          "'A'"
         ]
        ],
        "",
        "Put it in. If it's there already, nothing changes."
       ],
       [
        2,
        [
         [
          "seen",
          "{'A', 'B'}"
         ],
         [
          "spot",
          "'A'"
         ]
        ],
        "",
        "No more places."
       ],
       [
        6,
        [
         [
          "seen",
          "{'A', 'B'}"
         ],
         [
          "spot",
          "'A'"
         ]
        ],
        "2\n",
        "Three visits, but only two different places."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Two more ways to make a set",
      "text": "You don't have to add things one by one.\n\n- `set(my_list)` puts a whole list in the bag, and the repeats vanish.\n- `{\"red\", \"blue\"}` writes a set straight down. It has curly brackets like a dictionary, but no colons.\n\nA set has no order. When order matters, `sorted()` turns it back into a list.",
      "walk": "ages = [12, 9, 12, 12]\ndifferent = set(ages)\nprint(len(ages), len(different))\nprint(sorted(different))\ncolours = {\"red\", \"blue\", \"red\"}\nprint(len(colours))",
      "short": "`set(list)` drops the repeats. `{1, 2}` is a set, `{}` is an empty dictionary, and `sorted(set)` is a list again.",
      "trace": [
       [
        1,
        [
         [
          "ages",
          "[12, 9, 12, 12]"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "ages",
          "[12, 9, 12, 12]"
         ],
         [
          "different",
          "{12, 9}"
         ]
        ],
        "",
        "The whole list goes in. The repeats of 12 vanish."
       ],
       [
        3,
        [
         [
          "ages",
          "[12, 9, 12, 12]"
         ],
         [
          "different",
          "{12, 9}"
         ]
        ],
        "4 2\n",
        "Four in the list, two in the set."
       ],
       [
        4,
        [
         [
          "ages",
          "[12, 9, 12, 12]"
         ],
         [
          "different",
          "{12, 9}"
         ]
        ],
        "[9, 12]\n",
        "Back to a list, in order."
       ],
       [
        5,
        [
         [
          "ages",
          "[12, 9, 12, 12]"
         ],
         [
          "different",
          "{12, 9}"
         ],
         [
          "colours",
          "{'blue', 'red'}"
         ]
        ],
        "",
        "Written straight down. The second \"red\" changes nothing."
       ],
       [
        6,
        [
         [
          "ages",
          "[12, 9, 12, 12]"
         ],
         [
          "different",
          "{12, 9}"
         ],
         [
          "colours",
          "{'blue', 'red'}"
         ]
        ],
        "2\n",
        ""
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Comparing two sets",
      "text": "Imagine two friends with sticker collections.\n\n- `a & b`: stickers **both** have\n- `a | b`: every sticker **either** has\n- `a - b`: stickers a has and b doesn't",
      "walk": "need = {\"gear\", \"belt\", \"motor\"}\nhave = {\"gear\", \"bolt\"}\nready = need & have\nbuy = need - have\nprint(len(ready), len(buy))",
      "short": "`&` both, `|` either, `-` the first without the second.",
      "trace": [
       [
        1,
        [
         [
          "need",
          "{'belt', 'gear', 'motor'}"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "need",
          "{'belt', 'gear', 'motor'}"
         ],
         [
          "have",
          "{'bolt', 'gear'}"
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "need",
          "{'belt', 'gear', 'motor'}"
         ],
         [
          "have",
          "{'bolt', 'gear'}"
         ],
         [
          "ready",
          "{'gear'}"
         ]
        ],
        "",
        "In both sets: only the gear."
       ],
       [
        4,
        [
         [
          "need",
          "{'belt', 'gear', 'motor'}"
         ],
         [
          "have",
          "{'bolt', 'gear'}"
         ],
         [
          "ready",
          "{'gear'}"
         ],
         [
          "buy",
          "{'belt', 'motor'}"
         ]
        ],
        "",
        "Needed, but not in have. That's the shopping list."
       ],
       [
        5,
        [
         [
          "need",
          "{'belt', 'gear', 'motor'}"
         ],
         [
          "have",
          "{'bolt', 'gear'}"
         ],
         [
          "ready",
          "{'gear'}"
         ],
         [
          "buy",
          "{'belt', 'motor'}"
         ]
        ],
        "1 2\n",
        ""
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Tuples",
      "text": "A tuple is like a list that can't be changed: `(3, 5)`. That sounds like a bad thing, but it's useful for things that belong together, like a position. And because it can't change, you can put it in a set or use it as a dictionary key. A list can't do that.",
      "walk": "spot = (3, 5)\nx, y = spot\ntreasure = {(3, 5): \"gold\", (0, 1): \"map\"}\nprint(treasure[(x, y)])",
      "short": "`(x, y)` keeps values together. It can't change, so it can go in sets and dictionary keys.",
      "trace": [
       [
        1,
        [
         [
          "spot",
          "(3, 5)"
         ]
        ],
        "",
        "One value with two parts."
       ],
       [
        2,
        [
         [
          "spot",
          "(3, 5)"
         ],
         [
          "x",
          "3"
         ],
         [
          "y",
          "5"
         ]
        ],
        "",
        "Unpack it into two variables."
       ],
       [
        3,
        [
         [
          "spot",
          "(3, 5)"
         ],
         [
          "x",
          "3"
         ],
         [
          "y",
          "5"
         ],
         [
          "treasure",
          "{(3, 5): 'gold', (0, 1): 'map'}"
         ]
        ],
        "",
        "Positions as dictionary keys."
       ],
       [
        4,
        [
         [
          "spot",
          "(3, 5)"
         ],
         [
          "x",
          "3"
         ],
         [
          "y",
          "5"
         ],
         [
          "treasure",
          "{(3, 5): 'gold', (0, 1): 'map'}"
         ]
        ],
        "gold\n",
        "Look up a place on a map."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Which way am I facing?",
      "text": "Two small numbers can say which way a robot faces. `dx` is how x changes in one step, and `dy` is how y changes. On the map, x gets bigger to the right, and y gets bigger as you go **down**.\n\nSo `1, 0` is right, `0, 1` is down, `-1, 0` is left and `0, -1` is up. There's a neat rule for turning right: `dx, dy = -dy, dx`.",
      "walk": "dx, dy = 1, 0\nfor turn in range(4):\n    dx, dy = -dy, dx\n    print(dx, dy)",
      "short": "Move with `x += dx` and `y += dy`. Turn right with `dx, dy = -dy, dx`.",
      "trace": [
       [
        1,
        [
         [
          "dx",
          "1"
         ],
         [
          "dy",
          "0"
         ]
        ],
        "",
        "Facing right."
       ],
       [
        2,
        [
         [
          "dx",
          "1"
         ],
         [
          "dy",
          "0"
         ],
         [
          "turn",
          "0"
         ]
        ],
        "",
        "Turn right again."
       ],
       [
        3,
        [
         [
          "dx",
          "0"
         ],
         [
          "dy",
          "1"
         ],
         [
          "turn",
          "0"
         ]
        ],
        "",
        "Swap them, with a minus on the old dy."
       ],
       [
        4,
        [
         [
          "dx",
          "0"
         ],
         [
          "dy",
          "1"
         ],
         [
          "turn",
          "0"
         ]
        ],
        "0 1\n",
        "Down."
       ],
       [
        2,
        [
         [
          "dx",
          "0"
         ],
         [
          "dy",
          "1"
         ],
         [
          "turn",
          "1"
         ]
        ],
        "",
        "Turn right again."
       ],
       [
        3,
        [
         [
          "dx",
          "-1"
         ],
         [
          "dy",
          "0"
         ],
         [
          "turn",
          "1"
         ]
        ],
        "",
        "Swap them, with a minus on the old dy."
       ],
       [
        4,
        [
         [
          "dx",
          "-1"
         ],
         [
          "dy",
          "0"
         ],
         [
          "turn",
          "1"
         ]
        ],
        "-1 0\n",
        "Left."
       ],
       [
        2,
        [
         [
          "dx",
          "-1"
         ],
         [
          "dy",
          "0"
         ],
         [
          "turn",
          "2"
         ]
        ],
        "",
        "Turn right again."
       ],
       [
        3,
        [
         [
          "dx",
          "0"
         ],
         [
          "dy",
          "-1"
         ],
         [
          "turn",
          "2"
         ]
        ],
        "",
        "Swap them, with a minus on the old dy."
       ],
       [
        4,
        [
         [
          "dx",
          "0"
         ],
         [
          "dy",
          "-1"
         ],
         [
          "turn",
          "2"
         ]
        ],
        "0 -1\n",
        "Up."
       ],
       [
        2,
        [
         [
          "dx",
          "0"
         ],
         [
          "dy",
          "-1"
         ],
         [
          "turn",
          "3"
         ]
        ],
        "",
        "Turn right again."
       ],
       [
        3,
        [
         [
          "dx",
          "1"
         ],
         [
          "dy",
          "0"
         ],
         [
          "turn",
          "3"
         ]
        ],
        "",
        "Swap them, with a minus on the old dy."
       ],
       [
        4,
        [
         [
          "dx",
          "1"
         ],
         [
          "dy",
          "0"
         ],
         [
          "turn",
          "3"
         ]
        ],
        "1 0\n",
        "Right again."
       ],
       [
        2,
        [
         [
          "dx",
          "1"
         ],
         [
          "dy",
          "0"
         ],
         [
          "turn",
          "3"
         ]
        ],
        "",
        "Four turns, and we're back where we started."
       ]
      ]
     }
    ]
   },
   {
    "id": "files",
    "title": "Files and saving",
    "glyph": "open(\"log.txt\")",
    "blurb": "Keep data after the program ends",
    "steps": [
     {
      "kind": "predict",
      "title": "Write twice",
      "id": "files-1",
      "text": "",
      "code": "with open(\"a.txt\", \"w\") as f:\n    f.write(\"one\")\nwith open(\"a.txt\", \"w\") as f:\n    f.write(\"two\")\nwith open(\"a.txt\") as f:\n    print(f.read())\n",
      "options": [
       "one",
       "onetwo",
       "two",
       "Error"
      ],
      "why": "`\"w\"` starts the file again from empty. To keep what's there, use `\"a\"`.",
      "answer": 2
     },
     {
      "kind": "code",
      "title": "Write, then read",
      "id": "files-2",
      "text": "Files in this app are kept while it's open, so you can come back to them in your next run. They're wiped when you press Stop or close the app.\n\n`.strip()` takes the invisible new line off the end of each line.\n\nRun this twice. Then change `\"a\"` to `\"w\"` and run it twice more. What's different?",
      "code": "with open(\"log.txt\", \"a\") as f:\n    f.write(\"robot started\\n\")\n\nwith open(\"log.txt\") as f:\n    for line in f:\n        print(line.strip())\n"
     },
     {
      "kind": "code",
      "title": "Read a robot's log",
      "id": "files-3",
      "text": "The program makes a log file. Read it, and print the **biggest** distance as a number.",
      "code": "with open(\"distances.txt\", \"w\") as f:\n    f.write(\"42\\n17\\n88\\n9\\n\")\n",
      "check": "need(88 in numbers(out), f\"The biggest distance is 88. You printed: {out.strip() or 'nothing'}\")\nneed(\"88\" not in code.replace(\"42\\\\n17\\\\n88\\\\n9\", \"\"), \"Find it from the file, not by typing 88.\")\nneed(code.count(\"open(\") >= 2 or \"read_text\" in code, \"Open the file again to read it.\")",
      "solution": "with open(\"distances.txt\", \"w\") as f:\n    f.write(\"42\\n17\\n88\\n9\\n\")\n\nwith open(\"distances.txt\") as f:\n    readings = [int(line.strip()) for line in f]\nprint(max(readings))",
      "hints": [
       "Text `\"9\"` is bigger than text `\"88\"`, because text is compared letter by letter. Turn each line into a number.",
       "Keep the biggest so far as you loop over the lines, or build a list and use `max()`."
      ]
     },
     {
      "kind": "code",
      "title": "A table in a file",
      "id": "files-4",
      "text": "Many files are tables, with commas between the columns. They're called CSV files, and spreadsheets can open them.\n\nWrite `load(name)` that reads the file and returns a dictionary like `{\"Ash\": 12, \"Bit\": 30}`. Skip the first line, because it has the column names.",
      "code": "with open(\"scores.csv\", \"w\") as f:\n    f.write(\"name,score\\nAsh,12\\nBit,30\\n\")\n\ndef load(name):\n    return {}\n\nprint(load(\"scores.csv\"))\n",
      "check": "r = run_src(src, tail=\"with open('t.csv', 'w') as f:\\n    f.write('name,score\\\\nCog,7\\\\nDot,101\\\\nEve,0\\\\n')\\nresult = load('t.csv')\")\nneed(r.error is None, f\"load() crashed on another file. {r.error and r.error['raw']}\")\ngot = r.ns.get(\"result\")\nneed(got != {\"Cog\": \"7\", \"Dot\": \"101\", \"Eve\": \"0\"}, \"Nearly. The scores should be numbers, not text.\")\nneed(got == {\"Cog\": 7, \"Dot\": 101, \"Eve\": 0}, f\"For a file with Cog 7, Dot 101 and Eve 0, I got {got}.\")",
      "solution": "with open(\"scores.csv\", \"w\") as f:\n    f.write(\"name,score\\nAsh,12\\nBit,30\\n\")\n\ndef load(name):\n    scores = {}\n    with open(name) as f:\n        for line in f.readlines()[1:]:\n            who, points = line.strip().split(\",\")\n            scores[who] = int(points)\n    return scores\n\nprint(load(\"scores.csv\"))",
      "hints": [
       "`line.strip().split(\",\")` gives the two parts.",
       "To skip the first line, use `lines = f.readlines()` and loop over `lines[1:]`."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: high scores",
      "id": "files-5",
      "text": "Write two functions for a game:\n\n- `save(scores)` writes a dictionary to `scores.json`\n- `load()` reads it back. If there's no file yet, it returns `{}`\n\n`open` raises `FileNotFoundError` when the file isn't there.",
      "code": "import json\n\ndef save(scores):\n    pass\n\ndef load():\n    return {}\n\nsave({\"Ash\": 12})\nprint(load())\n",
      "check": "r = run_src(parts(\"save\", \"load\"), tail=\"result = load()\")\nneed(r.error is None, f\"With no file yet, load() crashed. Catch FileNotFoundError and return {{}}. {r.error and r.error['raw']}\")\nneed(r.ns.get(\"result\") == {}, \"With no file yet, load() should return {}.\")\nr = run_src(parts(\"save\", \"load\"), tail=\"save({'Bit': 30, 'Cog': [1, 2]})\\nresult = load()\\nsave({'Dot': 1})\\nresult2 = load()\")\nneed(r.error is None, f\"I saved some scores and loaded them, and it crashed. {r.error and r.error['raw']}\")\nneed(r.ns[\"result\"] == {\"Bit\": 30, \"Cog\": [1, 2]}, f\"I saved Bit and Cog and got back {r.ns['result']}.\")\nneed(r.ns[\"result2\"] == {\"Dot\": 1}, \"Saving again should replace the old scores.\")\nneed(\"scores.json\" in r.files, \"Use a file called scores.json.\")",
      "solution": "import json\n\ndef save(scores):\n    with open(\"scores.json\", \"w\") as f:\n        f.write(json.dumps(scores))\n\ndef load():\n    try:\n        with open(\"scores.json\") as f:\n            return json.loads(f.read())\n    except FileNotFoundError:\n        return {}\n\nsave({\"Ash\": 12})\nprint(load())",
      "hints": [
       "`f.write(json.dumps(scores))` saves. `json.loads(f.read())` loads.",
       "Put the reading in `try:`, with `except FileNotFoundError:` below it."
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
     "L4",
     5
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "Why files?",
      "text": "Variables vanish when a program ends. A file stays. You open it, write or read, and close it, like a notebook.\n\n`with open(...) as f:` closes it for you when the pushed-in part ends, even if something goes wrong. The letter says what you want: `\"w\"` to write a new one, `\"a\"` to add to the end, `\"r\"` to read.",
      "walk": "with open(\"log.txt\", \"w\") as f:\n    f.write(\"start\\n\")\n    f.write(\"stop\\n\")\nwith open(\"log.txt\") as f:\n    text = f.read()\nprint(text)",
      "short": "`\"w\"` starts a new file and wipes the old one. `\"a\"` adds. No letter means read. End each line with `\\n`.",
      "trace": [
       [
        1,
        [
         [
          "f",
          "an open file"
         ]
        ],
        "",
        "Open a new file for writing. f is the open file."
       ],
       [
        2,
        [
         [
          "f",
          "an open file"
         ]
        ],
        "",
        "`\\n` means \"new line\". `write` doesn't add one for you."
       ],
       [
        3,
        [
         [
          "f",
          "an open file"
         ]
        ],
        "",
        "Another line in the file."
       ],
       [
        1,
        [
         [
          "f",
          "a closed file"
         ]
        ],
        "",
        "The pushed-in part is over, so Python closes the file."
       ],
       [
        4,
        [
         [
          "f",
          "an open file"
         ]
        ],
        "",
        "Open it again, this time to read."
       ],
       [
        5,
        [
         [
          "f",
          "an open file"
         ],
         [
          "text",
          "'start\\nstop\\n'"
         ]
        ],
        "",
        "All of it, as one piece of text."
       ],
       [
        4,
        [
         [
          "f",
          "a closed file"
         ],
         [
          "text",
          "'start\\nstop\\n'"
         ]
        ],
        "",
        "Done, so it's closed again."
       ],
       [
        6,
        [
         [
          "f",
          "a closed file"
         ],
         [
          "text",
          "'start\\nstop\\n'"
         ]
        ],
        "start\nstop\n\n",
        ""
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Line by line",
      "text": "A file is a row of lines, and a `for` loop goes through them. Each line is **text**, with an invisible new line at its end. `.strip()` takes that off, and `int()` makes a number.",
      "walk": "with open(\"ages.txt\", \"w\") as f:\n    f.write(\"9\\n12\\n\")\ntotal = 0\nwith open(\"ages.txt\") as f:\n    for line in f:\n        total += int(line.strip())\nprint(total)",
      "short": "`for line in f:` reads one line at a time. Use `int(line.strip())` for numbers.",
      "trace": [
       [
        1,
        [
         [
          "f",
          "an open file"
         ]
        ],
        "",
        "Make a small file first."
       ],
       [
        2,
        [
         [
          "f",
          "an open file"
         ]
        ],
        "",
        "Two lines."
       ],
       [
        1,
        [
         [
          "f",
          "a closed file"
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "f",
          "a closed file"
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
          "f",
          "an open file"
         ],
         [
          "total",
          "0"
         ]
        ],
        "",
        "Open it to read."
       ],
       [
        5,
        [
         [
          "f",
          "an open file"
         ],
         [
          "total",
          "0"
         ],
         [
          "line",
          "'9\\n'"
         ]
        ],
        "",
        "The next line, as text."
       ],
       [
        6,
        [
         [
          "f",
          "an open file"
         ],
         [
          "total",
          "9"
         ],
         [
          "line",
          "'9\\n'"
         ]
        ],
        "",
        "Off with the new line, make it a number, add it."
       ],
       [
        5,
        [
         [
          "f",
          "an open file"
         ],
         [
          "total",
          "9"
         ],
         [
          "line",
          "'12\\n'"
         ]
        ],
        "",
        "The next line, as text."
       ],
       [
        6,
        [
         [
          "f",
          "an open file"
         ],
         [
          "total",
          "21"
         ],
         [
          "line",
          "'12\\n'"
         ]
        ],
        "",
        "Off with the new line, make it a number, add it."
       ],
       [
        5,
        [
         [
          "f",
          "an open file"
         ],
         [
          "total",
          "21"
         ],
         [
          "line",
          "'12\\n'"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ],
       [
        4,
        [
         [
          "f",
          "a closed file"
         ],
         [
          "total",
          "21"
         ],
         [
          "line",
          "'12\\n'"
         ]
        ],
        "",
        ""
       ],
       [
        7,
        [
         [
          "f",
          "a closed file"
         ],
         [
          "total",
          "21"
         ],
         [
          "line",
          "'12\\n'"
         ]
        ],
        "21\n",
        ""
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Tables in a file",
      "text": "A table can be a text file with commas between the columns. `.split(\",\")` cuts a line into its parts.\n\n`f.readlines()` gives you all the lines as a list. A slice from 1 leaves out the first, which holds the column names.",
      "walk": "with open(\"pets.csv\", \"w\") as f:\n    f.write(\"pet,legs\\ncat,4\\nhen,2\\n\")\nwith open(\"pets.csv\") as f:\n    rows = f.readlines()\nfor row in rows[1:]:\n    pet, legs = row.strip().split(\",\")\n    print(pet, int(legs) * 2)",
      "short": "`f.readlines()[1:]` skips the names, and `.split(\",\")` cuts each row.",
      "trace": [
       [
        1,
        [
         [
          "f",
          "an open file"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "f",
          "an open file"
         ]
        ],
        "",
        "The first line names the columns."
       ],
       [
        1,
        [
         [
          "f",
          "a closed file"
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "f",
          "an open file"
         ]
        ],
        "",
        ""
       ],
       [
        4,
        [
         [
          "f",
          "an open file"
         ],
         [
          "rows",
          "['pet,legs\\n', 'cat,4\\n', 'hen,2\\n']"
         ]
        ],
        "",
        "Every line, in a list."
       ],
       [
        3,
        [
         [
          "f",
          "a closed file"
         ],
         [
          "rows",
          "['pet,legs\\n', 'cat,4\\n', 'hen,2\\n']"
         ]
        ],
        "",
        ""
       ],
       [
        5,
        [
         [
          "f",
          "a closed file"
         ],
         [
          "rows",
          "['pet,legs\\n', 'cat,4\\n', 'hen,2\\n']"
         ],
         [
          "row",
          "'cat,4\\n'"
         ]
        ],
        "",
        "The next line, starting from the second."
       ],
       [
        6,
        [
         [
          "f",
          "a closed file"
         ],
         [
          "rows",
          "['pet,legs\\n', 'cat,4\\n', 'hen,2\\n']"
         ],
         [
          "row",
          "'cat,4\\n'"
         ],
         [
          "pet",
          "'cat'"
         ],
         [
          "legs",
          "'4'"
         ]
        ],
        "",
        "Cut at the comma. Two parts, two names."
       ],
       [
        7,
        [
         [
          "f",
          "a closed file"
         ],
         [
          "rows",
          "['pet,legs\\n', 'cat,4\\n', 'hen,2\\n']"
         ],
         [
          "row",
          "'cat,4\\n'"
         ],
         [
          "pet",
          "'cat'"
         ],
         [
          "legs",
          "'4'"
         ]
        ],
        "cat 8\n",
        "The parts are text, so use `int()` before you do sums. Two of each pet."
       ],
       [
        5,
        [
         [
          "f",
          "a closed file"
         ],
         [
          "rows",
          "['pet,legs\\n', 'cat,4\\n', 'hen,2\\n']"
         ],
         [
          "row",
          "'hen,2\\n'"
         ],
         [
          "pet",
          "'cat'"
         ],
         [
          "legs",
          "'4'"
         ]
        ],
        "",
        "The next line, starting from the second."
       ],
       [
        6,
        [
         [
          "f",
          "a closed file"
         ],
         [
          "rows",
          "['pet,legs\\n', 'cat,4\\n', 'hen,2\\n']"
         ],
         [
          "row",
          "'hen,2\\n'"
         ],
         [
          "pet",
          "'hen'"
         ],
         [
          "legs",
          "'2'"
         ]
        ],
        "",
        "Cut at the comma. Two parts, two names."
       ],
       [
        7,
        [
         [
          "f",
          "a closed file"
         ],
         [
          "rows",
          "['pet,legs\\n', 'cat,4\\n', 'hen,2\\n']"
         ],
         [
          "row",
          "'hen,2\\n'"
         ],
         [
          "pet",
          "'hen'"
         ],
         [
          "legs",
          "'2'"
         ]
        ],
        "hen 4\n",
        "The parts are text, so use `int()` before you do sums. Two of each pet."
       ],
       [
        5,
        [
         [
          "f",
          "a closed file"
         ],
         [
          "rows",
          "['pet,legs\\n', 'cat,4\\n', 'hen,2\\n']"
         ],
         [
          "row",
          "'hen,2\\n'"
         ],
         [
          "pet",
          "'hen'"
         ],
         [
          "legs",
          "'2'"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Saving lists and dictionaries",
      "text": "A file holds only text. JSON is a way to write lists and dictionaries as text, so you can save them and get them back exactly. Almost every app and website uses it.",
      "walk": "import json\nscores = {\"Ash\": 12, \"Bit\": 30}\ntext = json.dumps(scores)\nprint(text[0:8])\nback = json.loads(text)\nprint(back[\"Bit\"] + 1)",
      "short": "`json.dumps(thing)` makes text, `json.loads(text)` makes the thing again.",
      "trace": [
       [
        1,
        [],
        "",
        ""
       ],
       [
        2,
        [
         [
          "scores",
          "{'Ash': 12, 'Bit': 30}"
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "scores",
          "{'Ash': 12, 'Bit': 30}"
         ],
         [
          "text",
          "'{\"Ash\": 12, \"Bit\": 30}'"
         ]
        ],
        "",
        "dumps turns the dictionary into text."
       ],
       [
        4,
        [
         [
          "scores",
          "{'Ash': 12, 'Bit': 30}"
         ],
         [
          "text",
          "'{\"Ash\": 12, \"Bit\": 30}'"
         ]
        ],
        "{\"Ash\": \n",
        "Now it's just characters."
       ],
       [
        5,
        [
         [
          "scores",
          "{'Ash': 12, 'Bit': 30}"
         ],
         [
          "text",
          "'{\"Ash\": 12, \"Bit\": 30}'"
         ],
         [
          "back",
          "{'Ash': 12, 'Bit': 30}"
         ]
        ],
        "",
        "loads turns the text back into a real dictionary."
       ],
       [
        6,
        [
         [
          "scores",
          "{'Ash': 12, 'Bit': 30}"
         ],
         [
          "text",
          "'{\"Ash\": 12, \"Bit\": 30}'"
         ],
         [
          "back",
          "{'Ash': 12, 'Bit': 30}"
         ]
        ],
        "31\n",
        "The number is a number again, so sums work."
       ]
      ]
     }
    ]
   },
   {
    "id": "recursion",
    "title": "Recursion",
    "glyph": "def f(): f()",
    "blurb": "Functions that call themselves",
    "steps": [
     {
      "kind": "predict",
      "title": "Which comes first?",
      "id": "recursion-1",
      "text": "`str(n)` turns a number into text, so 3 becomes `\"3\"`.",
      "code": "def f(n):\n    if n == 0:\n        return \"\"\n    return f(n - 1) + str(n)\n\nprint(f(3))\n",
      "options": [
       "321",
       "123",
       "3",
       "Error"
      ],
      "why": "The smaller call finishes first, so 1 is added before 2 and 2 before 3.",
      "answer": 1
     },
     {
      "kind": "code",
      "title": "Power without **",
      "id": "recursion-2",
      "text": "2 to the power 5 is 2 times (2 to the power 4). Write `power(base, n)` with recursion, and without using `**`.\n\nThe easy case: anything to the power 0 is 1.",
      "code": "def power(base, n):\n    return base\n\nprint(power(2, 5))\n",
      "check": "f = fn(\"power\")\nfor a, w in [((2,5),32),((3,0),1),((5,1),5),((10,3),1000)]:\n    need(call(f, *a) == w, f\"power{a} should be {w}, not {call(f, *a)}.\")\nneed(\"**\" not in code and not calls(\"pow\"), \"It works. Now do it without ** or pow.\")\nneed(def_src(\"power\").count(\"power(\") >= 2, \"It works. Now let power call itself, with no loop.\")",
      "solution": "def power(base, n):\n    if n == 0:\n        return 1\n    return base * power(base, n - 1)\n\nprint(power(2, 5))",
      "hints": [
       "`if n == 0: return 1`",
       "Otherwise it's `base` times the answer for `n - 1`."
      ]
     },
     {
      "kind": "code",
      "title": "Boxes inside boxes",
      "id": "recursion-3",
      "text": "Loops get stuck when there are lists inside lists inside lists, because you don't know how deep it goes. Recursion doesn't care.\n\nWrite `count(box)` that counts all the parts, however deep. `isinstance(x, list)` tells you whether x is a list.",
      "code": "box = [\"gear\", [\"bolt\", \"bolt\", [\"nut\"]], [], \"belt\"]\n\ndef count(box):\n    return len(box)\n\nprint(count(box))\n",
      "check": "f = fn(\"count\")\nfor b, w in [([\"gear\", [\"bolt\", \"bolt\", [\"nut\"]], [], \"belt\"], 5), ([], 0), ([[[\"x\"]]], 1), ([\"a\", \"b\"], 2)]:\n    need(call(f, b) == w, f\"count({b}) should be {w}, not {call(f, b)}.\")",
      "solution": "box = [\"gear\", [\"bolt\", \"bolt\", [\"nut\"]], [], \"belt\"]\n\ndef count(box):\n    total = 0\n    for item in box:\n        if isinstance(item, list):\n            total += count(item)\n        else:\n            total += 1\n    return total\n\nprint(count(box))",
      "hints": [
       "Go through the items. If an item is a list, what function could count what's inside it?"
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: every route",
      "id": "recursion-4",
      "text": "A robot goes from the top left of a grid to the bottom right. It only moves right or down. Write `routes(right, down)`: how many different ways are there, with that many moves of each kind left?\n\n`routes(1, 1)` is 2: right then down, or down then right.",
      "code": "def routes(right, down):\n    return 0\n\nprint(routes(2, 2))\n",
      "check": "f = fn(\"routes\")\nfor a, w in [((1,1),2),((2,2),6),((0,5),1),((3,0),1),((4,3),35),((0,0),1)]:\n    need(call(f, *a) == w, f\"routes{a} should be {w}, not {call(f, *a)}.\")",
      "solution": "def routes(right, down):\n    if right == 0 or down == 0:\n        return 1\n    return routes(right - 1, down) + routes(right, down - 1)\n\nprint(routes(2, 2))",
      "hints": [
       "Easy case: if there are no rights left, or no downs left, there's only one way.",
       "Otherwise the first move is right or down. Count the routes after each, and add them."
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
      "title": "Trust the smaller answer",
      "text": "How many people are in front of you in a queue? You could count them all. Or you could ask the person in front: \"how many are in front of **you**?\", and add 1. They ask the next person, and so on, until someone at the very front says \"nobody\".\n\nThat's recursion. Two parts:\n\n- The **easy case**: the answer is known at once.\n- The **rest**: call yourself with something smaller, and use its answer.",
      "walk": "def total(nums):\n    if not nums:\n        return 0\n    rest = total(nums[1:])\n    return nums[0] + rest\n\nprint(total([5, 7]))",
      "short": "Easy case first, then call yourself with something smaller. Trust that the smaller call works.",
      "trace": [
       [
        1,
        [],
        "",
        ""
       ],
       [
        7,
        [],
        "",
        "Start with the whole list."
       ],
       [
        2,
        [
         [
          "in",
          "total"
         ],
         [
          "nums",
          "[5, 7]"
         ]
        ],
        "",
        "Is the list empty? That's the easy case."
       ],
       [
        4,
        [
         [
          "in",
          "total"
         ],
         [
          "nums",
          "[5, 7]"
         ]
        ],
        "",
        "Ask for the total of [7] first. We'll finish this one later."
       ],
       [
        2,
        [
         [
          "in",
          "total"
         ],
         [
          "nums",
          "[7]"
         ]
        ],
        "",
        "Is the list empty? That's the easy case."
       ],
       [
        4,
        [
         [
          "in",
          "total"
         ],
         [
          "nums",
          "[7]"
         ]
        ],
        "",
        "Ask for the total of an empty list."
       ],
       [
        2,
        [
         [
          "in",
          "total"
         ],
         [
          "nums",
          "[]"
         ]
        ],
        "",
        "Is the list empty? That's the easy case."
       ],
       [
        3,
        [
         [
          "in",
          "total"
         ],
         [
          "nums",
          "[]"
         ],
         [
          "gives back",
          "0"
         ]
        ],
        "",
        "The answer is 0. Hand it back to whoever asked."
       ],
       [
        4,
        [
         [
          "in",
          "total"
         ],
         [
          "nums",
          "[7]"
         ],
         [
          "rest",
          "0"
         ]
        ],
        "",
        "The answer came back. Now this one can go on."
       ],
       [
        5,
        [
         [
          "in",
          "total"
         ],
         [
          "nums",
          "[7]"
         ],
         [
          "rest",
          "0"
         ],
         [
          "gives back",
          "7"
         ]
        ],
        "",
        "Add my own number to the answer for the rest."
       ],
       [
        4,
        [
         [
          "in",
          "total"
         ],
         [
          "nums",
          "[5, 7]"
         ],
         [
          "rest",
          "7"
         ]
        ],
        "",
        "And back in the first call."
       ],
       [
        5,
        [
         [
          "in",
          "total"
         ],
         [
          "nums",
          "[5, 7]"
         ],
         [
          "rest",
          "7"
         ],
         [
          "gives back",
          "12"
         ]
        ],
        "",
        "Add my own number to the answer for the rest."
       ],
       [
        7,
        [],
        "12\n",
        "Back on this line, now that the function has finished."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Lists inside lists",
      "text": "Think of folders on a computer. A folder holds files, and more folders, and those hold more. To add up everything, look at each thing. If it's a file, count it. If it's a folder, open it and do **the same job** again.\n\n`isinstance(x, list)` asks \"is x a list?\"",
      "walk": "def add_up(things):\n    total = 0\n    for x in things:\n        if isinstance(x, list):\n            total += add_up(x)\n        else:\n            total += x\n    return total\n\nprint(add_up([1, [5]]))",
      "short": "Loop over the things. For a list inside, call yourself.",
      "trace": [
       [
        1,
        [],
        "",
        ""
       ],
       [
        10,
        [],
        "",
        "Start with the outer list."
       ],
       [
        2,
        [
         [
          "in",
          "add_up"
         ],
         [
          "things",
          "[1, [5]]"
         ],
         [
          "total",
          "0"
         ]
        ],
        "",
        "Each call has its own total."
       ],
       [
        3,
        [
         [
          "in",
          "add_up"
         ],
         [
          "things",
          "[1, [5]]"
         ],
         [
          "total",
          "0"
         ],
         [
          "x",
          "1"
         ]
        ],
        "",
        "The next thing."
       ],
       [
        4,
        [
         [
          "in",
          "add_up"
         ],
         [
          "things",
          "[1, [5]]"
         ],
         [
          "total",
          "0"
         ],
         [
          "x",
          "1"
         ]
        ],
        "",
        "Is it a list itself?"
       ],
       [
        7,
        [
         [
          "in",
          "add_up"
         ],
         [
          "things",
          "[1, [5]]"
         ],
         [
          "total",
          "1"
         ],
         [
          "x",
          "1"
         ]
        ],
        "",
        "Just a number, so add it."
       ],
       [
        3,
        [
         [
          "in",
          "add_up"
         ],
         [
          "things",
          "[1, [5]]"
         ],
         [
          "total",
          "1"
         ],
         [
          "x",
          "[5]"
         ]
        ],
        "",
        "The next thing."
       ],
       [
        4,
        [
         [
          "in",
          "add_up"
         ],
         [
          "things",
          "[1, [5]]"
         ],
         [
          "total",
          "1"
         ],
         [
          "x",
          "[5]"
         ]
        ],
        "",
        "Is it a list itself?"
       ],
       [
        5,
        [
         [
          "in",
          "add_up"
         ],
         [
          "things",
          "[1, [5]]"
         ],
         [
          "total",
          "1"
         ],
         [
          "x",
          "[5]"
         ]
        ],
        "",
        "Yes, so do the same job on it."
       ],
       [
        2,
        [
         [
          "in",
          "add_up"
         ],
         [
          "things",
          "[5]"
         ],
         [
          "total",
          "0"
         ]
        ],
        "",
        "Each call has its own total."
       ],
       [
        3,
        [
         [
          "in",
          "add_up"
         ],
         [
          "things",
          "[5]"
         ],
         [
          "total",
          "0"
         ],
         [
          "x",
          "5"
         ]
        ],
        "",
        "The next thing."
       ],
       [
        4,
        [
         [
          "in",
          "add_up"
         ],
         [
          "things",
          "[5]"
         ],
         [
          "total",
          "0"
         ],
         [
          "x",
          "5"
         ]
        ],
        "",
        "Is it a list itself?"
       ],
       [
        7,
        [
         [
          "in",
          "add_up"
         ],
         [
          "things",
          "[5]"
         ],
         [
          "total",
          "5"
         ],
         [
          "x",
          "5"
         ]
        ],
        "",
        "Just a number, so add it."
       ],
       [
        3,
        [
         [
          "in",
          "add_up"
         ],
         [
          "things",
          "[5]"
         ],
         [
          "total",
          "5"
         ],
         [
          "x",
          "5"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ],
       [
        8,
        [
         [
          "in",
          "add_up"
         ],
         [
          "things",
          "[5]"
         ],
         [
          "total",
          "5"
         ],
         [
          "x",
          "5"
         ],
         [
          "gives back",
          "5"
         ]
        ],
        "",
        "Hand back the total for this list."
       ],
       [
        5,
        [
         [
          "in",
          "add_up"
         ],
         [
          "things",
          "[1, [5]]"
         ],
         [
          "total",
          "6"
         ],
         [
          "x",
          "[5]"
         ]
        ],
        "",
        "The smaller job is done. Add its answer."
       ],
       [
        3,
        [
         [
          "in",
          "add_up"
         ],
         [
          "things",
          "[1, [5]]"
         ],
         [
          "total",
          "6"
         ],
         [
          "x",
          "[5]"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ],
       [
        8,
        [
         [
          "in",
          "add_up"
         ],
         [
          "things",
          "[1, [5]]"
         ],
         [
          "total",
          "6"
         ],
         [
          "x",
          "[5]"
         ],
         [
          "gives back",
          "6"
         ]
        ],
        "",
        "Hand back the total for this list."
       ],
       [
        10,
        [],
        "6\n",
        "Back on this line, now that the function has finished."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Two smaller jobs",
      "text": "You climb stairs one or two steps at a time. In how many ways can you get to the top?\n\nYour **first** move is either one step or two. So count the ways after each, and add them. That's a function that calls itself **twice**.",
      "walk": "def ways(steps):\n    if steps <= 1:\n        return 1\n    one = ways(steps - 1)\n    two = ways(steps - 2)\n    return one + two\n\nprint(ways(3))",
      "short": "Two choices? Call yourself once for each choice, and add the answers.",
      "trace": [
       [
        1,
        [],
        "",
        ""
       ],
       [
        8,
        [],
        "",
        "1+1+1, 1+2 or 2+1."
       ],
       [
        2,
        [
         [
          "in",
          "ways"
         ],
         [
          "steps",
          "3"
         ]
        ],
        "",
        "Nothing left to choose? That's the easy case."
       ],
       [
        4,
        [
         [
          "in",
          "ways"
         ],
         [
          "steps",
          "3"
         ]
        ],
        "",
        "How many ways, if I go up one first?"
       ],
       [
        2,
        [
         [
          "in",
          "ways"
         ],
         [
          "steps",
          "2"
         ]
        ],
        "",
        "Nothing left to choose? That's the easy case."
       ],
       [
        4,
        [
         [
          "in",
          "ways"
         ],
         [
          "steps",
          "2"
         ]
        ],
        "",
        "How many ways, if I go up one first?"
       ],
       [
        2,
        [
         [
          "in",
          "ways"
         ],
         [
          "steps",
          "1"
         ]
        ],
        "",
        "Nothing left to choose? That's the easy case."
       ],
       [
        3,
        [
         [
          "in",
          "ways"
         ],
         [
          "steps",
          "1"
         ],
         [
          "gives back",
          "1"
         ]
        ],
        "",
        "Only one way."
       ],
       [
        4,
        [
         [
          "in",
          "ways"
         ],
         [
          "steps",
          "2"
         ],
         [
          "one",
          "1"
         ]
        ],
        "",
        "Back on this line, now that the function has finished."
       ],
       [
        5,
        [
         [
          "in",
          "ways"
         ],
         [
          "steps",
          "2"
         ],
         [
          "one",
          "1"
         ]
        ],
        "",
        "How many ways, if I go up two first?"
       ],
       [
        2,
        [
         [
          "in",
          "ways"
         ],
         [
          "steps",
          "0"
         ]
        ],
        "",
        "Nothing left to choose? That's the easy case."
       ],
       [
        3,
        [
         [
          "in",
          "ways"
         ],
         [
          "steps",
          "0"
         ],
         [
          "gives back",
          "1"
         ]
        ],
        "",
        "Only one way."
       ],
       [
        5,
        [
         [
          "in",
          "ways"
         ],
         [
          "steps",
          "2"
         ],
         [
          "one",
          "1"
         ],
         [
          "two",
          "1"
         ]
        ],
        "",
        "Back on this line, now that the function has finished."
       ],
       [
        6,
        [
         [
          "in",
          "ways"
         ],
         [
          "steps",
          "2"
         ],
         [
          "one",
          "1"
         ],
         [
          "two",
          "1"
         ],
         [
          "gives back",
          "2"
         ]
        ],
        "",
        "Every way starts with one or the other, so add them."
       ],
       [
        4,
        [
         [
          "in",
          "ways"
         ],
         [
          "steps",
          "3"
         ],
         [
          "one",
          "2"
         ]
        ],
        "",
        "Back on this line, now that the function has finished."
       ],
       [
        5,
        [
         [
          "in",
          "ways"
         ],
         [
          "steps",
          "3"
         ],
         [
          "one",
          "2"
         ]
        ],
        "",
        "How many ways, if I go up two first?"
       ],
       [
        2,
        [
         [
          "in",
          "ways"
         ],
         [
          "steps",
          "1"
         ]
        ],
        "",
        "Nothing left to choose? That's the easy case."
       ],
       [
        3,
        [
         [
          "in",
          "ways"
         ],
         [
          "steps",
          "1"
         ],
         [
          "gives back",
          "1"
         ]
        ],
        "",
        "Only one way."
       ],
       [
        5,
        [
         [
          "in",
          "ways"
         ],
         [
          "steps",
          "3"
         ],
         [
          "one",
          "2"
         ],
         [
          "two",
          "1"
         ]
        ],
        "",
        "Back on this line, now that the function has finished."
       ],
       [
        6,
        [
         [
          "in",
          "ways"
         ],
         [
          "steps",
          "3"
         ],
         [
          "one",
          "2"
         ],
         [
          "two",
          "1"
         ],
         [
          "gives back",
          "3"
         ]
        ],
        "",
        "Every way starts with one or the other, so add them."
       ],
       [
        8,
        [],
        "3\n",
        "Back on this line, now that the function has finished."
       ]
      ]
     }
    ]
   },
   {
    "id": "search",
    "title": "Search and sort",
    "glyph": "low, high, mid",
    "blurb": "How to find things fast",
    "steps": [
     {
      "kind": "predict",
      "title": "How many looks?",
      "id": "search-1",
      "text": "How many looks does binary search need, at most, to find one number in 1000 sorted numbers?",
      "code": "n = 1000\nlooks = 0\nwhile n > 0:\n    n = n // 2\n    looks += 1\nprint(looks)\n",
      "options": [
       "1000",
       "500",
       "10",
       "2"
      ],
      "why": "Each look halves what's left, so 10 looks are enough for 1000 numbers.",
      "answer": 2
     },
     {
      "kind": "code",
      "title": "One by one",
      "id": "search-2",
      "text": "Write `find(items, want)`. It returns the position of `want`, or -1 if it isn't there. Do it yourself with a loop, without `.index()`.",
      "code": "def find(items, want):\n    return -1\n\nprint(find([\"gear\", \"belt\", \"nut\"], \"nut\"))\n",
      "check": "f = fn(\"find\")\nfor a, w in [(([\"gear\",\"belt\",\"nut\"],\"nut\"),2),(([\"a\"],\"a\"),0),(([\"a\",\"b\"],\"z\"),-1),(([],1),-1),(([7,7],7),0)]:\n    need(call(f, *a) == w, f\"find{a} should be {w}, not {call(f, *a)}.\")\nneed(not calls(\"index\"), \"It works. Now do it without .index().\")",
      "solution": "def find(items, want):\n    for i, item in enumerate(items):\n        if item == want:\n            return i\n    return -1\n\nprint(find([\"gear\", \"belt\", \"nut\"], \"nut\"))",
      "hints": [
       "Loop over positions, or use `enumerate`. Return as soon as you find it.",
       "Where should `return -1` go? Only after the loop has looked at everything."
      ]
     },
     {
      "kind": "code",
      "title": "Binary search",
      "id": "search-3",
      "text": "Now the fast way. Write `binary(nums, want)` for a sorted list. It returns the position, or -1.\n\nI'll give it a list of 1000 numbers and count how often it looks. More than 25 looks is too slow.",
      "code": "def binary(nums, want):\n    low = 0\n    high = len(nums) - 1\n    return -1\n\nprint(binary([3, 8, 15, 21, 40], 21))\n",
      "check": "class Counted(list):\n    looks = 0\n    def __getitem__(self, i):\n        Counted.looks += 1\n        if isinstance(i, slice): Counted.looks += len(range(*i.indices(len(self))))\n        return list.__getitem__(self, i)\n    def __iter__(self):\n        for x in list.__iter__(self):\n            Counted.looks += 1\n            yield x\n    def index(self, *a): Counted.looks += 999; return list.index(self, *a)\n    def __contains__(self, x): Counted.looks += 999; return list.__contains__(self, x)\nf = fn(\"binary\")\nfor a, w in [(([3,8,15,21,40],21),3),(([3,8,15,21,40],3),0),(([3,8,15,21,40],40),4),(([3,8,15,21,40],9),-1),(([],1),-1),(([5],5),0)]:\n    need(call(f, *a) == w, f\"binary{a} should be {w}, not {call(f, *a)}.\")\nnums = Counted(range(0, 3000, 3))\nCounted.looks = 0\ngot = f(nums, 2997)\nneed(got == 999, f\"In a list of 1000 numbers, the last one is at 999. I got {got}.\")\nneed(Counted.looks <= 45, f\"It found the number, but looked {Counted.looks} times. Halve what's left each time, by moving low and high. Copying part of the list counts as looking at it.\")",
      "solution": "def binary(nums, want):\n    low = 0\n    high = len(nums) - 1\n    while low <= high:\n        mid = (low + high) // 2\n        if nums[mid] == want:\n            return mid\n        if nums[mid] < want:\n            low = mid + 1\n        else:\n            high = mid - 1\n    return -1\n\nprint(binary([3, 8, 15, 21, 40], 21))",
      "hints": [
       "Loop while `low <= high`, and look at `mid = (low + high) // 2`.",
       "Too small: `low = mid + 1`. Too big: `high = mid - 1`. If the loop ends, it isn't there."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: sort it yourself",
      "id": "search-4",
      "text": "Write `my_sort(nums)` that **returns** a new list in order, without `sorted()` or `.sort()`. Any method is fine. The list you were given must stay as it was.",
      "code": "def my_sort(nums):\n    return nums\n\nprint(my_sort([5, 2, 9, 1]))\n",
      "check": "f = fn(\"my_sort\")\nfor a in ([5,2,9,1],[],[3],[2,2,1],[9,8,7,6,5,4],[-1,5,-3]):\n    got = call(f, a)\n    need(got == sorted(a), f\"my_sort({a}) gave {got}.\")\nmine = [3, 1, 2]\nf(mine)\nneed(mine == [3, 1, 2], \"The list you were given got changed. Work on a copy.\")\nneed(not calls(\"sorted\", \"sort\"), \"It works. Now do it without Python's own sort.\")",
      "solution": "def my_sort(nums):\n    left = nums.copy()\n    done = []\n    while len(left) > 0:\n        smallest = min(left)\n        left.remove(smallest)\n        done.append(smallest)\n    return done\n\nprint(my_sort([5, 2, 9, 1]))",
      "hints": [
       "Start with `nums = nums.copy()`.",
       "Easiest: again and again, find the smallest with `min(nums)`, take it out with `nums.remove(smallest)`, and append it to a new list.",
       "Or use bubble sort: go along the row `len(nums)` times. Each time, `for i in range(len(nums) - 1):` compares `nums[i]` with `nums[i + 1]`."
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
      "title": "Why the method matters",
      "text": "To find a name in a phone book, you don't start on page 1. You open it in the middle, see that you've gone too far, and throw away half the book. Computers can do the same, but only if the list is **in order**.\n\nWith a million items, looking one by one can take a million steps. Halving takes 20.",
      "walk": "nums = [3, 8, 15, 21, 40]\nwant = 21\nlow, high = 0, 4\nwhile low <= high:\n    mid = (low + high) // 2\n    if nums[mid] == want:\n        break\n    if nums[mid] < want:\n        low = mid + 1\n    else:\n        high = mid - 1\nprint(\"found at\", mid)",
      "short": "Binary search: look in the middle, throw away the half that can't be right. The list must be sorted.",
      "trace": [
       [
        1,
        [
         [
          "nums",
          "[3, 8, 15, 21, 40]"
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
          "[3, 8, 15, 21, 40]"
         ],
         [
          "want",
          "21"
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "nums",
          "[3, 8, 15, 21, 40]"
         ],
         [
          "want",
          "21"
         ],
         [
          "low",
          "0"
         ],
         [
          "high",
          "4"
         ]
        ],
        "",
        "low and high are positions. The answer is somewhere between them."
       ],
       [
        4,
        [
         [
          "nums",
          "[3, 8, 15, 21, 40]"
         ],
         [
          "want",
          "21"
         ],
         [
          "low",
          "0"
         ],
         [
          "high",
          "4"
         ]
        ],
        "",
        "Is there anything left to look at?"
       ],
       [
        5,
        [
         [
          "nums",
          "[3, 8, 15, 21, 40]"
         ],
         [
          "want",
          "21"
         ],
         [
          "low",
          "0"
         ],
         [
          "high",
          "4"
         ],
         [
          "mid",
          "2"
         ]
        ],
        "",
        "Look in the middle."
       ],
       [
        6,
        [
         [
          "nums",
          "[3, 8, 15, 21, 40]"
         ],
         [
          "want",
          "21"
         ],
         [
          "low",
          "0"
         ],
         [
          "high",
          "4"
         ],
         [
          "mid",
          "2"
         ]
        ],
        "",
        "Is this it?"
       ],
       [
        8,
        [
         [
          "nums",
          "[3, 8, 15, 21, 40]"
         ],
         [
          "want",
          "21"
         ],
         [
          "low",
          "0"
         ],
         [
          "high",
          "4"
         ],
         [
          "mid",
          "2"
         ]
        ],
        "",
        "Is the middle one too small?"
       ],
       [
        9,
        [
         [
          "nums",
          "[3, 8, 15, 21, 40]"
         ],
         [
          "want",
          "21"
         ],
         [
          "low",
          "3"
         ],
         [
          "high",
          "4"
         ],
         [
          "mid",
          "2"
         ]
        ],
        "",
        "Then forget everything up to the middle."
       ],
       [
        4,
        [
         [
          "nums",
          "[3, 8, 15, 21, 40]"
         ],
         [
          "want",
          "21"
         ],
         [
          "low",
          "3"
         ],
         [
          "high",
          "4"
         ],
         [
          "mid",
          "2"
         ]
        ],
        "",
        "Is there anything left to look at?"
       ],
       [
        5,
        [
         [
          "nums",
          "[3, 8, 15, 21, 40]"
         ],
         [
          "want",
          "21"
         ],
         [
          "low",
          "3"
         ],
         [
          "high",
          "4"
         ],
         [
          "mid",
          "3"
         ]
        ],
        "",
        "Look in the middle."
       ],
       [
        6,
        [
         [
          "nums",
          "[3, 8, 15, 21, 40]"
         ],
         [
          "want",
          "21"
         ],
         [
          "low",
          "3"
         ],
         [
          "high",
          "4"
         ],
         [
          "mid",
          "3"
         ]
        ],
        "",
        "Is this it?"
       ],
       [
        7,
        [
         [
          "nums",
          "[3, 8, 15, 21, 40]"
         ],
         [
          "want",
          "21"
         ],
         [
          "low",
          "3"
         ],
         [
          "high",
          "4"
         ],
         [
          "mid",
          "3"
         ]
        ],
        "",
        "Yes!"
       ],
       [
        12,
        [
         [
          "nums",
          "[3, 8, 15, 21, 40]"
         ],
         [
          "want",
          "21"
         ],
         [
          "low",
          "3"
         ],
         [
          "high",
          "4"
         ],
         [
          "mid",
          "3"
         ]
        ],
        "found at 3\n",
        ""
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "One by one",
      "text": "The simplest way to find something: start at the front and look at each thing until you see it. It works even when nothing is in order.\n\nWhat if it isn't there? You only know that when you've looked at **everything**, so the \"not found\" answer comes after the loop.",
      "walk": "def has_red(cars):\n    for car in cars:\n        if car == \"red\":\n            return \"yes\"\n    return \"no\"\n\nprint(has_red([\"blue\", \"red\", \"tan\"]))\nprint(has_red([\"blue\"]))",
      "short": "Return as soon as you find it. \"Not found\" comes after the loop.",
      "trace": [
       [
        1,
        [],
        "",
        ""
       ],
       [
        7,
        [],
        "",
        ""
       ],
       [
        2,
        [
         [
          "in",
          "has_red"
         ],
         [
          "cars",
          "['blue', 'red', 'tan']"
         ],
         [
          "car",
          "'blue'"
         ]
        ],
        "",
        "The next one."
       ],
       [
        3,
        [
         [
          "in",
          "has_red"
         ],
         [
          "cars",
          "['blue', 'red', 'tan']"
         ],
         [
          "car",
          "'blue'"
         ]
        ],
        "",
        "Is this it?"
       ],
       [
        2,
        [
         [
          "in",
          "has_red"
         ],
         [
          "cars",
          "['blue', 'red', 'tan']"
         ],
         [
          "car",
          "'red'"
         ]
        ],
        "",
        "The next one."
       ],
       [
        3,
        [
         [
          "in",
          "has_red"
         ],
         [
          "cars",
          "['blue', 'red', 'tan']"
         ],
         [
          "car",
          "'red'"
         ]
        ],
        "",
        "Is this it?"
       ],
       [
        4,
        [
         [
          "in",
          "has_red"
         ],
         [
          "cars",
          "['blue', 'red', 'tan']"
         ],
         [
          "car",
          "'red'"
         ],
         [
          "gives back",
          "'yes'"
         ]
        ],
        "",
        "Found, so stop looking."
       ],
       [
        7,
        [],
        "yes\n",
        "Back on this line, now that the function has finished."
       ],
       [
        8,
        [],
        "",
        ""
       ],
       [
        2,
        [
         [
          "in",
          "has_red"
         ],
         [
          "cars",
          "['blue']"
         ],
         [
          "car",
          "'blue'"
         ]
        ],
        "",
        "The next one."
       ],
       [
        3,
        [
         [
          "in",
          "has_red"
         ],
         [
          "cars",
          "['blue']"
         ],
         [
          "car",
          "'blue'"
         ]
        ],
        "",
        "Is this it?"
       ],
       [
        2,
        [
         [
          "in",
          "has_red"
         ],
         [
          "cars",
          "['blue']"
         ],
         [
          "car",
          "'blue'"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ],
       [
        5,
        [
         [
          "in",
          "has_red"
         ],
         [
          "cars",
          "['blue']"
         ],
         [
          "car",
          "'blue'"
         ],
         [
          "gives back",
          "'no'"
         ]
        ],
        "",
        "The loop has ended without finding it."
       ],
       [
        8,
        [],
        "no\n",
        "Back on this line, now that the function has finished."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Sorting by swapping",
      "text": "How would you sort cards in your hand? One simple way: look at two neighbours, and swap them if they're the wrong way round. Go along the row again and again until nothing needs swapping. The biggest card bubbles to the end each time, so it's called bubble sort.",
      "walk": "cards = [5, 2, 4]\nfor end in [2, 1]:\n    for i in range(end):\n        if cards[i] > cards[i + 1]:\n            cards[i], cards[i + 1] = cards[i + 1], cards[i]\nprint(cards)",
      "short": "Compare neighbours, swap if needed, repeat. Python's own `sorted()` is much faster, but now you know what sorting means.",
      "trace": [
       [
        1,
        [
         [
          "cards",
          "[5, 2, 4]"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "cards",
          "[5, 2, 4]"
         ],
         [
          "end",
          "2"
         ]
        ],
        "",
        "Go along the row. The end gets shorter each time, because the biggest are in place."
       ],
       [
        3,
        [
         [
          "cards",
          "[5, 2, 4]"
         ],
         [
          "end",
          "2"
         ],
         [
          "i",
          "0"
         ]
        ],
        "",
        "Look at the next pair of neighbours."
       ],
       [
        4,
        [
         [
          "cards",
          "[5, 2, 4]"
         ],
         [
          "end",
          "2"
         ],
         [
          "i",
          "0"
         ]
        ],
        "",
        "Are they the wrong way round?"
       ],
       [
        5,
        [
         [
          "cards",
          "[2, 5, 4]"
         ],
         [
          "end",
          "2"
         ],
         [
          "i",
          "0"
         ]
        ],
        "",
        "Yes, swap them."
       ],
       [
        3,
        [
         [
          "cards",
          "[2, 5, 4]"
         ],
         [
          "end",
          "2"
         ],
         [
          "i",
          "1"
         ]
        ],
        "",
        "Look at the next pair of neighbours."
       ],
       [
        4,
        [
         [
          "cards",
          "[2, 5, 4]"
         ],
         [
          "end",
          "2"
         ],
         [
          "i",
          "1"
         ]
        ],
        "",
        "Are they the wrong way round?"
       ],
       [
        5,
        [
         [
          "cards",
          "[2, 4, 5]"
         ],
         [
          "end",
          "2"
         ],
         [
          "i",
          "1"
         ]
        ],
        "",
        "Yes, swap them."
       ],
       [
        3,
        [
         [
          "cards",
          "[2, 4, 5]"
         ],
         [
          "end",
          "2"
         ],
         [
          "i",
          "1"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ],
       [
        2,
        [
         [
          "cards",
          "[2, 4, 5]"
         ],
         [
          "end",
          "1"
         ],
         [
          "i",
          "1"
         ]
        ],
        "",
        "Go along the row. The end gets shorter each time, because the biggest are in place."
       ],
       [
        3,
        [
         [
          "cards",
          "[2, 4, 5]"
         ],
         [
          "end",
          "1"
         ],
         [
          "i",
          "0"
         ]
        ],
        "",
        "Look at the next pair of neighbours."
       ],
       [
        4,
        [
         [
          "cards",
          "[2, 4, 5]"
         ],
         [
          "end",
          "1"
         ],
         [
          "i",
          "0"
         ]
        ],
        "",
        "Are they the wrong way round?"
       ],
       [
        3,
        [
         [
          "cards",
          "[2, 4, 5]"
         ],
         [
          "end",
          "1"
         ],
         [
          "i",
          "0"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ],
       [
        2,
        [
         [
          "cards",
          "[2, 4, 5]"
         ],
         [
          "end",
          "1"
         ],
         [
          "i",
          "0"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ],
       [
        6,
        [
         [
          "cards",
          "[2, 4, 5]"
         ],
         [
          "end",
          "1"
         ],
         [
          "i",
          "0"
         ]
        ],
        "[2, 4, 5]\n",
        ""
       ]
      ]
     }
    ]
   },
   {
    "id": "route",
    "title": "Route finding",
    "glyph": "queue.pop(0)",
    "blurb": "The shortest way through any map",
    "steps": [
     {
      "kind": "code",
      "title": "Neighbours",
      "id": "route-1",
      "text": "The map is a list of rows, so `grid[y][x]` is one square. `#` is a wall.\n\nWrite `neighbours(x, y)`. It returns a list of the squares next to `(x, y)` that aren't walls: right, down, left, up. Not diagonal.",
      "code": "grid = [\n    \"#####\",\n    \"#..##\",\n    \"#...#\",\n    \"#####\",\n]\n\ndef neighbours(x, y):\n    return []\n\nprint(neighbours(1, 1))\n",
      "check": "f = fn(\"neighbours\")\nfor a, w in [((1,1),{(2,1),(1,2)}),((2,2),{(3,2),(1,2),(2,1)}),((3,2),{(2,2)})]:\n    got = call(f, *a)\n    need(isinstance(got, (list, set, tuple)), \"neighbours should return a list.\")\n    need({tuple(p) for p in got} == w and len(got) == len(w), f\"neighbours{a} should be {sorted(w)}, and I got {got}.\")",
      "solution": "grid = [\n    \"#####\",\n    \"#..##\",\n    \"#...#\",\n    \"#####\",\n]\n\ndef neighbours(x, y):\n    found = []\n    for dx, dy in [(1, 0), (0, 1), (-1, 0), (0, -1)]:\n        if grid[y + dy][x + dx] != \"#\":\n            found.append((x + dx, y + dy))\n    return found\n\nprint(neighbours(1, 1))",
      "hints": [
       "Loop over the four moves: `for dx, dy in [(1, 0), (0, 1), (-1, 0), (0, -1)]:`",
       "Remember that y comes first: `grid[y + dy][x + dx]`.",
       "Add the square as a pair, with two brackets: `found.append((x + dx, y + dy))`."
      ]
     },
     {
      "kind": "code",
      "title": "How far is it?",
      "id": "route-2",
      "text": "Write `steps(start, goal)`: the smallest number of moves between two squares, or -1 if there's no way. `neighbours` is ready for you.",
      "code": "grid = [\n    \"#######\",\n    \"#.....#\",\n    \"#.###.#\",\n    \"#.#...#\",\n    \"#...#.#\",\n    \"#####.#\",\n    \"#######\",\n]\n\ndef neighbours(x, y):\n    moves = [(1, 0), (0, 1), (-1, 0), (0, -1)]\n    return [(x + dx, y + dy) for dx, dy in moves if grid[y + dy][x + dx] != \"#\"]\n\ndef steps(start, goal):\n    far = {start: 0}\n    queue = [start]\n    return -1\n\nprint(steps((1, 1), (5, 5)))\n",
      "check": "f = fn(\"steps\")\nfor a, w in [(((1,1),(5,5)),8),(((1,1),(1,1)),0),(((1,1),(2,4)),4),(((3,3),(3,4)),1)]:\n    need(call(f, *a) == w, f\"steps{a} should be {w}, not {call(f, *a)}.\")\nr = run_src(parts(\"neighbours\", \"steps\"), tail=\"grid = ['#####', '#.#.#', '#####']\\nresult = steps((1, 1), (3, 1))\")\nneed(r.error is None and r.ns.get(\"result\") == -1, \"When there's no way through, steps should return -1.\")",
      "solution": "grid = [\n    \"#######\",\n    \"#.....#\",\n    \"#.###.#\",\n    \"#.#...#\",\n    \"#...#.#\",\n    \"#####.#\",\n    \"#######\",\n]\n\ndef neighbours(x, y):\n    moves = [(1, 0), (0, 1), (-1, 0), (0, -1)]\n    return [(x + dx, y + dy) for dx, dy in moves if grid[y + dy][x + dx] != \"#\"]\n\ndef steps(start, goal):\n    far = {start: 0}\n    queue = [start]\n    while queue:\n        here = queue.pop(0)\n        x, y = here\n        for place in neighbours(x, y):\n            if place not in far:\n                far[place] = far[here] + 1\n                queue.append(place)\n    return far.get(goal, -1)\n\nprint(steps((1, 1), (5, 5)))",
      "hints": [
       "Tap **Remind me how this works** and follow the walkthrough. Your places are `(x, y)` pairs.",
       "`neighbours` wants two numbers, but `here` is one pair. Take it apart first: `x, y = here`, then `neighbours(x, y)`.",
       "When the loop ends, `far.get(goal, -1)` gives the answer."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: drive the shortest way",
      "id": "route-3",
      "text": "Now the robot has a map. Find the shortest path, then drive it to the flag. Hugging the wall won't do: it has to use the **fewest moves**.\n\nInstead of how far, remember where you **came from**: `came[place] = here`. Then walk back from the goal to the start, and turn the list round.\n\n`robot.face(dx, dy)` turns the robot to face right (1, 0), down (0, 1), left (-1, 0) or up (0, -1).",
      "world": "#########\n#>......#\n#.#####.#\n#.#...#.#\n#.#.#.#.#\n#...#..G#\n#########",
      "code": "import robot\n\ngrid = [\n    \"#########\",\n    \"#.......#\",\n    \"#.#####.#\",\n    \"#.#...#.#\",\n    \"#.#.#.#.#\",\n    \"#...#...#\",\n    \"#########\",\n]\nstart, goal = (1, 1), (7, 5)\n\ndef neighbours(x, y):\n    moves = [(1, 0), (0, 1), (-1, 0), (0, -1)]\n    return [(x + dx, y + dy) for dx, dy in moves if grid[y + dy][x + dx] != \"#\"]\n\ndef find_path(start, goal):\n    came = {start: None}\n    queue = [start]\n    return [start]\n\npath = find_path(start, goal)\nprint(path)\n",
      "check": "need(world.at_goal, \"The robot isn't at the flag yet.\")\nneed(world.moves == 10, f\"It got there in {world.moves} moves. The shortest way is 10.\")\nf = fn(\"find_path\")\ngot = call(f, (3, 4), (5, 5))\nneed(got is not None and [tuple(p) for p in got] in ([(3,4),(3,3),(4,3),(5,3),(5,4),(5,5)], [(3,3),(4,3),(5,3),(5,4),(5,5)]), f\"find_path((3, 4), (5, 5)) should go over the top in 5 moves. I got {got}.\")",
      "solution": "import robot\n\ngrid = [\n    \"#########\",\n    \"#.......#\",\n    \"#.#####.#\",\n    \"#.#...#.#\",\n    \"#.#.#.#.#\",\n    \"#...#...#\",\n    \"#########\",\n]\nstart, goal = (1, 1), (7, 5)\n\ndef neighbours(x, y):\n    moves = [(1, 0), (0, 1), (-1, 0), (0, -1)]\n    return [(x + dx, y + dy) for dx, dy in moves if grid[y + dy][x + dx] != \"#\"]\n\ndef find_path(start, goal):\n    came = {start: None}\n    queue = [start]\n    while queue:\n        here = queue.pop(0)\n        x, y = here\n        for place in neighbours(x, y):\n            if place not in came:\n                came[place] = here\n                queue.append(place)\n    path = []\n    place = goal\n    while place is not None:\n        path.append(place)\n        place = came[place]\n    path.reverse()\n    return path\n\npath = find_path(start, goal)\nfor a, b in zip(path, path[1:]):\n    robot.face(b[0] - a[0], b[1] - a[1])\n    robot.forward(1)",
      "hints": [
       "Search as before, but store `came[place] = here`.",
       "Walk back: start at the goal, and keep going to `came[place]` until you reach None. Then `.reverse()`.",
       "To drive, go through the path in pairs: `for a, b in zip(path, path[1:]):`. The move is `b[0] - a[0], b[1] - a[1]`."
      ]
     }
    ],
    "flow": [
     "L1",
     1,
     "L2",
     2,
     "L3",
     "L4",
     3
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "A map made of text",
      "text": "A map can be a list of text. Each piece of text is one row. To read a square, pick the row first, then the place in that row: `grid[y][x]`. So **y comes first**, which feels backwards.\n\nTo step in a direction, add a small move to x and y. `(1, 0)` is one to the right, and `(0, 1)` is one down.",
      "walk": "grid = [\"ab\", \"cd\"]\nx, y = 0, 0\nprint(grid[y][x])\nfor dx, dy in [(1, 0), (0, 1)]:\n    print(dx, dy, grid[y + dy][x + dx])",
      "short": "`grid[y][x]`: row first. Neighbours are at `x + dx, y + dy`.",
      "trace": [
       [
        1,
        [
         [
          "grid",
          "['ab', 'cd']"
         ]
        ],
        "",
        "Two rows of two squares."
       ],
       [
        2,
        [
         [
          "grid",
          "['ab', 'cd']"
         ],
         [
          "x",
          "0"
         ],
         [
          "y",
          "0"
         ]
        ],
        "",
        "The top left corner."
       ],
       [
        3,
        [
         [
          "grid",
          "['ab', 'cd']"
         ],
         [
          "x",
          "0"
         ],
         [
          "y",
          "0"
         ]
        ],
        "a\n",
        "Row 0, then place 0."
       ],
       [
        4,
        [
         [
          "grid",
          "['ab', 'cd']"
         ],
         [
          "x",
          "0"
         ],
         [
          "y",
          "0"
         ],
         [
          "dx",
          "1"
         ],
         [
          "dy",
          "0"
         ]
        ],
        "",
        "The next move."
       ],
       [
        5,
        [
         [
          "grid",
          "['ab', 'cd']"
         ],
         [
          "x",
          "0"
         ],
         [
          "y",
          "0"
         ],
         [
          "dx",
          "1"
         ],
         [
          "dy",
          "0"
         ]
        ],
        "1 0 b\n",
        "The square you get to with that move."
       ],
       [
        4,
        [
         [
          "grid",
          "['ab', 'cd']"
         ],
         [
          "x",
          "0"
         ],
         [
          "y",
          "0"
         ],
         [
          "dx",
          "0"
         ],
         [
          "dy",
          "1"
         ]
        ],
        "",
        "The next move."
       ],
       [
        5,
        [
         [
          "grid",
          "['ab', 'cd']"
         ],
         [
          "x",
          "0"
         ],
         [
          "y",
          "0"
         ],
         [
          "dx",
          "0"
         ],
         [
          "dy",
          "1"
         ]
        ],
        "0 1 c\n",
        "The square you get to with that move."
       ],
       [
        4,
        [
         [
          "grid",
          "['ab', 'cd']"
         ],
         [
          "x",
          "0"
         ],
         [
          "y",
          "0"
         ],
         [
          "dx",
          "0"
         ],
         [
          "dy",
          "1"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Spreading like water",
      "text": "Pour water on the start square. After one second it reaches the squares next to it. After two seconds, the ones next to those. The first time water touches the goal, it came by the **shortest** way.\n\nThis is called breadth-first search. Maps in games use this idea. You need two things: a **queue** of squares to spread from, first in, first out, and a memory of how far each square is.\n\nHere the map is just places and what they're joined to.",
      "walk": "near = {\"A\": [\"B\", \"C\"], \"B\": [\"D\"], \"C\": [], \"D\": []}\nfar = {\"A\": 0}\nqueue = [\"A\"]\nwhile queue:\n    here = queue.pop(0)\n    for place in near[here]:\n        if place not in far:\n            far[place] = far[here] + 1\n            queue.append(place)\nprint(far[\"D\"])",
      "short": "Take from the front of the queue, look at the neighbours, add the new ones to the back. The first visit is the shortest.",
      "trace": [
       [
        1,
        [
         [
          "near",
          "{'A': ['B', 'C'], 'B': ['D'], 'C': [], 'D': []}"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "near",
          "{'A': ['B', 'C'], 'B': ['D'], 'C': [], 'D': []}"
         ],
         [
          "far",
          "{'A': 0}"
         ]
        ],
        "",
        "The start is 0 steps away."
       ],
       [
        3,
        [
         [
          "near",
          "{'A': ['B', 'C'], 'B': ['D'], 'C': [], 'D': []}"
         ],
         [
          "far",
          "{'A': 0}"
         ],
         [
          "queue",
          "['A']"
         ]
        ],
        "",
        "Water starts at A."
       ],
       [
        4,
        [
         [
          "near",
          "{'A': ['B', 'C'], 'B': ['D'], 'C': [], 'D': []}"
         ],
         [
          "far",
          "{'A': 0}"
         ],
         [
          "queue",
          "['A']"
         ]
        ],
        "",
        "Any squares left to spread from?"
       ],
       [
        5,
        [
         [
          "near",
          "{'A': ['B', 'C'], 'B': ['D'], 'C': [], 'D': []}"
         ],
         [
          "far",
          "{'A': 0}"
         ],
         [
          "queue",
          "[]"
         ],
         [
          "here",
          "'A'"
         ]
        ],
        "",
        "Take the one that has waited longest."
       ],
       [
        6,
        [
         [
          "near",
          "{'A': ['B', 'C'], 'B': ['D'], 'C': [], 'D': []}"
         ],
         [
          "far",
          "{'A': 0}"
         ],
         [
          "queue",
          "[]"
         ],
         [
          "here",
          "'A'"
         ],
         [
          "place",
          "'B'"
         ]
        ],
        "",
        "Look at each neighbour."
       ],
       [
        7,
        [
         [
          "near",
          "{'A': ['B', 'C'], 'B': ['D'], 'C': [], 'D': []}"
         ],
         [
          "far",
          "{'A': 0}"
         ],
         [
          "queue",
          "[]"
         ],
         [
          "here",
          "'A'"
         ],
         [
          "place",
          "'B'"
         ]
        ],
        "",
        "Is it still dry?"
       ],
       [
        8,
        [
         [
          "near",
          "{'A': ['B', 'C'], 'B': ['D'], 'C': [], 'D': []}"
         ],
         [
          "far",
          "{'A': 0, 'B': 1}"
         ],
         [
          "queue",
          "[]"
         ],
         [
          "here",
          "'A'"
         ],
         [
          "place",
          "'B'"
         ]
        ],
        "",
        "One step further than here."
       ],
       [
        9,
        [
         [
          "near",
          "{'A': ['B', 'C'], 'B': ['D'], 'C': [], 'D': []}"
         ],
         [
          "far",
          "{'A': 0, 'B': 1}"
         ],
         [
          "queue",
          "['B']"
         ],
         [
          "here",
          "'A'"
         ],
         [
          "place",
          "'B'"
         ]
        ],
        "",
        "Join the back of the queue."
       ],
       [
        6,
        [
         [
          "near",
          "{'A': ['B', 'C'], 'B': ['D'], 'C': [], 'D': []}"
         ],
         [
          "far",
          "{'A': 0, 'B': 1}"
         ],
         [
          "queue",
          "['B']"
         ],
         [
          "here",
          "'A'"
         ],
         [
          "place",
          "'C'"
         ]
        ],
        "",
        "Look at each neighbour."
       ],
       [
        7,
        [
         [
          "near",
          "{'A': ['B', 'C'], 'B': ['D'], 'C': [], 'D': []}"
         ],
         [
          "far",
          "{'A': 0, 'B': 1}"
         ],
         [
          "queue",
          "['B']"
         ],
         [
          "here",
          "'A'"
         ],
         [
          "place",
          "'C'"
         ]
        ],
        "",
        "Is it still dry?"
       ],
       [
        8,
        [
         [
          "near",
          "{'A': ['B', 'C'], 'B': ['D'], 'C': [], 'D': []}"
         ],
         [
          "far",
          "{'A': 0, 'B': 1, 'C': 1}"
         ],
         [
          "queue",
          "['B']"
         ],
         [
          "here",
          "'A'"
         ],
         [
          "place",
          "'C'"
         ]
        ],
        "",
        "One step further than here."
       ],
       [
        9,
        [
         [
          "near",
          "{'A': ['B', 'C'], 'B': ['D'], 'C': [], 'D': []}"
         ],
         [
          "far",
          "{'A': 0, 'B': 1, 'C': 1}"
         ],
         [
          "queue",
          "['B', 'C']"
         ],
         [
          "here",
          "'A'"
         ],
         [
          "place",
          "'C'"
         ]
        ],
        "",
        "Join the back of the queue."
       ],
       [
        6,
        [
         [
          "near",
          "{'A': ['B', 'C'], 'B': ['D'], 'C': [], 'D': []}"
         ],
         [
          "far",
          "{'A': 0, 'B': 1, 'C': 1}"
         ],
         [
          "queue",
          "['B', 'C']"
         ],
         [
          "here",
          "'A'"
         ],
         [
          "place",
          "'C'"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ],
       [
        4,
        [
         [
          "near",
          "{'A': ['B', 'C'], 'B': ['D'], 'C': [], 'D': []}"
         ],
         [
          "far",
          "{'A': 0, 'B': 1, 'C': 1}"
         ],
         [
          "queue",
          "['B', 'C']"
         ],
         [
          "here",
          "'A'"
         ],
         [
          "place",
          "'C'"
         ]
        ],
        "",
        "Any squares left to spread from?"
       ],
       [
        5,
        [
         [
          "near",
          "{'A': ['B', 'C'], 'B': ['D'], 'C': [], 'D': []}"
         ],
         [
          "far",
          "{'A': 0, 'B': 1, 'C': 1}"
         ],
         [
          "queue",
          "['C']"
         ],
         [
          "here",
          "'B'"
         ],
         [
          "place",
          "'C'"
         ]
        ],
        "",
        "Take the one that has waited longest."
       ],
       [
        6,
        [
         [
          "near",
          "{'A': ['B', 'C'], 'B': ['D'], 'C': [], 'D': []}"
         ],
         [
          "far",
          "{'A': 0, 'B': 1, 'C': 1}"
         ],
         [
          "queue",
          "['C']"
         ],
         [
          "here",
          "'B'"
         ],
         [
          "place",
          "'D'"
         ]
        ],
        "",
        "Look at each neighbour."
       ],
       [
        7,
        [
         [
          "near",
          "{'A': ['B', 'C'], 'B': ['D'], 'C': [], 'D': []}"
         ],
         [
          "far",
          "{'A': 0, 'B': 1, 'C': 1}"
         ],
         [
          "queue",
          "['C']"
         ],
         [
          "here",
          "'B'"
         ],
         [
          "place",
          "'D'"
         ]
        ],
        "",
        "Is it still dry?"
       ],
       [
        8,
        [
         [
          "near",
          "{'A': ['B', 'C'], 'B': ['D'], 'C': [], 'D': []}"
         ],
         [
          "far",
          "{'A': 0, 'B': 1, 'C': 1, 'D': 2}"
         ],
         [
          "queue",
          "['C']"
         ],
         [
          "here",
          "'B'"
         ],
         [
          "place",
          "'D'"
         ]
        ],
        "",
        "One step further than here."
       ],
       [
        9,
        [
         [
          "near",
          "{'A': ['B', 'C'], 'B': ['D'], 'C': [], 'D': []}"
         ],
         [
          "far",
          "{'A': 0, 'B': 1, 'C': 1, 'D': 2}"
         ],
         [
          "queue",
          "['C', 'D']"
         ],
         [
          "here",
          "'B'"
         ],
         [
          "place",
          "'D'"
         ]
        ],
        "",
        "Join the back of the queue."
       ],
       [
        6,
        [
         [
          "near",
          "{'A': ['B', 'C'], 'B': ['D'], 'C': [], 'D': []}"
         ],
         [
          "far",
          "{'A': 0, 'B': 1, 'C': 1, 'D': 2}"
         ],
         [
          "queue",
          "['C', 'D']"
         ],
         [
          "here",
          "'B'"
         ],
         [
          "place",
          "'D'"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ],
       [
        4,
        [
         [
          "near",
          "{'A': ['B', 'C'], 'B': ['D'], 'C': [], 'D': []}"
         ],
         [
          "far",
          "{'A': 0, 'B': 1, 'C': 1, 'D': 2}"
         ],
         [
          "queue",
          "['C', 'D']"
         ],
         [
          "here",
          "'B'"
         ],
         [
          "place",
          "'D'"
         ]
        ],
        "",
        "Any squares left to spread from?"
       ],
       [
        5,
        [
         [
          "near",
          "{'A': ['B', 'C'], 'B': ['D'], 'C': [], 'D': []}"
         ],
         [
          "far",
          "{'A': 0, 'B': 1, 'C': 1, 'D': 2}"
         ],
         [
          "queue",
          "['D']"
         ],
         [
          "here",
          "'C'"
         ],
         [
          "place",
          "'D'"
         ]
        ],
        "",
        "Take the one that has waited longest."
       ],
       [
        6,
        [
         [
          "near",
          "{'A': ['B', 'C'], 'B': ['D'], 'C': [], 'D': []}"
         ],
         [
          "far",
          "{'A': 0, 'B': 1, 'C': 1, 'D': 2}"
         ],
         [
          "queue",
          "['D']"
         ],
         [
          "here",
          "'C'"
         ],
         [
          "place",
          "'D'"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ],
       [
        4,
        [
         [
          "near",
          "{'A': ['B', 'C'], 'B': ['D'], 'C': [], 'D': []}"
         ],
         [
          "far",
          "{'A': 0, 'B': 1, 'C': 1, 'D': 2}"
         ],
         [
          "queue",
          "['D']"
         ],
         [
          "here",
          "'C'"
         ],
         [
          "place",
          "'D'"
         ]
        ],
        "",
        "Any squares left to spread from?"
       ],
       [
        5,
        [
         [
          "near",
          "{'A': ['B', 'C'], 'B': ['D'], 'C': [], 'D': []}"
         ],
         [
          "far",
          "{'A': 0, 'B': 1, 'C': 1, 'D': 2}"
         ],
         [
          "queue",
          "[]"
         ],
         [
          "here",
          "'D'"
         ],
         [
          "place",
          "'D'"
         ]
        ],
        "",
        "Take the one that has waited longest."
       ],
       [
        6,
        [
         [
          "near",
          "{'A': ['B', 'C'], 'B': ['D'], 'C': [], 'D': []}"
         ],
         [
          "far",
          "{'A': 0, 'B': 1, 'C': 1, 'D': 2}"
         ],
         [
          "queue",
          "[]"
         ],
         [
          "here",
          "'D'"
         ],
         [
          "place",
          "'D'"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ],
       [
        4,
        [
         [
          "near",
          "{'A': ['B', 'C'], 'B': ['D'], 'C': [], 'D': []}"
         ],
         [
          "far",
          "{'A': 0, 'B': 1, 'C': 1, 'D': 2}"
         ],
         [
          "queue",
          "[]"
         ],
         [
          "here",
          "'D'"
         ],
         [
          "place",
          "'D'"
         ]
        ],
        "",
        "Not true any more, so this loop ends."
       ],
       [
        10,
        [
         [
          "near",
          "{'A': ['B', 'C'], 'B': ['D'], 'C': [], 'D': []}"
         ],
         [
          "far",
          "{'A': 0, 'B': 1, 'C': 1, 'D': 2}"
         ],
         [
          "queue",
          "[]"
         ],
         [
          "here",
          "'D'"
         ],
         [
          "place",
          "'D'"
         ]
        ],
        "2\n",
        "The shortest way to D takes 2 steps."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Leave a trail",
      "text": "In the story, Hansel and Gretel drop stones to find their way home. A search can do it too: for each new place, write down where you **came from**.\n\nAt the goal, follow the notes back to the start. That gives you the path back to front, so turn it round.",
      "walk": "came = {\"home\": None, \"wood\": \"home\", \"hut\": \"wood\"}\npath = []\nplace = \"hut\"\nwhile place is not None:\n    path.append(place)\n    place = came[place]\npath.reverse()\nprint(path)",
      "short": "Store where you came from, walk back from the goal, then reverse.",
      "trace": [
       [
        1,
        [
         [
          "came",
          "{'home': None, 'wood': 'home', 'hut': 'wood'}"
         ]
        ],
        "",
        "The notes. We came to the hut from the wood. Home is the start, so nothing is before it."
       ],
       [
        2,
        [
         [
          "came",
          "{'home': None, 'wood': 'home', 'hut': 'wood'}"
         ],
         [
          "path",
          "[]"
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "came",
          "{'home': None, 'wood': 'home', 'hut': 'wood'}"
         ],
         [
          "path",
          "[]"
         ],
         [
          "place",
          "'hut'"
         ]
        ],
        "",
        "Start at the goal."
       ],
       [
        4,
        [
         [
          "came",
          "{'home': None, 'wood': 'home', 'hut': 'wood'}"
         ],
         [
          "path",
          "[]"
         ],
         [
          "place",
          "'hut'"
         ]
        ],
        "",
        "Is there still somewhere to go back to?"
       ],
       [
        5,
        [
         [
          "came",
          "{'home': None, 'wood': 'home', 'hut': 'wood'}"
         ],
         [
          "path",
          "['hut']"
         ],
         [
          "place",
          "'hut'"
         ]
        ],
        "",
        "Put this place on the path."
       ],
       [
        6,
        [
         [
          "came",
          "{'home': None, 'wood': 'home', 'hut': 'wood'}"
         ],
         [
          "path",
          "['hut']"
         ],
         [
          "place",
          "'wood'"
         ]
        ],
        "",
        "Step back to where we came from."
       ],
       [
        4,
        [
         [
          "came",
          "{'home': None, 'wood': 'home', 'hut': 'wood'}"
         ],
         [
          "path",
          "['hut']"
         ],
         [
          "place",
          "'wood'"
         ]
        ],
        "",
        "Is there still somewhere to go back to?"
       ],
       [
        5,
        [
         [
          "came",
          "{'home': None, 'wood': 'home', 'hut': 'wood'}"
         ],
         [
          "path",
          "['hut', 'wood']"
         ],
         [
          "place",
          "'wood'"
         ]
        ],
        "",
        "Put this place on the path."
       ],
       [
        6,
        [
         [
          "came",
          "{'home': None, 'wood': 'home', 'hut': 'wood'}"
         ],
         [
          "path",
          "['hut', 'wood']"
         ],
         [
          "place",
          "'home'"
         ]
        ],
        "",
        "Step back to where we came from."
       ],
       [
        4,
        [
         [
          "came",
          "{'home': None, 'wood': 'home', 'hut': 'wood'}"
         ],
         [
          "path",
          "['hut', 'wood']"
         ],
         [
          "place",
          "'home'"
         ]
        ],
        "",
        "Is there still somewhere to go back to?"
       ],
       [
        5,
        [
         [
          "came",
          "{'home': None, 'wood': 'home', 'hut': 'wood'}"
         ],
         [
          "path",
          "['hut', 'wood', 'home']"
         ],
         [
          "place",
          "'home'"
         ]
        ],
        "",
        "Put this place on the path."
       ],
       [
        6,
        [
         [
          "came",
          "{'home': None, 'wood': 'home', 'hut': 'wood'}"
         ],
         [
          "path",
          "['hut', 'wood', 'home']"
         ],
         [
          "place",
          "None"
         ]
        ],
        "",
        "Step back to where we came from."
       ],
       [
        4,
        [
         [
          "came",
          "{'home': None, 'wood': 'home', 'hut': 'wood'}"
         ],
         [
          "path",
          "['hut', 'wood', 'home']"
         ],
         [
          "place",
          "None"
         ]
        ],
        "",
        "Not true any more, so this loop ends."
       ],
       [
        7,
        [
         [
          "came",
          "{'home': None, 'wood': 'home', 'hut': 'wood'}"
         ],
         [
          "path",
          "['home', 'wood', 'hut']"
         ],
         [
          "place",
          "None"
         ]
        ],
        "",
        "Turn it round, so it goes from start to goal."
       ],
       [
        8,
        [
         [
          "came",
          "{'home': None, 'wood': 'home', 'hut': 'wood'}"
         ],
         [
          "path",
          "['home', 'wood', 'hut']"
         ],
         [
          "place",
          "None"
         ]
        ],
        "['home', 'wood', 'hut']\n",
        ""
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "From places to moves",
      "text": "A path is a list of places. A robot needs **moves**. A move is the difference between one place and the next: take the old x from the new x, and the same for y.\n\n`path[1:]` is the path without its first place. Zip the two together and you get each place with the one after it.",
      "walk": "path = [(1, 1), (2, 1), (2, 2)]\nfor a, b in zip(path, path[1:]):\n    dx = b[0] - a[0]\n    dy = b[1] - a[1]\n    print(dx, dy)",
      "short": "`for a, b in zip(path, path[1:]):` gives each place and the next. The move is b minus a.",
      "trace": [
       [
        1,
        [
         [
          "path",
          "[(1, 1), (2, 1), (2, 2)]"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "path",
          "[(1, 1), (2, 1), (2, 2)]"
         ],
         [
          "a",
          "(1, 1)"
         ],
         [
          "b",
          "(2, 1)"
         ]
        ],
        "",
        "a is a place, b is the next one."
       ],
       [
        3,
        [
         [
          "path",
          "[(1, 1), (2, 1), (2, 2)]"
         ],
         [
          "a",
          "(1, 1)"
         ],
         [
          "b",
          "(2, 1)"
         ],
         [
          "dx",
          "1"
         ]
        ],
        "",
        "How far across?"
       ],
       [
        4,
        [
         [
          "path",
          "[(1, 1), (2, 1), (2, 2)]"
         ],
         [
          "a",
          "(1, 1)"
         ],
         [
          "b",
          "(2, 1)"
         ],
         [
          "dx",
          "1"
         ],
         [
          "dy",
          "0"
         ]
        ],
        "",
        "How far down?"
       ],
       [
        5,
        [
         [
          "path",
          "[(1, 1), (2, 1), (2, 2)]"
         ],
         [
          "a",
          "(1, 1)"
         ],
         [
          "b",
          "(2, 1)"
         ],
         [
          "dx",
          "1"
         ],
         [
          "dy",
          "0"
         ]
        ],
        "1 0\n",
        "One to the right."
       ],
       [
        2,
        [
         [
          "path",
          "[(1, 1), (2, 1), (2, 2)]"
         ],
         [
          "a",
          "(2, 1)"
         ],
         [
          "b",
          "(2, 2)"
         ],
         [
          "dx",
          "1"
         ],
         [
          "dy",
          "0"
         ]
        ],
        "",
        "a is a place, b is the next one."
       ],
       [
        3,
        [
         [
          "path",
          "[(1, 1), (2, 1), (2, 2)]"
         ],
         [
          "a",
          "(2, 1)"
         ],
         [
          "b",
          "(2, 2)"
         ],
         [
          "dx",
          "0"
         ],
         [
          "dy",
          "0"
         ]
        ],
        "",
        "How far across?"
       ],
       [
        4,
        [
         [
          "path",
          "[(1, 1), (2, 1), (2, 2)]"
         ],
         [
          "a",
          "(2, 1)"
         ],
         [
          "b",
          "(2, 2)"
         ],
         [
          "dx",
          "0"
         ],
         [
          "dy",
          "1"
         ]
        ],
        "",
        "How far down?"
       ],
       [
        5,
        [
         [
          "path",
          "[(1, 1), (2, 1), (2, 2)]"
         ],
         [
          "a",
          "(2, 1)"
         ],
         [
          "b",
          "(2, 2)"
         ],
         [
          "dx",
          "0"
         ],
         [
          "dy",
          "1"
         ]
        ],
        "0 1\n",
        "One down."
       ],
       [
        2,
        [
         [
          "path",
          "[(1, 1), (2, 1), (2, 2)]"
         ],
         [
          "a",
          "(2, 1)"
         ],
         [
          "b",
          "(2, 2)"
         ],
         [
          "dx",
          "0"
         ],
         [
          "dy",
          "1"
         ]
        ],
        "",
        "Three places have only two moves between them."
       ]
      ]
     }
    ]
   },
   {
    "id": "generators",
    "title": "Generators",
    "glyph": "yield",
    "blurb": "Make values one at a time",
    "steps": [
     {
      "kind": "predict",
      "title": "A fresh start",
      "id": "generators-1",
      "text": "",
      "code": "def g():\n    yield 1\n    yield 2\n\nfor n in g():\n    print(n, end=\" \")\nfor n in g():\n    print(n, end=\" \")\n",
      "options": [
       "1 2",
       "1 2 1 2",
       "1 1 2 2",
       "Error"
      ],
      "why": "Each call to `g()` makes a new generator, so the second loop starts from 1 again.",
      "answer": 1
     },
     {
      "kind": "code",
      "title": "A countdown",
      "id": "generators-2",
      "text": "Write a generator `countdown(n)` that yields n, n - 1, and so on down to 1.",
      "code": "def countdown(n):\n    yield n\n\nfor i in countdown(3):\n    print(i)\n",
      "check": "f = fn(\"countdown\")\ng = call(f, 4)\nneed(hasattr(g, \"__next__\"), \"countdown should use yield, not return.\")\nneed(take(g, 50) == [4, 3, 2, 1], \"countdown(4) should give 4, 3, 2, 1.\")\nneed(take(call(f, 0), 50) == [], \"countdown(0) should give nothing.\")",
      "solution": "def countdown(n):\n    while n > 0:\n        yield n\n        n -= 1\n\nfor i in countdown(3):\n    print(i)",
      "hints": [
       "Put the `yield` in a `while` loop."
      ]
     },
     {
      "kind": "code",
      "title": "Never-ending patrol",
      "id": "generators-3",
      "text": "A generator can go on for ever, because it only makes the next value when asked. Write `patrol(stops)` that goes through the list again and again, without end.\n\nThe loop below takes only 7.",
      "code": "def patrol(stops):\n    for s in stops:\n        yield s\n\nroute = patrol([\"door\", \"window\", \"stairs\"])\nfor i in range(7):\n    print(next(route))\n",
      "check": "got = take(call(fn(\"patrol\"), [\"a\", \"b\"]), 7)\nneed(got == [\"a\", \"b\", \"a\", \"b\", \"a\", \"b\", \"a\"], f\"patrol(['a', 'b']) should go a, b, a, b, and never stop. I got {got}.\")\nneed(len(lines) == 7, \"Print 7 stops.\")",
      "solution": "def patrol(stops):\n    while True:\n        for s in stops:\n            yield s\n\nroute = patrol([\"door\", \"window\", \"stairs\"])\nfor i in range(7):\n    print(next(route))",
      "hints": [
       "What kind of loop never ends? Put the `for` inside it."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: a data pipeline",
      "id": "generators-4",
      "text": "Join generators like pipes, and data flows through one value at a time. Real sensor code works like this.\n\n- `clean(readings)` yields only the readings that aren't -1\n- `changes(readings)` yields the difference between each reading and the one before it\n\nSo `changes(clean([10, 12, -1, 9]))` gives 2, then -3. Both must work with endless input too.",
      "code": "def clean(readings):\n    for r in readings:\n        yield r\n\ndef changes(readings):\n    for r in readings:\n        yield r\n\nfor c in changes(clean([10, 12, -1, 9])):\n    print(c)\n",
      "check": "c, d = fn(\"clean\"), fn(\"changes\")\nneed(take(call(c, [5, -1, -1, 6]), 50) == [5, 6], \"clean([5, -1, -1, 6]) should give 5 and 6.\")\ngot = take(call(d, [10, 12, 9]), 50)\nneed(got == [2, -3], f\"changes([10, 12, 9]) should give 2 and -3. I got {got}.\")\nneed(take(call(d, [0, 5]), 50) == [5], \"changes([0, 5]) should give 5. A reading of 0 is still a reading.\")\nneed(take(call(d, []), 50) == [], \"changes([]) should give nothing.\")\ndef forever():\n    n = 0\n    while True:\n        yield n\n        n += 2\ng = d(c(forever()))\nneed(hasattr(g, \"__next__\"), \"Use yield in both functions, so that nothing waits for the whole list.\")\nneed(take(g, 5) == [2, 2, 2, 2, 2], \"With endless input, it should still give one change at a time.\")",
      "solution": "def clean(readings):\n    for r in readings:\n        if r != -1:\n            yield r\n\ndef changes(readings):\n    last = None\n    for r in readings:\n        if last is not None:\n            yield r - last\n        last = r\n\nfor c in changes(clean([10, 12, -1, 9])):\n    print(c)",
      "hints": [
       "In `changes`, remember the last reading in a variable that starts as `None`.",
       "Yield only when there is a last one. Then update it."
      ]
     }
    ],
    "flow": [
     "L1",
     "L2",
     1,
     2,
     3,
     "L3",
     4
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "A function that pauses",
      "text": "A normal function returns once and is finished. A function with `yield` hands over a value and then **pauses**. When you ask for the next value, it wakes up exactly where it stopped, with all its variables still there.\n\nThink of a vending machine: it doesn't throw out all the snacks at once. You get one each time you press.",
      "walk": "def count_up():\n    n = 1\n    while True:\n        yield n\n        n += 1\n\nmachine = count_up()\na = next(machine)\nb = next(machine)\nprint(a, b)",
      "short": "`yield` hands over a value and pauses. `next(g)` asks for one, and a `for` loop asks until there are no more.",
      "trace": [
       [
        1,
        [],
        "",
        ""
       ],
       [
        7,
        [
         [
          "machine",
          "generator, paused"
         ]
        ],
        "",
        "Calling it doesn't run it. It gives you the machine."
       ],
       [
        8,
        [
         [
          "machine",
          "generator, paused"
         ]
        ],
        "",
        "Press the button once."
       ],
       [
        2,
        [
         [
          "in",
          "count_up"
         ],
         [
          "n",
          "1"
         ]
        ],
        "",
        "The function starts only now, on the first next()."
       ],
       [
        3,
        [
         [
          "in",
          "count_up"
         ],
         [
          "n",
          "1"
         ]
        ],
        "",
        "For ever? That's fine, because it pauses."
       ],
       [
        4,
        [
         [
          "in",
          "count_up"
         ],
         [
          "n",
          "1"
         ],
         [
          "gives back",
          "1"
         ]
        ],
        "",
        "Hand over n and pause here."
       ],
       [
        8,
        [
         [
          "machine",
          "generator, paused"
         ],
         [
          "a",
          "1"
         ]
        ],
        "",
        "The function has paused. Its first value landed in a."
       ],
       [
        9,
        [
         [
          "machine",
          "generator, paused"
         ],
         [
          "a",
          "1"
         ]
        ],
        "",
        "Press it again."
       ],
       [
        5,
        [
         [
          "in",
          "count_up"
         ],
         [
          "n",
          "2"
         ]
        ],
        "",
        "Woken up. It carries on after the yield, and n is still there."
       ],
       [
        3,
        [
         [
          "in",
          "count_up"
         ],
         [
          "n",
          "2"
         ]
        ],
        "",
        "For ever? That's fine, because it pauses."
       ],
       [
        4,
        [
         [
          "in",
          "count_up"
         ],
         [
          "n",
          "2"
         ],
         [
          "gives back",
          "2"
         ]
        ],
        "",
        "Hand over n and pause here."
       ],
       [
        9,
        [
         [
          "machine",
          "generator, paused"
         ],
         [
          "a",
          "1"
         ],
         [
          "b",
          "2"
         ]
        ],
        "",
        "The second value landed in b."
       ],
       [
        10,
        [
         [
          "machine",
          "generator, paused"
         ],
         [
          "a",
          "1"
         ],
         [
          "b",
          "2"
         ]
        ],
        "1 2\n",
        ""
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "A loop asks for you",
      "text": "You don't have to press the button yourself. A `for` loop keeps asking for the next value, and stops when the function has nothing more to yield.\n\nCall the function again and you get a **new** machine, which starts from the beginning.",
      "walk": "def lunch():\n    yield \"soup\"\n    yield \"cake\"\n\nfor food in lunch():\n    print(food)\nprint(\"full\")",
      "short": "`for x in g():` takes every value. Calling `g()` again starts afresh.",
      "trace": [
       [
        1,
        [],
        "",
        ""
       ],
       [
        5,
        [],
        "",
        "Ask for the first value."
       ],
       [
        2,
        [
         [
          "in",
          "lunch"
         ],
         [
          "gives back",
          "'soup'"
         ]
        ],
        "",
        "Hand over the first value and pause."
       ],
       [
        5,
        [
         [
          "food",
          "'soup'"
         ]
        ],
        "",
        "It paused, and its value landed in food."
       ],
       [
        6,
        [
         [
          "food",
          "'soup'"
         ]
        ],
        "soup\n",
        "Use it, like an item from a list."
       ],
       [
        5,
        [
         [
          "food",
          "'soup'"
         ]
        ],
        "",
        "Ask for the next one."
       ],
       [
        3,
        [
         [
          "in",
          "lunch"
         ],
         [
          "gives back",
          "'cake'"
         ]
        ],
        "",
        "Woken up. Hand over the second and pause."
       ],
       [
        5,
        [
         [
          "food",
          "'cake'"
         ]
        ],
        "",
        "The second value landed in food."
       ],
       [
        6,
        [
         [
          "food",
          "'cake'"
         ]
        ],
        "cake\n",
        "Use it, like an item from a list."
       ],
       [
        5,
        [
         [
          "food",
          "'cake'"
         ]
        ],
        "",
        "Ask again. The function has reached its end, so the loop stops."
       ],
       [
        7,
        [
         [
          "food",
          "'cake'"
         ]
        ],
        "full\n",
        "Then the program goes on."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Remember the last one",
      "text": "To compare each thing with the one before, keep the last one in a variable. At the start there's no last one, so use `None`, which means \"nothing yet\".\n\nAsk with `is not None`, not just `if last`. The number 0 counts as \"no\" in an `if`, but it's a real reading.",
      "walk": "last = None\nfor n in [4, 0, 3]:\n    if last is not None:\n        print(last, \"then\", n)\n    last = n",
      "short": "Start with `last = None`, and update it at the end of each round.",
      "trace": [
       [
        1,
        [
         [
          "last",
          "None"
         ]
        ],
        "",
        "Nothing yet."
       ],
       [
        2,
        [
         [
          "last",
          "None"
         ],
         [
          "n",
          "4"
         ]
        ],
        "",
        "Take the next one."
       ],
       [
        3,
        [
         [
          "last",
          "None"
         ],
         [
          "n",
          "4"
         ]
        ],
        "",
        "Is there one before it?"
       ],
       [
        5,
        [
         [
          "last",
          "4"
         ],
         [
          "n",
          "4"
         ]
        ],
        "",
        "Now this one becomes the last one."
       ],
       [
        2,
        [
         [
          "last",
          "4"
         ],
         [
          "n",
          "0"
         ]
        ],
        "",
        "Take the next one."
       ],
       [
        3,
        [
         [
          "last",
          "4"
         ],
         [
          "n",
          "0"
         ]
        ],
        "",
        "Is there one before it?"
       ],
       [
        4,
        [
         [
          "last",
          "4"
         ],
         [
          "n",
          "0"
         ]
        ],
        "4 then 0\n",
        "Yes, so use both."
       ],
       [
        5,
        [
         [
          "last",
          "0"
         ],
         [
          "n",
          "0"
         ]
        ],
        "",
        "Now this one becomes the last one."
       ],
       [
        2,
        [
         [
          "last",
          "0"
         ],
         [
          "n",
          "3"
         ]
        ],
        "",
        "Take the next one."
       ],
       [
        3,
        [
         [
          "last",
          "0"
         ],
         [
          "n",
          "3"
         ]
        ],
        "",
        "Is there one before it?"
       ],
       [
        4,
        [
         [
          "last",
          "0"
         ],
         [
          "n",
          "3"
         ]
        ],
        "0 then 3\n",
        "Yes, so use both."
       ],
       [
        5,
        [
         [
          "last",
          "3"
         ],
         [
          "n",
          "3"
         ]
        ],
        "",
        "Now this one becomes the last one."
       ],
       [
        2,
        [
         [
          "last",
          "3"
         ],
         [
          "n",
          "3"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ]
      ]
     }
    ]
   },
   {
    "id": "decorators",
    "title": "Decorators",
    "glyph": "@logged",
    "blurb": "Wrap extra powers round a function",
    "steps": [
     {
      "kind": "predict",
      "title": "A function that remembers",
      "id": "decorators-1",
      "text": "",
      "code": "def add(n):\n    def inner(x):\n        return x + n\n    return inner\n\nplus3 = add(3)\nprint(plus3(10))\n",
      "options": [
       "10",
       "13",
       "3",
       "Error"
      ],
      "why": "`add(3)` gives back a new function that remembers `n` is 3.",
      "answer": 1
     },
     {
      "kind": "code",
      "title": "A menu of functions",
      "id": "decorators-2",
      "text": "Put functions in a dictionary and you can choose one by name. Finish `calculate(a, sign, b)` for `+`, `-` and `*`, using the dictionary and no `if`.",
      "code": "def add(a, b):\n    return a + b\n\ntools = {\"+\": add}\n\ndef calculate(a, sign, b):\n    return tools[\"+\"](a, b)\n\nprint(calculate(6, \"+\", 2))\n",
      "check": "f = fn(\"calculate\")\nfor a, w in [((6,\"+\",2),8),((6,\"-\",2),4),((6,\"*\",2),12),((7,\"-\",9),-2),((5,\"*\",5),25)]:\n    need(call(f, *a) == w, f\"calculate{a} should be {w}, not {call(f, *a)}.\")\nneed(not has(\"If\", \"IfExp\", \"Match\"), \"It works. Now do it without any if.\")",
      "solution": "def add(a, b):\n    return a + b\n\ndef subtract(a, b):\n    return a - b\n\ndef times(a, b):\n    return a * b\n\ntools = {\"+\": add, \"-\": subtract, \"*\": times}\n\ndef calculate(a, sign, b):\n    return tools[sign](a, b)\n\nprint(calculate(6, \"+\", 2))",
      "hints": [
       "Write `subtract` and `times`, and add them to `tools`. No brackets after their names.",
       "`tools[sign]` is the function you want. Then call it."
      ]
     },
     {
      "kind": "code",
      "title": "Your first decorator",
      "id": "decorators-3",
      "text": "Write `logged` so that every call prints `calling` and the function's name first. Every function knows its own name: `func.__name__`.\n\n`*args` means \"any number of inputs\". It lets the wrapper work for every function.",
      "code": "def logged(func):\n    def wrapper(*args):\n        return func(*args)\n    return wrapper\n\n@logged\ndef drive(distance):\n    return distance * 2\n\nprint(drive(5))\n",
      "check": "need(lines == [\"calling drive\", \"10\"], f\"I want calling drive, then 10. You printed: {' / '.join(lines)}\")\nL = fn(\"logged\")\ndef spin(a, b): return a - b\nw = call(L, spin)\nsaid = shown(w, 9, 4)\nneed(said.strip() == \"calling spin\", f\"I wrapped another function, called spin. It should print calling spin, and it printed: {said.strip() or 'nothing'}\")\nneed(call(w, 9, 4) == 5, \"The wrapped function should still give back its answer.\")",
      "solution": "def logged(func):\n    def wrapper(*args):\n        print(\"calling\", func.__name__)\n        return func(*args)\n    return wrapper\n\n@logged\ndef drive(distance):\n    return distance * 2\n\nprint(drive(5))",
      "hints": [
       "Add one `print` inside `wrapper`, before the function runs."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: try again",
      "id": "decorators-4",
      "text": "Sensors fail sometimes. Write a decorator `retry` that runs a function up to 3 times. If it raises an error, try again. If the third try fails too, return `None`.\n\n`read_sensor` is only pretending. `raise` makes an error on purpose, and `global tries` lets it change the `tries` outside. You don't need to change it.",
      "code": "def retry(func):\n    def wrapper(*args):\n        return func(*args)\n    return wrapper\n\ntries = 0\n\n@retry\ndef read_sensor():\n    global tries\n    tries += 1\n    if tries < 3:\n        raise ValueError(\"no signal\")\n    return 42\n\nprint(read_sensor())\n",
      "check": "R = fn(\"retry\")\ndef bad_until(n):\n    log = []\n    def f(x):\n        log.append(x)\n        if len(log) < n: raise ValueError(\"no signal\")\n        return x * 10\n    return f, log\nf, log = bad_until(1); need(call(call(R, f), 4) == 40 and len(log) == 1, \"When the first try works, it should run once and give the answer.\")\nf, log = bad_until(3); need(call(call(R, f), 4) == 40 and len(log) == 3, \"When it fails twice and then works, it should give the answer from the third try.\")\nf, log = bad_until(9); need(call(call(R, f), 4) is None, \"When it always fails, it should return None.\")\nneed(len(log) == 3, f\"It should stop after 3 tries, not {len(log)}.\")\nneed(42 in numbers(out), \"Your own program should print 42 at the end.\")",
      "solution": "def retry(func):\n    def wrapper(*args):\n        for attempt in range(3):\n            try:\n                return func(*args)\n            except Exception:\n                print(\"trying again\")\n        return None\n    return wrapper\n\ntries = 0\n\n@retry\ndef read_sensor():\n    global tries\n    tries += 1\n    if tries < 3:\n        raise ValueError(\"no signal\")\n    return 42\n\nprint(read_sensor())",
      "hints": [
       "Inside `wrapper`, loop 3 times with `try` and `except`.",
       "`return func(*args)` inside the `try` leaves the loop as soon as it works."
      ]
     }
    ],
    "flow": [
     "L1",
     "L2",
     1,
     2,
     "L3",
     "L4",
     3,
     "L5",
     4
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "Functions are things too",
      "text": "A function is a value, like a number or a list. You can store it in another variable, put it in a dictionary, or hand it to another function. The trick is to leave out the brackets: `beep` is the function itself, and `beep()` runs it.",
      "walk": "def beep():\n    print(\"beep\")\n\ndef twice(action):\n    action()\n    action()\n\ntwice(beep)",
      "short": "`f` is the function, `f()` runs it. You can pass functions around like any value.",
      "trace": [
       [
        1,
        [],
        "",
        ""
       ],
       [
        4,
        [],
        "",
        "action will be whatever function we hand over."
       ],
       [
        8,
        [],
        "",
        "No brackets after beep: we hand over the function, we don't run it."
       ],
       [
        5,
        [
         [
          "in",
          "twice"
         ],
         [
          "action",
          "the function beep"
         ]
        ],
        "",
        "Run the function we were given."
       ],
       [
        2,
        [
         [
          "in",
          "beep"
         ]
        ],
        "beep\n",
        "beep runs, because twice called it."
       ],
       [
        6,
        [
         [
          "in",
          "twice"
         ],
         [
          "action",
          "the function beep"
         ]
        ],
        "",
        "And again."
       ],
       [
        2,
        [
         [
          "in",
          "beep"
         ]
        ],
        "beep\n",
        "beep runs, because twice called it."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "A function that makes functions",
      "text": "A function can build another function inside itself and hand it back. The new function remembers the values from when it was made.\n\nIt's like a stamp shop: you say which word you want, and get a stamp that prints that word every time.",
      "walk": "def make_stamp(word):\n    def stamp(times):\n        return word * times\n    return stamp\n\nhey = make_stamp(\"hey \")\nprint(hey(2))\nprint(hey(3))",
      "short": "A function can return a function. It remembers the values it was made with.",
      "trace": [
       [
        1,
        [],
        "",
        "The shop."
       ],
       [
        6,
        [],
        "",
        ""
       ],
       [
        2,
        [
         [
          "in",
          "make_stamp"
         ],
         [
          "word",
          "'hey '"
         ]
        ],
        "",
        "Build a new function. It can see word."
       ],
       [
        4,
        [
         [
          "in",
          "make_stamp"
         ],
         [
          "word",
          "'hey '"
         ],
         [
          "gives back",
          "the function stamp"
         ]
        ],
        "",
        "Hand over the function itself: no brackets."
       ],
       [
        6,
        [
         [
          "hey",
          "the function stamp"
         ]
        ],
        "",
        "hey is now a function that remembers its word."
       ],
       [
        7,
        [
         [
          "hey",
          "the function stamp"
         ]
        ],
        "",
        "Use the stamp."
       ],
       [
        3,
        [
         [
          "in",
          "stamp"
         ],
         [
          "times",
          "2"
         ],
         [
          "word",
          "'hey '"
         ],
         [
          "gives back",
          "'hey hey '"
         ]
        ],
        "",
        "It still knows word, though make_stamp finished long ago."
       ],
       [
        7,
        [
         [
          "hey",
          "the function stamp"
         ]
        ],
        "hey hey \n",
        "Back on this line, now that the function has finished."
       ],
       [
        8,
        [
         [
          "hey",
          "the function stamp"
         ]
        ],
        "",
        "And again."
       ],
       [
        3,
        [
         [
          "in",
          "stamp"
         ],
         [
          "times",
          "3"
         ],
         [
          "word",
          "'hey '"
         ],
         [
          "gives back",
          "'hey hey hey '"
         ]
        ],
        "",
        "It still knows word, though make_stamp finished long ago."
       ],
       [
        8,
        [
         [
          "hey",
          "the function stamp"
         ]
        ],
        "hey hey hey \n",
        "Back on this line, now that the function has finished."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Wrapping a function",
      "text": "Imagine gift wrap. The present inside is the same, but something is added round it. A decorator takes a function and gives back a new one that does something extra, then runs the old one.\n\n`@loud` above a function is a short way to write `greet = loud(greet)`.",
      "walk": "def loud(func):\n    def wrapper(name):\n        answer = func(name)\n        return answer.upper()\n    return wrapper\n\n@loud\ndef greet(name):\n    return \"hi \" + name\n\nprint(greet(\"ash\"))",
      "short": "A decorator is a function that takes a function and returns a better one. `@name` above a `def` uses it.",
      "trace": [
       [
        1,
        [],
        "",
        "loud takes a function and gives back a new one."
       ],
       [
        7,
        [],
        "",
        "There's a decorator here, so Python looks at the function below."
       ],
       [
        8,
        [],
        "",
        "The normal greet."
       ],
       [
        7,
        [],
        "",
        "Now it hands greet to loud."
       ],
       [
        2,
        [
         [
          "in",
          "loud"
         ],
         [
          "func",
          "the function greet"
         ]
        ],
        "",
        "Make the wrapping. It will run in place of the old function."
       ],
       [
        5,
        [
         [
          "in",
          "loud"
         ],
         [
          "func",
          "the function greet"
         ],
         [
          "gives back",
          "the function wrapper"
         ]
        ],
        "",
        "Hand back the new function."
       ],
       [
        8,
        [
         [
          "greet",
          "the function wrapper"
         ]
        ],
        "",
        "What came back is now called greet."
       ],
       [
        11,
        [
         [
          "greet",
          "the function wrapper"
         ]
        ],
        "",
        "This now calls wrapper, not the old greet."
       ],
       [
        3,
        [
         [
          "in",
          "wrapper"
         ],
         [
          "name",
          "'ash'"
         ],
         [
          "func",
          "the function greet"
         ]
        ],
        "",
        "Run the old function that's inside."
       ],
       [
        9,
        [
         [
          "in",
          "greet"
         ],
         [
          "name",
          "'ash'"
         ],
         [
          "gives back",
          "'hi ash'"
         ]
        ],
        "",
        "The old greet does its normal job."
       ],
       [
        3,
        [
         [
          "in",
          "wrapper"
         ],
         [
          "name",
          "'ash'"
         ],
         [
          "answer",
          "'hi ash'"
         ],
         [
          "func",
          "the function greet"
         ]
        ],
        "",
        "Back on this line, now that the function has finished."
       ],
       [
        4,
        [
         [
          "in",
          "wrapper"
         ],
         [
          "name",
          "'ash'"
         ],
         [
          "answer",
          "'hi ash'"
         ],
         [
          "func",
          "the function greet"
         ],
         [
          "gives back",
          "'HI ASH'"
         ]
        ],
        "",
        "Add something extra: make the answer loud."
       ],
       [
        11,
        [
         [
          "greet",
          "the function wrapper"
         ]
        ],
        "HI ASH\n",
        "Back on this line, now that the function has finished."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Any number of inputs",
      "text": "A wrapper should fit every function, whether it takes one input or five. A star does that.\n\nIn a `def`, `*args` packs all the inputs into one bag. In a call, the star unpacks the bag again.",
      "walk": "def pack(*args):\n    print(len(args), args)\n\ndef add(a, b):\n    return a + b\n\npack(\"map\", \"rope\")\nbag = (2, 3)\nprint(add(*bag))",
      "short": "`def f(*args)` packs. `f(*args)` unpacks.",
      "trace": [
       [
        1,
        [],
        "",
        ""
       ],
       [
        4,
        [],
        "",
        ""
       ],
       [
        7,
        [],
        "",
        "Two inputs go in."
       ],
       [
        2,
        [
         [
          "in",
          "pack"
         ],
         [
          "args",
          "('map', 'rope')"
         ]
        ],
        "2 ('map', 'rope')\n",
        "They're together in one bag called args."
       ],
       [
        8,
        [
         [
          "bag",
          "(2, 3)"
         ]
        ],
        "",
        "A bag with two numbers."
       ],
       [
        9,
        [
         [
          "bag",
          "(2, 3)"
         ]
        ],
        "",
        "Unpack it: 2 goes to a, and 3 goes to b."
       ],
       [
        5,
        [
         [
          "in",
          "add"
         ],
         [
          "a",
          "2"
         ],
         [
          "b",
          "3"
         ],
         [
          "gives back",
          "5"
         ]
        ],
        "",
        "add gets two normal inputs."
       ],
       [
        9,
        [
         [
          "bag",
          "(2, 3)"
         ]
        ],
        "5\n",
        "Back on this line, now that the function has finished."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "A wrapper that catches errors",
      "text": "Good gift wrap also protects what's inside. With `try` in a wrapper, you decide what happens when the function inside fails. The function itself doesn't change.",
      "walk": "def safe(func):\n    def wrapper(*args):\n        try:\n            return func(*args)\n        except Exception:\n            return \"failed\"\n    return wrapper\n\n@safe\ndef share(a, b):\n    return a / b\n\nprint(share(6, 2))\nprint(share(6, 0))",
      "short": "Put the call in `try` inside the wrapper, and every function you wrap is safe.",
      "trace": [
       [
        1,
        [],
        "",
        ""
       ],
       [
        9,
        [],
        "",
        ""
       ],
       [
        10,
        [],
        "",
        ""
       ],
       [
        9,
        [],
        "",
        ""
       ],
       [
        2,
        [
         [
          "in",
          "safe"
         ],
         [
          "func",
          "the function share"
         ]
        ],
        "",
        "Make a wrapper that takes any inputs."
       ],
       [
        7,
        [
         [
          "in",
          "safe"
         ],
         [
          "func",
          "the function share"
         ],
         [
          "gives back",
          "the function wrapper"
         ]
        ],
        "",
        ""
       ],
       [
        10,
        [
         [
          "share",
          "the function wrapper"
         ]
        ],
        "",
        ""
       ],
       [
        13,
        [
         [
          "share",
          "the function wrapper"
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
          "wrapper"
         ],
         [
          "args",
          "(6, 2)"
         ],
         [
          "func",
          "the function share"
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
          "wrapper"
         ],
         [
          "args",
          "(6, 2)"
         ],
         [
          "func",
          "the function share"
         ]
        ],
        "",
        "Unpack them again for the real function."
       ],
       [
        11,
        [
         [
          "in",
          "share"
         ],
         [
          "a",
          "6"
         ],
         [
          "b",
          "2"
         ],
         [
          "gives back",
          "3.0"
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
          "wrapper"
         ],
         [
          "args",
          "(6, 2)"
         ],
         [
          "func",
          "the function share"
         ],
         [
          "gives back",
          "3.0"
         ]
        ],
        "",
        "Back on this line, now that the function has finished."
       ],
       [
        13,
        [
         [
          "share",
          "the function wrapper"
         ]
        ],
        "3.0\n",
        "Back on this line, now that the function has finished."
       ],
       [
        14,
        [
         [
          "share",
          "the function wrapper"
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
          "wrapper"
         ],
         [
          "args",
          "(6, 0)"
         ],
         [
          "func",
          "the function share"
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
          "wrapper"
         ],
         [
          "args",
          "(6, 0)"
         ],
         [
          "func",
          "the function share"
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
          "share"
         ],
         [
          "a",
          "6"
         ],
         [
          "b",
          "0"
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
          "wrapper"
         ],
         [
          "args",
          "(6, 0)"
         ],
         [
          "func",
          "the function share"
         ]
        ],
        "",
        "Any kind of error lands here."
       ],
       [
        6,
        [
         [
          "in",
          "wrapper"
         ],
         [
          "args",
          "(6, 0)"
         ],
         [
          "func",
          "the function share"
         ],
         [
          "gives back",
          "'failed'"
         ]
        ],
        "",
        "Give a calm answer instead of crashing."
       ],
       [
        14,
        [
         [
          "share",
          "the function wrapper"
         ]
        ],
        "failed\n",
        "Back on this line, now that the function has finished."
       ]
      ]
     }
    ]
   },
   {
    "id": "design",
    "title": "Class design",
    "glyph": "def __str__",
    "blurb": "Classes that fit together well",
    "steps": [
     {
      "kind": "code",
      "title": "Print it nicely",
      "id": "design-1",
      "text": "Give `Robot` a `__str__` so that `print(r)` shows `Ash (80%)`.",
      "code": "class Robot:\n    def __init__(self, name, battery):\n        self.name = name\n        self.battery = battery\n\nr = Robot(\"Ash\", 80)\nprint(r)\n",
      "check": "bit = call(fn(\"Robot\"), \"Bit\", 5)\nneed(\"__str__\" in vars(type(bit)), \"Add a method called __str__ to Robot.\")\ngot = call(bit.__str__)\nneed(got is not None, \"__str__ must return the text, not print it.\")\nneed(got == \"Bit (5%)\", f\"For a robot called Bit with battery 5, I want Bit (5%). I got {got}\")",
      "solution": "class Robot:\n    def __init__(self, name, battery):\n        self.name = name\n        self.battery = battery\n\n    def __str__(self):\n        return f\"{self.name} ({self.battery}%)\"\n\nr = Robot(\"Ash\", 80)\nprint(r)",
      "hints": [
       "`def __str__(self):` must **return** the text, not print it."
      ]
     },
     {
      "kind": "code",
      "title": "A robot has motors",
      "id": "design-2",
      "text": "`Robot` should have two `Motor` objects, called `left` and `right`. Write `drive(power)`, which sets both, and `turn(power)`, which sets left to `power` and right to `-power`.",
      "code": "class Motor:\n    def __init__(self):\n        self.power = 0\n\nclass Robot:\n    pass\n\nr = Robot()\n",
      "check": "r = call(fn(\"Robot\"))\nM = fn(\"Motor\")\nneed(isinstance(getattr(r, \"left\", None), M) and isinstance(getattr(r, \"right\", None), M), \"In __init__, give the robot self.left and self.right. Each one is a Motor().\")\nneed(r.left is not r.right, \"left and right are the same motor. Make two.\")\ncall(r.drive, 60)\nneed((r.left.power, r.right.power) == (60, 60), \"After drive(60), both motors should have power 60.\")\ncall(r.turn, 30)\nneed((r.left.power, r.right.power) == (30, -30), \"After turn(30), left should be 30 and right -30.\")",
      "solution": "class Motor:\n    def __init__(self):\n        self.power = 0\n\nclass Robot:\n    def __init__(self):\n        self.left = Motor()\n        self.right = Motor()\n\n    def drive(self, power):\n        self.left.power = power\n        self.right.power = power\n\n    def turn(self, power):\n        self.left.power = power\n        self.right.power = -power\n\nr = Robot()\nr.drive(60)\nprint(r.left.power, r.right.power)",
      "hints": [
       "`self.left = Motor()` goes in Robot's `__init__`."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: a backpack",
      "id": "design-3",
      "text": "Write a class `Backpack`:\n\n- `Backpack(limit)` starts empty\n- `add(item)` puts something in. If it's full, it raises `ValueError`\n- `len(pack)` gives how many things are inside\n- `\"rope\" in pack` works. The special method is `__contains__(self, item)`\n- `print(pack)` shows the items with commas, like `rope, lamp`",
      "code": "class Backpack:\n    def __init__(self, limit):\n        self.limit = limit\n\npack = Backpack(2)\n",
      "check": "B = fn(\"Backpack\")\np = call(B, 2)\nneed(hasattr(p, \"add\"), \"Backpack needs an add method.\")\nneed(call(len, p) == 0, \"A new backpack should have len 0.\")\ncall(p.add, \"rope\"); call(p.add, \"lamp\")\nneed(call(len, p) == 2, \"After adding two things, len should be 2.\")\nneed(\"__contains__\" in dir(p) and \"rope\" in p and \"map\" not in p, '\"rope\" in pack should be True once it is inside, and \"map\" in pack False.')\nneed(call(str, p) == \"rope, lamp\", f\"print should show rope, lamp. I got {call(str, p)}\")\ntry:\n    p.add(\"map\")\n    full = False\nexcept ValueError:\n    full = True\nneed(full, \"Adding a third thing to a backpack for 2 should raise ValueError.\")\nneed(len(p) == 2, \"When it's full, the new thing shouldn't go in.\")\nq = call(B, 5)\nneed(len(q) == 0, \"A second backpack should start empty. Is the list shared?\")",
      "solution": "class Backpack:\n    def __init__(self, limit):\n        self.limit = limit\n        self.items = []\n\n    def add(self, item):\n        if len(self.items) >= self.limit:\n            raise ValueError(\"the backpack is full\")\n        self.items.append(item)\n\n    def __len__(self):\n        return len(self.items)\n\n    def __contains__(self, item):\n        return item in self.items\n\n    def __str__(self):\n        return \", \".join(self.items)\n\npack = Backpack(2)\npack.add(\"rope\")\npack.add(\"lamp\")\nprint(pack)",
      "hints": [
       "Keep the items in `self.items = []`, made inside `__init__`.",
       "`__len__` returns `len(self.items)`. `__str__` returns `\", \".join(self.items)`."
      ]
     }
    ],
    "flow": [
     "L1",
     1,
     "L2",
     2,
     "L3",
     "L4",
     3
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "Teach objects to behave",
      "text": "Print an object and you see something like `<Robot object at 0x3f2a>`. Python has special methods, with two underscores on each side, that say how your objects should behave.\n\n- `__str__`: what `print()` shows\n- `__eq__`: what `==` means\n- `__add__`: what `+` means\n- `__len__`: what `len()` gives\n\n**Do these topics first:** Classes.",
      "walk": "class Point:\n    def __init__(self, x, y):\n        self.x, self.y = x, y\n\n    def __add__(self, other):\n        return Point(self.x + other.x, self.y + other.y)\n\n    def __str__(self):\n        return f\"({self.x}, {self.y})\"\n\na = Point(1, 2)\nb = Point(3, 0)\nc = a + b\nprint(c)",
      "short": "Special methods like `__str__` and `__add__` plug your class into print, +, == and the rest of Python.",
      "trace": [
       [
        1,
        [],
        "",
        "Python reads the blueprint."
       ],
       [
        2,
        [
         [
          "in",
          "class Point"
         ],
         [
          "__name__",
          "'__main__'"
         ]
        ],
        "",
        "It learns how to set up a Point."
       ],
       [
        5,
        [
         [
          "in",
          "class Point"
         ],
         [
          "__name__",
          "'__main__'"
         ]
        ],
        "",
        "It learns what plus means."
       ],
       [
        8,
        [
         [
          "in",
          "class Point"
         ],
         [
          "__name__",
          "'__main__'"
         ]
        ],
        "",
        "It learns how to turn a Point into text."
       ],
       [
        11,
        [],
        "",
        "Make a Point."
       ],
       [
        3,
        [
         [
          "in",
          "__init__"
         ],
         [
          "self",
          "Point(x=1, y=2)"
         ],
         [
          "x",
          "1"
         ],
         [
          "y",
          "2"
         ]
        ],
        "",
        "Store both numbers in this Point."
       ],
       [
        11,
        [
         [
          "a",
          "Point(x=1, y=2)"
         ]
        ],
        "",
        "Back on this line, now that the function has finished."
       ],
       [
        12,
        [
         [
          "a",
          "Point(x=1, y=2)"
         ]
        ],
        "",
        "And another."
       ],
       [
        3,
        [
         [
          "in",
          "__init__"
         ],
         [
          "self",
          "Point(x=3, y=0)"
         ],
         [
          "x",
          "3"
         ],
         [
          "y",
          "0"
         ]
        ],
        "",
        "Store both numbers in this Point."
       ],
       [
        12,
        [
         [
          "a",
          "Point(x=1, y=2)"
         ],
         [
          "b",
          "Point(x=3, y=0)"
         ]
        ],
        "",
        "Back on this line, now that the function has finished."
       ],
       [
        13,
        [
         [
          "a",
          "Point(x=1, y=2)"
         ],
         [
          "b",
          "Point(x=3, y=0)"
         ]
        ],
        "",
        "Python sees + and calls a's `__add__`, with b as other."
       ],
       [
        6,
        [
         [
          "in",
          "__add__"
         ],
         [
          "self",
          "Point(x=1, y=2)"
         ],
         [
          "other",
          "Point(x=3, y=0)"
         ]
        ],
        "",
        "Plus makes a new Point from the two old ones."
       ],
       [
        3,
        [
         [
          "in",
          "__init__"
         ],
         [
          "self",
          "Point(x=4, y=2)"
         ],
         [
          "x",
          "4"
         ],
         [
          "y",
          "2"
         ]
        ],
        "",
        "Store both numbers in this Point."
       ],
       [
        6,
        [
         [
          "in",
          "__add__"
         ],
         [
          "self",
          "Point(x=1, y=2)"
         ],
         [
          "other",
          "Point(x=3, y=0)"
         ],
         [
          "gives back",
          "Point(x=4, y=2)"
         ]
        ],
        "",
        "Back on this line, now that the function has finished."
       ],
       [
        13,
        [
         [
          "a",
          "Point(x=1, y=2)"
         ],
         [
          "b",
          "Point(x=3, y=0)"
         ],
         [
          "c",
          "Point(x=4, y=2)"
         ]
        ],
        "",
        "Back on this line, now that the function has finished."
       ],
       [
        14,
        [
         [
          "a",
          "Point(x=1, y=2)"
         ],
         [
          "b",
          "Point(x=3, y=0)"
         ],
         [
          "c",
          "Point(x=4, y=2)"
         ]
        ],
        "",
        "Python calls `__str__` to find out what to show."
       ],
       [
        9,
        [
         [
          "in",
          "__str__"
         ],
         [
          "self",
          "Point(x=4, y=2)"
         ],
         [
          "gives back",
          "'(4, 2)'"
         ]
        ],
        "",
        "print asked for text, so make it."
       ],
       [
        14,
        [
         [
          "a",
          "Point(x=1, y=2)"
         ],
         [
          "b",
          "Point(x=3, y=0)"
         ],
         [
          "c",
          "Point(x=4, y=2)"
         ]
        ],
        "(4, 2)\n",
        "Back on this line, now that the function has finished."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Has a, or is a?",
      "text": "There are two ways to build on other classes.\n\n- A digger **is a** robot. Use inheritance: `class Digger(Robot):`\n- A robot **has a** motor. Put one object inside another: `self.motor = Motor()`\n\nWhen you're not sure, choose \"has a\". It's easier to swap parts, just like on a real robot.",
      "walk": "class Motor:\n    def __init__(self):\n        self.power = 0\n\nclass Robot:\n    def __init__(self):\n        self.left = Motor()\n        self.right = Motor()\n\n    def spin(self):\n        self.left.power = 50\n        self.right.power = -50\n\nr = Robot()\nr.spin()\nprint(r.left.power, r.right.power)",
      "short": "\"Is a\" means inheritance. \"Has a\" means one object inside another.",
      "trace": [
       [
        1,
        [],
        "",
        "A small class with one job."
       ],
       [
        2,
        [
         [
          "in",
          "class Motor"
         ],
         [
          "__name__",
          "'__main__'"
         ]
        ],
        "",
        "It learns how to set up a motor."
       ],
       [
        5,
        [],
        "",
        "A bigger class that uses the small one."
       ],
       [
        6,
        [
         [
          "in",
          "class Robot"
         ],
         [
          "__name__",
          "'__main__'"
         ]
        ],
        "",
        "It learns how to set up a robot."
       ],
       [
        10,
        [
         [
          "in",
          "class Robot"
         ],
         [
          "__name__",
          "'__main__'"
         ]
        ],
        "",
        "It learns how to spin."
       ],
       [
        14,
        [],
        "",
        "Building a robot builds its two motors too."
       ],
       [
        7,
        [
         [
          "in",
          "__init__"
         ],
         [
          "self",
          "Robot()"
         ]
        ],
        "",
        "This robot has a motor on its left."
       ],
       [
        3,
        [
         [
          "in",
          "__init__"
         ],
         [
          "self",
          "Motor(power=0)"
         ]
        ],
        "",
        "A new motor stands still."
       ],
       [
        7,
        [
         [
          "in",
          "__init__"
         ],
         [
          "self",
          "Robot(left=Motor(power=0))"
         ]
        ],
        "",
        "Back on this line, now that the function has finished."
       ],
       [
        8,
        [
         [
          "in",
          "__init__"
         ],
         [
          "self",
          "Robot(left=Motor(power=0))"
         ]
        ],
        "",
        "And its own second one on the right."
       ],
       [
        3,
        [
         [
          "in",
          "__init__"
         ],
         [
          "self",
          "Motor(power=0)"
         ]
        ],
        "",
        "A new motor stands still."
       ],
       [
        8,
        [
         [
          "in",
          "__init__"
         ],
         [
          "self",
          "Robot(left=Motor(power=0), right=Motor(power=0))"
         ]
        ],
        "",
        "Back on this line, now that the function has finished."
       ],
       [
        14,
        [
         [
          "r",
          "Robot(left=Motor(power=0), right=Motor(power=0))"
         ]
        ],
        "",
        "Back on this line, now that the function has finished."
       ],
       [
        15,
        [
         [
          "r",
          "Robot(left=Motor(power=0), right=Motor(power=0))"
         ]
        ],
        "",
        "Tell the robot. It tells its motors."
       ],
       [
        11,
        [
         [
          "in",
          "spin"
         ],
         [
          "self",
          "Robot(left=Motor(power=50), right=Motor(power=0))"
         ]
        ],
        "",
        "One motor forward."
       ],
       [
        12,
        [
         [
          "in",
          "spin"
         ],
         [
          "self",
          "Robot(left=Motor(power=50), right=Motor(power=-50))"
         ]
        ],
        "",
        "The other one back."
       ],
       [
        15,
        [
         [
          "r",
          "Robot(left=Motor(power=50), right=Motor(power=-50))"
         ]
        ],
        "",
        "Back on this line, now that the function has finished."
       ],
       [
        16,
        [
         [
          "r",
          "Robot(left=Motor(power=50), right=Motor(power=-50))"
         ]
        ],
        "50 -50\n",
        "Go through the robot to reach each motor."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Say no with raise",
      "text": "What should happen if someone sets a speed of 9000? If your class quietly accepts it, the bug shows up much later, somewhere else. `raise` stops at once and says what's wrong, right where it happened.",
      "walk": "def set_speed(speed):\n    if speed > 100:\n        raise ValueError(\"speed is too high\")\n    print(\"speed is\", speed)\n\ntry:\n    set_speed(40)\n    set_speed(9000)\nexcept ValueError as problem:\n    print(\"No:\", problem)",
      "short": "`raise ValueError(\"what's wrong\")` refuses a bad value. The caller can catch it with `except`.",
      "trace": [
       [
        1,
        [],
        "",
        ""
       ],
       [
        6,
        [],
        "",
        ""
       ],
       [
        7,
        [],
        "",
        "A sensible speed."
       ],
       [
        2,
        [
         [
          "in",
          "set_speed"
         ],
         [
          "speed",
          "40"
         ]
        ],
        "",
        "Is this value allowed?"
       ],
       [
        4,
        [
         [
          "in",
          "set_speed"
         ],
         [
          "speed",
          "40"
         ]
        ],
        "speed is 40\n",
        "It's fine, so carry on."
       ],
       [
        8,
        [],
        "",
        "A silly one."
       ],
       [
        2,
        [
         [
          "in",
          "set_speed"
         ],
         [
          "speed",
          "9000"
         ]
        ],
        "",
        "Is this value allowed?"
       ],
       [
        3,
        [
         [
          "in",
          "set_speed"
         ],
         [
          "speed",
          "9000"
         ]
        ],
        "",
        "No. Stop here and send an error to whoever called."
       ],
       [
        9,
        [
         [
          "problem",
          "ValueError('speed is too high')"
         ]
        ],
        "",
        "The error lands here. problem holds the message."
       ],
       [
        10,
        [],
        "No: speed is too high\n",
        "Show what went wrong."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "len and in for your own things",
      "text": "You know `len(list)` and `\"x\" in list`. Your own objects can answer them too. Each one calls a special method:\n\n- `len(club)` calls `__len__`, which returns a number\n- `9 in club` calls `__contains__`, which returns True or False",
      "walk": "class Club:\n    def __len__(self):\n        return 3\n\n    def __contains__(self, age):\n        return 8 <= age <= 10\n\nclub = Club()\nprint(len(club))\nprint(9 in club, 15 in club)",
      "short": "`__len__` answers `len()`. `__contains__` answers `in`.",
      "trace": [
       [
        1,
        [],
        "",
        "A club for ages 8 to 10."
       ],
       [
        2,
        [
         [
          "in",
          "class Club"
         ],
         [
          "__name__",
          "'__main__'"
         ]
        ],
        "",
        "It learns what len() gives."
       ],
       [
        5,
        [
         [
          "in",
          "class Club"
         ],
         [
          "__name__",
          "'__main__'"
         ]
        ],
        "",
        "It learns what `in` means."
       ],
       [
        8,
        [
         [
          "club",
          "Club()"
         ]
        ],
        "",
        "Build it."
       ],
       [
        9,
        [
         [
          "club",
          "Club()"
         ]
        ],
        "",
        "Python calls `__len__`."
       ],
       [
        3,
        [
         [
          "in",
          "__len__"
         ],
         [
          "self",
          "Club()"
         ],
         [
          "gives back",
          "3"
         ]
        ],
        "",
        "Three ages: 8, 9 and 10."
       ],
       [
        9,
        [
         [
          "club",
          "Club()"
         ]
        ],
        "3\n",
        "Back on this line, now that the function has finished."
       ],
       [
        10,
        [
         [
          "club",
          "Club()"
         ]
        ],
        "",
        "Python calls `__contains__` once for each `in`."
       ],
       [
        6,
        [
         [
          "in",
          "__contains__"
         ],
         [
          "self",
          "Club()"
         ],
         [
          "age",
          "9"
         ],
         [
          "gives back",
          "True"
         ]
        ],
        "",
        "Is this age between 8 and 10?"
       ],
       [
        6,
        [
         [
          "in",
          "__contains__"
         ],
         [
          "self",
          "Club()"
         ],
         [
          "age",
          "15"
         ],
         [
          "gives back",
          "False"
         ]
        ],
        "",
        "Is this age between 8 and 10?"
       ],
       [
        10,
        [
         [
          "club",
          "Club()"
         ]
        ],
        "True False\n",
        "Back on this line, now that the function has finished."
       ]
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "solve",
  "title": "Problem solving",
  "blurb": "Harder puzzles, and the tricks that crack them. These are the ideas behind coding competitions. The first lesson of each topic says what to do before it.",
  "topics": [
   {
    "id": "speed",
    "title": "How fast is it?",
    "glyph": "n * n",
    "blurb": "Make slow programs fast",
    "steps": [
     {
      "kind": "predict",
      "title": "Twice as much",
      "id": "speed-1",
      "text": "",
      "code": "def jobs(n):\n    count = 0\n    for a in range(n):\n        for b in range(n):\n            count += 1\n    return count\n\nprint(jobs(20) // jobs(10))\n",
      "options": [
       "2",
       "4",
       "10",
       "20"
      ],
      "why": "20 × 20 is 400 and 10 × 10 is 100. Twice as many things makes four times as much work.",
      "answer": 1
     },
     {
      "kind": "code",
      "title": "First repeat",
      "id": "speed-2",
      "text": "A robot scans tags as they go past. Write `first_repeat(tags)`: the first tag that it has **already seen**, or `None` if there's no repeat.\n\nThis version is right, but slow: `tags[:i]` copies the list, and `in` walks through it. I'll try 20,000 tags, and I want the answer in under a second.",
      "code": "def first_repeat(tags):\n    for i in range(len(tags)):\n        if tags[i] in tags[:i]:\n            return tags[i]\n    return None\n\nprint(first_repeat([4, 7, 1, 7, 4]))\n",
      "check": "f = fn(\"first_repeat\")\nfor a, w in [([4,7,1,7,4],7),([1,2,3],None),([],None),([\"a\",\"a\"],\"a\"),([5,3,3,5],3)]:\n    need(call(f, a) == w, f\"first_repeat({a}) should be {w}, not {call(f, a)}.\")\ngot = fast(f, list(range(20000)) + [19999])\nneed(got == 19999, f\"With 20,001 tags I expected 19999 and got {got}.\")",
      "solution": "def first_repeat(tags):\n    seen = set()\n    for tag in tags:\n        if tag in seen:\n            return tag\n        seen.add(tag)\n    return None\n\nprint(first_repeat([4, 7, 1, 7, 4]))",
      "hints": [
       "Keep a set called `seen`. For each tag: is it in the set? If not, add it."
      ]
     },
     {
      "kind": "code",
      "title": "Many questions",
      "id": "speed-3",
      "text": "Write `answer(trips, questions)`. Each question is a pair `(a, b)`, and its answer is the sum of `trips[a:b]`. Return a list with all the answers.\n\nI'll ask 20,000 questions about 20,000 trips.",
      "code": "def answer(trips, questions):\n    result = []\n    for a, b in questions:\n        result.append(sum(trips[a:b]))\n    return result\n\nprint(answer([5, 2, 4, 3], [(1, 3), (0, 4)]))\n",
      "check": "f = fn(\"answer\")\nfor a, w in [(([5,2,4,3],[(1,3),(0,4)]),[6,14]),(([1],[(0,0),(0,1)]),[0,1]),(([],[]),[]),(([-2,7,1],[(0,2)]),[5])]:\n    need(list(call(f, *a)) == w, f\"answer{a} should be {w}, not {call(f, *a)}.\")\ntrips = [i % 9 + 1 for i in range(20000)]\nask = [(i % 100, 20000 - i % 70) for i in range(20000)]\ngot = fast(f, trips, ask)\nneed(list(got[:50]) == [sum(trips[a:b]) for a, b in ask[:50]], \"It's fast, but some answers are wrong on a long list.\")",
      "solution": "def answer(trips, questions):\n    totals = [0]\n    for t in trips:\n        totals.append(totals[-1] + t)\n    return [totals[b] - totals[a] for a, b in questions]\n\nprint(answer([5, 2, 4, 3], [(1, 3), (0, 4)]))",
      "hints": [
       "Make the `totals` list once, **before** the loop over the questions.",
       "Then each answer is `totals[b] - totals[a]`."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: the perfect pair",
      "id": "speed-4",
      "text": "Write `pair(nums, target)`. Find two numbers that add up to `target` and return their positions as `(i, j)`, smaller position first. If there's no such pair, return `None`. You can't use the same position twice.\n\n`pair([8, 3, 11, 6], 9)` is `(1, 3)`, because 3 + 6 is 9. When I test it there's never more than one right pair.\n\nTrying every pair is n × n work. I'll use 10,000 numbers.",
      "code": "def pair(nums, target):\n    for i in range(len(nums)):\n        for j in range(i + 1, len(nums)):\n            if nums[i] + nums[j] == target:\n                return (i, j)\n    return None\n\nprint(pair([8, 3, 11, 6], 9))\n",
      "check": "f = fn(\"pair\")\nfor a, w in [(([8,3,11,6],9),(1,3)),(([4,1,9],8),None),(([4,4],8),(0,1)),(([],5),None),(([-3,10,5],2),(0,2)),(([5,2],10),None)]:\n    got = call(f, *a)\n    need((None if got is None else tuple(got)) == w, f\"pair{a} should be {w}, not {got}.\")\ngot = fast(f, list(range(0, 20000, 2)), 39994)\nneed(got is not None and tuple(got) == (9998, 9999), f\"In a list of 10,000 numbers I expected (9998, 9999) and got {got}.\")",
      "solution": "def pair(nums, target):\n    where = {}\n    for j, n in enumerate(nums):\n        if target - n in where:\n            return (where[target - n], j)\n        where[n] = j\n    return None\n\nprint(pair([8, 3, 11, 6], 9))",
      "hints": [
       "When you look at a number, you already know which partner it needs: `target - number`.",
       "Keep a dictionary of the numbers you've passed: number to position. Is the partner in there?"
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
      "title": "Count the work",
      "text": "Two programs can give the same answer, and one can be a thousand times slower. You don't need a stopwatch to see it. Count how many times the inside of the loop runs.\n\nOne loop over n things does n jobs. A loop **inside** a loop does n jobs, n times: that's n times n. With 10 things it's 100 jobs. With 10,000 things it's a hundred million, and you'll be waiting.\n\n**Do these topics first:** Functions, Dictionaries, and Sets and tuples.",
      "walk": "n = 3\njobs = 0\nfor a in range(n):\n    for b in range(n):\n        jobs += 1\nprint(n, jobs)",
      "short": "One loop: n jobs. A loop in a loop: n × n jobs. That's fine for 100 things and terrible for 100,000.",
      "trace": [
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
         ],
         [
          "jobs",
          "0"
         ]
        ],
        "",
        "We'll count every time the inside runs."
       ],
       [
        3,
        [
         [
          "n",
          "3"
         ],
         [
          "jobs",
          "0"
         ],
         [
          "a",
          "0"
         ]
        ],
        "",
        "The outer loop goes round 3 times."
       ],
       [
        4,
        [
         [
          "n",
          "3"
         ],
         [
          "jobs",
          "0"
         ],
         [
          "a",
          "0"
         ],
         [
          "b",
          "0"
         ]
        ],
        "",
        "The inner loop starts again each time."
       ],
       [
        5,
        [
         [
          "n",
          "3"
         ],
         [
          "jobs",
          "1"
         ],
         [
          "a",
          "0"
         ],
         [
          "b",
          "0"
         ]
        ],
        "",
        "One more job done."
       ],
       [
        4,
        [
         [
          "n",
          "3"
         ],
         [
          "jobs",
          "1"
         ],
         [
          "a",
          "0"
         ],
         [
          "b",
          "1"
         ]
        ],
        "",
        "The inner loop starts again each time."
       ],
       [
        5,
        [
         [
          "n",
          "3"
         ],
         [
          "jobs",
          "2"
         ],
         [
          "a",
          "0"
         ],
         [
          "b",
          "1"
         ]
        ],
        "",
        "One more job done."
       ],
       [
        4,
        [
         [
          "n",
          "3"
         ],
         [
          "jobs",
          "2"
         ],
         [
          "a",
          "0"
         ],
         [
          "b",
          "2"
         ]
        ],
        "",
        "The inner loop starts again each time."
       ],
       [
        5,
        [
         [
          "n",
          "3"
         ],
         [
          "jobs",
          "3"
         ],
         [
          "a",
          "0"
         ],
         [
          "b",
          "2"
         ]
        ],
        "",
        "One more job done."
       ],
       [
        4,
        [
         [
          "n",
          "3"
         ],
         [
          "jobs",
          "3"
         ],
         [
          "a",
          "0"
         ],
         [
          "b",
          "2"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ],
       [
        3,
        [
         [
          "n",
          "3"
         ],
         [
          "jobs",
          "3"
         ],
         [
          "a",
          "1"
         ],
         [
          "b",
          "2"
         ]
        ],
        "",
        "The outer loop goes round 3 times."
       ],
       [
        4,
        [
         [
          "n",
          "3"
         ],
         [
          "jobs",
          "3"
         ],
         [
          "a",
          "1"
         ],
         [
          "b",
          "0"
         ]
        ],
        "",
        "The inner loop starts again each time."
       ],
       [
        5,
        [
         [
          "n",
          "3"
         ],
         [
          "jobs",
          "4"
         ],
         [
          "a",
          "1"
         ],
         [
          "b",
          "0"
         ]
        ],
        "",
        "One more job done."
       ],
       [
        4,
        [
         [
          "n",
          "3"
         ],
         [
          "jobs",
          "4"
         ],
         [
          "a",
          "1"
         ],
         [
          "b",
          "1"
         ]
        ],
        "",
        "The inner loop starts again each time."
       ],
       [
        5,
        [
         [
          "n",
          "3"
         ],
         [
          "jobs",
          "5"
         ],
         [
          "a",
          "1"
         ],
         [
          "b",
          "1"
         ]
        ],
        "",
        "One more job done."
       ],
       [
        4,
        [
         [
          "n",
          "3"
         ],
         [
          "jobs",
          "5"
         ],
         [
          "a",
          "1"
         ],
         [
          "b",
          "2"
         ]
        ],
        "",
        "The inner loop starts again each time."
       ],
       [
        5,
        [
         [
          "n",
          "3"
         ],
         [
          "jobs",
          "6"
         ],
         [
          "a",
          "1"
         ],
         [
          "b",
          "2"
         ]
        ],
        "",
        "One more job done."
       ],
       [
        4,
        [
         [
          "n",
          "3"
         ],
         [
          "jobs",
          "6"
         ],
         [
          "a",
          "1"
         ],
         [
          "b",
          "2"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ],
       [
        3,
        [
         [
          "n",
          "3"
         ],
         [
          "jobs",
          "6"
         ],
         [
          "a",
          "2"
         ],
         [
          "b",
          "2"
         ]
        ],
        "",
        "The outer loop goes round 3 times."
       ],
       [
        4,
        [
         [
          "n",
          "3"
         ],
         [
          "jobs",
          "6"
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
        "The inner loop starts again each time."
       ],
       [
        5,
        [
         [
          "n",
          "3"
         ],
         [
          "jobs",
          "7"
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
        "One more job done."
       ],
       [
        4,
        [
         [
          "n",
          "3"
         ],
         [
          "jobs",
          "7"
         ],
         [
          "a",
          "2"
         ],
         [
          "b",
          "1"
         ]
        ],
        "",
        "The inner loop starts again each time."
       ],
       [
        5,
        [
         [
          "n",
          "3"
         ],
         [
          "jobs",
          "8"
         ],
         [
          "a",
          "2"
         ],
         [
          "b",
          "1"
         ]
        ],
        "",
        "One more job done."
       ],
       [
        4,
        [
         [
          "n",
          "3"
         ],
         [
          "jobs",
          "8"
         ],
         [
          "a",
          "2"
         ],
         [
          "b",
          "2"
         ]
        ],
        "",
        "The inner loop starts again each time."
       ],
       [
        5,
        [
         [
          "n",
          "3"
         ],
         [
          "jobs",
          "9"
         ],
         [
          "a",
          "2"
         ],
         [
          "b",
          "2"
         ]
        ],
        "",
        "One more job done."
       ],
       [
        4,
        [
         [
          "n",
          "3"
         ],
         [
          "jobs",
          "9"
         ],
         [
          "a",
          "2"
         ],
         [
          "b",
          "2"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ],
       [
        3,
        [
         [
          "n",
          "3"
         ],
         [
          "jobs",
          "9"
         ],
         [
          "a",
          "2"
         ],
         [
          "b",
          "2"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ],
       [
        6,
        [
         [
          "n",
          "3"
         ],
         [
          "jobs",
          "9"
         ],
         [
          "a",
          "2"
         ],
         [
          "b",
          "2"
         ]
        ],
        "3 9\n",
        "3 things, 9 jobs. Make n ten times bigger and there's a hundred times more work."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "The hidden loop",
      "text": "`x in my_list` looks like one job. It isn't. Python has to walk along the list until it finds x, so it's a loop in disguise.\n\nA **set** or a **dictionary** works like a cloakroom with numbered hooks. Python works out the hook from the thing itself and goes straight there. It takes about the same time with ten coats or ten million.",
      "walk": "coats = [\"red\", \"blue\", \"tan\", \"grey\"]\nlooks = 0\nfor coat in coats:\n    looks += 1\n    if coat == \"grey\":\n        break\nprint(\"list:\", looks)\nhooks = set(coats)\nprint(\"grey\" in hooks)",
      "short": "`in` on a list is a hidden loop. `in` on a set or a dictionary is instant.",
      "trace": [
       [
        1,
        [
         [
          "coats",
          "['red', 'blue', 'tan', 'grey']"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "coats",
          "['red', 'blue', 'tan', 'grey']"
         ],
         [
          "looks",
          "0"
         ]
        ],
        "",
        "Count the looks that `in` has to make on a list."
       ],
       [
        3,
        [
         [
          "coats",
          "['red', 'blue', 'tan', 'grey']"
         ],
         [
          "looks",
          "0"
         ],
         [
          "coat",
          "'red'"
         ]
        ],
        "",
        "The next coat."
       ],
       [
        4,
        [
         [
          "coats",
          "['red', 'blue', 'tan', 'grey']"
         ],
         [
          "looks",
          "1"
         ],
         [
          "coat",
          "'red'"
         ]
        ],
        "",
        "That's one more look."
       ],
       [
        5,
        [
         [
          "coats",
          "['red', 'blue', 'tan', 'grey']"
         ],
         [
          "looks",
          "1"
         ],
         [
          "coat",
          "'red'"
         ]
        ],
        "",
        "Is it this one?"
       ],
       [
        3,
        [
         [
          "coats",
          "['red', 'blue', 'tan', 'grey']"
         ],
         [
          "looks",
          "1"
         ],
         [
          "coat",
          "'blue'"
         ]
        ],
        "",
        "The next coat."
       ],
       [
        4,
        [
         [
          "coats",
          "['red', 'blue', 'tan', 'grey']"
         ],
         [
          "looks",
          "2"
         ],
         [
          "coat",
          "'blue'"
         ]
        ],
        "",
        "That's one more look."
       ],
       [
        5,
        [
         [
          "coats",
          "['red', 'blue', 'tan', 'grey']"
         ],
         [
          "looks",
          "2"
         ],
         [
          "coat",
          "'blue'"
         ]
        ],
        "",
        "Is it this one?"
       ],
       [
        3,
        [
         [
          "coats",
          "['red', 'blue', 'tan', 'grey']"
         ],
         [
          "looks",
          "2"
         ],
         [
          "coat",
          "'tan'"
         ]
        ],
        "",
        "The next coat."
       ],
       [
        4,
        [
         [
          "coats",
          "['red', 'blue', 'tan', 'grey']"
         ],
         [
          "looks",
          "3"
         ],
         [
          "coat",
          "'tan'"
         ]
        ],
        "",
        "That's one more look."
       ],
       [
        5,
        [
         [
          "coats",
          "['red', 'blue', 'tan', 'grey']"
         ],
         [
          "looks",
          "3"
         ],
         [
          "coat",
          "'tan'"
         ]
        ],
        "",
        "Is it this one?"
       ],
       [
        3,
        [
         [
          "coats",
          "['red', 'blue', 'tan', 'grey']"
         ],
         [
          "looks",
          "3"
         ],
         [
          "coat",
          "'grey'"
         ]
        ],
        "",
        "The next coat."
       ],
       [
        4,
        [
         [
          "coats",
          "['red', 'blue', 'tan', 'grey']"
         ],
         [
          "looks",
          "4"
         ],
         [
          "coat",
          "'grey'"
         ]
        ],
        "",
        "That's one more look."
       ],
       [
        5,
        [
         [
          "coats",
          "['red', 'blue', 'tan', 'grey']"
         ],
         [
          "looks",
          "4"
         ],
         [
          "coat",
          "'grey'"
         ]
        ],
        "",
        "Is it this one?"
       ],
       [
        6,
        [
         [
          "coats",
          "['red', 'blue', 'tan', 'grey']"
         ],
         [
          "looks",
          "4"
         ],
         [
          "coat",
          "'grey'"
         ]
        ],
        "",
        "Found it."
       ],
       [
        7,
        [
         [
          "coats",
          "['red', 'blue', 'tan', 'grey']"
         ],
         [
          "looks",
          "4"
         ],
         [
          "coat",
          "'grey'"
         ]
        ],
        "list: 4\n",
        "Four looks for four coats. A million coats could take a million."
       ],
       [
        8,
        [
         [
          "coats",
          "['red', 'blue', 'tan', 'grey']"
         ],
         [
          "looks",
          "4"
         ],
         [
          "coat",
          "'grey'"
         ],
         [
          "hooks",
          "{'blue', 'grey', 'red', 'tan'}"
         ]
        ],
        "",
        "Hang them on hooks."
       ],
       [
        9,
        [
         [
          "coats",
          "['red', 'blue', 'tan', 'grey']"
         ],
         [
          "looks",
          "4"
         ],
         [
          "coat",
          "'grey'"
         ],
         [
          "hooks",
          "{'blue', 'grey', 'red', 'tan'}"
         ]
        ],
        "True\n",
        "Straight to the right hook. One look."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Do the adding once",
      "text": "A car's trip counter shows the total distance so far. How far was it from the third stop to the seventh? You don't add up all the bits between. You take one total away from the other.\n\nSo make a list of running totals first. After that, any stretch takes **one** subtraction, however long it is.",
      "walk": "trips = [5, 2, 4, 3]\ntotals = [0]\nfor t in trips:\n    totals.append(totals[-1] + t)\nprint(totals)\nprint(totals[3] - totals[1])",
      "short": "`totals[b] - totals[a]` is the sum of the items from a up to, but not including, b.",
      "trace": [
       [
        1,
        [
         [
          "trips",
          "[5, 2, 4, 3]"
         ]
        ],
        "",
        "How far the car went on each trip."
       ],
       [
        2,
        [
         [
          "trips",
          "[5, 2, 4, 3]"
         ],
         [
          "totals",
          "[0]"
         ]
        ],
        "",
        "Before the first trip the counter shows 0."
       ],
       [
        3,
        [
         [
          "trips",
          "[5, 2, 4, 3]"
         ],
         [
          "totals",
          "[0]"
         ],
         [
          "t",
          "5"
         ]
        ],
        "",
        "The next trip."
       ],
       [
        4,
        [
         [
          "trips",
          "[5, 2, 4, 3]"
         ],
         [
          "totals",
          "[0, 5]"
         ],
         [
          "t",
          "5"
         ]
        ],
        "",
        "The last total plus this trip."
       ],
       [
        3,
        [
         [
          "trips",
          "[5, 2, 4, 3]"
         ],
         [
          "totals",
          "[0, 5]"
         ],
         [
          "t",
          "2"
         ]
        ],
        "",
        "The next trip."
       ],
       [
        4,
        [
         [
          "trips",
          "[5, 2, 4, 3]"
         ],
         [
          "totals",
          "[0, 5, 7]"
         ],
         [
          "t",
          "2"
         ]
        ],
        "",
        "The last total plus this trip."
       ],
       [
        3,
        [
         [
          "trips",
          "[5, 2, 4, 3]"
         ],
         [
          "totals",
          "[0, 5, 7]"
         ],
         [
          "t",
          "4"
         ]
        ],
        "",
        "The next trip."
       ],
       [
        4,
        [
         [
          "trips",
          "[5, 2, 4, 3]"
         ],
         [
          "totals",
          "[0, 5, 7, 11]"
         ],
         [
          "t",
          "4"
         ]
        ],
        "",
        "The last total plus this trip."
       ],
       [
        3,
        [
         [
          "trips",
          "[5, 2, 4, 3]"
         ],
         [
          "totals",
          "[0, 5, 7, 11]"
         ],
         [
          "t",
          "3"
         ]
        ],
        "",
        "The next trip."
       ],
       [
        4,
        [
         [
          "trips",
          "[5, 2, 4, 3]"
         ],
         [
          "totals",
          "[0, 5, 7, 11, 14]"
         ],
         [
          "t",
          "3"
         ]
        ],
        "",
        "The last total plus this trip."
       ],
       [
        3,
        [
         [
          "trips",
          "[5, 2, 4, 3]"
         ],
         [
          "totals",
          "[0, 5, 7, 11, 14]"
         ],
         [
          "t",
          "3"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ],
       [
        5,
        [
         [
          "trips",
          "[5, 2, 4, 3]"
         ],
         [
          "totals",
          "[0, 5, 7, 11, 14]"
         ],
         [
          "t",
          "3"
         ]
        ],
        "[0, 5, 7, 11, 14]\n",
        "One more total than there are trips, because of the 0."
       ],
       [
        6,
        [
         [
          "trips",
          "[5, 2, 4, 3]"
         ],
         [
          "totals",
          "[0, 5, 7, 11, 14]"
         ],
         [
          "t",
          "3"
         ]
        ],
        "6\n",
        "Trips 1 and 2 (counting from 0) are 2 + 4. No loop needed."
       ]
      ]
     }
    ]
   },
   {
    "id": "window",
    "title": "Two fingers",
    "glyph": "left, right",
    "blurb": "Solve list puzzles in one pass",
    "steps": [
     {
      "kind": "code",
      "title": "Fewest trips",
      "id": "window-1",
      "text": "A robot carries boxes across a room. It can take **one or two** boxes at a time, and together they can't weigh more than `limit`. Write `trips(weights, limit)`: the smallest number of trips.\n\nEvery box weighs `limit` or less. `trips([5, 1, 4, 2], 6)` is 2: take 5 with 1, and 4 with 2.",
      "code": "def trips(weights, limit):\n    return len(weights)\n\nprint(trips([5, 1, 4, 2], 6))\n",
      "check": "f = fn(\"trips\")\nfor a, w in [(([5,1,4,2],6),2),(([3,3,3],5),3),(([],4),0),(([2],2),1),(([1,1,1],9),2),(([3,2,2,1],3),3),(([5,5,1,1],6),2)]:\n    need(call(f, *a) == w, f\"trips{a} should be {w}, not {call(f, *a)}.\")\nmine = [3, 1, 2]\nf(mine, 4)\nneed(mine == [3, 1, 2], \"The list you were given got changed. Use sorted() to make a new one.\")\ngot = fast(f, [i % 500 + 1 for i in range(20000)], 500)\nneed(got == 10020, f\"With 20,000 boxes the answer is 10020. I got {got}.\")",
      "solution": "def trips(weights, limit):\n    boxes = sorted(weights)\n    left, right = 0, len(boxes) - 1\n    count = 0\n    while left <= right:\n        if boxes[left] + boxes[right] <= limit:\n            left += 1\n        right -= 1\n        count += 1\n    return count\n\nprint(trips([5, 1, 4, 2], 6))",
      "hints": [
       "Think about the heaviest box. If anything can go with it, the lightest box can.",
       "Sort, then put a finger at each end. The heaviest goes on every trip. The lightest comes along if it fits.",
       "The loop is `while left <= right:`, because one box can be left on its own."
      ]
     },
     {
      "kind": "code",
      "title": "The best stretch",
      "id": "window-2",
      "text": "A solar robot can charge for `k` minutes in a row. `light` is a list with the light in each minute. Write `best(light, k)`: the biggest sum of `k` readings in a row.\n\nI'll use 50,000 readings and `k` of 5,000, so adding up each window again is too slow.",
      "code": "def best(light, k):\n    most = 0\n    for start in range(len(light) - k + 1):\n        most = max(most, sum(light[start:start + k]))\n    return most\n\nprint(best([4, 1, 5, 9, 2], 3))\n",
      "check": "f = fn(\"best\")\nfor a, w in [(([4,1,5,9,2],3),16),(([4,1,5,9,2],5),21),(([7],1),7),(([9,9,1,1],2),18),(([1,1,9,9],2),18),(([-5,-2,-9],1),-2)]:\n    need(call(f, *a) == w, f\"best{a} should be {w}, not {call(f, *a)}.\")\nlight = [i * 37 % 101 for i in range(50000)]\nrun_sum = sum(light[:5000]); want = run_sum\nfor i in range(5000, 50000):\n    run_sum += light[i] - light[i - 5000]; want = max(want, run_sum)\nneed(fast(f, light, 5000) == want, \"It's fast, but the answer is wrong on a long list.\")",
      "solution": "def best(light, k):\n    total = sum(light[:k])\n    most = total\n    for i in range(k, len(light)):\n        total += light[i] - light[i - k]\n        most = max(most, total)\n    return most\n\nprint(best([4, 1, 5, 9, 2], 3))",
      "hints": [
       "Start with `total = sum(light[:k])` and `most = total`. That works for minus numbers too.",
       "Then loop `i` from `k` to the end: add `light[i]`, take away `light[i - k]`, and compare."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: no repeats",
      "id": "window-3",
      "text": "Write `longest(text)`: the length of the longest piece of `text`, all in a row, where **no letter appears twice**.\n\n`longest(\"robotics\")` is 6, because of `botics`. I'll also try a text with 40,000 letters.",
      "code": "def longest(text):\n    return len(text)\n\nprint(longest(\"robotics\"))\n",
      "check": "f = fn(\"longest\")\nfor a, w in [(\"robotics\",6),(\"\",0),(\"aaaa\",1),(\"abcabcbb\",3),(\"abba\",2),(\"dvdf\",3),(\"xyz\",3),(\"a b c\",3)]:\n    need(call(f, a) == w, f'longest(\"{a}\") should be {w}, not {call(f, a)}.')\nabc = \"\".join(chr(200 + i) for i in range(4000))\ngot = fast(f, abc * 10)\nneed(got == 4000, f\"In a long text with 4000 different letters, I expected 4000 and got {got}.\")",
      "solution": "def longest(text):\n    inside = set()\n    back = 0\n    most = 0\n    for front, letter in enumerate(text):\n        while letter in inside:\n            inside.remove(text[back])\n            back += 1\n        inside.add(letter)\n        most = max(most, front - back + 1)\n    return most\n\nprint(longest(\"robotics\"))",
      "hints": [
       "Use the caterpillar. Keep a set of the letters inside the window.",
       "While the new letter is already in the set, take the back letter out with `.remove()` and move the back up. Then add the new letter."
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
      "title": "Squeeze from both ends",
      "text": "You want two numbers from a **sorted** list that add up to 10. Put one finger on the smallest and one on the biggest.\n\n- Sum too big? The big one is no use with anything, so move the right finger down.\n- Sum too small? The small one is no use with anything, so move the left finger up.\n\nEvery step throws one number away for good, so you're done in one pass.\n\n**Do these topics first:** Functions, and Sets and tuples.",
      "walk": "nums = [1, 4, 6, 9, 12]\nleft, right = 0, 4\nwhile left < right:\n    total = nums[left] + nums[right]\n    if total == 10:\n        break\n    if total > 10:\n        right -= 1\n    else:\n        left += 1\nprint(nums[left], nums[right])",
      "short": "Sort first. Then move one finger at a time, and each move rules out one number for good.",
      "trace": [
       [
        1,
        [
         [
          "nums",
          "[1, 4, 6, 9, 12]"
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
          "[1, 4, 6, 9, 12]"
         ],
         [
          "left",
          "0"
         ],
         [
          "right",
          "4"
         ]
        ],
        "",
        "One finger at each end."
       ],
       [
        3,
        [
         [
          "nums",
          "[1, 4, 6, 9, 12]"
         ],
         [
          "left",
          "0"
         ],
         [
          "right",
          "4"
         ]
        ],
        "",
        "Go on until the fingers meet."
       ],
       [
        4,
        [
         [
          "nums",
          "[1, 4, 6, 9, 12]"
         ],
         [
          "left",
          "0"
         ],
         [
          "right",
          "4"
         ],
         [
          "total",
          "13"
         ]
        ],
        "",
        "Add the two numbers they point at."
       ],
       [
        5,
        [
         [
          "nums",
          "[1, 4, 6, 9, 12]"
         ],
         [
          "left",
          "0"
         ],
         [
          "right",
          "4"
         ],
         [
          "total",
          "13"
         ]
        ],
        "",
        "Is that it?"
       ],
       [
        7,
        [
         [
          "nums",
          "[1, 4, 6, 9, 12]"
         ],
         [
          "left",
          "0"
         ],
         [
          "right",
          "4"
         ],
         [
          "total",
          "13"
         ]
        ],
        "",
        "Too big?"
       ],
       [
        8,
        [
         [
          "nums",
          "[1, 4, 6, 9, 12]"
         ],
         [
          "left",
          "0"
         ],
         [
          "right",
          "3"
         ],
         [
          "total",
          "13"
         ]
        ],
        "",
        "Then 12 can't be in any pair. Move the right finger down."
       ],
       [
        3,
        [
         [
          "nums",
          "[1, 4, 6, 9, 12]"
         ],
         [
          "left",
          "0"
         ],
         [
          "right",
          "3"
         ],
         [
          "total",
          "13"
         ]
        ],
        "",
        "Go on until the fingers meet."
       ],
       [
        4,
        [
         [
          "nums",
          "[1, 4, 6, 9, 12]"
         ],
         [
          "left",
          "0"
         ],
         [
          "right",
          "3"
         ],
         [
          "total",
          "10"
         ]
        ],
        "",
        "Add the two numbers they point at."
       ],
       [
        5,
        [
         [
          "nums",
          "[1, 4, 6, 9, 12]"
         ],
         [
          "left",
          "0"
         ],
         [
          "right",
          "3"
         ],
         [
          "total",
          "10"
         ]
        ],
        "",
        "Is that it?"
       ],
       [
        6,
        [
         [
          "nums",
          "[1, 4, 6, 9, 12]"
         ],
         [
          "left",
          "0"
         ],
         [
          "right",
          "3"
         ],
         [
          "total",
          "10"
         ]
        ],
        "",
        "Yes, stop."
       ],
       [
        11,
        [
         [
          "nums",
          "[1, 4, 6, 9, 12]"
         ],
         [
          "left",
          "0"
         ],
         [
          "right",
          "3"
         ],
         [
          "total",
          "10"
         ]
        ],
        "1 9\n",
        ""
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "A window that slides",
      "text": "Look out of a train window. As the train moves, one new tree comes into view on one side and one old tree goes out on the other. You don't look at every tree again.\n\nTo add up every 3 numbers in a row, do the same. Start with the first 3. Then each step **adds the new one** and **takes away the old one**.",
      "walk": "nums = [4, 1, 5, 9, 2]\ntotal = sum(nums[:3])\nprint(total)\nfor i in range(3, 5):\n    total += nums[i]\n    total -= nums[i - 3]\n    print(total)",
      "short": "Slide by one: add `nums[i]`, take away `nums[i - k]`.",
      "trace": [
       [
        1,
        [
         [
          "nums",
          "[4, 1, 5, 9, 2]"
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
          "[4, 1, 5, 9, 2]"
         ],
         [
          "total",
          "10"
         ]
        ],
        "",
        "The first window: 4 + 1 + 5."
       ],
       [
        3,
        [
         [
          "nums",
          "[4, 1, 5, 9, 2]"
         ],
         [
          "total",
          "10"
         ]
        ],
        "10\n",
        ""
       ],
       [
        4,
        [
         [
          "nums",
          "[4, 1, 5, 9, 2]"
         ],
         [
          "total",
          "10"
         ],
         [
          "i",
          "3"
         ]
        ],
        "",
        "i is the position of the number coming in."
       ],
       [
        5,
        [
         [
          "nums",
          "[4, 1, 5, 9, 2]"
         ],
         [
          "total",
          "19"
         ],
         [
          "i",
          "3"
         ]
        ],
        "",
        "The new number comes into the window."
       ],
       [
        6,
        [
         [
          "nums",
          "[4, 1, 5, 9, 2]"
         ],
         [
          "total",
          "15"
         ],
         [
          "i",
          "3"
         ]
        ],
        "",
        "The one that's 3 places back drops out."
       ],
       [
        7,
        [
         [
          "nums",
          "[4, 1, 5, 9, 2]"
         ],
         [
          "total",
          "15"
         ],
         [
          "i",
          "3"
         ]
        ],
        "15\n",
        "The sum of the window that ends here."
       ],
       [
        4,
        [
         [
          "nums",
          "[4, 1, 5, 9, 2]"
         ],
         [
          "total",
          "15"
         ],
         [
          "i",
          "4"
         ]
        ],
        "",
        "i is the position of the number coming in."
       ],
       [
        5,
        [
         [
          "nums",
          "[4, 1, 5, 9, 2]"
         ],
         [
          "total",
          "17"
         ],
         [
          "i",
          "4"
         ]
        ],
        "",
        "The new number comes into the window."
       ],
       [
        6,
        [
         [
          "nums",
          "[4, 1, 5, 9, 2]"
         ],
         [
          "total",
          "16"
         ],
         [
          "i",
          "4"
         ]
        ],
        "",
        "The one that's 3 places back drops out."
       ],
       [
        7,
        [
         [
          "nums",
          "[4, 1, 5, 9, 2]"
         ],
         [
          "total",
          "16"
         ],
         [
          "i",
          "4"
         ]
        ],
        "16\n",
        "The sum of the window that ends here."
       ],
       [
        4,
        [
         [
          "nums",
          "[4, 1, 5, 9, 2]"
         ],
         [
          "total",
          "16"
         ],
         [
          "i",
          "4"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "A window that stretches",
      "text": "Some windows change size. Think of a caterpillar: the front crawls forward one step at a time. When something is wrong inside, the back catches up until it's right again.\n\nHere the rule is that the window's sum may not go over 6. How long can the window get?",
      "walk": "nums = [3, 1, 2, 4]\nback = total = longest = 0\nfor front in range(4):\n    total += nums[front]\n    while total > 6:\n        total -= nums[back]\n        back += 1\n    longest = max(longest, front - back + 1)\nprint(longest)",
      "short": "Move the front with `for`. Move the back with `while` until the rule holds. Then measure.",
      "trace": [
       [
        1,
        [
         [
          "nums",
          "[3, 1, 2, 4]"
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
          "[3, 1, 2, 4]"
         ],
         [
          "back",
          "0"
         ],
         [
          "total",
          "0"
         ],
         [
          "longest",
          "0"
         ]
        ],
        "",
        "`a = b = 0` sets several names at once."
       ],
       [
        3,
        [
         [
          "nums",
          "[3, 1, 2, 4]"
         ],
         [
          "back",
          "0"
         ],
         [
          "total",
          "0"
         ],
         [
          "longest",
          "0"
         ],
         [
          "front",
          "0"
         ]
        ],
        "",
        "The front moves on."
       ],
       [
        4,
        [
         [
          "nums",
          "[3, 1, 2, 4]"
         ],
         [
          "back",
          "0"
         ],
         [
          "total",
          "3"
         ],
         [
          "longest",
          "0"
         ],
         [
          "front",
          "0"
         ]
        ],
        "",
        "The new number comes in."
       ],
       [
        5,
        [
         [
          "nums",
          "[3, 1, 2, 4]"
         ],
         [
          "back",
          "0"
         ],
         [
          "total",
          "3"
         ],
         [
          "longest",
          "0"
         ],
         [
          "front",
          "0"
         ]
        ],
        "",
        "Not true any more, so this loop ends."
       ],
       [
        8,
        [
         [
          "nums",
          "[3, 1, 2, 4]"
         ],
         [
          "back",
          "0"
         ],
         [
          "total",
          "3"
         ],
         [
          "longest",
          "1"
         ],
         [
          "front",
          "0"
         ]
        ],
        "",
        "From back to front there are front - back + 1 numbers."
       ],
       [
        3,
        [
         [
          "nums",
          "[3, 1, 2, 4]"
         ],
         [
          "back",
          "0"
         ],
         [
          "total",
          "3"
         ],
         [
          "longest",
          "1"
         ],
         [
          "front",
          "1"
         ]
        ],
        "",
        "The front moves on."
       ],
       [
        4,
        [
         [
          "nums",
          "[3, 1, 2, 4]"
         ],
         [
          "back",
          "0"
         ],
         [
          "total",
          "4"
         ],
         [
          "longest",
          "1"
         ],
         [
          "front",
          "1"
         ]
        ],
        "",
        "The new number comes in."
       ],
       [
        5,
        [
         [
          "nums",
          "[3, 1, 2, 4]"
         ],
         [
          "back",
          "0"
         ],
         [
          "total",
          "4"
         ],
         [
          "longest",
          "1"
         ],
         [
          "front",
          "1"
         ]
        ],
        "",
        "Not true any more, so this loop ends."
       ],
       [
        8,
        [
         [
          "nums",
          "[3, 1, 2, 4]"
         ],
         [
          "back",
          "0"
         ],
         [
          "total",
          "4"
         ],
         [
          "longest",
          "2"
         ],
         [
          "front",
          "1"
         ]
        ],
        "",
        "From back to front there are front - back + 1 numbers."
       ],
       [
        3,
        [
         [
          "nums",
          "[3, 1, 2, 4]"
         ],
         [
          "back",
          "0"
         ],
         [
          "total",
          "4"
         ],
         [
          "longest",
          "2"
         ],
         [
          "front",
          "2"
         ]
        ],
        "",
        "The front moves on."
       ],
       [
        4,
        [
         [
          "nums",
          "[3, 1, 2, 4]"
         ],
         [
          "back",
          "0"
         ],
         [
          "total",
          "6"
         ],
         [
          "longest",
          "2"
         ],
         [
          "front",
          "2"
         ]
        ],
        "",
        "The new number comes in."
       ],
       [
        5,
        [
         [
          "nums",
          "[3, 1, 2, 4]"
         ],
         [
          "back",
          "0"
         ],
         [
          "total",
          "6"
         ],
         [
          "longest",
          "2"
         ],
         [
          "front",
          "2"
         ]
        ],
        "",
        "Not true any more, so this loop ends."
       ],
       [
        8,
        [
         [
          "nums",
          "[3, 1, 2, 4]"
         ],
         [
          "back",
          "0"
         ],
         [
          "total",
          "6"
         ],
         [
          "longest",
          "3"
         ],
         [
          "front",
          "2"
         ]
        ],
        "",
        "From back to front there are front - back + 1 numbers."
       ],
       [
        3,
        [
         [
          "nums",
          "[3, 1, 2, 4]"
         ],
         [
          "back",
          "0"
         ],
         [
          "total",
          "6"
         ],
         [
          "longest",
          "3"
         ],
         [
          "front",
          "3"
         ]
        ],
        "",
        "The front moves on."
       ],
       [
        4,
        [
         [
          "nums",
          "[3, 1, 2, 4]"
         ],
         [
          "back",
          "0"
         ],
         [
          "total",
          "10"
         ],
         [
          "longest",
          "3"
         ],
         [
          "front",
          "3"
         ]
        ],
        "",
        "The new number comes in."
       ],
       [
        5,
        [
         [
          "nums",
          "[3, 1, 2, 4]"
         ],
         [
          "back",
          "0"
         ],
         [
          "total",
          "10"
         ],
         [
          "longest",
          "3"
         ],
         [
          "front",
          "3"
         ]
        ],
        "",
        "Is the rule broken?"
       ],
       [
        6,
        [
         [
          "nums",
          "[3, 1, 2, 4]"
         ],
         [
          "back",
          "0"
         ],
         [
          "total",
          "7"
         ],
         [
          "longest",
          "3"
         ],
         [
          "front",
          "3"
         ]
        ],
        "",
        "Yes, so drop the number at the back."
       ],
       [
        7,
        [
         [
          "nums",
          "[3, 1, 2, 4]"
         ],
         [
          "back",
          "1"
         ],
         [
          "total",
          "7"
         ],
         [
          "longest",
          "3"
         ],
         [
          "front",
          "3"
         ]
        ],
        "",
        "And move the back up."
       ],
       [
        5,
        [
         [
          "nums",
          "[3, 1, 2, 4]"
         ],
         [
          "back",
          "1"
         ],
         [
          "total",
          "7"
         ],
         [
          "longest",
          "3"
         ],
         [
          "front",
          "3"
         ]
        ],
        "",
        "Is the rule broken?"
       ],
       [
        6,
        [
         [
          "nums",
          "[3, 1, 2, 4]"
         ],
         [
          "back",
          "1"
         ],
         [
          "total",
          "6"
         ],
         [
          "longest",
          "3"
         ],
         [
          "front",
          "3"
         ]
        ],
        "",
        "Yes, so drop the number at the back."
       ],
       [
        7,
        [
         [
          "nums",
          "[3, 1, 2, 4]"
         ],
         [
          "back",
          "2"
         ],
         [
          "total",
          "6"
         ],
         [
          "longest",
          "3"
         ],
         [
          "front",
          "3"
         ]
        ],
        "",
        "And move the back up."
       ],
       [
        5,
        [
         [
          "nums",
          "[3, 1, 2, 4]"
         ],
         [
          "back",
          "2"
         ],
         [
          "total",
          "6"
         ],
         [
          "longest",
          "3"
         ],
         [
          "front",
          "3"
         ]
        ],
        "",
        "Not true any more, so this loop ends."
       ],
       [
        8,
        [
         [
          "nums",
          "[3, 1, 2, 4]"
         ],
         [
          "back",
          "2"
         ],
         [
          "total",
          "6"
         ],
         [
          "longest",
          "3"
         ],
         [
          "front",
          "3"
         ]
        ],
        "",
        "From back to front there are front - back + 1 numbers."
       ],
       [
        3,
        [
         [
          "nums",
          "[3, 1, 2, 4]"
         ],
         [
          "back",
          "2"
         ],
         [
          "total",
          "6"
         ],
         [
          "longest",
          "3"
         ],
         [
          "front",
          "3"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ],
       [
        9,
        [
         [
          "nums",
          "[3, 1, 2, 4]"
         ],
         [
          "back",
          "2"
         ],
         [
          "total",
          "6"
         ],
         [
          "longest",
          "3"
         ],
         [
          "front",
          "3"
         ]
        ],
        "3\n",
        "3, 1, 2 was the longest."
       ]
      ]
     }
    ]
   },
   {
    "id": "stacks",
    "title": "Stacks",
    "glyph": "stack.pop()",
    "blurb": "Last in, first out",
    "steps": [
     {
      "kind": "predict",
      "title": "On and off",
      "id": "stacks-1",
      "text": "",
      "code": "s = []\nfor n in [1, 2, 3]:\n    s.append(n)\ns.pop()\ns.append(4)\nprint(s.pop(), s.pop())\n",
      "options": [
       "4 3",
       "4 2",
       "1 2",
       "3 4"
      ],
      "why": "3 came off first. Then 4 went on top of 2, so 4 and 2 come off next.",
      "answer": 1
     },
     {
      "kind": "code",
      "title": "Undo",
      "id": "stacks-2",
      "text": "A text editor gets a list of commands. `\"undo\"` takes back the last word that is still there. Anything else is a word being typed. If there's nothing to undo, nothing happens.\n\nWrite `edit(commands)`. It returns the words that are left, joined with spaces.",
      "code": "def edit(commands):\n    return \" \".join(commands)\n\nprint(edit([\"the\", \"red\", \"undo\", \"blue\", \"robot\"]))\n",
      "check": "f = fn(\"edit\")\nfor a, w in [([\"the\",\"red\",\"undo\",\"blue\",\"robot\"],\"the blue robot\"),([\"undo\",\"hi\"],\"hi\"),([],\"\"),([\"a\",\"b\",\"undo\",\"undo\"],\"\"),([\"a\",\"b\",\"c\",\"undo\",\"undo\",\"d\"],\"a d\")]:\n    need(call(f, a) == w, f\"edit({a}) should be {w!r}, not {call(f, a)!r}.\")",
      "solution": "def edit(commands):\n    words = []\n    for c in commands:\n        if c != \"undo\":\n            words.append(c)\n        elif words:\n            words.pop()\n    return \" \".join(words)\n\nprint(edit([\"the\", \"red\", \"undo\", \"blue\", \"robot\"]))",
      "hints": [
       "Each word goes on a stack. `undo` pops, but only if the stack isn't empty."
      ]
     },
     {
      "kind": "code",
      "title": "Bracket checker",
      "id": "stacks-3",
      "text": "Write `balanced(code)`. It returns `True` if all the round, square and curly brackets match up, and `False` if not. Everything that isn't a bracket is ignored.",
      "code": "def balanced(code):\n    return code.count(\"(\") == code.count(\")\")\n\nprint(balanced(\"print(nums[0])\"))\nprint(balanced(\"([)]\"))\n",
      "check": "f = fn(\"balanced\")\nfor a, w in [(\"print(nums[0])\",True),(\"([)]\",False),(\"\",True),(\"((\",False),(\"))\",False),(\")(\",False),(\"{[()]}\",True),(\"a}\",False),(\"{[}\",False),(\"[]{}()\",True)]:\n    got = call(f, a)\n    need(got is not None and bool(got) == w, f'balanced(\"{a}\") should be {w}, not {got}.')",
      "solution": "def balanced(code):\n    partner = {\"(\": \")\", \"[\": \"]\", \"{\": \"}\"}\n    waiting = []\n    for c in code:\n        if c in partner:\n            waiting.append(partner[c])\n        elif c in \")]}\":\n            if not waiting or waiting.pop() != c:\n                return False\n    return not waiting\n\nprint(balanced(\"print(nums[0])\"))\nprint(balanced(\"([)]\"))",
      "hints": [
       "Three things can go wrong: the wrong bracket closes, a bracket closes when nothing is open, or something is still open at the end.",
       "Finish with `return not waiting`. An empty list counts as False, so `not waiting` is True."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: a calculator",
      "id": "stacks-4",
      "text": "Write `calc(text)`. It works out sums like `\"3 4 + 2 *\"` with `+`, `-`, `*` and `/`. The numbers can be decimals, or less than zero.\n\nIf the sum makes no sense, because a sign has too few numbers or numbers are left over, return `None`.",
      "code": "def calc(text):\n    stack = []\n    for part in text.split():\n        pass\n    return stack\n\nprint(calc(\"3 4 + 2 *\"))\nprint(calc(\"10 4 - 3 /\"))\n",
      "check": "f = fn(\"calc\")\nfor a, w in [(\"3 4 + 2 *\",14),(\"10 4 - 3 /\",2),(\"5\",5),(\"1.5 2 *\",3),(\"-4 6 +\",2),(\"2 3 4 * +\",14),(\"8 2 - 1 -\",5),(\"100 -5 /\",-20)]:\n    got = call(f, a)\n    need(isinstance(got, (int, float)) and abs(got - w) < 1e-9, f'calc(\"{a}\") should be {w}, not {got!r}.')\nfor a in [\"3 +\", \"+\", \"1 2\", \"\"]:\n    need(call(f, a) is None, f'calc(\"{a}\") makes no sense, so it should be None. I got {call(f, a)}.')",
      "solution": "def calc(text):\n    stack = []\n    for part in text.split():\n        if part in \"+-*/\":\n            if len(stack) < 2:\n                return None\n            b = stack.pop()\n            a = stack.pop()\n            if part == \"+\":\n                stack.append(a + b)\n            elif part == \"-\":\n                stack.append(a - b)\n            elif part == \"*\":\n                stack.append(a * b)\n            else:\n                stack.append(a / b)\n        else:\n            stack.append(float(part))\n    if len(stack) != 1:\n        return None\n    return stack[0]\n\nprint(calc(\"3 4 + 2 *\"))\nprint(calc(\"10 4 - 3 /\"))",
      "hints": [
       "Put the four signs in a text: `if part in \"+-*/\":`. Anything else becomes a `float`.",
       "Before you pop two, check that there are at least two: `if len(stack) < 2: return None`.",
       "At the end there must be exactly one number on the stack."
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
      "title": "A pile of plates",
      "text": "Put plates in a pile. The one you take is always the one you put on **last**. That's a stack, and a normal list can be one.\n\n- `stack.append(x)` puts x on top.\n- `stack.pop()` takes the top one off and gives it to you.\n- `stack[-1]` peeks at the top and leaves it there.\n\nThe Back button in a web browser is a stack of pages.\n\n**Do these topics first:** Functions and Dictionaries.",
      "walk": "pages = []\npages.append(\"home\")\npages.append(\"games\")\npages.append(\"chess\")\nleft = pages.pop()\nprint(\"left\", left)\nprint(\"now on\", pages[-1])",
      "short": "`append` to put on, `pop()` to take off, `[-1]` to peek. An empty list counts as False, so `if stack:` asks \"is anything there?\"",
      "trace": [
       [
        1,
        [
         [
          "pages",
          "[]"
         ]
        ],
        "",
        "Nothing visited yet."
       ],
       [
        2,
        [
         [
          "pages",
          "['home']"
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "pages",
          "['home', 'games']"
         ]
        ],
        "",
        ""
       ],
       [
        4,
        [
         [
          "pages",
          "['home', 'games', 'chess']"
         ]
        ],
        "",
        "chess is on top."
       ],
       [
        5,
        [
         [
          "pages",
          "['home', 'games']"
         ],
         [
          "left",
          "'chess'"
         ]
        ],
        "",
        "Press Back. The top page comes off."
       ],
       [
        6,
        [
         [
          "pages",
          "['home', 'games']"
         ],
         [
          "left",
          "'chess'"
         ]
        ],
        "left chess\n",
        ""
       ],
       [
        7,
        [
         [
          "pages",
          "['home', 'games']"
         ],
         [
          "left",
          "'chess'"
         ]
        ],
        "now on games\n",
        "Peek at the top. It stays on the pile."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "What am I waiting for?",
      "text": "Python checks your brackets every time you press Run. Counting them isn't enough: `( [ ) ]` has the right number of each and is still wrong. The bracket opened **last** must be closed **first**. That's a stack.\n\nTrick: when a bracket opens, push the closing one you're now **waiting for**.",
      "walk": "partner = {\"(\": \")\", \"[\": \"]\"}\nwaiting = []\nok = True\nfor c in \"(a[1])\":\n    if c in partner:\n        waiting.append(partner[c])\n    elif c in \")]\":\n        if not waiting or waiting.pop() != c:\n            ok = False\nprint(ok, waiting)",
      "short": "Push what you're waiting for. A closing bracket must match the top. At the end the stack must be empty.",
      "trace": [
       [
        1,
        [
         [
          "partner",
          "{'(': ')', '[': ']'}"
         ]
        ],
        "",
        "Each opening bracket and the one that closes it."
       ],
       [
        2,
        [
         [
          "partner",
          "{'(': ')', '[': ']'}"
         ],
         [
          "waiting",
          "[]"
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "partner",
          "{'(': ')', '[': ']'}"
         ],
         [
          "waiting",
          "[]"
         ],
         [
          "ok",
          "True"
         ]
        ],
        "",
        ""
       ],
       [
        4,
        [
         [
          "partner",
          "{'(': ')', '[': ']'}"
         ],
         [
          "waiting",
          "[]"
         ],
         [
          "ok",
          "True"
         ],
         [
          "c",
          "'('"
         ]
        ],
        "",
        "The next character."
       ],
       [
        5,
        [
         [
          "partner",
          "{'(': ')', '[': ']'}"
         ],
         [
          "waiting",
          "[]"
         ],
         [
          "ok",
          "True"
         ],
         [
          "c",
          "'('"
         ]
        ],
        "",
        "Does it open something?"
       ],
       [
        6,
        [
         [
          "partner",
          "{'(': ')', '[': ']'}"
         ],
         [
          "waiting",
          "[')']"
         ],
         [
          "ok",
          "True"
         ],
         [
          "c",
          "'('"
         ]
        ],
        "",
        "Then we're waiting for its partner."
       ],
       [
        4,
        [
         [
          "partner",
          "{'(': ')', '[': ']'}"
         ],
         [
          "waiting",
          "[')']"
         ],
         [
          "ok",
          "True"
         ],
         [
          "c",
          "'a'"
         ]
        ],
        "",
        "The next character."
       ],
       [
        5,
        [
         [
          "partner",
          "{'(': ')', '[': ']'}"
         ],
         [
          "waiting",
          "[')']"
         ],
         [
          "ok",
          "True"
         ],
         [
          "c",
          "'a'"
         ]
        ],
        "",
        "Does it open something?"
       ],
       [
        7,
        [
         [
          "partner",
          "{'(': ')', '[': ']'}"
         ],
         [
          "waiting",
          "[')']"
         ],
         [
          "ok",
          "True"
         ],
         [
          "c",
          "'a'"
         ]
        ],
        "",
        "Does it close something?"
       ],
       [
        4,
        [
         [
          "partner",
          "{'(': ')', '[': ']'}"
         ],
         [
          "waiting",
          "[')']"
         ],
         [
          "ok",
          "True"
         ],
         [
          "c",
          "'['"
         ]
        ],
        "",
        "The next character."
       ],
       [
        5,
        [
         [
          "partner",
          "{'(': ')', '[': ']'}"
         ],
         [
          "waiting",
          "[')']"
         ],
         [
          "ok",
          "True"
         ],
         [
          "c",
          "'['"
         ]
        ],
        "",
        "Does it open something?"
       ],
       [
        6,
        [
         [
          "partner",
          "{'(': ')', '[': ']'}"
         ],
         [
          "waiting",
          "[')', ']']"
         ],
         [
          "ok",
          "True"
         ],
         [
          "c",
          "'['"
         ]
        ],
        "",
        "Then we're waiting for its partner."
       ],
       [
        4,
        [
         [
          "partner",
          "{'(': ')', '[': ']'}"
         ],
         [
          "waiting",
          "[')', ']']"
         ],
         [
          "ok",
          "True"
         ],
         [
          "c",
          "'1'"
         ]
        ],
        "",
        "The next character."
       ],
       [
        5,
        [
         [
          "partner",
          "{'(': ')', '[': ']'}"
         ],
         [
          "waiting",
          "[')', ']']"
         ],
         [
          "ok",
          "True"
         ],
         [
          "c",
          "'1'"
         ]
        ],
        "",
        "Does it open something?"
       ],
       [
        7,
        [
         [
          "partner",
          "{'(': ')', '[': ']'}"
         ],
         [
          "waiting",
          "[')', ']']"
         ],
         [
          "ok",
          "True"
         ],
         [
          "c",
          "'1'"
         ]
        ],
        "",
        "Does it close something?"
       ],
       [
        4,
        [
         [
          "partner",
          "{'(': ')', '[': ']'}"
         ],
         [
          "waiting",
          "[')', ']']"
         ],
         [
          "ok",
          "True"
         ],
         [
          "c",
          "']'"
         ]
        ],
        "",
        "The next character."
       ],
       [
        5,
        [
         [
          "partner",
          "{'(': ')', '[': ']'}"
         ],
         [
          "waiting",
          "[')', ']']"
         ],
         [
          "ok",
          "True"
         ],
         [
          "c",
          "']'"
         ]
        ],
        "",
        "Does it open something?"
       ],
       [
        7,
        [
         [
          "partner",
          "{'(': ')', '[': ']'}"
         ],
         [
          "waiting",
          "[')', ']']"
         ],
         [
          "ok",
          "True"
         ],
         [
          "c",
          "']'"
         ]
        ],
        "",
        "Does it close something?"
       ],
       [
        8,
        [
         [
          "partner",
          "{'(': ')', '[': ']'}"
         ],
         [
          "waiting",
          "[')']"
         ],
         [
          "ok",
          "True"
         ],
         [
          "c",
          "']'"
         ]
        ],
        "",
        "Is it the one on top? `pop()` takes it off as we check."
       ],
       [
        4,
        [
         [
          "partner",
          "{'(': ')', '[': ']'}"
         ],
         [
          "waiting",
          "[')']"
         ],
         [
          "ok",
          "True"
         ],
         [
          "c",
          "')'"
         ]
        ],
        "",
        "The next character."
       ],
       [
        5,
        [
         [
          "partner",
          "{'(': ')', '[': ']'}"
         ],
         [
          "waiting",
          "[')']"
         ],
         [
          "ok",
          "True"
         ],
         [
          "c",
          "')'"
         ]
        ],
        "",
        "Does it open something?"
       ],
       [
        7,
        [
         [
          "partner",
          "{'(': ')', '[': ']'}"
         ],
         [
          "waiting",
          "[')']"
         ],
         [
          "ok",
          "True"
         ],
         [
          "c",
          "')'"
         ]
        ],
        "",
        "Does it close something?"
       ],
       [
        8,
        [
         [
          "partner",
          "{'(': ')', '[': ']'}"
         ],
         [
          "waiting",
          "[]"
         ],
         [
          "ok",
          "True"
         ],
         [
          "c",
          "')'"
         ]
        ],
        "",
        "Is it the one on top? `pop()` takes it off as we check."
       ],
       [
        4,
        [
         [
          "partner",
          "{'(': ')', '[': ']'}"
         ],
         [
          "waiting",
          "[]"
         ],
         [
          "ok",
          "True"
         ],
         [
          "c",
          "')'"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ],
       [
        10,
        [
         [
          "partner",
          "{'(': ')', '[': ']'}"
         ],
         [
          "waiting",
          "[]"
         ],
         [
          "ok",
          "True"
         ],
         [
          "c",
          "')'"
         ]
        ],
        "True []\n",
        "All matched, and nothing left to wait for."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Maths without brackets",
      "text": "Some calculators, and the inside of many programming languages, write the sign **after** the numbers. `3 4 +` means 3 + 4. And `3 4 + 2 *` means \"3 and 4, add them, then times 2\". No brackets needed, ever.\n\nA stack makes it easy. A number goes on the pile. A sign takes the top two off and puts the answer back.",
      "walk": "stack = []\nfor part in \"3 4 + 2 *\".split():\n    if part == \"+\":\n        b = stack.pop()\n        a = stack.pop()\n        stack.append(a + b)\n    elif part == \"*\":\n        b = stack.pop()\n        a = stack.pop()\n        stack.append(a * b)\n    else:\n        stack.append(int(part))\nprint(stack.pop())",
      "short": "Numbers go on. A sign takes off `b`, then `a`, and pushes the answer. The order matters for minus and divide.",
      "trace": [
       [
        1,
        [
         [
          "stack",
          "[]"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "stack",
          "[]"
         ],
         [
          "part",
          "'3'"
         ]
        ],
        "",
        "The next piece, a number or a sign."
       ],
       [
        3,
        [
         [
          "stack",
          "[]"
         ],
         [
          "part",
          "'3'"
         ]
        ],
        "",
        ""
       ],
       [
        7,
        [
         [
          "stack",
          "[]"
         ],
         [
          "part",
          "'3'"
         ]
        ],
        "",
        ""
       ],
       [
        12,
        [
         [
          "stack",
          "[3]"
         ],
         [
          "part",
          "'3'"
         ]
        ],
        "",
        "A number just goes on the pile."
       ],
       [
        2,
        [
         [
          "stack",
          "[3]"
         ],
         [
          "part",
          "'4'"
         ]
        ],
        "",
        "The next piece, a number or a sign."
       ],
       [
        3,
        [
         [
          "stack",
          "[3]"
         ],
         [
          "part",
          "'4'"
         ]
        ],
        "",
        ""
       ],
       [
        7,
        [
         [
          "stack",
          "[3]"
         ],
         [
          "part",
          "'4'"
         ]
        ],
        "",
        ""
       ],
       [
        12,
        [
         [
          "stack",
          "[3, 4]"
         ],
         [
          "part",
          "'4'"
         ]
        ],
        "",
        "A number just goes on the pile."
       ],
       [
        2,
        [
         [
          "stack",
          "[3, 4]"
         ],
         [
          "part",
          "'+'"
         ]
        ],
        "",
        "The next piece, a number or a sign."
       ],
       [
        3,
        [
         [
          "stack",
          "[3, 4]"
         ],
         [
          "part",
          "'+'"
         ]
        ],
        "",
        ""
       ],
       [
        4,
        [
         [
          "stack",
          "[3]"
         ],
         [
          "part",
          "'+'"
         ],
         [
          "b",
          "4"
         ]
        ],
        "",
        "The top one comes off first, so it's the **second** number."
       ],
       [
        5,
        [
         [
          "stack",
          "[]"
         ],
         [
          "part",
          "'+'"
         ],
         [
          "b",
          "4"
         ],
         [
          "a",
          "3"
         ]
        ],
        "",
        "Then the first number."
       ],
       [
        6,
        [
         [
          "stack",
          "[7]"
         ],
         [
          "part",
          "'+'"
         ],
         [
          "b",
          "4"
         ],
         [
          "a",
          "3"
         ]
        ],
        "",
        "Put the answer back on the pile."
       ],
       [
        2,
        [
         [
          "stack",
          "[7]"
         ],
         [
          "part",
          "'2'"
         ],
         [
          "b",
          "4"
         ],
         [
          "a",
          "3"
         ]
        ],
        "",
        "The next piece, a number or a sign."
       ],
       [
        3,
        [
         [
          "stack",
          "[7]"
         ],
         [
          "part",
          "'2'"
         ],
         [
          "b",
          "4"
         ],
         [
          "a",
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
          "stack",
          "[7]"
         ],
         [
          "part",
          "'2'"
         ],
         [
          "b",
          "4"
         ],
         [
          "a",
          "3"
         ]
        ],
        "",
        ""
       ],
       [
        12,
        [
         [
          "stack",
          "[7, 2]"
         ],
         [
          "part",
          "'2'"
         ],
         [
          "b",
          "4"
         ],
         [
          "a",
          "3"
         ]
        ],
        "",
        "A number just goes on the pile."
       ],
       [
        2,
        [
         [
          "stack",
          "[7, 2]"
         ],
         [
          "part",
          "'*'"
         ],
         [
          "b",
          "4"
         ],
         [
          "a",
          "3"
         ]
        ],
        "",
        "The next piece, a number or a sign."
       ],
       [
        3,
        [
         [
          "stack",
          "[7, 2]"
         ],
         [
          "part",
          "'*'"
         ],
         [
          "b",
          "4"
         ],
         [
          "a",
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
          "stack",
          "[7, 2]"
         ],
         [
          "part",
          "'*'"
         ],
         [
          "b",
          "4"
         ],
         [
          "a",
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
          "stack",
          "[7]"
         ],
         [
          "part",
          "'*'"
         ],
         [
          "b",
          "2"
         ],
         [
          "a",
          "3"
         ]
        ],
        "",
        ""
       ],
       [
        9,
        [
         [
          "stack",
          "[]"
         ],
         [
          "part",
          "'*'"
         ],
         [
          "b",
          "2"
         ],
         [
          "a",
          "7"
         ]
        ],
        "",
        ""
       ],
       [
        10,
        [
         [
          "stack",
          "[14]"
         ],
         [
          "part",
          "'*'"
         ],
         [
          "b",
          "2"
         ],
         [
          "a",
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
          "stack",
          "[14]"
         ],
         [
          "part",
          "'*'"
         ],
         [
          "b",
          "2"
         ],
         [
          "a",
          "7"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ],
       [
        13,
        [
         [
          "stack",
          "[]"
         ],
         [
          "part",
          "'*'"
         ],
         [
          "b",
          "2"
         ],
         [
          "a",
          "7"
         ]
        ],
        "14\n",
        "One number is left: the answer."
       ]
      ]
     }
    ]
   },
   {
    "id": "memo",
    "title": "Never solve it twice",
    "glyph": "memo[n]",
    "blurb": "From forever to instant, with a dictionary",
    "steps": [
     {
      "kind": "code",
      "title": "Longer legs",
      "id": "memo-1",
      "text": "A robot climbs 1, 2 **or 3** stairs at a time. Write `ways(n)`: in how many ways can it climb n stairs?\n\n`ways(3)` is 4: 1+1+1, 1+2, 2+1 and 3. I'll ask for 100 stairs. Without a memo, that would take longer than the universe is old.",
      "code": "def ways(n):\n    if n == 0:\n        return 1\n    if n < 0:\n        return 0\n    return ways(n - 1) + ways(n - 2) + ways(n - 3)\n\nprint(ways(3))\n",
      "check": "f = fn(\"ways\")\nfor n, w in [(0,1),(1,1),(2,2),(3,4),(4,7),(10,274)]:\n    need(call(f, n) == w, f\"ways({n}) should be {w}, not {call(f, n)}.\")\ngot = fast(f, 100)\nneed(got == 180396380815100901214157639, f\"ways(100) isn't right. I got {got}.\")",
      "solution": "memo = {}\n\ndef ways(n):\n    if n == 0:\n        return 1\n    if n < 0:\n        return 0\n    if n not in memo:\n        memo[n] = ways(n - 1) + ways(n - 2) + ways(n - 3)\n    return memo[n]\n\nprint(ways(3))",
      "hints": [
       "Make `memo = {}` above the function. Look there before you do the last line.",
       "`if n not in memo: memo[n] = ...` and then `return memo[n]`."
      ]
     },
     {
      "kind": "predict",
      "title": "Greedy gets it wrong",
      "id": "memo-2",
      "text": "A shopkeeper always gives the biggest coin that fits. The coins are 4, 3 and 1. How many coins do they use for 6?",
      "code": "left = 6\nused = 0\nfor coin in [4, 3, 1]:\n    while left >= coin:\n        left -= coin\n        used += 1\nprint(used)\n",
      "options": [
       "2",
       "3",
       "4",
       "6"
      ],
      "why": "They give 4, 1, 1. But 3 + 3 needs only two coins. Grabbing the biggest first isn't always best, so we check them all.",
      "answer": 1
     },
     {
      "kind": "code",
      "title": "Fewest coins",
      "id": "memo-3",
      "text": "Write `fewest(coins, total)`: the smallest number of coins that make exactly `total`. If it can't be done, return -1. I'll try totals up to 5,000, so build up from 0.\n\nFor totals you can't make, `float(\"inf\")` is handy. It's a number bigger than every other number, and adding 1 to it changes nothing.",
      "code": "def fewest(coins, total):\n    best = [0]\n    return best[-1]\n\nprint(fewest([1, 3, 4], 6))\nprint(fewest([5, 10], 3))\n",
      "check": "f = fn(\"fewest\")\nfor a, w in [(([1,3,4],6),2),(([5,10],3),-1),(([2],0),0),(([1,5,10,25],63),6),(([4,6],14),3),(([7],14),2),(([6,4],2),-1),(([1,7,10],14),2)]:\n    need(call(f, *a) == w, f\"fewest{a} should be {w}, not {call(f, *a)}.\")\ngot = fast(f, [1, 5, 12, 25], 5000)\nneed(got == 200, f\"fewest([1, 5, 12, 25], 5000) should be 200, not {got}.\")",
      "solution": "def fewest(coins, total):\n    never = float(\"inf\")\n    best = [0]\n    for t in range(1, total + 1):\n        options = [never]\n        for c in coins:\n            if c <= t:\n                options.append(best[t - c] + 1)\n        best.append(min(options))\n    if best[total] == never:\n        return -1\n    return best[total]\n\nprint(fewest([1, 3, 4], 6))\nprint(fewest([5, 10], 3))",
      "hints": [
       "Follow the walkthrough. `min()` of an empty list is an error, so start `options` with `float(\"inf\")` in it.",
       "At the end: if `best[total]` is still `float(\"inf\")`, return -1."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: most bolts",
      "id": "memo-4",
      "text": "Write `most(grid)`: the most bolts a robot can collect from the top left to the bottom right, moving only right and down. The grid is a list of rows of numbers.\n\nI'll try a grid of 60 by 60. It has more routes than there are grains of sand on Earth.",
      "code": "def most(grid):\n    return sum(grid[0])\n\nprint(most([\n    [1, 5, 0],\n    [2, 1, 4],\n    [9, 0, 1],\n]))\n",
      "check": "f = fn(\"most\")\nfor g, w in [([[1,5,0],[2,1,4],[9,0,1]],13),([[7]],7),([[1,2,3]],6),([[1],[2],[3]],6),([[0,9],[1,0]],9),([[1,1,1],[9,9,1],[1,9,9]],37)]:\n    need(call(f, g) == w, f\"most({g}) should be {w}, not {call(f, g)}.\")\nbig = [[(x * 7 + y * 11) % 10 for x in range(60)] for y in range(60)]\nb = {}\nfor y in range(60):\n    for x in range(60):\n        b[x, y] = big[y][x] + max(b.get((x - 1, y), 0), b.get((x, y - 1), 0))\nneed(fast(f, big) == b[59, 59], \"The answer for the 60 by 60 grid isn't right.\")",
      "solution": "def most(grid):\n    best = {}\n    for y in range(len(grid)):\n        for x in range(len(grid[0])):\n            above = best.get((x, y - 1), 0)\n            left = best.get((x - 1, y), 0)\n            best[(x, y)] = max(above, left) + grid[y][x]\n    return best[(len(grid[0]) - 1, len(grid) - 1)]\n\nprint(most([\n    [1, 5, 0],\n    [2, 1, 4],\n    [9, 0, 1],\n]))",
      "hints": [
       "Two loops, `y` on the outside and `x` on the inside. Fill in `best[(x, y)]`.",
       "At the edge there's no \"above\" or no \"left\". `best.get((x, y - 1), 0)` gives 0 when it isn't there."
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
      "title": "The same question again",
      "text": "In Recursion you counted the ways up some stairs: `ways(n - 1) + ways(n - 2)`. It works, but for 40 stairs it takes minutes. Why?\n\nWatch which questions it asks. Even for 4 stairs it works out `ways(2)` **twice**. For 40 stairs it asks some questions millions of times, and forgets the answer each time.\n\n**Do these topics first:** Recursion and Dictionaries.",
      "walk": "asked = []\n\ndef ways(n):\n    asked.append(n)\n    if n <= 1:\n        return 1\n    return ways(n - 1) + ways(n - 2)\n\nprint(ways(3), asked)",
      "short": "Recursion that branches in two often asks the same thing again and again.",
      "trace": [
       [
        1,
        [
         [
          "asked",
          "[]"
         ]
        ],
        "",
        "We'll write down every question."
       ],
       [
        3,
        [
         [
          "asked",
          "[]"
         ]
        ],
        "",
        ""
       ],
       [
        9,
        [
         [
          "asked",
          "[]"
         ]
        ],
        "",
        "Ask for 3 stairs."
       ],
       [
        4,
        [
         [
          "in",
          "ways"
         ],
         [
          "asked",
          "[3]"
         ],
         [
          "n",
          "3"
         ]
        ],
        "",
        "Another question goes on the list."
       ],
       [
        5,
        [
         [
          "in",
          "ways"
         ],
         [
          "asked",
          "[3]"
         ],
         [
          "n",
          "3"
         ]
        ],
        "",
        "Is it the easy case?"
       ],
       [
        7,
        [
         [
          "in",
          "ways"
         ],
         [
          "asked",
          "[3]"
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
          "in",
          "ways"
         ],
         [
          "asked",
          "[3, 2]"
         ],
         [
          "n",
          "2"
         ]
        ],
        "",
        "Another question goes on the list."
       ],
       [
        5,
        [
         [
          "in",
          "ways"
         ],
         [
          "asked",
          "[3, 2]"
         ],
         [
          "n",
          "2"
         ]
        ],
        "",
        "Is it the easy case?"
       ],
       [
        7,
        [
         [
          "in",
          "ways"
         ],
         [
          "asked",
          "[3, 2]"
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
          "in",
          "ways"
         ],
         [
          "asked",
          "[3, 2, 1]"
         ],
         [
          "n",
          "1"
         ]
        ],
        "",
        "Another question goes on the list."
       ],
       [
        5,
        [
         [
          "in",
          "ways"
         ],
         [
          "asked",
          "[3, 2, 1]"
         ],
         [
          "n",
          "1"
         ]
        ],
        "",
        "Is it the easy case?"
       ],
       [
        6,
        [
         [
          "in",
          "ways"
         ],
         [
          "asked",
          "[3, 2, 1]"
         ],
         [
          "n",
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
        7,
        [
         [
          "in",
          "ways"
         ],
         [
          "asked",
          "[3, 2, 1]"
         ],
         [
          "n",
          "2"
         ]
        ],
        "",
        "Back on this line, now that the function has finished."
       ],
       [
        4,
        [
         [
          "in",
          "ways"
         ],
         [
          "asked",
          "[3, 2, 1, 0]"
         ],
         [
          "n",
          "0"
         ]
        ],
        "",
        "Another question goes on the list."
       ],
       [
        5,
        [
         [
          "in",
          "ways"
         ],
         [
          "asked",
          "[3, 2, 1, 0]"
         ],
         [
          "n",
          "0"
         ]
        ],
        "",
        "Is it the easy case?"
       ],
       [
        6,
        [
         [
          "in",
          "ways"
         ],
         [
          "asked",
          "[3, 2, 1, 0]"
         ],
         [
          "n",
          "0"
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
        7,
        [
         [
          "in",
          "ways"
         ],
         [
          "asked",
          "[3, 2, 1, 0]"
         ],
         [
          "n",
          "2"
         ],
         [
          "gives back",
          "2"
         ]
        ],
        "",
        "Back on this line, now that the function has finished."
       ],
       [
        7,
        [
         [
          "in",
          "ways"
         ],
         [
          "asked",
          "[3, 2, 1, 0]"
         ],
         [
          "n",
          "3"
         ]
        ],
        "",
        "Back on this line, now that the function has finished."
       ],
       [
        4,
        [
         [
          "in",
          "ways"
         ],
         [
          "asked",
          "[3, 2, 1, 0, 1]"
         ],
         [
          "n",
          "1"
         ]
        ],
        "",
        "Another question goes on the list."
       ],
       [
        5,
        [
         [
          "in",
          "ways"
         ],
         [
          "asked",
          "[3, 2, 1, 0, 1]"
         ],
         [
          "n",
          "1"
         ]
        ],
        "",
        "Is it the easy case?"
       ],
       [
        6,
        [
         [
          "in",
          "ways"
         ],
         [
          "asked",
          "[3, 2, 1, 0, 1]"
         ],
         [
          "n",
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
        7,
        [
         [
          "in",
          "ways"
         ],
         [
          "asked",
          "[3, 2, 1, 0, 1]"
         ],
         [
          "n",
          "3"
         ],
         [
          "gives back",
          "3"
         ]
        ],
        "",
        "Back on this line, now that the function has finished."
       ],
       [
        9,
        [
         [
          "asked",
          "[3, 2, 1, 0, 1]"
         ]
        ],
        "3 [3, 2, 1, 0, 1]\n",
        "Five questions for only 3 stairs, and 1 was asked twice. It gets much worse as n grows."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Write the answer down",
      "text": "So keep a notebook. Before you work something out, look in the notebook. When you've worked it out, write it in. It's a dictionary from the question to its answer, often called `memo`.\n\nThis one change turns minutes into a blink.",
      "walk": "memo = {}\n\ndef ways(n):\n    if n <= 1:\n        return 1\n    if n not in memo:\n        memo[n] = ways(n - 1) + ways(n - 2)\n    return memo[n]\n\nprint(ways(4))",
      "short": "Look in `memo` first. If it's not there, work it out **and store it**. Then return it.\n\nA notebook is only right for one set of rules. If the answers also depend on something else, like which coins there are, start an empty notebook inside the function.",
      "trace": [
       [
        1,
        [
         [
          "memo",
          "{}"
         ]
        ],
        "",
        "An empty notebook. It's outside the function, so every call shares it."
       ],
       [
        3,
        [
         [
          "memo",
          "{}"
         ]
        ],
        "",
        ""
       ],
       [
        10,
        [
         [
          "memo",
          "{}"
         ]
        ],
        "",
        "Ask for 4 stairs. The notebook is still empty."
       ],
       [
        4,
        [
         [
          "in",
          "ways"
         ],
         [
          "memo",
          "{}"
         ],
         [
          "n",
          "4"
         ]
        ],
        "",
        "Is it the easy case?"
       ],
       [
        6,
        [
         [
          "in",
          "ways"
         ],
         [
          "memo",
          "{}"
         ],
         [
          "n",
          "4"
         ]
        ],
        "",
        "Not in the notebook yet?"
       ],
       [
        7,
        [
         [
          "in",
          "ways"
         ],
         [
          "memo",
          "{}"
         ],
         [
          "n",
          "4"
         ]
        ],
        "",
        "Work it out and write it down."
       ],
       [
        4,
        [
         [
          "in",
          "ways"
         ],
         [
          "memo",
          "{}"
         ],
         [
          "n",
          "3"
         ]
        ],
        "",
        "Is it the easy case?"
       ],
       [
        6,
        [
         [
          "in",
          "ways"
         ],
         [
          "memo",
          "{}"
         ],
         [
          "n",
          "3"
         ]
        ],
        "",
        "Not in the notebook yet?"
       ],
       [
        7,
        [
         [
          "in",
          "ways"
         ],
         [
          "memo",
          "{}"
         ],
         [
          "n",
          "3"
         ]
        ],
        "",
        "Work it out and write it down."
       ],
       [
        4,
        [
         [
          "in",
          "ways"
         ],
         [
          "memo",
          "{}"
         ],
         [
          "n",
          "2"
         ]
        ],
        "",
        "Is it the easy case?"
       ],
       [
        6,
        [
         [
          "in",
          "ways"
         ],
         [
          "memo",
          "{}"
         ],
         [
          "n",
          "2"
         ]
        ],
        "",
        "Not in the notebook yet?"
       ],
       [
        7,
        [
         [
          "in",
          "ways"
         ],
         [
          "memo",
          "{}"
         ],
         [
          "n",
          "2"
         ]
        ],
        "",
        "Work it out and write it down."
       ],
       [
        4,
        [
         [
          "in",
          "ways"
         ],
         [
          "memo",
          "{}"
         ],
         [
          "n",
          "1"
         ]
        ],
        "",
        "Is it the easy case?"
       ],
       [
        5,
        [
         [
          "in",
          "ways"
         ],
         [
          "memo",
          "{}"
         ],
         [
          "n",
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
        4,
        [
         [
          "in",
          "ways"
         ],
         [
          "memo",
          "{}"
         ],
         [
          "n",
          "0"
         ]
        ],
        "",
        "Is it the easy case?"
       ],
       [
        5,
        [
         [
          "in",
          "ways"
         ],
         [
          "memo",
          "{}"
         ],
         [
          "n",
          "0"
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
        7,
        [
         [
          "in",
          "ways"
         ],
         [
          "memo",
          "{2: 2}"
         ],
         [
          "n",
          "2"
         ]
        ],
        "",
        "Back on this line, now that the function has finished."
       ],
       [
        8,
        [
         [
          "in",
          "ways"
         ],
         [
          "memo",
          "{2: 2}"
         ],
         [
          "n",
          "2"
         ],
         [
          "gives back",
          "2"
         ]
        ],
        "",
        "Read the answer from the notebook."
       ],
       [
        7,
        [
         [
          "in",
          "ways"
         ],
         [
          "memo",
          "{2: 2}"
         ],
         [
          "n",
          "3"
         ]
        ],
        "",
        "Back on this line, now that the function has finished."
       ],
       [
        4,
        [
         [
          "in",
          "ways"
         ],
         [
          "memo",
          "{2: 2}"
         ],
         [
          "n",
          "1"
         ]
        ],
        "",
        "Is it the easy case?"
       ],
       [
        5,
        [
         [
          "in",
          "ways"
         ],
         [
          "memo",
          "{2: 2}"
         ],
         [
          "n",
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
        7,
        [
         [
          "in",
          "ways"
         ],
         [
          "memo",
          "{2: 2, 3: 3}"
         ],
         [
          "n",
          "3"
         ]
        ],
        "",
        "Back on this line, now that the function has finished."
       ],
       [
        8,
        [
         [
          "in",
          "ways"
         ],
         [
          "memo",
          "{2: 2, 3: 3}"
         ],
         [
          "n",
          "3"
         ],
         [
          "gives back",
          "3"
         ]
        ],
        "",
        "Read the answer from the notebook."
       ],
       [
        7,
        [
         [
          "in",
          "ways"
         ],
         [
          "memo",
          "{2: 2, 3: 3}"
         ],
         [
          "n",
          "4"
         ]
        ],
        "",
        "Back on this line, now that the function has finished."
       ],
       [
        4,
        [
         [
          "in",
          "ways"
         ],
         [
          "memo",
          "{2: 2, 3: 3}"
         ],
         [
          "n",
          "2"
         ]
        ],
        "",
        "Is it the easy case?"
       ],
       [
        6,
        [
         [
          "in",
          "ways"
         ],
         [
          "memo",
          "{2: 2, 3: 3}"
         ],
         [
          "n",
          "2"
         ]
        ],
        "",
        "Not in the notebook yet?"
       ],
       [
        8,
        [
         [
          "in",
          "ways"
         ],
         [
          "memo",
          "{2: 2, 3: 3}"
         ],
         [
          "n",
          "2"
         ],
         [
          "gives back",
          "2"
         ]
        ],
        "",
        "Read the answer from the notebook."
       ],
       [
        7,
        [
         [
          "in",
          "ways"
         ],
         [
          "memo",
          "{2: 2, 3: 3, 4: 5}"
         ],
         [
          "n",
          "4"
         ]
        ],
        "",
        "Back on this line, now that the function has finished."
       ],
       [
        8,
        [
         [
          "in",
          "ways"
         ],
         [
          "memo",
          "{2: 2, 3: 3, 4: 5}"
         ],
         [
          "n",
          "4"
         ],
         [
          "gives back",
          "5"
         ]
        ],
        "",
        "Read the answer from the notebook."
       ],
       [
        10,
        [
         [
          "memo",
          "{2: 2, 3: 3, 4: 5}"
         ]
        ],
        "5\n",
        "ways(2) was worked out once. The second time it came from the notebook."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Start small and build up",
      "text": "You can also fill in the notebook from the bottom. No recursion at all: answer the smallest question first, then use it for the next one. This is called **dynamic programming**. It has another advantage: recursion that goes thousands of calls deep is stopped with a `RecursionError`, and a loop isn't.\n\nWhich coins make 6, using as few as possible? The coins are 1, 3 and 4. To make 6, the last coin was a 1, a 3 or a 4. So look at the answers for 5, 3 and 2, take the best, and add one coin.",
      "walk": "coins = [1, 3]\nbest = [0]\nfor total in range(1, 5):\n    options = [best[total - c] + 1 for c in coins if c <= total]\n    best.append(min(options))\nprint(best)",
      "short": "`best[total] = 1 + the smallest best[total - coin]`. Work from 0 upwards.",
      "trace": [
       [
        1,
        [
         [
          "coins",
          "[1, 3]"
         ]
        ],
        "",
        "Two kinds of coin, to keep it short."
       ],
       [
        2,
        [
         [
          "coins",
          "[1, 3]"
         ],
         [
          "best",
          "[0]"
         ]
        ],
        "",
        "To make 0, you need 0 coins. That's the start."
       ],
       [
        3,
        [
         [
          "coins",
          "[1, 3]"
         ],
         [
          "best",
          "[0]"
         ],
         [
          "total",
          "1"
         ]
        ],
        "",
        "The next total to work out."
       ],
       [
        4,
        [
         [
          "coins",
          "[1, 3]"
         ],
         [
          "best",
          "[0]"
         ],
         [
          "total",
          "1"
         ],
         [
          "options",
          "[1]"
         ]
        ],
        "",
        "For each coin that isn't too big: the coins for what's left, plus this one."
       ],
       [
        5,
        [
         [
          "coins",
          "[1, 3]"
         ],
         [
          "best",
          "[0, 1]"
         ],
         [
          "total",
          "1"
         ],
         [
          "options",
          "[1]"
         ]
        ],
        "",
        "Keep the smallest. Now the next totals can use it."
       ],
       [
        3,
        [
         [
          "coins",
          "[1, 3]"
         ],
         [
          "best",
          "[0, 1]"
         ],
         [
          "total",
          "2"
         ],
         [
          "options",
          "[1]"
         ]
        ],
        "",
        "The next total to work out."
       ],
       [
        4,
        [
         [
          "coins",
          "[1, 3]"
         ],
         [
          "best",
          "[0, 1]"
         ],
         [
          "total",
          "2"
         ],
         [
          "options",
          "[2]"
         ]
        ],
        "",
        "For each coin that isn't too big: the coins for what's left, plus this one."
       ],
       [
        5,
        [
         [
          "coins",
          "[1, 3]"
         ],
         [
          "best",
          "[0, 1, 2]"
         ],
         [
          "total",
          "2"
         ],
         [
          "options",
          "[2]"
         ]
        ],
        "",
        "Keep the smallest. Now the next totals can use it."
       ],
       [
        3,
        [
         [
          "coins",
          "[1, 3]"
         ],
         [
          "best",
          "[0, 1, 2]"
         ],
         [
          "total",
          "3"
         ],
         [
          "options",
          "[2]"
         ]
        ],
        "",
        "The next total to work out."
       ],
       [
        4,
        [
         [
          "coins",
          "[1, 3]"
         ],
         [
          "best",
          "[0, 1, 2]"
         ],
         [
          "total",
          "3"
         ],
         [
          "options",
          "[3, 1]"
         ]
        ],
        "",
        "For each coin that isn't too big: the coins for what's left, plus this one."
       ],
       [
        5,
        [
         [
          "coins",
          "[1, 3]"
         ],
         [
          "best",
          "[0, 1, 2, 1]"
         ],
         [
          "total",
          "3"
         ],
         [
          "options",
          "[3, 1]"
         ]
        ],
        "",
        "Keep the smallest. Now the next totals can use it."
       ],
       [
        3,
        [
         [
          "coins",
          "[1, 3]"
         ],
         [
          "best",
          "[0, 1, 2, 1]"
         ],
         [
          "total",
          "4"
         ],
         [
          "options",
          "[3, 1]"
         ]
        ],
        "",
        "The next total to work out."
       ],
       [
        4,
        [
         [
          "coins",
          "[1, 3]"
         ],
         [
          "best",
          "[0, 1, 2, 1]"
         ],
         [
          "total",
          "4"
         ],
         [
          "options",
          "[2, 2]"
         ]
        ],
        "",
        "For each coin that isn't too big: the coins for what's left, plus this one."
       ],
       [
        5,
        [
         [
          "coins",
          "[1, 3]"
         ],
         [
          "best",
          "[0, 1, 2, 1, 2]"
         ],
         [
          "total",
          "4"
         ],
         [
          "options",
          "[2, 2]"
         ]
        ],
        "",
        "Keep the smallest. Now the next totals can use it."
       ],
       [
        3,
        [
         [
          "coins",
          "[1, 3]"
         ],
         [
          "best",
          "[0, 1, 2, 1, 2]"
         ],
         [
          "total",
          "4"
         ],
         [
          "options",
          "[2, 2]"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ],
       [
        6,
        [
         [
          "coins",
          "[1, 3]"
         ],
         [
          "best",
          "[0, 1, 2, 1, 2]"
         ],
         [
          "total",
          "4"
         ],
         [
          "options",
          "[2, 2]"
         ]
        ],
        "[0, 1, 2, 1, 2]\n",
        "4 needs two coins: 3 and 1."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "The same idea on a grid",
      "text": "A robot starts in the top left corner and moves only right or down. Each square holds some bolts. What's the most it can collect?\n\nThere are far too many routes to try. But look at one square: the robot came from **above** or from the **left**. If you know the best for both, take the bigger and add this square's bolts. So go through the grid from the top left, and every answer is ready when you need it.",
      "walk": "grid = [[1, 5], [2, 1]]\nbest = {(0, 0): 1}\nbest[(1, 0)] = best[(0, 0)] + grid[0][1]\nbest[(0, 1)] = best[(0, 0)] + grid[1][0]\nabove = best[(1, 0)]\nleft = best[(0, 1)]\nbest[(1, 1)] = max(above, left) + grid[1][1]\nprint(best[(1, 1)])",
      "short": "`best here = max(best above, best left) + what's here`",
      "trace": [
       [
        1,
        [
         [
          "grid",
          "[[1, 5], [2, 1]]"
         ]
        ],
        "",
        "Two rows. Remember: `grid[y][x]`."
       ],
       [
        2,
        [
         [
          "grid",
          "[[1, 5], [2, 1]]"
         ],
         [
          "best",
          "{(0, 0): 1}"
         ]
        ],
        "",
        "The best for the start is what's lying there. The keys are `(x, y)`."
       ],
       [
        3,
        [
         [
          "grid",
          "[[1, 5], [2, 1]]"
         ],
         [
          "best",
          "{(0, 0): 1, (1, 0): 6}"
         ]
        ],
        "",
        "The top row can only be reached from the left."
       ],
       [
        4,
        [
         [
          "grid",
          "[[1, 5], [2, 1]]"
         ],
         [
          "best",
          "{(0, 0): 1, (1, 0): 6, (0, 1): 3}"
         ]
        ],
        "",
        "The left column can only be reached from above."
       ],
       [
        5,
        [
         [
          "grid",
          "[[1, 5], [2, 1]]"
         ],
         [
          "best",
          "{(0, 0): 1, (1, 0): 6, (0, 1): 3}"
         ],
         [
          "above",
          "6"
         ]
        ],
        "",
        "Two ways into the last square."
       ],
       [
        6,
        [
         [
          "grid",
          "[[1, 5], [2, 1]]"
         ],
         [
          "best",
          "{(0, 0): 1, (1, 0): 6, (0, 1): 3}"
         ],
         [
          "above",
          "6"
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
        7,
        [
         [
          "grid",
          "[[1, 5], [2, 1]]"
         ],
         [
          "best",
          "{(0, 0): 1, (1, 0): 6, (0, 1): 3, (1, 1): 7}"
         ],
         [
          "above",
          "6"
         ],
         [
          "left",
          "3"
         ]
        ],
        "",
        "Take the better one, and add this square."
       ],
       [
        8,
        [
         [
          "grid",
          "[[1, 5], [2, 1]]"
         ],
         [
          "best",
          "{(0, 0): 1, (1, 0): 6, (0, 1): 3, (1, 1): 7}"
         ],
         [
          "above",
          "6"
         ],
         [
          "left",
          "3"
         ]
        ],
        "7\n",
        ""
       ]
      ]
     }
    ]
   },
   {
    "id": "undo",
    "title": "Try, then undo",
    "glyph": "picks.pop()",
    "blurb": "Search every possibility without getting lost",
    "steps": [
     {
      "kind": "code",
      "title": "Every order",
      "id": "undo-1",
      "text": "Three robots are waiting in a line. How many different lines are there? Write `orders(items)`: a list with every possible order. Each order is a list.\n\n`orders([1, 2])` is `[[1, 2], [2, 1]]`. It doesn't matter which order comes first in your list. All the items are different.\n\nWhen you save an order, save a **copy**: `found.append(line.copy())`. The original goes on changing.",
      "code": "def orders(items):\n    found = []\n    line = []\n\n    def build():\n        pass\n\n    build()\n    return found\n\nprint(orders([\"Ash\", \"Bit\", \"Cog\"]))\n",
      "check": "f = fn(\"orders\")\nimport itertools\nfor a in ([1,2],[1,2,3],[\"x\"],[1,2,3,4]):\n    got = call(f, a)\n    need(isinstance(got, list), \"orders should return a list.\")\n    want = [list(p) for p in itertools.permutations(a)]\n    g = [list(p) for p in got]\n    need(all(len(p) == len(a) for p in g), f\"Each order of {a} should have {len(a)} items. I got {got[:3]}.\")\n    need(len(g) == len(want), f\"{a} has {len(want)} orders, and I got {len(g)}.\")\n    need(sorted(g) == sorted(want), f\"For {a}, some orders are missing and some come twice.\")\nneed(\"itertools\" not in code, \"It works. Now do it yourself, without itertools.\")",
      "solution": "def orders(items):\n    found = []\n    line = []\n\n    def build():\n        if len(line) == len(items):\n            found.append(line.copy())\n            return\n        for item in items:\n            if item not in line:\n                line.append(item)\n                build()\n                line.pop()\n\n    build()\n    return found\n\nprint(orders([\"Ash\", \"Bit\", \"Cog\"]))",
      "hints": [
       "The line is finished when `len(line) == len(items)`. Save a copy and return.",
       "Otherwise, for each item that isn't in the line yet: append it, call `build()`, pop it."
      ]
     },
     {
      "kind": "code",
      "title": "Pack it exactly",
      "id": "undo-2",
      "text": "Write `pack(weights, target)`. Pick some of the weights so that they add up to **exactly** `target`, and return them as a list. You can use each weight **once**. If it can't be done, return `None`.\n\n`pack([7, 5, 4, 2], 11)` can be `[7, 4]` or `[5, 4, 2]`. Any right answer is fine. All the weights are bigger than 0.",
      "code": "def pack(weights, target):\n    picks = []\n\n    def fill(i, left):\n        # weights before position i are already decided\n        return False\n\n    if fill(0, target):\n        return picks\n    return None\n\nprint(pack([7, 5, 4, 2], 11))\n",
      "check": "f = fn(\"pack\")\nfrom collections import Counter\nfor w, t, ok in [([7,5,4,2],11,1),([3,3,3],6,1),([5,5],15,0),([1,2,3],7,0),([8],8,1),([9,8,7,6],13,1),([4,6],5,0),([2,4,6,8,10],30,1)]:\n    got = call(f, w, t)\n    if not ok:\n        need(got is None, f\"pack({w}, {t}) can't be done, so it should be None. I got {got}.\")\n    else:\n        need(got is not None, f\"pack({w}, {t}) can be done, and I got None.\")\n        need(sum(got) == t, f\"pack({w}, {t}) gave {got}, and that adds up to {sum(got)}.\")\n        need(not Counter(got) - Counter(w), f\"pack({w}, {t}) gave {got}, but you can use each weight only once.\")",
      "solution": "def pack(weights, target):\n    picks = []\n\n    def fill(i, left):\n        if left == 0:\n            return True\n        if i == len(weights) or left < 0:\n            return False\n        picks.append(weights[i])\n        if fill(i + 1, left - weights[i]):\n            return True\n        picks.pop()\n        return fill(i + 1, left)\n\n    if fill(0, target):\n        return picks\n    return None\n\nprint(pack([7, 5, 4, 2], 11))",
      "hints": [
       "Two easy cases: `left == 0` is solved. `i == len(weights)` or `left < 0` is a dead end. Check for solved first.",
       "Two choices for `weights[i]`. Take it: append, and call `fill(i + 1, left - weights[i])`. If that fails, pop it.",
       "Or leave it: `return fill(i + 1, left)`."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: queens",
      "id": "undo-3",
      "text": "Write `queens(n)`. Put n queens on an n by n board so that no queen can attack another. Return the list of columns, one for each row. If there's no way, return `None`.\n\n`queens(4)` can be `[1, 3, 0, 2]`. I'll go up to a board of 12. Already for a board of 8 there are over 16 million ways to put one queen in each row, so check each queen **before** you go on.",
      "code": "def queens(n):\n    cols = []\n\n    def safe(col):\n        return True\n\n    def place():\n        return False\n\n    if place():\n        return cols\n    return None\n\nprint(queens(4))\nprint(queens(8))\n",
      "check": "f = fn(\"queens\")\nfor n in (1, 4, 5, 6, 8):\n    got = fast(f, n, seconds=3)\n    need(got is not None, f\"queens({n}) has an answer, and I got None.\")\n    need(len(got) == n and all(isinstance(c, int) and 0 <= c < n for c in got), f\"queens({n}) should be a list of {n} columns from 0 to {n - 1}. I got {got}.\")\n    for a in range(n):\n        for b in range(a):\n            need(got[a] != got[b] and abs(got[a] - got[b]) != a - b, f\"queens({n}) gave {got}, but the queens in rows {b} and {a} can attack each other.\")\nfast(f, 12)\nneed(call(f, 3) is None, \"On a 3 by 3 board it can't be done, so queens(3) should be None.\")",
      "solution": "def queens(n):\n    cols = []\n\n    def safe(col):\n        row = len(cols)\n        for r, c in enumerate(cols):\n            if c == col or abs(c - col) == row - r:\n                return False\n        return True\n\n    def place():\n        if len(cols) == n:\n            return True\n        for col in range(n):\n            if safe(col):\n                cols.append(col)\n                if place():\n                    return True\n                cols.pop()\n        return False\n\n    if place():\n        return cols\n    return None\n\nprint(queens(4))\nprint(queens(8))",
      "hints": [
       "In both functions, `len(cols)` is the row you're about to fill.",
       "`place()`: if `len(cols) == n`, it's solved. Otherwise try each column: if it's safe, append, call `place()`, return True if that worked, and pop if not."
      ]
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
      "title": "In a maze with a piece of string",
      "text": "How do you search a maze properly? At each fork you pick a way and go on. Dead end? Go back to the last fork and take the other way. You **choose**, you **explore**, you **undo**.\n\nRecursion does this for you, because each call remembers its own fork. This is called **backtracking**. Here we find every meal on a menu: one dish from each course.\n\n**Do these topics first:** Recursion, and Decorators, for functions inside functions.",
      "walk": "menu = [[\"pie\", \"soup\"], [\"cake\"]]\nplate = []\n\ndef order(course):\n    if course == 2:\n        print(plate)\n    else:\n        for dish in menu[course]:\n            plate.append(dish)\n            order(course + 1)\n            plate.pop()\n\norder(0)",
      "short": "For each choice: **do it**, call yourself, **undo it**.",
      "trace": [
       [
        1,
        [
         [
          "menu",
          "[['pie', 'soup'], ['cake']]"
         ]
        ],
        "",
        "The first course has two dishes and the second has one."
       ],
       [
        2,
        [
         [
          "menu",
          "[['pie', 'soup'], ['cake']]"
         ],
         [
          "plate",
          "[]"
         ]
        ],
        "",
        "The plate is outside the function, so every call shares it."
       ],
       [
        4,
        [
         [
          "menu",
          "[['pie', 'soup'], ['cake']]"
         ],
         [
          "plate",
          "[]"
         ]
        ],
        "",
        ""
       ],
       [
        13,
        [
         [
          "menu",
          "[['pie', 'soup'], ['cake']]"
         ],
         [
          "plate",
          "[]"
         ]
        ],
        "",
        "Start with course 0."
       ],
       [
        5,
        [
         [
          "in",
          "order"
         ],
         [
          "plate",
          "[]"
         ],
         [
          "menu",
          "[['pie', 'soup'], ['cake']]"
         ],
         [
          "course",
          "0"
         ]
        ],
        "",
        "Have we chosen from both courses?"
       ],
       [
        8,
        [
         [
          "in",
          "order"
         ],
         [
          "plate",
          "[]"
         ],
         [
          "menu",
          "[['pie', 'soup'], ['cake']]"
         ],
         [
          "course",
          "0"
         ],
         [
          "dish",
          "'pie'"
         ]
        ],
        "",
        "Try the next dish of this course."
       ],
       [
        9,
        [
         [
          "in",
          "order"
         ],
         [
          "plate",
          "['pie']"
         ],
         [
          "menu",
          "[['pie', 'soup'], ['cake']]"
         ],
         [
          "course",
          "0"
         ],
         [
          "dish",
          "'pie'"
         ]
        ],
        "",
        "Choose."
       ],
       [
        10,
        [
         [
          "in",
          "order"
         ],
         [
          "plate",
          "['pie']"
         ],
         [
          "menu",
          "[['pie', 'soup'], ['cake']]"
         ],
         [
          "course",
          "0"
         ],
         [
          "dish",
          "'pie'"
         ]
        ],
        "",
        "Explore: go on to the next course."
       ],
       [
        5,
        [
         [
          "in",
          "order"
         ],
         [
          "plate",
          "['pie']"
         ],
         [
          "menu",
          "[['pie', 'soup'], ['cake']]"
         ],
         [
          "course",
          "1"
         ]
        ],
        "",
        "Have we chosen from both courses?"
       ],
       [
        8,
        [
         [
          "in",
          "order"
         ],
         [
          "plate",
          "['pie']"
         ],
         [
          "menu",
          "[['pie', 'soup'], ['cake']]"
         ],
         [
          "course",
          "1"
         ],
         [
          "dish",
          "'cake'"
         ]
        ],
        "",
        "Try the next dish of this course."
       ],
       [
        9,
        [
         [
          "in",
          "order"
         ],
         [
          "plate",
          "['pie', 'cake']"
         ],
         [
          "menu",
          "[['pie', 'soup'], ['cake']]"
         ],
         [
          "course",
          "1"
         ],
         [
          "dish",
          "'cake'"
         ]
        ],
        "",
        "Choose."
       ],
       [
        10,
        [
         [
          "in",
          "order"
         ],
         [
          "plate",
          "['pie', 'cake']"
         ],
         [
          "menu",
          "[['pie', 'soup'], ['cake']]"
         ],
         [
          "course",
          "1"
         ],
         [
          "dish",
          "'cake'"
         ]
        ],
        "",
        "Explore: go on to the next course."
       ],
       [
        5,
        [
         [
          "in",
          "order"
         ],
         [
          "plate",
          "['pie', 'cake']"
         ],
         [
          "menu",
          "[['pie', 'soup'], ['cake']]"
         ],
         [
          "course",
          "2"
         ]
        ],
        "",
        "Have we chosen from both courses?"
       ],
       [
        6,
        [
         [
          "in",
          "order"
         ],
         [
          "plate",
          "['pie', 'cake']"
         ],
         [
          "menu",
          "[['pie', 'soup'], ['cake']]"
         ],
         [
          "course",
          "2"
         ]
        ],
        "['pie', 'cake']\n",
        "A whole meal. Show it."
       ],
       [
        11,
        [
         [
          "in",
          "order"
         ],
         [
          "plate",
          "['pie']"
         ],
         [
          "menu",
          "[['pie', 'soup'], ['cake']]"
         ],
         [
          "course",
          "1"
         ],
         [
          "dish",
          "'cake'"
         ]
        ],
        "",
        "Undo. The plate is as it was before we chose."
       ],
       [
        8,
        [
         [
          "in",
          "order"
         ],
         [
          "plate",
          "['pie']"
         ],
         [
          "menu",
          "[['pie', 'soup'], ['cake']]"
         ],
         [
          "course",
          "1"
         ],
         [
          "dish",
          "'cake'"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ],
       [
        11,
        [
         [
          "in",
          "order"
         ],
         [
          "plate",
          "[]"
         ],
         [
          "menu",
          "[['pie', 'soup'], ['cake']]"
         ],
         [
          "course",
          "0"
         ],
         [
          "dish",
          "'pie'"
         ]
        ],
        "",
        "Undo. The plate is as it was before we chose."
       ],
       [
        8,
        [
         [
          "in",
          "order"
         ],
         [
          "plate",
          "[]"
         ],
         [
          "menu",
          "[['pie', 'soup'], ['cake']]"
         ],
         [
          "course",
          "0"
         ],
         [
          "dish",
          "'soup'"
         ]
        ],
        "",
        "Try the next dish of this course."
       ],
       [
        9,
        [
         [
          "in",
          "order"
         ],
         [
          "plate",
          "['soup']"
         ],
         [
          "menu",
          "[['pie', 'soup'], ['cake']]"
         ],
         [
          "course",
          "0"
         ],
         [
          "dish",
          "'soup'"
         ]
        ],
        "",
        "Choose."
       ],
       [
        10,
        [
         [
          "in",
          "order"
         ],
         [
          "plate",
          "['soup']"
         ],
         [
          "menu",
          "[['pie', 'soup'], ['cake']]"
         ],
         [
          "course",
          "0"
         ],
         [
          "dish",
          "'soup'"
         ]
        ],
        "",
        "Explore: go on to the next course."
       ],
       [
        5,
        [
         [
          "in",
          "order"
         ],
         [
          "plate",
          "['soup']"
         ],
         [
          "menu",
          "[['pie', 'soup'], ['cake']]"
         ],
         [
          "course",
          "1"
         ]
        ],
        "",
        "Have we chosen from both courses?"
       ],
       [
        8,
        [
         [
          "in",
          "order"
         ],
         [
          "plate",
          "['soup']"
         ],
         [
          "menu",
          "[['pie', 'soup'], ['cake']]"
         ],
         [
          "course",
          "1"
         ],
         [
          "dish",
          "'cake'"
         ]
        ],
        "",
        "Try the next dish of this course."
       ],
       [
        9,
        [
         [
          "in",
          "order"
         ],
         [
          "plate",
          "['soup', 'cake']"
         ],
         [
          "menu",
          "[['pie', 'soup'], ['cake']]"
         ],
         [
          "course",
          "1"
         ],
         [
          "dish",
          "'cake'"
         ]
        ],
        "",
        "Choose."
       ],
       [
        10,
        [
         [
          "in",
          "order"
         ],
         [
          "plate",
          "['soup', 'cake']"
         ],
         [
          "menu",
          "[['pie', 'soup'], ['cake']]"
         ],
         [
          "course",
          "1"
         ],
         [
          "dish",
          "'cake'"
         ]
        ],
        "",
        "Explore: go on to the next course."
       ],
       [
        5,
        [
         [
          "in",
          "order"
         ],
         [
          "plate",
          "['soup', 'cake']"
         ],
         [
          "menu",
          "[['pie', 'soup'], ['cake']]"
         ],
         [
          "course",
          "2"
         ]
        ],
        "",
        "Have we chosen from both courses?"
       ],
       [
        6,
        [
         [
          "in",
          "order"
         ],
         [
          "plate",
          "['soup', 'cake']"
         ],
         [
          "menu",
          "[['pie', 'soup'], ['cake']]"
         ],
         [
          "course",
          "2"
         ]
        ],
        "['soup', 'cake']\n",
        "A whole meal. Show it."
       ],
       [
        11,
        [
         [
          "in",
          "order"
         ],
         [
          "plate",
          "['soup']"
         ],
         [
          "menu",
          "[['pie', 'soup'], ['cake']]"
         ],
         [
          "course",
          "1"
         ],
         [
          "dish",
          "'cake'"
         ]
        ],
        "",
        "Undo. The plate is as it was before we chose."
       ],
       [
        8,
        [
         [
          "in",
          "order"
         ],
         [
          "plate",
          "['soup']"
         ],
         [
          "menu",
          "[['pie', 'soup'], ['cake']]"
         ],
         [
          "course",
          "1"
         ],
         [
          "dish",
          "'cake'"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ],
       [
        11,
        [
         [
          "in",
          "order"
         ],
         [
          "plate",
          "[]"
         ],
         [
          "menu",
          "[['pie', 'soup'], ['cake']]"
         ],
         [
          "course",
          "0"
         ],
         [
          "dish",
          "'soup'"
         ]
        ],
        "",
        "Undo. The plate is as it was before we chose."
       ],
       [
        8,
        [
         [
          "in",
          "order"
         ],
         [
          "plate",
          "[]"
         ],
         [
          "menu",
          "[['pie', 'soup'], ['cake']]"
         ],
         [
          "course",
          "0"
         ],
         [
          "dish",
          "'soup'"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Stop at the first answer",
      "text": "Often you want just **one** answer. Then let the function say whether it worked: return `True` when it's solved, and `False` when it's a dead end.\n\nIf the call inside comes back with `True`, return `True` straight away and don't undo anything. The answer is still in the list.",
      "walk": "picks = []\n\ndef fill(space, sizes):\n    if space == 0:\n        return True\n    for s in sizes:\n        if s <= space:\n            picks.append(s)\n            if fill(space - s, sizes):\n                return True\n            picks.pop()\n    return False\n\nprint(fill(3, [2, 3]), picks)",
      "short": "`if explore(): return True`, then undo. After the loop, `return False`.",
      "trace": [
       [
        1,
        [
         [
          "picks",
          "[]"
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "picks",
          "[]"
         ]
        ],
        "",
        ""
       ],
       [
        14,
        [
         [
          "picks",
          "[]"
         ]
        ],
        "",
        "Fill 3, with twos and threes."
       ],
       [
        4,
        [
         [
          "in",
          "fill"
         ],
         [
          "picks",
          "[]"
         ],
         [
          "space",
          "3"
         ],
         [
          "sizes",
          "[2, 3]"
         ]
        ],
        "",
        "Exactly full?"
       ],
       [
        6,
        [
         [
          "in",
          "fill"
         ],
         [
          "picks",
          "[]"
         ],
         [
          "space",
          "3"
         ],
         [
          "sizes",
          "[2, 3]"
         ],
         [
          "s",
          "2"
         ]
        ],
        "",
        "Try the next size."
       ],
       [
        7,
        [
         [
          "in",
          "fill"
         ],
         [
          "picks",
          "[]"
         ],
         [
          "space",
          "3"
         ],
         [
          "sizes",
          "[2, 3]"
         ],
         [
          "s",
          "2"
         ]
        ],
        "",
        "Does it fit?"
       ],
       [
        8,
        [
         [
          "in",
          "fill"
         ],
         [
          "picks",
          "[2]"
         ],
         [
          "space",
          "3"
         ],
         [
          "sizes",
          "[2, 3]"
         ],
         [
          "s",
          "2"
         ]
        ],
        "",
        "Choose it."
       ],
       [
        9,
        [
         [
          "in",
          "fill"
         ],
         [
          "picks",
          "[2]"
         ],
         [
          "space",
          "3"
         ],
         [
          "sizes",
          "[2, 3]"
         ],
         [
          "s",
          "2"
         ]
        ],
        "",
        "Can the rest be filled?"
       ],
       [
        4,
        [
         [
          "in",
          "fill"
         ],
         [
          "picks",
          "[2]"
         ],
         [
          "space",
          "1"
         ],
         [
          "sizes",
          "[2, 3]"
         ]
        ],
        "",
        "Exactly full?"
       ],
       [
        6,
        [
         [
          "in",
          "fill"
         ],
         [
          "picks",
          "[2]"
         ],
         [
          "space",
          "1"
         ],
         [
          "sizes",
          "[2, 3]"
         ],
         [
          "s",
          "2"
         ]
        ],
        "",
        "Try the next size."
       ],
       [
        7,
        [
         [
          "in",
          "fill"
         ],
         [
          "picks",
          "[2]"
         ],
         [
          "space",
          "1"
         ],
         [
          "sizes",
          "[2, 3]"
         ],
         [
          "s",
          "2"
         ]
        ],
        "",
        "Does it fit?"
       ],
       [
        6,
        [
         [
          "in",
          "fill"
         ],
         [
          "picks",
          "[2]"
         ],
         [
          "space",
          "1"
         ],
         [
          "sizes",
          "[2, 3]"
         ],
         [
          "s",
          "3"
         ]
        ],
        "",
        "Try the next size."
       ],
       [
        7,
        [
         [
          "in",
          "fill"
         ],
         [
          "picks",
          "[2]"
         ],
         [
          "space",
          "1"
         ],
         [
          "sizes",
          "[2, 3]"
         ],
         [
          "s",
          "3"
         ]
        ],
        "",
        "Does it fit?"
       ],
       [
        6,
        [
         [
          "in",
          "fill"
         ],
         [
          "picks",
          "[2]"
         ],
         [
          "space",
          "1"
         ],
         [
          "sizes",
          "[2, 3]"
         ],
         [
          "s",
          "3"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ],
       [
        12,
        [
         [
          "in",
          "fill"
         ],
         [
          "picks",
          "[2]"
         ],
         [
          "space",
          "1"
         ],
         [
          "sizes",
          "[2, 3]"
         ],
         [
          "s",
          "3"
         ],
         [
          "gives back",
          "False"
         ]
        ],
        "",
        "Nothing worked from here."
       ],
       [
        11,
        [
         [
          "in",
          "fill"
         ],
         [
          "picks",
          "[]"
         ],
         [
          "space",
          "3"
         ],
         [
          "sizes",
          "[2, 3]"
         ],
         [
          "s",
          "2"
         ]
        ],
        "",
        "That was a dead end, so undo the choice."
       ],
       [
        6,
        [
         [
          "in",
          "fill"
         ],
         [
          "picks",
          "[]"
         ],
         [
          "space",
          "3"
         ],
         [
          "sizes",
          "[2, 3]"
         ],
         [
          "s",
          "3"
         ]
        ],
        "",
        "Try the next size."
       ],
       [
        7,
        [
         [
          "in",
          "fill"
         ],
         [
          "picks",
          "[]"
         ],
         [
          "space",
          "3"
         ],
         [
          "sizes",
          "[2, 3]"
         ],
         [
          "s",
          "3"
         ]
        ],
        "",
        "Does it fit?"
       ],
       [
        8,
        [
         [
          "in",
          "fill"
         ],
         [
          "picks",
          "[3]"
         ],
         [
          "space",
          "3"
         ],
         [
          "sizes",
          "[2, 3]"
         ],
         [
          "s",
          "3"
         ]
        ],
        "",
        "Choose it."
       ],
       [
        9,
        [
         [
          "in",
          "fill"
         ],
         [
          "picks",
          "[3]"
         ],
         [
          "space",
          "3"
         ],
         [
          "sizes",
          "[2, 3]"
         ],
         [
          "s",
          "3"
         ]
        ],
        "",
        "Can the rest be filled?"
       ],
       [
        4,
        [
         [
          "in",
          "fill"
         ],
         [
          "picks",
          "[3]"
         ],
         [
          "space",
          "0"
         ],
         [
          "sizes",
          "[2, 3]"
         ]
        ],
        "",
        "Exactly full?"
       ],
       [
        5,
        [
         [
          "in",
          "fill"
         ],
         [
          "picks",
          "[3]"
         ],
         [
          "space",
          "0"
         ],
         [
          "sizes",
          "[2, 3]"
         ],
         [
          "gives back",
          "True"
         ]
        ],
        "",
        "Yes! Tell whoever called us."
       ],
       [
        10,
        [
         [
          "in",
          "fill"
         ],
         [
          "picks",
          "[3]"
         ],
         [
          "space",
          "3"
         ],
         [
          "sizes",
          "[2, 3]"
         ],
         [
          "s",
          "3"
         ],
         [
          "gives back",
          "True"
         ]
        ],
        "",
        "It worked, so pass the good news up. No undo."
       ],
       [
        14,
        [
         [
          "picks",
          "[3]"
         ]
        ],
        "True [3]\n",
        "2 was a dead end, because 1 was left over. A single 3 fits."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Take it or leave it",
      "text": "In the last lesson a size could be used again and again. What if there's only **one** of each thing?\n\nThen go through the things one by one, and ask a yes or no question about each: take it, or leave it? `i` says which thing you're looking at. Both answers go on to `i + 1`, so nothing is ever used twice.",
      "walk": "items = [\"map\", \"rope\"]\nbag = []\n\ndef choose(i):\n    if i == len(items):\n        print(bag)\n    else:\n        bag.append(items[i])\n        choose(i + 1)\n        bag.pop()\n        choose(i + 1)\n\nchoose(0)",
      "short": "Take it: append, go on to `i + 1`, pop. Leave it: go on to `i + 1`.",
      "trace": [
       [
        1,
        [
         [
          "items",
          "['map', 'rope']"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "items",
          "['map', 'rope']"
         ],
         [
          "bag",
          "[]"
         ]
        ],
        "",
        ""
       ],
       [
        4,
        [
         [
          "items",
          "['map', 'rope']"
         ],
         [
          "bag",
          "[]"
         ]
        ],
        "",
        ""
       ],
       [
        13,
        [
         [
          "items",
          "['map', 'rope']"
         ],
         [
          "bag",
          "[]"
         ]
        ],
        "",
        "Start with item 0."
       ],
       [
        5,
        [
         [
          "in",
          "choose"
         ],
         [
          "items",
          "['map', 'rope']"
         ],
         [
          "bag",
          "[]"
         ],
         [
          "i",
          "0"
         ]
        ],
        "",
        "Have we decided about everything?"
       ],
       [
        8,
        [
         [
          "in",
          "choose"
         ],
         [
          "items",
          "['map', 'rope']"
         ],
         [
          "bag",
          "['map']"
         ],
         [
          "i",
          "0"
         ]
        ],
        "",
        "**Take** it."
       ],
       [
        9,
        [
         [
          "in",
          "choose"
         ],
         [
          "items",
          "['map', 'rope']"
         ],
         [
          "bag",
          "['map']"
         ],
         [
          "i",
          "0"
         ]
        ],
        "",
        "Then decide about the rest."
       ],
       [
        5,
        [
         [
          "in",
          "choose"
         ],
         [
          "items",
          "['map', 'rope']"
         ],
         [
          "bag",
          "['map']"
         ],
         [
          "i",
          "1"
         ]
        ],
        "",
        "Have we decided about everything?"
       ],
       [
        8,
        [
         [
          "in",
          "choose"
         ],
         [
          "items",
          "['map', 'rope']"
         ],
         [
          "bag",
          "['map', 'rope']"
         ],
         [
          "i",
          "1"
         ]
        ],
        "",
        "**Take** it."
       ],
       [
        9,
        [
         [
          "in",
          "choose"
         ],
         [
          "items",
          "['map', 'rope']"
         ],
         [
          "bag",
          "['map', 'rope']"
         ],
         [
          "i",
          "1"
         ]
        ],
        "",
        "Then decide about the rest."
       ],
       [
        5,
        [
         [
          "in",
          "choose"
         ],
         [
          "items",
          "['map', 'rope']"
         ],
         [
          "bag",
          "['map', 'rope']"
         ],
         [
          "i",
          "2"
         ]
        ],
        "",
        "Have we decided about everything?"
       ],
       [
        6,
        [
         [
          "in",
          "choose"
         ],
         [
          "items",
          "['map', 'rope']"
         ],
         [
          "bag",
          "['map', 'rope']"
         ],
         [
          "i",
          "2"
         ]
        ],
        "['map', 'rope']\n",
        "One way to pack the bag."
       ],
       [
        10,
        [
         [
          "in",
          "choose"
         ],
         [
          "items",
          "['map', 'rope']"
         ],
         [
          "bag",
          "['map']"
         ],
         [
          "i",
          "1"
         ]
        ],
        "",
        "Undo."
       ],
       [
        11,
        [
         [
          "in",
          "choose"
         ],
         [
          "items",
          "['map', 'rope']"
         ],
         [
          "bag",
          "['map']"
         ],
         [
          "i",
          "1"
         ]
        ],
        "",
        "Now **leave** it, and decide about the rest again."
       ],
       [
        5,
        [
         [
          "in",
          "choose"
         ],
         [
          "items",
          "['map', 'rope']"
         ],
         [
          "bag",
          "['map']"
         ],
         [
          "i",
          "2"
         ]
        ],
        "",
        "Have we decided about everything?"
       ],
       [
        6,
        [
         [
          "in",
          "choose"
         ],
         [
          "items",
          "['map', 'rope']"
         ],
         [
          "bag",
          "['map']"
         ],
         [
          "i",
          "2"
         ]
        ],
        "['map']\n",
        "One way to pack the bag."
       ],
       [
        10,
        [
         [
          "in",
          "choose"
         ],
         [
          "items",
          "['map', 'rope']"
         ],
         [
          "bag",
          "[]"
         ],
         [
          "i",
          "0"
         ]
        ],
        "",
        "Undo."
       ],
       [
        11,
        [
         [
          "in",
          "choose"
         ],
         [
          "items",
          "['map', 'rope']"
         ],
         [
          "bag",
          "[]"
         ],
         [
          "i",
          "0"
         ]
        ],
        "",
        "Now **leave** it, and decide about the rest again."
       ],
       [
        5,
        [
         [
          "in",
          "choose"
         ],
         [
          "items",
          "['map', 'rope']"
         ],
         [
          "bag",
          "[]"
         ],
         [
          "i",
          "1"
         ]
        ],
        "",
        "Have we decided about everything?"
       ],
       [
        8,
        [
         [
          "in",
          "choose"
         ],
         [
          "items",
          "['map', 'rope']"
         ],
         [
          "bag",
          "['rope']"
         ],
         [
          "i",
          "1"
         ]
        ],
        "",
        "**Take** it."
       ],
       [
        9,
        [
         [
          "in",
          "choose"
         ],
         [
          "items",
          "['map', 'rope']"
         ],
         [
          "bag",
          "['rope']"
         ],
         [
          "i",
          "1"
         ]
        ],
        "",
        "Then decide about the rest."
       ],
       [
        5,
        [
         [
          "in",
          "choose"
         ],
         [
          "items",
          "['map', 'rope']"
         ],
         [
          "bag",
          "['rope']"
         ],
         [
          "i",
          "2"
         ]
        ],
        "",
        "Have we decided about everything?"
       ],
       [
        6,
        [
         [
          "in",
          "choose"
         ],
         [
          "items",
          "['map', 'rope']"
         ],
         [
          "bag",
          "['rope']"
         ],
         [
          "i",
          "2"
         ]
        ],
        "['rope']\n",
        "One way to pack the bag."
       ],
       [
        10,
        [
         [
          "in",
          "choose"
         ],
         [
          "items",
          "['map', 'rope']"
         ],
         [
          "bag",
          "[]"
         ],
         [
          "i",
          "1"
         ]
        ],
        "",
        "Undo."
       ],
       [
        11,
        [
         [
          "in",
          "choose"
         ],
         [
          "items",
          "['map', 'rope']"
         ],
         [
          "bag",
          "[]"
         ],
         [
          "i",
          "1"
         ]
        ],
        "",
        "Now **leave** it, and decide about the rest again."
       ],
       [
        5,
        [
         [
          "in",
          "choose"
         ],
         [
          "items",
          "['map', 'rope']"
         ],
         [
          "bag",
          "[]"
         ],
         [
          "i",
          "2"
         ]
        ],
        "",
        "Have we decided about everything?"
       ],
       [
        6,
        [
         [
          "in",
          "choose"
         ],
         [
          "items",
          "['map', 'rope']"
         ],
         [
          "bag",
          "[]"
         ],
         [
          "i",
          "2"
         ]
        ],
        "[]\n",
        "One way to pack the bag."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Queens that can't see each other",
      "text": "A famous puzzle: put 8 queens on a chessboard so that none can attack another. A queen moves along rows, columns and diagonals.\n\nThere can only be one queen in each row, so a list is enough: `cols[row]` is the column of the queen in that row. Two queens clash when they have the same column, or when they're on a diagonal: then they're **as far apart sideways as they are down**.",
      "walk": "cols = [0]\nrow = 1\nfor col in range(3):\n    ok = True\n    for r, c in enumerate(cols):\n        if c == col or abs(c - col) == row - r:\n            ok = False\n    print(col, ok)",
      "short": "Clash: `c == col`, or `abs(c - col) == row - r`.",
      "trace": [
       [
        1,
        [
         [
          "cols",
          "[0]"
         ]
        ],
        "",
        "One queen so far, in row 0 and column 0."
       ],
       [
        2,
        [
         [
          "cols",
          "[0]"
         ],
         [
          "row",
          "1"
         ]
        ],
        "",
        "Now we look at row 1."
       ],
       [
        3,
        [
         [
          "cols",
          "[0]"
         ],
         [
          "row",
          "1"
         ],
         [
          "col",
          "0"
         ]
        ],
        "",
        "Try the next column."
       ],
       [
        4,
        [
         [
          "cols",
          "[0]"
         ],
         [
          "row",
          "1"
         ],
         [
          "col",
          "0"
         ],
         [
          "ok",
          "True"
         ]
        ],
        "",
        ""
       ],
       [
        5,
        [
         [
          "cols",
          "[0]"
         ],
         [
          "row",
          "1"
         ],
         [
          "col",
          "0"
         ],
         [
          "ok",
          "True"
         ],
         [
          "r",
          "0"
         ],
         [
          "c",
          "0"
         ]
        ],
        "",
        "Go through the queens above."
       ],
       [
        6,
        [
         [
          "cols",
          "[0]"
         ],
         [
          "row",
          "1"
         ],
         [
          "col",
          "0"
         ],
         [
          "ok",
          "True"
         ],
         [
          "r",
          "0"
         ],
         [
          "c",
          "0"
         ]
        ],
        "",
        "Same column, or on a diagonal? `abs()` drops the minus sign."
       ],
       [
        7,
        [
         [
          "cols",
          "[0]"
         ],
         [
          "row",
          "1"
         ],
         [
          "col",
          "0"
         ],
         [
          "ok",
          "False"
         ],
         [
          "r",
          "0"
         ],
         [
          "c",
          "0"
         ]
        ],
        "",
        "This queen can attack it."
       ],
       [
        5,
        [
         [
          "cols",
          "[0]"
         ],
         [
          "row",
          "1"
         ],
         [
          "col",
          "0"
         ],
         [
          "ok",
          "False"
         ],
         [
          "r",
          "0"
         ],
         [
          "c",
          "0"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ],
       [
        8,
        [
         [
          "cols",
          "[0]"
         ],
         [
          "row",
          "1"
         ],
         [
          "col",
          "0"
         ],
         [
          "ok",
          "False"
         ],
         [
          "r",
          "0"
         ],
         [
          "c",
          "0"
         ]
        ],
        "0 False\n",
        "Same column as the first queen."
       ],
       [
        3,
        [
         [
          "cols",
          "[0]"
         ],
         [
          "row",
          "1"
         ],
         [
          "col",
          "1"
         ],
         [
          "ok",
          "False"
         ],
         [
          "r",
          "0"
         ],
         [
          "c",
          "0"
         ]
        ],
        "",
        "Try the next column."
       ],
       [
        4,
        [
         [
          "cols",
          "[0]"
         ],
         [
          "row",
          "1"
         ],
         [
          "col",
          "1"
         ],
         [
          "ok",
          "True"
         ],
         [
          "r",
          "0"
         ],
         [
          "c",
          "0"
         ]
        ],
        "",
        ""
       ],
       [
        5,
        [
         [
          "cols",
          "[0]"
         ],
         [
          "row",
          "1"
         ],
         [
          "col",
          "1"
         ],
         [
          "ok",
          "True"
         ],
         [
          "r",
          "0"
         ],
         [
          "c",
          "0"
         ]
        ],
        "",
        "Go through the queens above."
       ],
       [
        6,
        [
         [
          "cols",
          "[0]"
         ],
         [
          "row",
          "1"
         ],
         [
          "col",
          "1"
         ],
         [
          "ok",
          "True"
         ],
         [
          "r",
          "0"
         ],
         [
          "c",
          "0"
         ]
        ],
        "",
        "Same column, or on a diagonal? `abs()` drops the minus sign."
       ],
       [
        7,
        [
         [
          "cols",
          "[0]"
         ],
         [
          "row",
          "1"
         ],
         [
          "col",
          "1"
         ],
         [
          "ok",
          "False"
         ],
         [
          "r",
          "0"
         ],
         [
          "c",
          "0"
         ]
        ],
        "",
        "This queen can attack it."
       ],
       [
        5,
        [
         [
          "cols",
          "[0]"
         ],
         [
          "row",
          "1"
         ],
         [
          "col",
          "1"
         ],
         [
          "ok",
          "False"
         ],
         [
          "r",
          "0"
         ],
         [
          "c",
          "0"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ],
       [
        8,
        [
         [
          "cols",
          "[0]"
         ],
         [
          "row",
          "1"
         ],
         [
          "col",
          "1"
         ],
         [
          "ok",
          "False"
         ],
         [
          "r",
          "0"
         ],
         [
          "c",
          "0"
         ]
        ],
        "1 False\n",
        "On a diagonal: 1 across and 1 down."
       ],
       [
        3,
        [
         [
          "cols",
          "[0]"
         ],
         [
          "row",
          "1"
         ],
         [
          "col",
          "2"
         ],
         [
          "ok",
          "False"
         ],
         [
          "r",
          "0"
         ],
         [
          "c",
          "0"
         ]
        ],
        "",
        "Try the next column."
       ],
       [
        4,
        [
         [
          "cols",
          "[0]"
         ],
         [
          "row",
          "1"
         ],
         [
          "col",
          "2"
         ],
         [
          "ok",
          "True"
         ],
         [
          "r",
          "0"
         ],
         [
          "c",
          "0"
         ]
        ],
        "",
        ""
       ],
       [
        5,
        [
         [
          "cols",
          "[0]"
         ],
         [
          "row",
          "1"
         ],
         [
          "col",
          "2"
         ],
         [
          "ok",
          "True"
         ],
         [
          "r",
          "0"
         ],
         [
          "c",
          "0"
         ]
        ],
        "",
        "Go through the queens above."
       ],
       [
        6,
        [
         [
          "cols",
          "[0]"
         ],
         [
          "row",
          "1"
         ],
         [
          "col",
          "2"
         ],
         [
          "ok",
          "True"
         ],
         [
          "r",
          "0"
         ],
         [
          "c",
          "0"
         ]
        ],
        "",
        "Same column, or on a diagonal? `abs()` drops the minus sign."
       ],
       [
        5,
        [
         [
          "cols",
          "[0]"
         ],
         [
          "row",
          "1"
         ],
         [
          "col",
          "2"
         ],
         [
          "ok",
          "True"
         ],
         [
          "r",
          "0"
         ],
         [
          "c",
          "0"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ],
       [
        8,
        [
         [
          "cols",
          "[0]"
         ],
         [
          "row",
          "1"
         ],
         [
          "col",
          "2"
         ],
         [
          "ok",
          "True"
         ],
         [
          "r",
          "0"
         ],
         [
          "c",
          "0"
         ]
        ],
        "2 True\n",
        "2 across but only 1 down, so it's safe."
       ],
       [
        3,
        [
         [
          "cols",
          "[0]"
         ],
         [
          "row",
          "1"
         ],
         [
          "col",
          "2"
         ],
         [
          "ok",
          "True"
         ],
         [
          "r",
          "0"
         ],
         [
          "c",
          "0"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ]
      ]
     }
    ]
   },
   {
    "id": "costs",
    "title": "Cheapest route",
    "glyph": "heappop(queue)",
    "blurb": "How maps find the fastest way",
    "steps": [
     {
      "kind": "code",
      "title": "Robot jobs",
      "id": "costs-1",
      "text": "A robot gets lines of text. `\"add 3 wash\"` gives it a job with priority 3, where 1 is the most urgent. `\"next\"` tells it to do the most urgent job.\n\nWrite `done(lines)`: the list of job names in the order they get done. `\"next\"` with no jobs waiting does nothing. No two waiting jobs have the same priority.",
      "code": "from heapq import heappush, heappop\n\ndef done(lines):\n    return []\n\nprint(done([\"add 3 wash\", \"add 1 charge\", \"next\", \"next\"]))\n",
      "check": "f = fn(\"done\")\nfor a, w in [([\"add 3 wash\",\"add 1 charge\",\"next\",\"next\"],[\"charge\",\"wash\"]),([\"next\"],[]),([],[]),([\"add 2 a\",\"next\",\"add 1 b\",\"add 3 c\",\"next\"],[\"a\",\"b\"]),([\"add 10 x\",\"add 9 y\",\"next\"],[\"y\"])]:\n    need(call(f, a) == w, f\"done({a}) should be {w}, not {call(f, a)}.\")",
      "solution": "from heapq import heappush, heappop\n\ndef done(lines):\n    queue = []\n    finished = []\n    for line in lines:\n        parts = line.split()\n        if parts[0] == \"add\":\n            heappush(queue, (int(parts[1]), parts[2]))\n        elif queue:\n            number, name = heappop(queue)\n            finished.append(name)\n    return finished\n\nprint(done([\"add 3 wash\", \"add 1 charge\", \"next\", \"next\"]))",
      "hints": [
       "`line.split()` gives the parts. The priority is text, so turn it into a number. As text, `\"10\"` comes before `\"9\"`."
      ]
     },
     {
      "kind": "code",
      "title": "The cheapest road",
      "id": "costs-2",
      "text": "Write `cheapest(roads, start, goal)`: the lowest total cost, or -1 if you can't get there. `roads` is a dictionary like the one in the lesson.",
      "code": "from heapq import heappush, heappop\n\nroads = {\n    \"home\": {\"shop\": 4, \"park\": 1},\n    \"park\": {\"shop\": 2, \"lake\": 7},\n    \"shop\": {\"lake\": 3},\n    \"lake\": {},\n}\n\ndef cheapest(roads, start, goal):\n    return -1\n\nprint(cheapest(roads, \"home\", \"lake\"))\n",
      "check": "f = fn(\"cheapest\")\nR = {\"home\":{\"shop\":4,\"park\":1},\"park\":{\"shop\":2,\"lake\":7},\"shop\":{\"lake\":3},\"lake\":{}}\nfor a, w in [((R,\"home\",\"lake\"),6),((R,\"home\",\"home\"),0),((R,\"lake\",\"home\"),-1),((R,\"park\",\"shop\"),2),(({\"a\":{\"b\":1},\"b\":{\"a\":1},\"c\":{}},\"a\",\"c\"),-1),(({\"a\":{\"b\":10,\"c\":1},\"c\":{\"d\":1},\"d\":{\"b\":1},\"b\":{}},\"a\",\"b\"),3),(({\"a\":{\"b\":1,\"c\":2},\"b\":{\"d\":9},\"c\":{\"d\":1},\"d\":{}},\"a\",\"d\"),3),(({\"a\":{\"b\":1,\"c\":5},\"b\":{},\"c\":{}},\"a\",\"c\"),5)]:\n    need(call(f, *a) == w, f\"cheapest(roads, {a[1]!r}, {a[2]!r}) with roads = {a[0]} should be {w}, not {call(f, *a)}.\")",
      "solution": "from heapq import heappush, heappop\n\nroads = {\n    \"home\": {\"shop\": 4, \"park\": 1},\n    \"park\": {\"shop\": 2, \"lake\": 7},\n    \"shop\": {\"lake\": 3},\n    \"lake\": {},\n}\n\ndef cheapest(roads, start, goal):\n    queue = [(0, start)]\n    cost = {}\n    while queue:\n        c, place = heappop(queue)\n        if place in cost:\n            continue\n        cost[place] = c\n        for to, extra in roads[place].items():\n            heappush(queue, (c + extra, to))\n    return cost.get(goal, -1)\n\nprint(cheapest(roads, \"home\", \"lake\"))",
      "hints": [
       "Write the loop from the lesson. When the loop is over, `cost.get(goal, -1)` is the answer."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: around the mud",
      "id": "costs-3",
      "text": "The red squares are **mud**. Driving onto mud costs 5, and onto a clean square costs 1. Find the cheapest path to the flag and drive it.\n\nIn `grid`, mud is `r`. Write `find_path(start, goal)`, which returns the list of squares, with the start and the goal in it. Sometimes a bit of mud is worth it. I'll also try another `grid`, so work everything out inside your functions.",
      "world": "###########\n#>.r......#\n#.#r#####.#\n#.#r....#.#\n#.#.###.#.#\n#...#...rG#\n###########",
      "code": "import robot\nfrom heapq import heappush, heappop\n\ngrid = [\n    \"###########\",\n    \"#..r......#\",\n    \"#.#r#####.#\",\n    \"#.#r....#.#\",\n    \"#.#.###.#.#\",\n    \"#...#...r.#\",\n    \"###########\",\n]\nstart, goal = (1, 1), (9, 5)\n\ndef neighbours(x, y):\n    moves = [(1, 0), (0, 1), (-1, 0), (0, -1)]\n    return [(x + dx, y + dy) for dx, dy in moves if grid[y + dy][x + dx] != \"#\"]\n\ndef find_path(start, goal):\n    return [start]\n\npath = find_path(start, goal)\nfor a, b in zip(path, path[1:]):\n    robot.face(b[0] - a[0], b[1] - a[1])\n    robot.forward(1)\n",
      "check": "def price(path, g):\n    return sum(5 if g[y][x] == \"r\" else 1 for x, y in path[1:])\nG = ns[\"grid\"]\nf = fn(\"find_path\")\ngot = [tuple(p) for p in call(f, (1, 1), (9, 5))]\nneed(got and got[0] == (1, 1) and got[-1] == (9, 5), f\"The path should start at (1, 1) and end at (9, 5). I got {got}.\")\nneed(price(got, G) == 16, f\"Your path costs {price(got, G)}. There's one that costs 16.\")\nneed(world.at_goal, \"The path is right. Now drive it to the flag.\")\nr = run_src(parts(\"neighbours\", \"find_path\"), tail=\"grid = ['######', '#.rr.#', '#.##.#', '#....#', '######']\\nresult = find_path((1, 1), (4, 1))\")\nneed(r.error is None, f\"On another map, find_path crashed. {r.error and r.error['raw']}\")\nneed(len(r.ns[\"result\"]) == 8, f\"On another map, going round costs 7 and going through the mud costs 11. You chose {r.ns['result']}.\")",
      "solution": "import robot\nfrom heapq import heappush, heappop\n\ngrid = [\n    \"###########\",\n    \"#..r......#\",\n    \"#.#r#####.#\",\n    \"#.#r....#.#\",\n    \"#.#.###.#.#\",\n    \"#...#...r.#\",\n    \"###########\",\n]\nstart, goal = (1, 1), (9, 5)\n\ndef neighbours(x, y):\n    moves = [(1, 0), (0, 1), (-1, 0), (0, -1)]\n    return [(x + dx, y + dy) for dx, dy in moves if grid[y + dy][x + dx] != \"#\"]\n\ndef find_path(start, goal):\n    queue = [(0, [start])]\n    seen = set()\n    while queue:\n        c, path = heappop(queue)\n        here = path[-1]\n        if here == goal:\n            return path\n        if here in seen:\n            continue\n        seen.add(here)\n        for x, y in neighbours(*here):\n            extra = 5 if grid[y][x] == \"r\" else 1\n            heappush(queue, (c + extra, path + [(x, y)]))\n\npath = find_path(start, goal)\nfor a, b in zip(path, path[1:]):\n    robot.face(b[0] - a[0], b[1] - a[1])\n    robot.forward(1)",
      "hints": [
       "The queue starts as `[(0, [start])]`. The place you're at is `path[-1]`.",
       "Keep a set of the places that have come out already. If it's the goal, return its path.",
       "For each neighbour `(x, y)`: the cost goes up by 5 if `grid[y][x] == \"r\"`, or by 1 if not."
      ]
     }
    ],
    "flow": [
     "L1",
     1,
     "L2",
     2,
     "L3",
     "L4",
     3
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "A queue where the smallest goes first",
      "text": "In a hospital, the next patient isn't the one who came first. It's the most urgent one. That's a **priority queue**, and Python has one in the `heapq` module.\n\n- `heappush(queue, x)` puts x in.\n- `heappop(queue)` takes out the **smallest**.\n\nPut in pairs, like `(2, \"Bit\")`. Pairs are compared by their first part, so the number decides.\n\n**Do these topics first:** Route finding.",
      "walk": "from heapq import heappush, heappop\nqueue = []\nheappush(queue, (5, \"wash\"))\nheappush(queue, (1, \"fire\"))\nheappush(queue, (3, \"charge\"))\nn, job = heappop(queue)\nprint(job)\nn, job = heappop(queue)\nprint(job)",
      "short": "`heappush(queue, (number, thing))` in, `heappop(queue)` takes the smallest out. It's fast, even with a million things.",
      "trace": [
       [
        1,
        [],
        "",
        ""
       ],
       [
        2,
        [
         [
          "queue",
          "[]"
         ]
        ],
        "",
        "It's a normal list, but only use heappush and heappop on it."
       ],
       [
        3,
        [
         [
          "queue",
          "[(5, 'wash')]"
         ]
        ],
        "",
        ""
       ],
       [
        4,
        [
         [
          "queue",
          "[(1, 'fire'), (5, 'wash')]"
         ]
        ],
        "",
        "It went in second, but it has the smallest number."
       ],
       [
        5,
        [
         [
          "queue",
          "[(1, 'fire'), (5, 'wash'), (3, 'charge')]"
         ]
        ],
        "",
        ""
       ],
       [
        6,
        [
         [
          "queue",
          "[(3, 'charge'), (5, 'wash')]"
         ],
         [
          "n",
          "1"
         ],
         [
          "job",
          "'fire'"
         ]
        ],
        "",
        "The smallest comes out."
       ],
       [
        7,
        [
         [
          "queue",
          "[(3, 'charge'), (5, 'wash')]"
         ],
         [
          "n",
          "1"
         ],
         [
          "job",
          "'fire'"
         ]
        ],
        "fire\n",
        ""
       ],
       [
        8,
        [
         [
          "queue",
          "[(5, 'wash')]"
         ],
         [
          "n",
          "3"
         ],
         [
          "job",
          "'charge'"
         ]
        ],
        "",
        "And the next smallest."
       ],
       [
        9,
        [
         [
          "queue",
          "[(5, 'wash')]"
         ],
         [
          "n",
          "3"
         ],
         [
          "job",
          "'charge'"
         ]
        ],
        "charge\n",
        ""
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Water that runs at different speeds",
      "text": "In Route finding, every step cost the same. Real roads don't work like that: a long way round on a motorway can beat a short way through mud.\n\nThe trick, found by Edsger Dijkstra in 1956, is to always go on from the place that is **cheapest to reach so far**. When a place comes out of the queue for the first time, you've found the cheapest way to it, because everything still waiting costs at least as much.",
      "walk": "from heapq import heappush, heappop\nroads = {\"A\": {\"B\": 9, \"C\": 2}, \"C\": {\"B\": 3}, \"B\": {}}\nqueue, cost = [(0, \"A\")], {}\nwhile queue:\n    c, place = heappop(queue)\n    if place in cost:\n        continue\n    cost[place] = c\n    for to, extra in roads[place].items():\n        heappush(queue, (c + extra, to))\nprint(cost)",
      "short": "Pop the cheapest. Seen it already? Skip it. If not, its price is final, and you push its neighbours.",
      "trace": [
       [
        1,
        [],
        "",
        ""
       ],
       [
        2,
        [
         [
          "roads",
          "{'A': {'B': 9, 'C': 2}, 'C': {'B': 3}, 'B': {}}"
         ]
        ],
        "",
        "From A, B costs 9 straight, or 2 + 3 by way of C."
       ],
       [
        3,
        [
         [
          "roads",
          "{'A': {'B': 9, 'C': 2}, 'C': {'B': 3}, 'B': {}}"
         ],
         [
          "queue",
          "[(0, 'A')]"
         ],
         [
          "cost",
          "{}"
         ]
        ],
        "",
        "It costs 0 to be at the start. The final prices will go in cost."
       ],
       [
        4,
        [
         [
          "roads",
          "{'A': {'B': 9, 'C': 2}, 'C': {'B': 3}, 'B': {}}"
         ],
         [
          "queue",
          "[(0, 'A')]"
         ],
         [
          "cost",
          "{}"
         ]
        ],
        "",
        "Anywhere left to go on from?"
       ],
       [
        5,
        [
         [
          "roads",
          "{'A': {'B': 9, 'C': 2}, 'C': {'B': 3}, 'B': {}}"
         ],
         [
          "queue",
          "[]"
         ],
         [
          "cost",
          "{}"
         ],
         [
          "c",
          "0"
         ],
         [
          "place",
          "'A'"
         ]
        ],
        "",
        "The cheapest place in the queue."
       ],
       [
        6,
        [
         [
          "roads",
          "{'A': {'B': 9, 'C': 2}, 'C': {'B': 3}, 'B': {}}"
         ],
         [
          "queue",
          "[]"
         ],
         [
          "cost",
          "{}"
         ],
         [
          "c",
          "0"
         ],
         [
          "place",
          "'A'"
         ]
        ],
        "",
        "Do we know a cheaper way already?"
       ],
       [
        8,
        [
         [
          "roads",
          "{'A': {'B': 9, 'C': 2}, 'C': {'B': 3}, 'B': {}}"
         ],
         [
          "queue",
          "[]"
         ],
         [
          "cost",
          "{'A': 0}"
         ],
         [
          "c",
          "0"
         ],
         [
          "place",
          "'A'"
         ]
        ],
        "",
        "First time out, so this price is final."
       ],
       [
        9,
        [
         [
          "roads",
          "{'A': {'B': 9, 'C': 2}, 'C': {'B': 3}, 'B': {}}"
         ],
         [
          "queue",
          "[]"
         ],
         [
          "cost",
          "{'A': 0}"
         ],
         [
          "c",
          "0"
         ],
         [
          "place",
          "'A'"
         ],
         [
          "to",
          "'B'"
         ],
         [
          "extra",
          "9"
         ]
        ],
        "",
        "Look at each road from here."
       ],
       [
        10,
        [
         [
          "roads",
          "{'A': {'B': 9, 'C': 2}, 'C': {'B': 3}, 'B': {}}"
         ],
         [
          "queue",
          "[(9, 'B')]"
         ],
         [
          "cost",
          "{'A': 0}"
         ],
         [
          "c",
          "0"
         ],
         [
          "place",
          "'A'"
         ],
         [
          "to",
          "'B'"
         ],
         [
          "extra",
          "9"
         ]
        ],
        "",
        "What it costs to get there by this way."
       ],
       [
        9,
        [
         [
          "roads",
          "{'A': {'B': 9, 'C': 2}, 'C': {'B': 3}, 'B': {}}"
         ],
         [
          "queue",
          "[(9, 'B')]"
         ],
         [
          "cost",
          "{'A': 0}"
         ],
         [
          "c",
          "0"
         ],
         [
          "place",
          "'A'"
         ],
         [
          "to",
          "'C'"
         ],
         [
          "extra",
          "2"
         ]
        ],
        "",
        "Look at each road from here."
       ],
       [
        10,
        [
         [
          "roads",
          "{'A': {'B': 9, 'C': 2}, 'C': {'B': 3}, 'B': {}}"
         ],
         [
          "queue",
          "[(2, 'C'), (9, 'B')]"
         ],
         [
          "cost",
          "{'A': 0}"
         ],
         [
          "c",
          "0"
         ],
         [
          "place",
          "'A'"
         ],
         [
          "to",
          "'C'"
         ],
         [
          "extra",
          "2"
         ]
        ],
        "",
        "What it costs to get there by this way."
       ],
       [
        9,
        [
         [
          "roads",
          "{'A': {'B': 9, 'C': 2}, 'C': {'B': 3}, 'B': {}}"
         ],
         [
          "queue",
          "[(2, 'C'), (9, 'B')]"
         ],
         [
          "cost",
          "{'A': 0}"
         ],
         [
          "c",
          "0"
         ],
         [
          "place",
          "'A'"
         ],
         [
          "to",
          "'C'"
         ],
         [
          "extra",
          "2"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ],
       [
        4,
        [
         [
          "roads",
          "{'A': {'B': 9, 'C': 2}, 'C': {'B': 3}, 'B': {}}"
         ],
         [
          "queue",
          "[(2, 'C'), (9, 'B')]"
         ],
         [
          "cost",
          "{'A': 0}"
         ],
         [
          "c",
          "0"
         ],
         [
          "place",
          "'A'"
         ],
         [
          "to",
          "'C'"
         ],
         [
          "extra",
          "2"
         ]
        ],
        "",
        "Anywhere left to go on from?"
       ],
       [
        5,
        [
         [
          "roads",
          "{'A': {'B': 9, 'C': 2}, 'C': {'B': 3}, 'B': {}}"
         ],
         [
          "queue",
          "[(9, 'B')]"
         ],
         [
          "cost",
          "{'A': 0}"
         ],
         [
          "c",
          "2"
         ],
         [
          "place",
          "'C'"
         ],
         [
          "to",
          "'C'"
         ],
         [
          "extra",
          "2"
         ]
        ],
        "",
        "The cheapest place in the queue."
       ],
       [
        6,
        [
         [
          "roads",
          "{'A': {'B': 9, 'C': 2}, 'C': {'B': 3}, 'B': {}}"
         ],
         [
          "queue",
          "[(9, 'B')]"
         ],
         [
          "cost",
          "{'A': 0}"
         ],
         [
          "c",
          "2"
         ],
         [
          "place",
          "'C'"
         ],
         [
          "to",
          "'C'"
         ],
         [
          "extra",
          "2"
         ]
        ],
        "",
        "Do we know a cheaper way already?"
       ],
       [
        8,
        [
         [
          "roads",
          "{'A': {'B': 9, 'C': 2}, 'C': {'B': 3}, 'B': {}}"
         ],
         [
          "queue",
          "[(9, 'B')]"
         ],
         [
          "cost",
          "{'A': 0, 'C': 2}"
         ],
         [
          "c",
          "2"
         ],
         [
          "place",
          "'C'"
         ],
         [
          "to",
          "'C'"
         ],
         [
          "extra",
          "2"
         ]
        ],
        "",
        "First time out, so this price is final."
       ],
       [
        9,
        [
         [
          "roads",
          "{'A': {'B': 9, 'C': 2}, 'C': {'B': 3}, 'B': {}}"
         ],
         [
          "queue",
          "[(9, 'B')]"
         ],
         [
          "cost",
          "{'A': 0, 'C': 2}"
         ],
         [
          "c",
          "2"
         ],
         [
          "place",
          "'C'"
         ],
         [
          "to",
          "'B'"
         ],
         [
          "extra",
          "3"
         ]
        ],
        "",
        "Look at each road from here."
       ],
       [
        10,
        [
         [
          "roads",
          "{'A': {'B': 9, 'C': 2}, 'C': {'B': 3}, 'B': {}}"
         ],
         [
          "queue",
          "[(5, 'B'), (9, 'B')]"
         ],
         [
          "cost",
          "{'A': 0, 'C': 2}"
         ],
         [
          "c",
          "2"
         ],
         [
          "place",
          "'C'"
         ],
         [
          "to",
          "'B'"
         ],
         [
          "extra",
          "3"
         ]
        ],
        "",
        "What it costs to get there by this way."
       ],
       [
        9,
        [
         [
          "roads",
          "{'A': {'B': 9, 'C': 2}, 'C': {'B': 3}, 'B': {}}"
         ],
         [
          "queue",
          "[(5, 'B'), (9, 'B')]"
         ],
         [
          "cost",
          "{'A': 0, 'C': 2}"
         ],
         [
          "c",
          "2"
         ],
         [
          "place",
          "'C'"
         ],
         [
          "to",
          "'B'"
         ],
         [
          "extra",
          "3"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ],
       [
        4,
        [
         [
          "roads",
          "{'A': {'B': 9, 'C': 2}, 'C': {'B': 3}, 'B': {}}"
         ],
         [
          "queue",
          "[(5, 'B'), (9, 'B')]"
         ],
         [
          "cost",
          "{'A': 0, 'C': 2}"
         ],
         [
          "c",
          "2"
         ],
         [
          "place",
          "'C'"
         ],
         [
          "to",
          "'B'"
         ],
         [
          "extra",
          "3"
         ]
        ],
        "",
        "Anywhere left to go on from?"
       ],
       [
        5,
        [
         [
          "roads",
          "{'A': {'B': 9, 'C': 2}, 'C': {'B': 3}, 'B': {}}"
         ],
         [
          "queue",
          "[(9, 'B')]"
         ],
         [
          "cost",
          "{'A': 0, 'C': 2}"
         ],
         [
          "c",
          "5"
         ],
         [
          "place",
          "'B'"
         ],
         [
          "to",
          "'B'"
         ],
         [
          "extra",
          "3"
         ]
        ],
        "",
        "The cheapest place in the queue."
       ],
       [
        6,
        [
         [
          "roads",
          "{'A': {'B': 9, 'C': 2}, 'C': {'B': 3}, 'B': {}}"
         ],
         [
          "queue",
          "[(9, 'B')]"
         ],
         [
          "cost",
          "{'A': 0, 'C': 2}"
         ],
         [
          "c",
          "5"
         ],
         [
          "place",
          "'B'"
         ],
         [
          "to",
          "'B'"
         ],
         [
          "extra",
          "3"
         ]
        ],
        "",
        "Do we know a cheaper way already?"
       ],
       [
        8,
        [
         [
          "roads",
          "{'A': {'B': 9, 'C': 2}, 'C': {'B': 3}, 'B': {}}"
         ],
         [
          "queue",
          "[(9, 'B')]"
         ],
         [
          "cost",
          "{'A': 0, 'C': 2, 'B': 5}"
         ],
         [
          "c",
          "5"
         ],
         [
          "place",
          "'B'"
         ],
         [
          "to",
          "'B'"
         ],
         [
          "extra",
          "3"
         ]
        ],
        "",
        "First time out, so this price is final."
       ],
       [
        9,
        [
         [
          "roads",
          "{'A': {'B': 9, 'C': 2}, 'C': {'B': 3}, 'B': {}}"
         ],
         [
          "queue",
          "[(9, 'B')]"
         ],
         [
          "cost",
          "{'A': 0, 'C': 2, 'B': 5}"
         ],
         [
          "c",
          "5"
         ],
         [
          "place",
          "'B'"
         ],
         [
          "to",
          "'B'"
         ],
         [
          "extra",
          "3"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ],
       [
        4,
        [
         [
          "roads",
          "{'A': {'B': 9, 'C': 2}, 'C': {'B': 3}, 'B': {}}"
         ],
         [
          "queue",
          "[(9, 'B')]"
         ],
         [
          "cost",
          "{'A': 0, 'C': 2, 'B': 5}"
         ],
         [
          "c",
          "5"
         ],
         [
          "place",
          "'B'"
         ],
         [
          "to",
          "'B'"
         ],
         [
          "extra",
          "3"
         ]
        ],
        "",
        "Anywhere left to go on from?"
       ],
       [
        5,
        [
         [
          "roads",
          "{'A': {'B': 9, 'C': 2}, 'C': {'B': 3}, 'B': {}}"
         ],
         [
          "queue",
          "[]"
         ],
         [
          "cost",
          "{'A': 0, 'C': 2, 'B': 5}"
         ],
         [
          "c",
          "9"
         ],
         [
          "place",
          "'B'"
         ],
         [
          "to",
          "'B'"
         ],
         [
          "extra",
          "3"
         ]
        ],
        "",
        "The cheapest place in the queue."
       ],
       [
        6,
        [
         [
          "roads",
          "{'A': {'B': 9, 'C': 2}, 'C': {'B': 3}, 'B': {}}"
         ],
         [
          "queue",
          "[]"
         ],
         [
          "cost",
          "{'A': 0, 'C': 2, 'B': 5}"
         ],
         [
          "c",
          "9"
         ],
         [
          "place",
          "'B'"
         ],
         [
          "to",
          "'B'"
         ],
         [
          "extra",
          "3"
         ]
        ],
        "",
        "Do we know a cheaper way already?"
       ],
       [
        7,
        [
         [
          "roads",
          "{'A': {'B': 9, 'C': 2}, 'C': {'B': 3}, 'B': {}}"
         ],
         [
          "queue",
          "[]"
         ],
         [
          "cost",
          "{'A': 0, 'C': 2, 'B': 5}"
         ],
         [
          "c",
          "9"
         ],
         [
          "place",
          "'B'"
         ],
         [
          "to",
          "'B'"
         ],
         [
          "extra",
          "3"
         ]
        ],
        "",
        "`continue` jumps to the next time round the loop."
       ],
       [
        4,
        [
         [
          "roads",
          "{'A': {'B': 9, 'C': 2}, 'C': {'B': 3}, 'B': {}}"
         ],
         [
          "queue",
          "[]"
         ],
         [
          "cost",
          "{'A': 0, 'C': 2, 'B': 5}"
         ],
         [
          "c",
          "9"
         ],
         [
          "place",
          "'B'"
         ],
         [
          "to",
          "'B'"
         ],
         [
          "extra",
          "3"
         ]
        ],
        "",
        "Not true any more, so this loop ends."
       ],
       [
        11,
        [
         [
          "roads",
          "{'A': {'B': 9, 'C': 2}, 'C': {'B': 3}, 'B': {}}"
         ],
         [
          "queue",
          "[]"
         ],
         [
          "cost",
          "{'A': 0, 'C': 2, 'B': 5}"
         ],
         [
          "c",
          "9"
         ],
         [
          "place",
          "'B'"
         ],
         [
          "to",
          "'B'"
         ],
         [
          "extra",
          "3"
         ]
        ],
        "{'A': 0, 'C': 2, 'B': 5}\n",
        "B costs 5, not 9."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Take the route with you",
      "text": "Now you know what it costs, but not which way to go. You could store where you came from, like in Route finding. Here's another way: put the **whole path** in the queue, next to its cost.\n\n`path + [to]` makes a new, longer list. The old one stays as it was, so different routes don't get mixed up.",
      "walk": "from heapq import heappush, heappop\nqueue = [(0, [\"A\"])]\nc, path = heappop(queue)\nhere = path[-1]\nfor to, extra in {\"B\": 9, \"C\": 2}.items():\n    heappush(queue, (c + extra, path + [to]))\nc, path = heappop(queue)\nprint(c, path)",
      "short": "Push `(cost, path + [to])`. When the goal comes out, its path is the answer.",
      "trace": [
       [
        1,
        [],
        "",
        ""
       ],
       [
        2,
        [
         [
          "queue",
          "[(0, ['A'])]"
         ]
        ],
        "",
        "The start: it costs 0, and the path is just A."
       ],
       [
        3,
        [
         [
          "queue",
          "[]"
         ],
         [
          "c",
          "0"
         ],
         [
          "path",
          "['A']"
         ]
        ],
        "",
        ""
       ],
       [
        4,
        [
         [
          "queue",
          "[]"
         ],
         [
          "c",
          "0"
         ],
         [
          "path",
          "['A']"
         ],
         [
          "here",
          "'A'"
         ]
        ],
        "",
        "The last place on the path is where we are."
       ],
       [
        5,
        [
         [
          "queue",
          "[]"
         ],
         [
          "c",
          "0"
         ],
         [
          "path",
          "['A']"
         ],
         [
          "here",
          "'A'"
         ],
         [
          "to",
          "'B'"
         ],
         [
          "extra",
          "9"
         ]
        ],
        "",
        "Each road from here."
       ],
       [
        6,
        [
         [
          "queue",
          "[(9, ['A', 'B'])]"
         ],
         [
          "c",
          "0"
         ],
         [
          "path",
          "['A']"
         ],
         [
          "here",
          "'A'"
         ],
         [
          "to",
          "'B'"
         ],
         [
          "extra",
          "9"
         ]
        ],
        "",
        "The new price, with the longer path."
       ],
       [
        5,
        [
         [
          "queue",
          "[(9, ['A', 'B'])]"
         ],
         [
          "c",
          "0"
         ],
         [
          "path",
          "['A']"
         ],
         [
          "here",
          "'A'"
         ],
         [
          "to",
          "'C'"
         ],
         [
          "extra",
          "2"
         ]
        ],
        "",
        "Each road from here."
       ],
       [
        6,
        [
         [
          "queue",
          "[(2, ['A', 'C']), (9, ['A', 'B'])]"
         ],
         [
          "c",
          "0"
         ],
         [
          "path",
          "['A']"
         ],
         [
          "here",
          "'A'"
         ],
         [
          "to",
          "'C'"
         ],
         [
          "extra",
          "2"
         ]
        ],
        "",
        "The new price, with the longer path."
       ],
       [
        5,
        [
         [
          "queue",
          "[(2, ['A', 'C']), (9, ['A', 'B'])]"
         ],
         [
          "c",
          "0"
         ],
         [
          "path",
          "['A']"
         ],
         [
          "here",
          "'A'"
         ],
         [
          "to",
          "'C'"
         ],
         [
          "extra",
          "2"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ],
       [
        7,
        [
         [
          "queue",
          "[(9, ['A', 'B'])]"
         ],
         [
          "c",
          "2"
         ],
         [
          "path",
          "['A', 'C']"
         ],
         [
          "here",
          "'A'"
         ],
         [
          "to",
          "'C'"
         ],
         [
          "extra",
          "2"
         ]
        ],
        "",
        "The cheapest route so far comes out."
       ],
       [
        8,
        [
         [
          "queue",
          "[(9, ['A', 'B'])]"
         ],
         [
          "c",
          "2"
         ],
         [
          "path",
          "['A', 'C']"
         ],
         [
          "here",
          "'A'"
         ],
         [
          "to",
          "'C'"
         ],
         [
          "extra",
          "2"
         ]
        ],
        "2 ['A', 'C']\n",
        "Its cost, and how it got there."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "An if in one line",
      "text": "Sometimes you only want to choose between two values. Python has a short way to write that, and it reads almost like English: this value, **if** something is true, **else** that value.",
      "walk": "for floor in [\"mud\", \"clean\"]:\n    price = 5 if floor == \"mud\" else 1\n    print(floor, price)",
      "short": "`x = a if test else b` does the same as an `if` and `else` that each set x.",
      "trace": [
       [
        1,
        [
         [
          "floor",
          "'mud'"
         ]
        ],
        "",
        "The next square."
       ],
       [
        2,
        [
         [
          "floor",
          "'mud'"
         ],
         [
          "price",
          "5"
         ]
        ],
        "",
        "5 if it's mud, or else 1."
       ],
       [
        3,
        [
         [
          "floor",
          "'mud'"
         ],
         [
          "price",
          "5"
         ]
        ],
        "mud 5\n",
        ""
       ],
       [
        1,
        [
         [
          "floor",
          "'clean'"
         ],
         [
          "price",
          "5"
         ]
        ],
        "",
        "The next square."
       ],
       [
        2,
        [
         [
          "floor",
          "'clean'"
         ],
         [
          "price",
          "1"
         ]
        ],
        "",
        "5 if it's mud, or else 1."
       ],
       [
        3,
        [
         [
          "floor",
          "'clean'"
         ],
         [
          "price",
          "1"
         ]
        ],
        "clean 1\n",
        ""
       ],
       [
        1,
        [
         [
          "floor",
          "'clean'"
         ],
         [
          "price",
          "1"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ]
      ]
     }
    ]
   },
   {
    "id": "contest",
    "title": "Contest puzzles",
    "glyph": "3, 2, 1, go",
    "blurb": "Seven puzzles with no lesson. Which trick fits?",
    "steps": [
     {
      "kind": "code",
      "title": "1. Squash",
      "id": "contest-1",
      "text": "Pictures with a lot of the same colour can be squashed: `\"aaabcc\"` becomes `\"a3b1c2\"`. Write `squash(text)`.",
      "code": "def squash(text):\n    return text\n\nprint(squash(\"aaabcc\"))\n",
      "check": "f = fn(\"squash\")\nfor a, w in [(\"aaabcc\",\"a3b1c2\"),(\"\",\"\"),(\"z\",\"z1\"),(\"aabaa\",\"a2b1a2\"),(\"a\"*12,\"a12\"),(\"abc\",\"a1b1c1\")]:\n    need(call(f, a) == w, f'squash(\"{a}\") should be \"{w}\", not \"{call(f, a)}\".')",
      "solution": "def squash(text):\n    result = \"\"\n    count = 0\n    for i, letter in enumerate(text):\n        count += 1\n        if i == len(text) - 1 or text[i + 1] != letter:\n            result += letter + str(count)\n            count = 0\n    return result\n\nprint(squash(\"aaabcc\"))",
      "hints": [
       "Remember the letter you're counting and how many you've had. When a different letter comes, write down the old one and start again at 1.",
       "Don't forget the last group, after the loop. And the empty text."
      ]
     },
     {
      "kind": "code",
      "title": "2. Word families",
      "id": "contest-2",
      "text": "`team`, `meat` and `tame` use the same letters. Write `families(words)`: a list of groups, where all the words in a group are made of the same letters. A word with no partner is a group on its own.\n\nThe order of the groups, and the order inside them, doesn't matter. I'll give you 20,000 words.",
      "code": "def families(words):\n    return [words]\n\nprint(families([\"team\", \"dog\", \"meat\", \"god\", \"tame\", \"sun\"]))\n",
      "check": "f = fn(\"families\")\ndef tidy(g): return sorted(sorted(x) for x in g)\nfor a, w in [([\"team\",\"dog\",\"meat\",\"god\",\"tame\",\"sun\"],[[\"team\",\"meat\",\"tame\"],[\"dog\",\"god\"],[\"sun\"]]),([],[]),([\"a\"],[[\"a\"]]),([\"aab\",\"abb\"],[[\"aab\"],[\"abb\"]])]:\n    got = call(f, a)\n    need(got is not None and tidy(got) == tidy(w), f\"families({a}) should have these groups: {w}. I got {got}.\")\nwords = [chr(97 + i % 26) + chr(97 + i // 26 % 26) + chr(97 + i // 676 % 26) + \"xy\"[i % 2] for i in range(20000)]\ngot = fast(f, words, seconds=2)\nneed(sum(len(g) for g in got) == 20000, \"With 20,000 words, some words got lost.\")",
      "solution": "def families(words):\n    groups = {}\n    for word in words:\n        key = \"\".join(sorted(word))\n        if key not in groups:\n            groups[key] = []\n        groups[key].append(word)\n    return list(groups.values())\n\nprint(families([\"team\", \"dog\", \"meat\", \"god\", \"tame\", \"sun\"]))",
      "hints": [
       "What do `team` and `meat` have in common that `dog` doesn't? What do you get if you put their letters in order?",
       "`\"\".join(sorted(word))` can be a dictionary key. Each key holds a list of words."
      ]
     },
     {
      "kind": "code",
      "title": "3. Busy times",
      "id": "contest-3",
      "text": "A robot arm is booked for some times: `[(1, 3), (2, 5), (7, 8)]`. Bookings that overlap or touch can be written as one. Write `merge(times)`. It returns the shortest list of times, in order.\n\nHere that's `[(1, 5), (7, 8)]`. The bookings can come in any order.",
      "code": "def merge(times):\n    return times\n\nprint(merge([(1, 3), (2, 5), (7, 8)]))\n",
      "check": "f = fn(\"merge\")\nfor a, w in [([(1,3),(2,5),(7,8)],[(1,5),(7,8)]),([(7,8),(1,3)],[(1,3),(7,8)]),([],[]),([(1,9),(2,3)],[(1,9)]),([(1,2),(2,3)],[(1,3)]),([(5,6),(1,4),(3,5)],[(1,6)]),([(1,2),(3,4)],[(1,2),(3,4)])]:\n    got = call(f, a)\n    need(got is not None and [tuple(t) for t in got] == w, f\"merge({a}) should be {w}, not {got}.\")",
      "solution": "def merge(times):\n    result = []\n    for start, end in sorted(times):\n        if result and start <= result[-1][1]:\n            old_start, old_end = result[-1]\n            result[-1] = (old_start, max(old_end, end))\n        else:\n            result.append((start, end))\n    return result\n\nprint(merge([(1, 3), (2, 5), (7, 8)]))",
      "hints": [
       "Sort them first. Then each booking either joins the last one in your result, or starts a new one.",
       "When it joins, the new end is the **bigger** of the two ends. One booking can sit completely inside another."
      ]
     },
     {
      "kind": "code",
      "title": "4. Spiral",
      "id": "contest-4",
      "text": "A robot lawnmower starts in the top left corner, drives right, and goes round and round towards the middle. Write `spiral(grid)`: the list of numbers in the order it passes them.\n\nPython can check two borders at once: `0 <= x < 5` is True when x is 0, 1, 2, 3 or 4.",
      "code": "def spiral(grid):\n    return grid[0]\n\nprint(spiral([\n    [1, 2, 3],\n    [8, 9, 4],\n    [7, 6, 5],\n]))\n",
      "check": "f = fn(\"spiral\")\nfor g, w in [([[1,2,3],[8,9,4],[7,6,5]],list(range(1,10))),([[1]],[1]),([[1,2,3]],[1,2,3]),([[1],[2],[3]],[1,2,3]),([[1,2],[4,3]],[1,2,3,4]),([[1,2,3,4],[10,11,12,5],[9,8,7,6]],list(range(1,13))),([[1,2],[8,3],[7,4],[6,5]],list(range(1,9)))]:\n    got = call(f, g)\n    need(got is not None and list(got) == w, f\"spiral({g}) should be {w}, not {got}.\")",
      "solution": "def spiral(grid):\n    height, width = len(grid), len(grid[0])\n    x, y, dx, dy = 0, 0, 1, 0\n    seen = set()\n    path = []\n    while len(path) < height * width:\n        path.append(grid[y][x])\n        seen.add((x, y))\n        nx, ny = x + dx, y + dy\n        if not (0 <= nx < width and 0 <= ny < height) or (nx, ny) in seen:\n            dx, dy = -dy, dx\n        x += dx\n        y += dy\n    return path\n\nprint(spiral([\n    [1, 2, 3],\n    [8, 9, 4],\n    [7, 6, 5],\n]))",
      "hints": [
       "One way: drive like a robot. Keep `x, y` and `dx, dy`, and a set of visited squares. When the next square is outside or visited, turn right: `dx, dy = -dy, dx`.",
       "Another way: take off the top row, then turn what's left a quarter turn, and repeat."
      ]
     },
     {
      "kind": "code",
      "title": "5. Islands",
      "id": "contest-5",
      "text": "On this map `#` is land and `.` is sea. Land squares that touch, side by side or one above the other, belong to the same island. Write `islands(rows)`: how many islands are there?",
      "code": "sea = [\n    \"##..#\",\n    \"#...#\",\n    \"..#..\",\n    \"#...#\",\n]\n\ndef islands(rows):\n    return 0\n\nprint(islands(sea))\n",
      "check": "f = fn(\"islands\")\nfor g, w in [([\"##..#\",\"#...#\",\"..#..\",\"#...#\"],5),([\"...\"],0),([\"#\"],1),([\"#.#\",\"###\"],1),([\"#.\",\".\" \"#\"],2),([\"#####\",\"#...#\",\"#.#.#\",\"#...#\",\"#####\"],2)]:\n    need(call(f, g) == w, f\"islands({g}) should be {w}, not {call(f, g)}.\")\ngot = fast(f, [\"#\" * 40] * 40, seconds=2)\nneed(got == 1, f\"A map that's all land, 40 by 40, is 1 island. I got {got}.\")",
      "solution": "sea = [\n    \"##..#\",\n    \"#...#\",\n    \"..#..\",\n    \"#...#\",\n]\n\ndef islands(rows):\n    land = {(x, y) for y, row in enumerate(rows) for x, c in enumerate(row) if c == \"#\"}\n    count = 0\n    while land:\n        count += 1\n        todo = [land.pop()]\n        while todo:\n            x, y = todo.pop()\n            for place in [(x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)]:\n                if place in land:\n                    land.remove(place)\n                    todo.append(place)\n    return count\n\nprint(islands(sea))",
      "hints": [
       "Go through the squares. When you find land that you haven't seen, that's a new island. Then visit **all** of it, so you don't count it again.",
       "Visiting all of it is the spreading water from Route finding, with a queue or a stack. Recursion goes too deep on a big island."
      ]
     },
     {
      "kind": "code",
      "title": "6. After the rain",
      "id": "contest-6",
      "text": "`[3, 0, 2, 0, 4]` is a row of towers seen from the side, each 1 wide. It rains, and water stays between them. Write `water(towers)`: how much?\n\nHere it's 7: next to the first tower there's room for 3, on top of the 2 there's room for 1, and then 3 more. I'll try 50,000 towers.",
      "code": "def water(towers):\n    return 0\n\nprint(water([3, 0, 2, 0, 4]))\n",
      "check": "f = fn(\"water\")\nfor a, w in [([3,0,2,0,4],7),([],0),([5],0),([1,2,3],0),([3,2,1],0),([4,1,1,2],2),([0,1,0,2,1,0,1,3,2,1,2,1],6),([2,2],0)]:\n    need(call(f, a) == w, f\"water({a}) should be {w}, not {call(f, a)}.\")\ngot = fast(f, [50000] + [i % 7 for i in range(50000)] + [50000])\nneed(got == 50000 * 50000 - sum(i % 7 for i in range(50000)), \"It's fast, but the answer for 50,002 towers is wrong.\")",
      "solution": "def water(towers):\n    left = []\n    highest = 0\n    for t in towers:\n        highest = max(highest, t)\n        left.append(highest)\n    total = 0\n    highest = 0\n    for i in range(len(towers) - 1, -1, -1):\n        highest = max(highest, towers[i])\n        total += min(left[i], highest) - towers[i]\n    return total\n\nprint(water([3, 0, 2, 0, 4]))",
      "hints": [
       "Look at **one** place. How high does the water stand there? It depends on the highest tower to its left and the highest to its right.",
       "The water level is the smaller of those two. Work out both lists first, in two passes: one from the left and one from the right."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: word ladder",
      "id": "contest-7",
      "text": "Change **one letter at a time** to get from one word to another. Every step must be a word from the list: `cold`, `cord`, `card`, `ward`, `warm`.\n\nWrite `ladder(start, goal, words)`: the smallest number of changes, or -1 if there's no way. All the words have the same length. The goal is always in the list.",
      "code": "def ladder(start, goal, words):\n    return -1\n\nprint(ladder(\"cold\", \"warm\", [\"cord\", \"card\", \"ward\", \"warm\", \"word\", \"worm\"]))\n",
      "check": "f = fn(\"ladder\")\nfor a, w in [((\"cold\",\"warm\",[\"cord\",\"card\",\"ward\",\"warm\",\"word\",\"worm\"]),4),((\"cat\",\"dog\",[\"cot\",\"cog\",\"dog\"]),3),((\"cat\",\"dog\",[\"dog\",\"cot\"]),-1),((\"a\",\"b\",[\"b\"]),1),((\"cat\",\"cat\",[\"cat\"]),0),((\"hit\",\"cog\",[\"hot\",\"dot\",\"dog\",\"lot\",\"log\",\"cog\"]),4)]:\n    need(call(f, *a) == w, f\"ladder{a} should be {w}, not {call(f, *a)}.\")\nwords = [a + b + c for a in \"abcdefgh\" for b in \"abcdefgh\" for c in \"abcdefgh\"]\ngot = fast(f, \"aaa\", \"hhh\", words, seconds=3)\nneed(got == 3, f\"With 512 words, ladder('aaa', 'hhh', words) should be 3, not {got}.\")",
      "solution": "def close(a, b):\n    different = 0\n    for x, y in zip(a, b):\n        if x != y:\n            different += 1\n    return different == 1\n\ndef ladder(start, goal, words):\n    far = {start: 0}\n    queue = [start]\n    while queue:\n        here = queue.pop(0)\n        if here == goal:\n            return far[here]\n        for word in words:\n            if word not in far and close(here, word):\n                far[word] = far[here] + 1\n                queue.append(word)\n    return -1\n\nprint(ladder(\"cold\", \"warm\", [\"cord\", \"card\", \"ward\", \"warm\", \"word\", \"worm\"]))",
      "hints": [
       "It's a map in disguise. Words are places, and two words are joined when they differ in one letter. What finds the shortest way?",
       "Write a small function first that tells you if two words differ in exactly one letter. `zip` gives you the letters side by side.",
       "Then it's breadth-first search: a queue, and a dictionary with how far each word is."
      ]
     }
    ],
    "flow": [
     "L1",
     1,
     2,
     3,
     4,
     5,
     6,
     7
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "How to attack a puzzle",
      "text": "From here on, nobody tells you which trick to use. That's the real skill, and it takes practice. This is what good solvers do:\n\n- **Do a small one by hand.** Use a pencil. How did **you** find the answer?\n- **Write the slow, simple way first.** It's often good enough, and it shows you what's going on.\n- **Then ask what's being done twice.** A set, a dictionary, running totals or a memo can remember it.\n- **Try the nasty cases:** nothing at all, only one thing, all the same.\n\nBeing stuck for a while is normal. Take a break, or do a different one and come back.\n\n**Do these topics first:** the other ones in this area, and Route finding.",
      "short": "Small example by hand, simple way first, then remove the work that's done twice, then the nasty cases."
     }
    ]
   }
  ]
 },
 {
  "id": "projects",
  "title": "Projects",
  "blurb": "Build something whole, one piece at a time. Each piece starts with the code from the last one. The first lesson tells you which topics to do before it.",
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
      "text": "Pick a secret number from 1 to 100. Ask for one guess and print `Too low`, `Too high` or `Got it`.",
      "code": "import random\n\nsecret = random.randint(1, 100)\n",
      "check": "def play(guess):\n    r = run_src(src, str(guess))\n    need(r.error is None, f\"It crashed when I guessed {guess}. {r.error and r.error['raw']}\")\n    need(\"secret\" in r.ns, \"Call the number secret, so I can find it.\")\n    return r.out, r.ns[\"secret\"]\no, s = play(0)\no, s = play(s - 1); need(\"too low\" in o.lower(), \"I guessed one below the secret and wanted Too low.\")\no, s = play(s + 1); need(\"too high\" in o.lower(), \"I guessed one above the secret and wanted Too high.\")\no, s = play(s); need(\"got it\" in o.lower(), \"I guessed the right number and wanted Got it.\")",
      "solution": "import random\n\nsecret = random.randint(1, 100)\n\nguess = int(input(\"Your guess: \"))\nif guess < secret:\n    print(\"Too low\")\nelif guess > secret:\n    print(\"Too high\")\nelse:\n    print(\"Got it\")",
      "hints": [
       "Turn the guess into a number with `int(input(...))`."
      ]
     },
     {
      "kind": "code",
      "title": "Piece 2: keep guessing",
      "id": "guess-2",
      "text": "Put the guessing in a loop that ends when they get it right. Count the tries, and at the end print something like `Got it in 5 tries`.",
      "carry": true,
      "check": "r = run_src(src, \"0\")\nneed(\"secret\" in r.ns, \"Call the number secret, so I can find it.\")\ns = r.ns[\"secret\"]\nr = run_src(src, str(s - 1), str(s + 1), str(s))\nneed(r.error is None, f\"I guessed one too low, one too high, then right, and it crashed. {r.error and r.error['raw']}\")\nneed(not r.waiting, \"I guessed the right number and it still asked for another guess.\")\nneed(\"too low\" in r.out.lower() and \"too high\" in r.out.lower(), \"It should still say Too low and Too high.\")\nneed(3 in numbers(r.lines[-1]), f\"That took 3 tries, so the last line should say so. I got: {r.lines[-1]}\")",
      "solution": "import random\n\nsecret = random.randint(1, 100)\ntries = 0\n\nwhile True:\n    guess = int(input(\"Your guess: \"))\n    tries += 1\n    if guess < secret:\n        print(\"Too low\")\n    elif guess > secret:\n        print(\"Too high\")\n    else:\n        print(f\"Got it in {tries} tries\")\n        break",
      "hints": [
       "`while True:` with a `break` when the guess is right."
      ],
      "code": "import random\n\nsecret = random.randint(1, 100)\n\nguess = int(input(\"Your guess: \"))\nif guess < secret:\n    print(\"Too low\")\nelif guess > secret:\n    print(\"Too high\")\nelse:\n    print(\"Got it\")\n"
     },
     {
      "kind": "code",
      "title": "Piece 3: swap sides",
      "id": "guess-3",
      "text": "Now the computer guesses **your** number. It should always guess the middle of what's left. This is called binary search, and it never needs more than 7 guesses.\n\nWrite `guesses(secret)` that returns the list of guesses the computer makes, ending with the right one.",
      "code": "def guesses(secret):\n    low = 1\n    high = 100\n    made = []\n    while True:\n        guess = (low + high) // 2\n        made.append(guess)\n        return made\n\nprint(guesses(37))\n",
      "check": "f = fn(\"guesses\")\nneed(call(f, 50)[-1] == 50, \"guesses(50) should end with 50.\")\ngot = call(f, 37)\nneed(got[-1] == 37, f\"guesses(37) should end with 37. I got {got}.\")\nfor n in range(1, 101):\n    g = call(f, n)\n    need(g[-1] == n and len(g) <= 7, f\"For {n} it took {len(g)} guesses: {g}.\")",
      "solution": "def guesses(secret):\n    low = 1\n    high = 100\n    made = []\n    while True:\n        guess = (low + high) // 2\n        made.append(guess)\n        if guess == secret:\n            return made\n        if guess < secret:\n            low = guess + 1\n        else:\n            high = guess - 1\n\nprint(guesses(37))",
      "hints": [
       "Too low means the answer is above the guess, so `low = guess + 1`.",
       "Only `return made` when `guess == secret`."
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
      "title": "Too big, too small, or right",
      "text": "A guess can only be one of three things. So you need three paths: one `if`, one `elif`, and an `else` for whatever is left.\n\nThe secret comes from `random.randint(1, 100)`, a whole number from 1 to 100. The guess comes from `input()`, so it needs `int()`. Below, both are filled in to keep it simple.\n\n**Do these topics first:** Decisions, While loops, Functions and Lists.",
      "walk": "weight = 40\nlimit = 25\nif weight < limit:\n    print(\"light\")\nelif weight > limit:\n    print(\"heavy\")\nelse:\n    print(\"exactly right\")",
      "short": "Smaller, bigger, or else the same.",
      "trace": [
       [
        1,
        [
         [
          "weight",
          "40"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "weight",
          "40"
         ],
         [
          "limit",
          "25"
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "weight",
          "40"
         ],
         [
          "limit",
          "25"
         ]
        ],
        "",
        "Smaller? No."
       ],
       [
        5,
        [
         [
          "weight",
          "40"
         ],
         [
          "limit",
          "25"
         ]
        ],
        "",
        "Bigger? Yes."
       ],
       [
        6,
        [
         [
          "weight",
          "40"
         ],
         [
          "limit",
          "25"
         ]
        ],
        "heavy\n",
        "So this path runs, and the last one is skipped."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Loop until it's right",
      "text": "When you don't know how many tries it takes, use `while True` and leave with `break`. Count each try with a variable that starts at 0 **before** the loop.",
      "walk": "locks = [\"closed\", \"closed\", \"open\"]\ntries = 0\nwhile True:\n    door = locks[tries]\n    tries += 1\n    if door == \"open\":\n        break\nprint(f\"open after {tries}\")",
      "short": "Counter before the loop, add 1 inside, `break` when it's right.",
      "trace": [
       [
        1,
        [
         [
          "locks",
          "['closed', 'closed', 'open']"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "locks",
          "['closed', 'closed', 'open']"
         ],
         [
          "tries",
          "0"
         ]
        ],
        "",
        "The counter starts outside the loop. Inside, it would go back to 0 every time."
       ],
       [
        3,
        [
         [
          "locks",
          "['closed', 'closed', 'open']"
         ],
         [
          "tries",
          "0"
         ]
        ],
        "",
        "Go round until break."
       ],
       [
        4,
        [
         [
          "locks",
          "['closed', 'closed', 'open']"
         ],
         [
          "tries",
          "0"
         ],
         [
          "door",
          "'closed'"
         ]
        ],
        "",
        "Try the next door."
       ],
       [
        5,
        [
         [
          "locks",
          "['closed', 'closed', 'open']"
         ],
         [
          "tries",
          "1"
         ],
         [
          "door",
          "'closed'"
         ]
        ],
        "",
        "That's one more try."
       ],
       [
        6,
        [
         [
          "locks",
          "['closed', 'closed', 'open']"
         ],
         [
          "tries",
          "1"
         ],
         [
          "door",
          "'closed'"
         ]
        ],
        "",
        "Is this the one?"
       ],
       [
        3,
        [
         [
          "locks",
          "['closed', 'closed', 'open']"
         ],
         [
          "tries",
          "1"
         ],
         [
          "door",
          "'closed'"
         ]
        ],
        "",
        "Go round until break."
       ],
       [
        4,
        [
         [
          "locks",
          "['closed', 'closed', 'open']"
         ],
         [
          "tries",
          "1"
         ],
         [
          "door",
          "'closed'"
         ]
        ],
        "",
        "Try the next door."
       ],
       [
        5,
        [
         [
          "locks",
          "['closed', 'closed', 'open']"
         ],
         [
          "tries",
          "2"
         ],
         [
          "door",
          "'closed'"
         ]
        ],
        "",
        "That's one more try."
       ],
       [
        6,
        [
         [
          "locks",
          "['closed', 'closed', 'open']"
         ],
         [
          "tries",
          "2"
         ],
         [
          "door",
          "'closed'"
         ]
        ],
        "",
        "Is this the one?"
       ],
       [
        3,
        [
         [
          "locks",
          "['closed', 'closed', 'open']"
         ],
         [
          "tries",
          "2"
         ],
         [
          "door",
          "'closed'"
         ]
        ],
        "",
        "Go round until break."
       ],
       [
        4,
        [
         [
          "locks",
          "['closed', 'closed', 'open']"
         ],
         [
          "tries",
          "2"
         ],
         [
          "door",
          "'open'"
         ]
        ],
        "",
        "Try the next door."
       ],
       [
        5,
        [
         [
          "locks",
          "['closed', 'closed', 'open']"
         ],
         [
          "tries",
          "3"
         ],
         [
          "door",
          "'open'"
         ]
        ],
        "",
        "That's one more try."
       ],
       [
        6,
        [
         [
          "locks",
          "['closed', 'closed', 'open']"
         ],
         [
          "tries",
          "3"
         ],
         [
          "door",
          "'open'"
         ]
        ],
        "",
        "Is this the one?"
       ],
       [
        7,
        [
         [
          "locks",
          "['closed', 'closed', 'open']"
         ],
         [
          "tries",
          "3"
         ],
         [
          "door",
          "'open'"
         ]
        ],
        "",
        "Yes, leave the loop."
       ],
       [
        8,
        [
         [
          "locks",
          "['closed', 'closed', 'open']"
         ],
         [
          "tries",
          "3"
         ],
         [
          "door",
          "'open'"
         ]
        ],
        "open after 3\n",
        ""
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Halving to win",
      "text": "Someone picks a number from 1 to 100. If you guess 1, 2, 3 and so on, it could take 100 tries. If you always guess the **middle**, every answer throws away half of what's left: 100, 50, 25, 12, 6, 3, 1. That's 7 guesses at most.",
      "walk": "secret = 6\nlow, high = 1, 8\nwhile True:\n    guess = (low + high) // 2\n    if guess == secret:\n        break\n    if guess < secret:\n        low = guess + 1\n    else:\n        high = guess - 1\nprint(\"found\", guess)",
      "short": "Guess the middle, then keep only the half that can still be right.",
      "trace": [
       [
        1,
        [
         [
          "secret",
          "6"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "secret",
          "6"
         ],
         [
          "low",
          "1"
         ],
         [
          "high",
          "8"
         ]
        ],
        "",
        "It's somewhere from 1 to 8."
       ],
       [
        3,
        [
         [
          "secret",
          "6"
         ],
         [
          "low",
          "1"
         ],
         [
          "high",
          "8"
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
          "6"
         ],
         [
          "low",
          "1"
         ],
         [
          "high",
          "8"
         ],
         [
          "guess",
          "4"
         ]
        ],
        "",
        "Try the middle."
       ],
       [
        5,
        [
         [
          "secret",
          "6"
         ],
         [
          "low",
          "1"
         ],
         [
          "high",
          "8"
         ],
         [
          "guess",
          "4"
         ]
        ],
        "",
        "Got it?"
       ],
       [
        7,
        [
         [
          "secret",
          "6"
         ],
         [
          "low",
          "1"
         ],
         [
          "high",
          "8"
         ],
         [
          "guess",
          "4"
         ]
        ],
        "",
        "Too low?"
       ],
       [
        8,
        [
         [
          "secret",
          "6"
         ],
         [
          "low",
          "5"
         ],
         [
          "high",
          "8"
         ],
         [
          "guess",
          "4"
         ]
        ],
        "",
        "Then it must be above the guess. Throw away the lower half."
       ],
       [
        3,
        [
         [
          "secret",
          "6"
         ],
         [
          "low",
          "5"
         ],
         [
          "high",
          "8"
         ],
         [
          "guess",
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
          "secret",
          "6"
         ],
         [
          "low",
          "5"
         ],
         [
          "high",
          "8"
         ],
         [
          "guess",
          "6"
         ]
        ],
        "",
        "Try the middle."
       ],
       [
        5,
        [
         [
          "secret",
          "6"
         ],
         [
          "low",
          "5"
         ],
         [
          "high",
          "8"
         ],
         [
          "guess",
          "6"
         ]
        ],
        "",
        "Got it?"
       ],
       [
        6,
        [
         [
          "secret",
          "6"
         ],
         [
          "low",
          "5"
         ],
         [
          "high",
          "8"
         ],
         [
          "guess",
          "6"
         ]
        ],
        "",
        "Yes!"
       ],
       [
        11,
        [
         [
          "secret",
          "6"
         ],
         [
          "low",
          "5"
         ],
         [
          "high",
          "8"
         ],
         [
          "guess",
          "6"
         ]
        ],
        "found 6\n",
        ""
       ]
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
      "title": "Piece 1: letters are numbers",
      "id": "cipher-1",
      "text": "Inside a computer every letter has a number. `ord(\"a\")` is 97 and `chr(97)` is `\"a\"`.\n\nA Caesar code moves each letter along. Write `shift(letter, n)` for small letters. After `z`, go back round to `a`.",
      "code": "def shift(letter, n):\n    return letter\n\nprint(shift(\"a\", 3))\nprint(shift(\"z\", 1))\n",
      "check": "f = fn(\"shift\")\nfor l, n, w in [(\"a\",3,\"d\"),(\"z\",1,\"a\"),(\"m\",0,\"m\"),(\"y\",5,\"d\"),(\"d\",-3,\"a\"),(\"a\",-1,\"z\")]:\n    need(call(f, l, n) == w, f'shift(\"{l}\", {n}) should be \"{w}\", not \"{call(f, l, n)}\".')",
      "solution": "def shift(letter, n):\n    place = (ord(letter) - 97 + n) % 26\n    return chr(place + 97)\n\nprint(shift(\"a\", 3))\nprint(shift(\"z\", 1))",
      "hints": [
       "Turn the letter into 0 to 25 with `ord(letter) - 97`.",
       "Add n, then use `% 26` to wrap round. Then turn it back with `chr(... + 97)`."
      ]
     },
     {
      "kind": "code",
      "title": "Piece 2: whole messages",
      "id": "cipher-2",
      "text": "Add `encode(message, n)`, which shifts every letter in a message. Use small letters, and leave spaces and punctuation alone.",
      "carry": true,
      "check": "f = fn(\"encode\")\nneed(call(f, \"hello\", 3) == \"khoor\", f'encode(\"hello\", 3) should be khoor, not {call(f, \"hello\", 3)}.')\nneed(call(f, \"meet at 5, ok?\", 1) == \"nffu bu 5, pl?\", \"Leave spaces, numbers and punctuation as they are.\")\nneed(call(f, call(f, \"secret plan\", 9), -9) == \"secret plan\", \"Encoding with 9 then -9 should bring the message back.\")",
      "solution": "def shift(letter, n):\n    place = (ord(letter) - 97 + n) % 26\n    return chr(place + 97)\n\ndef encode(message, n):\n    result = \"\"\n    for letter in message:\n        if \"a\" <= letter <= \"z\":\n            result += shift(letter, n)\n        else:\n            result += letter\n    return result\n\nprint(encode(\"hello\", 3))",
      "hints": [
       "Go through the message one letter at a time and build up a result.",
       "`if \"a\" <= letter <= \"z\":` finds the letters."
      ],
      "code": "def shift(letter, n):\n    place = (ord(letter) - 97 + n) % 26\n    return chr(place + 97)\n\nprint(shift(\"a\", 3))\nprint(shift(\"z\", 1))\n"
     },
     {
      "kind": "code",
      "title": "Piece 3: crack it",
      "id": "cipher-3",
      "text": "You found a note: `zpv dsbdlfe ju`. You don't know the key, but there are only 25.\n\nPrint all 25 tries, one per line, and find the one that makes sense. Then put it in a variable called `answer`.",
      "carry": true,
      "check": "need(len(lines) >= 25, \"Print all 25 possible messages.\")\nneed(str(ns.get(\"answer\", \"\")).strip().lower() == \"you cracked it\", \"Look through the lines for real words, then set answer to that message.\")",
      "solution": "def shift(letter, n):\n    place = (ord(letter) - 97 + n) % 26\n    return chr(place + 97)\n\ndef encode(message, n):\n    result = \"\"\n    for letter in message:\n        if \"a\" <= letter <= \"z\":\n            result += shift(letter, n)\n        else:\n            result += letter\n    return result\n\nfor key in range(1, 26):\n    print(key, encode(\"zpv dsbdlfe ju\", -key))\n\nanswer = \"you cracked it\"",
      "hints": [
       "`for key in range(1, 26):` and shift by `-key`."
      ],
      "code": "def shift(letter, n):\n    place = (ord(letter) - 97 + n) % 26\n    return chr(place + 97)\n\ndef encode(message, n):\n    result = \"\"\n    for letter in message:\n        if \"a\" <= letter <= \"z\":\n            result += shift(letter, n)\n        else:\n            result += letter\n    return result\n\nprint(encode(\"hello\", 3))\n"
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
      "title": "Letters are numbers",
      "text": "A computer stores each letter as a number. `ord(\"a\")` tells you the number, and `chr()` goes back. In small letters a is 97, b is 98, and so on to z.\n\nTo count from a = 0, take away 97. Then you can add, and use `% 26` to go round from z back to a.\n\n**Do these topics first:** Functions and Text tricks.",
      "walk": "letter = \"y\"\nplace = ord(letter) - 97\nplace = (place + 3) % 26\nnew = chr(place + 97)\nprint(new)",
      "short": "`ord()` letter to number, `chr()` number to letter, `% 26` to wrap round the alphabet.",
      "trace": [
       [
        1,
        [
         [
          "letter",
          "'y'"
         ]
        ],
        "",
        ""
       ],
       [
        2,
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
        "y is number 24 if a is 0."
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
          "1"
         ]
        ],
        "",
        "24 + 3 is 27, past the end. `% 26` brings it round to 1."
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
          "1"
         ],
         [
          "new",
          "'b'"
         ]
        ],
        "",
        "Add the 97 back and turn it into a letter. 1 is b."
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
          "1"
         ],
         [
          "new",
          "'b'"
         ]
        ],
        "b\n",
        ""
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "One letter at a time",
      "text": "A `for` loop can go through text, one letter at a time. Decide for each letter: change it, or leave it alone. Stick the result onto a new piece of text.\n\nLetters can be compared like numbers, so `\"a\" <= letter <= \"z\"` asks \"is it a small letter?\"",
      "walk": "new = \"\"\nfor letter in \"h i!\":\n    if \"a\" <= letter <= \"z\":\n        new += letter.upper()\n    else:\n        new += letter\nprint(new)",
      "short": "Loop over the text, change what you want, keep the rest.",
      "trace": [
       [
        1,
        [
         [
          "new",
          "''"
         ]
        ],
        "",
        "Start with empty text."
       ],
       [
        2,
        [
         [
          "new",
          "''"
         ],
         [
          "letter",
          "'h'"
         ]
        ],
        "",
        "The next letter. Spaces and signs count too."
       ],
       [
        3,
        [
         [
          "new",
          "''"
         ],
         [
          "letter",
          "'h'"
         ]
        ],
        "",
        "Is it a small letter?"
       ],
       [
        4,
        [
         [
          "new",
          "'H'"
         ],
         [
          "letter",
          "'h'"
         ]
        ],
        "",
        "Yes, so add a changed one."
       ],
       [
        2,
        [
         [
          "new",
          "'H'"
         ],
         [
          "letter",
          "' '"
         ]
        ],
        "",
        "The next letter. Spaces and signs count too."
       ],
       [
        3,
        [
         [
          "new",
          "'H'"
         ],
         [
          "letter",
          "' '"
         ]
        ],
        "",
        "Is it a small letter?"
       ],
       [
        6,
        [
         [
          "new",
          "'H '"
         ],
         [
          "letter",
          "' '"
         ]
        ],
        "",
        "No, so add it just as it is."
       ],
       [
        2,
        [
         [
          "new",
          "'H '"
         ],
         [
          "letter",
          "'i'"
         ]
        ],
        "",
        "The next letter. Spaces and signs count too."
       ],
       [
        3,
        [
         [
          "new",
          "'H '"
         ],
         [
          "letter",
          "'i'"
         ]
        ],
        "",
        "Is it a small letter?"
       ],
       [
        4,
        [
         [
          "new",
          "'H I'"
         ],
         [
          "letter",
          "'i'"
         ]
        ],
        "",
        "Yes, so add a changed one."
       ],
       [
        2,
        [
         [
          "new",
          "'H I'"
         ],
         [
          "letter",
          "'!'"
         ]
        ],
        "",
        "The next letter. Spaces and signs count too."
       ],
       [
        3,
        [
         [
          "new",
          "'H I'"
         ],
         [
          "letter",
          "'!'"
         ]
        ],
        "",
        "Is it a small letter?"
       ],
       [
        6,
        [
         [
          "new",
          "'H I!'"
         ],
         [
          "letter",
          "'!'"
         ]
        ],
        "",
        "No, so add it just as it is."
       ],
       [
        2,
        [
         [
          "new",
          "'H I!'"
         ],
         [
          "letter",
          "'!'"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ],
       [
        7,
        [
         [
          "new",
          "'H I!'"
         ],
         [
          "letter",
          "'!'"
         ]
        ],
        "H I!\n",
        ""
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Try them all",
      "text": "To open a bike lock with 25 numbers, you could simply try them all. For a person that's boring. For a computer it takes no time. This is called **brute force**.\n\nTo undo a code that moved letters forward by n, move them back: use `-n`.",
      "walk": "locked = 17\nfor key in range(1, 4):\n    print(key, locked - key)\nprint(5 + -2)",
      "short": "Loop over every key, print each result, and look for the one that makes sense.",
      "trace": [
       [
        1,
        [
         [
          "locked",
          "17"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "locked",
          "17"
         ],
         [
          "key",
          "1"
         ]
        ],
        "",
        "Go through every key."
       ],
       [
        3,
        [
         [
          "locked",
          "17"
         ],
         [
          "key",
          "1"
         ]
        ],
        "1 16\n",
        "Print the key and what it gives, so you can see which makes sense."
       ],
       [
        2,
        [
         [
          "locked",
          "17"
         ],
         [
          "key",
          "2"
         ]
        ],
        "",
        "Go through every key."
       ],
       [
        3,
        [
         [
          "locked",
          "17"
         ],
         [
          "key",
          "2"
         ]
        ],
        "2 15\n",
        "Print the key and what it gives, so you can see which makes sense."
       ],
       [
        2,
        [
         [
          "locked",
          "17"
         ],
         [
          "key",
          "3"
         ]
        ],
        "",
        "Go through every key."
       ],
       [
        3,
        [
         [
          "locked",
          "17"
         ],
         [
          "key",
          "3"
         ]
        ],
        "3 14\n",
        "Print the key and what it gives, so you can see which makes sense."
       ],
       [
        2,
        [
         [
          "locked",
          "17"
         ],
         [
          "key",
          "3"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ],
       [
        4,
        [
         [
          "locked",
          "17"
         ],
         [
          "key",
          "3"
         ]
        ],
        "3\n",
        "Adding a minus number is the same as going back."
       ]
      ]
     }
    ]
   },
   {
    "id": "quiz",
    "title": "Quiz maker",
    "glyph": "score += 1",
    "blurb": "Write a quiz and try it on your family",
    "steps": [
     {
      "kind": "code",
      "title": "Piece 1: questions as data",
      "id": "quiz-1",
      "text": "Each question is a dictionary with `\"q\"` and `\"a\"`. Ask them all and print the score at the end, like `Score: 2/2`.\n\nChange the questions to your own if you like. Keep at least 2.",
      "code": "questions = [\n    {\"q\": \"How many legs does a spider have? \", \"a\": \"8\"},\n    {\"q\": \"Which word starts a function? \", \"a\": \"def\"},\n]\nscore = 0\n",
      "check": "qs = ns.get(\"questions\")\nr = run(*[q[\"a\"] for q in qs])\nneed(f\"{len(qs)}/{len(qs)}\" in r.out, f\"With every answer right, I want Score: {len(qs)}/{len(qs)} at the end.\")\nr = run(*[\"zzz\" for q in qs])\nneed(f\"0/{len(qs)}\" in r.out, f\"With every answer wrong, I want Score: 0/{len(qs)}.\")",
      "solution": "questions = [\n    {\"q\": \"How many legs does a spider have? \", \"a\": \"8\"},\n    {\"q\": \"Which word starts a function? \", \"a\": \"def\"},\n]\nscore = 0\n\nfor item in questions:\n    answer = input(item[\"q\"])\n    if answer == item[\"a\"]:\n        score += 1\n\nprint(f\"Score: {score}/{len(questions)}\")",
      "hints": [
       "`for item in questions:` then `input(item[\"q\"])`."
      ]
     },
     {
      "kind": "code",
      "title": "Piece 2: be kind",
      "id": "quiz-2",
      "text": "People type `Def ` or `DEF`. Accept answers whatever the capitals, and ignore spaces at the ends. When an answer is wrong, show the right one.",
      "carry": true,
      "check": "qs = ns.get(\"questions\")\nr = run(*[\"  \" + q[\"a\"].upper() + \" \" for q in qs])\nneed(f\"{len(qs)}/{len(qs)}\" in r.out, \"I added spaces and capitals to the right answers and they were marked wrong.\")\nr = run_src(src.replace(\"input(\", \"(lambda p: 'zzz')(\"))\nneed(all(q[\"a\"].lower() in r.out.lower() for q in qs), \"When I get one wrong, show me the right answer.\")",
      "solution": "questions = [\n    {\"q\": \"How many legs does a spider have? \", \"a\": \"8\"},\n    {\"q\": \"Which word starts a function? \", \"a\": \"def\"},\n]\nscore = 0\n\nfor item in questions:\n    answer = input(item[\"q\"])\n    if answer.strip().lower() == item[\"a\"].lower():\n        score += 1\n        print(\"Yes!\")\n    else:\n        print(\"No, it was\", item[\"a\"])\n\nprint(f\"Score: {score}/{len(questions)}\")",
      "hints": [
       "`.strip()` removes spaces at the ends. `.lower()` makes small letters. Do it to both sides."
      ],
      "code": "questions = [\n    {\"q\": \"How many legs does a spider have? \", \"a\": \"8\"},\n    {\"q\": \"Which word starts a function? \", \"a\": \"def\"},\n]\nscore = 0\n\nfor item in questions:\n    answer = input(item[\"q\"])\n    if answer == item[\"a\"]:\n        score += 1\n\nprint(f\"Score: {score}/{len(questions)}\")\n"
     },
     {
      "kind": "code",
      "title": "Piece 3: shuffle and repeat",
      "id": "quiz-3",
      "text": "Ask the questions in a random order. When the round is over, ask `Again? ` and start a new round if they type `y`.",
      "carry": true,
      "check": "qs = ns.get(\"questions\")\nn = len(qs)\nr = run(*([\"zzz\"] * n + [\"y\"] + [\"zzz\"] * n + [\"n\"]))\nneed(r.error is None, \"I played a round, typed y, played again, then typed n. It crashed or didn't stop.\")\nneed(r.out.count(f\"0/{n}\") == 2, f\"I want the score after each round, starting again from 0. After two rounds I looked for 0/{n} twice.\")\nneed(calls(\"shuffle\", \"sample\", \"choice\", \"randint\", \"randrange\", \"random\"), \"Shuffle the questions with random.shuffle(questions).\")",
      "solution": "import random\n\nquestions = [\n    {\"q\": \"How many legs does a spider have? \", \"a\": \"8\"},\n    {\"q\": \"Which word starts a function? \", \"a\": \"def\"},\n]\n\ndef play():\n    score = 0\n    random.shuffle(questions)\n    for item in questions:\n        answer = input(item[\"q\"])\n        if answer.strip().lower() == item[\"a\"].lower():\n            score += 1\n            print(\"Yes!\")\n        else:\n            print(\"No, it was\", item[\"a\"])\n    print(f\"Score: {score}/{len(questions)}\")\n\nwhile True:\n    play()\n    if input(\"Again? \") != \"y\":\n        break",
      "hints": [
       "Put one round in a function called `play()`.",
       "Then loop: play, ask, and `break` unless the answer is `y`."
      ],
      "code": "questions = [\n    {\"q\": \"How many legs does a spider have? \", \"a\": \"8\"},\n    {\"q\": \"Which word starts a function? \", \"a\": \"def\"},\n]\nscore = 0\n\nfor item in questions:\n    answer = input(item[\"q\"])\n    if answer.strip().lower() == item[\"a\"].lower():\n        score += 1\n        print(\"Yes!\")\n    else:\n        print(\"No, it was\", item[\"a\"])\n\nprint(f\"Score: {score}/{len(questions)}\")\n"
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
      "title": "A list of dictionaries",
      "text": "One quiz question has parts: the question and its answer. A dictionary keeps those together. A quiz has many questions, so put the dictionaries in a list. This shape, a list of dictionaries, is everywhere: contacts, songs, high scores.\n\n**Do these topics first:** Functions, Dictionaries and Modules.",
      "walk": "quiz = [{\"q\": \"2+2\", \"a\": \"4\"}, {\"q\": \"3*3\", \"a\": \"9\"}]\nfor item in quiz:\n    print(item[\"q\"], \"is\", item[\"a\"])",
      "short": "`for item in list:` gives you one dictionary. Then `item[\"q\"]` gives you one part.",
      "trace": [
       [
        1,
        [
         [
          "quiz",
          "[{'q': '2+2', 'a': '4'}, {'q': '3*3', 'a': '9'}]"
         ]
        ],
        "",
        "A list with two dictionaries in it."
       ],
       [
        2,
        [
         [
          "quiz",
          "[{'q': '2+2', 'a': '4'}, {'q': '3*3', 'a': '9'}]"
         ],
         [
          "item",
          "{'q': '2+2', 'a': '4'}"
         ]
        ],
        "",
        "item is one whole dictionary."
       ],
       [
        3,
        [
         [
          "quiz",
          "[{'q': '2+2', 'a': '4'}, {'q': '3*3', 'a': '9'}]"
         ],
         [
          "item",
          "{'q': '2+2', 'a': '4'}"
         ]
        ],
        "2+2 is 4\n",
        "Look up its parts by name."
       ],
       [
        2,
        [
         [
          "quiz",
          "[{'q': '2+2', 'a': '4'}, {'q': '3*3', 'a': '9'}]"
         ],
         [
          "item",
          "{'q': '3*3', 'a': '9'}"
         ]
        ],
        "",
        "item is one whole dictionary."
       ],
       [
        3,
        [
         [
          "quiz",
          "[{'q': '2+2', 'a': '4'}, {'q': '3*3', 'a': '9'}]"
         ],
         [
          "item",
          "{'q': '3*3', 'a': '9'}"
         ]
        ],
        "3*3 is 9\n",
        "Look up its parts by name."
       ],
       [
        2,
        [
         [
          "quiz",
          "[{'q': '2+2', 'a': '4'}, {'q': '3*3', 'a': '9'}]"
         ],
         [
          "item",
          "{'q': '3*3', 'a': '9'}"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Be kind about answers",
      "text": "People type spaces and capitals without noticing. `.strip()` takes spaces off both ends, and `.lower()` makes small letters. Clean what they typed **and** the right answer, and small slips don't matter.",
      "walk": "typed = \"  Blue \"\nright = \"blue\"\nprint(typed == right)\nclean = typed.strip().lower()\nprint(clean == right)",
      "short": "`answer.strip().lower()` before you compare.",
      "trace": [
       [
        1,
        [
         [
          "typed",
          "'  Blue '"
         ]
        ],
        "",
        "What someone might type."
       ],
       [
        2,
        [
         [
          "typed",
          "'  Blue '"
         ],
         [
          "right",
          "'blue'"
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "typed",
          "'  Blue '"
         ],
         [
          "right",
          "'blue'"
         ]
        ],
        "False\n",
        "Not the same, because of the spaces and the capital."
       ],
       [
        4,
        [
         [
          "typed",
          "'  Blue '"
         ],
         [
          "right",
          "'blue'"
         ],
         [
          "clean",
          "'blue'"
         ]
        ],
        "",
        "Off with the spaces, then small letters."
       ],
       [
        5,
        [
         [
          "typed",
          "'  Blue '"
         ],
         [
          "right",
          "'blue'"
         ],
         [
          "clean",
          "'blue'"
         ]
        ],
        "True\n",
        "Now they match."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Mix it up and go again",
      "text": "`random.shuffle(list)` mixes a list, like a pack of cards. It changes the list itself and gives nothing back. Remember `import random` at the top.\n\nTo play more than once, put the whole round in a function. Then call it inside a loop until the person has had enough. Below, the list stands for what they type.",
      "walk": "answers = [\"y\", \"n\"]\n\ndef play():\n    print(\"a round\")\n\nwhile True:\n    play()\n    if answers.pop(0) != \"y\":\n        break\nprint(\"bye\")",
      "short": "A round in a function, a `while True` around it, and `break` when they don't say yes.",
      "trace": [
       [
        1,
        [
         [
          "answers",
          "['y', 'n']"
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "answers",
          "['y', 'n']"
         ]
        ],
        "",
        "Everything in one round goes in here."
       ],
       [
        6,
        [
         [
          "answers",
          "['y', 'n']"
         ]
        ],
        "",
        "Go round again."
       ],
       [
        7,
        [
         [
          "answers",
          "['y', 'n']"
         ]
        ],
        "",
        "Play one round."
       ],
       [
        4,
        [
         [
          "in",
          "play"
         ]
        ],
        "a round\n",
        ""
       ],
       [
        8,
        [
         [
          "answers",
          "['n']"
         ]
        ],
        "",
        "`.pop(0)` takes the next answer out of the list. Is it something other than y?"
       ],
       [
        6,
        [
         [
          "answers",
          "['n']"
         ]
        ],
        "",
        "Go round again."
       ],
       [
        7,
        [
         [
          "answers",
          "['n']"
         ]
        ],
        "",
        "Play one round."
       ],
       [
        4,
        [
         [
          "in",
          "play"
         ]
        ],
        "a round\n",
        ""
       ],
       [
        8,
        [
         [
          "answers",
          "[]"
         ]
        ],
        "",
        "`.pop(0)` takes the next answer out of the list. Is it something other than y?"
       ],
       [
        9,
        [
         [
          "answers",
          "[]"
         ]
        ],
        "",
        "Yes, so stop."
       ],
       [
        10,
        [
         [
          "answers",
          "[]"
         ]
        ],
        "bye\n",
        ""
       ]
      ]
     }
    ]
   },
   {
    "id": "adventure",
    "title": "Text adventure",
    "glyph": "> go north",
    "blurb": "Build a world to explore",
    "steps": [
     {
      "kind": "code",
      "title": "Piece 1: rooms on a map",
      "id": "adventure-1",
      "text": "The whole world is one dictionary. Each room has a description and its exits.\n\nIn the code, `\\n` starts a new line. Inside an f-string with double quotes, write keys with single quotes: `['text']`.\n\nRun it and walk around. Type `north` or `south`. Then add a third room of your own, with a way in and a way back.",
      "code": "rooms = {\n    \"workshop\": {\"text\": \"Tools hang on every wall.\", \"exits\": {\"north\": \"yard\"}},\n    \"yard\": {\"text\": \"A broken robot sits in the rain.\", \"exits\": {\"south\": \"workshop\"}},\n}\n\nhere = \"workshop\"\nwhile True:\n    print(f\"\\nYou are in the {here}. {rooms[here]['text']}\")\n    print(\"Exits:\", \", \".join(rooms[here][\"exits\"]))\n    move = input(\"> \")\n    if move == \"quit\":\n        break\n    if move in rooms[here][\"exits\"]:\n        here = rooms[here][\"exits\"][move]\n    else:\n        print(\"You can't go that way.\")\n",
      "check": "# Some games ask something first, like a name. Find out how many answers come before the first move.\nlead = None\nfor n in range(5):\n    r = run_src(src, *[\"quit\"] * (n + 1))\n    need(r.error is None, f\"I typed quit and it crashed. {r.error and r.error['raw']}\")\n    if not r.waiting:\n        lead = [\"quit\"] * n\n        break\nneed(lead is not None, \"I typed quit and the game kept going. Keep the quit command.\")\ndef play(*moves): return run(*lead, *moves)\nfresh = play(\"quit\").ns\nstart = fresh.get(\"here\")\nneed(isinstance(fresh.get(\"rooms\"), dict), \"Keep the map in a dictionary called rooms.\")\nneed(start in fresh[\"rooms\"], \"Keep the player's room in a variable called here, and start it in one of your rooms.\")\nrooms = fresh[\"rooms\"]\nneed(len(rooms) >= 3, \"Add a third room to the rooms dictionary.\")\nfor name, room in rooms.items():\n    for way, to in room[\"exits\"].items():\n        need(to in rooms, f\"The {name} has an exit to {to}, but there's no room with that name.\")\nseen, todo = set(), [start]\nwhile todo:\n    x = todo.pop()\n    if x not in seen:\n        seen.add(x); todo += rooms[x][\"exits\"].values()\nneed(seen == set(rooms), \"There's a room nobody can get to. Add an exit that leads to it.\")",
      "solution": "rooms = {\n    \"workshop\": {\"text\": \"Tools hang on every wall.\", \"exits\": {\"north\": \"yard\"}},\n    \"yard\": {\"text\": \"A broken robot sits in the rain.\", \"exits\": {\"south\": \"workshop\", \"east\": \"tower\"}},\n    \"tower\": {\"text\": \"A radio crackles.\", \"exits\": {\"west\": \"yard\"}},\n}\n\nhere = \"workshop\"\nwhile True:\n    print(f\"\\nYou are in the {here}. {rooms[here]['text']}\")\n    print(\"Exits:\", \", \".join(rooms[here][\"exits\"]))\n    move = input(\"> \")\n    if move == \"quit\":\n        break\n    if move in rooms[here][\"exits\"]:\n        here = rooms[here][\"exits\"][move]\n    else:\n        print(\"You can't go that way.\")",
      "hints": [
       "Copy one of the room lines, change it, then add an exit to it from another room."
      ]
     },
     {
      "kind": "code",
      "title": "Piece 2: things to find",
      "id": "adventure-2",
      "text": "Put items in rooms and let the player carry them. Add:\n\n- an `\"items\"` list in every room, for example `\"items\": [\"battery\"]`\n- a list called `bag`\n- the command `take battery`, which moves it from the room to the bag\n\nPut at least one item in the room where the player starts.",
      "carry": true,
      "check": "# Some games ask something first, like a name. Find out how many answers come before the first move.\nlead = None\nfor n in range(5):\n    r = run_src(src, *[\"quit\"] * (n + 1))\n    need(r.error is None, f\"I typed quit and it crashed. {r.error and r.error['raw']}\")\n    if not r.waiting:\n        lead = [\"quit\"] * n\n        break\nneed(lead is not None, \"I typed quit and the game kept going. Keep the quit command.\")\ndef play(*moves): return run(*lead, *moves)\nfresh = play(\"quit\").ns\nstart = fresh.get(\"here\")\nneed(isinstance(fresh.get(\"rooms\"), dict), \"Keep the map in a dictionary called rooms.\")\nneed(start in fresh[\"rooms\"], \"Keep the player's room in a variable called here, and start it in one of your rooms.\")\nrooms = fresh[\"rooms\"]\nneed(all(\"items\" in r for r in rooms.values()), 'Every room needs an \"items\" list, even if it is empty: \"items\": [].')\nneed(rooms[start][\"items\"], f\"Put at least one item in the {start}, where the player starts.\")\nneed(\"bag\" in fresh, \"Make a list called bag.\")\nitem = rooms[start][\"items\"][0]\nr = play(f\"take {item}\", \"quit\")\nneed(r.error is None, f\"I typed take {item} and it crashed.\")\nneed(item in r.ns.get(\"bag\", []), f\"After take {item}, it should be in the bag.\")\nneed(item not in r.ns[\"rooms\"][start][\"items\"], f\"After take {item}, it should be gone from the room.\")\nneed(play(\"take zzz\", \"quit\").error is None, \"I tried to take something that isn't there and it crashed.\")",
      "solution": "rooms = {\n    \"workshop\": {\"text\": \"Tools hang on every wall.\", \"exits\": {\"north\": \"yard\"}, \"items\": [\"battery\"]},\n    \"yard\": {\"text\": \"A broken robot sits in the rain.\", \"exits\": {\"south\": \"workshop\", \"east\": \"tower\"}, \"items\": []},\n    \"tower\": {\"text\": \"A radio crackles.\", \"exits\": {\"west\": \"yard\"}, \"items\": [\"wrench\"]},\n}\n\nbag = []\nhere = \"workshop\"\nwhile True:\n    room = rooms[here]\n    print(f\"\\nYou are in the {here}. {room['text']}\")\n    print(\"Exits:\", \", \".join(room[\"exits\"]))\n    print(\"You see:\", \", \".join(room[\"items\"]))\n    move = input(\"> \")\n    if move == \"quit\":\n        break\n    if move.startswith(\"take \"):\n        item = move[5:]\n        if item in room[\"items\"]:\n            room[\"items\"].remove(item)\n            bag.append(item)\n            print(\"Taken.\")\n        else:\n            print(\"There isn't one here.\")\n    elif move in room[\"exits\"]:\n        here = room[\"exits\"][move]\n    else:\n        print(\"You can't do that.\")",
      "hints": [
       "`move.startswith(\"take \")` spots the command. `move[5:]` is the rest.",
       "Lists have `.remove(item)` and `.append(item)`."
      ],
      "code": "rooms = {\n    \"workshop\": {\"text\": \"Tools hang on every wall.\", \"exits\": {\"north\": \"yard\"}},\n    \"yard\": {\"text\": \"A broken robot sits in the rain.\", \"exits\": {\"south\": \"workshop\", \"east\": \"tower\"}},\n    \"tower\": {\"text\": \"A radio crackles.\", \"exits\": {\"west\": \"yard\"}},\n}\n\nhere = \"workshop\"\nwhile True:\n    print(f\"\\nYou are in the {here}. {rooms[here]['text']}\")\n    print(\"Exits:\", \", \".join(rooms[here][\"exits\"]))\n    move = input(\"> \")\n    if move == \"quit\":\n        break\n    if move in rooms[here][\"exits\"]:\n        here = rooms[here][\"exits\"][move]\n    else:\n        print(\"You can't go that way.\")\n"
     },
     {
      "kind": "code",
      "title": "Piece 3: a way to win",
      "id": "adventure-3",
      "text": "A game needs an ending. Choose one item and one room. When the player is in that room with that item in the bag, print `You win` and stop.\n\nSet `goal_item` and `goal_room` at the top so the rule is easy to change. Then let someone else play it.",
      "carry": true,
      "check": "# Some games ask something first, like a name. Find out how many answers come before the first move.\nlead = None\nfor n in range(5):\n    r = run_src(src, *[\"quit\"] * (n + 1))\n    need(r.error is None, f\"I typed quit and it crashed. {r.error and r.error['raw']}\")\n    if not r.waiting:\n        lead = [\"quit\"] * n\n        break\nneed(lead is not None, \"I typed quit and the game kept going. Keep the quit command.\")\ndef play(*moves): return run(*lead, *moves)\nfresh = play(\"quit\").ns\nstart = fresh.get(\"here\")\nneed(isinstance(fresh.get(\"rooms\"), dict), \"Keep the map in a dictionary called rooms.\")\nneed(start in fresh[\"rooms\"], \"Keep the player's room in a variable called here, and start it in one of your rooms.\")\nrooms = fresh[\"rooms\"]\ngi, gr = ns.get(\"goal_item\"), ns.get(\"goal_room\")\nrooms = fresh[\"rooms\"]\nneed(gr in rooms, \"Set goal_room to the name of one of your rooms.\")\nneed(gi, \"Set goal_item to the name of one of your items.\")\ndef path(a, b):\n    todo, seen = [(a, [])], set()\n    while todo:\n        x, p = todo.pop(0)\n        if x == b: return p\n        if x in seen: continue\n        seen.add(x)\n        todo += [(t, p + [w]) for w, t in rooms[x][\"exits\"].items()]\nwhere = [n for n, r in rooms.items() if gi in r[\"items\"]]\nneed(where, f\"No room has the item {gi} in it.\")\na, b = path(start, where[0]), path(where[0], gr)\nneed(a is not None and b is not None, \"I can't find a way to win. Check the exits.\")\nr = play(*(a + [f\"take {gi}\"] + b + [\"quit\"]))\nneed(\"You win\" in r.out, f\"I took the {gi} to the {gr} and didn't see You win.\")\nr = play(*((path(start, gr) or []) + [\"quit\"]))\nneed(\"You win\" not in r.out, f\"I went to the {gr} without the {gi} and still won.\")",
      "solution": "goal_item = \"battery\"\ngoal_room = \"yard\"\n\nrooms = {\n    \"workshop\": {\"text\": \"Tools hang on every wall.\", \"exits\": {\"north\": \"yard\"}, \"items\": [\"battery\"]},\n    \"yard\": {\"text\": \"A broken robot sits in the rain.\", \"exits\": {\"south\": \"workshop\", \"east\": \"tower\"}, \"items\": []},\n    \"tower\": {\"text\": \"A radio crackles.\", \"exits\": {\"west\": \"yard\"}, \"items\": [\"wrench\"]},\n}\n\nbag = []\nhere = \"workshop\"\nwhile True:\n    if here == goal_room and goal_item in bag:\n        print(\"The robot blinks and stands up. You win!\")\n        break\n    room = rooms[here]\n    print(f\"\\nYou are in the {here}. {room['text']}\")\n    print(\"Exits:\", \", \".join(room[\"exits\"]))\n    print(\"You see:\", \", \".join(room[\"items\"]))\n    move = input(\"> \")\n    if move == \"quit\":\n        break\n    if move.startswith(\"take \"):\n        item = move[5:]\n        if item in room[\"items\"]:\n            room[\"items\"].remove(item)\n            bag.append(item)\n            print(\"Taken.\")\n        else:\n            print(\"There isn't one here.\")\n    elif move in room[\"exits\"]:\n        here = room[\"exits\"][move]\n    else:\n        print(\"You can't do that.\")",
      "hints": [
       "Check at the top of the loop: `if here == goal_room and goal_item in bag:`"
      ],
      "code": "rooms = {\n    \"workshop\": {\"text\": \"Tools hang on every wall.\", \"exits\": {\"north\": \"yard\"}, \"items\": [\"battery\"]},\n    \"yard\": {\"text\": \"A broken robot sits in the rain.\", \"exits\": {\"south\": \"workshop\", \"east\": \"tower\"}, \"items\": []},\n    \"tower\": {\"text\": \"A radio crackles.\", \"exits\": {\"west\": \"yard\"}, \"items\": [\"wrench\"]},\n}\n\nbag = []\nhere = \"workshop\"\nwhile True:\n    room = rooms[here]\n    print(f\"\\nYou are in the {here}. {room['text']}\")\n    print(\"Exits:\", \", \".join(room[\"exits\"]))\n    print(\"You see:\", \", \".join(room[\"items\"]))\n    move = input(\"> \")\n    if move == \"quit\":\n        break\n    if move.startswith(\"take \"):\n        item = move[5:]\n        if item in room[\"items\"]:\n            room[\"items\"].remove(item)\n            bag.append(item)\n            print(\"Taken.\")\n        else:\n            print(\"There isn't one here.\")\n    elif move in room[\"exits\"]:\n        here = room[\"exits\"][move]\n    else:\n        print(\"You can't do that.\")\n"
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
      "title": "A dictionary inside a dictionary",
      "text": "A game map answers questions like \"what's north of the hall?\". Do it in two steps: look up the room, then look up the direction inside it. So each room's value is another dictionary.\n\n**Do these topics first:** While loops, Dictionaries and Text tricks.",
      "walk": "rooms = {\"hall\": {\"north\": \"lab\"}, \"lab\": {\"south\": \"hall\"}}\nhere = \"hall\"\nexits = rooms[here]\nhere = exits[\"north\"]\nprint(here)\nprint(\"east\" in rooms[here])",
      "short": "`rooms[here][\"north\"]` looks up the room, then the direction.",
      "trace": [
       [
        1,
        [
         [
          "rooms",
          "{'hall': {'north': 'lab'}, 'lab': {'south': 'hall'}}"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "rooms",
          "{'hall': {'north': 'lab'}, 'lab': {'south': 'hall'}}"
         ],
         [
          "here",
          "'hall'"
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "rooms",
          "{'hall': {'north': 'lab'}, 'lab': {'south': 'hall'}}"
         ],
         [
          "here",
          "'hall'"
         ],
         [
          "exits",
          "{'north': 'lab'}"
         ]
        ],
        "",
        "First step: find the room."
       ],
       [
        4,
        [
         [
          "rooms",
          "{'hall': {'north': 'lab'}, 'lab': {'south': 'hall'}}"
         ],
         [
          "here",
          "'lab'"
         ],
         [
          "exits",
          "{'north': 'lab'}"
         ]
        ],
        "",
        "Second step: find where north goes. Now we're there."
       ],
       [
        5,
        [
         [
          "rooms",
          "{'hall': {'north': 'lab'}, 'lab': {'south': 'hall'}}"
         ],
         [
          "here",
          "'lab'"
         ],
         [
          "exits",
          "{'north': 'lab'}"
         ]
        ],
        "lab\n",
        ""
       ],
       [
        6,
        [
         [
          "rooms",
          "{'hall': {'north': 'lab'}, 'lab': {'south': 'hall'}}"
         ],
         [
          "here",
          "'lab'"
         ],
         [
          "exits",
          "{'north': 'lab'}"
         ]
        ],
        "False\n",
        "The lab has no exit to the east."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "From one list to another",
      "text": "Picking something up means two things: take it **out** of one list, and put it **into** another. Check that it's there first, because removing something that isn't in the list is an error.\n\nFor a command with two words, `.startswith(\"eat \")` checks the first, and a slice gives you the rest.",
      "walk": "plate = [\"egg\", \"roll\"]\neaten = []\norder = \"eat egg\"\nif order.startswith(\"eat \"):\n    food = order[4:]\n    if food in plate:\n        plate.remove(food)\n        eaten.append(food)\nprint(plate, eaten)",
      "short": "Check with `in`, then `.remove()` from one list and `.append()` to the other.",
      "trace": [
       [
        1,
        [
         [
          "plate",
          "['egg', 'roll']"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "plate",
          "['egg', 'roll']"
         ],
         [
          "eaten",
          "[]"
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "plate",
          "['egg', 'roll']"
         ],
         [
          "eaten",
          "[]"
         ],
         [
          "order",
          "'eat egg'"
         ]
        ],
        "",
        ""
       ],
       [
        4,
        [
         [
          "plate",
          "['egg', 'roll']"
         ],
         [
          "eaten",
          "[]"
         ],
         [
          "order",
          "'eat egg'"
         ]
        ],
        "",
        "Does it begin with \"eat \"?"
       ],
       [
        5,
        [
         [
          "plate",
          "['egg', 'roll']"
         ],
         [
          "eaten",
          "[]"
         ],
         [
          "order",
          "'eat egg'"
         ],
         [
          "food",
          "'egg'"
         ]
        ],
        "",
        "Everything after the first 4 characters."
       ],
       [
        6,
        [
         [
          "plate",
          "['egg', 'roll']"
         ],
         [
          "eaten",
          "[]"
         ],
         [
          "order",
          "'eat egg'"
         ],
         [
          "food",
          "'egg'"
         ]
        ],
        "",
        "Is it really there?"
       ],
       [
        7,
        [
         [
          "plate",
          "['roll']"
         ],
         [
          "eaten",
          "[]"
         ],
         [
          "order",
          "'eat egg'"
         ],
         [
          "food",
          "'egg'"
         ]
        ],
        "",
        "Out of one list."
       ],
       [
        8,
        [
         [
          "plate",
          "['roll']"
         ],
         [
          "eaten",
          "['egg']"
         ],
         [
          "order",
          "'eat egg'"
         ],
         [
          "food",
          "'egg'"
         ]
        ],
        "",
        "Into the other."
       ],
       [
        9,
        [
         [
          "plate",
          "['roll']"
         ],
         [
          "eaten",
          "['egg']"
         ],
         [
          "order",
          "'eat egg'"
         ],
         [
          "food",
          "'egg'"
         ]
        ],
        "['roll'] ['egg']\n",
        ""
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Two things must be true",
      "text": "A win usually needs two things at the same moment: you have the thing, **and** you're in the place. Check after every move, and leave the loop when both are true.",
      "walk": "bag = [\"key\"]\nwant, door = \"key\", \"gate\"\nfor here in [\"path\", \"gate\"]:\n    if here == door and want in bag:\n        print(\"open!\")\n        break",
      "short": "`if place == goal and item in bag:` then say so and `break`.",
      "trace": [
       [
        1,
        [
         [
          "bag",
          "['key']"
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
          "['key']"
         ],
         [
          "want",
          "'key'"
         ],
         [
          "door",
          "'gate'"
         ]
        ],
        "",
        "The rule, at the top, where it's easy to change."
       ],
       [
        3,
        [
         [
          "bag",
          "['key']"
         ],
         [
          "want",
          "'key'"
         ],
         [
          "door",
          "'gate'"
         ],
         [
          "here",
          "'path'"
         ]
        ],
        "",
        "Walk to the next place."
       ],
       [
        4,
        [
         [
          "bag",
          "['key']"
         ],
         [
          "want",
          "'key'"
         ],
         [
          "door",
          "'gate'"
         ],
         [
          "here",
          "'path'"
         ]
        ],
        "",
        "Right place **and** the right thing?"
       ],
       [
        3,
        [
         [
          "bag",
          "['key']"
         ],
         [
          "want",
          "'key'"
         ],
         [
          "door",
          "'gate'"
         ],
         [
          "here",
          "'gate'"
         ]
        ],
        "",
        "Walk to the next place."
       ],
       [
        4,
        [
         [
          "bag",
          "['key']"
         ],
         [
          "want",
          "'key'"
         ],
         [
          "door",
          "'gate'"
         ],
         [
          "here",
          "'gate'"
         ]
        ],
        "",
        "Right place **and** the right thing?"
       ],
       [
        5,
        [
         [
          "bag",
          "['key']"
         ],
         [
          "want",
          "'key'"
         ],
         [
          "door",
          "'gate'"
         ],
         [
          "here",
          "'gate'"
         ]
        ],
        "open!\n",
        "Both true."
       ],
       [
        6,
        [
         [
          "bag",
          "['key']"
         ],
         [
          "want",
          "'key'"
         ],
         [
          "door",
          "'gate'"
         ],
         [
          "here",
          "'gate'"
         ]
        ],
        "",
        "Leave the loop. The game is over."
       ]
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
      "title": "Piece 1: read one command",
      "id": "remote-1",
      "text": "Robots are often driven by short codes. `f3` means forward 3, `l` is left, `r` is right.\n\nWrite `do(command)` that runs one code. Then use it to reach the flag.",
      "world": "########\n#>....##\n#####.##\n#####.##\n#####G##\n########",
      "code": "import robot\n\ndef do(command):\n    if command == \"l\":\n        robot.left()\n\ndo(\"f4\")\ndo(\"r\")\ndo(\"f3\")\n",
      "check": "need(world.at_goal, \"Not at the flag yet.\")\nneed(calls(\"do\"), \"Use do() to drive.\")\nr = run_world(\"#####\\n#...#\\n#...#\\n#^..#\\n#####\", 'do(\"f2\"); do(\"r\"); do(\"f2\"); do(\"l\")')\nneed(r.error is None and r.world.facing == \"north\" and r.world.moves == 4, \"I tried f2, r, f2, l with your do() and it didn't work.\")",
      "solution": "import robot\n\ndef do(command):\n    if command == \"l\":\n        robot.left()\n    elif command == \"r\":\n        robot.right()\n    elif command[0] == \"f\":\n        robot.forward(int(command[1:]))\n\ndo(\"f4\")\ndo(\"r\")\ndo(\"f3\")",
      "hints": [
       "`command[0]` is the letter. `command[1:]` is the number, as text."
      ]
     },
     {
      "kind": "code",
      "title": "Piece 2: a whole program",
      "id": "remote-2",
      "text": "Now run a whole string of codes: `run(\"f4 r f3\")`. Use it to collect the bolt and reach the flag. Add a new code, `p`, for pick up.",
      "carry": true,
      "world": "########\n#>..*.##\n#####.##\n#.....##\n#.######\n#....G##\n########",
      "check": "need(world.bolts_left == 0, \"The bolt is still there.\")\nneed(world.at_goal, \"Got the bolt. Now get to the flag.\")\nneed(\"run\" in ns, \"Make a function called run.\")",
      "solution": "import robot\n\ndef do(command):\n    if command == \"l\":\n        robot.left()\n    elif command == \"r\":\n        robot.right()\n    elif command == \"p\":\n        robot.pick_up()\n    elif command[0] == \"f\":\n        robot.forward(int(command[1:]))\n\ndef run(program):\n    for command in program.split():\n        do(command)\n\nrun(\"f3 p f1 r f2 r f4 l f2 l f4\")",
      "hints": [
       "Split the text into pieces, then `do` each one."
      ],
      "code": "import robot\n\ndef do(command):\n    if command == \"l\":\n        robot.left()\n    elif command == \"r\":\n        robot.right()\n    elif command[0] == \"f\":\n        robot.forward(int(command[1:]))\n\ndo(\"f4\")\ndo(\"r\")\ndo(\"f3\")\n"
     },
     {
      "kind": "code",
      "title": "Piece 3: live control",
      "id": "remote-3",
      "text": "Let a person drive. Ask for commands with `input(\"> \")` until they type `stop`.\n\nFirst delete your old `run(...)` line at the bottom, because this is a new map.\n\nIf they type rubbish, print `?` instead of crashing. If there's a wall in the way, stop before it.",
      "carry": true,
      "world": "########\n#>.....#\n#.####.#\n#.#..#.#\n#......#\n########",
      "check": "r = run(\"f2\", \"stop\")\nneed(r.error is None and r.world.moves == 2, \"I typed f2 then stop. The robot should move 2 and the program should end.\")\nr = run(\"banana\", \"f\", \"fx\", \"stop\")\nneed(r.error is None, \"I typed banana, f and fx, and it crashed.\")\nneed(r.out.count(\"?\") - run(\"l\", \"l\", \"l\", \"stop\").out.count(\"?\") >= 3, \"For each bad command it should print ?\")\nr = run(\"f99\", \"stop\")\nneed(r.error is None and r.world.moves == 5, \"I typed f99. It should drive to the wall and stop there.\")",
      "solution": "import robot\n\ndef do(command):\n    if command == \"l\":\n        robot.left()\n    elif command == \"r\":\n        robot.right()\n    elif command == \"p\":\n        robot.pick_up()\n    elif command.startswith(\"f\"):\n        rest = command[1:]\n        if rest.isdigit():\n            robot.forward(min(int(rest), robot.distance()))\n        else:\n            print(\"?\")\n    else:\n        print(\"?\")\n\nwhile True:\n    command = input(\"> \")\n    if command == \"stop\":\n        break\n    do(command)",
      "hints": [
       "`min(steps, robot.distance())` never goes too far.",
       "For `f`, look at `rest = command[1:]`. Go only if `rest.isdigit()`, or else print `?`. Don't forget a last `else` for unknown letters."
      ],
      "code": "import robot\n\ndef do(command):\n    if command == \"l\":\n        robot.left()\n    elif command == \"r\":\n        robot.right()\n    elif command == \"p\":\n        robot.pick_up()\n    elif command[0] == \"f\":\n        robot.forward(int(command[1:]))\n\ndef run(program):\n    for command in program.split():\n        do(command)\n\nrun(\"f3 p f1 r f2 r f4 l f2 l f4\")\n"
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
      "title": "Codes that mean something",
      "text": "`f3` is a tiny language: a letter for what to do, then a number for how much. To read it, cut it in two and turn the second part into a number.\n\n**Do these topics first:** Functions, Text tricks, and Sensors in the Robot lab.",
      "walk": "command = \"f3\"\nwhat = command[0]\nrest = command[1:]\nsteps = int(rest)\nprint(what, steps)",
      "short": "`text[0]` is the first letter, `text[1:]` is everything after it.",
      "trace": [
       [
        1,
        [
         [
          "command",
          "'f3'"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "command",
          "'f3'"
         ],
         [
          "what",
          "'f'"
         ]
        ],
        "",
        "The first letter."
       ],
       [
        3,
        [
         [
          "command",
          "'f3'"
         ],
         [
          "what",
          "'f'"
         ],
         [
          "rest",
          "'3'"
         ]
        ],
        "",
        "Everything after it. Still text."
       ],
       [
        4,
        [
         [
          "command",
          "'f3'"
         ],
         [
          "what",
          "'f'"
         ],
         [
          "rest",
          "'3'"
         ],
         [
          "steps",
          "3"
         ]
        ],
        "",
        "Now a number we can use."
       ],
       [
        5,
        [
         [
          "command",
          "'f3'"
         ],
         [
          "what",
          "'f'"
         ],
         [
          "rest",
          "'3'"
         ],
         [
          "steps",
          "3"
         ]
        ],
        "f 3\n",
        ""
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Split the work",
      "text": "You have a function that does **one** command. To do many, cut the text at the spaces and hand the pieces over one by one. The new function is short, because the old one does the hard part.",
      "walk": "def wash(thing):\n    print(\"washing\", thing)\n\ndef wash_all(text):\n    for thing in text.split():\n        wash(thing)\n\nwash_all(\"cup fork\")",
      "short": "`for code in text.split():` and call the function you already have.",
      "trace": [
       [
        1,
        [],
        "",
        ""
       ],
       [
        4,
        [],
        "",
        "A new function that uses the old one."
       ],
       [
        8,
        [],
        "",
        "Two things in one piece of text."
       ],
       [
        5,
        [
         [
          "in",
          "wash_all"
         ],
         [
          "text",
          "'cup fork'"
         ],
         [
          "thing",
          "'cup'"
         ]
        ],
        "",
        "Take the next piece."
       ],
       [
        6,
        [
         [
          "in",
          "wash_all"
         ],
         [
          "text",
          "'cup fork'"
         ],
         [
          "thing",
          "'cup'"
         ]
        ],
        "",
        "Let the old function do it."
       ],
       [
        2,
        [
         [
          "in",
          "wash"
         ],
         [
          "thing",
          "'cup'"
         ]
        ],
        "washing cup\n",
        "One thing at a time."
       ],
       [
        5,
        [
         [
          "in",
          "wash_all"
         ],
         [
          "text",
          "'cup fork'"
         ],
         [
          "thing",
          "'fork'"
         ]
        ],
        "",
        "Take the next piece."
       ],
       [
        6,
        [
         [
          "in",
          "wash_all"
         ],
         [
          "text",
          "'cup fork'"
         ],
         [
          "thing",
          "'fork'"
         ]
        ],
        "",
        "Let the old function do it."
       ],
       [
        2,
        [
         [
          "in",
          "wash"
         ],
         [
          "thing",
          "'fork'"
         ]
        ],
        "washing fork\n",
        "One thing at a time."
       ],
       [
        5,
        [
         [
          "in",
          "wash_all"
         ],
         [
          "text",
          "'cup fork'"
         ],
         [
          "thing",
          "'fork'"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Expect rubbish",
      "text": "People make typing mistakes, so check before you act. `\"r7\"[1:]` gives `\"7\"`, and `.isdigit()` asks \"is this all digits?\" If a command makes no sense, say so and carry on.\n\n`min(a, b)` gives the smaller of two numbers. It's a neat way to say \"this far, but no further\".",
      "walk": "for typed in [\"7\", \"x\"]:\n    if typed.isdigit():\n        print(int(typed))\n    else:\n        print(\"?\")\nprint(min(9, 4))",
      "short": "Check with `.isdigit()` before `int()`. `min(wanted, room)` stops you going too far.",
      "trace": [
       [
        1,
        [
         [
          "typed",
          "'7'"
         ]
        ],
        "",
        "The next thing someone typed."
       ],
       [
        2,
        [
         [
          "typed",
          "'7'"
         ]
        ],
        "",
        "Only digits?"
       ],
       [
        3,
        [
         [
          "typed",
          "'7'"
         ]
        ],
        "7\n",
        "Yes, so `int()` is safe."
       ],
       [
        1,
        [
         [
          "typed",
          "'x'"
         ]
        ],
        "",
        "The next thing someone typed."
       ],
       [
        2,
        [
         [
          "typed",
          "'x'"
         ]
        ],
        "",
        "Only digits?"
       ],
       [
        5,
        [
         [
          "typed",
          "'x'"
         ]
        ],
        "?\n",
        "No. Don't crash, just say so."
       ],
       [
        1,
        [
         [
          "typed",
          "'x'"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ],
       [
        6,
        [
         [
          "typed",
          "'x'"
         ]
        ],
        "4\n",
        "They asked for 9, but there's only room for 4."
       ]
      ]
     }
    ]
   },
   {
    "id": "life",
    "title": "Game of Life",
    "glyph": "■ □ ■",
    "blurb": "Simple rules, surprising patterns",
    "steps": [
     {
      "kind": "code",
      "title": "Piece 1: draw the world",
      "id": "life-1",
      "text": "`alive` is a set of `(x, y)` cells. Write `show(alive)`. It prints 5 rows of 5 characters: `#` for a live cell and `.` for a dead one. x goes across, y goes down.",
      "code": "alive = {(1, 2), (2, 2), (3, 2)}\n\ndef show(alive):\n    print(\".....\")\n\nshow(alive)\n",
      "check": "f = fn(\"show\")\ngot = [l.rstrip() for l in shown(f, {(1, 2), (2, 2), (3, 2)}).strip(\"\\n\").split(\"\\n\")]\nneed(got == [\".....\", \".....\", \".###.\", \".....\", \".....\"], \"For the three cells in the middle, I want 5 rows, with .###. as the third.\")\ngot = shown(f, {(0, 0), (4, 1)}).split()\nneed(got == [\"#....\", \"....#\", \".....\", \".....\", \".....\"], \"I tried cells at (0, 0) and (4, 1), and they weren't in the right place. Check x and y.\")",
      "solution": "alive = {(1, 2), (2, 2), (3, 2)}\n\ndef show(alive):\n    for y in range(5):\n        line = \"\"\n        for x in range(5):\n            if (x, y) in alive:\n                line += \"#\"\n            else:\n                line += \".\"\n        print(line)\n\nshow(alive)",
      "hints": [
       "Loop over y, then over x inside it. Build up a line, then print it."
      ]
     },
     {
      "kind": "code",
      "title": "Piece 2: count the neighbours",
      "id": "life-2",
      "text": "Add `neighbours(cell, alive)`: how many of the 8 cells round `cell` are alive? Don't count the cell itself.",
      "carry": true,
      "check": "f = fn(\"neighbours\")\nrow = {(1, 2), (2, 2), (3, 2)}\nfor c, w in [((2,2),2),((1,2),1),((2,1),3),((0,0),0),((2,3),3),((4,3),1)]:\n    need(call(f, c, row) == w, f\"With the three cells in the middle, neighbours({c}, alive) should be {w}, not {call(f, c, row)}.\")",
      "solution": "alive = {(1, 2), (2, 2), (3, 2)}\n\ndef show(alive):\n    for y in range(5):\n        line = \"\"\n        for x in range(5):\n            if (x, y) in alive:\n                line += \"#\"\n            else:\n                line += \".\"\n        print(line)\n\ndef neighbours(cell, alive):\n    x, y = cell\n    count = 0\n    for dx in [-1, 0, 1]:\n        for dy in [-1, 0, 1]:\n            if (dx, dy) != (0, 0) and (x + dx, y + dy) in alive:\n                count += 1\n    return count\n\nshow(alive)\nprint(neighbours((2, 1), alive))",
      "hints": [
       "Two loops: dx over -1, 0, 1, and dy the same. Skip the one where both are 0."
      ],
      "code": "alive = {(1, 2), (2, 2), (3, 2)}\n\ndef show(alive):\n    for y in range(5):\n        line = \"\"\n        for x in range(5):\n            if (x, y) in alive:\n                line += \"#\"\n            else:\n                line += \".\"\n        print(line)\n\nshow(alive)\n"
     },
     {
      "kind": "code",
      "title": "Piece 3: next turn",
      "id": "life-3",
      "text": "Add `step(alive)`. It returns a **new** set with the cells that are alive next turn. Look at every cell in the 5 by 5 world.\n\nThen run 4 turns and show each one. The three cells should blink.",
      "carry": true,
      "check": "f = fn(\"step\")\nrow, col = {(1, 2), (2, 2), (3, 2)}, {(2, 1), (2, 2), (2, 3)}\ngot = call(f, row)\nneed(got is not None, \"step should return the new set.\")\nneed(set(got) == col, f\"Three across should become three down. I got {sorted(got)}.\")\nneed(set(call(f, col)) == row, \"Then three down should become three across again.\")\nsq = {(1, 1), (2, 1), (1, 2), (2, 2)}\nneed(set(call(f, sq)) == sq, \"A square of 4 should stay as it is.\")\nneed(set(call(f, {(0, 0)})) == set(), \"One cell alone should die.\")\nneed(len([l for l in lines if set(l.strip()) <= {\"#\", \".\"} and len(l.strip()) == 5]) >= 20, \"Show the world for 4 turns.\")",
      "solution": "alive = {(1, 2), (2, 2), (3, 2)}\n\ndef show(alive):\n    for y in range(5):\n        line = \"\"\n        for x in range(5):\n            if (x, y) in alive:\n                line += \"#\"\n            else:\n                line += \".\"\n        print(line)\n\ndef neighbours(cell, alive):\n    x, y = cell\n    count = 0\n    for dx in [-1, 0, 1]:\n        for dy in [-1, 0, 1]:\n            if (dx, dy) != (0, 0) and (x + dx, y + dy) in alive:\n                count += 1\n    return count\n\ndef step(alive):\n    new = set()\n    for x in range(5):\n        for y in range(5):\n            n = neighbours((x, y), alive)\n            if n == 3 or (n == 2 and (x, y) in alive):\n                new.add((x, y))\n    return new\n\nfor turn in range(4):\n    show(alive)\n    print()\n    alive = step(alive)",
      "hints": [
       "Build a new set. Never change `alive` while you're still counting from it.",
       "A cell is alive next turn if it has 3 neighbours, or if it has 2 and is alive now."
      ],
      "code": "alive = {(1, 2), (2, 2), (3, 2)}\n\ndef show(alive):\n    for y in range(5):\n        line = \"\"\n        for x in range(5):\n            if (x, y) in alive:\n                line += \"#\"\n            else:\n                line += \".\"\n        print(line)\n\ndef neighbours(cell, alive):\n    x, y = cell\n    count = 0\n    for dx in [-1, 0, 1]:\n        for dy in [-1, 0, 1]:\n            if (dx, dy) != (0, 0) and (x + dx, y + dy) in alive:\n                count += 1\n    return count\n\nshow(alive)\nprint(neighbours((2, 1), alive))\n"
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
      "title": "Drawing with letters",
      "text": "A picture on the screen can be made of letters: rows going down, and places going across. So use two loops. The outer one goes down the rows (y). The inner one goes across (x) and builds up one line of text.\n\n**Do these topics first:** Functions, and Sets and tuples.",
      "walk": "stars = {(1, 0)}\nfor y in range(2):\n    line = \"\"\n    for x in range(2):\n        if (x, y) in stars:\n            line += \"*\"\n        else:\n            line += \" \"\n    print(line + \"|\")",
      "short": "Rows outside, places inside, print once per row.",
      "trace": [
       [
        1,
        [
         [
          "stars",
          "{(1, 0)}"
         ]
        ],
        "",
        "One star, at x 1 and y 0."
       ],
       [
        2,
        [
         [
          "stars",
          "{(1, 0)}"
         ],
         [
          "y",
          "0"
         ]
        ],
        "",
        "The next row down."
       ],
       [
        3,
        [
         [
          "stars",
          "{(1, 0)}"
         ],
         [
          "y",
          "0"
         ],
         [
          "line",
          "''"
         ]
        ],
        "",
        "Start each row with empty text."
       ],
       [
        4,
        [
         [
          "stars",
          "{(1, 0)}"
         ],
         [
          "y",
          "0"
         ],
         [
          "line",
          "''"
         ],
         [
          "x",
          "0"
         ]
        ],
        "",
        "The next place across."
       ],
       [
        5,
        [
         [
          "stars",
          "{(1, 0)}"
         ],
         [
          "y",
          "0"
         ],
         [
          "line",
          "''"
         ],
         [
          "x",
          "0"
         ]
        ],
        "",
        "Is this place in the set?"
       ],
       [
        8,
        [
         [
          "stars",
          "{(1, 0)}"
         ],
         [
          "y",
          "0"
         ],
         [
          "line",
          "' '"
         ],
         [
          "x",
          "0"
         ]
        ],
        "",
        "No, so add a space."
       ],
       [
        4,
        [
         [
          "stars",
          "{(1, 0)}"
         ],
         [
          "y",
          "0"
         ],
         [
          "line",
          "' '"
         ],
         [
          "x",
          "1"
         ]
        ],
        "",
        "The next place across."
       ],
       [
        5,
        [
         [
          "stars",
          "{(1, 0)}"
         ],
         [
          "y",
          "0"
         ],
         [
          "line",
          "' '"
         ],
         [
          "x",
          "1"
         ]
        ],
        "",
        "Is this place in the set?"
       ],
       [
        6,
        [
         [
          "stars",
          "{(1, 0)}"
         ],
         [
          "y",
          "0"
         ],
         [
          "line",
          "' *'"
         ],
         [
          "x",
          "1"
         ]
        ],
        "",
        "Yes, so add a star."
       ],
       [
        4,
        [
         [
          "stars",
          "{(1, 0)}"
         ],
         [
          "y",
          "0"
         ],
         [
          "line",
          "' *'"
         ],
         [
          "x",
          "1"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ],
       [
        9,
        [
         [
          "stars",
          "{(1, 0)}"
         ],
         [
          "y",
          "0"
         ],
         [
          "line",
          "' *'"
         ],
         [
          "x",
          "1"
         ]
        ],
        " *|\n",
        "The row is complete, so print it."
       ],
       [
        2,
        [
         [
          "stars",
          "{(1, 0)}"
         ],
         [
          "y",
          "1"
         ],
         [
          "line",
          "' *'"
         ],
         [
          "x",
          "1"
         ]
        ],
        "",
        "The next row down."
       ],
       [
        3,
        [
         [
          "stars",
          "{(1, 0)}"
         ],
         [
          "y",
          "1"
         ],
         [
          "line",
          "''"
         ],
         [
          "x",
          "1"
         ]
        ],
        "",
        "Start each row with empty text."
       ],
       [
        4,
        [
         [
          "stars",
          "{(1, 0)}"
         ],
         [
          "y",
          "1"
         ],
         [
          "line",
          "''"
         ],
         [
          "x",
          "0"
         ]
        ],
        "",
        "The next place across."
       ],
       [
        5,
        [
         [
          "stars",
          "{(1, 0)}"
         ],
         [
          "y",
          "1"
         ],
         [
          "line",
          "''"
         ],
         [
          "x",
          "0"
         ]
        ],
        "",
        "Is this place in the set?"
       ],
       [
        8,
        [
         [
          "stars",
          "{(1, 0)}"
         ],
         [
          "y",
          "1"
         ],
         [
          "line",
          "' '"
         ],
         [
          "x",
          "0"
         ]
        ],
        "",
        "No, so add a space."
       ],
       [
        4,
        [
         [
          "stars",
          "{(1, 0)}"
         ],
         [
          "y",
          "1"
         ],
         [
          "line",
          "' '"
         ],
         [
          "x",
          "1"
         ]
        ],
        "",
        "The next place across."
       ],
       [
        5,
        [
         [
          "stars",
          "{(1, 0)}"
         ],
         [
          "y",
          "1"
         ],
         [
          "line",
          "' '"
         ],
         [
          "x",
          "1"
         ]
        ],
        "",
        "Is this place in the set?"
       ],
       [
        8,
        [
         [
          "stars",
          "{(1, 0)}"
         ],
         [
          "y",
          "1"
         ],
         [
          "line",
          "'  '"
         ],
         [
          "x",
          "1"
         ]
        ],
        "",
        "No, so add a space."
       ],
       [
        4,
        [
         [
          "stars",
          "{(1, 0)}"
         ],
         [
          "y",
          "1"
         ],
         [
          "line",
          "'  '"
         ],
         [
          "x",
          "1"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ],
       [
        9,
        [
         [
          "stars",
          "{(1, 0)}"
         ],
         [
          "y",
          "1"
         ],
         [
          "line",
          "'  '"
         ],
         [
          "x",
          "1"
         ]
        ],
        "  |\n",
        "The row is complete, so print it."
       ],
       [
        2,
        [
         [
          "stars",
          "{(1, 0)}"
         ],
         [
          "y",
          "1"
         ],
         [
          "line",
          "'  '"
         ],
         [
          "x",
          "1"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "A world of cells",
      "text": "In 1970 a mathematician, John Conway, made up a world with only two rules. Each square is a cell that is alive or dead. Each turn, count its 8 neighbours:\n\n- A **live** cell stays alive with 2 or 3 live neighbours. With fewer it's lonely, with more it's crowded, and it dies.\n- A **dead** cell comes alive with exactly 3.\n\nFrom those rules you get blinkers, gliders that crawl across the screen, and patterns nobody expected.\n\nIt's enough to remember the live cells, as a set of `(x, y)`.",
      "walk": "alive = {(0, 0), (1, 0), (2, 0)}\nx, y = 1, 1\ncount = 0\nfor dx in [-1, 0, 1]:\n    if (x + dx, y - 1) in alive:\n        count += 1\nprint(count)",
      "short": "Live cells stay with 2 or 3 neighbours. Dead cells start with exactly 3.",
      "trace": [
       [
        1,
        [
         [
          "alive",
          "{(0, 0), (1, 0), (2, 0)}"
         ]
        ],
        "",
        "Three live cells in a row."
       ],
       [
        2,
        [
         [
          "alive",
          "{(0, 0), (1, 0), (2, 0)}"
         ],
         [
          "x",
          "1"
         ],
         [
          "y",
          "1"
         ]
        ],
        "",
        "Look at the empty cell below the middle one."
       ],
       [
        3,
        [
         [
          "alive",
          "{(0, 0), (1, 0), (2, 0)}"
         ],
         [
          "x",
          "1"
         ],
         [
          "y",
          "1"
         ],
         [
          "count",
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
          "alive",
          "{(0, 0), (1, 0), (2, 0)}"
         ],
         [
          "x",
          "1"
         ],
         [
          "y",
          "1"
         ],
         [
          "count",
          "0"
         ],
         [
          "dx",
          "-1"
         ]
        ],
        "",
        "Check the row above it: left, middle, right."
       ],
       [
        5,
        [
         [
          "alive",
          "{(0, 0), (1, 0), (2, 0)}"
         ],
         [
          "x",
          "1"
         ],
         [
          "y",
          "1"
         ],
         [
          "count",
          "0"
         ],
         [
          "dx",
          "-1"
         ]
        ],
        "",
        "Is that neighbour alive?"
       ],
       [
        6,
        [
         [
          "alive",
          "{(0, 0), (1, 0), (2, 0)}"
         ],
         [
          "x",
          "1"
         ],
         [
          "y",
          "1"
         ],
         [
          "count",
          "1"
         ],
         [
          "dx",
          "-1"
         ]
        ],
        "",
        "Yes, count it."
       ],
       [
        4,
        [
         [
          "alive",
          "{(0, 0), (1, 0), (2, 0)}"
         ],
         [
          "x",
          "1"
         ],
         [
          "y",
          "1"
         ],
         [
          "count",
          "1"
         ],
         [
          "dx",
          "0"
         ]
        ],
        "",
        "Check the row above it: left, middle, right."
       ],
       [
        5,
        [
         [
          "alive",
          "{(0, 0), (1, 0), (2, 0)}"
         ],
         [
          "x",
          "1"
         ],
         [
          "y",
          "1"
         ],
         [
          "count",
          "1"
         ],
         [
          "dx",
          "0"
         ]
        ],
        "",
        "Is that neighbour alive?"
       ],
       [
        6,
        [
         [
          "alive",
          "{(0, 0), (1, 0), (2, 0)}"
         ],
         [
          "x",
          "1"
         ],
         [
          "y",
          "1"
         ],
         [
          "count",
          "2"
         ],
         [
          "dx",
          "0"
         ]
        ],
        "",
        "Yes, count it."
       ],
       [
        4,
        [
         [
          "alive",
          "{(0, 0), (1, 0), (2, 0)}"
         ],
         [
          "x",
          "1"
         ],
         [
          "y",
          "1"
         ],
         [
          "count",
          "2"
         ],
         [
          "dx",
          "1"
         ]
        ],
        "",
        "Check the row above it: left, middle, right."
       ],
       [
        5,
        [
         [
          "alive",
          "{(0, 0), (1, 0), (2, 0)}"
         ],
         [
          "x",
          "1"
         ],
         [
          "y",
          "1"
         ],
         [
          "count",
          "2"
         ],
         [
          "dx",
          "1"
         ]
        ],
        "",
        "Is that neighbour alive?"
       ],
       [
        6,
        [
         [
          "alive",
          "{(0, 0), (1, 0), (2, 0)}"
         ],
         [
          "x",
          "1"
         ],
         [
          "y",
          "1"
         ],
         [
          "count",
          "3"
         ],
         [
          "dx",
          "1"
         ]
        ],
        "",
        "Yes, count it."
       ],
       [
        4,
        [
         [
          "alive",
          "{(0, 0), (1, 0), (2, 0)}"
         ],
         [
          "x",
          "1"
         ],
         [
          "y",
          "1"
         ],
         [
          "count",
          "3"
         ],
         [
          "dx",
          "1"
         ]
        ],
        "",
        "Done with that row."
       ],
       [
        7,
        [
         [
          "alive",
          "{(0, 0), (1, 0), (2, 0)}"
         ],
         [
          "x",
          "1"
         ],
         [
          "y",
          "1"
         ],
         [
          "count",
          "3"
         ],
         [
          "dx",
          "1"
         ]
        ],
        "3\n",
        "Exactly 3, so this dead cell comes alive next turn."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Everyone at the same moment",
      "text": "In this world all cells change **at once**. If you changed them one by one, the later ones would count neighbours that have already changed.\n\nSo read from the old world and write into a **new** one. When it's finished, the new one takes over.",
      "walk": "old = {1, 2}\nnew = set()\nfor spot in range(4):\n    if spot - 1 in old:\n        new.add(spot)\nold = new\nprint(old)",
      "short": "Read from old, write to new, then swap.",
      "trace": [
       [
        1,
        [
         [
          "old",
          "{1, 2}"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "old",
          "{1, 2}"
         ],
         [
          "new",
          "set()"
         ]
        ],
        "",
        "The next world starts empty."
       ],
       [
        3,
        [
         [
          "old",
          "{1, 2}"
         ],
         [
          "new",
          "set()"
         ],
         [
          "spot",
          "0"
         ]
        ],
        "",
        "Look at every place."
       ],
       [
        4,
        [
         [
          "old",
          "{1, 2}"
         ],
         [
          "new",
          "set()"
         ],
         [
          "spot",
          "0"
         ]
        ],
        "",
        "Read only from the old world."
       ],
       [
        3,
        [
         [
          "old",
          "{1, 2}"
         ],
         [
          "new",
          "set()"
         ],
         [
          "spot",
          "1"
         ]
        ],
        "",
        "Look at every place."
       ],
       [
        4,
        [
         [
          "old",
          "{1, 2}"
         ],
         [
          "new",
          "set()"
         ],
         [
          "spot",
          "1"
         ]
        ],
        "",
        "Read only from the old world."
       ],
       [
        3,
        [
         [
          "old",
          "{1, 2}"
         ],
         [
          "new",
          "set()"
         ],
         [
          "spot",
          "2"
         ]
        ],
        "",
        "Look at every place."
       ],
       [
        4,
        [
         [
          "old",
          "{1, 2}"
         ],
         [
          "new",
          "set()"
         ],
         [
          "spot",
          "2"
         ]
        ],
        "",
        "Read only from the old world."
       ],
       [
        5,
        [
         [
          "old",
          "{1, 2}"
         ],
         [
          "new",
          "{2}"
         ],
         [
          "spot",
          "2"
         ]
        ],
        "",
        "Write only into the new one."
       ],
       [
        3,
        [
         [
          "old",
          "{1, 2}"
         ],
         [
          "new",
          "{2}"
         ],
         [
          "spot",
          "3"
         ]
        ],
        "",
        "Look at every place."
       ],
       [
        4,
        [
         [
          "old",
          "{1, 2}"
         ],
         [
          "new",
          "{2}"
         ],
         [
          "spot",
          "3"
         ]
        ],
        "",
        "Read only from the old world."
       ],
       [
        5,
        [
         [
          "old",
          "{1, 2}"
         ],
         [
          "new",
          "{2, 3}"
         ],
         [
          "spot",
          "3"
         ]
        ],
        "",
        "Write only into the new one."
       ],
       [
        3,
        [
         [
          "old",
          "{1, 2}"
         ],
         [
          "new",
          "{2, 3}"
         ],
         [
          "spot",
          "3"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ],
       [
        6,
        [
         [
          "old",
          "{2, 3}"
         ],
         [
          "new",
          "{2, 3}"
         ],
         [
          "spot",
          "3"
         ]
        ],
        "",
        "Now the new world takes over."
       ],
       [
        7,
        [
         [
          "old",
          "{2, 3}"
         ],
         [
          "new",
          "{2, 3}"
         ],
         [
          "spot",
          "3"
         ]
        ],
        "{2, 3}\n",
        ""
       ]
      ]
     }
    ]
   },
   {
    "id": "logs",
    "title": "Robot detective",
    "glyph": "09:14,fault",
    "blurb": "Find out what went wrong",
    "steps": [
     {
      "kind": "code",
      "title": "Piece 1: read the log",
      "id": "logs-1",
      "text": "The robot stopped in the night. Its log is in `night.csv`: time, motor and temperature.\n\nWrite `read_log(name)`. It returns a list of dictionaries, like `{\"time\": \"09:10\", \"motor\": \"left\", \"temp\": 41}`. temp must be a number.\n\nThree quotes, `\"\"\"`, hold text that goes over several lines.",
      "code": "with open(\"night.csv\", \"w\") as f:\n    f.write(\"\"\"09:10,left,41\n09:10,right,40\n09:20,left,44\n09:20,right,58\n09:30,left,43\n09:30,right,81\n09:40,left,45\n09:40,right,97\n\"\"\")\n\ndef read_log(name):\n    return []\n\nfor row in read_log(\"night.csv\"):\n    print(row)\n",
      "check": "r = run_src(src, tail=\"with open('t.csv', 'w') as f:\\n    f.write('10:00,arm,12\\\\n10:05,left,7\\\\n')\\nresult = read_log('t.csv')\")\nneed(r.error is None, f\"read_log crashed on another file. {r.error and r.error['raw']}\")\nneed(r.ns[\"result\"] == [{\"time\": \"10:00\", \"motor\": \"arm\", \"temp\": 12}, {\"time\": \"10:05\", \"motor\": \"left\", \"temp\": 7}], f\"For a file with two lines, I got {r.ns['result']}\")",
      "solution": "with open(\"night.csv\", \"w\") as f:\n    f.write(\"\"\"09:10,left,41\n09:10,right,40\n09:20,left,44\n09:20,right,58\n09:30,left,43\n09:30,right,81\n09:40,left,45\n09:40,right,97\n\"\"\")\n\ndef read_log(name):\n    rows = []\n    with open(name) as f:\n        for line in f:\n            time, motor, temp = line.strip().split(\",\")\n            rows.append({\"time\": time, \"motor\": motor, \"temp\": int(temp)})\n    return rows\n\nfor row in read_log(\"night.csv\"):\n    print(row)",
      "hints": [
       "`time, motor, temp = line.strip().split(\",\")`"
      ]
     },
     {
      "kind": "code",
      "title": "Piece 2: which motor?",
      "id": "logs-2",
      "text": "Add `hottest(rows)`. It returns a dictionary with the highest temperature of each motor, like `{\"left\": 45, \"right\": 97}`.",
      "carry": true,
      "check": "f = fn(\"hottest\")\nrows = [{\"time\": \"1\", \"motor\": \"arm\", \"temp\": -5}, {\"time\": \"2\", \"motor\": \"arm\", \"temp\": -9}, {\"time\": \"3\", \"motor\": \"leg\", \"temp\": 30}, {\"time\": \"4\", \"motor\": \"leg\", \"temp\": 31}]\ngot = call(f, rows)\nneed(got == {\"arm\": -5, \"leg\": 31}, f\"For an arm at -5 and -9 and a leg at 30 and 31, I want arm -5 and leg 31. I got {got}.\")\nneed(call(f, []) == {}, \"With no rows, return an empty dictionary.\")",
      "solution": "with open(\"night.csv\", \"w\") as f:\n    f.write(\"\"\"09:10,left,41\n09:10,right,40\n09:20,left,44\n09:20,right,58\n09:30,left,43\n09:30,right,81\n09:40,left,45\n09:40,right,97\n\"\"\")\n\ndef read_log(name):\n    rows = []\n    with open(name) as f:\n        for line in f:\n            time, motor, temp = line.strip().split(\",\")\n            rows.append({\"time\": time, \"motor\": motor, \"temp\": int(temp)})\n    return rows\n\ndef hottest(rows):\n    best = {}\n    for row in rows:\n        motor, temp = row[\"motor\"], row[\"temp\"]\n        if motor not in best or temp > best[motor]:\n            best[motor] = temp\n    return best\n\nprint(hottest(read_log(\"night.csv\")))",
      "hints": [
       "The first time you see a motor, store its temperature. After that, store only a higher one."
      ],
      "code": "with open(\"night.csv\", \"w\") as f:\n    f.write(\"\"\"09:10,left,41\n09:10,right,40\n09:20,left,44\n09:20,right,58\n09:30,left,43\n09:30,right,81\n09:40,left,45\n09:40,right,97\n\"\"\")\n\ndef read_log(name):\n    rows = []\n    with open(name) as f:\n        for line in f:\n            time, motor, temp = line.strip().split(\",\")\n            rows.append({\"time\": time, \"motor\": motor, \"temp\": int(temp)})\n    return rows\n\nfor row in read_log(\"night.csv\"):\n    print(row)\n"
     },
     {
      "kind": "code",
      "title": "Piece 3: the report",
      "id": "logs-3",
      "text": "Write `first_alarm(rows, limit)`. It returns the time and motor of the first reading **above** the limit, like `(\"09:30\", \"right\")`, or `None` if there isn't one.\n\nA motor shouldn't go above 60. So use your function with a limit of 60, and write a file `report.txt` that says which motor failed and when. You solved the case.",
      "carry": true,
      "check": "f = fn(\"first_alarm\")\nrows = [{\"time\": \"1\", \"motor\": \"a\", \"temp\": 60}, {\"time\": \"2\", \"motor\": \"b\", \"temp\": 61}, {\"time\": \"3\", \"motor\": \"a\", \"temp\": 99}]\ngot = call(f, rows, 60)\nneed(got is not None and tuple(got) == (\"2\", \"b\"), f\"With limit 60 and readings 60, 61, 99, the first alarm is the 61. I got {got}.\")\nneed(call(f, rows, 100) is None, \"If nothing is above the limit, return None.\")\nr = run_src(src)\nneed(\"report.txt\" in r.files, \"Write a file called report.txt.\")\nneed(\"right\" in r.files[\"report.txt\"] and \"09:30\" in r.files[\"report.txt\"], \"The report should name the motor and the time. With a limit of 60, that's the right motor at 09:30.\")",
      "solution": "with open(\"night.csv\", \"w\") as f:\n    f.write(\"\"\"09:10,left,41\n09:10,right,40\n09:20,left,44\n09:20,right,58\n09:30,left,43\n09:30,right,81\n09:40,left,45\n09:40,right,97\n\"\"\")\n\ndef read_log(name):\n    rows = []\n    with open(name) as f:\n        for line in f:\n            time, motor, temp = line.strip().split(\",\")\n            rows.append({\"time\": time, \"motor\": motor, \"temp\": int(temp)})\n    return rows\n\ndef first_alarm(rows, limit):\n    for row in rows:\n        if row[\"temp\"] > limit:\n            return row[\"time\"], row[\"motor\"]\n    return None\n\ntime, motor = first_alarm(read_log(\"night.csv\"), 60)\nwith open(\"report.txt\", \"w\") as f:\n    f.write(f\"The {motor} motor got too hot at {time}.\\n\")\nwith open(\"report.txt\") as f:\n    print(f.read())",
      "hints": [
       "Loop over the rows and return as soon as one is above the limit.",
       "`with open(\"report.txt\", \"w\") as f:` then `f.write(...)`."
      ],
      "code": "with open(\"night.csv\", \"w\") as f:\n    f.write(\"\"\"09:10,left,41\n09:10,right,40\n09:20,left,44\n09:20,right,58\n09:30,left,43\n09:30,right,81\n09:40,left,45\n09:40,right,97\n\"\"\")\n\ndef read_log(name):\n    rows = []\n    with open(name) as f:\n        for line in f:\n            time, motor, temp = line.strip().split(\",\")\n            rows.append({\"time\": time, \"motor\": motor, \"temp\": int(temp)})\n    return rows\n\ndef hottest(rows):\n    best = {}\n    for row in rows:\n        motor, temp = row[\"motor\"], row[\"temp\"]\n        if motor not in best or temp > best[motor]:\n            best[motor] = temp\n    return best\n\nprint(hottest(read_log(\"night.csv\")))\n"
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
      "title": "Asking questions of data",
      "text": "Robots, games and websites write down what happens. That's a log. Nobody reads thousands of lines, so you write a program that asks questions: how many? which is biggest? when did it start?\n\nMost answers follow the same three steps: **split** each line, **keep** the ones you want, **sum up**.\n\n**Do these topics first:** Dictionaries, and Files and saving.",
      "walk": "log = [\"09:10,ok\", \"09:14,fault\", \"09:20,fault\"]\nfaults = []\nfor line in log:\n    time, what = line.split(\",\")\n    if what == \"fault\":\n        faults.append(time)\nprint(len(faults), \"first at\", faults[0])",
      "short": "Split, keep, sum up.",
      "trace": [
       [
        1,
        [
         [
          "log",
          "['09:10,ok', '09:14,fault', '09:20,fault']"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "log",
          "['09:10,ok', '09:14,fault', '09:20,fault']"
         ],
         [
          "faults",
          "[]"
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "log",
          "['09:10,ok', '09:14,fault', '09:20,fault']"
         ],
         [
          "faults",
          "[]"
         ],
         [
          "line",
          "'09:10,ok'"
         ]
        ],
        "",
        "Take the next line."
       ],
       [
        4,
        [
         [
          "log",
          "['09:10,ok', '09:14,fault', '09:20,fault']"
         ],
         [
          "faults",
          "[]"
         ],
         [
          "line",
          "'09:10,ok'"
         ],
         [
          "time",
          "'09:10'"
         ],
         [
          "what",
          "'ok'"
         ]
        ],
        "",
        "Split it into its two parts."
       ],
       [
        5,
        [
         [
          "log",
          "['09:10,ok', '09:14,fault', '09:20,fault']"
         ],
         [
          "faults",
          "[]"
         ],
         [
          "line",
          "'09:10,ok'"
         ],
         [
          "time",
          "'09:10'"
         ],
         [
          "what",
          "'ok'"
         ]
        ],
        "",
        "Is this one we want?"
       ],
       [
        3,
        [
         [
          "log",
          "['09:10,ok', '09:14,fault', '09:20,fault']"
         ],
         [
          "faults",
          "[]"
         ],
         [
          "line",
          "'09:14,fault'"
         ],
         [
          "time",
          "'09:10'"
         ],
         [
          "what",
          "'ok'"
         ]
        ],
        "",
        "Take the next line."
       ],
       [
        4,
        [
         [
          "log",
          "['09:10,ok', '09:14,fault', '09:20,fault']"
         ],
         [
          "faults",
          "[]"
         ],
         [
          "line",
          "'09:14,fault'"
         ],
         [
          "time",
          "'09:14'"
         ],
         [
          "what",
          "'fault'"
         ]
        ],
        "",
        "Split it into its two parts."
       ],
       [
        5,
        [
         [
          "log",
          "['09:10,ok', '09:14,fault', '09:20,fault']"
         ],
         [
          "faults",
          "[]"
         ],
         [
          "line",
          "'09:14,fault'"
         ],
         [
          "time",
          "'09:14'"
         ],
         [
          "what",
          "'fault'"
         ]
        ],
        "",
        "Is this one we want?"
       ],
       [
        6,
        [
         [
          "log",
          "['09:10,ok', '09:14,fault', '09:20,fault']"
         ],
         [
          "faults",
          "['09:14']"
         ],
         [
          "line",
          "'09:14,fault'"
         ],
         [
          "time",
          "'09:14'"
         ],
         [
          "what",
          "'fault'"
         ]
        ],
        "",
        "Keep the time."
       ],
       [
        3,
        [
         [
          "log",
          "['09:10,ok', '09:14,fault', '09:20,fault']"
         ],
         [
          "faults",
          "['09:14']"
         ],
         [
          "line",
          "'09:20,fault'"
         ],
         [
          "time",
          "'09:14'"
         ],
         [
          "what",
          "'fault'"
         ]
        ],
        "",
        "Take the next line."
       ],
       [
        4,
        [
         [
          "log",
          "['09:10,ok', '09:14,fault', '09:20,fault']"
         ],
         [
          "faults",
          "['09:14']"
         ],
         [
          "line",
          "'09:20,fault'"
         ],
         [
          "time",
          "'09:20'"
         ],
         [
          "what",
          "'fault'"
         ]
        ],
        "",
        "Split it into its two parts."
       ],
       [
        5,
        [
         [
          "log",
          "['09:10,ok', '09:14,fault', '09:20,fault']"
         ],
         [
          "faults",
          "['09:14']"
         ],
         [
          "line",
          "'09:20,fault'"
         ],
         [
          "time",
          "'09:20'"
         ],
         [
          "what",
          "'fault'"
         ]
        ],
        "",
        "Is this one we want?"
       ],
       [
        6,
        [
         [
          "log",
          "['09:10,ok', '09:14,fault', '09:20,fault']"
         ],
         [
          "faults",
          "['09:14', '09:20']"
         ],
         [
          "line",
          "'09:20,fault'"
         ],
         [
          "time",
          "'09:20'"
         ],
         [
          "what",
          "'fault'"
         ]
        ],
        "",
        "Keep the time."
       ],
       [
        3,
        [
         [
          "log",
          "['09:10,ok', '09:14,fault', '09:20,fault']"
         ],
         [
          "faults",
          "['09:14', '09:20']"
         ],
         [
          "line",
          "'09:20,fault'"
         ],
         [
          "time",
          "'09:20'"
         ],
         [
          "what",
          "'fault'"
         ]
        ],
        "",
        "That was the last line."
       ],
       [
        7,
        [
         [
          "log",
          "['09:10,ok', '09:14,fault', '09:20,fault']"
         ],
         [
          "faults",
          "['09:14', '09:20']"
         ],
         [
          "line",
          "'09:20,fault'"
         ],
         [
          "time",
          "'09:20'"
         ],
         [
          "what",
          "'fault'"
         ]
        ],
        "2 first at 09:14\n",
        "Sum up."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "The biggest for each name",
      "text": "You have a pile of results and want the best for each person. Keep a dictionary with the best so far. For each result there are two reasons to write it down: it's the first for that name, or it beats the old one.",
      "walk": "best = {}\nfor name, jump in [(\"Al\", 3), (\"Al\", 2), (\"Bo\", 1)]:\n    if name not in best or jump > best[name]:\n        best[name] = jump\nprint(best)",
      "short": "`if name not in best or value > best[name]:` then store it.",
      "trace": [
       [
        1,
        [
         [
          "best",
          "{}"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "best",
          "{}"
         ],
         [
          "name",
          "'Al'"
         ],
         [
          "jump",
          "3"
         ]
        ],
        "",
        "The next result."
       ],
       [
        3,
        [
         [
          "best",
          "{}"
         ],
         [
          "name",
          "'Al'"
         ],
         [
          "jump",
          "3"
         ]
        ],
        "",
        "New name, or better than before?"
       ],
       [
        4,
        [
         [
          "best",
          "{'Al': 3}"
         ],
         [
          "name",
          "'Al'"
         ],
         [
          "jump",
          "3"
         ]
        ],
        "",
        "Yes, so write it down."
       ],
       [
        2,
        [
         [
          "best",
          "{'Al': 3}"
         ],
         [
          "name",
          "'Al'"
         ],
         [
          "jump",
          "2"
         ]
        ],
        "",
        "The next result."
       ],
       [
        3,
        [
         [
          "best",
          "{'Al': 3}"
         ],
         [
          "name",
          "'Al'"
         ],
         [
          "jump",
          "2"
         ]
        ],
        "",
        "New name, or better than before?"
       ],
       [
        2,
        [
         [
          "best",
          "{'Al': 3}"
         ],
         [
          "name",
          "'Bo'"
         ],
         [
          "jump",
          "1"
         ]
        ],
        "",
        "The next result."
       ],
       [
        3,
        [
         [
          "best",
          "{'Al': 3}"
         ],
         [
          "name",
          "'Bo'"
         ],
         [
          "jump",
          "1"
         ]
        ],
        "",
        "New name, or better than before?"
       ],
       [
        4,
        [
         [
          "best",
          "{'Al': 3, 'Bo': 1}"
         ],
         [
          "name",
          "'Bo'"
         ],
         [
          "jump",
          "1"
         ]
        ],
        "",
        "Yes, so write it down."
       ],
       [
        2,
        [
         [
          "best",
          "{'Al': 3, 'Bo': 1}"
         ],
         [
          "name",
          "'Bo'"
         ],
         [
          "jump",
          "1"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ],
       [
        5,
        [
         [
          "best",
          "{'Al': 3, 'Bo': 1}"
         ],
         [
          "name",
          "'Bo'"
         ],
         [
          "jump",
          "1"
         ]
        ],
        "{'Al': 3, 'Bo': 1}\n",
        ""
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Stop at the first one",
      "text": "Looking for the first red car, you stop as soon as you see it. In a function, `return` inside the loop does that.\n\nWhat if there isn't one? You only know after looking at everything. So `return None`, which means \"nothing\", comes **after** the loop.",
      "walk": "def first_long(words):\n    for word in words:\n        if len(word) > 4:\n            return word\n    return None\n\nprint(first_long([\"cat\", \"horse\", \"tiger\"]))\nprint(first_long([\"cat\"]))",
      "short": "`return` the first match inside the loop. `return None` after it.",
      "trace": [
       [
        1,
        [],
        "",
        ""
       ],
       [
        7,
        [],
        "",
        ""
       ],
       [
        2,
        [
         [
          "in",
          "first_long"
         ],
         [
          "words",
          "['cat', 'horse', 'tiger']"
         ],
         [
          "word",
          "'cat'"
         ]
        ],
        "",
        "The next word."
       ],
       [
        3,
        [
         [
          "in",
          "first_long"
         ],
         [
          "words",
          "['cat', 'horse', 'tiger']"
         ],
         [
          "word",
          "'cat'"
         ]
        ],
        "",
        "More than 4 letters?"
       ],
       [
        2,
        [
         [
          "in",
          "first_long"
         ],
         [
          "words",
          "['cat', 'horse', 'tiger']"
         ],
         [
          "word",
          "'horse'"
         ]
        ],
        "",
        "The next word."
       ],
       [
        3,
        [
         [
          "in",
          "first_long"
         ],
         [
          "words",
          "['cat', 'horse', 'tiger']"
         ],
         [
          "word",
          "'horse'"
         ]
        ],
        "",
        "More than 4 letters?"
       ],
       [
        4,
        [
         [
          "in",
          "first_long"
         ],
         [
          "words",
          "['cat', 'horse', 'tiger']"
         ],
         [
          "word",
          "'horse'"
         ],
         [
          "gives back",
          "'horse'"
         ]
        ],
        "",
        "Found one, so stop. \"tiger\" is never looked at."
       ],
       [
        7,
        [],
        "horse\n",
        "Back on this line, now that the function has finished."
       ],
       [
        8,
        [],
        "",
        ""
       ],
       [
        2,
        [
         [
          "in",
          "first_long"
         ],
         [
          "words",
          "['cat']"
         ],
         [
          "word",
          "'cat'"
         ]
        ],
        "",
        "The next word."
       ],
       [
        3,
        [
         [
          "in",
          "first_long"
         ],
         [
          "words",
          "['cat']"
         ],
         [
          "word",
          "'cat'"
         ]
        ],
        "",
        "More than 4 letters?"
       ],
       [
        2,
        [
         [
          "in",
          "first_long"
         ],
         [
          "words",
          "['cat']"
         ],
         [
          "word",
          "'cat'"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ],
       [
        5,
        [
         [
          "in",
          "first_long"
         ],
         [
          "words",
          "['cat']"
         ],
         [
          "word",
          "'cat'"
         ]
        ],
        "",
        "The loop ended without finding one."
       ],
       [
        8,
        [],
        "None\n",
        "Back on this line, now that the function has finished."
       ]
      ]
     }
    ]
   },
   {
    "id": "lang",
    "title": "Invent a language",
    "glyph": "repeat 4 [ ]",
    "blurb": "Build your own programming language, and drive a robot with it",
    "steps": [
     {
      "kind": "code",
      "title": "Piece 1: words",
      "id": "lang-1",
      "text": "Write `split_words(text)`, which returns the list of words in a program.\n\nPeople forget spaces: `[forward 2 left]` must give `[`, `forward`, `2`, `left`, `]`. They also write programs on several lines, and in big letters. Make everything small letters.",
      "code": "def split_words(text):\n    return []\n\nprint(split_words(\"Repeat 4 [forward 2 left]\"))\n",
      "check": "f = fn(\"split_words\")\nfor a, w in [(\"Repeat 4 [forward 2 left]\",[\"repeat\",\"4\",\"[\",\"forward\",\"2\",\"left\",\"]\"]),(\"\",[]),(\"left\\nright\\n\\nLEFT\",[\"left\",\"right\",\"left\"]),(\"[[]]\",[\"[\",\"[\",\"]\",\"]\"]),(\"set n 3\",[\"set\",\"n\",\"3\"])]:\n    need(call(f, a) == w, f\"split_words({a!r}) should be {w}, not {call(f, a)}.\")",
      "solution": "def split_words(text):\n    text = text.lower()\n    text = text.replace(\"[\", \" [ \").replace(\"]\", \" ] \")\n    return text.split()\n\nprint(split_words(\"Repeat 4 [forward 2 left]\"))",
      "hints": [
       "`text.replace(\"[\", \" [ \")` puts spaces round every opening bracket. Extra spaces don't matter to `.split()`."
      ]
     },
     {
      "kind": "code",
      "title": "Piece 2: build the meaning",
      "id": "lang-2",
      "text": "Write `build(words)`. It takes words off the front of the list and returns a list of commands:\n\n- `forward 2` becomes `[\"forward\", 2]`, with a real number\n- `left` and `right` become `[\"left\"]` and `[\"right\"]`\n- `repeat 4 [ ... ]` becomes `[\"repeat\", 4, [...]]`\n\nIt stops at a `]` or when the words run out.",
      "carry": true,
      "check": "b, sp = fn(\"build\"), fn(\"split_words\")\ndef plain(x): return [plain(y) for y in x] if isinstance(x, (list, tuple)) else x\nfor t, w in [(\"forward 2 left\",[[\"forward\",2],[\"left\"]]),(\"\",[]),(\"repeat 4 [forward 2 left]\",[[\"repeat\",4,[[\"forward\",2],[\"left\"]]]]),(\"repeat 2 [ repeat 3 [ right ] forward 1 ] left\",[[\"repeat\",2,[[\"repeat\",3,[[\"right\"]]],[\"forward\",1]]],[\"left\"]]),(\"repeat 5 []\",[[\"repeat\",5,[]]])]:\n    got = call(b, call(sp, t))\n    need(got is not None and plain(got) == w, f\"For {t!r}, build should give {w}. I got {got}.\")",
      "solution": "def split_words(text):\n    text = text.lower()\n    text = text.replace(\"[\", \" [ \").replace(\"]\", \" ] \")\n    return text.split()\n\ndef build(words):\n    commands = []\n    while words and words[0] != \"]\":\n        word = words.pop(0)\n        if word == \"forward\":\n            commands.append([\"forward\", int(words.pop(0))])\n        elif word == \"repeat\":\n            times = int(words.pop(0))\n            words.pop(0)\n            inside = build(words)\n            words.pop(0)\n            commands.append([\"repeat\", times, inside])\n        else:\n            commands.append([word])\n    return commands\n\nprint(build(split_words(\"repeat 4 [forward 2 left]\")))",
      "hints": [
       "Loop `while words and words[0] != \"]\":`. Take one word, then decide what else belongs to it.",
       "For repeat: take the number, take the `[`, call `build(words)` for the inside, take the `]`."
      ],
      "code": "def split_words(text):\n    text = text.lower()\n    text = text.replace(\"[\", \" [ \").replace(\"]\", \" ] \")\n    return text.split()\n\nprint(split_words(\"Repeat 4 [forward 2 left]\"))\n"
     },
     {
      "kind": "code",
      "title": "Piece 3: make it move",
      "id": "lang-3",
      "text": "Write `run(commands)`, which drives the robot. Then the program at the bottom should bring it to the flag.\n\nYour language works from here on. Change `program` and try your own, but put it back to reach the flag.",
      "world": "##########\n#...G....#\n#.######.#\n#.#....#.#\n#.#.##.#.#\n#...##...#\n#>.......#\n##########",
      "code": "import robot\n\ndef split_words(text):\n    text = text.lower()\n    text = text.replace(\"[\", \" [ \").replace(\"]\", \" ] \")\n    return text.split()\n\ndef build(words):\n    commands = []\n    while words and words[0] != \"]\":\n        word = words.pop(0)\n        if word == \"forward\":\n            commands.append([\"forward\", int(words.pop(0))])\n        elif word == \"repeat\":\n            times = int(words.pop(0))\n            words.pop(0)\n            inside = build(words)\n            words.pop(0)\n            commands.append([\"repeat\", times, inside])\n        else:\n            commands.append([word])\n    return commands\n\ndef run(commands):\n    pass\n\nprogram = \"\"\"\nforward 7 left\nrepeat 5 [ forward 1 ]\nleft forward 4\n\"\"\"\nrun(build(split_words(program)))\n",
      "check": "need(world.moves > 0, \"The robot hasn't moved yet.\")\nneed(world.at_goal, \"The robot isn't at the flag.\")\nr = run_src(parts(\"run\", \"build\", \"split_words\"), world=\"########\\n#......#\\n#......#\\n#>.....#\\n########\", tail=\"run([['repeat', 2, [['forward', 1], ['repeat', 2, [['left'], ['right']]], ['forward', 1]]], ['left'], ['forward', 2], ['right'], ['right']])\")\nneed(r.error is None, f\"It crashed with a repeat inside a repeat. {r.error and r.error['raw']}\")\nneed((r.world.x, r.world.y, r.world.facing) == (5, 1, \"south\"), \"With a repeat inside a repeat, the robot ended up in the wrong place or facing the wrong way.\")",
      "solution": "import robot\n\ndef split_words(text):\n    text = text.lower()\n    text = text.replace(\"[\", \" [ \").replace(\"]\", \" ] \")\n    return text.split()\n\ndef build(words):\n    commands = []\n    while words and words[0] != \"]\":\n        word = words.pop(0)\n        if word == \"forward\":\n            commands.append([\"forward\", int(words.pop(0))])\n        elif word == \"repeat\":\n            times = int(words.pop(0))\n            words.pop(0)\n            inside = build(words)\n            words.pop(0)\n            commands.append([\"repeat\", times, inside])\n        else:\n            commands.append([word])\n    return commands\n\ndef run(commands):\n    for c in commands:\n        if c[0] == \"forward\":\n            robot.forward(c[1])\n        elif c[0] == \"left\":\n            robot.left()\n        elif c[0] == \"right\":\n            robot.right()\n        elif c[0] == \"repeat\":\n            for n in range(c[1]):\n                run(c[2])\n\nprogram = \"\"\"\nforward 7 left\nrepeat 5 [ forward 1 ]\nleft forward 4\n\"\"\"\nrun(build(split_words(program)))",
      "hints": [
       "`c[0]` is the kind of command. For `repeat`, `c[1]` is how many times and `c[2]` is the list to run."
      ]
     },
     {
      "kind": "code",
      "title": "Piece 4: variables",
      "id": "lang-4",
      "text": "Add two commands to your language:\n\n- `set n 3` puts 3 in the box n\n- `add n 1` adds 1 to what's in n\n\nAnd `forward`, `repeat`, `set` and `add` should take a number **or** a name. The value has to be looked up when the command **runs**, not when it's built. So `build` now keeps the words, like `[\"forward\", \"n\"]` and `[\"set\", \"n\", \"3\"]`.\n\nFirst put this program in place of the old one, because the old one doesn't fit this map. It drives a growing spiral:\n\n`set n 1`\n`repeat 6 [ forward n left add n 1 ]`",
      "world": "###########\n#.........#\n#.........#\n#.........#\n#.........#\n#...>.....#\n#.........#\n#.........#\n#.........#\n#.........#\n###########",
      "carry": true,
      "check": "F = \"###########\\n\" + \"#.........#\\n\" * 4 + \"#...>.....#\\n\" + \"#.........#\\n\" * 4 + \"###########\"\nP = parts(\"run\", \"build\", \"split_words\")\ndef go(text):\n    r = run_src(P, world=F, tail=f\"run(build(split_words({text!r})))\")\n    need(r.error is None, f\"I ran this program in your language and it crashed: {text}. {r.error and (r.error['raw'] or r.error['help'])}\")\n    return r.world.x, r.world.y\nfor t, w in [(\"forward 2\",(6,5)),(\"set n 3 forward n\",(7,5)),(\"set n 1 repeat 2 [ forward n add n 1 ]\",(7,5)),(\"set a 2 set b a add b a forward b\",(8,5)),(\"set k 2 repeat k [ forward 1 ] left forward k\",(6,3))]:\n    got = go(t)\n    need(got == w, f\"After this program the robot should be at {w}, and it's at {got}: {t}\")\nneed(world.moves > 0, \"Your program works. Now write a program in your language that uses set and add, and run it.\")",
      "solution": "import robot\n\ndef split_words(text):\n    text = text.lower()\n    text = text.replace(\"[\", \" [ \").replace(\"]\", \" ] \")\n    return text.split()\n\ndef build(words):\n    commands = []\n    while words and words[0] != \"]\":\n        word = words.pop(0)\n        if word == \"forward\":\n            commands.append([\"forward\", words.pop(0)])\n        elif word in (\"set\", \"add\"):\n            commands.append([word, words.pop(0), words.pop(0)])\n        elif word == \"repeat\":\n            times = words.pop(0)\n            words.pop(0)\n            inside = build(words)\n            words.pop(0)\n            commands.append([\"repeat\", times, inside])\n        else:\n            commands.append([word])\n    return commands\n\nboxes = {}\n\ndef value(word):\n    if word.isdigit():\n        return int(word)\n    return boxes[word]\n\ndef run(commands):\n    for c in commands:\n        if c[0] == \"forward\":\n            robot.forward(value(c[1]))\n        elif c[0] == \"left\":\n            robot.left()\n        elif c[0] == \"right\":\n            robot.right()\n        elif c[0] == \"set\":\n            boxes[c[1]] = value(c[2])\n        elif c[0] == \"add\":\n            boxes[c[1]] += value(c[2])\n        elif c[0] == \"repeat\":\n            for n in range(value(c[1])):\n                run(c[2])\n\nprogram = \"\"\"\nset n 1\nrepeat 6 [ forward n left add n 1 ]\n\"\"\"\nrun(build(split_words(program)))",
      "hints": [
       "`build`: `forward` takes one more word. `set` and `add` take two. Don't use `int()` here any more, also not for repeat.",
       "`run`: `boxes[c[1]] = value(c[2])` for set. For add, add it to what's there.",
       "Make `boxes = {}` at the top of the file, next to `value`."
      ],
      "code": "import robot\n\ndef split_words(text):\n    text = text.lower()\n    text = text.replace(\"[\", \" [ \").replace(\"]\", \" ] \")\n    return text.split()\n\ndef build(words):\n    commands = []\n    while words and words[0] != \"]\":\n        word = words.pop(0)\n        if word == \"forward\":\n            commands.append([\"forward\", int(words.pop(0))])\n        elif word == \"repeat\":\n            times = int(words.pop(0))\n            words.pop(0)\n            inside = build(words)\n            words.pop(0)\n            commands.append([\"repeat\", times, inside])\n        else:\n            commands.append([word])\n    return commands\n\ndef run(commands):\n    for c in commands:\n        if c[0] == \"forward\":\n            robot.forward(c[1])\n        elif c[0] == \"left\":\n            robot.left()\n        elif c[0] == \"right\":\n            robot.right()\n        elif c[0] == \"repeat\":\n            for n in range(c[1]):\n                run(c[2])\n\nprogram = \"\"\"\nforward 7 left\nrepeat 5 [ forward 1 ]\nleft forward 4\n\"\"\"\nrun(build(split_words(program)))\n"
     },
     {
      "kind": "code",
      "title": "Piece 5: new words",
      "id": "lang-5",
      "text": "Add `to name [ ... ]`. It teaches the robot a new word, and doing it moves nothing. After that, the name on its own runs the commands. A new word can use other new words.",
      "world": "###########\n#.........#\n#.........#\n#.........#\n#.........#\n#...>.....#\n#.........#\n#.........#\n#.........#\n#.........#\n###########",
      "carry": true,
      "check": "F = \"###########\\n\" + \"#.........#\\n\" * 4 + \"#...>.....#\\n\" + \"#.........#\\n\" * 4 + \"###########\"\nP = parts(\"run\", \"build\", \"split_words\")\ndef go(text):\n    r = run_src(P, world=F, tail=f\"run(build(split_words({text!r})))\")\n    need(r.error is None, f\"I ran this program in your language and it crashed: {text}. {r.error and (r.error['raw'] or r.error['help'])}\")\n    return r.world.x, r.world.y\nfor t, w in [(\"to hop [ forward 2 ]\",(4,5)),(\"to hop [ forward 2 ] hop\",(6,5)),(\"to hop [ forward 1 ] to jump [ hop hop ] jump left jump\",(6,3)),(\"to go [ forward n ] set n 3 go\",(7,5)),(\"to hop [ forward 1 ] repeat 3 [ hop ]\",(7,5)),(\"to step [ forward 1 add n 1 ] set n 1 step forward n\",(7,5))]:\n    got = go(t)\n    need(got == w, f\"After this program the robot should be at {w}, and it's at {got}: {t}\")",
      "solution": "import robot\n\ndef split_words(text):\n    text = text.lower()\n    text = text.replace(\"[\", \" [ \").replace(\"]\", \" ] \")\n    return text.split()\n\ndef build(words):\n    commands = []\n    while words and words[0] != \"]\":\n        word = words.pop(0)\n        if word == \"forward\":\n            commands.append([\"forward\", words.pop(0)])\n        elif word in (\"set\", \"add\"):\n            commands.append([word, words.pop(0), words.pop(0)])\n        elif word in (\"repeat\", \"to\"):\n            what = words.pop(0)\n            words.pop(0)\n            inside = build(words)\n            words.pop(0)\n            commands.append([word, what, inside])\n        else:\n            commands.append([word])\n    return commands\n\nboxes = {}\nknown = {}\n\ndef value(word):\n    if word.isdigit():\n        return int(word)\n    return boxes[word]\n\ndef run(commands):\n    for c in commands:\n        if c[0] == \"forward\":\n            robot.forward(value(c[1]))\n        elif c[0] == \"left\":\n            robot.left()\n        elif c[0] == \"right\":\n            robot.right()\n        elif c[0] == \"set\":\n            boxes[c[1]] = value(c[2])\n        elif c[0] == \"add\":\n            boxes[c[1]] += value(c[2])\n        elif c[0] == \"repeat\":\n            for n in range(value(c[1])):\n                run(c[2])\n        elif c[0] == \"to\":\n            known[c[1]] = c[2]\n        elif c[0] in known:\n            run(known[c[0]])\n\nprogram = \"\"\"\nto square [ repeat 4 [ forward 2 left ] ]\nsquare left square\n\"\"\"\nrun(build(split_words(program)))",
      "hints": [
       "In `build`, `to` is a lot like `repeat`: take the name, take the `[`, build the inside, take the `]`.",
       "In `run`: `to` stores the list in a dictionary. At the end, `elif c[0] in known:` runs it."
      ],
      "code": "import robot\n\ndef split_words(text):\n    text = text.lower()\n    text = text.replace(\"[\", \" [ \").replace(\"]\", \" ] \")\n    return text.split()\n\ndef build(words):\n    commands = []\n    while words and words[0] != \"]\":\n        word = words.pop(0)\n        if word == \"forward\":\n            commands.append([\"forward\", words.pop(0)])\n        elif word in (\"set\", \"add\"):\n            commands.append([word, words.pop(0), words.pop(0)])\n        elif word == \"repeat\":\n            times = words.pop(0)\n            words.pop(0)\n            inside = build(words)\n            words.pop(0)\n            commands.append([\"repeat\", times, inside])\n        else:\n            commands.append([word])\n    return commands\n\nboxes = {}\n\ndef value(word):\n    if word.isdigit():\n        return int(word)\n    return boxes[word]\n\ndef run(commands):\n    for c in commands:\n        if c[0] == \"forward\":\n            robot.forward(value(c[1]))\n        elif c[0] == \"left\":\n            robot.left()\n        elif c[0] == \"right\":\n            robot.right()\n        elif c[0] == \"set\":\n            boxes[c[1]] = value(c[2])\n        elif c[0] == \"add\":\n            boxes[c[1]] += value(c[2])\n        elif c[0] == \"repeat\":\n            for n in range(value(c[1])):\n                run(c[2])\n\nprogram = \"\"\"\nset n 1\nrepeat 6 [ forward n left add n 1 ]\n\"\"\"\nrun(build(split_words(program)))\n"
     },
     {
      "kind": "code",
      "title": "Piece 6: be kind",
      "id": "lang-6",
      "text": "Write `start(text)`. It splits, builds and runs a program. When the program has a mistake, it doesn't crash. It prints one line that starts with `Sorry:` and has the **word** in it that's wrong.\n\nHandle these: a command nobody knows (`forwrd 3`), a name that has no value (`forward n`), and a `[` that's never closed (`repeat 2 [ left`). For the last one, put `]` in your message.",
      "world": "###########\n#.........#\n#.........#\n#.........#\n#.........#\n#...>.....#\n#.........#\n#.........#\n#.........#\n#.........#\n###########",
      "carry": true,
      "check": "F = \"###########\\n\" + \"#.........#\\n\" * 4 + \"#...>.....#\\n\" + \"#.........#\\n\" * 4 + \"###########\"\nfn(\"start\")\nP = parts(\"run\", \"build\", \"split_words\", \"start\")\ndef go(text):\n    r = run_src(P, world=F, tail=f\"start({text!r})\")\n    need(r.error is None, f\"start({text!r}) crashed. {r.error and (r.error['raw'] or r.error['help'])}\")\n    return r\nr = go(\"set n 2 to hop [ forward n ] repeat 2 [ hop ]\")\nneed((r.world.x, r.world.y) == (8, 5) and \"sorry\" not in r.out.lower(), \"A program with no mistakes should still work, and not say Sorry.\")\nfor t, word in [(\"forwrd 3\",\"forwrd\"),(\"forward n\",\"n\"),(\"repeat 2 [ left\",\"]\"),(\"add zed 1\",\"zed\"),(\"left jmp\",\"jmp\")]:\n    r = go(t)\n    good = [l for l in r.lines if l.lower().startswith(\"sorry\")]\n    need(len(good) == 1, f\"start({t!r}) should print one line that starts with Sorry: and I got {r.lines or 'nothing'}.\")\n    need(re.search(r\"(?<![a-z])\" + re.escape(word) + r\"(?![a-z])\", good[0][5:]), f\"For {t!r}, the message should have {word} in it. I got: {good[0]}\")",
      "solution": "import robot\n\ndef split_words(text):\n    text = text.lower()\n    text = text.replace(\"[\", \" [ \").replace(\"]\", \" ] \")\n    return text.split()\n\ndef build(words):\n    commands = []\n    while words and words[0] != \"]\":\n        word = words.pop(0)\n        if word == \"forward\":\n            commands.append([\"forward\", words.pop(0)])\n        elif word in (\"set\", \"add\"):\n            commands.append([word, words.pop(0), words.pop(0)])\n        elif word in (\"repeat\", \"to\"):\n            what = words.pop(0)\n            words.pop(0)\n            inside = build(words)\n            if not words:\n                raise ValueError(f\"the {word} has a [ but no ]\")\n            words.pop(0)\n            commands.append([word, what, inside])\n        else:\n            commands.append([word])\n    return commands\n\nboxes = {}\nknown = {}\n\ndef value(word):\n    if word.isdigit():\n        return int(word)\n    if word not in boxes:\n        raise ValueError(f\"I don't know what {word} is\")\n    return boxes[word]\n\ndef run(commands):\n    for c in commands:\n        if c[0] == \"forward\":\n            robot.forward(value(c[1]))\n        elif c[0] == \"left\":\n            robot.left()\n        elif c[0] == \"right\":\n            robot.right()\n        elif c[0] == \"set\":\n            boxes[c[1]] = value(c[2])\n        elif c[0] == \"add\":\n            boxes[c[1]] = value(c[1]) + value(c[2])\n        elif c[0] == \"repeat\":\n            for n in range(value(c[1])):\n                run(c[2])\n        elif c[0] == \"to\":\n            known[c[1]] = c[2]\n        elif c[0] in known:\n            run(known[c[0]])\n        else:\n            raise ValueError(f\"I don't know the word {c[0]}\")\n\ndef start(text):\n    try:\n        run(build(split_words(text)))\n    except ValueError as problem:\n        print(\"Sorry:\", problem)\n\nstart(\"to square [ repeat 4 [ forward 2 left ] ] square\")\nstart(\"left jmp\")",
      "hints": [
       "In `value`: if the word isn't in `boxes`, raise. `add` needs the same check. In `run`: put an `else:` at the end that raises.",
       "In `build`: when the inside is finished and there are no words left, the `]` is missing.",
       "`start` has a `try:` with the three jobs in it, and `except ValueError as problem:`."
      ],
      "code": "import robot\n\ndef split_words(text):\n    text = text.lower()\n    text = text.replace(\"[\", \" [ \").replace(\"]\", \" ] \")\n    return text.split()\n\ndef build(words):\n    commands = []\n    while words and words[0] != \"]\":\n        word = words.pop(0)\n        if word == \"forward\":\n            commands.append([\"forward\", words.pop(0)])\n        elif word in (\"set\", \"add\"):\n            commands.append([word, words.pop(0), words.pop(0)])\n        elif word in (\"repeat\", \"to\"):\n            what = words.pop(0)\n            words.pop(0)\n            inside = build(words)\n            words.pop(0)\n            commands.append([word, what, inside])\n        else:\n            commands.append([word])\n    return commands\n\nboxes = {}\nknown = {}\n\ndef value(word):\n    if word.isdigit():\n        return int(word)\n    return boxes[word]\n\ndef run(commands):\n    for c in commands:\n        if c[0] == \"forward\":\n            robot.forward(value(c[1]))\n        elif c[0] == \"left\":\n            robot.left()\n        elif c[0] == \"right\":\n            robot.right()\n        elif c[0] == \"set\":\n            boxes[c[1]] = value(c[2])\n        elif c[0] == \"add\":\n            boxes[c[1]] += value(c[2])\n        elif c[0] == \"repeat\":\n            for n in range(value(c[1])):\n                run(c[2])\n        elif c[0] == \"to\":\n            known[c[1]] = c[2]\n        elif c[0] in known:\n            run(known[c[0]])\n\nprogram = \"\"\"\nto square [ repeat 4 [ forward 2 left ] ]\nsquare left square\n\"\"\"\nrun(build(split_words(program)))\n"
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
     4,
     "L5",
     5,
     "L6",
     6
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "How a language works",
      "text": "Python is a program too. Somebody wrote it. In this project you write a small language of your own, with loops, variables and new words, and your robot will obey it:\n\n`repeat 4 [ forward 2 left ]`\n\nEvery language does three jobs, one after the other:\n\n- **Split** the text into words. Programmers call them tokens.\n- **Build** the meaning: what belongs inside what?\n- **Run** it.\n\nYou'll build them in that order, in six pieces. This is a long project, with fewer hints than the others. Take a few days if you like.\n\n**Do these topics first:** Recursion, Dictionaries, Drive, and Class design, for `raise`.",
      "walk": "text = \"forward 3 left\"\nwords = text.split()\ni = 0\nwhile i < len(words):\n    if words[i] == \"forward\":\n        print(\"drive\", int(words[i + 1]))\n        i += 2\n    else:\n        print(\"turn\")\n        i += 1",
      "short": "Split, build, run. `i` is your finger on the word you're reading.",
      "trace": [
       [
        1,
        [
         [
          "text",
          "'forward 3 left'"
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "text",
          "'forward 3 left'"
         ],
         [
          "words",
          "['forward', '3', 'left']"
         ]
        ],
        "",
        "Job 1: split."
       ],
       [
        3,
        [
         [
          "text",
          "'forward 3 left'"
         ],
         [
          "words",
          "['forward', '3', 'left']"
         ],
         [
          "i",
          "0"
         ]
        ],
        "",
        "We can't use a `for` loop, because some commands are longer than others."
       ],
       [
        4,
        [
         [
          "text",
          "'forward 3 left'"
         ],
         [
          "words",
          "['forward', '3', 'left']"
         ],
         [
          "i",
          "0"
         ]
        ],
        "",
        ""
       ],
       [
        5,
        [
         [
          "text",
          "'forward 3 left'"
         ],
         [
          "words",
          "['forward', '3', 'left']"
         ],
         [
          "i",
          "0"
         ]
        ],
        "",
        "What kind of command is it?"
       ],
       [
        6,
        [
         [
          "text",
          "'forward 3 left'"
         ],
         [
          "words",
          "['forward', '3', 'left']"
         ],
         [
          "i",
          "0"
         ]
        ],
        "drive 3\n",
        "The next word is its number."
       ],
       [
        7,
        [
         [
          "text",
          "'forward 3 left'"
         ],
         [
          "words",
          "['forward', '3', 'left']"
         ],
         [
          "i",
          "2"
         ]
        ],
        "",
        "Jump over **two** words."
       ],
       [
        4,
        [
         [
          "text",
          "'forward 3 left'"
         ],
         [
          "words",
          "['forward', '3', 'left']"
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
          "text",
          "'forward 3 left'"
         ],
         [
          "words",
          "['forward', '3', 'left']"
         ],
         [
          "i",
          "2"
         ]
        ],
        "",
        "What kind of command is it?"
       ],
       [
        9,
        [
         [
          "text",
          "'forward 3 left'"
         ],
         [
          "words",
          "['forward', '3', 'left']"
         ],
         [
          "i",
          "2"
         ]
        ],
        "turn\n",
        ""
       ],
       [
        10,
        [
         [
          "text",
          "'forward 3 left'"
         ],
         [
          "words",
          "['forward', '3', 'left']"
         ],
         [
          "i",
          "3"
         ]
        ],
        "",
        "`left` is only one word."
       ],
       [
        4,
        [
         [
          "text",
          "'forward 3 left'"
         ],
         [
          "words",
          "['forward', '3', 'left']"
         ],
         [
          "i",
          "3"
         ]
        ],
        "",
        "Not true any more, so this loop ends."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Lists inside lists, from brackets",
      "text": "Now the meaning. We want a list of commands, and each command is a small list too:\n\n`[\"forward\", 2]` or `[\"left\"]` or `[\"repeat\", 4, [ ... more commands ... ]]`\n\nWhat's inside a repeat is a program itself, so recursion fits perfectly. One question is left: when the inner call is finished, how does the outer one know where to go on? Use **one** list of words that everybody shares, and take words off the front with `pop(0)`. What's gone is done.",
      "walk": "words = [\"a\", \"[\", \"b\", \"]\", \"c\"]\n\ndef build():\n    parts = []\n    while words and words[0] != \"]\":\n        w = words.pop(0)\n        if w == \"[\":\n            parts.append(build())\n            words.pop(0)\n        else:\n            parts.append(w)\n    return parts\n\nprint(build())",
      "short": "A shared list, `pop(0)` to read, and a new call for each opening bracket.",
      "trace": [
       [
        1,
        [
         [
          "words",
          "['a', '[', 'b', ']', 'c']"
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "words",
          "['a', '[', 'b', ']', 'c']"
         ]
        ],
        "",
        ""
       ],
       [
        14,
        [
         [
          "words",
          "['a', '[', 'b', ']', 'c']"
         ]
        ],
        "",
        "Start with all the words."
       ],
       [
        4,
        [
         [
          "in",
          "build"
         ],
         [
          "words",
          "['a', '[', 'b', ']', 'c']"
         ],
         [
          "parts",
          "[]"
         ]
        ],
        "",
        "Each call builds its own list."
       ],
       [
        5,
        [
         [
          "in",
          "build"
         ],
         [
          "words",
          "['a', '[', 'b', ']', 'c']"
         ],
         [
          "parts",
          "[]"
         ]
        ],
        "",
        "Go on until there are no more words, or a bracket closes."
       ],
       [
        6,
        [
         [
          "in",
          "build"
         ],
         [
          "words",
          "['[', 'b', ']', 'c']"
         ],
         [
          "parts",
          "[]"
         ],
         [
          "w",
          "'a'"
         ]
        ],
        "",
        "Take the next word off the front."
       ],
       [
        7,
        [
         [
          "in",
          "build"
         ],
         [
          "words",
          "['[', 'b', ']', 'c']"
         ],
         [
          "parts",
          "[]"
         ],
         [
          "w",
          "'a'"
         ]
        ],
        "",
        "Does something open here?"
       ],
       [
        11,
        [
         [
          "in",
          "build"
         ],
         [
          "words",
          "['[', 'b', ']', 'c']"
         ],
         [
          "parts",
          "['a']"
         ],
         [
          "w",
          "'a'"
         ]
        ],
        "",
        "Just a word."
       ],
       [
        5,
        [
         [
          "in",
          "build"
         ],
         [
          "words",
          "['[', 'b', ']', 'c']"
         ],
         [
          "parts",
          "['a']"
         ],
         [
          "w",
          "'a'"
         ]
        ],
        "",
        "Go on until there are no more words, or a bracket closes."
       ],
       [
        6,
        [
         [
          "in",
          "build"
         ],
         [
          "words",
          "['b', ']', 'c']"
         ],
         [
          "parts",
          "['a']"
         ],
         [
          "w",
          "'['"
         ]
        ],
        "",
        "Take the next word off the front."
       ],
       [
        7,
        [
         [
          "in",
          "build"
         ],
         [
          "words",
          "['b', ']', 'c']"
         ],
         [
          "parts",
          "['a']"
         ],
         [
          "w",
          "'['"
         ]
        ],
        "",
        "Does something open here?"
       ],
       [
        8,
        [
         [
          "in",
          "build"
         ],
         [
          "words",
          "['b', ']', 'c']"
         ],
         [
          "parts",
          "['a']"
         ],
         [
          "w",
          "'['"
         ]
        ],
        "",
        "Let another call build what's inside."
       ],
       [
        4,
        [
         [
          "in",
          "build"
         ],
         [
          "words",
          "['b', ']', 'c']"
         ],
         [
          "parts",
          "[]"
         ]
        ],
        "",
        "Each call builds its own list."
       ],
       [
        5,
        [
         [
          "in",
          "build"
         ],
         [
          "words",
          "['b', ']', 'c']"
         ],
         [
          "parts",
          "[]"
         ]
        ],
        "",
        "Go on until there are no more words, or a bracket closes."
       ],
       [
        6,
        [
         [
          "in",
          "build"
         ],
         [
          "words",
          "[']', 'c']"
         ],
         [
          "parts",
          "[]"
         ],
         [
          "w",
          "'b'"
         ]
        ],
        "",
        "Take the next word off the front."
       ],
       [
        7,
        [
         [
          "in",
          "build"
         ],
         [
          "words",
          "[']', 'c']"
         ],
         [
          "parts",
          "[]"
         ],
         [
          "w",
          "'b'"
         ]
        ],
        "",
        "Does something open here?"
       ],
       [
        11,
        [
         [
          "in",
          "build"
         ],
         [
          "words",
          "[']', 'c']"
         ],
         [
          "parts",
          "['b']"
         ],
         [
          "w",
          "'b'"
         ]
        ],
        "",
        "Just a word."
       ],
       [
        5,
        [
         [
          "in",
          "build"
         ],
         [
          "words",
          "[']', 'c']"
         ],
         [
          "parts",
          "['b']"
         ],
         [
          "w",
          "'b'"
         ]
        ],
        "",
        "Not true any more, so this loop ends."
       ],
       [
        12,
        [
         [
          "in",
          "build"
         ],
         [
          "words",
          "[']', 'c']"
         ],
         [
          "parts",
          "['b']"
         ],
         [
          "w",
          "'b'"
         ],
         [
          "gives back",
          "['b']"
         ]
        ],
        "",
        "Hand the list back to whoever asked."
       ],
       [
        8,
        [
         [
          "in",
          "build"
         ],
         [
          "words",
          "[']', 'c']"
         ],
         [
          "parts",
          "['a', ['b']]"
         ],
         [
          "w",
          "'['"
         ]
        ],
        "",
        "Back on this line, now that the function has finished."
       ],
       [
        9,
        [
         [
          "in",
          "build"
         ],
         [
          "words",
          "['c']"
         ],
         [
          "parts",
          "['a', ['b']]"
         ],
         [
          "w",
          "'['"
         ]
        ],
        "",
        "Take off the closing bracket."
       ],
       [
        5,
        [
         [
          "in",
          "build"
         ],
         [
          "words",
          "['c']"
         ],
         [
          "parts",
          "['a', ['b']]"
         ],
         [
          "w",
          "'['"
         ]
        ],
        "",
        "Go on until there are no more words, or a bracket closes."
       ],
       [
        6,
        [
         [
          "in",
          "build"
         ],
         [
          "words",
          "[]"
         ],
         [
          "parts",
          "['a', ['b']]"
         ],
         [
          "w",
          "'c'"
         ]
        ],
        "",
        "Take the next word off the front."
       ],
       [
        7,
        [
         [
          "in",
          "build"
         ],
         [
          "words",
          "[]"
         ],
         [
          "parts",
          "['a', ['b']]"
         ],
         [
          "w",
          "'c'"
         ]
        ],
        "",
        "Does something open here?"
       ],
       [
        11,
        [
         [
          "in",
          "build"
         ],
         [
          "words",
          "[]"
         ],
         [
          "parts",
          "['a', ['b'], 'c']"
         ],
         [
          "w",
          "'c'"
         ]
        ],
        "",
        "Just a word."
       ],
       [
        5,
        [
         [
          "in",
          "build"
         ],
         [
          "words",
          "[]"
         ],
         [
          "parts",
          "['a', ['b'], 'c']"
         ],
         [
          "w",
          "'c'"
         ]
        ],
        "",
        "Not true any more, so this loop ends."
       ],
       [
        12,
        [
         [
          "in",
          "build"
         ],
         [
          "words",
          "[]"
         ],
         [
          "parts",
          "['a', ['b'], 'c']"
         ],
         [
          "w",
          "'c'"
         ],
         [
          "gives back",
          "['a', ['b'], 'c']"
         ]
        ],
        "",
        "Hand the list back to whoever asked."
       ],
       [
        14,
        [
         [
          "words",
          "[]"
         ]
        ],
        "['a', ['b'], 'c']\n",
        "Back on this line, now that the function has finished."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Run what's inside",
      "text": "You have a list of commands, and some hold more commands. To run a list, go through it. When you meet a repeat, run **its** list, as many times as it says. You know this shape already: it's the boxes inside boxes from Recursion.",
      "walk": "def run(commands):\n    for c in commands:\n        if c[0] == \"twice\":\n            for n in range(2):\n                run(c[1])\n        else:\n            print(c[0], end=\" \")\n\nrun([[\"go\"], [\"twice\", [[\"hop\"]]]])",
      "short": "Simple command: do it. A command with a list inside: call `run` with that list.",
      "trace": [
       [
        1,
        [],
        "",
        ""
       ],
       [
        9,
        [],
        "",
        "The whole program goes in."
       ],
       [
        2,
        [
         [
          "in",
          "run"
         ],
         [
          "commands",
          "[['go'], ['twice', [['hop']]]]"
         ],
         [
          "c",
          "['go']"
         ]
        ],
        "",
        "The next command."
       ],
       [
        3,
        [
         [
          "in",
          "run"
         ],
         [
          "commands",
          "[['go'], ['twice', [['hop']]]]"
         ],
         [
          "c",
          "['go']"
         ]
        ],
        "",
        "The first item says what kind it is."
       ],
       [
        7,
        [
         [
          "in",
          "run"
         ],
         [
          "commands",
          "[['go'], ['twice', [['hop']]]]"
         ],
         [
          "c",
          "['go']"
         ]
        ],
        "go ",
        "A simple command: just do it."
       ],
       [
        2,
        [
         [
          "in",
          "run"
         ],
         [
          "commands",
          "[['go'], ['twice', [['hop']]]]"
         ],
         [
          "c",
          "['twice', [['hop']]]"
         ]
        ],
        "",
        "The next command."
       ],
       [
        3,
        [
         [
          "in",
          "run"
         ],
         [
          "commands",
          "[['go'], ['twice', [['hop']]]]"
         ],
         [
          "c",
          "['twice', [['hop']]]"
         ]
        ],
        "",
        "The first item says what kind it is."
       ],
       [
        4,
        [
         [
          "in",
          "run"
         ],
         [
          "commands",
          "[['go'], ['twice', [['hop']]]]"
         ],
         [
          "c",
          "['twice', [['hop']]]"
         ],
         [
          "n",
          "0"
         ]
        ],
        "",
        "Go round twice."
       ],
       [
        5,
        [
         [
          "in",
          "run"
         ],
         [
          "commands",
          "[['go'], ['twice', [['hop']]]]"
         ],
         [
          "c",
          "['twice', [['hop']]]"
         ],
         [
          "n",
          "0"
         ]
        ],
        "",
        "Run the list that's inside."
       ],
       [
        2,
        [
         [
          "in",
          "run"
         ],
         [
          "commands",
          "[['hop']]"
         ],
         [
          "c",
          "['hop']"
         ]
        ],
        "",
        "The next command."
       ],
       [
        3,
        [
         [
          "in",
          "run"
         ],
         [
          "commands",
          "[['hop']]"
         ],
         [
          "c",
          "['hop']"
         ]
        ],
        "",
        "The first item says what kind it is."
       ],
       [
        7,
        [
         [
          "in",
          "run"
         ],
         [
          "commands",
          "[['hop']]"
         ],
         [
          "c",
          "['hop']"
         ]
        ],
        "hop ",
        "A simple command: just do it."
       ],
       [
        2,
        [
         [
          "in",
          "run"
         ],
         [
          "commands",
          "[['hop']]"
         ],
         [
          "c",
          "['hop']"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ],
       [
        4,
        [
         [
          "in",
          "run"
         ],
         [
          "commands",
          "[['go'], ['twice', [['hop']]]]"
         ],
         [
          "c",
          "['twice', [['hop']]]"
         ],
         [
          "n",
          "1"
         ]
        ],
        "",
        "Go round twice."
       ],
       [
        5,
        [
         [
          "in",
          "run"
         ],
         [
          "commands",
          "[['go'], ['twice', [['hop']]]]"
         ],
         [
          "c",
          "['twice', [['hop']]]"
         ],
         [
          "n",
          "1"
         ]
        ],
        "",
        "Run the list that's inside."
       ],
       [
        2,
        [
         [
          "in",
          "run"
         ],
         [
          "commands",
          "[['hop']]"
         ],
         [
          "c",
          "['hop']"
         ]
        ],
        "",
        "The next command."
       ],
       [
        3,
        [
         [
          "in",
          "run"
         ],
         [
          "commands",
          "[['hop']]"
         ],
         [
          "c",
          "['hop']"
         ]
        ],
        "",
        "The first item says what kind it is."
       ],
       [
        7,
        [
         [
          "in",
          "run"
         ],
         [
          "commands",
          "[['hop']]"
         ],
         [
          "c",
          "['hop']"
         ]
        ],
        "hop ",
        "A simple command: just do it."
       ],
       [
        2,
        [
         [
          "in",
          "run"
         ],
         [
          "commands",
          "[['hop']]"
         ],
         [
          "c",
          "['hop']"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ],
       [
        4,
        [
         [
          "in",
          "run"
         ],
         [
          "commands",
          "[['go'], ['twice', [['hop']]]]"
         ],
         [
          "c",
          "['twice', [['hop']]]"
         ],
         [
          "n",
          "1"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ],
       [
        2,
        [
         [
          "in",
          "run"
         ],
         [
          "commands",
          "[['go'], ['twice', [['hop']]]]"
         ],
         [
          "c",
          "['twice', [['hop']]]"
         ],
         [
          "n",
          "1"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Boxes for your language",
      "text": "A variable is a name with a value, and a dictionary holds exactly that. So **your** language's variables live in one of **Python's** dictionaries.\n\nNow a number in a program can be a real number like `3`, or a name like `n`. Write one small function that takes a word and gives its value. Then nothing else has to care which it is.\n\n`word.isdigit()` is True when a text has only digits.",
      "walk": "boxes = {\"n\": 5}\n\ndef value(word):\n    if word.isdigit():\n        return int(word)\n    return boxes[word]\n\nprint(value(\"3\") + value(\"n\"))\nboxes[\"n\"] = value(\"n\") + 1\nprint(boxes)",
      "short": "Variables are a dictionary. `value(word)` hides whether it's a number or a name.",
      "trace": [
       [
        1,
        [
         [
          "boxes",
          "{'n': 5}"
         ]
        ],
        "",
        "The language has one variable so far, n."
       ],
       [
        3,
        [
         [
          "boxes",
          "{'n': 5}"
         ]
        ],
        "",
        ""
       ],
       [
        8,
        [
         [
          "boxes",
          "{'n': 5}"
         ]
        ],
        "",
        "One number and one name."
       ],
       [
        4,
        [
         [
          "in",
          "value"
         ],
         [
          "boxes",
          "{'n': 5}"
         ],
         [
          "word",
          "'3'"
         ]
        ],
        "",
        "Is it a number?"
       ],
       [
        5,
        [
         [
          "in",
          "value"
         ],
         [
          "boxes",
          "{'n': 5}"
         ],
         [
          "word",
          "'3'"
         ],
         [
          "gives back",
          "3"
         ]
        ],
        "",
        "Yes, so turn it into one."
       ],
       [
        4,
        [
         [
          "in",
          "value"
         ],
         [
          "boxes",
          "{'n': 5}"
         ],
         [
          "word",
          "'n'"
         ]
        ],
        "",
        "Is it a number?"
       ],
       [
        6,
        [
         [
          "in",
          "value"
         ],
         [
          "boxes",
          "{'n': 5}"
         ],
         [
          "word",
          "'n'"
         ],
         [
          "gives back",
          "5"
         ]
        ],
        "",
        "No, so it's a name. Look it up."
       ],
       [
        8,
        [
         [
          "boxes",
          "{'n': 5}"
         ]
        ],
        "8\n",
        "Back on this line, now that the function has finished."
       ],
       [
        9,
        [
         [
          "boxes",
          "{'n': 5}"
         ]
        ],
        "",
        "Changing a variable means changing the dictionary."
       ],
       [
        4,
        [
         [
          "in",
          "value"
         ],
         [
          "boxes",
          "{'n': 5}"
         ],
         [
          "word",
          "'n'"
         ]
        ],
        "",
        "Is it a number?"
       ],
       [
        6,
        [
         [
          "in",
          "value"
         ],
         [
          "boxes",
          "{'n': 5}"
         ],
         [
          "word",
          "'n'"
         ],
         [
          "gives back",
          "5"
         ]
        ],
        "",
        "No, so it's a name. Look it up."
       ],
       [
        9,
        [
         [
          "boxes",
          "{'n': 6}"
         ]
        ],
        "",
        "Back on this line, now that the function has finished."
       ],
       [
        10,
        [
         [
          "boxes",
          "{'n': 6}"
         ]
        ],
        "{'n': 6}\n",
        ""
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "A language that can grow",
      "text": "The best thing about Python is `def`: you can teach it new words. Yours can do that too, and it's less work than you'd think.\n\n`to square [ repeat 4 [ forward 2 left ] ]` means \"from now on, this is what square means\". Put the list of commands in a dictionary under its name. When a command comes that you don't know, look there.",
      "walk": "known = {}\nknown[\"square\"] = [\"go\", \"turn\", \"go\", \"turn\"]\nfor word in [\"go\", \"square\"]:\n    if word in known:\n        for step in known[word]:\n            print(step, end=\" \")\n    else:\n        print(word, end=\" \")",
      "short": "A new word is a name with a list of commands. To use it, run its list.",
      "trace": [
       [
        1,
        [
         [
          "known",
          "{}"
         ]
        ],
        "",
        "No new words yet."
       ],
       [
        2,
        [
         [
          "known",
          "{'square': ['go', 'turn', 'go', 'turn']}"
         ]
        ],
        "",
        "Learn a word: keep its list of commands."
       ],
       [
        3,
        [
         [
          "known",
          "{'square': ['go', 'turn', 'go', 'turn']}"
         ],
         [
          "word",
          "'go'"
         ]
        ],
        "",
        "The next command."
       ],
       [
        4,
        [
         [
          "known",
          "{'square': ['go', 'turn', 'go', 'turn']}"
         ],
         [
          "word",
          "'go'"
         ]
        ],
        "",
        "Is it one of the new words?"
       ],
       [
        8,
        [
         [
          "known",
          "{'square': ['go', 'turn', 'go', 'turn']}"
         ],
         [
          "word",
          "'go'"
         ]
        ],
        "go ",
        "No, so it's a normal one."
       ],
       [
        3,
        [
         [
          "known",
          "{'square': ['go', 'turn', 'go', 'turn']}"
         ],
         [
          "word",
          "'square'"
         ]
        ],
        "",
        "The next command."
       ],
       [
        4,
        [
         [
          "known",
          "{'square': ['go', 'turn', 'go', 'turn']}"
         ],
         [
          "word",
          "'square'"
         ]
        ],
        "",
        "Is it one of the new words?"
       ],
       [
        5,
        [
         [
          "known",
          "{'square': ['go', 'turn', 'go', 'turn']}"
         ],
         [
          "word",
          "'square'"
         ],
         [
          "step",
          "'go'"
         ]
        ],
        "",
        "Then run its list."
       ],
       [
        6,
        [
         [
          "known",
          "{'square': ['go', 'turn', 'go', 'turn']}"
         ],
         [
          "word",
          "'square'"
         ],
         [
          "step",
          "'go'"
         ]
        ],
        "go ",
        ""
       ],
       [
        5,
        [
         [
          "known",
          "{'square': ['go', 'turn', 'go', 'turn']}"
         ],
         [
          "word",
          "'square'"
         ],
         [
          "step",
          "'turn'"
         ]
        ],
        "",
        "Then run its list."
       ],
       [
        6,
        [
         [
          "known",
          "{'square': ['go', 'turn', 'go', 'turn']}"
         ],
         [
          "word",
          "'square'"
         ],
         [
          "step",
          "'turn'"
         ]
        ],
        "turn ",
        ""
       ],
       [
        5,
        [
         [
          "known",
          "{'square': ['go', 'turn', 'go', 'turn']}"
         ],
         [
          "word",
          "'square'"
         ],
         [
          "step",
          "'go'"
         ]
        ],
        "",
        "Then run its list."
       ],
       [
        6,
        [
         [
          "known",
          "{'square': ['go', 'turn', 'go', 'turn']}"
         ],
         [
          "word",
          "'square'"
         ],
         [
          "step",
          "'go'"
         ]
        ],
        "go ",
        ""
       ],
       [
        5,
        [
         [
          "known",
          "{'square': ['go', 'turn', 'go', 'turn']}"
         ],
         [
          "word",
          "'square'"
         ],
         [
          "step",
          "'turn'"
         ]
        ],
        "",
        "Then run its list."
       ],
       [
        6,
        [
         [
          "known",
          "{'square': ['go', 'turn', 'go', 'turn']}"
         ],
         [
          "word",
          "'square'"
         ],
         [
          "step",
          "'turn'"
         ]
        ],
        "turn ",
        ""
       ],
       [
        5,
        [
         [
          "known",
          "{'square': ['go', 'turn', 'go', 'turn']}"
         ],
         [
          "word",
          "'square'"
         ],
         [
          "step",
          "'turn'"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ],
       [
        3,
        [
         [
          "known",
          "{'square': ['go', 'turn', 'go', 'turn']}"
         ],
         [
          "word",
          "'square'"
         ],
         [
          "step",
          "'turn'"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Kind error messages",
      "text": "Try a program with a mistake, like `forwrd 3`. Right now your language says nothing, or it stops with a Python error that makes no sense to someone who only knows **your** language.\n\nGood languages are kind. They say what's wrong in their own words. You know `raise` from Class design. Raise an error of your own, and catch it in one place, where the program starts.",
      "walk": "def speed(word):\n    if not word.isdigit():\n        raise ValueError(f\"{word} isn't a number\")\n    return int(word)\n\nfor word in [\"7\", \"fast\"]:\n    try:\n        print(speed(word))\n    except ValueError as problem:\n        print(\"Sorry:\", problem)",
      "short": "`raise ValueError(\"what's wrong\")` where you notice it. `except ValueError as problem:` where you can tell the person.",
      "trace": [
       [
        1,
        [],
        "",
        ""
       ],
       [
        6,
        [
         [
          "word",
          "'7'"
         ]
        ],
        "",
        ""
       ],
       [
        7,
        [
         [
          "word",
          "'7'"
         ]
        ],
        "",
        "From here on, errors land in `except`."
       ],
       [
        8,
        [
         [
          "word",
          "'7'"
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
          "speed"
         ],
         [
          "word",
          "'7'"
         ]
        ],
        "",
        "Is something wrong with it?"
       ],
       [
        4,
        [
         [
          "in",
          "speed"
         ],
         [
          "word",
          "'7'"
         ],
         [
          "gives back",
          "7"
         ]
        ],
        "",
        "All fine."
       ],
       [
        8,
        [
         [
          "word",
          "'7'"
         ]
        ],
        "7\n",
        "Back on this line, now that the function has finished."
       ],
       [
        6,
        [
         [
          "word",
          "'fast'"
         ]
        ],
        "",
        ""
       ],
       [
        7,
        [
         [
          "word",
          "'fast'"
         ]
        ],
        "",
        "From here on, errors land in `except`."
       ],
       [
        8,
        [
         [
          "word",
          "'fast'"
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
          "speed"
         ],
         [
          "word",
          "'fast'"
         ]
        ],
        "",
        "Is something wrong with it?"
       ],
       [
        3,
        [
         [
          "in",
          "speed"
         ],
         [
          "word",
          "'fast'"
         ]
        ],
        "",
        "Yes. Stop, with a message that a person can understand."
       ],
       [
        9,
        [
         [
          "word",
          "'fast'"
         ],
         [
          "problem",
          "ValueError(\"fast isn't a number\")"
         ]
        ],
        "",
        "`as problem` catches the error itself, with its message."
       ],
       [
        10,
        [
         [
          "word",
          "'fast'"
         ]
        ],
        "Sorry: fast isn't a number\n",
        "Say it nicely. The program goes on."
       ],
       [
        6,
        [
         [
          "word",
          "'fast'"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ]
      ]
     }
    ]
   },
   {
    "id": "oxo",
    "title": "Unbeatable",
    "glyph": "O X O",
    "blurb": "A noughts and crosses player that never loses",
    "steps": [
     {
      "kind": "code",
      "title": "Piece 1: the board",
      "id": "oxo-1",
      "text": "Write three functions:\n\n- `show(board)` prints the board as three lines\n- `free(board)` returns the list of empty squares, as numbers from 0 to 8\n- `place(board, i, mark)` returns the new board",
      "code": "def show(board):\n    print(board)\n\ndef free(board):\n    return []\n\ndef place(board, i, mark):\n    return board\n\nboard = place(\".\" * 9, 4, \"X\")\nshow(board)\nprint(free(board))\n",
      "check": "s = shown(fn(\"show\"), \"XO..X...O\")\nrows = [re.sub(r\"[^XO.]\", \"\", l) for l in s.split(\"\\n\")]\nrows = [l for l in rows if l]\nneed(rows == [\"XO.\", \".X.\", \"..O\"], \"show('XO..X...O') should print three lines: XO. then .X. then ..O. You can decorate them, but don't use other X, O or dot marks.\")\nf = fn(\"free\")\nfor b, w in [(\".\"*9,list(range(9))),(\"XO..X...O\",[2,3,5,6,7]),(\"XOXOXOOXO\",[])]:\n    need(list(call(f, b)) == w, f\"free('{b}') should be {w}, not {call(f, b)}.\")\nf = fn(\"place\")\nfor a, w in [((\".\"*9,0,\"X\"),\"X........\"),((\"X........\",8,\"O\"),\"X.......O\"),((\"XO..X...O\",3,\"O\"),\"XO.OX...O\")]:\n    need(call(f, *a) == w, f\"place{a} should be '{w}', not {call(f, *a)!r}.\")",
      "solution": "def show(board):\n    for row in range(3):\n        print(board[row * 3:row * 3 + 3])\n\ndef free(board):\n    return [i for i in range(9) if board[i] == \".\"]\n\ndef place(board, i, mark):\n    return board[:i] + mark + board[i + 1:]\n\nboard = place(\".\" * 9, 4, \"X\")\nshow(board)\nprint(free(board))",
      "hints": [
       "`free`: go through `range(9)` and keep the numbers where `board[i] == \".\"`."
      ]
     },
     {
      "kind": "code",
      "title": "Piece 2: who won?",
      "id": "oxo-2",
      "text": "Write `winner(board)`. It returns `\"X\"`, `\"O\"` or `None`.\n\nThere are 8 lines that win: three rows, three columns, two diagonals. The first one is `(0, 1, 2)`. Draw the board with its numbers on paper and write down the other seven.",
      "carry": true,
      "check": "f = fn(\"winner\")\nL = [(0,1,2),(3,4,5),(6,7,8),(0,3,6),(1,4,7),(2,5,8),(0,4,8),(2,4,6)]\nfor l in L:\n    for m in \"XO\":\n        b = \"\".join(m if i in l else \".\" for i in range(9))\n        need(call(f, b) == m, f\"winner('{b}') should be {m}, not {call(f, b)}. Which line is missing?\")\nfor b in (\".\"*9, \"XOXXOOOXX\", \"XX.......\", \"XX.X..OO.\", \"..XX.....\"):\n    need(call(f, b) is None, f\"Nobody has won on '{b}', so winner should be None. I got {call(f, b)}.\")",
      "solution": "def show(board):\n    for row in range(3):\n        print(board[row * 3:row * 3 + 3])\n\ndef free(board):\n    return [i for i in range(9) if board[i] == \".\"]\n\ndef place(board, i, mark):\n    return board[:i] + mark + board[i + 1:]\n\nlines = [(0, 1, 2), (3, 4, 5), (6, 7, 8), (0, 3, 6), (1, 4, 7), (2, 5, 8), (0, 4, 8), (2, 4, 6)]\n\ndef winner(board):\n    for a, b, c in lines:\n        if board[a] == board[b] == board[c] and board[a] != \".\":\n            return board[a]\n    return None\n\nprint(winner(\"XXXOO....\"))",
      "hints": [
       "Put the 8 lines in a list. For each line `a, b, c`: are the three squares the same, and not empty?",
       "Python can compare three things at once: `board[a] == board[b] == board[c]`."
      ],
      "code": "def show(board):\n    for row in range(3):\n        print(board[row * 3:row * 3 + 3])\n\ndef free(board):\n    return [i for i in range(9) if board[i] == \".\"]\n\ndef place(board, i, mark):\n    return board[:i] + mark + board[i + 1:]\n\nboard = place(\".\" * 9, 4, \"X\")\nshow(board)\nprint(free(board))\n"
     },
     {
      "kind": "code",
      "title": "Piece 3: how good is this board?",
      "id": "oxo-3",
      "text": "Write `score(board, me)`, where `me` is `\"X\"` or `\"O\"` and it's their turn. It returns 1, 0 or -1, if both players play as well as they can.\n\nThe easy cases: if the other player has just won, it's -1. If the board is full, it's 0.\n\nFrom an empty board there are half a million ways to go. Use a **memo** with `(board, me)` as the key, and only about 5,000 boards are left.",
      "carry": true,
      "check": "f = fn(\"score\")\nfor b, m, w in [(\"XX.OO....\",\"X\",1),(\"XX.OO....\",\"O\",1),(\"XOXXOOOXX\",\"X\",0),(\"OOO.X.X.X\",\"X\",-1),(\"X...O...X\",\"O\",0),(\"X.X.O....\",\"O\",0),(\"X.X.O...X\",\"O\",-1),(\"XX.X.OO..\",\"O\",1)]:\n    got = call(f, b, m)\n    need(got == w, f\"score('{b}', '{m}') should be {w}, not {got}.\")\ngot = fast(f, \".\" * 9, \"X\")\nneed(got == 0, f\"If both play well from the empty board, it's a draw. So score should be 0, not {got}.\")",
      "solution": "def show(board):\n    for row in range(3):\n        print(board[row * 3:row * 3 + 3])\n\ndef free(board):\n    return [i for i in range(9) if board[i] == \".\"]\n\ndef place(board, i, mark):\n    return board[:i] + mark + board[i + 1:]\n\nlines = [(0, 1, 2), (3, 4, 5), (6, 7, 8), (0, 3, 6), (1, 4, 7), (2, 5, 8), (0, 4, 8), (2, 4, 6)]\n\ndef winner(board):\n    for a, b, c in lines:\n        if board[a] == board[b] == board[c] and board[a] != \".\":\n            return board[a]\n    return None\n\nmemo = {}\n\ndef score(board, me):\n    other = \"O\" if me == \"X\" else \"X\"\n    if winner(board) == other:\n        return -1\n    if not free(board):\n        return 0\n    if (board, me) not in memo:\n        memo[(board, me)] = max([-score(place(board, i, me), other) for i in free(board)])\n    return memo[(board, me)]\n\nprint(score(\"XX.OO....\", \"X\"))\nprint(score(\".\" * 9, \"X\"))",
      "hints": [
       "The other player: `other = \"O\" if me == \"X\" else \"X\"`.",
       "Easy cases first. Then `max` of `-score(place(board, i, me), other)` for every free square i.",
       "Store the answer in the memo just before you return it, and look there first."
      ],
      "code": "def show(board):\n    for row in range(3):\n        print(board[row * 3:row * 3 + 3])\n\ndef free(board):\n    return [i for i in range(9) if board[i] == \".\"]\n\ndef place(board, i, mark):\n    return board[:i] + mark + board[i + 1:]\n\nlines = [(0, 1, 2), (3, 4, 5), (6, 7, 8), (0, 3, 6), (1, 4, 7), (2, 5, 8), (0, 4, 8), (2, 4, 6)]\n\ndef winner(board):\n    for a, b, c in lines:\n        if board[a] == board[b] == board[c] and board[a] != \".\":\n            return board[a]\n    return None\n\nprint(winner(\"XXXOO....\"))\n"
     },
     {
      "kind": "code",
      "title": "Piece 4: the best move",
      "id": "oxo-4",
      "text": "Write `best_move(board, me)`. It returns the number of the square to play, the one with the best score.\n\nI'll test it by playing **every possible game** against it, going first and going second. It isn't allowed to lose a single one.",
      "carry": true,
      "check": "f = fn(\"best_move\")\nfor b, m, w in [(\"OX.XO.X..\",\"O\",8),(\"X.X.O....\",\"O\",1),(\"X...O.X..\",\"O\",3)]:\n    got = call(f, b, m)\n    need(got == w, f\"best_move('{b}', '{m}') should be {w}, not {got}.\")\nW = [(0,1,2),(3,4,5),(6,7,8),(0,3,6),(1,4,7),(2,5,8),(0,4,8),(2,4,6)]\ndef won(b): return next((b[x] for x, y, z in W if b[x] == b[y] == b[z] != \".\"), None)\nseen = {}\ndef play(b, me, turn):\n    if (b, me, turn) in seen: return\n    seen[b, me, turn] = 1\n    other = \"XO\"[me == \"X\"]\n    need(won(b) != other, f\"I played against it and won, with this board: {b[:3]} / {b[3:6]} / {b[6:]}.\")\n    if won(b) or \".\" not in b: return\n    if turn == me:\n        i = f(b, me)\n        need(isinstance(i, int) and 0 <= i < 9 and b[i] == \".\", f\"best_move('{b}', '{me}') gave {i}, and that isn't a free square.\")\n        play(b[:i] + me + b[i+1:], me, other)\n    else:\n        for i in range(9):\n            if b[i] == \".\": play(b[:i] + other + b[i+1:], me, me)\nplay(\".\" * 9, \"X\", \"X\")\nplay(\".\" * 9, \"O\", \"X\")",
      "solution": "def show(board):\n    for row in range(3):\n        print(board[row * 3:row * 3 + 3])\n\ndef free(board):\n    return [i for i in range(9) if board[i] == \".\"]\n\ndef place(board, i, mark):\n    return board[:i] + mark + board[i + 1:]\n\nlines = [(0, 1, 2), (3, 4, 5), (6, 7, 8), (0, 3, 6), (1, 4, 7), (2, 5, 8), (0, 4, 8), (2, 4, 6)]\n\ndef winner(board):\n    for a, b, c in lines:\n        if board[a] == board[b] == board[c] and board[a] != \".\":\n            return board[a]\n    return None\n\nmemo = {}\n\ndef score(board, me):\n    other = \"O\" if me == \"X\" else \"X\"\n    if winner(board) == other:\n        return -1\n    if not free(board):\n        return 0\n    if (board, me) not in memo:\n        memo[(board, me)] = max([-score(place(board, i, me), other) for i in free(board)])\n    return memo[(board, me)]\n\ndef best_move(board, me):\n    other = \"O\" if me == \"X\" else \"X\"\n    best, best_score = None, -2\n    for i in free(board):\n        s = -score(place(board, i, me), other)\n        if s > best_score:\n            best, best_score = i, s\n    return best\n\nprint(best_move(\"XX.OO....\", \"O\"))",
      "hints": [
       "Go through the free squares. The score of a move is `-score(place(board, i, me), other)`. Keep the square with the highest."
      ],
      "code": "def show(board):\n    for row in range(3):\n        print(board[row * 3:row * 3 + 3])\n\ndef free(board):\n    return [i for i in range(9) if board[i] == \".\"]\n\ndef place(board, i, mark):\n    return board[:i] + mark + board[i + 1:]\n\nlines = [(0, 1, 2), (3, 4, 5), (6, 7, 8), (0, 3, 6), (1, 4, 7), (2, 5, 8), (0, 4, 8), (2, 4, 6)]\n\ndef winner(board):\n    for a, b, c in lines:\n        if board[a] == board[b] == board[c] and board[a] != \".\":\n            return board[a]\n    return None\n\nmemo = {}\n\ndef score(board, me):\n    other = \"O\" if me == \"X\" else \"X\"\n    if winner(board) == other:\n        return -1\n    if not free(board):\n        return 0\n    if (board, me) not in memo:\n        memo[(board, me)] = max([-score(place(board, i, me), other) for i in free(board)])\n    return memo[(board, me)]\n\nprint(score(\"XX.OO....\", \"X\"))\nprint(score(\".\" * 9, \"X\"))\n"
     },
     {
      "kind": "code",
      "title": "Piece 5: play it",
      "id": "oxo-5",
      "text": "Now make it a game. You are X and go first. Show the board, ask for a square, and let the computer answer with `best_move`. If you type something that isn't a free square, ask again. `text.isdigit()` is True when a text has only digits, so it tells you if `int(text)` is safe.\n\nAt the end, show the board and print a line with `win`, `lose` or `draw` in it, as you see it: you win, you lose, or it's a draw. Then challenge your family.",
      "carry": true,
      "answers": [
       "0",
       "1",
       "2",
       "3",
       "4",
       "5",
       "6",
       "7",
       "8"
      ],
      "check": "W = [(0,1,2),(3,4,5),(6,7,8),(0,3,6),(1,4,7),(2,5,8),(0,4,8),(2,4,6)]\ndef won(b): return next((b[x] for x, y, z in W if b[x] == b[y] == b[z] != \".\"), None)\ndef game(moves, told):\n    r = run(*moves)\n    need(r.error is None, f\"I typed {told}, and it crashed. {r.error and (r.error['raw'] or r.error['help'])}\")\n    at = [i for i, l in enumerate(r.lines) if re.fullmatch(r\"[XO.|\\s+\\-\\[\\]',\\d]+\", l) and len(re.sub(r\"[^XO.]\", \"\", l)) == 3]\n    need(len(at) >= 6, \"Show the board before each of my turns, and at the end.\")\n    b = \"\".join(re.sub(r\"[^XO.]\", \"\", r.lines[i]) for i in at[-3:])\n    need(won(b) or \".\" not in b, f\"The last board you showed is {b[:3]} / {b[3:6]} / {b[6:]}, and that game isn't over. Show the board at the end too.\")\n    end = \" \".join(r.lines[at[-1] + 1:]).lower()\n    need(won(b) != \"X\", \"I won! The computer should always play the square that best_move gives.\")\n    real = {\"X\": \"win\", \"O\": \"lose\", None: \"draw\"}[won(b)]\n    said = {w for w, p in ((\"win\", r\"\\bwin\\b\"), (\"lose\", r\"\\b(lose|lost)\\b\"), (\"draw\", r\"\\bdraw\\b\")) if re.search(p, end)}\n    need(said == {real}, f\"The last board was {b[:3]} / {b[3:6]} / {b[6:]}. For me that's a {real}, so say {real} after the board. You said: {end or 'nothing'}\")\nbest = fn(\"best_move\")\ngame(\"hello 99 0 0 1 2 3 4 5 6 7 8\".split(), \"hello, 99, and then every number from 0 to 8\")\ngame(\"4 0 1 2 3 5 6 7 8\".split(), \"4, and then the other numbers\")\nb, mine = \".\" * 9, []\nwhile not won(b) and \".\" in b:\n    me = \"XO\"[b.count(\".\") % 2 == 0]\n    i = best(b, me); b = b[:i] + me + b[i+1:]\n    if me == \"X\": mine.append(str(i))\ngame(mine + list(\"012345678\"), \"the best moves I could find, so that it ends in a draw\")",
      "solution": "def show(board):\n    for row in range(3):\n        print(board[row * 3:row * 3 + 3])\n\ndef free(board):\n    return [i for i in range(9) if board[i] == \".\"]\n\ndef place(board, i, mark):\n    return board[:i] + mark + board[i + 1:]\n\nlines = [(0, 1, 2), (3, 4, 5), (6, 7, 8), (0, 3, 6), (1, 4, 7), (2, 5, 8), (0, 4, 8), (2, 4, 6)]\n\ndef winner(board):\n    for a, b, c in lines:\n        if board[a] == board[b] == board[c] and board[a] != \".\":\n            return board[a]\n    return None\n\nmemo = {}\n\ndef score(board, me):\n    other = \"O\" if me == \"X\" else \"X\"\n    if winner(board) == other:\n        return -1\n    if not free(board):\n        return 0\n    if (board, me) not in memo:\n        memo[(board, me)] = max([-score(place(board, i, me), other) for i in free(board)])\n    return memo[(board, me)]\n\ndef best_move(board, me):\n    other = \"O\" if me == \"X\" else \"X\"\n    best, best_score = None, -2\n    for i in free(board):\n        s = -score(place(board, i, me), other)\n        if s > best_score:\n            best, best_score = i, s\n    return best\n\nboard = \".\" * 9\nwhile winner(board) is None and free(board):\n    show(board)\n    text = input(\"Your square, 0 to 8: \")\n    while not (text.isdigit() and int(text) in free(board)):\n        text = input(\"That one isn't free. Try again: \")\n    board = place(board, int(text), \"X\")\n    if winner(board) is None and free(board):\n        board = place(board, best_move(board, \"O\"), \"O\")\n\nshow(board)\nif winner(board) == \"X\":\n    print(\"You win!\")\nelif winner(board) == \"O\":\n    print(\"You lose!\")\nelse:\n    print(\"It's a draw.\")",
      "hints": [
       "Loop `while winner(board) is None and free(board):`. In it: your turn, then the computer's turn, if the game isn't over yet.",
       "For your turn: ask until the answer is right. `text.isdigit() and int(text) in free(board)` checks both things."
      ],
      "code": "def show(board):\n    for row in range(3):\n        print(board[row * 3:row * 3 + 3])\n\ndef free(board):\n    return [i for i in range(9) if board[i] == \".\"]\n\ndef place(board, i, mark):\n    return board[:i] + mark + board[i + 1:]\n\nlines = [(0, 1, 2), (3, 4, 5), (6, 7, 8), (0, 3, 6), (1, 4, 7), (2, 5, 8), (0, 4, 8), (2, 4, 6)]\n\ndef winner(board):\n    for a, b, c in lines:\n        if board[a] == board[b] == board[c] and board[a] != \".\":\n            return board[a]\n    return None\n\nmemo = {}\n\ndef score(board, me):\n    other = \"O\" if me == \"X\" else \"X\"\n    if winner(board) == other:\n        return -1\n    if not free(board):\n        return 0\n    if (board, me) not in memo:\n        memo[(board, me)] = max([-score(place(board, i, me), other) for i in free(board)])\n    return memo[(board, me)]\n\ndef best_move(board, me):\n    other = \"O\" if me == \"X\" else \"X\"\n    best, best_score = None, -2\n    for i in free(board):\n        s = -score(place(board, i, me), other)\n        if s > best_score:\n            best, best_score = i, s\n    return best\n\nprint(best_move(\"XX.OO....\", \"O\"))\n"
     }
    ],
    "flow": [
     "L1",
     1,
     2,
     "L2",
     3,
     4,
     5
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "A board in nine letters",
      "text": "In this project you build a computer player that **can't be beaten**. It doesn't know any tricks. It looks at every way the game could go, right to the end, and picks the best.\n\nFirst, the board. One piece of text with 9 characters is enough: the first three are the top row. A dot is an empty square. Text can be a dictionary key, and that will be useful later.\n\nText can't be changed, so to make a move, build a **new** one: what's before the square, the new mark, and what's after it.\n\n**Do these topics first:** Recursion, Never solve it twice.",
      "walk": "board = \"X...O....\"\ni = 2\nnew = board[:i] + \"X\" + board[i + 1:]\nprint(new[0:3])\nprint(new[3:6])\nprint(new[6:9])",
      "short": "`board[:i] + mark + board[i + 1:]` is the board after the move. The old board is still there.",
      "trace": [
       [
        1,
        [
         [
          "board",
          "'X...O....'"
         ]
        ],
        "",
        "X in the top left corner, O in the middle."
       ],
       [
        2,
        [
         [
          "board",
          "'X...O....'"
         ],
         [
          "i",
          "2"
         ]
        ],
        "",
        "X wants the top right square. The squares are numbered 0 to 8."
       ],
       [
        3,
        [
         [
          "board",
          "'X...O....'"
         ],
         [
          "i",
          "2"
         ],
         [
          "new",
          "'X.X.O....'"
         ]
        ],
        "",
        "Everything before square 2, then X, then everything after it."
       ],
       [
        4,
        [
         [
          "board",
          "'X...O....'"
         ],
         [
          "i",
          "2"
         ],
         [
          "new",
          "'X.X.O....'"
         ]
        ],
        "X.X\n",
        "The top row."
       ],
       [
        5,
        [
         [
          "board",
          "'X...O....'"
         ],
         [
          "i",
          "2"
         ],
         [
          "new",
          "'X.X.O....'"
         ]
        ],
        ".O.\n",
        "The middle row."
       ],
       [
        6,
        [
         [
          "board",
          "'X...O....'"
         ],
         [
          "i",
          "2"
         ],
         [
          "new",
          "'X.X.O....'"
         ]
        ],
        "...\n",
        "The bottom row."
       ]
      ]
     },
     {
      "kind": "learn",
      "title": "Think like both players",
      "text": "How good is a board for the player whose turn it is? Give it a number: **1** if they can win, **0** if it will be a draw, **-1** if they'll lose.\n\nTry each move. After it, it's the **other** player's turn, so ask the same question for them. What's good for them is bad for you, so put a **minus** in front. Then take the best of all your moves. This is called minimax, and early chess computers used it.\n\nYou'll need to know who the other player is. An `if` in one line does it: `other = \"O\" if me == \"X\" else \"X\"`.\n\nTo see it work, here's a tiny game. There are some stones. You take 1 or 2. Whoever takes the last one wins.",
      "walk": "def score(stones):\n    if stones == 0:\n        return -1\n    results = []\n    for take in [1, 2]:\n        if take <= stones:\n            results.append(-score(stones - take))\n    return max(results)\n\nprint(score(2))",
      "short": "`score = the biggest of -score(board after my move)`. Game over is the easy case.",
      "trace": [
       [
        1,
        [],
        "",
        ""
       ],
       [
        10,
        [],
        "",
        "Two stones, and it's my turn."
       ],
       [
        2,
        [
         [
          "in",
          "score"
         ],
         [
          "stones",
          "2"
         ]
        ],
        "",
        "Nothing left? Then the other player took the last one."
       ],
       [
        4,
        [
         [
          "in",
          "score"
         ],
         [
          "stones",
          "2"
         ],
         [
          "results",
          "[]"
         ]
        ],
        "",
        "We'll collect how each move ends."
       ],
       [
        5,
        [
         [
          "in",
          "score"
         ],
         [
          "stones",
          "2"
         ],
         [
          "results",
          "[]"
         ],
         [
          "take",
          "1"
         ]
        ],
        "",
        "Try the next move."
       ],
       [
        6,
        [
         [
          "in",
          "score"
         ],
         [
          "stones",
          "2"
         ],
         [
          "results",
          "[]"
         ],
         [
          "take",
          "1"
         ]
        ],
        "",
        "Are there enough stones?"
       ],
       [
        7,
        [
         [
          "in",
          "score"
         ],
         [
          "stones",
          "2"
         ],
         [
          "results",
          "[]"
         ],
         [
          "take",
          "1"
         ]
        ],
        "",
        "How good is it for the **other** player? Turn the sign round."
       ],
       [
        2,
        [
         [
          "in",
          "score"
         ],
         [
          "stones",
          "1"
         ]
        ],
        "",
        "Nothing left? Then the other player took the last one."
       ],
       [
        4,
        [
         [
          "in",
          "score"
         ],
         [
          "stones",
          "1"
         ],
         [
          "results",
          "[]"
         ]
        ],
        "",
        "We'll collect how each move ends."
       ],
       [
        5,
        [
         [
          "in",
          "score"
         ],
         [
          "stones",
          "1"
         ],
         [
          "results",
          "[]"
         ],
         [
          "take",
          "1"
         ]
        ],
        "",
        "Try the next move."
       ],
       [
        6,
        [
         [
          "in",
          "score"
         ],
         [
          "stones",
          "1"
         ],
         [
          "results",
          "[]"
         ],
         [
          "take",
          "1"
         ]
        ],
        "",
        "Are there enough stones?"
       ],
       [
        7,
        [
         [
          "in",
          "score"
         ],
         [
          "stones",
          "1"
         ],
         [
          "results",
          "[]"
         ],
         [
          "take",
          "1"
         ]
        ],
        "",
        "How good is it for the **other** player? Turn the sign round."
       ],
       [
        2,
        [
         [
          "in",
          "score"
         ],
         [
          "stones",
          "0"
         ]
        ],
        "",
        "Nothing left? Then the other player took the last one."
       ],
       [
        3,
        [
         [
          "in",
          "score"
         ],
         [
          "stones",
          "0"
         ],
         [
          "gives back",
          "-1"
         ]
        ],
        "",
        "So the player whose turn it is has lost."
       ],
       [
        7,
        [
         [
          "in",
          "score"
         ],
         [
          "stones",
          "1"
         ],
         [
          "results",
          "[1]"
         ],
         [
          "take",
          "1"
         ]
        ],
        "",
        "Back on this line, now that the function has finished."
       ],
       [
        5,
        [
         [
          "in",
          "score"
         ],
         [
          "stones",
          "1"
         ],
         [
          "results",
          "[1]"
         ],
         [
          "take",
          "2"
         ]
        ],
        "",
        "Try the next move."
       ],
       [
        6,
        [
         [
          "in",
          "score"
         ],
         [
          "stones",
          "1"
         ],
         [
          "results",
          "[1]"
         ],
         [
          "take",
          "2"
         ]
        ],
        "",
        "Are there enough stones?"
       ],
       [
        5,
        [
         [
          "in",
          "score"
         ],
         [
          "stones",
          "1"
         ],
         [
          "results",
          "[1]"
         ],
         [
          "take",
          "2"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ],
       [
        8,
        [
         [
          "in",
          "score"
         ],
         [
          "stones",
          "1"
         ],
         [
          "results",
          "[1]"
         ],
         [
          "take",
          "2"
         ],
         [
          "gives back",
          "1"
         ]
        ],
        "",
        "We play our best move."
       ],
       [
        7,
        [
         [
          "in",
          "score"
         ],
         [
          "stones",
          "2"
         ],
         [
          "results",
          "[-1]"
         ],
         [
          "take",
          "1"
         ]
        ],
        "",
        "Back on this line, now that the function has finished."
       ],
       [
        5,
        [
         [
          "in",
          "score"
         ],
         [
          "stones",
          "2"
         ],
         [
          "results",
          "[-1]"
         ],
         [
          "take",
          "2"
         ]
        ],
        "",
        "Try the next move."
       ],
       [
        6,
        [
         [
          "in",
          "score"
         ],
         [
          "stones",
          "2"
         ],
         [
          "results",
          "[-1]"
         ],
         [
          "take",
          "2"
         ]
        ],
        "",
        "Are there enough stones?"
       ],
       [
        7,
        [
         [
          "in",
          "score"
         ],
         [
          "stones",
          "2"
         ],
         [
          "results",
          "[-1]"
         ],
         [
          "take",
          "2"
         ]
        ],
        "",
        "How good is it for the **other** player? Turn the sign round."
       ],
       [
        2,
        [
         [
          "in",
          "score"
         ],
         [
          "stones",
          "0"
         ]
        ],
        "",
        "Nothing left? Then the other player took the last one."
       ],
       [
        3,
        [
         [
          "in",
          "score"
         ],
         [
          "stones",
          "0"
         ],
         [
          "gives back",
          "-1"
         ]
        ],
        "",
        "So the player whose turn it is has lost."
       ],
       [
        7,
        [
         [
          "in",
          "score"
         ],
         [
          "stones",
          "2"
         ],
         [
          "results",
          "[-1, 1]"
         ],
         [
          "take",
          "2"
         ]
        ],
        "",
        "Back on this line, now that the function has finished."
       ],
       [
        5,
        [
         [
          "in",
          "score"
         ],
         [
          "stones",
          "2"
         ],
         [
          "results",
          "[-1, 1]"
         ],
         [
          "take",
          "2"
         ]
        ],
        "",
        "Nothing left, so this loop ends."
       ],
       [
        8,
        [
         [
          "in",
          "score"
         ],
         [
          "stones",
          "2"
         ],
         [
          "results",
          "[-1, 1]"
         ],
         [
          "take",
          "2"
         ],
         [
          "gives back",
          "1"
         ]
        ],
        "",
        "We play our best move."
       ],
       [
        10,
        [],
        "1\n",
        "I can win: take both."
       ]
      ]
     }
    ]
   }
  ]
 }
];
