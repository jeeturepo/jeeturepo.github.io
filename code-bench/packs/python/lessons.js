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
      "text": "A variable is a name stuck on a value. Use the name and Python swaps in the value.\n\nRun it, then change `speed` to 80. Notice that you only have to change it in one place.\n\nTo change a variable using its old value, write `speed = speed + 10`. The short way is `speed += 10`. There's `-=`, `*=` and `/=` too.",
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
      "solution": "left = 30\nright = 70\n\nleft, right = right, left\n\nprint(left, right)",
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
      "text": "`range(5)` gives 0, 1, 2, 3, 4. It starts at 0 and stops **before** 5.\n\nRun it. Then try `range(2, 8)` and `range(10, 0, -1)`.",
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
      "kind": "code",
      "title": "Add as you go",
      "id": "for-3",
      "text": "To add things up, start a variable at 0 before the loop and add to it inside.\n\nMake `total` the sum of every number from 1 to 100, then print it.",
      "code": "total = 0\nfor n in range(1, 10):\n    total = n\nprint(total)\n",
      "check": "need(ns.get(\"total\") == 5050, f\"The answer is not {ns.get('total')} yet. Check that you add to total and that the loop reaches 100.\")\nneed(has(\"For\", \"While\"), \"Use a loop.\")\nneed(5050 in numbers(out), \"Print total too.\")",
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
      "text": "Write a function `turns(distance, wheel)` that **returns** how many wheel turns are needed to go `distance` cm if one turn covers `wheel` cm.",
      "code": "def turns(distance, wheel):\n    pass\n\nprint(turns(150, 20))\n",
      "check": "f = fn(\"turns\")\nneed(call(f, 150, 20) is not None, \"Your function gives back None. Use return, not print.\")\nneed(call(f, 150, 20) == 7.5, f\"turns(150, 20) should be 7.5, not {call(f, 150, 20)}.\")\nneed(call(f, 90, 30) == 3, \"turns(90, 30) should be 3.\")",
      "solution": "def turns(distance, wheel):\n    return distance / wheel\n\nprint(turns(150, 20))",
      "hints": [
       "`pass` means \"nothing here yet\". Replace it."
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
       "`\" \".join([\"beep\"] * times)` works. So does a loop with `end=\" \"`."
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
      "text": "A list keeps things in order. Count from 0, so `readings[0]` is the first. `readings[-1]` is the last.\n\nRun it, then use `readings.append(50)` to add a reading before the prints.",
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
      "kind": "code",
      "title": "Final challenge: smooth sensor",
      "id": "lists-5",
      "text": "Sensors wobble. Averaging the latest few readings makes them steady.\n\nWrite `smooth(readings)` that returns the average of the **last 3** readings. If there are fewer than 3, average what you have. If the list is empty, return 0.",
      "code": "def smooth(readings):\n    return 0\n\nprint(smooth([10, 50, 20, 30, 40]))\n",
      "check": "f = fn(\"smooth\")\nneed(call(f, [10, 50, 20, 30, 40]) == 30, f\"The last three are 20, 30, 40, so I want 30. I got {call(f, [10,50,20,30,40])}.\")\nneed(call(f, [10, 20]) == 15, \"For [10, 20] I want 15.\")\nneed(call(f, []) == 0, \"For an empty list I want 0.\")",
      "solution": "def smooth(readings):\n    last = readings[-3:]\n    if not last:\n        return 0\n    return sum(last) / len(last)\n\nprint(smooth([10, 50, 20, 30, 40]))",
      "hints": [
       "`readings[-3:]` is the last three, or fewer if there aren't three.",
       "Average is `sum(last) / len(last)`. What if `len(last)` is 0?"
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
      "text": "Text works like a list of letters. `[start:stop]` cuts out a piece, and `[::-1]` runs backwards.\n\nRun it and try your own name.",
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
      "solution": "def podium(names, times):\n    pairs = sorted(zip(times, names))\n    return [name for time, name in pairs[:3]]\n\nprint(podium([\"Ash\", \"Bit\", \"Cog\", \"Dot\"], [9.1, 7.4, 8.8, 7.9]))",
      "hints": [
       "`zip(times, names)` makes pairs. Sorting pairs sorts by the first thing in each.",
       "Then take the first 3 and pull out just the names."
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
       "Pick one at a time with `random.choice()` and add it to the result."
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
  "blurb": "Drive a robot on screen with real Python. The same ideas work on your real ones.",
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
      "text": "Put the lines in order so the robot drives round three sides of the block and picks up all three bolts. One line is not needed.",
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
       "Keep a counter that goes up whenever you call `forward(1)`. Or write a `step()` function that does both."
      ],
      "code": "import robot\n\ndef right_is_open():\n    robot.right()\n    is_open = robot.distance() > 0\n    robot.left()\n    return is_open\n\nwhile not robot.at_goal():\n    if right_is_open():\n        robot.right()\n        robot.forward(1)\n    elif robot.distance() > 0:\n        robot.forward(1)\n    else:\n        robot.left()\n"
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
      "text": "A tree is a branch with two smaller trees on the end. So the function `tree` calls itself. This is called **recursion**. The `if` at the top stops it going on for ever.\n\nRun it, then change the angle or the 0.7.",
      "code": "import turtle\n\nt = turtle.Turtle()\nt.left(90)\nt.penup()\nt.back(130)\nt.pendown()\n\ndef tree(length):\n    if length < 8:\n        return\n    t.pensize(length / 10)\n    t.color(\"brown\" if length > 20 else \"green\")\n    t.forward(length)\n    t.left(28)\n    tree(length * 0.7)\n    t.right(56)\n    tree(length * 0.7)\n    t.left(28)\n    t.penup()\n    t.back(length)\n    t.pendown()\n\ntree(80)\n"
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
    ]
   }
  ]
 },
 {
  "id": "bigger",
  "title": "Bigger programs",
  "blurb": "How to keep a program tidy when it grows past one screen.",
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
      "text": "Pros write little tests that check their code. `assert` does nothing if something is true and stops the program if it isn't.\n\nSomeone wrote the tests. Write `to_power(percent)` so they all pass: 0 to 100 percent becomes 0 to 255, as a whole number, and anything outside is pulled back into range.",
      "code": "def to_power(percent):\n    return percent\n\nassert to_power(0) == 0\nassert to_power(100) == 255\nassert to_power(50) == 127\nassert to_power(150) == 255\nassert to_power(-20) == 0\nprint(\"All tests passed\")\n",
      "check": "f = fn(\"to_power\")\nfor p, want in [(0,0),(100,255),(50,127),(150,255),(-20,0),(20,51)]:\n    need(call(f, p) == want, f\"to_power({p}) should be {want}.\")\nneed(\"All tests passed\" in out, \"Keep the tests in and let them pass.\")",
      "solution": "def to_power(percent):\n    percent = max(0, min(100, percent))\n    return int(percent * 255 / 100)\n\nassert to_power(0) == 0\nassert to_power(100) == 255\nassert to_power(50) == 127\nassert to_power(150) == 255\nassert to_power(-20) == 0\nprint(\"All tests passed\")",
      "hints": [
       "Pull it into range first with `max(0, min(100, percent))`, or use two ifs.",
       "Then `int(percent * 255 / 100)`."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: rescue this script",
      "id": "tidy-5",
      "text": "This program works but it's a mess. Rewrite it with:\n\n- `average(numbers)` that returns the average\n- `report(name, numbers)` that prints one line\n- a dictionary called `sensors` and a loop\n\nThe output must not change.",
      "code": "a = [10, 20, 30]\nt = 0\nfor x in a:\n    t = t + x\nprint(\"left: \" + str(t / len(a)))\nb = [40, 60]\nt = 0\nfor x in b:\n    t = t + x\nprint(\"right: \" + str(t / len(b)))\nc = [5, 5, 5, 9]\nt = 0\nfor x in c:\n    t = t + x\nprint(\"front: \" + str(t / len(c)))\n",
      "check": "need(lines == [\"left: 20.0\", \"right: 50.0\", \"front: 6.0\"], \"The output should be the same three lines.\")\nneed(call(fn(\"average\"), [1, 2]) == 1.5, \"average([1, 2]) should return 1.5.\")\nneed(shown(fn(\"report\"), \"x\", [4, 6]).strip() == \"x: 5.0\", 'report(\"x\", [4, 6]) should print x: 5.0')\nneed(isinstance(ns.get(\"sensors\"), dict) and len(ns[\"sensors\"]) == 3, \"Put the three sensors in a dictionary called sensors.\")",
      "solution": "sensors = {\n    \"left\": [10, 20, 30],\n    \"right\": [40, 60],\n    \"front\": [5, 5, 5, 9],\n}\n\ndef average(numbers):\n    return sum(numbers) / len(numbers)\n\ndef report(name, numbers):\n    print(f\"{name}: {average(numbers)}\")\n\nfor name, numbers in sensors.items():\n    report(name, numbers)",
      "hints": [
       "`sensors = {\"left\": [10, 20, 30], ...}`",
       "`for name, numbers in sensors.items():` then call `report`."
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
      "solution": "class Robot:\n    def __init__(self, name, battery):\n        self.name = name\n        self.battery = battery\n\n    def charge(self, amount):\n        self.battery = min(100, self.battery + amount)\n\nbot = Robot(\"Ash\", 70)\nbot.charge(20)\nprint(bot.battery)",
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
      "solution": "class Motor:\n    def __init__(self, name):\n        self.name = name\n        self.power = 0\n\n    def set(self, power):\n        self.power = max(-100, min(100, power))\n\n    def stop(self):\n        self.power = 0\n\n    def status(self):\n        return f\"{self.name}: {self.power}\"\n\nm = Motor(\"left\")\nm.set(40)\nprint(m.status())",
      "hints": [
       "Remember `self` in every method, and in front of every stored value.",
       "You wrote `clamp` in Functions. The same idea works in `set`."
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
      "code": "state = \"off\"\nfor button in \"ppp\":\n    if state == \"off\":\n        state = \"slow\"\n    elif state == \"slow\":\n        state = \"fast\"\n    else:\n        state = \"off\"\nprint(state)\n",
      "options": [
       "slow",
       "fast",
       "off",
       "ppp"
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
      "code": "questions = [\n    {\"q\": \"How many legs does a spider have? \", \"a\": \"8\"},\n    {\"q\": \"What does // do? \", \"a\": \"divides\"},\n]\nscore = 0\n",
      "check": "qs = ns.get(\"questions\")\nr = run(*[q[\"a\"] for q in qs])\nneed(f\"{len(qs)}/{len(qs)}\" in r.out, f\"With every answer right, I want Score: {len(qs)}/{len(qs)} at the end.\")\nr = run(*[\"zzz\" for q in qs])\nneed(f\"0/{len(qs)}\" in r.out, f\"With every answer wrong, I want Score: 0/{len(qs)}.\")",
      "solution": "questions = [\n    {\"q\": \"How many legs does a spider have? \", \"a\": \"8\"},\n    {\"q\": \"What does // do? \", \"a\": \"divides\"},\n]\nscore = 0\n\nfor item in questions:\n    answer = input(item[\"q\"])\n    if answer == item[\"a\"]:\n        score += 1\n\nprint(f\"Score: {score}/{len(questions)}\")",
      "hints": [
       "`for item in questions:` then `input(item[\"q\"])`."
      ]
     },
     {
      "kind": "code",
      "title": "Piece 2: be kind",
      "id": "quiz-2",
      "text": "People type `Divides ` or `DIVIDES`. Accept answers whatever the capitals, and ignore spaces at the ends. When an answer is wrong, show the right one.",
      "carry": true,
      "check": "qs = ns.get(\"questions\")\nr = run(*[\"  \" + q[\"a\"].upper() + \" \" for q in qs])\nneed(f\"{len(qs)}/{len(qs)}\" in r.out, \"I added spaces and capitals to the right answers and they were marked wrong.\")\nr = run_src(src.replace(\"input(\", \"(lambda p: 'zzz')(\"))\nneed(all(q[\"a\"].lower() in r.out.lower() for q in qs), \"When I get one wrong, show me the right answer.\")",
      "solution": "questions = [\n    {\"q\": \"How many legs does a spider have? \", \"a\": \"8\"},\n    {\"q\": \"What does // do? \", \"a\": \"divides\"},\n]\nscore = 0\n\nfor item in questions:\n    answer = input(item[\"q\"])\n    if answer.strip().lower() == item[\"a\"].lower():\n        score += 1\n        print(\"Yes!\")\n    else:\n        print(\"No, it was\", item[\"a\"])\n\nprint(f\"Score: {score}/{len(questions)}\")",
      "hints": [
       "`.strip()` removes spaces at the ends. `.lower()` makes small letters. Do it to both sides."
      ],
      "code": "questions = [\n    {\"q\": \"How many legs does a spider have? \", \"a\": \"8\"},\n    {\"q\": \"What does // do? \", \"a\": \"divides\"},\n]\nscore = 0\n\nfor item in questions:\n    answer = input(item[\"q\"])\n    if answer == item[\"a\"]:\n        score += 1\n\nprint(f\"Score: {score}/{len(questions)}\")\n"
     },
     {
      "kind": "code",
      "title": "Piece 3: shuffle and repeat",
      "id": "quiz-3",
      "text": "Ask the questions in a random order. When the round is over, ask `Again? ` and start a new round if they type `y`.",
      "carry": true,
      "check": "qs = ns.get(\"questions\")\nn = len(qs)\nr = run(*([\"zzz\"] * n + [\"y\"] + [\"zzz\"] * n + [\"n\"]))\nneed(r.error is None, \"I played a round, typed y, played again, then typed n. It crashed or didn't stop.\")\nneed(r.out.count(f\"0/{n}\") == 2, f\"I want the score after each round, starting again from 0. After two rounds I looked for 0/{n} twice.\")\nneed(calls(\"shuffle\", \"sample\", \"choice\", \"randint\", \"randrange\", \"random\"), \"Shuffle the questions with random.shuffle(questions).\")",
      "solution": "import random\n\nquestions = [\n    {\"q\": \"How many legs does a spider have? \", \"a\": \"8\"},\n    {\"q\": \"What does // do? \", \"a\": \"divides\"},\n]\n\ndef play():\n    score = 0\n    random.shuffle(questions)\n    for item in questions:\n        answer = input(item[\"q\"])\n        if answer.strip().lower() == item[\"a\"].lower():\n            score += 1\n            print(\"Yes!\")\n        else:\n            print(\"No, it was\", item[\"a\"])\n    print(f\"Score: {score}/{len(questions)}\")\n\nwhile True:\n    play()\n    if input(\"Again? \") != \"y\":\n        break",
      "hints": [
       "Put one round in a function called `play()`.",
       "Then loop: play, ask, and `break` unless the answer is `y`."
      ],
      "code": "questions = [\n    {\"q\": \"How many legs does a spider have? \", \"a\": \"8\"},\n    {\"q\": \"What does // do? \", \"a\": \"divides\"},\n]\nscore = 0\n\nfor item in questions:\n    answer = input(item[\"q\"])\n    if answer.strip().lower() == item[\"a\"].lower():\n        score += 1\n        print(\"Yes!\")\n    else:\n        print(\"No, it was\", item[\"a\"])\n\nprint(f\"Score: {score}/{len(questions)}\")\n"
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
      "text": "The whole world is one dictionary. Each room has a description and its exits.\n\nRun it and walk around. Type `north` or `south`. Then add a third room of your own, with a way in and a way back.",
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
      "solution": "rooms = {\n    \"workshop\": {\"text\": \"Tools hang on every wall.\", \"exits\": {\"north\": \"yard\"}, \"items\": [\"battery\"]},\n    \"yard\": {\"text\": \"A broken robot sits in the rain.\", \"exits\": {\"south\": \"workshop\", \"east\": \"tower\"}, \"items\": []},\n    \"tower\": {\"text\": \"A radio crackles.\", \"exits\": {\"west\": \"yard\"}, \"items\": [\"wrench\"]},\n}\n\nbag = []\nhere = \"workshop\"\nwhile True:\n    room = rooms[here]\n    print(f\"\\nYou are in the {here}. {room['text']}\")\n    print(\"Exits:\", \", \".join(room[\"exits\"]))\n    print(\"You see:\", \", \".join(room[\"items\"]) or \"nothing useful\")\n    move = input(\"> \")\n    if move == \"quit\":\n        break\n    if move.startswith(\"take \"):\n        item = move[5:]\n        if item in room[\"items\"]:\n            room[\"items\"].remove(item)\n            bag.append(item)\n            print(\"Taken.\")\n        else:\n            print(\"There isn't one here.\")\n    elif move in room[\"exits\"]:\n        here = room[\"exits\"][move]\n    else:\n        print(\"You can't do that.\")",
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
      "solution": "goal_item = \"battery\"\ngoal_room = \"yard\"\n\nrooms = {\n    \"workshop\": {\"text\": \"Tools hang on every wall.\", \"exits\": {\"north\": \"yard\"}, \"items\": [\"battery\"]},\n    \"yard\": {\"text\": \"A broken robot sits in the rain.\", \"exits\": {\"south\": \"workshop\", \"east\": \"tower\"}, \"items\": []},\n    \"tower\": {\"text\": \"A radio crackles.\", \"exits\": {\"west\": \"yard\"}, \"items\": [\"wrench\"]},\n}\n\nbag = []\nhere = \"workshop\"\nwhile True:\n    if here == goal_room and goal_item in bag:\n        print(\"The robot blinks and stands up. You win!\")\n        break\n    room = rooms[here]\n    print(f\"\\nYou are in the {here}. {room['text']}\")\n    print(\"Exits:\", \", \".join(room[\"exits\"]))\n    print(\"You see:\", \", \".join(room[\"items\"]) or \"nothing useful\")\n    move = input(\"> \")\n    if move == \"quit\":\n        break\n    if move.startswith(\"take \"):\n        item = move[5:]\n        if item in room[\"items\"]:\n            room[\"items\"].remove(item)\n            bag.append(item)\n            print(\"Taken.\")\n        else:\n            print(\"There isn't one here.\")\n    elif move in room[\"exits\"]:\n        here = room[\"exits\"][move]\n    else:\n        print(\"You can't do that.\")",
      "hints": [
       "Check at the top of the loop: `if here == goal_room and goal_item in bag:`"
      ],
      "code": "rooms = {\n    \"workshop\": {\"text\": \"Tools hang on every wall.\", \"exits\": {\"north\": \"yard\"}, \"items\": [\"battery\"]},\n    \"yard\": {\"text\": \"A broken robot sits in the rain.\", \"exits\": {\"south\": \"workshop\", \"east\": \"tower\"}, \"items\": []},\n    \"tower\": {\"text\": \"A radio crackles.\", \"exits\": {\"west\": \"yard\"}, \"items\": [\"wrench\"]},\n}\n\nbag = []\nhere = \"workshop\"\nwhile True:\n    room = rooms[here]\n    print(f\"\\nYou are in the {here}. {room['text']}\")\n    print(\"Exits:\", \", \".join(room[\"exits\"]))\n    print(\"You see:\", \", \".join(room[\"items\"]) or \"nothing useful\")\n    move = input(\"> \")\n    if move == \"quit\":\n        break\n    if move.startswith(\"take \"):\n        item = move[5:]\n        if item in room[\"items\"]:\n            room[\"items\"].remove(item)\n            bag.append(item)\n            print(\"Taken.\")\n        else:\n            print(\"There isn't one here.\")\n    elif move in room[\"exits\"]:\n        here = room[\"exits\"][move]\n    else:\n        print(\"You can't do that.\")\n"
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
      "solution": "import robot\n\ndef do(command):\n    if command == \"l\":\n        robot.left()\n    elif command == \"r\":\n        robot.right()\n    elif command == \"p\":\n        robot.pick_up()\n    elif command.startswith(\"f\"):\n        try:\n            steps = int(command[1:])\n            robot.forward(min(steps, robot.distance()))\n        except ValueError:\n            print(\"?\")\n    else:\n        print(\"?\")\n\nwhile True:\n    command = input(\"> \")\n    if command == \"stop\":\n        break\n    do(command)",
      "hints": [
       "`min(steps, robot.distance())` never goes too far.",
       "`try` the `int(...)`, and print `?` in `except ValueError`. Don't forget an `else` for unknown letters."
      ],
      "code": "import robot\n\ndef do(command):\n    if command == \"l\":\n        robot.left()\n    elif command == \"r\":\n        robot.right()\n    elif command == \"p\":\n        robot.pick_up()\n    elif command[0] == \"f\":\n        robot.forward(int(command[1:]))\n\ndef run(program):\n    for command in program.split():\n        do(command)\n\nrun(\"f3 p f1 r f2 r f4 l f2 l f4\")\n"
     }
    ]
   }
  ]
 }
];
