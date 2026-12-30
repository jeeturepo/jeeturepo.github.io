// Made by build.py from packs/c/content. Edit those, not this.
(window.LESSONS ??= {})["c"] = [
 {
  "id": "basics",
  "title": "From Python to C",
  "blurb": "The ideas you know, written the C way. C is what most robot boards run.",
  "topics": [
   {
    "id": "hello",
    "title": "Print",
    "glyph": "printf()",
    "blurb": "The shape of a C program",
    "steps": [
     {
      "kind": "code",
      "title": "Say something in C",
      "id": "hello-1",
      "text": "Everything you print goes in `printf`. The `\\n` means \"new line\". Python adds that for you. C doesn't.\n\nA note starts with `//`.\n\nPress **Run**. Then change the words, and see what happens if you take out a `\\n`.",
      "code": "#include <stdio.h>\n\nint main(void) {\n    // This is a note. C skips it.\n    printf(\"Hello, workshop!\\n\");\n    printf(\"This is C.\\n\");\n    return 0;\n}\n"
     },
     {
      "kind": "code",
      "title": "Fix the missing pieces",
      "id": "hello-2",
      "text": "This program has **two** mistakes, so it won't start. Run it, read the message, fix one, and run it again.\n\nIt should print `Motors on` and then `Lights on`.",
      "code": "#include <stdio.h>\n\nint main(void) {\n    printf(\"Motors on\\n\")\n    printf(\"Lights on\\n);\n    return 0;\n}\n",
      "check": "need(lines[0] === \"Motors on\" && lines[1] === \"Lights on\" && lines.length === 2, `I want Motors on, then Lights on. You printed: ${out.trim()}`);",
      "solution": "#include <stdio.h>\n\nint main(void) {\n    printf(\"Motors on\\n\");\n    printf(\"Lights on\\n\");\n    return 0;\n}",
      "hints": [
       "What goes at the end of every statement?",
       "Text needs a quote at both ends. Look at the second `printf`."
      ]
     },
     {
      "kind": "predict",
      "title": "Where does the line end?",
      "id": "hello-3",
      "text": "",
      "code": "#include <stdio.h>\n\nint main(void) {\n    printf(\"a\\n\");\n    printf(\"b\");\n    printf(\"c\\n\");\n    return 0;\n}\n",
      "options": [
       "abc",
       "a b c",
       "a bc",
       "Error"
      ],
      "why": "There's a `\\n` after `a`, so `b` starts a new line. There's none after `b`, so `c` lands right next to it.",
      "answer": 2
     },
     {
      "kind": "code",
      "title": "Final challenge: draw with letters",
      "id": "hello-4",
      "text": "Print this robot face. It has to match exactly, spaces included.\n\n`[=====]`\n`| o o |`\n`|  -  |`\n`[=====]`",
      "code": "#include <stdio.h>\n\nint main(void) {\n    printf(\"[=====]\\n\");\n    return 0;\n}\n",
      "check": "const want = [\"[=====]\", \"| o o |\", \"|  -  |\", \"[=====]\"];\nneed(lines.length === 4, `The face has 4 lines. You printed ${lines.length}.`);\nwant.forEach((w, i) => need(lines[i] === w, `Line ${i + 1} should be ${w} but you have ${lines[i]}`));",
      "solution": "#include <stdio.h>\n\nint main(void) {\n    printf(\"[=====]\\n\");\n    printf(\"| o o |\\n\");\n    printf(\"|  -  |\\n\");\n    printf(\"[=====]\\n\");\n    return 0;\n}",
      "hints": [
       "Use one `printf` for each line of the face, with `\\n` at the end of each."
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
     "code": "#include <stdio.h>\n\nint main(void) {\n    printf(\"Go \");\n    printf(\"robot\\n\");\n    return 0;\n}\n",
     "options": [
      "Go",
      "Go robot",
      "Go \\n robot",
      "Error"
     ],
     "why": "`printf` doesn't start a new line by itself. Only `\\n` does that, so both words land on one line.",
     "answer": 1
    },
    "learn": [
     {
      "kind": "learn",
      "title": "The shape of a C program",
      "text": "You already know Python, so why learn C? Many robot boards are far too small to run normal Python. C is turned into the chip's own language before it starts, so it's small and very fast. Python itself is written in C!\n\nThe price is a bit more typing. In Python you can write one line and run it. C needs a little frame around your code.\n\n`#include <stdio.h>` brings in the tools for printing. `int main(void) { }` is where every C program starts. Your code goes between the curly brackets `{ }`.\n\nPython's `print` starts a new line every time. `printf` doesn't. You ask for it with `\\n`. Leave it out, and the next thing you print carries on in the same line.\n\nTwo more differences. Every statement ends with a semicolon `;`. And C doesn't care about spaces at the start of a line, because the curly brackets show what's inside. We still indent, so people can read it.\n\nTurning your code into the chip's language is called **compiling**. The whole program is done first, before it starts. So if there's one mistake, nothing runs at all.\n\n**When you'd use it:** C is a good choice for robot boards, for parts of games that must be fast, and for the insides of phones and computers.\n\n**When not to bother:** For a quick sum or a small helper program, Python needs less typing.",
      "walk": "#include <stdio.h>\n\nint main(void) {\n    printf(\"Hello\\n\");\n    printf(\"robot\\n\");\n    return 0;\n}",
      "short": "Code lives inside `main`, between `{ }`. Each statement ends with `;`. `\\n` starts a new line.",
      "trace": [
       [
        3,
        [],
        "",
        "The program starts at main."
       ],
       [
        4,
        [],
        "Hello\n",
        "Print Hello. The \\n at the end starts a new line."
       ],
       [
        5,
        [],
        "robot\n",
        "Print the next line."
       ],
       [
        6,
        [],
        "",
        "Return 0 means everything went well."
       ]
      ],
      "ask": [
       "print something",
       "hello world",
       "what is main",
       "what does #include do",
       "why do I need a semicolon",
       "what does \\n do",
       "new line",
       "comment"
      ]
     }
    ]
   },
   {
    "id": "vars",
    "title": "Variables",
    "glyph": "int speed = 5;",
    "blurb": "Every variable has a type",
    "steps": [
     {
      "kind": "code",
      "title": "Make some boxes",
      "id": "vars-1",
      "text": "Run this. Then add a `double` called `weight`, and print it with `%.1f`.",
      "code": "#include <stdio.h>\n\nint main(void) {\n    int wheels = 4;\n    double volts = 7.4;\n    char grade = 'A';\n    printf(\"Wheels: %d\\n\", wheels);\n    printf(\"Battery: %.1f volts\\n\", volts);\n    printf(\"Grade: %c\\n\", grade);\n    return 0;\n}\n"
     },
     {
      "kind": "predict",
      "title": "The box decides",
      "id": "vars-2",
      "text": "",
      "code": "#include <stdio.h>\n\nint main(void) {\n    int n = 5;\n    n = n + 1;\n    n = n * 2;\n    printf(\"%d\\n\", n);\n    return 0;\n}\n",
      "options": [
       "7",
       "10",
       "12",
       "11"
      ],
      "why": "5, then 6, then 12. Changing a variable works just like in Python. Only the first line needs the type.",
      "answer": 2
     },
     {
      "kind": "code",
      "title": "Wrong gap",
      "id": "vars-3",
      "text": "The robot weighs 2.75 kg, but this won't compile. The gap doesn't match the value. Fix it so it prints `Weight: 2.75 kg`.",
      "code": "#include <stdio.h>\n\nint main(void) {\n    double weight = 2.75;\n    printf(\"Weight: %d kg\\n\", weight);\n    return 0;\n}\n",
      "check": "need(lines[0] === \"Weight: 2.75 kg\", `I want Weight: 2.75 kg. You printed: ${out.trim()}`);\nneed(/\\b(double|float)\\s+weight\\b/.test(bare), \"Keep weight as a double and fix the gap instead.\");",
      "solution": "#include <stdio.h>\n\nint main(void) {\n    double weight = 2.75;\n    printf(\"Weight: %.2f kg\\n\", weight);\n    return 0;\n}",
      "hints": [
       "`%d` is for whole numbers. Which one is for decimals?",
       "`%.2f` shows two digits after the dot."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: battery log",
      "id": "vars-4",
      "text": "A battery starts at 100. It loses 15, then loses 20, then gains 5 from charging.\n\nUse **one** int called `battery`. Update it three times and print it after each change. You should see 85, 65, 70. It has to work if someone changes the starting number.",
      "code": "#include <stdio.h>\n\nint main(void) {\n    int battery = 100;\n\n    return 0;\n}\n",
      "check": "const last = r => r.lines.map(l => numbers(l).at(-1)).join(\" \");\nneed(last(run()) === \"85 65 70\", `I want three lines ending in 85, 65 and 70. You printed: ${out.trim() || \"nothing\"}`);\nneed(last(withValues({battery: 60})) === \"45 25 30\", \"When I changed the start to 60, I wanted 45, 25 and 30. Update battery using its old value.\");",
      "solution": "#include <stdio.h>\n\nint main(void) {\n    int battery = 100;\n    battery -= 15;\n    printf(\"%d\\n\", battery);\n    battery -= 20;\n    printf(\"%d\\n\", battery);\n    battery += 5;\n    printf(\"%d\\n\", battery);\n    return 0;\n}",
      "hints": [
       "`battery = battery - 15;` takes 15 away. The short way is `battery -= 15;`.",
       "Print it with `printf(\"%d\\n\", battery);` after each change."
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
     "code": "#include <stdio.h>\n\nint main(void) {\n    int a = 7;\n    double b = 2.5;\n    printf(\"%d %.1f\\n\", a, b);\n    return 0;\n}\n",
     "options": [
      "%d %.1f",
      "7 2.5",
      "a b",
      "7.0 2"
     ],
     "why": "`%d` is a gap for an int and `%.1f` is a gap for a double with one digit after the dot. The values fill the gaps in order.",
     "answer": 1
    },
    "learn": [
     {
      "kind": "learn",
      "title": "Types: what kind of box?",
      "text": "A program has to remember things: a speed, a battery level, a gear. Python makes boxes that can hold anything, and that takes a lot of memory. A classic Arduino Uno has room for only about 2,000 letters in total. So in C you choose the kind of box first, just big enough, and it never changes.\n\n- `int` holds a whole number, like `5`\n- `double` holds a decimal number, like `2.5`\n- `char` holds one character, like `'A'`\n\nYou write the type once, when you make the variable. After that you just use the name.\n\nIt also catches mistakes. If you put text into a speed by accident, C tells you before the robot moves.\n\n**When you'd use it:** Pick `int` for things you **count**, like laps or bolts. Pick `double` for things you **measure**, like volts or centimetres. Pick `char` for one letter, like a gear or a key somebody pressed.\n\n**When not to bother:** Don't use `double` for counting \"to be safe\". Sums with decimals like 0.1 can be off by a tiny bit, and there's no such thing as 2.5 laps.",
      "walk": "#include <stdio.h>\n\nint main(void) {\n    int speed = 50;\n    double volts = 7.4;\n    char gear = 'B';\n    speed = speed + 10;\n    printf(\"%d\\n\", speed);\n    return 0;\n}",
      "short": "Say the type once, when you make the variable: `int` for whole numbers, `double` for decimals, `char` for one character.",
      "deeper": {
       "title": "What happens when a number is too big for its box?",
       "text": "It goes round, like the counter in an old car that jumps from 99999 to 00000.\n\nThe smallest box in C is a `char`. It has 8 tiny switches, called **bits**, and each is on or off. That gives 256 different patterns. An `unsigned char` uses them for 0 to 255. (**Unsigned** means \"no minus numbers\".) Add 1 to 255 and all the switches go back to off. That's 0.\n\nIt happened in the game Pac-Man. The level was kept in a box like this, and nobody expected people to get that far. At level 256, half the screen turns into a mess.\n\n**What can go wrong:** while the program runs, C doesn't tell you. (If you write a number that's too big straight into the box, like `level = 260`, it can warn you before the start.) And with a normal `int`, which has room for about 2 billion here but only 32,767 on an Arduino Uno, going over the top isn't allowed at all: C makes no promise about what happens then. So think first about how big a number may get.\n\n**Find out:** start `level` at 250 and change `+ 1` to `+ 10`. What comes after 250? Work it out first. Then start at 0 and take 1 away each time. (The `for` line repeats the part in braces 6 times.)\n\n**Look up next:** integer overflow.",
       "code": "#include <stdio.h>\n\nint main(void) {\n    unsigned char level = 253;\n    for (int i = 0; i < 6; i++) {\n        printf(\"%d\\n\", level);\n        level = level + 1;\n    }\n    return 0;\n}\n"
      },
      "trace": [
       [
        4,
        [
         [
          "speed",
          "50"
         ]
        ],
        "",
        "Make an int box called speed and put 50 in it."
       ],
       [
        5,
        [
         [
          "speed",
          "50"
         ],
         [
          "volts",
          "7.4"
         ]
        ],
        "",
        "Make a double box for a decimal number."
       ],
       [
        6,
        [
         [
          "speed",
          "50"
         ],
         [
          "volts",
          "7.4"
         ],
         [
          "gear",
          "'B'"
         ]
        ],
        "",
        "Make a char box for one character."
       ],
       [
        7,
        [
         [
          "speed",
          "60"
         ],
         [
          "volts",
          "7.4"
         ],
         [
          "gear",
          "'B'"
         ]
        ],
        "",
        "Change speed. No type this time, because the box is already there."
       ],
       [
        8,
        [
         [
          "speed",
          "60"
         ],
         [
          "volts",
          "7.4"
         ],
         [
          "gear",
          "'B'"
         ]
        ],
        "60\n",
        "Show it."
       ]
      ],
      "ask": [
       "what happens when a number is too big",
       "integer overflow",
       "biggest number",
       "variable",
       "what is a variable",
       "make a variable",
       "what does int mean",
       "double",
       "char",
       "decimal",
       "types",
       "add one",
       "what is a float"
      ]
     },
     {
      "kind": "learn",
      "title": "Printing values with %",
      "text": "If your program prints `42`, is that the speed or the battery? `Speed: 42 cm/s` is much clearer. So you need a way to put values **inside** a sentence.\n\n`printf` works like filling in a form. The text has gaps, and the values after it fill the gaps in order.\n\n- `%d` is a gap for an `int`\n- `%f` is a gap for a `double`, and `%.2f` shows two digits after the dot\n- `%c` is a gap for one `char`\n- `%s` is a gap for text\n\nIt's a bit like an f-string, but the names go at the end instead of inside the braces.\n\n**When you'd use it:** Use it to show scores, prices (`%.2f` is just right) and sensor readings. It's also the best way to find a bug: print a variable in the middle of the program and see what's really in it.",
      "walk": "#include <stdio.h>\n\nint main(void) {\n    int wheels = 4;\n    double cm = 12.345;\n    printf(\"%d wheels\\n\", wheels);\n    printf(\"%.1f cm\\n\", cm);\n    printf(\"%d and %d\\n\", wheels, wheels * 2);\n    return 0;\n}",
      "short": "Put a gap in the text and the value after it: `printf(\"%d\", speed);`. Use `%d` for int, `%f` for double, `%c` for char, `%s` for text.",
      "trace": [
       [
        4,
        [
         [
          "wheels",
          "4"
         ]
        ],
        "",
        "An int."
       ],
       [
        5,
        [
         [
          "wheels",
          "4"
         ],
         [
          "cm",
          "12.345"
         ]
        ],
        "",
        "A double."
       ],
       [
        6,
        [
         [
          "wheels",
          "4"
         ],
         [
          "cm",
          "12.345"
         ]
        ],
        "4 wheels\n",
        "The gap %d is filled by wheels."
       ],
       [
        7,
        [
         [
          "wheels",
          "4"
         ],
         [
          "cm",
          "12.345"
         ]
        ],
        "12.3 cm\n",
        "%.1f shows one digit after the dot."
       ],
       [
        8,
        [
         [
          "wheels",
          "4"
         ],
         [
          "cm",
          "12.345"
         ]
        ],
        "4 and 8\n",
        "Two gaps, so two values, in the same order."
       ]
      ],
      "ask": [
       "print a number",
       "print a variable",
       "what does %d mean",
       "what does %f do",
       "%s",
       "printf",
       "two decimals",
       "round"
      ]
     }
    ]
   },
   {
    "id": "maths",
    "title": "Numbers",
    "glyph": "7 / 2",
    "blurb": "Where did the .5 go?",
    "steps": [
     {
      "kind": "code",
      "title": "Every maths sign",
      "id": "maths-1",
      "text": "Before you run it, guess each answer. C has no `**` for powers and no `//` for whole division, because `/` already does that with ints.\n\nThen change 17 and 5.",
      "code": "#include <stdio.h>\n\nint main(void) {\n    int a = 17;\n    int b = 5;\n    printf(\"add    %d\\n\", a + b);\n    printf(\"times  %d\\n\", a * b);\n    printf(\"whole  %d\\n\", a / b);\n    printf(\"left   %d\\n\", a % b);\n    printf(\"exact  %.2f\\n\", (double)a / b);\n    return 0;\n}\n"
     },
     {
      "kind": "predict",
      "title": "Too late",
      "id": "maths-2",
      "text": "",
      "code": "#include <stdio.h>\n\nint main(void) {\n    double half = 1 / 2;\n    printf(\"%.1f\\n\", half);\n    return 0;\n}\n",
      "options": [
       "0.5",
       "0.0",
       "1.0",
       "Error"
      ],
      "why": "`1 / 2` is worked out first, with two ints, so it's 0. Only then does it go into the double. `1.0 / 2` would give 0.5.",
      "answer": 1
     },
     {
      "kind": "code",
      "title": "Fix the average",
      "id": "maths-3",
      "text": "Three sensor readings are 10, 11 and 13. The average should be 11.33, but this prints 11.00. Fix it without changing the three readings.",
      "code": "#include <stdio.h>\n\nint main(void) {\n    int a = 10;\n    int b = 11;\n    int c = 13;\n    double average = (a + b + c) / 3;\n    printf(\"%.2f\\n\", average);\n    return 0;\n}\n",
      "check": "need(numbers(out).at(-1) === 11.33, `I want 11.33. You printed: ${out.trim()}`);\nneed(numbers(withValues({a: 1, b: 1, c: 2}).out).at(-1) === 1.33, \"With readings 1, 1 and 2 I want 1.33.\");",
      "solution": "#include <stdio.h>\n\nint main(void) {\n    int a = 10;\n    int b = 11;\n    int c = 13;\n    double average = (a + b + c) / 3.0;\n    printf(\"%.2f\\n\", average);\n    return 0;\n}",
      "hints": [
       "The sum is an int and 3 is an int. Make one of them decimal.",
       "`3.0` is a double."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: seconds to minutes",
      "id": "maths-4",
      "text": "A robot ran for 500 seconds. Print it as minutes and seconds: `8 min 20 sec`.\n\nIt has to work if someone changes `total` too.",
      "code": "#include <stdio.h>\n\nint main(void) {\n    int total = 500;\n\n    return 0;\n}\n",
      "check": "let r = withValues({total: 500});\nneed(r.lines.at(-1) === \"8 min 20 sec\", `For 500 seconds I want 8 min 20 sec. I got: ${r.lines.at(-1)}`);\nr = withValues({total: 135});\nneed(r.lines.at(-1) === \"2 min 15 sec\", `It works for 500, but for 135 I want 2 min 15 sec. I got: ${r.lines.at(-1)}`);",
      "solution": "#include <stdio.h>\n\nint main(void) {\n    int total = 500;\n    int minutes = total / 60;\n    int seconds = total % 60;\n    printf(\"%d min %d sec\\n\", minutes, seconds);\n    return 0;\n}",
      "hints": [
       "`total / 60` gives whole minutes, because both are ints.",
       "`total % 60` gives the seconds left over."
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
     "code": "#include <stdio.h>\n\nint main(void) {\n    printf(\"%d %d %.1f\\n\", 7 / 2, 7 % 2, 7.0 / 2);\n    return 0;\n}\n",
     "options": [
      "3.5 1 3.5",
      "3 1 3.5",
      "4 1 3.5",
      "3 3 3.0"
     ],
     "why": "An int divided by an int gives an int, so the .5 is thrown away. With a decimal number on one side, you get a decimal answer.",
     "answer": 1
    },
    "learn": [
     {
      "kind": "learn",
      "title": "Whole number division",
      "text": "Share 7 bolts between 2 boxes. Each box gets 3, and 1 is left over. Nobody gets half a bolt. C does exactly that sum: `7 / 2` is `3`, and `7 % 2` is the `1` left over. In Python, `7 / 2` would be `3.5`.\n\nC looks at the types. When **both** sides are ints, the answer is an int too, and everything after the dot is cut off. It isn't rounded.\n\nC works out the sum first and stores it afterwards. So `double d = 7 / 2;` stores 3.0. The .5 was gone before it got to the box.\n\nIf either side is a double, you get a double. When you have two int variables, put `(double)` in front of one of them. That's called a **cast**, and it hands C a decimal copy.\n\n**When you'd use it:** `/` and `%` are great as a pair. 130 seconds is `130 / 60` = 2 minutes and `130 % 60` = 10 seconds. Also, `n % 2` is 0 for every even number. Use the cast for averages, where the .5 matters.\n\n**When not to bother:** Leave the cast out when you're counting whole things, like full boxes or minutes.",
      "walk": "#include <stdio.h>\n\nint main(void) {\n    int a = 7;\n    int b = 2;\n    int whole = a / b;\n    int left = a % b;\n    double exact = (double)a / b;\n    printf(\"%d %d %.1f\\n\", whole, left, exact);\n    return 0;\n}",
      "short": "int / int cuts off the decimals. Write `(double)a / b` when you want them.",
      "trace": [
       [
        4,
        [
         [
          "a",
          "7"
         ]
        ],
        "",
        "An int."
       ],
       [
        5,
        [
         [
          "a",
          "7"
         ],
         [
          "b",
          "2"
         ]
        ],
        "",
        "Another int."
       ],
       [
        6,
        [
         [
          "a",
          "7"
         ],
         [
          "b",
          "2"
         ],
         [
          "whole",
          "3"
         ]
        ],
        "",
        "int / int gives an int. The .5 is gone."
       ],
       [
        7,
        [
         [
          "a",
          "7"
         ],
         [
          "b",
          "2"
         ],
         [
          "whole",
          "3"
         ],
         [
          "left",
          "1"
         ]
        ],
        "",
        "2 goes into 7 three times, with 1 left over."
       ],
       [
        8,
        [
         [
          "a",
          "7"
         ],
         [
          "b",
          "2"
         ],
         [
          "whole",
          "3"
         ],
         [
          "left",
          "1"
         ],
         [
          "exact",
          "3.5"
         ]
        ],
        "",
        "(double) makes one side decimal, so the answer is decimal."
       ],
       [
        9,
        [
         [
          "a",
          "7"
         ],
         [
          "b",
          "2"
         ],
         [
          "whole",
          "3"
         ],
         [
          "left",
          "1"
         ],
         [
          "exact",
          "3.5"
         ]
        ],
        "3 1 3.5\n",
        "Show all three."
       ]
      ],
      "ask": [
       "divide",
       "why is my answer 0",
       "decimals cut off",
       "remainder",
       "what does % do",
       "even or odd",
       "do maths"
      ]
     }
    ]
   },
   {
    "id": "ask",
    "title": "Input",
    "glyph": "scanf()",
    "blurb": "Ask a question, use the answer",
    "steps": [
     {
      "kind": "code",
      "title": "Ask and answer",
      "id": "ask-1",
      "text": "Run it and answer in the output box. `char name[20]` makes room for a word, and `%19s` reads one.",
      "code": "#include <stdio.h>\n\nint main(void) {\n    char name[20];\n    int age;\n    printf(\"What's your name? \");\n    scanf(\"%19s\", name);\n    printf(\"How old are you? \");\n    scanf(\"%d\", &age);\n    printf(\"Hi %s! Next year you'll be %d.\\n\", name, age + 1);\n    return 0;\n}\n"
     },
     {
      "kind": "code",
      "title": "Fix the adder",
      "id": "ask-2",
      "text": "This should add two numbers, but it won't compile. Read the message and fix both `scanf` lines.",
      "code": "#include <stdio.h>\n\nint main(void) {\n    int a;\n    int b;\n    printf(\"First number: \");\n    scanf(\"%d\", a);\n    printf(\"Second number: \");\n    scanf(\"%d\", b);\n    printf(\"%d\\n\", a + b);\n    return 0;\n}\n",
      "check": "need(numbers(run(2, 3).lines.at(-1)).at(-1) === 5, `I typed 2 and 3 and got: ${run(2, 3).lines.at(-1)}`);\nneed(numbers(run(40, 1).lines.at(-1)).at(-1) === 41, \"I typed 40 and 1 and didn't get 41.\");",
      "solution": "#include <stdio.h>\n\nint main(void) {\n    int a;\n    int b;\n    printf(\"First number: \");\n    scanf(\"%d\", &a);\n    printf(\"Second number: \");\n    scanf(\"%d\", &b);\n    printf(\"%d\\n\", a + b);\n    return 0;\n}",
      "hints": [
       "`scanf` needs to know where each box is. Which sign means \"the address of\"?"
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: trip planner",
      "id": "ask-3",
      "text": "Ask for a distance in cm, then a speed in cm per second, in that order. Both can be decimals. Print how many seconds the trip takes, with one digit after the dot.\n\nFor 100 and 20 the last line should be `5.0 seconds`.",
      "code": "#include <stdio.h>\n\nint main(void) {\n    double distance;\n    printf(\"Distance in cm: \");\n\n    return 0;\n}\n",
      "check": "let r = run(100, 20);\nneed(numbers(r.lines.at(-1)).at(-1) === 5 && /second/i.test(r.lines.at(-1)), `For 100 and 20 I want 5.0 seconds. I got: ${r.lines.at(-1)}`);\nr = run(45, 10);\nneed(numbers(r.lines.at(-1)).at(-1) === 4.5, `For 45 and 10 I want 4.5 seconds. I got: ${r.lines.at(-1)}`);\nr = run(7.5, 2.5);\nneed(numbers(r.lines.at(-1)).at(-1) === 3, `For 7.5 and 2.5 I want 3.0 seconds. I got: ${r.lines.at(-1)}`);",
      "solution": "#include <stdio.h>\n\nint main(void) {\n    double distance;\n    double speed;\n    printf(\"Distance in cm: \");\n    scanf(\"%lf\", &distance);\n    printf(\"Speed in cm per second: \");\n    scanf(\"%lf\", &speed);\n    printf(\"%.1f seconds\\n\", distance / speed);\n    return 0;\n}",
      "hints": [
       "To read a double, use `scanf(\"%lf\", &distance);`.",
       "Time is distance divided by speed. Print it with `%.1f`."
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
     "code": "#include <stdio.h>\n\nint main(void) {\n    int n;\n    printf(\"Number? \");\n    scanf(\"%d\", &n);\n    printf(\"%d\\n\", n * 2);\n    return 0;\n}\n",
     "options": [
      "55",
      "10",
      "5",
      "Error"
     ],
     "answers": [
      "5"
     ],
     "why": "`%d` in `scanf` reads a whole number, so there's no text to convert. 5 times 2 is 10.",
     "answer": 1
    },
    "learn": [
     {
      "kind": "learn",
      "title": "scanf and the & sign",
      "text": "A trip planner that only knows one trip isn't much use. If the program **asks** for the distance, it works for every trip, and nobody has to change the code.\n\nPython's `input()` gives you text, and you turn it into a number. C's `scanf` does it the other way round. You say what kind of thing to read, and which box to put it in.\n\n`scanf(\"%d\", &age);` means: read a whole number, and store it in `age`.\n\nThe `&` means \"the address of\". `scanf` needs to know **where** the box is, so it can put something in it. Without `&` it would only get a copy of what's inside.\n\n- `%d` reads an int\n- `%lf` reads a double (that's a letter L)\n- `%19s` reads one word of up to 19 letters into a `char name[20]`. Text is the exception: no `&`\n\nIf someone types letters when you asked for a number, `scanf` gives up and leaves the box as it was. So type numbers when a program wants numbers.\n\n**When you'd use it:** Use it for games, calculators and anything that's different for every person.\n\n**When not to bother:** While you're still testing, write the number straight into the code. Typing the same answers in every run gets boring.",
      "short": "`scanf(\"%d\", &x);` reads a number into x. Don't forget the `&`. For text there is no `&`.",
      "ask": [
       "get input",
       "ask the user",
       "scanf",
       "why the & sign",
       "type a number",
       "ask for a name"
      ]
     }
    ]
   },
   {
    "id": "ifs",
    "title": "Decisions",
    "glyph": "if (x < 10) {",
    "blurb": "Brackets, braces, && and ||",
    "steps": [
     {
      "kind": "code",
      "title": "Try every branch",
      "id": "ifs-1",
      "text": "Change `distance` until you have seen all three messages.",
      "code": "#include <stdio.h>\n\nint main(void) {\n    int distance = 15;\n\n    if (distance < 10) {\n        printf(\"STOP! Wall ahead\\n\");\n    } else if (distance < 30) {\n        printf(\"Slow down\\n\");\n    } else {\n        printf(\"Full speed\\n\");\n    }\n    return 0;\n}\n"
     },
     {
      "kind": "predict",
      "title": "No curly brackets",
      "id": "ifs-2",
      "text": "This one has no curly brackets. Which lines belong to the `if`?",
      "code": "#include <stdio.h>\n\nint main(void) {\n    int battery = 80;\n    if (battery < 20)\n        printf(\"low \");\n        printf(\"charge me \");\n    printf(\"done\\n\");\n    return 0;\n}\n",
      "options": [
       "done",
       "charge me done",
       "low charge me done",
       "Error"
      ],
      "why": "C ignores the spaces. Only `low` belongs to the `if`. The next line always runs. Always write the `{ }` and this can't catch you.",
      "answer": 1
     },
     {
      "kind": "code",
      "title": "Two things at once",
      "id": "ifs-3",
      "text": "The robot may drive only if the battery is above 20 **and** the path is clear. Fix the condition.\n\n`bool` holds `true` or `false`. It needs `#include <stdbool.h>`.",
      "code": "#include <stdio.h>\n#include <stdbool.h>\n\nint main(void) {\n    int battery = 10;\n    bool path_clear = true;\n\n    if (battery > 20 || path_clear) {\n        printf(\"Drive\\n\");\n    } else {\n        printf(\"Wait\\n\");\n    }\n    return 0;\n}\n",
      "check": "const t = (b, p) => withValues({battery: b, path_clear: p}).lines.at(-1);\nneed(t(10, true) === \"Wait\", \"With battery 10 and a clear path it should print Wait.\");\nneed(t(90, true) === \"Drive\", \"With battery 90 and a clear path it should print Drive.\");\nneed(t(90, false) === \"Wait\", \"With battery 90 and a blocked path it should print Wait.\");",
      "solution": "#include <stdio.h>\n#include <stdbool.h>\n\nint main(void) {\n    int battery = 10;\n    bool path_clear = true;\n\n    if (battery > 20 && path_clear) {\n        printf(\"Drive\\n\");\n    } else {\n        printf(\"Wait\\n\");\n    }\n    return 0;\n}",
      "hints": [
       "`||` means or. Which sign means and?"
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: light sensor",
      "id": "ifs-4",
      "text": "Ask for a light reading from 0 to 100. Print:\n\n- `dark` if it's under 30\n- `normal` from 30 to 70\n- `bright` above 70\n- `broken sensor` if it's below 0 or above 100",
      "code": "#include <stdio.h>\n\nint main(void) {\n    int light;\n    printf(\"Light reading: \");\n    scanf(\"%d\", &light);\n\n    return 0;\n}\n",
      "check": "for (const [v, want] of [[10, \"dark\"], [30, \"normal\"], [70, \"normal\"], [71, \"bright\"], [100, \"bright\"], [-5, \"broken sensor\"], [120, \"broken sensor\"], [0, \"dark\"], [29, \"dark\"]]) {\n  const r = run(v), got = r.lines.at(-1);\n  need(got.toLowerCase().endsWith(want), `For ${v} I want ${want}. I got: ${got}`);\n}",
      "solution": "#include <stdio.h>\n\nint main(void) {\n    int light;\n    printf(\"Light reading: \");\n    scanf(\"%d\", &light);\n    if (light < 0 || light > 100) {\n        printf(\"broken sensor\\n\");\n    } else if (light < 30) {\n        printf(\"dark\\n\");\n    } else if (light <= 70) {\n        printf(\"normal\\n\");\n    } else {\n        printf(\"bright\\n\");\n    }\n    return 0;\n}",
      "hints": [
       "Check for the broken sensor first. Then the rest gets easier.",
       "`if (light < 0 || light > 100) {`"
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
     "code": "#include <stdio.h>\n\nint main(void) {\n    int d = 10;\n    if (d < 10) {\n        printf(\"stop\\n\");\n    } else if (d < 20) {\n        printf(\"slow\\n\");\n    } else {\n        printf(\"go\\n\");\n    }\n    return 0;\n}\n",
     "options": [
      "stop",
      "slow",
      "go",
      "stop slow"
     ],
     "why": "10 is not less than 10, so C moves on to the `else if`. Only one branch runs.",
     "answer": 1
    },
    "learn": [
     {
      "kind": "learn",
      "title": "if in C",
      "text": "A robot that drives on whatever the battery says will stop in the middle of the room. It has to check, and then choose. That's what `if` is for, just like in Python. It's only written differently:\n\n- The test goes in brackets: `if (d < 10)`\n- Curly brackets take the place of the colon and the indenting\n- `elif` is two words: `else if`\n- `and`, `or` and `not` are signs: `&&`, `||` and `!`\n\nA `bool` variable holds `true` or `false`, like in Python but with small letters. It needs `#include <stdbool.h>`.\n\nThe curly brackets matter. Without them, `if` only looks after the **one** statement that comes next, whatever the spaces look like. So always write them. In other people's code you'll see a short `if` on one line, like `if (x > 100) x = 100;`. It means the same as with brackets.\n\nOne trap is worth knowing. `=` stores and `==` compares. In C, `if (d = 10)` is allowed. It stores 10 in d, and then counts as true. This kit stops you, but other compilers may not.\n\n**When you'd use it:** Use `if` when your program should do **different things** at different times: slow down near a wall, warn when the battery is low, let someone in when the password is right.",
      "walk": "#include <stdio.h>\n\nint main(void) {\n    int battery = 15;\n    if (battery > 50) {\n        printf(\"full\\n\");\n    } else if (battery > 10) {\n        printf(\"low\\n\");\n    } else {\n        printf(\"empty\\n\");\n    }\n    return 0;\n}",
      "short": "`if (test) { } else if (test) { } else { }`. Use `&&` for and, `||` for or, `!` for not.",
      "trace": [
       [
        4,
        [
         [
          "battery",
          "15"
         ]
        ],
        "",
        "Start with 15."
       ],
       [
        5,
        [
         [
          "battery",
          "15"
         ]
        ],
        "",
        "Is 15 more than 50? No, so skip this block."
       ],
       [
        7,
        [
         [
          "battery",
          "15"
         ]
        ],
        "",
        "Is 15 more than 10? Yes, so go in here."
       ],
       [
        8,
        [
         [
          "battery",
          "15"
         ]
        ],
        "low\n",
        "Print low. The else is skipped."
       ],
       [
        12,
        [
         [
          "battery",
          "15"
         ]
        ],
        "",
        "Carry on after the whole if."
       ]
      ],
      "ask": [
       "if else",
       "make a decision",
       "compare",
       "and or not",
       "elif in C",
       "what does && do",
       "equals",
       "what does == do"
      ]
     }
    ]
   },
   {
    "id": "fors",
    "title": "For loops",
    "glyph": "for (int i = 0;",
    "blurb": "Start, test, step",
    "steps": [
     {
      "kind": "code",
      "title": "Count it out",
      "id": "fors-1",
      "text": "Run it. Then make it count down from 5 to 1. You'll need to change all three parts.",
      "code": "#include <stdio.h>\n\nint main(void) {\n    for (int i = 0; i < 5; i++) {\n        printf(\"Step %d\\n\", i);\n    }\n    printf(\"Done\\n\");\n    return 0;\n}\n"
     },
     {
      "kind": "arrange",
      "title": "Put it in order",
      "id": "fors-2",
      "text": "Build a loop that prints `2 4 6 8` on one line. One line is not needed.",
      "code": "#include <stdio.h>\nint main(void) {\n    for (int i = 2; i <= 8; i += 2) {\n        printf(\"%d \", i);\n    }\n    printf(\"\\n\");\n}\n",
      "extra": "    for (int i = 2; i < 8; i++) {",
      "check": "need(out.trim() === \"2 4 6 8\", `I want 2 4 6 8. You printed: ${out.trim()}`);\nneed(lines.length === 1 && /\\n$/.test(out), \"Keep it all on one line, and start a new line only at the end.\");"
     },
     {
      "kind": "code",
      "title": "Staircase",
      "id": "fors-3",
      "text": "Change this to print a staircase with 5 rows: one `#`, then two, up to five.",
      "code": "#include <stdio.h>\n\nint main(void) {\n    for (int row = 1; row <= 3; row++) {\n        for (int col = 1; col <= 3; col++) {\n            printf(\"#\");\n        }\n        printf(\"\\n\");\n    }\n    return 0;\n}\n",
      "check": "need(lines.join() === [1, 2, 3, 4, 5].map(n => \"#\".repeat(n)).join(), \"I want 5 rows, going from # to #####.\");\nneed(has(/\\b(for|while)\\b/), \"Use a loop.\");",
      "solution": "#include <stdio.h>\n\nint main(void) {\n    for (int row = 1; row <= 5; row++) {\n        for (int col = 1; col <= row; col++) {\n            printf(\"#\");\n        }\n        printf(\"\\n\");\n    }\n    return 0;\n}",
      "hints": [
       "The number of `#` depends on which row you're on.",
       "Let the inner loop run while `col <= row`."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: FizzBuzz",
      "id": "fors-4",
      "text": "Go through the numbers 1 to 20 and print one line for each:\n\n- `Fizz` if it divides by 3\n- `Buzz` if it divides by 5\n- `FizzBuzz` if it divides by both\n- otherwise the number",
      "code": "#include <stdio.h>\n\nint main(void) {\n    for (int n = 1; n <= 20; n++) {\n        printf(\"%d\\n\", n);\n    }\n    return 0;\n}\n",
      "check": "need(lines.length === 20, `I want 20 lines. You printed ${lines.length}.`);\nfor (let n = 1; n <= 20; n++) {\n  const want = n % 15 === 0 ? \"FizzBuzz\" : n % 3 === 0 ? \"Fizz\" : n % 5 === 0 ? \"Buzz\" : String(n);\n  need(lines[n - 1] === want, `For ${n} I want ${want}, but you printed ${lines[n - 1]}.`);\n}",
      "solution": "#include <stdio.h>\n\nint main(void) {\n    for (int n = 1; n <= 20; n++) {\n        if (n % 3 == 0 && n % 5 == 0) {\n            printf(\"FizzBuzz\\n\");\n        } else if (n % 3 == 0) {\n            printf(\"Fizz\\n\");\n        } else if (n % 5 == 0) {\n            printf(\"Buzz\\n\");\n        } else {\n            printf(\"%d\\n\", n);\n        }\n    }\n    return 0;\n}",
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
     4
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "",
     "code": "#include <stdio.h>\n\nint main(void) {\n    for (int i = 1; i < 6; i += 2) {\n        printf(\"%d \", i);\n    }\n    printf(\"\\n\");\n    return 0;\n}\n",
     "options": [
      "1 2 3 4 5",
      "1 3 5",
      "2 4 6",
      "1 6 2"
     ],
     "why": "Start at 1, carry on while i is less than 6, and go up in 2s.",
     "answer": 1
    },
    "learn": [
     {
      "kind": "learn",
      "title": "The three parts of a for loop",
      "text": "To print the numbers 1 to 5 you could write five lines. But what about 1 to 500? You want to write the work once, and only say how often.\n\nPython's `for i in range(5)` does that, but hides the counting. C shows you all of it, in three parts:\n\n`for (int i = 0; i < 5; i++)`\n\n- **Start:** `int i = 0` runs once\n- **Test:** `i < 5` is checked before every round. When it's false, the loop is over\n- **Step:** `i++` runs after every round. It's the short way to write `i = i + 1`\n\nYou can change any part. `i--` counts down, and `i += 10` jumps in tens.\n\n**When you'd use it:** Use `for` when you can say **how many times** before you start: 10 laps, a countdown from 5, every sensor from 0 to 7.\n\n**When not to bother:** If you're waiting for something to happen, you don't know how many rounds it takes. That's a job for `while`, in the next topic.",
      "walk": "#include <stdio.h>\n\nint main(void) {\n    int total = 0;\n    for (int i = 1; i <= 3; i++) {\n        total += i;\n    }\n    printf(\"%d\\n\", total);\n    return 0;\n}",
      "short": "`for (start; test; step)`. `i++` adds 1. The loop stops when the test is false.",
      "trace": [
       [
        4,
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
        5,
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
        "Start: i is 1. Test: 1 <= 3 is true, so go in."
       ],
       [
        6,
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
        "Add 1."
       ],
       [
        5,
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
        "Step: i becomes 2. The test is still true."
       ],
       [
        6,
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
        "Add 2."
       ],
       [
        5,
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
        "Step: i becomes 3. 3 <= 3 is still true."
       ],
       [
        6,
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
        "Add 3."
       ],
       [
        5,
        [
         [
          "total",
          "6"
         ]
        ],
        "",
        "Step: i becomes 4. 4 <= 3 is false, so the loop ends and i disappears."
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
        "Show the total."
       ]
      ],
      "ask": [
       "loop",
       "repeat something",
       "for loop",
       "do something 10 times",
       "count to 10",
       "what does i++ do",
       "count down",
       "what is a loop",
       "add up numbers"
      ]
     },
     {
      "kind": "learn",
      "title": "A loop inside a loop",
      "text": "One loop can print one row of stars. But a chessboard, a picture or a field has **many** rows, and you don't want to write a new loop for each of them.\n\nSo put a loop inside another loop. For **each** round of the outside loop, the inside loop runs from start to finish.\n\nIt's like a robot mowing a field. For each row, it drives over all the columns. Then it goes to the next row and does all the columns again.\n\nGive them different names, like `row` and `col`. The inside loop may use the outside number too. `col <= row` makes the inside loop longer in every row.\n\n**When you'd use it:** Use it for anything with rows and columns: game boards, maps, times tables, the dots of a picture.\n\n**When not to bother:** Don't nest loops if one is enough. The rounds are multiplied: 1,000 rows of 1,000 columns is a million rounds.",
      "walk": "#include <stdio.h>\n\nint main(void) {\n    for (int row = 1; row <= 2; row++) {\n        for (int col = 1; col <= 3; col++) {\n            printf(\"%d\", col);\n        }\n        printf(\"\\n\");\n    }\n    return 0;\n}",
      "short": "The inside loop runs completely for each round of the outside one: rows outside, columns inside.",
      "trace": [
       [
        4,
        [
         [
          "row",
          "1"
         ]
        ],
        "",
        "The first row."
       ],
       [
        5,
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
        "The inside loop starts."
       ],
       [
        6,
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
        "Print 1. There's no \\n, so the line isn't finished yet."
       ],
       [
        5,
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
        "Only the inside loop moves on. row is still 1."
       ],
       [
        6,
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
        "Print 2."
       ],
       [
        5,
        [
         [
          "row",
          "1"
         ],
         [
          "col",
          "3"
         ]
        ],
        "",
        "Next column."
       ],
       [
        6,
        [
         [
          "row",
          "1"
         ],
         [
          "col",
          "3"
         ]
        ],
        "",
        "Print 3."
       ],
       [
        5,
        [
         [
          "row",
          "1"
         ]
        ],
        "",
        "4 <= 3 is false, so the inside loop is over."
       ],
       [
        8,
        [
         [
          "row",
          "1"
         ]
        ],
        "123\n",
        "End the line. That's one row."
       ],
       [
        4,
        [
         [
          "row",
          "2"
         ]
        ],
        "",
        "The outside loop moves on."
       ],
       [
        5,
        [
         [
          "row",
          "2"
         ],
         [
          "col",
          "1"
         ]
        ],
        "",
        "The inside loop starts again from 1."
       ],
       [
        6,
        [
         [
          "row",
          "2"
         ],
         [
          "col",
          "1"
         ]
        ],
        "",
        "Print 1."
       ],
       [
        5,
        [
         [
          "row",
          "2"
         ],
         [
          "col",
          "2"
         ]
        ],
        "",
        "Next column."
       ],
       [
        6,
        [
         [
          "row",
          "2"
         ],
         [
          "col",
          "2"
         ]
        ],
        "",
        "Print 2."
       ],
       [
        5,
        [
         [
          "row",
          "2"
         ],
         [
          "col",
          "3"
         ]
        ],
        "",
        "Next column."
       ],
       [
        6,
        [
         [
          "row",
          "2"
         ],
         [
          "col",
          "3"
         ]
        ],
        "",
        "Print 3."
       ],
       [
        5,
        [
         [
          "row",
          "2"
         ]
        ],
        "",
        "The inside loop is over again."
       ],
       [
        8,
        [
         [
          "row",
          "2"
         ]
        ],
        "123\n",
        "End the line. That's two rows."
       ]
      ],
      "ask": [
       "nested loop",
       "grid",
       "times table",
       "rows and columns"
      ]
     }
    ]
   },
   {
    "id": "whiles",
    "title": "While loops",
    "glyph": "while (x > 0) {",
    "blurb": "Keep going until something changes",
    "steps": [
     {
      "kind": "code",
      "title": "Stop the runaway",
      "id": "whiles-1",
      "text": "This loop never ends. Run it if you like. It gets stopped for you. Then fix it so it counts 5, 4, 3, 2, 1 and prints `Lift off`.",
      "code": "#include <stdio.h>\n\nint main(void) {\n    int count = 5;\n    while (count > 0) {\n        printf(\"%d\\n\", count);\n    }\n    printf(\"Lift off\\n\");\n    return 0;\n}\n",
      "check": "need(lines.join() === \"5,4,3,2,1,Lift off\", \"I want 5 4 3 2 1 and then Lift off, each on its own line.\");",
      "solution": "#include <stdio.h>\n\nint main(void) {\n    int count = 5;\n    while (count > 0) {\n        printf(\"%d\\n\", count);\n        count--;\n    }\n    printf(\"Lift off\\n\");\n    return 0;\n}",
      "hints": [
       "What changes `count`? Nothing yet."
      ]
     },
     {
      "kind": "predict",
      "title": "break",
      "id": "whiles-2",
      "text": "",
      "code": "#include <stdio.h>\n#include <stdbool.h>\n\nint main(void) {\n    int n = 1;\n    while (true) {\n        n = n * 3;\n        if (n > 20) {\n            break;\n        }\n    }\n    printf(\"%d\\n\", n);\n    return 0;\n}\n",
      "options": [
       "9",
       "20",
       "27",
       "81"
      ],
      "why": "3, 9, 27. At 27 the test is true and `break` leaves the loop.",
      "answer": 2
     },
     {
      "kind": "code",
      "title": "Final challenge: sensor loop",
      "id": "whiles-3",
      "text": "Keep asking for a distance until the person types 0. Then print the **biggest** one and how many there were, like `biggest 42 of 3`. The 0 doesn't count.\n\nIf they type 0 straight away, print `no readings`.",
      "answers": [
       "12",
       "42",
       "0"
      ],
      "code": "#include <stdio.h>\n\nint main(void) {\n    int biggest = 0;\n    int count = 0;\n\n    return 0;\n}\n",
      "check": "let r = run(12, 42, 7, 0);\nneed(r.lines.at(-1).endsWith(\"biggest 42 of 3\"), `I typed 12, 42, 7, 0 and want biggest 42 of 3. I got: ${r.lines.at(-1)}`);\nr = run(5, 0);\nneed(r.lines.at(-1).endsWith(\"biggest 5 of 1\"), `I typed 5, 0 and want biggest 5 of 1. I got: ${r.lines.at(-1)}`);\nr = run(0);\nneed(r.lines.at(-1).endsWith(\"no readings\"), `If I type 0 straight away, I want no readings. I got: ${r.lines.at(-1)}`);",
      "solution": "#include <stdio.h>\n#include <stdbool.h>\n\nint main(void) {\n    int biggest = 0;\n    int count = 0;\n    while (true) {\n        int reading;\n        printf(\"Distance: \");\n        scanf(\"%d\", &reading);\n        if (reading == 0) {\n            break;\n        }\n        count++;\n        if (reading > biggest) {\n            biggest = reading;\n        }\n    }\n    if (count == 0) {\n        printf(\"no readings\\n\");\n    } else {\n        printf(\"biggest %d of %d\\n\", biggest, count);\n    }\n    return 0;\n}",
      "hints": [
       "Start with `while (true) {` and `scanf` inside the loop. Add `#include <stdbool.h>` for `true`, or write `while (1)`.",
       "After reading, `if (reading == 0) { break; }`. After that, count it and see if it beats `biggest`."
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
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "",
     "code": "#include <stdio.h>\n\nint main(void) {\n    int n = 20;\n    while (n > 5) {\n        n = n / 2;\n    }\n    printf(\"%d\\n\", n);\n    return 0;\n}\n",
     "options": [
      "10",
      "5",
      "2",
      "2.5"
     ],
     "why": "20, 10, 5. Now 5 > 5 is false, so the loop stops.",
     "answer": 1
    },
    "learn": [
     {
      "kind": "learn",
      "title": "while and break",
      "text": "How many steps is it to the wall? How many guesses until someone wins? You can't know before you start, so you can't count with a `for` loop. A `while` loop doesn't count. It just goes on as long as its test is true.\n\n`while (test) { }` checks the test before each round. `while (true) { }` goes on forever, until a `break` jumps out of it. Real robot programs nearly always have a loop like that at the heart of them.\n\nThere's also `do { } while (test);`. It checks at the **end**, so the inside always runs at least once.\n\n**When you'd use it:** Use `while` to wait for something: drive until there's a wall, or play until somebody wins. Use `do while` when the first round must always happen, like showing a menu before you can choose.\n\n**When not to bother:** If you're only counting to 10, `for` is better. It keeps the start, the test and the step on one line, so you can't forget one.",
      "walk": "#include <stdio.h>\n\nint main(void) {\n    int battery = 50;\n    int laps = 0;\n    while (battery >= 20) {\n        battery -= 20;\n        laps++;\n    }\n    printf(\"%d laps\\n\", laps);\n    return 0;\n}",
      "short": "`while (test) { }` repeats as long as the test is true. `break;` leaves the loop at once.",
      "trace": [
       [
        4,
        [
         [
          "battery",
          "50"
         ]
        ],
        "",
        "Start with 50."
       ],
       [
        5,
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
        "No laps yet."
       ],
       [
        6,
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
        "Is 50 >= 20? Yes, go in."
       ],
       [
        7,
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
        "A lap costs 20."
       ],
       [
        8,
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
        "Count it."
       ],
       [
        6,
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
        "Is 30 >= 20? Yes, go round again."
       ],
       [
        7,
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
        "Another 20 gone."
       ],
       [
        8,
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
        "Count it."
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
        "",
        "Is 10 >= 20? No, so the loop is over."
       ],
       [
        10,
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
        "Show the answer."
       ]
      ],
      "ask": [
       "while loop",
       "repeat until",
       "my loop never stops",
       "infinite loop",
       "stop a loop"
      ]
     },
     {
      "kind": "learn",
      "title": "Jump out with break",
      "text": "Sometimes you only know in the **middle** of a round that it's time to stop. `break;` leaves the loop at once. The rest of that round is skipped.\n\nIt goes well with `while (true)`, a loop that would never stop by itself. `true` and `false` need `#include <stdbool.h>` at the top.\n\nThis is how you keep asking until someone types 0: ask, check for 0, `break`, and only then use the number.\n\n**When you'd use it:** Use it when the thing you check only turns up inside the loop, like a number someone just typed. It's also good for searching: once you've found your key, you stop looking.\n\n**When not to bother:** If you can test at the top, write `while (battery > 20)`. Then everybody sees at once when the loop ends.",
      "walk": "#include <stdio.h>\n#include <stdbool.h>\n\nint main(void) {\n    int n = 10;\n    while (true) {\n        n = n - 4;\n        if (n < 3) {\n            break;\n        }\n        printf(\"%d\\n\", n);\n    }\n    printf(\"out\\n\");\n    return 0;\n}",
      "short": "`while (true) { ... if (test) { break; } ... }` loops until the `break`. Check first, then use the value.",
      "trace": [
       [
        5,
        [
         [
          "n",
          "10"
         ]
        ],
        "",
        "Start at 10."
       ],
       [
        6,
        [
         [
          "n",
          "10"
         ]
        ],
        "",
        "true is always true, so go in."
       ],
       [
        7,
        [
         [
          "n",
          "6"
         ]
        ],
        "",
        "Take 4 away."
       ],
       [
        8,
        [
         [
          "n",
          "6"
         ]
        ],
        "",
        "Is 6 less than 3? No, so there's no break."
       ],
       [
        11,
        [
         [
          "n",
          "6"
         ]
        ],
        "6\n",
        "Print it."
       ],
       [
        6,
        [
         [
          "n",
          "6"
         ]
        ],
        "",
        "Go round again."
       ],
       [
        7,
        [
         [
          "n",
          "2"
         ]
        ],
        "",
        "Take 4 away."
       ],
       [
        8,
        [
         [
          "n",
          "2"
         ]
        ],
        "",
        "Is 2 less than 3? Yes."
       ],
       [
        9,
        [
         [
          "n",
          "2"
         ]
        ],
        "",
        "break jumps out. The 2 is never printed."
       ],
       [
        13,
        [
         [
          "n",
          "2"
         ]
        ],
        "out\n",
        "Carry on below the loop."
       ]
      ],
      "ask": [
       "what does break do",
       "leave a loop",
       "loop forever until"
      ]
     },
     {
      "kind": "learn",
      "title": "The biggest so far",
      "text": "Your robot measures a distance 1,000 times and you want the biggest number. Do you have to keep all 1,000 numbers? No, one box is enough.\n\nDo what you'd do with a pile of cards. Keep the best card in your hand. Look at the next one. If it's bigger, swap. At the end, the card in your hand is the biggest.\n\nIn code that's one box called `biggest`, and one `if` in the loop:\n\n`if (n > biggest) { biggest = n; }`\n\nDistances are never below 0, so `biggest` can start at 0.\n\n**When you'd use it:** Use it for high scores, the hottest day or the fastest lap. Turn the sign round, `n < smallest`, and you find the nearest wall. Then start with the first number instead of 0, because nothing would ever be below 0.",
      "walk": "#include <stdio.h>\n\nint main(void) {\n    int biggest = 0;\n    int n = 4;\n    if (n > biggest) {\n        biggest = n;\n    }\n    n = 9;\n    if (n > biggest) {\n        biggest = n;\n    }\n    n = 6;\n    if (n > biggest) {\n        biggest = n;\n    }\n    printf(\"%d\\n\", biggest);\n    return 0;\n}",
      "short": "Keep the best one so far in a box. For each number: `if (n > biggest) { biggest = n; }`.",
      "trace": [
       [
        4,
        [
         [
          "biggest",
          "0"
         ]
        ],
        "",
        "Nothing in our hand yet."
       ],
       [
        5,
        [
         [
          "biggest",
          "0"
         ],
         [
          "n",
          "4"
         ]
        ],
        "",
        "The first number is 4. In a real program it would come from scanf."
       ],
       [
        6,
        [
         [
          "biggest",
          "0"
         ],
         [
          "n",
          "4"
         ]
        ],
        "",
        "Is 4 more than 0? Yes."
       ],
       [
        7,
        [
         [
          "biggest",
          "4"
         ],
         [
          "n",
          "4"
         ]
        ],
        "",
        "So keep the 4."
       ],
       [
        9,
        [
         [
          "biggest",
          "4"
         ],
         [
          "n",
          "9"
         ]
        ],
        "",
        "The next number."
       ],
       [
        10,
        [
         [
          "biggest",
          "4"
         ],
         [
          "n",
          "9"
         ]
        ],
        "",
        "Is 9 more than 4? Yes."
       ],
       [
        11,
        [
         [
          "biggest",
          "9"
         ],
         [
          "n",
          "9"
         ]
        ],
        "",
        "Swap."
       ],
       [
        13,
        [
         [
          "biggest",
          "9"
         ],
         [
          "n",
          "6"
         ]
        ],
        "",
        "The next number."
       ],
       [
        14,
        [
         [
          "biggest",
          "9"
         ],
         [
          "n",
          "6"
         ]
        ],
        "",
        "Is 6 more than 9? No, so keep the 9."
       ],
       [
        17,
        [
         [
          "biggest",
          "9"
         ],
         [
          "n",
          "6"
         ]
        ],
        "9\n",
        "The biggest was 9. A loop saves you from writing the same if three times."
       ]
      ],
      "ask": [
       "biggest number",
       "find the maximum",
       "smallest",
       "highest score"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "toolbox",
  "title": "The toolbox",
  "blurb": "Functions, lists, text and your own types. C gives you less than Python does, so you see how things really work.",
  "topics": [
   {
    "id": "funcs",
    "title": "Functions",
    "glyph": "int add(int a, int b)",
    "blurb": "Types go in, a type comes out",
    "steps": [
     {
      "kind": "code",
      "title": "Your own order",
      "id": "funcs-1",
      "text": "Run this, then add a second function called `beep` that prints `Beep!`, and call it twice.",
      "code": "#include <stdio.h>\n\nvoid greet(int number) {\n    printf(\"Robot %d, reporting!\\n\", number);\n}\n\nint main(void) {\n    greet(1);\n    greet(2);\n    return 0;\n}\n",
      "check": "const beeps = lines.filter(l => /^beep/i.test(l)).length;\nneed(has(/\\bbeep\\s*\\([^;{}]*\\)\\s*\\{/), \"Make a function called beep, above main.\");\nneed(beeps === 2, `I want Beep! twice. I found it ${beeps} times.`);",
      "solution": "#include <stdio.h>\n\nvoid greet(int number) {\n    printf(\"Robot %d, reporting!\\n\", number);\n}\n\nvoid beep(void) {\n    printf(\"Beep!\\n\");\n}\n\nint main(void) {\n    greet(1);\n    greet(2);\n    beep();\n    beep();\n    return 0;\n}",
      "hints": [
       "It takes nothing and gives nothing back: `void beep(void) {`.",
       "Call it from main with `beep();`."
      ]
     },
     {
      "kind": "predict",
      "title": "A copy goes in",
      "id": "funcs-2",
      "text": "",
      "code": "#include <stdio.h>\n\nvoid boost(int power) {\n    power = power + 10;\n}\n\nint main(void) {\n    int power = 5;\n    boost(power);\n    printf(\"%d\\n\", power);\n    return 0;\n}\n",
      "options": [
       "15",
       "5",
       "10",
       "Error"
      ],
      "why": "The function gets a **copy** of the number. It changes the copy, and then the copy disappears. The `power` in main never changed.",
      "answer": 1
     },
     {
      "kind": "code",
      "title": "Give it back",
      "id": "funcs-3",
      "text": "`to_cm` should turn inches into centimetres, but it's void, so nothing comes back. Fix the function. One inch is 2.54 cm.",
      "code": "#include <stdio.h>\n\nvoid to_cm(double inches) {\n    printf(\"%f\\n\", inches * 2.54);\n}\n\nint main(void) {\n    double cm = 0;\n    // When to_cm is fixed, write: cm = to_cm(10);\n    printf(\"%.1f cm\\n\", cm);\n    return 0;\n}\n",
      "check": "const r = test(`double a = to_cm(10); double b = to_cm(1); printf(\"\\\\n%.2f %.2f\\\\n\", a, b);`);\nneed(r.lines.at(-1) === \"25.40 2.54\", `to_cm(10) should give back 25.4 and to_cm(1) should give 2.54. I got: ${r.lines.at(-1)}`);\nneed(/25\\.4/.test(lines.at(-1)), \"Now use it in main, so the last line says 25.4 cm.\");",
      "solution": "#include <stdio.h>\n\ndouble to_cm(double inches) {\n    return inches * 2.54;\n}\n\nint main(void) {\n    double cm = 0;\n    cm = to_cm(10);\n    printf(\"%.1f cm\\n\", cm);\n    return 0;\n}",
      "hints": [
       "Two changes: the type in front of the name, and `return` in place of `printf`."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: motor limits",
      "id": "funcs-4",
      "text": "A motor takes a speed from -100 to 100. Write `int limit(int speed)`. It gives back the speed, but never more than 100 and never less than -100.\n\n- `limit(50)` is 50\n- `limit(250)` is 100\n- `limit(-300)` is -100",
      "code": "#include <stdio.h>\n\nint limit(int speed) {\n    return speed;\n}\n\nint main(void) {\n    printf(\"%d\\n\", limit(50));\n    printf(\"%d\\n\", limit(250));\n    printf(\"%d\\n\", limit(-300));\n    return 0;\n}\n",
      "check": "const tries = [50, 250, -300, 100, -100, 101, 0];\nconst r = test(tries.map(n => `printf(\"\\\\n%d\", limit(${n}));`).join(\"\\n\"));\nconst got = r.lines.filter(l => /^-?\\d+$/.test(l)).map(Number).slice(-tries.length);\ntries.forEach((n, i) => { const want = Math.max(-100, Math.min(100, n)); need(got[i] === want, `limit(${n}) should give back ${want}. I got ${got[i]}.`); });",
      "solution": "#include <stdio.h>\n\nint limit(int speed) {\n    if (speed > 100) {\n        return 100;\n    }\n    if (speed < -100) {\n        return -100;\n    }\n    return speed;\n}\n\nint main(void) {\n    printf(\"%d\\n\", limit(50));\n    printf(\"%d\\n\", limit(250));\n    printf(\"%d\\n\", limit(-300));\n    return 0;\n}",
      "hints": [
       "Use an `if` for too fast, and another for too fast backwards.",
       "`if (speed > 100) { return 100; }`. The function ends as soon as it returns."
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
     "code": "#include <stdio.h>\n\nint twice(int n) {\n    return n * 2;\n}\n\nint main(void) {\n    printf(\"%d\\n\", twice(twice(3)));\n    return 0;\n}\n",
     "options": [
      "6",
      "12",
      "9",
      "33"
     ],
     "why": "The inside one runs first: twice(3) is 6. Then twice(6) is 12.",
     "answer": 1
    },
    "learn": [
     {
      "kind": "learn",
      "title": "Functions with types",
      "text": "Say you work out an area in three places. You copy the sum three times. Then you find a mistake in it, and now you have three places to repair. Put the sum in a **function**, and there's only one place.\n\nPython: `def add(a, b):`. C: `int add(int a, int b)`.\n\nIt says three things. The first `int` is the type it **gives back**. `add` is the name. In the brackets is every input, each with its own type.\n\nIf a function gives nothing back, write `void` in front. If it takes nothing, write `(void)` after the name.\n\nC reads your file from the top, so write a function **above** the place where you use it. That's why `main` usually comes last.\n\n**When you'd use it:** Make a function when you're about to copy code, or when a few lines do one job that has a good name. Then `main` reads like a plan: `find_wall(); turn(); go_home();`.\n\n**When not to bother:** A single clear line that you use once doesn't need its own function.",
      "walk": "#include <stdio.h>\n\nint square(int n) {\n    int answer = n * n;\n    return answer;\n}\n\nint main(void) {\n    int side = 4;\n    int area = square(side);\n    printf(\"%d\\n\", area);\n    return 0;\n}",
      "short": "`type name(type input) { return value; }`. Use `void` for \"nothing\". Write it above the place that uses it.",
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
        "The program always starts at main, even though square is higher up."
       ],
       [
        9,
        [
         [
          "in",
          "main"
         ],
         [
          "side",
          "4"
         ]
        ],
        "",
        "Make side."
       ],
       [
        3,
        [
         [
          "in",
          "square"
         ],
         [
          "n",
          "4"
         ]
        ],
        "",
        "Jump up to square. Its box n gets a copy of side."
       ],
       [
        4,
        [
         [
          "in",
          "square"
         ],
         [
          "n",
          "4"
         ],
         [
          "answer",
          "16"
         ]
        ],
        "",
        "Work out 4 * 4."
       ],
       [
        5,
        [
         [
          "in",
          "square"
         ],
         [
          "gives back",
          "16"
         ]
        ],
        "",
        "Hand 16 back. n and answer disappear."
       ],
       [
        10,
        [
         [
          "in",
          "main"
         ],
         [
          "side",
          "4"
         ],
         [
          "area",
          "16"
         ]
        ],
        "",
        "Back in main. The 16 goes into area."
       ],
       [
        11,
        [
         [
          "in",
          "main"
         ],
         [
          "side",
          "4"
         ],
         [
          "area",
          "16"
         ]
        ],
        "16\n",
        "Show it."
       ]
      ],
      "ask": [
       "what is stack overflow",
       "make a function",
       "what is a function",
       "what does void mean",
       "return",
       "def in C"
      ]
     },
     {
      "kind": "learn",
      "title": "A function gets copies",
      "text": "Imagine that any function could change your variables without telling you. If `power` was suddenly wrong, you'd have to search every function in the program. C protects you from that. (Arrays are different. You'll see why in \"Pointers and arrays\".)\n\nWhen you call `rest(power)`, C doesn't hand over the box called power. It makes a **new** box and copies the number into it. The function works on its own box. When it ends, that box is gone.\n\nSo a function can't change your variable by accident. If you want the new number, let the function `return` it, and store it yourself: `power = rest(power);`.\n\n**When you'd use it:** Let a function `return` its answer whenever there's **one** answer, like a safe speed or an average. Whoever reads `power = rest(power);` can see that power changes.\n\n**When not to bother:** If a function has to change two or three variables, `return` isn't enough. That's what pointers are for, in \"Under the hood\".",
      "walk": "#include <stdio.h>\n\nint rest(int power) {\n    power = power + 1;\n    return power;\n}\n\nint main(void) {\n    int power = 5;\n    rest(power);\n    printf(\"%d\\n\", power);\n    power = rest(power);\n    printf(\"%d\\n\", power);\n    return 0;\n}",
      "short": "A function works on copies. To keep its answer, store it: `x = f(x);`.",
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
        "Start at main."
       ],
       [
        9,
        [
         [
          "in",
          "main"
         ],
         [
          "power",
          "5"
         ]
        ],
        "",
        "This is main's box."
       ],
       [
        3,
        [
         [
          "in",
          "rest"
         ],
         [
          "power",
          "5"
         ]
        ],
        "",
        "rest gets its own box with a copy. It has the same name, but it's another box."
       ],
       [
        4,
        [
         [
          "in",
          "rest"
         ],
         [
          "power",
          "6"
         ]
        ],
        "",
        "The copy changes."
       ],
       [
        5,
        [
         [
          "in",
          "rest"
         ],
         [
          "gives back",
          "6"
         ]
        ],
        "",
        "Hand 6 back."
       ],
       [
        10,
        [
         [
          "in",
          "main"
         ],
         [
          "power",
          "5"
         ]
        ],
        "",
        "Nobody stored the 6, so it's lost. main's box is still 5."
       ],
       [
        11,
        [
         [
          "in",
          "main"
         ],
         [
          "power",
          "5"
         ]
        ],
        "5\n",
        "Still 5."
       ],
       [
        3,
        [
         [
          "in",
          "rest"
         ],
         [
          "power",
          "5"
         ]
        ],
        "",
        "Call it again."
       ],
       [
        4,
        [
         [
          "in",
          "rest"
         ],
         [
          "power",
          "6"
         ]
        ],
        "",
        "The copy changes."
       ],
       [
        5,
        [
         [
          "in",
          "rest"
         ],
         [
          "gives back",
          "6"
         ]
        ],
        "",
        "Hand 6 back."
       ],
       [
        12,
        [
         [
          "in",
          "main"
         ],
         [
          "power",
          "6"
         ]
        ],
        "",
        "This time the 6 is stored."
       ],
       [
        13,
        [
         [
          "in",
          "main"
         ],
         [
          "power",
          "6"
         ]
        ],
        "6\n",
        "Now it's 6."
       ]
      ],
      "ask": [
       "why does my function not change my variable",
       "variable did not change"
      ]
     }
    ]
   },
   {
    "id": "arrays",
    "title": "Arrays",
    "glyph": "int a[5];",
    "blurb": "A row of boxes with a fixed size",
    "steps": [
     {
      "kind": "code",
      "title": "Walk along the row",
      "id": "arrays-1",
      "text": "Run this. Then change one reading, and change the loop so it prints them backwards.\n\n`#define SIZE 5` gives a number a name. It has no `=` and no `;`.",
      "code": "#include <stdio.h>\n\n#define SIZE 5\n\nint main(void) {\n    int readings[SIZE] = {23, 25, 21, 90, 24};\n    for (int i = 0; i < SIZE; i++) {\n        printf(\"reading %d is %d\\n\", i, readings[i]);\n    }\n    return 0;\n}\n"
     },
     {
      "kind": "code",
      "title": "One step too far",
      "id": "arrays-2",
      "text": "Run this and read the message. The loop goes one box too far. Fix it so it prints the total, 60.",
      "code": "#include <stdio.h>\n\nint main(void) {\n    int laps[3] = {10, 20, 30};\n    int total = 0;\n    for (int i = 0; i <= 3; i++) {\n        total += laps[i];\n    }\n    printf(\"%d\\n\", total);\n    return 0;\n}\n",
      "check": "need(numbers(out).at(-1) === 60, `The total should be 60. You printed: ${out.trim()}`);\nneed(numbers(withValues({laps: \"{1, 2, 3}\"}).out).at(-1) === 6, \"When I changed the laps to 1, 2 and 3, I wanted 6. Add them up from the array.\");",
      "solution": "#include <stdio.h>\n\nint main(void) {\n    int laps[3] = {10, 20, 30};\n    int total = 0;\n    for (int i = 0; i < 3; i++) {\n        total += laps[i];\n    }\n    printf(\"%d\\n\", total);\n    return 0;\n}",
      "hints": [
       "The boxes are 0, 1 and 2. Which `i` is one too many?"
      ]
     },
     {
      "kind": "predict",
      "title": "Boxes you didn't fill",
      "id": "arrays-3",
      "text": "",
      "code": "#include <stdio.h>\n\nint main(void) {\n    int a[5] = {7, 8};\n    printf(\"%d %d\\n\", a[1], a[4]);\n    return 0;\n}\n",
      "options": [
       "7 8",
       "8 8",
       "8 0",
       "Error"
      ],
      "why": "If you fill only some of the boxes, C puts 0 in the rest. If you write no `{ }` at all, they could hold anything.",
      "answer": 2
     },
     {
      "kind": "code",
      "title": "Final challenge: average of any array",
      "id": "arrays-4",
      "text": "Write `double average(int values[], int size)`. It gives back the average, decimals included.\n\nWhen an array goes into a function, the size has to go in too, because the function can't find it out.",
      "code": "#include <stdio.h>\n\ndouble average(int values[], int size) {\n    return 0;\n}\n\nint main(void) {\n    int light[4] = {10, 20, 30, 45};\n    printf(\"%.2f\\n\", average(light, 4));\n    return 0;\n}\n",
      "check": "const r = test(`int a[4] = {10, 20, 30, 45}; int b[2] = {1, 2}; int c[1] = {-7}; double x = average(a, 4), y = average(b, 2), z = average(c, 1); printf(\"\\\\n%.2f %.2f %.2f\\\\n\", x, y, z);`);\nconst [x, y, z] = numbers(r.lines.at(-1));\nneed(x === 26.25, `The average of 10, 20, 30, 45 is 26.25. I got ${x}.${x === 26 ? \" The decimals got lost. Is it int divided by int?\" : \" Does your loop start at box 0 and stop before box number size?\"}`);\nneed(y === 1.5, `The average of 1 and 2 is 1.5. I got ${y}. Does your loop go one box too far?`);\nneed(z === -7, `The average of just -7 is -7. I got ${z}.`);",
      "solution": "#include <stdio.h>\n\ndouble average(int values[], int size) {\n    double total = 0;\n    for (int i = 0; i < size; i++) {\n        total += values[i];\n    }\n    return total / size;\n}\n\nint main(void) {\n    int light[4] = {10, 20, 30, 45};\n    printf(\"%.2f\\n\", average(light, 4));\n    return 0;\n}",
      "hints": [
       "Add everything up in a loop: start at 0 and go on while `i < size`.",
       "Make the total a `double`. Then the division keeps its decimals."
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
     "code": "#include <stdio.h>\n\nint main(void) {\n    int a[3] = {10, 20, 30};\n    a[0] = a[2] + 1;\n    printf(\"%d %d\\n\", a[0], a[1]);\n    return 0;\n}\n",
     "options": [
      "10 20",
      "31 20",
      "21 30",
      "Error"
     ],
     "why": "Counting starts at 0, so `a[2]` is 30. That plus 1 goes into `a[0]`.",
     "answer": 1
    },
    "learn": [
     {
      "kind": "learn",
      "title": "Arrays can't grow",
      "text": "You want to remember 4 speeds. You could make `s1`, `s2`, `s3` and `s4`. But no loop can walk over four different names, and with 100 speeds you'd give up.\n\nAn **array** is one name for a whole row of boxes, side by side in memory. You choose the type and the size when you make it. A Python list can grow, shrink and mix types. A C array can't.\n\n`int speeds[4] = {10, 20, 30, 40};` makes 4 ints. They are numbered 0 to 3.\n\nAn array doesn't know how long it is. There's no `len()`. So C programmers keep the size in a variable or a name, and pass it along with the array.\n\nWhat about `speeds[4]`? That box doesn't exist. This kit can usually stop you with a message. Most compilers let it through, and your program quietly reads or breaks whatever is next in memory. That's one of the most famous bugs in C.\n\n**When you'd use it:** Use an array for many things of the **same kind** when you know how many: 7 days, 8 sensors, 9 squares of a board.\n\n**When not to bother:** A speed and a battery level are different things, so two variables are clearer. If you can't know the size, you'll need memory that you borrow. That comes later, in \"Under the hood\".",
      "walk": "#include <stdio.h>\n\nint main(void) {\n    int a[3] = {5, 8, 2};\n    int most = a[0];\n    for (int i = 1; i < 3; i++) {\n        if (a[i] > most) {\n            most = a[i];\n        }\n    }\n    printf(\"%d\\n\", most);\n    return 0;\n}",
      "short": "`int a[3] = {5, 8, 2};` makes boxes `a[0]`, `a[1]` and `a[2]`. The size never changes, and you have to remember it yourself.",
      "trace": [
       [
        4,
        [
         [
          "a",
          "{5, 8, 2}"
         ]
        ],
        "",
        "Three boxes in a row."
       ],
       [
        5,
        [
         [
          "a",
          "{5, 8, 2}"
         ],
         [
          "most",
          "5"
         ]
        ],
        "",
        "Start with the first one."
       ],
       [
        6,
        [
         [
          "a",
          "{5, 8, 2}"
         ],
         [
          "most",
          "5"
         ],
         [
          "i",
          "1"
         ]
        ],
        "",
        "Look at the box numbered 1."
       ],
       [
        7,
        [
         [
          "a",
          "{5, 8, 2}"
         ],
         [
          "most",
          "5"
         ],
         [
          "i",
          "1"
         ]
        ],
        "",
        "Is 8 more than 5? Yes."
       ],
       [
        8,
        [
         [
          "a",
          "{5, 8, 2}"
         ],
         [
          "most",
          "8"
         ],
         [
          "i",
          "1"
         ]
        ],
        "",
        "So 8 is the biggest so far."
       ],
       [
        6,
        [
         [
          "a",
          "{5, 8, 2}"
         ],
         [
          "most",
          "8"
         ],
         [
          "i",
          "2"
         ]
        ],
        "",
        "Look at the box numbered 2."
       ],
       [
        7,
        [
         [
          "a",
          "{5, 8, 2}"
         ],
         [
          "most",
          "8"
         ],
         [
          "i",
          "2"
         ]
        ],
        "",
        "Is 2 more than 8? No."
       ],
       [
        6,
        [
         [
          "a",
          "{5, 8, 2}"
         ],
         [
          "most",
          "8"
         ]
        ],
        "",
        "i would be 3, and 3 < 3 is false. The loop ends."
       ],
       [
        11,
        [
         [
          "a",
          "{5, 8, 2}"
         ],
         [
          "most",
          "8"
         ]
        ],
        "8\n",
        "Show the biggest."
       ]
      ],
      "ask": [
       "what is an array",
       "list",
       "make a list",
       "how long is an array",
       "add to a list",
       "first item"
      ]
     },
     {
      "kind": "learn",
      "title": "Give an array to a function",
      "text": "Your loop adds up 3 laps. Next you need the same for 5 speeds. You could copy the loop and change the names, or write **one** function that adds up any row of ints, however long it is.\n\nWrite empty square brackets after the name, and take the size as a second input:\n\n`int total(int values[], int size)`\n\nThe size is needed because the function can't find it out. For the same reason, this kit can't stop you there if you go one box too far. You just get a strange number, so check your loop. When you call it, use only the array's name: `total(laps, 3)`.\n\nOne more handy thing. If you fill only some of the boxes, like `int a[4] = {5};`, C puts 0 in the others. With no `{ }` at all, they could hold anything.\n\n**When you'd use it:** Use it for jobs you do with lots of lists: total, average, biggest, print them all.",
      "walk": "#include <stdio.h>\n\nint total(int values[], int size) {\n    int sum = 0;\n    for (int i = 0; i < size; i++) {\n        sum += values[i];\n    }\n    return sum;\n}\n\nint main(void) {\n    int laps[3] = {4, 6};\n    int all = total(laps, 3);\n    printf(\"%d\\n\", all);\n    return 0;\n}",
      "short": "`int f(int values[], int size)`, called with `f(laps, 3)`. Boxes you don't fill in `{ }` become 0.",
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
        "Start at main."
       ],
       [
        12,
        [
         [
          "in",
          "main"
         ],
         [
          "laps",
          "{4, 6, 0}"
         ]
        ],
        "",
        "We gave two numbers. C puts 0 in the last box."
       ],
       [
        3,
        [
         [
          "in",
          "total"
         ],
         [
          "size",
          "3"
         ]
        ],
        "",
        "values is the laps array. size says how many boxes."
       ],
       [
        4,
        [
         [
          "in",
          "total"
         ],
         [
          "size",
          "3"
         ],
         [
          "sum",
          "0"
         ]
        ],
        "",
        "Nothing added yet."
       ],
       [
        5,
        [
         [
          "in",
          "total"
         ],
         [
          "size",
          "3"
         ],
         [
          "sum",
          "0"
         ],
         [
          "i",
          "0"
         ]
        ],
        "",
        "Box 0."
       ],
       [
        6,
        [
         [
          "in",
          "total"
         ],
         [
          "size",
          "3"
         ],
         [
          "sum",
          "4"
         ],
         [
          "i",
          "0"
         ]
        ],
        "",
        "Add 4."
       ],
       [
        5,
        [
         [
          "in",
          "total"
         ],
         [
          "size",
          "3"
         ],
         [
          "sum",
          "4"
         ],
         [
          "i",
          "1"
         ]
        ],
        "",
        "Box 1."
       ],
       [
        6,
        [
         [
          "in",
          "total"
         ],
         [
          "size",
          "3"
         ],
         [
          "sum",
          "10"
         ],
         [
          "i",
          "1"
         ]
        ],
        "",
        "Add 6."
       ],
       [
        5,
        [
         [
          "in",
          "total"
         ],
         [
          "size",
          "3"
         ],
         [
          "sum",
          "10"
         ],
         [
          "i",
          "2"
         ]
        ],
        "",
        "Box 2."
       ],
       [
        6,
        [
         [
          "in",
          "total"
         ],
         [
          "size",
          "3"
         ],
         [
          "sum",
          "10"
         ],
         [
          "i",
          "2"
         ]
        ],
        "",
        "Add 0."
       ],
       [
        5,
        [
         [
          "in",
          "total"
         ],
         [
          "size",
          "3"
         ],
         [
          "sum",
          "10"
         ]
        ],
        "",
        "i would be 3, so the loop ends."
       ],
       [
        8,
        [
         [
          "in",
          "total"
         ],
         [
          "gives back",
          "10"
         ]
        ],
        "",
        "Hand back the sum."
       ],
       [
        13,
        [
         [
          "in",
          "main"
         ],
         [
          "laps",
          "{4, 6, 0}"
         ],
         [
          "all",
          "10"
         ]
        ],
        "",
        "Store it."
       ],
       [
        14,
        [
         [
          "in",
          "main"
         ],
         [
          "laps",
          "{4, 6, 0}"
         ],
         [
          "all",
          "10"
         ]
        ],
        "10\n",
        "Show it."
       ]
      ],
      "ask": [
       "array in a function",
       "pass a list",
       "add up a list"
      ]
     }
    ]
   },
   {
    "id": "text",
    "title": "Text",
    "glyph": "char name[20]",
    "blurb": "Text is a row of characters",
    "steps": [
     {
      "kind": "code",
      "title": "One letter at a time",
      "id": "text-1",
      "text": "Run this. Then make it print the word backwards.",
      "code": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char word[] = \"robot\";\n    int size = strlen(word);\n    for (int i = 0; i < size; i++) {\n        printf(\"%c-\", word[i]);\n    }\n    printf(\"\\n\");\n    return 0;\n}\n"
     },
     {
      "kind": "predict",
      "title": "Letters are numbers",
      "id": "text-2",
      "text": "",
      "code": "#include <stdio.h>\n\nint main(void) {\n    char c = 'A';\n    c = c + 2;\n    printf(\"%c\\n\", c);\n    return 0;\n}\n",
      "options": [
       "A2",
       "C",
       "67",
       "Error"
      ],
      "why": "Every character is stored as a number. 'A' is 65, 'B' is 66 and 'C' is 67. `%c` shows it as a letter, and `%d` would show 67.",
      "answer": 1
     },
     {
      "kind": "code",
      "title": "The right password",
      "id": "text-3",
      "text": "This door should open for `toolbox`, but it won't compile. `==` can't compare text in C. Use `strcmp`.",
      "code": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char word[20];\n    printf(\"Password? \");\n    scanf(\"%19s\", word);\n    if (word == \"toolbox\") {\n        printf(\"Open\\n\");\n    } else {\n        printf(\"Locked\\n\");\n    }\n    return 0;\n}\n",
      "check": "need(run(\"toolbox\").lines.at(-1).endsWith(\"Open\"), \"When I typed toolbox, I wanted Open.\");\nneed(run(\"tool\").lines.at(-1).endsWith(\"Locked\"), \"When I typed tool, I wanted Locked.\");\nneed(run(\"zebra\").lines.at(-1).endsWith(\"Locked\"), \"When I typed zebra, I wanted Locked.\");",
      "solution": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char word[20];\n    printf(\"Password? \");\n    scanf(\"%19s\", word);\n    if (strcmp(word, \"toolbox\") == 0) {\n        printf(\"Open\\n\");\n    } else {\n        printf(\"Locked\\n\");\n    }\n    return 0;\n}",
      "hints": [
       "`strcmp(a, b)` gives 0 when the two are the same.",
       "`if (strcmp(word, \"toolbox\") == 0) {`"
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: count a letter",
      "id": "text-4",
      "text": "Write `int count_letter(char text[], char letter)`. It gives back how many times the letter is in the text.\n\n`count_letter(\"robot\", 'o')` is 2.",
      "code": "#include <stdio.h>\n\nint count_letter(char text[], char letter) {\n    return 0;\n}\n\nint main(void) {\n    printf(\"%d\\n\", count_letter(\"robot\", 'o'));\n    printf(\"%d\\n\", count_letter(\"banana\", 'a'));\n    return 0;\n}\n",
      "check": "const tries = [[\"robot\", \"o\", 2], [\"banana\", \"a\", 3], [\"banana\", \"z\", 0], [\"\", \"a\", 0], [\"x\", \"x\", 1], [\"xyx\", \"x\", 2]];\nconst r = test(tries.map(([t, c]) => `printf(\"\\\\n%d\", count_letter(\"${t}\", '${c}'));`).join(\"\\n\"));\nconst got = r.lines.filter(l => /^-?\\d+$/.test(l)).map(Number).slice(-tries.length);\ntries.forEach(([t, c, want], i) => need(got[i] === want, `count_letter(\"${t}\", '${c}') should be ${want}. I got ${got[i]}.`));",
      "solution": "#include <stdio.h>\n\nint count_letter(char text[], char letter) {\n    int count = 0;\n    for (int i = 0; text[i] != '\\0'; i++) {\n        if (text[i] == letter) {\n            count++;\n        }\n    }\n    return count;\n}\n\nint main(void) {\n    printf(\"%d\\n\", count_letter(\"robot\", 'o'));\n    printf(\"%d\\n\", count_letter(\"banana\", 'a'));\n    return 0;\n}",
      "hints": [
       "Loop until you reach `'\\0'`, or until `strlen(text)`.",
       "Compare one character at a time: `if (text[i] == letter)`. For single characters, `==` is fine."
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
     "code": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char word[10] = \"robot\";\n    word[0] = 'R';\n    printf(\"%s %d\\n\", word, (int)strlen(word));\n    return 0;\n}\n",
     "options": [
      "robot 5",
      "Robot 10",
      "Robot 5",
      "Robot 6"
     ],
     "why": "`word[0]` is the first character. `strlen` counts the letters, not the size of the array.",
     "answer": 2
    },
    "learn": [
     {
      "kind": "learn",
      "title": "The hidden zero",
      "text": "A robot should say its name, and a remote control sends the word `left`. So how do you keep a word in C? There's no string type. Text is an array of `char`, one character in each box.\n\nSo how does `printf` know where the text ends? There's a hidden character after the last letter. It's written `'\\0'` and it means \"stop here\". `\"Bot\"` has 3 letters but needs **4** boxes.\n\nThat's why you leave room: `char name[20]` can hold up to 19 letters.\n\nThe helpers live in `<string.h>`:\n\n- `strlen(s)` counts the letters\n- `strcmp(a, b)` gives 0 when two texts are the same. `==` doesn't work on text\n- `strcpy(to, from)` copies text into an array\n\n**When you'd use it:** Use it for names, messages and commands that people type.\n\n**When not to bother:** If there are only a few choices, like stop, drive and turn, don't store them as words. Numbers with names are faster and easier to compare. You'll meet them in the topic \"Switch and enum\".",
      "walk": "#include <stdio.h>\n\nint main(void) {\n    char s[4] = \"Bot\";\n    int n = 0;\n    while (s[n] != '\\0') {\n        n++;\n    }\n    printf(\"%d\\n\", n);\n    return 0;\n}",
      "short": "Text is a `char` array with a hidden `'\\0'` at the end. Leave one extra box for it. Compare with `strcmp(a, b) == 0`.",
      "trace": [
       [
        4,
        [
         [
          "s",
          "B o t \\0"
         ]
        ],
        "",
        "Three letters and the hidden zero fill 4 boxes."
       ],
       [
        5,
        [
         [
          "s",
          "B o t \\0"
         ],
         [
          "n",
          "0"
         ]
        ],
        "",
        "Start counting at box 0."
       ],
       [
        6,
        [
         [
          "s",
          "B o t \\0"
         ],
         [
          "n",
          "0"
         ]
        ],
        "",
        "s[0] is B, not the zero. Go in."
       ],
       [
        7,
        [
         [
          "s",
          "B o t \\0"
         ],
         [
          "n",
          "1"
         ]
        ],
        "",
        "Move on."
       ],
       [
        6,
        [
         [
          "s",
          "B o t \\0"
         ],
         [
          "n",
          "1"
         ]
        ],
        "",
        "s[1] is o. Go in."
       ],
       [
        7,
        [
         [
          "s",
          "B o t \\0"
         ],
         [
          "n",
          "2"
         ]
        ],
        "",
        "Move on."
       ],
       [
        6,
        [
         [
          "s",
          "B o t \\0"
         ],
         [
          "n",
          "2"
         ]
        ],
        "",
        "s[2] is t. Go in."
       ],
       [
        7,
        [
         [
          "s",
          "B o t \\0"
         ],
         [
          "n",
          "3"
         ]
        ],
        "",
        "Move on."
       ],
       [
        6,
        [
         [
          "s",
          "B o t \\0"
         ],
         [
          "n",
          "3"
         ]
        ],
        "",
        "s[3] is the hidden zero. Stop."
       ],
       [
        9,
        [
         [
          "s",
          "B o t \\0"
         ],
         [
          "n",
          "3"
         ]
        ],
        "3\n",
        "This is exactly what strlen does."
       ]
      ],
      "ask": [
       "text in C",
       "string",
       "compare two words",
       "strcmp",
       "length of text",
       "store a name",
       "copy text"
      ]
     },
     {
      "kind": "learn",
      "title": "Letters are numbers",
      "text": "How do you check that something is a small letter? You could compare it with a, then b, then c, 26 times. There's a much shorter way, because to a computer letters **are** numbers.\n\nEvery character has one: `'A'` is 65, `'B'` is 66, and so on. `'a'` is 97, and the small letters follow it in order.\n\nA `char` holds that number. `%c` shows it as a letter and `%d` shows the number.\n\nThat means you can do sums with letters. `'A' + 1` is `'B'`. You can compare them too: `c >= 'a' && c <= 'z'` asks if c is a small letter.\n\nUse single quotes for one character, `'a'`, and double quotes for text, `\"a\"`.\n\n**When you'd use it:** Use it for secret codes, for counting how often each letter appears, or to turn the character `'7'` into the number 7 with `'7' - '0'`.\n\n**When not to bother:** Don't learn the numbers by heart, and don't write 97 in your code. `'a'` means the same, and everybody can read it.",
      "walk": "#include <stdio.h>\n\nint main(void) {\n    char c = 'D';\n    printf(\"%c %d\\n\", c, c);\n    c = c - 1;\n    printf(\"%c %d\\n\", c, c);\n    return 0;\n}",
      "short": "A `char` is a small number. `%c` shows the letter and `%d` the number. `c + 1` is the next letter.",
      "trace": [
       [
        4,
        [
         [
          "c",
          "'D'"
         ]
        ],
        "",
        "Really the box holds 68."
       ],
       [
        5,
        [
         [
          "c",
          "'D'"
         ]
        ],
        "D 68\n",
        "The same box, shown in two ways."
       ],
       [
        6,
        [
         [
          "c",
          "'C'"
         ]
        ],
        "",
        "68 - 1 is 67."
       ],
       [
        7,
        [
         [
          "c",
          "'C'"
         ]
        ],
        "C 67\n",
        "67 is C, the letter before D."
       ]
      ],
      "ask": [
       "letter to number",
       "next letter",
       "ascii",
       "what is a char"
      ]
     }
    ]
   },
   {
    "id": "structs",
    "title": "Structs",
    "glyph": "robot.speed",
    "blurb": "Keep things together that belong together",
    "steps": [
     {
      "kind": "code",
      "title": "Meet the robots",
      "id": "structs-1",
      "text": "Run this. Then add a part called `wheels`, give each robot a number of wheels, and print it.\n\n`char name[10];` is text inside the struct.",
      "code": "#include <stdio.h>\n\ntypedef struct {\n    char name[10];\n    int speed;\n} Robot;\n\nint main(void) {\n    Robot a = {\"Bolt\", 50};\n    Robot b = {\"Zip\", 90};\n    printf(\"%s goes at %d\\n\", a.name, a.speed);\n    printf(\"%s goes at %d\\n\", b.name, b.speed);\n    return 0;\n}\n"
     },
     {
      "kind": "code",
      "title": "A struct goes in",
      "id": "structs-2",
      "text": "Write `int area(Box b)`, which gives back width times height.",
      "code": "#include <stdio.h>\n\ntypedef struct {\n    int width;\n    int height;\n} Box;\n\nint main(void) {\n    Box floor = {6, 7};\n    printf(\"%d\\n\", floor.width);\n    return 0;\n}\n",
      "check": "const r = test(`Box p = {6, 7}; Box q = {1, 9}; int x = area(p), y = area(q); printf(\"\\\\n%d %d\\\\n\", x, y);`);\nneed(r.lines.at(-1) === \"42 9\", `A 6 by 7 box has area 42, and a 1 by 9 box has area 9. I got: ${r.lines.at(-1)}`);\nneed(numbers(out).includes(42), \"Now print area(floor) in main.\");",
      "solution": "#include <stdio.h>\n\ntypedef struct {\n    int width;\n    int height;\n} Box;\n\nint area(Box b) {\n    return b.width * b.height;\n}\n\nint main(void) {\n    Box floor = {6, 7};\n    printf(\"%d\\n\", area(floor));\n    return 0;\n}",
      "hints": [
       "It goes between the struct and main. It starts `int area(Box b) {`."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: find the fastest",
      "id": "structs-3",
      "text": "You have an array of robots. Print the name of the fastest one. It has to work if someone changes the robots.",
      "code": "#include <stdio.h>\n\ntypedef struct {\n    char name[10];\n    int speed;\n} Robot;\n\nint main(void) {\n    Robot team[3] = {{\"Bolt\", 50}, {\"Zip\", 90}, {\"Rusty\", 20}};\n\n    return 0;\n}\n",
      "check": "const who = r => r.lines.at(-1);\nneed(/\\bZip\\b/.test(who(run())) && !/Bolt|Rusty/.test(who(run())), `Zip is the fastest. Your last line was: ${who(run())}`);\nlet r = withValues({team: '{{\"Ada\", 95}, {\"Ben\", 90}, {\"Cy\", 20}}'});\nneed(/\\bAda\\b/.test(who(r)) && !/Ben|Cy/.test(who(r)), \"When I gave the first robot the highest speed, it wasn't picked.\");\nr = withValues({team: '{{\"Ada\", 5}, {\"Ben\", 9}, {\"Cy\", 20}}'});\nneed(/\\bCy\\b/.test(who(r)) && !/Ada|Ben/.test(who(r)), \"When I gave the last robot the highest speed, it wasn't picked.\");",
      "solution": "#include <stdio.h>\n\ntypedef struct {\n    char name[10];\n    int speed;\n} Robot;\n\nint main(void) {\n    Robot team[3] = {{\"Bolt\", 50}, {\"Zip\", 90}, {\"Rusty\", 20}};\n    int best = 0;\n    for (int i = 1; i < 3; i++) {\n        if (team[i].speed > team[best].speed) {\n            best = i;\n        }\n    }\n    printf(\"%s\\n\", team[best].name);\n    return 0;\n}",
      "hints": [
       "It's the same idea as finding the biggest number. Remember **which** box is best so far: `int best = 0;`.",
       "Compare with `if (team[i].speed > team[best].speed)`. Print `team[best].name` after the loop."
      ]
     }
    ],
    "flow": [
     "L1",
     1,
     "L2",
     2,
     3
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "",
     "code": "#include <stdio.h>\n\ntypedef struct {\n    int x;\n    int y;\n} Point;\n\nint main(void) {\n    Point a = {3, 4};\n    Point b = a;\n    b.x = 9;\n    printf(\"%d %d\\n\", a.x, b.x);\n    return 0;\n}\n",
     "options": [
      "9 9",
      "3 9",
      "3 3",
      "9 3"
     ],
     "why": "`b = a` copies the whole struct. After that they are two separate points, so changing b leaves a alone.",
     "answer": 1
    },
    "learn": [
     {
      "kind": "learn",
      "title": "Make your own type",
      "text": "A robot has a name, a speed and a battery. With loose variables, three robots need nine: `name1`, `speed1`, `battery1`, `name2` and so on. It's easy to mix up whose battery is whose. A **struct** puts everything about one robot in one box with labelled parts.\n\nFirst describe the type, above `main`. Nothing is made yet. It's a plan:\n\n`typedef struct { int speed; int battery; } Robot;`\n\nThen make as many as you like: `Robot r = {50, 100};`. Use a dot to reach a part: `r.speed`.\n\nIt's a bit like a Python class with no functions in it. The semicolon after `Robot` is easy to forget.\n\n**When you'd use it:** Use a struct when several values describe **one thing**: a player with lives and a score, a point with x and y, a date with day, month and year.\n\n**When not to bother:** One value on its own doesn't need a struct. And many values of the same kind, like 7 temperatures, fit better in an array.",
      "walk": "#include <stdio.h>\n\ntypedef struct {\n    int speed;\n    int battery;\n} Robot;\n\nint main(void) {\n    Robot a = {50, 100};\n    Robot b = {80, 60};\n    a.battery -= 30;\n    b.speed = a.speed;\n    printf(\"%d %d\\n\", a.battery, b.speed);\n    return 0;\n}",
      "short": "`typedef struct { int x; int y; } Point;` makes a new type. Make one with `Point p = {3, 4};` and use `p.x`.",
      "trace": [
       [
        9,
        [
         [
          "a.speed",
          "50"
         ],
         [
          "a.battery",
          "100"
         ]
        ],
        "",
        "Make a robot. The values fill the parts in order."
       ],
       [
        10,
        [
         [
          "a.speed",
          "50"
         ],
         [
          "a.battery",
          "100"
         ],
         [
          "b.speed",
          "80"
         ],
         [
          "b.battery",
          "60"
         ]
        ],
        "",
        "Make another one. It has its own parts."
       ],
       [
        11,
        [
         [
          "a.speed",
          "50"
         ],
         [
          "a.battery",
          "70"
         ],
         [
          "b.speed",
          "80"
         ],
         [
          "b.battery",
          "60"
         ]
        ],
        "",
        "Only a's battery changes."
       ],
       [
        12,
        [
         [
          "a.speed",
          "50"
         ],
         [
          "a.battery",
          "70"
         ],
         [
          "b.speed",
          "50"
         ],
         [
          "b.battery",
          "60"
         ]
        ],
        "",
        "Copy a's speed into b."
       ],
       [
        13,
        [
         [
          "a.speed",
          "50"
         ],
         [
          "a.battery",
          "70"
         ],
         [
          "b.speed",
          "50"
         ],
         [
          "b.battery",
          "60"
         ]
        ],
        "70 50\n",
        "Show one part of each."
       ]
      ],
      "ask": [
       "what is a struct",
       "group values together",
       "typedef",
       "class in C",
       "make an object"
      ]
     },
     {
      "kind": "learn",
      "title": "Structs in functions and arrays",
      "text": "Now you have a whole team. You could keep one array of speeds and another of batteries. But if you move a robot in one array and forget the other, robot 1 suddenly has someone else's battery. With **one array of structs**, everything about a robot stays together.\n\nThat works because your own type can go everywhere an `int` can go.\n\n- As an input: `int power(Robot r)`. The function gets a copy, and reaches the parts with a dot\n- In an array: `Robot team[2] = {{50, 100}, {80, 60}};`. Each robot has its own `{ }`\n\n`team[1]` is a whole robot, so `team[1].speed` is the speed of robot number 1. Read it from left to right: team, box 1, speed.\n\n**When you'd use it:** Use it for a list of things that each have parts: a high score table, the enemies in a game, the parts in a shop.",
      "walk": "#include <stdio.h>\n\ntypedef struct {\n    int speed;\n    int battery;\n} Robot;\n\nint power(Robot r) {\n    return r.speed + r.battery;\n}\n\nint main(void) {\n    Robot team[2] = {{50, 100}, {80, 60}};\n    for (int i = 0; i < 2; i++) {\n        printf(\"%d\\n\", power(team[i]));\n    }\n    return 0;\n}",
      "short": "`team[i].speed` is the speed of robot number i. A function takes a struct like any other type: `int power(Robot r)`.",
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
        "Start at main."
       ],
       [
        13,
        [
         [
          "in",
          "main"
         ],
         [
          "team[0]",
          "{50, 100}"
         ],
         [
          "team[1]",
          "{80, 60}"
         ]
        ],
        "",
        "Two robots in a row."
       ],
       [
        14,
        [
         [
          "in",
          "main"
         ],
         [
          "team[0]",
          "{50, 100}"
         ],
         [
          "team[1]",
          "{80, 60}"
         ],
         [
          "i",
          "0"
         ]
        ],
        "",
        "Robot number 0."
       ],
       [
        8,
        [
         [
          "in",
          "power"
         ],
         [
          "r.speed",
          "50"
         ],
         [
          "r.battery",
          "100"
         ]
        ],
        "",
        "r is a copy of team[0]."
       ],
       [
        9,
        [
         [
          "in",
          "power"
         ],
         [
          "gives back",
          "150"
         ]
        ],
        "",
        "50 + 100."
       ],
       [
        15,
        [
         [
          "in",
          "main"
         ],
         [
          "team[0]",
          "{50, 100}"
         ],
         [
          "team[1]",
          "{80, 60}"
         ],
         [
          "i",
          "0"
         ]
        ],
        "150\n",
        "Show it."
       ],
       [
        14,
        [
         [
          "in",
          "main"
         ],
         [
          "team[0]",
          "{50, 100}"
         ],
         [
          "team[1]",
          "{80, 60}"
         ],
         [
          "i",
          "1"
         ]
        ],
        "",
        "Robot number 1."
       ],
       [
        8,
        [
         [
          "in",
          "power"
         ],
         [
          "r.speed",
          "80"
         ],
         [
          "r.battery",
          "60"
         ]
        ],
        "",
        "Now r is a copy of team[1]."
       ],
       [
        9,
        [
         [
          "in",
          "power"
         ],
         [
          "gives back",
          "140"
         ]
        ],
        "",
        "80 + 60."
       ],
       [
        15,
        [
         [
          "in",
          "main"
         ],
         [
          "team[0]",
          "{50, 100}"
         ],
         [
          "team[1]",
          "{80, 60}"
         ],
         [
          "i",
          "1"
         ]
        ],
        "140\n",
        "Show it."
       ]
      ],
      "ask": [
       "list of structs",
       "struct in a function"
      ]
     }
    ]
   },
   {
    "id": "modes",
    "title": "Switch and enum",
    "glyph": "switch (mode) {",
    "blurb": "Give names to choices",
    "steps": [
     {
      "kind": "code",
      "title": "Try the modes",
      "id": "modes-1",
      "text": "Change `mode` to each of the three names. Then add a fourth mode called `DANCING`, with its own case.",
      "code": "#include <stdio.h>\n\ntypedef enum { STOPPED, DRIVING, TURNING } Mode;\n\nint main(void) {\n    Mode mode = DRIVING;\n    switch (mode) {\n        case STOPPED:\n            printf(\"Motors off\\n\");\n            break;\n        case DRIVING:\n            printf(\"Both motors forward\\n\");\n            break;\n        case TURNING:\n            printf(\"One motor forward, one back\\n\");\n            break;\n        default:\n            printf(\"I don't know that mode\\n\");\n    }\n    return 0;\n}\n"
     },
     {
      "kind": "code",
      "title": "The leaky switch",
      "id": "modes-2",
      "text": "A traffic light should say one thing for each colour. This one says too much. Fix it.",
      "code": "#include <stdio.h>\n\nvoid light(char colour) {\n    switch (colour) {\n        case 'r':\n            printf(\"stop\\n\");\n        case 'y':\n            printf(\"wait\\n\");\n        case 'g':\n            printf(\"go\\n\");\n        default:\n            printf(\"broken\\n\");\n    }\n}\n\nint main(void) {\n    light('r');\n    light('g');\n    return 0;\n}\n",
      "check": "const say = c => test(`light('${c}');`).lines.join(\" \");\nfor (const [c, want] of [[\"r\", \"stop\"], [\"y\", \"wait\"], [\"g\", \"go\"], [\"x\", \"broken\"]]) need(say(c) === want, `light('${c}') should print only ${want}. I got: ${say(c)}`);",
      "solution": "#include <stdio.h>\n\nvoid light(char colour) {\n    switch (colour) {\n        case 'r':\n            printf(\"stop\\n\");\n            break;\n        case 'y':\n            printf(\"wait\\n\");\n            break;\n        case 'g':\n            printf(\"go\\n\");\n            break;\n        default:\n            printf(\"broken\\n\");\n    }\n}\n\nint main(void) {\n    light('r');\n    light('g');\n    return 0;\n}",
      "hints": [
       "What stops a case from running on into the next one?"
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: button robot",
      "id": "modes-3",
      "text": "Ask for one letter at a time and keep track of the robot's speed, which starts at 0.\n\n- `f` adds 10 (faster)\n- `s` takes away 10 (slower), but never goes below 0\n- `x` sets the speed to 0\n- `q` quits\n\nPrint the speed after each letter. When it quits, print `bye`. Ignore other letters.\n\n`scanf(\" %c\", &key);` reads one letter. The space before `%c` skips the Enter key.",
      "answers": [
       "f",
       "f",
       "q"
      ],
      "code": "#include <stdio.h>\n#include <stdbool.h>\n\nint main(void) {\n    int speed = 0;\n    char key = ' ';\n\n    return 0;\n}\n",
      "check": "const last = (...k) => { const r = run(...k), l = r.lines.at(-1); need(/bye/i.test(l), `I typed ${k.join(\", \")} and want bye at the end. I got: ${l}`); \n  // What was printed after the last letter but one, without the question that every round starts with.\n  const now = run_partly(k.slice(0, -1)).out, ask = run_partly([]).out, was = run_partly(k.slice(0, -2)).out;\n  let added = now.slice(was.length); if (ask && added.endsWith(ask)) added = added.slice(0, -ask.length);\n  return numbers(added).at(-1) ?? numbers(now.slice(was.length)).at(-1); };\nneed(last(\"f\", \"f\", \"f\", \"q\") === 30, \"Print the speed after every letter. After f, f, f it should be 30.\");\nneed(last(\"f\", \"f\", \"s\", \"q\") === 10, \"After f, f, s the speed should be 10.\");\nneed(last(\"f\", \"s\", \"s\", \"q\") === 0, \"The speed should never go below 0. I typed f, s, s.\");\nneed(last(\"f\", \"f\", \"x\", \"q\") === 0, \"After x the speed should be 0.\");\nneed(last(\"f\", \"f\", \"x\", \"f\", \"q\") === 10, \"After f, f, x, f the speed should be 10.\");\nneed(last(\"f\", \"f\", \"k\", \"q\") === 20, \"Ignore other letters. After f, f, k the speed should still be 20.\");",
      "solution": "#include <stdio.h>\n#include <stdbool.h>\n\nint main(void) {\n    int speed = 0;\n    char key;\n    bool running = true;\n    while (running) {\n        printf(\"key: \");\n        scanf(\" %c\", &key);\n        switch (key) {\n            case 'f':\n                speed += 10;\n                break;\n            case 's':\n                if (speed > 0) {\n                    speed -= 10;\n                }\n                break;\n            case 'x':\n                speed = 0;\n                break;\n            case 'q':\n                running = false;\n                break;\n        }\n        if (running) {\n            printf(\"speed %d\\n\", speed);\n        }\n    }\n    printf(\"bye\\n\");\n    return 0;\n}",
      "hints": [
       "A loop goes round the outside: read a letter, `switch` on it, print the speed.",
       "`break` inside a `switch` only leaves the switch. To leave the loop, loop `while (key != 'q')`, or keep `bool running = true;` and set it to false."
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
     "code": "#include <stdio.h>\n\nint main(void) {\n    int n = 2;\n    switch (n) {\n        case 1: printf(\"one \");\n        case 2: printf(\"two \");\n        case 3: printf(\"three \");\n    }\n    printf(\"\\n\");\n    return 0;\n}\n",
     "options": [
      "two",
      "two three",
      "one two three",
      "two one"
     ],
     "why": "`switch` jumps to the case that matches, and then keeps going. Without `break` it falls into the next case too.",
     "answer": 1
    },
    "learn": [
     {
      "kind": "learn",
      "title": "Names for modes",
      "text": "A robot is often in one **mode** at a time: stopped, driving or turning. You could use 0, 1 and 2, but nobody remembers what 2 meant.\n\nAn `enum` gives the numbers names: `typedef enum { STOPPED, DRIVING, TURNING } Mode;`. C numbers them 0, 1, 2 for you.\n\n`switch` picks one block by value. It's tidier than a long line of `else if`. Each case needs a `break;` at the end, or it runs on into the next one. `default:` catches everything else.\n\n**When you'd use it:** Use an enum when there's a short, fixed list of choices: the directions, the screens of a game, the gears of a robot. Use `switch` when one value decides what happens.\n\n**When not to bother:** `switch` can only look for exact values. For a test like `distance < 10`, use `if`. And for just yes or no, a `bool` is enough.",
      "walk": "#include <stdio.h>\n\ntypedef enum { STOPPED, DRIVING, TURNING } Mode;\n\nint main(void) {\n    Mode mode = DRIVING;\n    switch (mode) {\n        case STOPPED:\n            printf(\"zzz\\n\");\n            break;\n        case DRIVING:\n            printf(\"vroom\\n\");\n            break;\n        default:\n            printf(\"hmm\\n\");\n    }\n    return 0;\n}",
      "short": "`enum` gives names to numbers. `switch` jumps to the matching `case`. End each case with `break;`.",
      "trace": [
       [
        6,
        [
         [
          "mode",
          "DRIVING"
         ]
        ],
        "",
        "Really it holds the number 1. The name is for people."
       ],
       [
        7,
        [
         [
          "mode",
          "DRIVING"
         ]
        ],
        "",
        "Look for the case that matches."
       ],
       [
        11,
        [
         [
          "mode",
          "DRIVING"
         ]
        ],
        "",
        "Jump straight here. The STOPPED case is never looked at."
       ],
       [
        12,
        [
         [
          "mode",
          "DRIVING"
         ]
        ],
        "vroom\n",
        "Print."
       ],
       [
        13,
        [
         [
          "mode",
          "DRIVING"
         ]
        ],
        "",
        "break jumps out of the whole switch."
       ],
       [
        17,
        [
         [
          "mode",
          "DRIVING"
         ]
        ],
        "",
        "Carry on below."
       ]
      ],
      "ask": [
       "what is an enum",
       "what does switch do",
       "case",
       "choose between many"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "robots",
  "title": "Robot lab",
  "blurb": "Drive a robot on screen in C, the way real robot boards are programmed.",
  "topics": [
   {
    "id": "drive",
    "title": "Drive",
    "glyph": "robot_forward(3);",
    "blurb": "Steer the robot to the flag",
    "steps": [
     {
      "kind": "code",
      "title": "First drive",
      "id": "drive-1",
      "text": "Run it. Then get the robot to the flag.",
      "world": "#########\n#>.....G#\n#########",
      "code": "#include \"robot.h\"\n\nint main(void) {\n    robot_forward(3);\n    return 0;\n}\n",
      "check": "need(world.atGoal, \"Not at the flag yet. Count the squares.\");",
      "solution": "#include \"robot.h\"\n\nint main(void) {\n    robot_forward(6);\n    return 0;\n}",
      "hints": [
       "The flag is 6 squares from the start."
      ]
     },
     {
      "kind": "arrange",
      "title": "Round the block",
      "id": "drive-2",
      "text": "Put the lines in order so the robot drives round three sides of the block and picks up all three bolts. One line is not needed.",
      "world": "#######\n#>...*#\n#.###.#\n#.###.#\n#.###.#\n#*...*#\n#######",
      "code": "#include \"robot.h\"\nint main(void) {\n    for (int side = 0; side < 3; side++) {\n        robot_forward(4);\n        robot_pick_up();\n        robot_right();\n    }\n}\n",
      "extra": "        robot_left();",
      "check": "need(world.boltsLeft === 0, `There are ${world.boltsLeft} bolts left.`);"
     },
     {
      "kind": "code",
      "title": "The staircase",
      "id": "drive-3",
      "text": "This path repeats. Use a `for` loop so you don't have to write it all out. Use each robot order no more than twice.",
      "world": "#######\n#>.####\n##..###\n###..##\n####..#\n#####G#\n#######",
      "code": "#include \"robot.h\"\n\nint main(void) {\n    robot_forward(1);\n    robot_right();\n    robot_forward(1);\n    robot_left();\n    return 0;\n}\n",
      "check": "need(world.atGoal, \"Not at the flag yet.\");\nneed(count(/\\brobot_forward\\b/) <= 2, \"It gets there. Now use a loop, so robot_forward appears only twice.\");",
      "solution": "#include \"robot.h\"\n\nint main(void) {\n    for (int step = 0; step < 4; step++) {\n        robot_forward(1);\n        robot_right();\n        robot_forward(1);\n        robot_left();\n    }\n    return 0;\n}",
      "hints": [
       "Which 4 lines happen again and again? How many times?"
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: your own moves",
      "id": "drive-4",
      "text": "Collect all the bolts, then stop on the flag. Write a function for the part that repeats, and call it from main.",
      "world": "###########\n#>.*.*.*.##\n########.##\n##.*.*.*.##\n##.########\n##.*.*.*.G#\n###########",
      "code": "#include \"robot.h\"\n\nvoid collect(void) {\n    robot_forward(2);\n    robot_pick_up();\n}\n\nint main(void) {\n    collect();\n    return 0;\n}\n",
      "check": "need(world.boltsLeft === 0, `There are ${world.boltsLeft} bolts left.`);\nneed(world.atGoal, \"All bolts collected! Now stop on the flag.\");\nneed(count(/\\b(void|int|bool)\\s+\\w+\\s*\\([^;{}]*\\)\\s*\\{/) >= 2, \"Use a function for the repeating part.\");",
      "solution": "#include \"robot.h\"\n\nvoid collect_row(int gap) {\n    robot_forward(gap);\n    robot_pick_up();\n    for (int i = 0; i < 2; i++) {\n        robot_forward(2);\n        robot_pick_up();\n    }\n}\n\nint main(void) {\n    collect_row(2);\n    robot_forward(1);\n    robot_right();\n    robot_forward(2);\n    robot_right();\n    collect_row(1);\n    robot_forward(1);\n    robot_left();\n    robot_forward(2);\n    robot_left();\n    collect_row(1);\n    robot_forward(2);\n    return 0;\n}",
      "hints": [
       "The bolts are 2 squares apart in every row. Row one starts 2 squares before its first bolt.",
       "After row one, the robot goes forward 1, right, forward 2, right. Then the first bolt is only 1 square away.",
       "Give your function a number for the first gap: `void collect_row(int gap)`."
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
    "learn": [
     {
      "kind": "learn",
      "title": "Giving the robot orders",
      "text": "To drive one square, a real robot has to power two motors, count how far the wheels turn and stop at the right moment. You don't want to write that every time. Somebody puts it in functions with clear names, and you just give the orders.\n\n`#include \"robot.h\"` brings in the robot. Quotes instead of `< >` mean it's a file from this project, not one of C's own.\n\nC has no `robot.forward(3)`, because it has no objects. So C programmers put the name of the thing at the front of each function: `robot_forward(3)`.\n\n- `robot_forward(3)` drives 3 squares, and `robot_back(1)` reverses\n- `robot_left()` and `robot_right()` turn on the spot\n- `robot_pick_up()` picks up a bolt\n- `robot_say(\"Hi %d\", 5)` works just like `printf`, in a speech bubble\n\nEven with nothing inside, the brackets have to be there. `robot_left;` does nothing at all.\n\n**When you'd use it:** Real robot kits work like this too: you include a file and call its functions. When you write your own functions for one thing, put its name in front as well, like `arm_up` and `arm_down`. Then `robot_back` and `turtle_back` never get mixed up.",
      "short": "`#include \"robot.h\"`, then `robot_forward(3);`, `robot_left();`, `robot_right();`. Always write the brackets.",
      "ask": [
       "move the robot",
       "turn the robot",
       "how do I use the robot"
      ]
     }
    ]
   },
   {
    "id": "sense",
    "title": "Sensors",
    "glyph": "robot_distance()",
    "blurb": "Let the robot look before it moves",
    "steps": [
     {
      "kind": "code",
      "title": "Stop at any wall",
      "id": "sense-1",
      "text": "Drive until there is a wall right in front. It has to work in any corridor, so don't count the squares yourself.",
      "world": "##########\n#>.......#\n##########",
      "code": "#include \"robot.h\"\n\nint main(void) {\n    int clear = robot_distance();\n    robot_say(\"%d squares clear\", clear);\n    return 0;\n}\n",
      "check": "need(world.ahead() === 0 && world.moves > 0, \"Keep going until the wall is right in front.\");\nfor (const n of [3, 12]) { const r = runWorld(\"#\".repeat(n + 2) + \"\\n#>\" + \".\".repeat(n - 1) + \"#\\n\" + \"#\".repeat(n + 2)); need(!r.error && r.world.moves === n - 1, `It works here, but not in a corridor ${n} squares long.`); }",
      "solution": "#include \"robot.h\"\n\nint main(void) {\n    while (robot_distance() > 0) {\n        robot_forward(1);\n    }\n    return 0;\n}",
      "hints": [
       "`while (robot_distance() > 0) {` and one step at a time. You could also drive forward by the distance."
      ]
     },
     {
      "kind": "code",
      "title": "Follow the colours",
      "id": "sense-2",
      "text": "The coloured squares are signs. `RED` means turn right, `BLUE` means turn left. Drive to the flag.\n\nCompare with `==`, like `robot_colour() == RED`. The names have no quotes, because they're enum names and not text.",
      "world": "#########\n#>...r###\n#####.###\n###b.r###\n###.#####\n###b...G#\n#########",
      "code": "#include \"robot.h\"\n\nint main(void) {\n    while (!robot_at_goal()) {\n        robot_forward(1);\n        if (robot_colour() == RED) {\n            robot_right();\n        }\n    }\n    return 0;\n}\n",
      "check": "need(world.atGoal, \"Not at the flag yet.\");\nconst r = runWorld(\"#######\\n#>.r###\\n###.###\\n###b.r#\\n#####.#\\n#####G#\\n#######\");\nneed(!r.error && r.world.atGoal, \"It works here, but not on my secret track. Use the colours, not the number of squares.\");",
      "solution": "#include \"robot.h\"\n\nint main(void) {\n    while (!robot_at_goal()) {\n        robot_forward(1);\n        if (robot_colour() == RED) {\n            robot_right();\n        } else if (robot_colour() == BLUE) {\n            robot_left();\n        }\n    }\n    return 0;\n}",
      "hints": [
       "Add an `else if` for `BLUE`."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: sweep the corridor",
      "id": "sense-3",
      "text": "Pick up every bolt in the corridor, then stop at the wall and say how many you found: `robot_say(\"%d bolts\", found);`.\n\nIt has to work in a corridor you haven't seen.",
      "world": "############\n#>.*..**..*#\n############",
      "code": "#include \"robot.h\"\n\nint main(void) {\n    int found = 0;\n\n    robot_say(\"%d bolts\", found);\n    return 0;\n}\n",
      "check": "const said = r => numbers((r.events || []).filter(e => e[0] === \"say\").at(-1)?.[1] || \"\")[0];\nconst go = (w, want, where) => { const r = runWorld(w); need(!r.error, `${where} it crashed. ${r.error?.help}`); need(r.world.boltsLeft === 0, `${where} it left ${r.world.boltsLeft} bolts behind.`); need(r.world.ahead() === 0, `${where} it should finish at the wall.`); need(said(r) === want, `${where} it should say ${want} bolts at the end.`); };\ngo(\"############\\n#>.*..**..*#\\n############\", 4, \"Here\");\ngo(\"########\\n#>*..*.#\\n########\", 2, \"In my secret corridor\");\ngo(\"######\\n#>...#\\n######\", 0, \"In a corridor with no bolts\");",
      "solution": "#include \"robot.h\"\n\nint main(void) {\n    int found = 0;\n    while (robot_distance() > 0) {\n        robot_forward(1);\n        if (robot_on_bolt()) {\n            robot_pick_up();\n            found++;\n        }\n    }\n    robot_say(\"%d bolts\", found);\n    return 0;\n}",
      "hints": [
       "Loop while there's room ahead. Take one step, then check `robot_on_bolt()`."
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
      "title": "Functions that answer",
      "text": "`robot_forward(5)` works in one room. Move the wall a little, and the robot crashes. If it **looks** first, the same program works in every room.\n\nSo some robot functions give something back:\n\n- `robot_distance()` is an int: how many clear squares are ahead\n- `robot_at_goal()` and `robot_on_bolt()` are true or false\n- `robot_colour()` is `RED`, `GREEN`, `BLUE` or `NONE`. Those names come from an enum\n\nThe usual pattern is a loop: look, decide, move a little, look again. If you move far without looking, you crash. Real robots do this hundreds of times a second.\n\n**When you'd use it:** Use sensors when you can't be sure what's ahead. Robot vacuum cleaners, line followers and cars that park themselves all work like this.\n\n**When not to bother:** If nothing ever moves, like in the first drive on our map, fixed steps are fine and shorter.",
      "short": "Look, decide, take a small step, look again. `while (robot_distance() > 0) { robot_forward(1); }`",
      "ask": [
       "stop before the wall",
       "robot crashes",
       "sensor",
       "distance",
       "robot bumps into the wall"
      ]
     }
    ]
   },
   {
    "id": "states",
    "title": "State machines",
    "glyph": "SEARCH, GRAB, HOME",
    "blurb": "How real robots make up their minds",
    "steps": [
     {
      "kind": "code",
      "title": "There and back",
      "id": "states-1",
      "text": "This robot drives out until it finds the bolt, and then should go home. Finish the `GO_HOME` case: when there's a wall right in front, change the state to `DONE`. If not, take one step.",
      "world": "##########\n#>....*..#\n##########",
      "code": "#include \"robot.h\"\n\ntypedef enum { SEARCH, GO_HOME, DONE } State;\n\nint main(void) {\n    State state = SEARCH;\n    while (state != DONE) {\n        switch (state) {\n            case SEARCH:\n                robot_forward(1);\n                if (robot_on_bolt()) {\n                    robot_pick_up();\n                    robot_left();\n                    robot_left();\n                    state = GO_HOME;\n                }\n                break;\n            case GO_HOME:\n                state = DONE;\n                break;\n            case DONE:\n                break;\n        }\n    }\n    return 0;\n}\n",
      "check": "need(world.boltsLeft === 0, \"Pick up the bolt first.\");\nneed(world.atStart, \"The bolt is picked up. Now drive back to the start.\");\nconst r = runWorld(\"#######\\n#>..*.#\\n#######\");\nneed(!r.error && r.world.atStart && r.world.boltsLeft === 0, \"It works here, but not when the bolt is somewhere else.\");",
      "solution": "#include \"robot.h\"\n\ntypedef enum { SEARCH, GO_HOME, DONE } State;\n\nint main(void) {\n    State state = SEARCH;\n    while (state != DONE) {\n        switch (state) {\n            case SEARCH:\n                robot_forward(1);\n                if (robot_on_bolt()) {\n                    robot_pick_up();\n                    robot_left();\n                    robot_left();\n                    state = GO_HOME;\n                }\n                break;\n            case GO_HOME:\n                if (robot_distance() == 0) {\n                    state = DONE;\n                } else {\n                    robot_forward(1);\n                }\n                break;\n            case DONE:\n                break;\n        }\n    }\n    return 0;\n}",
      "hints": [
       "`if (robot_distance() == 0) { state = DONE; } else { robot_forward(1); }`"
      ]
     },
     {
      "kind": "predict",
      "title": "Follow the state",
      "id": "states-2",
      "text": "",
      "code": "#include <stdio.h>\n\ntypedef enum { WAIT, GO, STOP } State;\n\nint main(void) {\n    State state = WAIT;\n    int ticks = 0;\n    while (state != STOP) {\n        ticks++;\n        if (state == WAIT) {\n            state = GO;\n        } else if (ticks == 4) {\n            state = STOP;\n        }\n    }\n    printf(\"%d\\n\", ticks);\n    return 0;\n}\n",
      "options": [
       "2",
       "3",
       "4",
       "It never stops"
      ],
      "why": "Tick 1 goes from WAIT to GO. Ticks 2 and 3 change nothing. On tick 4 the state becomes STOP, and the loop ends.",
      "answer": 2
     },
     {
      "kind": "code",
      "title": "Final challenge: patrol",
      "id": "states-3",
      "text": "Patrol the corridor. Drive to the far wall, turn round, drive back, turn round, and so on. Stop after hitting **4** walls and say `patrol done`.\n\nUse an enum with at least the states `DRIVE`, `TURN` and `DONE`.",
      "world": "#########\n#>......#\n#########",
      "code": "#include \"robot.h\"\n\ntypedef enum { DRIVE, TURN, DONE } State;\n\nint main(void) {\n    State state = DRIVE;\n    int walls = 0;\n\n    return 0;\n}\n",
      "check": "const test1 = (w, n, where) => { const r = runWorld(w); need(!r.error, `${where} it crashed. ${r.error?.help}`); need(r.world.moves === 4 * n, `${where} the corridor should be driven 4 times, which is ${4 * n} squares. The robot drove ${r.world.moves}.`); need(r.events.some(e => e[0] === \"say\" && /patrol done/i.test(e[1])), `${where} it should say patrol done at the end.`); };\ntest1(\"#########\\n#>......#\\n#########\", 6, \"Here\");\ntest1(\"#####\\n#>..#\\n#####\", 2, \"In a shorter corridor\");\nneed(has(/\\benum\\b/) && has(/\\b(switch|if)\\b/), \"Use an enum for the states.\");",
      "solution": "#include \"robot.h\"\n\ntypedef enum { DRIVE, TURN, DONE } State;\n\nint main(void) {\n    State state = DRIVE;\n    int walls = 0;\n    while (state != DONE) {\n        switch (state) {\n            case DRIVE:\n                if (robot_distance() > 0) {\n                    robot_forward(1);\n                } else {\n                    walls++;\n                    state = TURN;\n                }\n                break;\n            case TURN:\n                if (walls == 4) {\n                    state = DONE;\n                } else {\n                    robot_left();\n                    robot_left();\n                    state = DRIVE;\n                }\n                break;\n            case DONE:\n                break;\n        }\n    }\n    robot_say(\"patrol done\");\n    return 0;\n}",
      "hints": [
       "DRIVE: if there's room, take one step. If not, add 1 to `walls` and change to TURN.",
       "TURN: if `walls` is 4, change to DONE. If not, turn left twice and change to DRIVE."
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
      "title": "One job at a time",
      "text": "Your robot should search for a bolt, grab it and bring it home. With lots of `if`s you soon need boxes like `searching`, `has_bolt` and `going_home`. Then two of them are true at once, and nobody knows what the robot will do. A **state machine** keeps this tidy.\n\nThe robot is always in exactly one state. In a loop, it does a small bit of that job. Then it asks: is it time to change state?\n\nIn C that's an enum, a `while` loop and a `switch`. To add a new behaviour, you add a new state. The others don't change. This pattern runs lifts, washing machines and Mars rovers.\n\n**When you'd use it:** Use it when something has clear **modes** and the next step depends on the mode: a traffic light, a game with a menu, a robot that searches and then goes home.\n\n**When not to bother:** If the robot does the same things in the same order every time, just write the orders one after the other.",
      "walk": "#include <stdio.h>\n\ntypedef enum { SEARCH, GRAB, DONE } State;\n\nint main(void) {\n    State state = SEARCH;\n    int distance = 1;\n    while (state != DONE) {\n        switch (state) {\n            case SEARCH:\n                distance--;\n                if (distance == 0) state = GRAB;\n                break;\n            case GRAB:\n                printf(\"got it\\n\");\n                state = DONE;\n                break;\n            case DONE:\n                break;\n        }\n    }\n    return 0;\n}",
      "short": "An enum for the states, a loop, and a `switch`. Each case does a little work and decides if it's time to change state.",
      "trace": [
       [
        6,
        [
         [
          "state",
          "SEARCH"
         ]
        ],
        "",
        "Start by searching."
       ],
       [
        7,
        [
         [
          "state",
          "SEARCH"
         ],
         [
          "distance",
          "1"
         ]
        ],
        "",
        "The bolt is 1 step away."
       ],
       [
        8,
        [
         [
          "state",
          "SEARCH"
         ],
         [
          "distance",
          "1"
         ]
        ],
        "",
        "Not done, so go round."
       ],
       [
        9,
        [
         [
          "state",
          "SEARCH"
         ],
         [
          "distance",
          "1"
         ]
        ],
        "",
        "Which state are we in? SEARCH."
       ],
       [
        11,
        [
         [
          "state",
          "SEARCH"
         ],
         [
          "distance",
          "0"
         ]
        ],
        "",
        "Take a small step."
       ],
       [
        12,
        [
         [
          "state",
          "GRAB"
         ],
         [
          "distance",
          "0"
         ]
        ],
        "",
        "We're there, so change state."
       ],
       [
        13,
        [
         [
          "state",
          "GRAB"
         ],
         [
          "distance",
          "0"
         ]
        ],
        "",
        "Leave the switch."
       ],
       [
        8,
        [
         [
          "state",
          "GRAB"
         ],
         [
          "distance",
          "0"
         ]
        ],
        "",
        "Not done, so go round again."
       ],
       [
        9,
        [
         [
          "state",
          "GRAB"
         ],
         [
          "distance",
          "0"
         ]
        ],
        "",
        "This time the state is GRAB."
       ],
       [
        15,
        [
         [
          "state",
          "GRAB"
         ],
         [
          "distance",
          "0"
         ]
        ],
        "got it\n",
        "Do the grab job."
       ],
       [
        16,
        [
         [
          "state",
          "DONE"
         ],
         [
          "distance",
          "0"
         ]
        ],
        "",
        "Nothing left to do."
       ],
       [
        17,
        [
         [
          "state",
          "DONE"
         ],
         [
          "distance",
          "0"
         ]
        ],
        "",
        "Leave the switch."
       ],
       [
        8,
        [
         [
          "state",
          "DONE"
         ],
         [
          "distance",
          "0"
         ]
        ],
        "",
        "Done, so the loop ends."
       ]
      ],
      "ask": [
       "state machine",
       "traffic light",
       "robot modes"
      ]
     }
    ]
   },
   {
    "id": "art",
    "title": "Turtle art",
    "glyph": "turtle_left(90);",
    "blurb": "Draw patterns with a pen that moves",
    "steps": [
     {
      "kind": "code",
      "title": "Draw a shape",
      "id": "art-1",
      "text": "Run it. Then turn the square into a triangle, and change the colour.",
      "code": "#include \"turtle.h\"\n\nint main(void) {\n    turtle_pensize(4);\n    turtle_colour(\"royalblue\");\n    for (int side = 0; side < 4; side++) {\n        turtle_forward(100);\n        turtle_left(90);\n    }\n    return 0;\n}\n"
     },
     {
      "kind": "code",
      "title": "Any shape",
      "id": "art-2",
      "text": "Finish `polygon` so it can draw a shape with any number of sides. Then draw one with 7 sides.",
      "code": "#include \"turtle.h\"\n\nvoid polygon(int sides, double length) {\n    for (int i = 0; i < 4; i++) {\n        turtle_forward(length);\n        turtle_left(90);\n    }\n}\n\nint main(void) {\n    turtle_pensize(3);\n    polygon(7, 60);\n    return 0;\n}\n",
      "check": "const shape = n => test(`polygon(${n}, 40);`);\nfor (const n of [7, 3, 11]) { const r = shape(n); need(r.segments === n, `polygon(${n}, 40) should draw ${n} sides. It drew ${r.segments}.`); need(r.closed, `polygon(${n}, 40) doesn't end where it started. Check the angle. Is it int divided by int?`); }\nneed(segments === 7 && closed, \"Now draw one shape with 7 sides in main.\");",
      "solution": "#include \"turtle.h\"\n\nvoid polygon(int sides, double length) {\n    for (int i = 0; i < sides; i++) {\n        turtle_forward(length);\n        turtle_left(360.0 / sides);\n    }\n}\n\nint main(void) {\n    turtle_pensize(3);\n    polygon(7, 60);\n    return 0;\n}",
      "hints": [
       "Loop `sides` times, and turn `360.0 / sides`."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: spinning pattern",
      "id": "art-3",
      "text": "Draw a pattern by repeating a shape at least 12 times, turning a little after each one. Together the turns should go all the way round. Use at least 2 colours.\n\nAn array of text is handy: `const char *colours[3] = {\"tomato\", \"gold\", \"teal\"};`. Pick one with `colours[i % 3]`.",
      "code": "#include \"turtle.h\"\n\nint main(void) {\n    turtle_pensize(2);\n    for (int side = 0; side < 4; side++) {\n        turtle_forward(80);\n        turtle_left(90);\n    }\n    return 0;\n}\n",
      "check": "const used = new Set(events.filter(e => e[0] === \"line\").map(e => e[5]));\nneed(segments >= 36, `I counted ${segments} lines. A shape repeated 12 times has at least 36.`);\nneed(headings.size >= 12, \"Turn a little after each shape, so the pattern spins.\");\nconst dirs = [...headings].sort((a, b) => a - b), gap = Math.max(...dirs.map((h, i) => (i ? h - dirs[i - 1] : h + 360 - dirs.at(-1))));\nneed(gap <= 30.5, \"It turns, but not all the way round. For 12 shapes, turn 360.0 / 12 after each one.\");\nneed(used.size >= 2, \"Use at least 2 colours.\");",
      "solution": "#include \"turtle.h\"\n\nint main(void) {\n    const char *colours[3] = {\"tomato\", \"gold\", \"teal\"};\n    turtle_pensize(2);\n    for (int i = 0; i < 12; i++) {\n        turtle_colour(colours[i % 3]);\n        for (int side = 0; side < 4; side++) {\n            turtle_forward(80);\n            turtle_left(90);\n        }\n        turtle_left(360.0 / 12);\n    }\n    return 0;\n}",
      "hints": [
       "Put your shape loop inside another loop. After each shape, turn `360.0 / 12`.",
       "Set the colour at the start of the outer loop."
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
      "title": "A pen that follows orders",
      "text": "To draw a star with a list of points, you'd have to work out where every corner goes. That's hard. A **turtle** is easier: it carries a pen, and you only say how far to walk and how much to turn.\n\n- `turtle_forward(100)` draws, and `turtle_left(90)` turns\n- `turtle_colour(\"tomato\")` and `turtle_pensize(4)` change the pen\n- `turtle_penup()` lifts the pen, and `turtle_pendown()` puts it back\n- `turtle_circle(50)`, `turtle_dot(10)` and `turtle_goto(x, y)` do what they say\n\nSome colour names to try: `tomato`, `gold`, `orange`, `seagreen`, `teal`, `skyblue`, `royalblue`, `purple`, `hotpink` and `black`.\n\nTo close a shape, the turns have to add up to 360. So for a shape with n sides, turn `360.0 / n` each time. Write `360.0` and not `360`. Otherwise C divides two ints and cuts off the decimals, and shapes with 7 sides won't close.\n\n**When you'd use it:** Use a turtle for shapes and patterns where the same move repeats: squares, stars, flowers, snowflakes. Robots that draw with a real pen get the same kind of orders.\n\n**When not to bother:** If you already know the exact place, `turtle_goto(x, y)` is quicker than working out turns.",
      "short": "For a closed shape with n sides, turn `360.0 / n` at each corner. The `.0` matters.",
      "ask": [
       "draw a square",
       "draw a star",
       "draw a shape",
       "angle",
       "pen colour",
       "draw a picture"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "memory",
  "title": "Under the hood",
  "blurb": "Addresses, pointers and bits. Python hides all of this. C lets you touch it.",
  "topics": [
   {
    "id": "address",
    "title": "Pointers",
    "glyph": "int *p = &x;",
    "blurb": "A variable that holds an address",
    "steps": [
     {
      "kind": "code",
      "title": "See a real address",
      "id": "address-1",
      "text": "Run it. `%p` prints an address, written in a mix of digits and letters called hexadecimal.\n\nThen add `int y = 7;`, print its address too, and see how close together they live.",
      "code": "#include <stdio.h>\n\nint main(void) {\n    int x = 5;\n    int *p = &x;\n    printf(\"x holds %d\\n\", x);\n    printf(\"x lives at %p\\n\", (void *)&x);\n    printf(\"p holds %p\\n\", (void *)p);\n    printf(\"p leads to %d\\n\", *p);\n    return 0;\n}\n"
     },
     {
      "kind": "predict",
      "title": "Two notes, one house",
      "id": "address-2",
      "text": "",
      "code": "#include <stdio.h>\n\nint main(void) {\n    int a = 1;\n    int b = 2;\n    int *p = &a;\n    *p = 10;\n    p = &b;\n    *p = 20;\n    printf(\"%d %d\\n\", a, b);\n    return 0;\n}\n",
      "options": [
       "1 2",
       "20 2",
       "10 20",
       "10 2"
      ],
      "why": "`*p = 10` goes to a. `p = &b` has no star, so it changes the **note** and not the house. After that, `*p = 20` goes to b.",
      "answer": 2
     },
     {
      "kind": "code",
      "title": "Change it from far away",
      "id": "address-3",
      "text": "In the next topic a function will do this, and a function can't see `speed` at all. So practise it here first.\n\nWithout writing `speed =` anywhere new, use the pointer to add 25 to `speed`. It should print 75.",
      "code": "#include <stdio.h>\n\nint main(void) {\n    int speed = 50;\n    int *p = &speed;\n\n    printf(\"%d\\n\", speed);\n    return 0;\n}\n",
      "check": "need(numbers(out).at(-1) === 75, `speed should end up as 75. You printed: ${out.trim()}`);\nneed(numbers(withValues({speed: 10}).out).at(-1) === 35, \"When speed starts at 10, I wanted 35. Add 25 to what's already there.\");\nneed(!/\\bspeed\\s*(\\+=|=[^=]|\\+\\+)/.test(bare.replace(/\\bint\\s+speed\\s*=/, \"\")), \"You changed speed by using its own name. This time, change it through the pointer p.\");",
      "solution": "#include <stdio.h>\n\nint main(void) {\n    int speed = 50;\n    int *p = &speed;\n    *p += 25;\n    printf(\"%d\\n\", speed);\n    return 0;\n}",
      "hints": [
       "`*p` can go on both sides of the `=`.",
       "`*p = *p + 25;` or `*p += 25;`"
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: point at the bigger one",
      "id": "address-4",
      "text": "Two robots have collected bolts, `a` and `b`. The one with more empties its box. Make `p` point at the bigger number. Then set that one to 0, **through the pointer**.\n\nWith 3 and 9 it prints `3 0`. If they're equal, either one is fine.",
      "code": "#include <stdio.h>\n\nint main(void) {\n    int a = 3;\n    int b = 9;\n    int *p = &a;\n\n    printf(\"%d %d\\n\", a, b);\n    return 0;\n}\n",
      "check": "const t = (a, b) => withValues({a, b}).lines.at(-1);\nneed(t(3, 9) === \"3 0\", `With 3 and 9 I want 3 0. I got: ${t(3, 9)}`);\nneed(t(8, 2) === \"0 2\", `With 8 and 2 I want 0 2. I got: ${t(8, 2)}`);\nneed(/\\*\\s*p\\s*=[^=]/.test(bare.replace(/int\\s*\\*\\s*p\\s*=/, \"\")), \"Set it to 0 through the pointer, with *p.\");",
      "solution": "#include <stdio.h>\n\nint main(void) {\n    int a = 3;\n    int b = 9;\n    int *p = &a;\n    if (b > a) {\n        p = &b;\n    }\n    *p = 0;\n    printf(\"%d %d\\n\", a, b);\n    return 0;\n}",
      "hints": [
       "Change where p points inside an `if`: `p = &b;`.",
       "After the `if`, one line is enough: `*p = 0;`."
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
     "code": "#include <stdio.h>\n\nint main(void) {\n    int x = 5;\n    int *p = &x;\n    *p = 8;\n    printf(\"%d\\n\", x);\n    return 0;\n}\n",
     "options": [
      "5",
      "8",
      "The address of x",
      "Error"
     ],
     "why": "p holds the address of x. `*p = 8` follows that address and stores 8 there, so x changes.",
     "answer": 1
    },
    "learn": [
     {
      "kind": "learn",
      "title": "Boxes have addresses",
      "text": "If you want a friend to water your plants, you don't build them a copy of your house. You give them your **address**. Programs do the same. Sometimes another part of the program should work on the real thing, not on a copy. Then you tell it where the thing is.\n\nSo think of memory as a very long street of houses. Every house has a number, and that number is its **address**. When you write `int x = 5;`, C picks a house, calls it x, and puts 5 inside.\n\nA **pointer** is a variable that holds an address. It's a note that says \"look in house 1000\".\n\nThere are two signs to learn:\n\n- `&x` means **the address of** x. Which house is it?\n- `*p` means **go to** the address in p. Open that house.\n\n`int *p = &x;` makes a pointer called p, and writes down where x lives. The `int` says what kind of thing lives there.\n\nThe star makes a big difference:\n\n- `*p = 8;` changes what's **in the house**\n- `p = &y;` changes the **note**. Now p leads to another house, and nothing in the houses has changed\n\nLook at line 7 in the walkthrough. We never write `x =`, but x changes anyway.\n\n**When you'd use it:** You need a pointer to let a function change your variable, to share something big without copying it, and to use memory that you borrow while the program runs. The next topics show all three.\n\n**When not to bother:** Inside one function, where you can simply write `x = 8;`, do that. The programs here are only practice.",
      "walk": "#include <stdio.h>\n\nint main(void) {\n    int x = 5;\n    int y = 7;\n    int *p = &x;\n    *p = 8;\n    p = &y;\n    printf(\"%d\\n\", x);\n    printf(\"%d\\n\", *p);\n    return 0;\n}",
      "short": "`&x` is the address of x. `*p` goes to the address in p. If p holds `&x`, then `*p` and `x` are the same box. `p = &y` makes p lead somewhere else.",
      "trace": [
       [
        4,
        [
         [
          "x (house 1000)",
          "5"
         ]
        ],
        "",
        "x lives in house 1000. That number is made up for this picture."
       ],
       [
        5,
        [
         [
          "x (house 1000)",
          "5"
         ],
         [
          "y (house 1004)",
          "7"
         ]
        ],
        "",
        "y lives next door."
       ],
       [
        6,
        [
         [
          "x (house 1000)",
          "5"
         ],
         [
          "y (house 1004)",
          "7"
         ],
         [
          "p",
          "house 1000"
         ]
        ],
        "",
        "p holds the address of x, not the 5."
       ],
       [
        7,
        [
         [
          "x (house 1000)",
          "8"
         ],
         [
          "y (house 1004)",
          "7"
         ],
         [
          "p",
          "house 1000"
         ]
        ],
        "",
        "With the star: go to the house in p and put 8 there. That house is x."
       ],
       [
        8,
        [
         [
          "x (house 1000)",
          "8"
         ],
         [
          "y (house 1004)",
          "7"
         ],
         [
          "p",
          "house 1004"
         ]
        ],
        "",
        "No star: only the note changes. Now p leads to y."
       ],
       [
        9,
        [
         [
          "x (house 1000)",
          "8"
         ],
         [
          "y (house 1004)",
          "7"
         ],
         [
          "p",
          "house 1004"
         ]
        ],
        "8\n",
        "x really did change."
       ],
       [
        10,
        [
         [
          "x (house 1000)",
          "8"
         ],
         [
          "y (house 1004)",
          "7"
         ],
         [
          "p",
          "house 1004"
         ]
        ],
        "7\n",
        "*p opens the house in the note, and that's y now."
       ]
      ],
      "ask": [
       "what is a pointer",
       "what does * do",
       "what does & do",
       "address",
       "star in front of a variable"
      ]
     }
    ]
   },
   {
    "id": "ptrfun",
    "title": "Pointers and functions",
    "glyph": "swap(&a, &b);",
    "blurb": "Let a function change your variables",
    "steps": [
     {
      "kind": "code",
      "title": "The swap that does nothing",
      "id": "ptrfun-1",
      "text": "This `swap` only swaps its own copies. Make it work with pointers. You'll change the inputs, the inside and the call.",
      "code": "#include <stdio.h>\n\nvoid swap(int a, int b) {\n    int spare = a;\n    a = b;\n    b = spare;\n}\n\nint main(void) {\n    int left = 30;\n    int right = 70;\n    swap(left, right);\n    printf(\"%d %d\\n\", left, right);\n    return 0;\n}\n",
      "check": "const r = test(`int a = 1, b = 2; swap(&a, &b); printf(\"\\\\n%d %d\\\\n\", a, b);`);\nneed(r.lines.at(-1) === \"2 1\", `After swap(&a, &b), 1 and 2 should be 2 and 1. I got: ${r.lines.at(-1)}`);\nneed(lines.at(-1) === \"70 30\", `Now main should print 70 30. You printed: ${lines.at(-1)}`);",
      "solution": "#include <stdio.h>\n\nvoid swap(int *a, int *b) {\n    int spare = *a;\n    *a = *b;\n    *b = spare;\n}\n\nint main(void) {\n    int left = 30;\n    int right = 70;\n    swap(&left, &right);\n    printf(\"%d %d\\n\", left, right);\n    return 0;\n}",
      "hints": [
       "The first line becomes `void swap(int *a, int *b) {`.",
       "Inside, every `a` and `b` needs a star, but `spare` doesn't. In main, call `swap(&left, &right);`."
      ]
     },
     {
      "kind": "code",
      "title": "Arrows",
      "id": "ptrfun-2",
      "text": "When you have a pointer to a struct, `->` reaches a part of it. `r->battery` means \"follow r, then take battery\".\n\nFinish `charge`. It adds the amount to the robot's battery, but never goes above 100.",
      "code": "#include <stdio.h>\n\ntypedef struct {\n    int speed;\n    int battery;\n} Robot;\n\nvoid charge(Robot *r, int amount) {\n\n}\n\nint main(void) {\n    Robot bolt = {50, 40};\n    charge(&bolt, 30);\n    printf(\"%d\\n\", bolt.battery);\n    return 0;\n}\n",
      "check": "const t = (from, add) => numbers(test(`Robot x = {9, ${from}}; charge(&x, ${add}); printf(\"\\\\n%d %d\\\\n\", x.battery, x.speed);`).lines.at(-1));\nneed(t(40, 30)[0] === 70, `A battery at 40 plus 30 should be 70. I got ${t(40, 30)[0]}.`);\nneed(t(90, 30)[0] === 100, `A battery at 90 plus 30 should stop at 100. I got ${t(90, 30)[0]}.`);\nneed(t(40, 30)[1] === 9, \"Don't change the speed.\");",
      "solution": "#include <stdio.h>\n\ntypedef struct {\n    int speed;\n    int battery;\n} Robot;\n\nvoid charge(Robot *r, int amount) {\n    r->battery += amount;\n    if (r->battery > 100) {\n        r->battery = 100;\n    }\n}\n\nint main(void) {\n    Robot bolt = {50, 40};\n    charge(&bolt, 30);\n    printf(\"%d\\n\", bolt.battery);\n    return 0;\n}",
      "hints": [
       "`r->battery += amount;` and then an `if`."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: two answers at once",
      "id": "ptrfun-3",
      "text": "Write `void min_max(int values[], int size, int *low, int *high)`. It finds the smallest and the biggest value, and stores them through the two pointers.",
      "code": "#include <stdio.h>\n\nvoid min_max(int values[], int size, int *low, int *high) {\n\n}\n\nint main(void) {\n    int readings[5] = {23, 7, 41, 12, 30};\n    int low = 0;\n    int high = 0;\n    min_max(readings, 5, &low, &high);\n    printf(\"low %d, high %d\\n\", low, high);\n    return 0;\n}\n",
      "check": "for (const [a, lo, hi] of [[[23, 7, 41, 12, 30], 7, 41], [[-5, -9, -2], -9, -2], [[4], 4, 4], [[1, 2, 3], 1, 3], [[9, 8, 7], 7, 9]]) {\n  const got = numbers(test(`int v[] = {${a.join(\", \")}}; int l = 555, h = 555; min_max(v, ${a.length}, &l, &h); printf(\"\\\\n%d %d\\\\n\", l, h);`).lines.at(-1));\n  need(got[0] === lo && got[1] === hi, `For ${a.join(\", \")} I want low ${lo} and high ${hi}. I got ${got[0]} and ${got[1]}.${hi < 0 ? \" Start with the first value, not with 0.\" : \"\"}`);\n}",
      "solution": "#include <stdio.h>\n\nvoid min_max(int values[], int size, int *low, int *high) {\n    *low = values[0];\n    *high = values[0];\n    for (int i = 1; i < size; i++) {\n        if (values[i] < *low) {\n            *low = values[i];\n        }\n        if (values[i] > *high) {\n            *high = values[i];\n        }\n    }\n}\n\nint main(void) {\n    int readings[5] = {23, 7, 41, 12, 30};\n    int low = 0;\n    int high = 0;\n    min_max(readings, 5, &low, &high);\n    printf(\"low %d, high %d\\n\", low, high);\n    return 0;\n}",
      "hints": [
       "Start with the first value for both: `*low = values[0];` and `*high = values[0];`.",
       "Then loop through the rest: `if (values[i] < *low) { *low = values[i]; }`."
      ]
     }
    ],
    "flow": [
     "L1",
     1,
     "L2",
     2,
     3
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "",
     "code": "#include <stdio.h>\n\nvoid bump(int *n) {\n    *n = *n + 1;\n}\n\nint main(void) {\n    int laps = 4;\n    bump(&laps);\n    bump(&laps);\n    printf(\"%d\\n\", laps);\n    return 0;\n}\n",
     "options": [
      "4",
      "5",
      "6",
      "Error"
     ],
     "why": "The function gets the address of laps, so it changes the real one. Two bumps make 6.",
     "answer": 2
    },
    "learn": [
     {
      "kind": "learn",
      "title": "Hand over the address",
      "text": "You want a function that swaps two scores. But a function gets **copies** of its inputs, so it only swaps the copies, and nothing changes in main.\n\nGive it the address. The function still gets a copy, but it's a copy of the address, and a copied address leads to the same house.\n\nThat's why `scanf(\"%d\", &x)` needs the `&`. It has to know which house to put the answer in.\n\nIt's also how a C function gives back more than one thing. `return` hands back only one value, but a function can fill as many boxes as you point it at.\n\n**When you'd use it:** Use it when a function should change your variable, or has to give back **more than one** thing, like the smallest and the biggest.\n\n**When not to bother:** If there's just one answer, use `return`. `x = add_ten(x);` is easier to read than `add_ten(&x);`.",
      "walk": "#include <stdio.h>\n\nvoid add_ten(int *p) {\n    *p = *p + 10;\n}\n\nint main(void) {\n    int x = 5;\n    add_ten(&x);\n    printf(\"%d\\n\", x);\n    return 0;\n}",
      "short": "Write `int *p` in the function, call it with `&x`, and use `*p` inside. Then the function can change x.",
      "trace": [
       [
        7,
        [
         [
          "in",
          "main"
         ]
        ],
        "",
        "Start at main."
       ],
       [
        8,
        [
         [
          "in",
          "main"
         ],
         [
          "x (house 1000)",
          "5"
         ]
        ],
        "",
        "Make x."
       ],
       [
        3,
        [
         [
          "in",
          "add_ten"
         ],
         [
          "p",
          "house 1000"
         ]
        ],
        "",
        "Jump up. p gets the address, not the 5."
       ],
       [
        4,
        [
         [
          "in",
          "add_ten"
         ],
         [
          "p",
          "house 1000"
         ]
        ],
        "",
        "Go to house 1000, add 10, and store it there."
       ],
       [
        5,
        [
         [
          "in",
          "add_ten"
         ],
         [
          "p",
          "house 1000"
         ]
        ],
        "",
        "The function ends and p disappears."
       ],
       [
        9,
        [
         [
          "in",
          "main"
         ],
         [
          "x (house 1000)",
          "15"
         ]
        ],
        "",
        "Back in main, x has changed."
       ],
       [
        10,
        [
         [
          "in",
          "main"
         ],
         [
          "x (house 1000)",
          "15"
         ]
        ],
        "15\n",
        "Show it."
       ]
      ],
      "ask": [
       "change a variable from a function",
       "swap two numbers",
       "pointer in a function",
       "return two values"
      ]
     },
     {
      "kind": "learn",
      "title": "Arrows: a pointer to a struct",
      "text": "`void drain(Robot r)` gets a copy of the robot. It empties the copy's battery, and the real robot is still full. A function that should change a struct needs its address too: `void drain(Robot *r)`, called with `drain(&bolt)`.\n\nInside, `*r` is the robot, so its battery is `(*r).battery`. That's ugly, and C programmers write it all the time. So there's a shortcut that looks like an arrow:\n\n`r->battery` means \"follow r, then take battery\".\n\nUse the dot when you have the struct itself. Use the arrow when you have a pointer to it.\n\n**When you'd use it:** Use it for every function that **changes** a struct: charge a robot, move a player, take a life away. It's also used for very big structs, because copying them takes time.\n\n**When not to bother:** If a function only reads a small struct, a copy is fine. It's even safer, because nothing can go wrong with the real one.",
      "walk": "#include <stdio.h>\n\ntypedef struct {\n    int speed;\n    int battery;\n} Robot;\n\nvoid drain(Robot *r) {\n    r->battery = r->battery - 5;\n}\n\nint main(void) {\n    Robot bolt = {50, 40};\n    drain(&bolt);\n    printf(\"%d\\n\", bolt.battery);\n    return 0;\n}",
      "short": "`r->battery` is short for `(*r).battery`. Dot for a struct, arrow for a pointer to one.",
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
        "Start at main."
       ],
       [
        13,
        [
         [
          "in",
          "main"
         ],
         [
          "bolt.speed",
          "50"
         ],
         [
          "bolt.battery",
          "40"
         ]
        ],
        "",
        "Make bolt. Say it lives in house 1000."
       ],
       [
        8,
        [
         [
          "in",
          "drain"
         ],
         [
          "r",
          "house 1000"
         ]
        ],
        "",
        "r is a note with bolt's address."
       ],
       [
        9,
        [
         [
          "in",
          "drain"
         ],
         [
          "r",
          "house 1000"
         ]
        ],
        "",
        "Follow r to bolt, and take 5 off its battery."
       ],
       [
        14,
        [
         [
          "in",
          "main"
         ],
         [
          "bolt.speed",
          "50"
         ],
         [
          "bolt.battery",
          "35"
         ]
        ],
        "",
        "Back in main. The real bolt changed."
       ],
       [
        15,
        [
         [
          "in",
          "main"
         ],
         [
          "bolt.speed",
          "50"
         ],
         [
          "bolt.battery",
          "35"
         ]
        ],
        "35\n",
        "Show it."
       ]
      ],
      "ask": [
       "what does -> do",
       "arrow",
       "pointer to a struct"
      ]
     }
    ]
   },
   {
    "id": "ptrarr",
    "title": "Pointers and arrays",
    "glyph": "*(a + 2)",
    "blurb": "Walk through memory one box at a time",
    "steps": [
     {
      "kind": "code",
      "title": "Watch the pointer move",
      "id": "ptrarr-1",
      "text": "Run it and look at the addresses. They go up in 4s, because an int takes 4 bytes. Then change the array and the pointer from `int` to `char`, and run it again.",
      "code": "#include <stdio.h>\n\nint main(void) {\n    int a[4] = {10, 20, 30, 40};\n    int *p = a;\n    for (int i = 0; i < 4; i++) {\n        printf(\"%p holds %d\\n\", (void *)(p + i), *(p + i));\n    }\n    return 0;\n}\n"
     },
     {
      "kind": "predict",
      "title": "A function and an array",
      "id": "ptrarr-2",
      "text": "",
      "code": "#include <stdio.h>\n\nvoid clear(int values[], int size) {\n    for (int i = 0; i < size; i++) {\n        values[i] = 0;\n    }\n}\n\nint main(void) {\n    int a[3] = {7, 8, 9};\n    clear(a, 2);\n    printf(\"%d %d %d\\n\", a[0], a[1], a[2]);\n    return 0;\n}\n",
      "options": [
       "7 8 9",
       "0 0 0",
       "0 0 9",
       "Error"
      ],
      "why": "The function gets the address of the real array, so the changes stick. It was told the size is 2, so it left the last box alone.",
      "answer": 2
     },
     {
      "kind": "code",
      "title": "Shout it",
      "id": "ptrarr-3",
      "text": "Finish `shout`. It changes the text to capital letters, right where it lives. `toupper(c)` gives back the capital letter. It comes from `<ctype.h>`.",
      "code": "#include <stdio.h>\n#include <ctype.h>\n\nvoid shout(char *text) {\n\n}\n\nint main(void) {\n    char word[] = \"robots rule\";\n    shout(word);\n    printf(\"%s\\n\", word);\n    return 0;\n}\n",
      "check": "const t = s => test(`char w[40] = \"${s}\"; shout(w); printf(\"\\\\n[%s]\\\\n\", w);`).lines.at(-1);\nfor (const s of [\"robots rule\", \"x\", \"Mix3d Up!\", \"\"]) need(t(s) === `[${s.toUpperCase()}]`, `shout on \"${s}\" should make \"${s.toUpperCase()}\". I got ${t(s)}`);",
      "solution": "#include <stdio.h>\n#include <ctype.h>\n\nvoid shout(char *text) {\n    while (*text != '\\0') {\n        *text = toupper(*text);\n        text++;\n    }\n}\n\nint main(void) {\n    char word[] = \"robots rule\";\n    shout(word);\n    printf(\"%s\\n\", word);\n    return 0;\n}",
      "hints": [
       "Loop until you reach `'\\0'`. You can use `text[i]`, or `*text` and `text++`.",
       "`text[i] = toupper(text[i]);`"
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: turn it round",
      "id": "ptrarr-4",
      "text": "Write `void reverse(int *values, int size)`. It turns the array round, right where it lives. You don't need a second array.",
      "code": "#include <stdio.h>\n\nvoid reverse(int *values, int size) {\n\n}\n\nint main(void) {\n    int path[5] = {1, 2, 3, 4, 5};\n    reverse(path, 5);\n    for (int i = 0; i < 5; i++) {\n        printf(\"%d \", path[i]);\n    }\n    printf(\"\\n\");\n    return 0;\n}\n",
      "check": "for (const a of [[1, 2, 3, 4, 5], [1, 2, 3, 4], [9], [3, 3, 1]]) {\n  const got = test(`int v[] = {${a.join(\", \")}}; reverse(v, ${a.length}); printf(\"\\\\n\"); for (int i = 0; i < ${a.length}; i++) printf(\"%d \", v[i]);`).lines.at(-1);\n  need(got === [...a].reverse().join(\" \"), `${a.join(\" \")} should become ${[...a].reverse().join(\" \")}. I got ${got}.`);\n}",
      "solution": "#include <stdio.h>\n\nvoid reverse(int *values, int size) {\n    for (int i = 0; i < size / 2; i++) {\n        int spare = values[i];\n        values[i] = values[size - 1 - i];\n        values[size - 1 - i] = spare;\n    }\n}\n\nint main(void) {\n    int path[5] = {1, 2, 3, 4, 5};\n    reverse(path, 5);\n    for (int i = 0; i < 5; i++) {\n        printf(\"%d \", path[i]);\n    }\n    printf(\"\\n\");\n    return 0;\n}",
      "hints": [
       "Swap the first with the last, then the second with the second to last. Stop in the middle.",
       "The partner of box `i` is box `size - 1 - i`. If you go all the way to the end, you swap everything back again."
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
     "code": "#include <stdio.h>\n\nint main(void) {\n    int a[4] = {10, 20, 30, 40};\n    int *p = a;\n    p++;\n    printf(\"%d %d\\n\", *p, p[1]);\n    return 0;\n}\n",
     "options": [
      "10 20",
      "20 30",
      "11 20",
      "20 20"
     ],
     "why": "`p++` moves p one box along, to the 20. From there, `p[1]` is one box further on: 30.",
     "answer": 1
    },
    "learn": [
     {
      "kind": "learn",
      "title": "An array is a row of houses",
      "text": "Copying an array of 10,000 numbers each time you call a function would be slow. So C doesn't. It only says where the **first** box is, and the rest are next door.\n\nWhen you use the array's name on its own, you get the address of that first box. So `int *p = a;` needs no `&`.\n\nNow `p + 1` is the next box, and `p + 2` is the one after. C knows how big an int is, so it always jumps exactly one box.\n\nThat means `a[2]` and `*(a + 2)` are the same thing. The square brackets are a shortcut for \"start here, go 2 along, open it\". Now you know why counting starts at 0: the first box is 0 steps away.\n\nThis is also why a function can change an array you give it. It gets the address of the real boxes, not a copy.\n\n**When you'd use it:** Walking with a pointer is handy for text, where you go on until the hidden zero. You can also hand over only part of an array: `f(a + 3)` starts at box 3.\n\n**When not to bother:** Most of the time `a[i]` is easier to read, and it's just as fast.",
      "walk": "#include <stdio.h>\n\nint main(void) {\n    int a[3] = {10, 20, 30};\n    int *p = a;\n    int total = 0;\n    while (p < a + 3) {\n        total += *p;\n        p++;\n    }\n    printf(\"%d\\n\", total);\n    return 0;\n}",
      "short": "An array's name is the address of its first box. `a[i]` is short for `*(a + i)`.",
      "trace": [
       [
        4,
        [
         [
          "a",
          "10, 20, 30"
         ]
        ],
        "",
        "An int takes 4 bytes, so the boxes are at houses 1000, 1004 and 1008."
       ],
       [
        5,
        [
         [
          "a",
          "10, 20, 30"
         ],
         [
          "p",
          "house 1000"
         ]
        ],
        "",
        "p points at the first box."
       ],
       [
        6,
        [
         [
          "a",
          "10, 20, 30"
         ],
         [
          "p",
          "house 1000"
         ],
         [
          "total",
          "0"
         ]
        ],
        "",
        "Nothing added yet."
       ],
       [
        7,
        [
         [
          "a",
          "10, 20, 30"
         ],
         [
          "p",
          "house 1000"
         ],
         [
          "total",
          "0"
         ]
        ],
        "",
        "Is p still inside the array? Yes."
       ],
       [
        8,
        [
         [
          "a",
          "10, 20, 30"
         ],
         [
          "p",
          "house 1000"
         ],
         [
          "total",
          "10"
         ]
        ],
        "",
        "Open the box and add it."
       ],
       [
        9,
        [
         [
          "a",
          "10, 20, 30"
         ],
         [
          "p",
          "house 1004"
         ],
         [
          "total",
          "10"
         ]
        ],
        "",
        "Move one box along. The address goes up by 4."
       ],
       [
        7,
        [
         [
          "a",
          "10, 20, 30"
         ],
         [
          "p",
          "house 1004"
         ],
         [
          "total",
          "10"
         ]
        ],
        "",
        "Still inside."
       ],
       [
        8,
        [
         [
          "a",
          "10, 20, 30"
         ],
         [
          "p",
          "house 1004"
         ],
         [
          "total",
          "30"
         ]
        ],
        "",
        "Add 20."
       ],
       [
        9,
        [
         [
          "a",
          "10, 20, 30"
         ],
         [
          "p",
          "house 1008"
         ],
         [
          "total",
          "30"
         ]
        ],
        "",
        "Move along."
       ],
       [
        7,
        [
         [
          "a",
          "10, 20, 30"
         ],
         [
          "p",
          "house 1008"
         ],
         [
          "total",
          "30"
         ]
        ],
        "",
        "Still inside."
       ],
       [
        8,
        [
         [
          "a",
          "10, 20, 30"
         ],
         [
          "p",
          "house 1008"
         ],
         [
          "total",
          "60"
         ]
        ],
        "",
        "Add 30."
       ],
       [
        9,
        [
         [
          "a",
          "10, 20, 30"
         ],
         [
          "p",
          "house 1012"
         ],
         [
          "total",
          "60"
         ]
        ],
        "",
        "Move along, past the end."
       ],
       [
        7,
        [
         [
          "a",
          "10, 20, 30"
         ],
         [
          "p",
          "house 1012"
         ],
         [
          "total",
          "60"
         ]
        ],
        "",
        "a + 3 is house 1012, so p is no longer inside. Stop."
       ],
       [
        11,
        [
         [
          "a",
          "10, 20, 30"
         ],
         [
          "p",
          "house 1012"
         ],
         [
          "total",
          "60"
         ]
        ],
        "60\n",
        "Show the total."
       ]
      ],
      "ask": [
       "pointer to an array",
       "array is a pointer"
      ]
     }
    ]
   },
   {
    "id": "heap",
    "title": "Borrow memory",
    "glyph": "malloc and free",
    "blurb": "Ask for memory while the program runs",
    "steps": [
     {
      "kind": "code",
      "title": "How many?",
      "id": "heap-1",
      "text": "Run it and type a small number. The program asks for exactly the room it needs.\n\n`if (squares == NULL)` checks if there was no memory left. Careful programmers always check.",
      "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int n;\n    printf(\"How many squares? \");\n    scanf(\"%d\", &n);\n\n    int *squares = malloc(n * sizeof(int));\n    if (squares == NULL) {\n        printf(\"No memory left!\\n\");\n        return 1;\n    }\n    for (int i = 0; i < n; i++) {\n        squares[i] = i * i;\n    }\n    for (int i = n - 1; i >= 0; i--) {\n        printf(\"%d \", squares[i]);\n    }\n    printf(\"\\n\");\n    free(squares);\n    return 0;\n}\n"
     },
     {
      "kind": "code",
      "title": "Find the leak",
      "id": "heap-2",
      "text": "This program borrows a block in every lap, but never gives it back. Fix it. It should still print the same three lines.",
      "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    for (int lap = 1; lap <= 3; lap++) {\n        int *log = malloc(100 * sizeof(int));\n        log[0] = lap * 5;\n        printf(\"lap %d took %d seconds\\n\", lap, log[0]);\n    }\n    return 0;\n}\n",
      "check": "need(lines.join() === \"lap 1 took 5 seconds,lap 2 took 10 seconds,lap 3 took 15 seconds\", \"It should still print the same three lines.\");\nneed(blocks === 0, `You borrowed ${borrowed} block${borrowed === 1 ? \"\" : \"s\"}, and ${blocks} ${blocks === 1 ? \"was\" : \"were\"} never given back.`);\nneed(borrowed > 0, \"Keep using malloc. Just give the memory back.\");",
      "solution": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    for (int lap = 1; lap <= 3; lap++) {\n        int *log = malloc(100 * sizeof(int));\n        log[0] = lap * 5;\n        printf(\"lap %d took %d seconds\\n\", lap, log[0]);\n        free(log);\n    }\n    return 0;\n}",
      "hints": [
       "Each lap borrows its own block. Where is the last place in the loop that needs it?"
      ]
     },
     {
      "kind": "predict",
      "title": "Who can use it?",
      "id": "heap-3",
      "text": "",
      "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint *make(int value) {\n    int *box = malloc(sizeof(int));\n    *box = value;\n    return box;\n}\n\nint main(void) {\n    int *a = make(4);\n    int *b = make(6);\n    *a = *a + *b;\n    printf(\"%d %d\\n\", *a, *b);\n    free(a);\n    free(b);\n    return 0;\n}\n",
      "options": [
       "4 6",
       "10 6",
       "10 10",
       "Error"
      ],
      "why": "Each call to make borrows a new block. Unlike a normal variable, the block stays after the function ends, until someone frees it.",
      "answer": 1
     },
     {
      "kind": "code",
      "title": "Final challenge: a list that grows",
      "id": "heap-4",
      "text": "Python's lists grow. Build one that does too. `add` puts a value at the end. When there's no room left, get a block **twice as big**.\n\n`realloc(old, new_size)` gives you a bigger block, copies everything over, and frees the old one. Finish `add`. main is ready.",
      "code": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct {\n    int *items;\n    int count;  // how many are in use\n    int room;   // how many fit\n} List;\n\nvoid add(List *list, int value) {\n    // 1. If count has reached room, double room and realloc.\n    // 2. Store the value at the end, and add 1 to count.\n}\n\nint main(void) {\n    List list = {malloc(2 * sizeof(int)), 0, 2};\n    for (int i = 1; i <= 10; i++) {\n        add(&list, i * i);\n    }\n    printf(\"%d items, room for %d\\n\", list.count, list.room);\n    free(list.items);\n    return 0;\n}\n",
      "check": "const r = test(`List l = {malloc(2 * sizeof(int)), 0, 2}; int good = 1; for (int i = 0; i < 50; i++) add(&l, i * 3 + 1); printf(\"\\\\n%d %d\", l.count, l.room); for (int i = 0; i < l.count && i < 50; i++) if (l.items[i] != i * 3 + 1) good = 0; printf(\" %d\\\\n\", good); free(l.items);`);\nconst [c, room, good] = numbers(r.lines.at(-1));\nneed(c === 50, `I added 50 values, but count is ${c}.`);\nneed(room >= 50, `I added 50 values, but room is only ${room}. Make it grow.`);\nneed(good === 1, \"The count and the room are right, but I also looked at the values in the list. Some got lost or mixed up when it grew. Do the old values get copied into the bigger block?\");\nneed(r.blocks === 0, \"Some memory was never given back. realloc frees the old block for you, so use its answer as the new items.\");",
      "solution": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct {\n    int *items;\n    int count;  // how many are in use\n    int room;   // how many fit\n} List;\n\nvoid add(List *list, int value) {\n    if (list->count == list->room) {\n        list->room *= 2;\n        list->items = realloc(list->items, list->room * sizeof(int));\n    }\n    list->items[list->count] = value;\n    list->count++;\n}\n\nint main(void) {\n    List list = {malloc(2 * sizeof(int)), 0, 2};\n    for (int i = 1; i <= 10; i++) {\n        add(&list, i * i);\n    }\n    printf(\"%d items, room for %d\\n\", list.count, list.room);\n    free(list.items);\n    return 0;\n}",
      "hints": [
       "Start with `if (list->count == list->room) {`. Inside, `list->room *= 2;`.",
       "`list->items = realloc(list->items, list->room * sizeof(int));`",
       "Then `list->items[list->count] = value;` and `list->count++;`."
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
      "title": "Borrow it, then give it back",
      "text": "Your program asks \"How many laps?\" and someone types 6. Or 6,000. How big should the array be? An array's size is usually fixed when you write the program. If it's too small, it breaks. If it's huge, it wastes memory. So you ask for the right amount **while the program runs**.\n\n`malloc` borrows a block of memory and gives you its address:\n\n`int *a = malloc(5 * sizeof(int));` means \"5 ints, please\". `sizeof(int)` is how many bytes one int takes. Now use `a[0]` to `a[4]` like an array.\n\nThe block is yours until you give it back with `free(a);`. Python does this for you, all the time. In C it's your job, and there are three rules:\n\n- Free every block **once**. Forgetting is called a **leak**, and freeing twice is a crash\n- Don't touch it after you've freed it\n- Fresh memory is full of old rubbish, so fill it before you read it\n\nC never tells you about a leak. The program just uses more and more memory. A small robot with a leak runs well for an hour, and then stops. In the exercises, this kit counts your blocks for you.\n\n**When you'd use it:** Use `malloc` when you only find out the size later: a photo, a list that someone types in, the levels of a game.\n\n**When not to bother:** If you know the size and it's small, like 7 days, use a normal array. It cleans up after itself, so you can't forget anything.",
      "walk": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int n = 3;\n    int *a = malloc(n * sizeof(int));\n    for (int i = 0; i < n; i++) {\n        a[i] = i * 10;\n    }\n    printf(\"%d\\n\", a[2]);\n    free(a);\n    return 0;\n}",
      "short": "`int *a = malloc(n * sizeof(int));` borrows n ints. `free(a);` gives them back. One malloc, one free.",
      "trace": [
       [
        5,
        [
         [
          "n",
          "3"
         ]
        ],
        "",
        "The size can come from anywhere, even from scanf."
       ],
       [
        6,
        [
         [
          "n",
          "3"
         ],
         [
          "a",
          "house 5000"
         ],
         [
          "block",
          "?, ?, ?"
         ]
        ],
        "",
        "Borrow room for 3 ints. a holds the address. The boxes hold rubbish."
       ],
       [
        7,
        [
         [
          "n",
          "3"
         ],
         [
          "a",
          "house 5000"
         ],
         [
          "block",
          "?, ?, ?"
         ],
         [
          "i",
          "0"
         ]
        ],
        "",
        "Fill them one by one."
       ],
       [
        8,
        [
         [
          "n",
          "3"
         ],
         [
          "a",
          "house 5000"
         ],
         [
          "block",
          "0, ?, ?"
         ],
         [
          "i",
          "0"
         ]
        ],
        "",
        "a[0] is 0."
       ],
       [
        7,
        [
         [
          "n",
          "3"
         ],
         [
          "a",
          "house 5000"
         ],
         [
          "block",
          "0, ?, ?"
         ],
         [
          "i",
          "1"
         ]
        ],
        "",
        "Next."
       ],
       [
        8,
        [
         [
          "n",
          "3"
         ],
         [
          "a",
          "house 5000"
         ],
         [
          "block",
          "0, 10, ?"
         ],
         [
          "i",
          "1"
         ]
        ],
        "",
        "a[1] is 10."
       ],
       [
        7,
        [
         [
          "n",
          "3"
         ],
         [
          "a",
          "house 5000"
         ],
         [
          "block",
          "0, 10, ?"
         ],
         [
          "i",
          "2"
         ]
        ],
        "",
        "Next."
       ],
       [
        8,
        [
         [
          "n",
          "3"
         ],
         [
          "a",
          "house 5000"
         ],
         [
          "block",
          "0, 10, 20"
         ],
         [
          "i",
          "2"
         ]
        ],
        "",
        "a[2] is 20."
       ],
       [
        7,
        [
         [
          "n",
          "3"
         ],
         [
          "a",
          "house 5000"
         ],
         [
          "block",
          "0, 10, 20"
         ]
        ],
        "",
        "i would be 3, so the loop ends."
       ],
       [
        10,
        [
         [
          "n",
          "3"
         ],
         [
          "a",
          "house 5000"
         ],
         [
          "block",
          "0, 10, 20"
         ]
        ],
        "20\n",
        "Use it like an array."
       ],
       [
        11,
        [
         [
          "n",
          "3"
         ],
         [
          "a",
          "house 5000"
         ]
        ],
        "",
        "Give it back. a still holds the address, but the block isn't yours any more."
       ]
      ],
      "ask": [
       "malloc",
       "free",
       "borrow memory",
       "what is the heap",
       "list that can grow",
       "memory leak"
      ]
     },
     {
      "kind": "learn",
      "title": "Memory that outlives a function",
      "text": "You want a function that **makes** something, like a new list, and gives it to main. But normal variables are gone when their function ends. If you handed back the address of one, it would lead to an empty house.\n\nA borrowed block isn't gone. It stays until someone frees it, so a function can make something and hand back its address.\n\nThe type `int *` in front of the function says that it gives back an address: `int *make(int value)`. Whoever gets the address now has the job of freeing the block.\n\nWhat if the block gets too small? `a = realloc(a, 20 * sizeof(int));` gives you a bigger one. It copies the old values over and frees the old block for you. The address may change, so always store the answer.\n\n**When you'd use it:** Use it when a function builds something that others will use, and use `realloc` for a list that keeps growing, like the messages in a chat.\n\n**When not to bother:** If the answer is one number, just `return` the number. Then there's nothing to free.",
      "walk": "#include <stdio.h>\n#include <stdlib.h>\n\nint *make(int value) {\n    int *p = malloc(sizeof(int));\n    *p = value;\n    return p;\n}\n\nint main(void) {\n    int *a = make(7);\n    *a = *a + 1;\n    printf(\"%d\\n\", *a);\n    free(a);\n    return 0;\n}",
      "short": "A borrowed block stays after the function ends. `return` its address, and free it when you're done. `a = realloc(a, size);` makes it bigger.",
      "deeper": {
       "title": "Why does a variable vanish when its function ends?",
       "text": "Because its room is needed again.\n\nNormal variables live in a part of memory called the **stack**. Think of a pile of trays. When you call a function, a tray with its variables is put on top. If that function calls another one, a tray goes on top of that. When a function ends, its tray is taken away, and the next call gets the same place.\n\nThat's very quick. Nobody has to look for free room, and nobody has to tidy up. `malloc` takes its blocks from another part, called the **heap**. Things there stay until you free them.\n\nThe program below shows it. `down` calls itself, and every call has its own `box` at another address. Then `down` is called again from the start, and gets the very same addresses. (`(unsigned long)&box` turns the address into a plain number, and `%lu` prints it.)\n\n**What can go wrong:** if you give back the address of a normal variable, it leads to a tray that's gone. The next function writes its own things there.\n\nAnd the pile has a limit. A function that calls itself forever fills it up. That's a **stack overflow**.\n\n**Find out:** do the addresses go up or down? How far apart are they? It's more than one `int` needs, because a tray holds other things too.\n\n**Look up next:** stack and heap.",
       "code": "#include <stdio.h>\n\nvoid down(int left) {\n    int box = left;\n    printf(\"box %d is at %lu\\n\", box, (unsigned long)&box);\n    if (left > 1) down(left - 1);\n}\n\nint main(void) {\n    down(3);\n    printf(\"again\\n\");\n    down(3);\n    return 0;\n}\n"
      },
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
        "Start at main."
       ],
       [
        4,
        [
         [
          "in",
          "make"
         ],
         [
          "value",
          "7"
         ]
        ],
        "",
        "Jump into make."
       ],
       [
        5,
        [
         [
          "in",
          "make"
         ],
         [
          "value",
          "7"
         ],
         [
          "p",
          "house 5000"
         ],
         [
          "block",
          "?"
         ]
        ],
        "",
        "Borrow room for one int."
       ],
       [
        6,
        [
         [
          "in",
          "make"
         ],
         [
          "value",
          "7"
         ],
         [
          "p",
          "house 5000"
         ],
         [
          "block",
          "7"
         ]
        ],
        "",
        "Put 7 in the block."
       ],
       [
        7,
        [
         [
          "in",
          "make"
         ],
         [
          "gives back",
          "house 5000"
         ],
         [
          "block",
          "7"
         ]
        ],
        "",
        "p and value disappear. The block stays."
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
          "house 5000"
         ],
         [
          "block",
          "7"
         ]
        ],
        "",
        "main has the address now."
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
          "house 5000"
         ],
         [
          "block",
          "8"
         ]
        ],
        "",
        "Open the block and add 1."
       ],
       [
        13,
        [
         [
          "in",
          "main"
         ],
         [
          "a",
          "house 5000"
         ],
         [
          "block",
          "8"
         ]
        ],
        "8\n",
        "Show it."
       ],
       [
        14,
        [
         [
          "in",
          "main"
         ],
         [
          "a",
          "house 5000"
         ]
        ],
        "",
        "main has the address, so main gives the block back."
       ]
      ],
      "ask": [
       "what is the stack",
       "what is the heap",
       "why does a variable disappear when a function ends",
       "realloc",
       "return an array",
       "make an array bigger"
      ]
     }
    ]
   },
   {
    "id": "bits",
    "title": "Bits",
    "glyph": "port |= 1 << 3",
    "blurb": "Eight switches in one number",
    "steps": [
     {
      "kind": "code",
      "title": "Watch the switches",
      "id": "bits-1",
      "text": "`show` prints the 8 bits. Run it, then add lines that turn on bit 7, flip bit 1, and show the port again.",
      "code": "#include <stdio.h>\n#include <stdint.h>\n\nvoid show(uint8_t port) {\n    for (int bit = 7; bit >= 0; bit--) {\n        printf(\"%d\", (port >> bit) & 1);\n    }\n    printf(\"\\n\");\n}\n\nint main(void) {\n    uint8_t port = 0;\n    show(port);\n    port |= (1 << 2);\n    show(port);\n    port |= (1 << 5);\n    show(port);\n    return 0;\n}\n"
     },
     {
      "kind": "predict",
      "title": "Which number?",
      "id": "bits-2",
      "text": "",
      "code": "#include <stdio.h>\n#include <stdint.h>\n\nint main(void) {\n    uint8_t port = 0;\n    port |= (1 << 1);\n    port |= (1 << 2);\n    port |= (1 << 1);\n    printf(\"%d\\n\", port);\n    return 0;\n}\n",
      "options": [
       "4",
       "5",
       "6",
       "8"
      ],
      "why": "Bit 1 is worth 2 and bit 2 is worth 4, so that's 6. Turning on a switch that's already on changes nothing.",
      "answer": 2
     },
     {
      "kind": "code",
      "title": "Final challenge: a pin driver",
      "id": "bits-3",
      "text": "Write the three functions every robot board needs. `pins` holds 8 pins, one bit each.\n\n- `pin_on(n)` turns pin n on\n- `pin_off(n)` turns pin n off\n- `pin_read(n)` gives back 1 if it's on and 0 if it's off\n\nThe other pins must never change.",
      "code": "#include <stdio.h>\n#include <stdint.h>\n\nuint8_t pins = 0;\n\nvoid pin_on(int n) {\n\n}\n\nvoid pin_off(int n) {\n\n}\n\nint pin_read(int n) {\n    return 0;\n}\n\nint main(void) {\n    pin_on(3);\n    pin_on(5);\n    pin_off(3);\n    printf(\"pin 3: %d, pin 5: %d\\n\", pin_read(3), pin_read(5));\n    return 0;\n}\n",
      "check": "const go = code => numbers(test(`pins = 0; ${code}`).lines.at(-1));\nlet g = go(`pin_on(0); pin_on(7); pin_on(7); printf(\"\\\\n%d\\\\n\", pins);`);\nneed(g[0] === 129, `After pin_on(0) and pin_on(7), pins should be 129, which is 10000001. I got ${g[0]}.`);\ng = go(`pins = 255; pin_off(4); pin_off(4); printf(\"\\\\n%d\\\\n\", pins);`);\nneed(g[0] === 239, `With all pins on, pin_off(4) should leave 11101111, which is 239. I got ${g[0]}.${g[0] === 255 ? \" Flipping twice turns it back on.\" : \"\"}`);\ng = go(`pins = 40; printf(\"\\\\n%d %d %d %d %d\\\\n\", pin_read(3), pin_read(5), pin_read(4), pin_read(0), pins);`);\nneed(g[0] === 1 && g[1] === 1, `pins is 00101000. pin_read(3) and pin_read(5) should both be exactly 1. I got ${g[0]} and ${g[1]}.`);\nneed(g[2] === 0 && g[3] === 0, `pins is 00101000. pin_read(4) and pin_read(0) should be 0. I got ${g[2]} and ${g[3]}.`);\nneed(g[4] === 40, \"Reading a pin shouldn't change anything.\");",
      "solution": "#include <stdio.h>\n#include <stdint.h>\n\nuint8_t pins = 0;\n\nvoid pin_on(int n) {\n    pins |= (1 << n);\n}\n\nvoid pin_off(int n) {\n    pins &= ~(1 << n);\n}\n\nint pin_read(int n) {\n    return (pins >> n) & 1;\n}\n\nint main(void) {\n    pin_on(3);\n    pin_on(5);\n    pin_off(3);\n    printf(\"pin 3: %d, pin 5: %d\\n\", pin_read(3), pin_read(5));\n    return 0;\n}",
      "hints": [
       "On: `pins |= (1 << n);`. Off: `pins &= ~(1 << n);`.",
       "To read exactly 0 or 1, push the bit down to the end first: `(pins >> n) & 1`."
      ]
     }
    ],
    "flow": [
     "L1",
     "L2",
     1,
     2,
     3
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "",
     "code": "#include <stdio.h>\n\nint main(void) {\n    int a = 5;\n    printf(\"%d %d\\n\", a & 1, a << 1);\n    return 0;\n}\n",
     "options": [
      "5 6",
      "1 10",
      "0 10",
      "1 6"
     ],
     "why": "5 is 101 in binary. `& 1` keeps only the last bit, which is 1. `<< 1` moves every bit one place left, which doubles the number.",
     "answer": 1
    },
    "learn": [
     {
      "kind": "learn",
      "title": "Eight switches in one number",
      "text": "A robot board has 8 lamps, and each one is on or off. Eight `int`s would take 32 bytes, for something that needs only 8 tiny switches. Chips do it better: they put all 8 in **one** number.\n\nA `uint8_t` is a number made of 8 bits, which means 8 switches. Bit 0 might be an LED and bit 3 a motor.\n\nThe switches are numbered from the **right**, starting at 0. Each one is worth twice as much as the one on its right:\n\n- bits 0 to 3 are worth 1, 2, 4 and 8\n- bits 4 to 7 are worth 16, 32, 64 and 128\n\nTo read the whole number, add up the switches that are on. `00001000` is 8. `00001001` has bit 3 and bit 0 on, so it's 8 + 1 = 9.\n\n**When you'd use it:** Use bits to talk to a chip about its pins, or to pack lots of yes/no answers into very little room.\n\n**When not to bother:** In a normal program with three yes/no settings, use three `bool`s. They're much easier to read.",
      "walk": "#include <stdio.h>\n#include <stdint.h>\n\nint main(void) {\n    uint8_t lamps = 0;\n    lamps = lamps + 1;\n    lamps = lamps + 4;\n    printf(\"%d\\n\", lamps);\n    return 0;\n}",
      "short": "8 switches in one number. From the right they're worth 1, 2, 4, 8, 16, 32, 64 and 128. Add up the ones that are on.",
      "trace": [
       [
        5,
        [
         [
          "lamps",
          "0"
         ],
         [
          "switches",
          "00000000"
         ]
        ],
        "",
        "All lamps are off."
       ],
       [
        6,
        [
         [
          "lamps",
          "1"
         ],
         [
          "switches",
          "00000001"
         ]
        ],
        "",
        "Bit 0 is worth 1. That's the first lamp from the right."
       ],
       [
        7,
        [
         [
          "lamps",
          "5"
         ],
         [
          "switches",
          "00000101"
         ]
        ],
        "",
        "Bit 2 is worth 4. Now two lamps are on."
       ],
       [
        8,
        [
         [
          "lamps",
          "5"
         ],
         [
          "switches",
          "00000101"
         ]
        ],
        "5\n",
        "4 + 1 is 5. One number, eight lamps."
       ]
      ],
      "ask": [
       "what are bits",
       "bits",
       "binary",
       "hex",
       "read a binary number"
      ]
     },
     {
      "kind": "learn",
      "title": "Change just one switch",
      "text": "Now switch on lamp 3 and leave the other seven alone. You could add 8. But if lamp 3 was already on, adding 8 again would turn it off and mess up its neighbour. You need a way to say \"only this one\".\n\n`1 << 3` makes `00001000` for you. It's a 1, pushed 3 places to the left. It's called a **mask**, because it picks out one switch.\n\n- `port |= (1 << 3)` turns bit 3 **on** (`|` means or)\n- `port &= ~(1 << 3)` turns it **off** (`~` flips every bit of the mask)\n- `port ^= (1 << 3)` **flips** it\n- `if (port & (1 << 3))` asks: is it on? For an answer that's exactly 1 or 0, push the switch down to the end first: `(port >> 3) & 1`\n\nAll the other switches stay as they were.\n\n**When you'd use it:** Use a mask to switch one LED or motor on a board. You'll see lines just like these in real Arduino code.\n\n**When not to bother:** To change all 8 at once, just store a new number: `port = 0;` turns everything off.",
      "walk": "#include <stdio.h>\n#include <stdint.h>\n\nint main(void) {\n    uint8_t port = 0;\n    port |= (1 << 3);\n    port |= (1 << 0);\n    port &= ~(1 << 3);\n    printf(\"%d\\n\", port);\n    return 0;\n}",
      "short": "Mask: `1 << n`. On: `port |= mask`. Off: `port &= ~mask`. Flip: `port ^= mask`. Ask: `port & mask`.",
      "trace": [
       [
        5,
        [
         [
          "port",
          "0"
         ],
         [
          "switches",
          "00000000"
         ]
        ],
        "",
        "All switches off."
       ],
       [
        6,
        [
         [
          "port",
          "8"
         ],
         [
          "switches",
          "00001000"
         ]
        ],
        "",
        "Turn on bit 3."
       ],
       [
        7,
        [
         [
          "port",
          "9"
         ],
         [
          "switches",
          "00001001"
         ]
        ],
        "",
        "Turn on bit 0. Bit 3 stays on."
       ],
       [
        8,
        [
         [
          "port",
          "1"
         ],
         [
          "switches",
          "00000001"
         ]
        ],
        "",
        "Turn off bit 3. Bit 0 stays on."
       ],
       [
        9,
        [
         [
          "port",
          "1"
         ],
         [
          "switches",
          "00000001"
         ]
        ],
        "1\n",
        "As a number, it's 1."
       ]
      ],
      "ask": [
       "what does << do",
       "mask",
       "turn a bit on",
       "turn a bit off",
       "what does | do",
       "what does >> do"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "projects",
  "title": "Projects",
  "blurb": "Bigger programs, built piece by piece. Each piece carries on from your last one.",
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
      "text": "The computer picks a secret number from 1 to 20. Ask for one guess and say `too high`, `too low` or `correct`.\n\n`rand()` gives a big random number. `rand() % 20` leaves 0 to 19, and adding 1 makes it 1 to 20. `srand(time(NULL))` shuffles things first, so it's different every time.",
      "answers": [
       "1"
      ],
      "code": "#include <stdio.h>\n#include <stdlib.h>\n#include <time.h>\n\nint main(void) {\n    srand(time(NULL));\n    int secret = rand() % 20 + 1;\n    int guess;\n\n    return 0;\n}\n",
      "check": "const t = (s, g) => withValues({secret: s}, g).lines.at(-1).toLowerCase();\nfor (const [s, g, want] of [[10, 15, \"too high\"], [10, 3, \"too low\"], [10, 10, \"correct\"], [1, 2, \"too high\"]]) need(t(s, g).includes(want), `With the secret ${s} and the guess ${g}, I want ${want}. I got: ${t(s, g)}`);",
      "solution": "#include <stdio.h>\n#include <stdlib.h>\n#include <time.h>\n\nint main(void) {\n    srand(time(NULL));\n    int secret = rand() % 20 + 1;\n    int guess;\n    printf(\"Your guess (1 to 20): \");\n    scanf(\"%d\", &guess);\n    if (guess > secret) {\n        printf(\"too high\\n\");\n    } else if (guess < secret) {\n        printf(\"too low\\n\");\n    } else {\n        printf(\"correct\\n\");\n    }\n    return 0;\n}",
      "hints": [
       "Read the guess with `scanf(\"%d\", &guess);`. Then you need `if`, `else if` and `else`."
      ]
     },
     {
      "kind": "code",
      "title": "Piece 2: keep guessing",
      "id": "guess-2",
      "text": "Let the player guess until they get it. Then print how many guesses it took, like `4 guesses`.",
      "carry": true,
      "answers": [
       "1",
       "2",
       "3",
       "4",
       "5",
       "6",
       "7",
       "8",
       "9",
       "10",
       "11",
       "12",
       "13",
       "14",
       "15",
       "16",
       "17",
       "18",
       "19",
       "20"
      ],
      "check": "let r = withValues({secret: 12}, 5, 15, 12);\nneed(/correct/i.test(r.out) && numbers(r.lines.at(-1)).at(-1) === 3, `The secret was 12. I guessed 5, 15, 12 and want correct, then 3 guesses. I got: ${r.lines.slice(-2).join(\" / \")}`);\nr = withValues({secret: 7}, 7);\nneed(numbers(r.lines.at(-1)).at(-1) === 1, `When I got it first time, I wanted 1 guesses. I got: ${r.lines.at(-1)}`);",
      "solution": "#include <stdio.h>\n#include <stdlib.h>\n#include <time.h>\n\nint main(void) {\n    srand(time(NULL));\n    int secret = rand() % 20 + 1;\n    int guess = 0;\n    int count = 0;\n    while (guess != secret) {\n        printf(\"Your guess (1 to 20): \");\n        scanf(\"%d\", &guess);\n        count++;\n        if (guess > secret) {\n            printf(\"too high\\n\");\n        } else if (guess < secret) {\n            printf(\"too low\\n\");\n        } else {\n            printf(\"correct\\n\");\n        }\n    }\n    printf(\"%d guesses\\n\", count);\n    return 0;\n}",
      "hints": [
       "Set `int guess = 0;` so it can't be right by accident. Then loop `while (guess != secret)`.",
       "Count each guess right after the `scanf`."
      ],
      "code": "#include <stdio.h>\n#include <stdlib.h>\n#include <time.h>\n\nint main(void) {\n    srand(time(NULL));\n    int secret = rand() % 20 + 1;\n    int guess;\n    printf(\"Your guess (1 to 20): \");\n    scanf(\"%d\", &guess);\n    if (guess > secret) {\n        printf(\"too high\\n\");\n    } else if (guess < secret) {\n        printf(\"too low\\n\");\n    } else {\n        printf(\"correct\\n\");\n    }\n    return 0;\n}\n"
     },
     {
      "kind": "code",
      "title": "Piece 3: swap sides",
      "id": "guess-3",
      "text": "Now **you** think of a number from 1 to 100, and the computer guesses. Answer `h` if its guess is too high, `l` if it's too low, and `c` if it's correct.\n\nIf it always guesses the middle, it never needs more than 7 guesses. At the end, print the number and how many guesses it took, like `Got it: 42 in 7`.",
      "answers": [
       "c"
      ],
      "code": "#include <stdio.h>\n\nint main(void) {\n    int low = 1;\n    int high = 100;\n    int count = 0;\n    char answer = ' ';\n\n    while (answer != 'c') {\n        int guess = low;\n        count++;\n        printf(\"Is it %d? \", guess);\n        scanf(\" %c\", &answer);\n        low = guess + 1;\n    }\n    printf(\"Got it: %d in %d\\n\", low, count);\n    return 0;\n}\n",
      "check": "for (const secret of [42, 1, 100, 77, 50]) {\n  const said = []; let r, tries = 0;\n  for (;;) {\n    r = run_partly(said); if (!r.waiting) break;\n    need(++tries <= 12, `My number was ${secret} and you needed more than 12 guesses. Guess the middle each time.`);\n    const g = numbers(r.out).at(-1); need(g !== undefined, \"Show your guess before you ask.\");\n    said.push(g > secret ? \"h\" : g < secret ? \"l\" : \"c\");\n  }\n  need(tries <= 7, `My number was ${secret} and it took ${tries} guesses. If you always guess the middle, 7 is enough.`);\n  const n = numbers(r.lines.at(-1)); need(n[0] === secret && n[1] === tries, `My number was ${secret}, found in ${tries}. Your last line was: ${r.lines.at(-1)}`);\n}",
      "solution": "#include <stdio.h>\n\nint main(void) {\n    int low = 1;\n    int high = 100;\n    int count = 0;\n    int guess = 0;\n    char answer = ' ';\n\n    while (answer != 'c') {\n        guess = (low + high) / 2;\n        count++;\n        printf(\"Is it %d? \", guess);\n        scanf(\" %c\", &answer);\n        if (answer == 'h') {\n            high = guess - 1;\n        } else if (answer == 'l') {\n            low = guess + 1;\n        }\n    }\n    printf(\"Got it: %d in %d\\n\", guess, count);\n    return 0;\n}",
      "hints": [
       "The middle is `(low + high) / 2`.",
       "If the answer is `h`, the number is below the guess, so `high = guess - 1;`. If it's `l`, then `low = guess + 1;`.",
       "Keep `guess` outside the loop, so you can print it at the end."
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
      "title": "Random numbers",
      "text": "A guessing game with the same secret number every time is only fun once. You want a number that **nobody** knows, not even the person who wrote the game.\n\n`rand()` gives you a big number that looks random. It comes from `<stdlib.h>`.\n\nYou want a small one, like a dice roll. `% 6` gives what's left after dividing by 6, so that's always 0, 1, 2, 3, 4 or 5. Add 1 and you have 1 to 6:\n\n`int dice = rand() % 6 + 1;`\n\nOn its own, `rand()` gives the same numbers in every run. Write `srand(time(NULL));` **once**, at the start of main. It mixes in the time from the clock, so every game is different. It needs `<time.h>`.\n\n**When you'd use it:** Use it for dice, shuffled cards, enemies that move by surprise, or a robot that turns a random way when it's stuck.\n\n**When not to bother:** While you're looking for a bug, leave `srand` out. Then every run is the same, and you can make the bug happen again. And never use `rand()` for real passwords, because it can be worked out.",
      "walk": "#include <stdio.h>\n\nint main(void) {\n    int big = 20;\n    int left = big % 6;\n    int dice = left + 1;\n    printf(\"%d\\n\", dice);\n    return 0;\n}",
      "short": "`rand() % n + 1` is a random number from 1 to n. Call `srand(time(NULL));` once at the start.",
      "trace": [
       [
        4,
        [
         [
          "big",
          "20"
         ]
        ],
        "",
        "Let's pretend rand() gave us 20."
       ],
       [
        5,
        [
         [
          "big",
          "20"
         ],
         [
          "left",
          "2"
         ]
        ],
        "",
        "6 goes into 20 three times, with 2 left over. It can never be 6 or more."
       ],
       [
        6,
        [
         [
          "big",
          "20"
         ],
         [
          "left",
          "2"
         ],
         [
          "dice",
          "3"
         ]
        ],
        "",
        "Add 1, so it's from 1 to 6."
       ],
       [
        7,
        [
         [
          "big",
          "20"
         ],
         [
          "left",
          "2"
         ],
         [
          "dice",
          "3"
         ]
        ],
        "3\n",
        "You rolled a 3."
       ]
      ],
      "ask": [
       "random number",
       "rand",
       "roll a dice",
       "guess the number",
       "srand",
       "make a game"
      ]
     },
     {
      "kind": "learn",
      "title": "Guess the middle",
      "text": "Think of a number from 1 to 100. If I guess 50 and you say \"too high\", half of the numbers are out at once. That's much better than trying 1, 2, 3 and so on.\n\nKeep two boxes, `low` and `high`. The answer is always somewhere between them. Guess the middle, then move one of them:\n\n- Too high: `high = guess - 1`\n- Too low: `low = guess + 1`\n\nThis is called **binary search**. It finds one number in a million in 20 guesses.\n\n**When you'd use it:** It works whenever things are **in order**: a word in a dictionary, a name in a sorted list, or a page number in a thick book.\n\n**When not to bother:** If the list isn't in order, \"too high\" tells you nothing. Then you have to look at everything, one by one. For 10 things that's quick enough anyway.",
      "walk": "#include <stdio.h>\n\nint main(void) {\n    int secret = 6;\n    int low = 1;\n    int high = 10;\n    int guess = 0;\n    while (guess != secret) {\n        guess = (low + high) / 2;\n        printf(\"%d\\n\", guess);\n        if (guess > secret) {\n            high = guess - 1;\n        } else if (guess < secret) {\n            low = guess + 1;\n        }\n    }\n    return 0;\n}",
      "short": "Guess `(low + high) / 2`. Too high: `high = guess - 1`. Too low: `low = guess + 1`.",
      "trace": [
       [
        4,
        [
         [
          "secret",
          "6"
         ]
        ],
        "",
        "The number to find."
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
         ]
        ],
        "",
        "It's at least 1."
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
          "1"
         ],
         [
          "high",
          "10"
         ]
        ],
        "",
        "It's at most 10."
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
          "10"
         ],
         [
          "guess",
          "0"
         ]
        ],
        "",
        "No guess yet."
       ],
       [
        9,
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
          "10"
         ],
         [
          "guess",
          "5"
         ]
        ],
        "",
        "11 / 2 is 5, because it's int division."
       ],
       [
        10,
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
          "10"
         ],
         [
          "guess",
          "5"
         ]
        ],
        "5\n",
        "First guess."
       ],
       [
        14,
        [
         [
          "secret",
          "6"
         ],
         [
          "low",
          "6"
         ],
         [
          "high",
          "10"
         ],
         [
          "guess",
          "5"
         ]
        ],
        "",
        "Too low, so 1 to 5 are all out."
       ],
       [
        9,
        [
         [
          "secret",
          "6"
         ],
         [
          "low",
          "6"
         ],
         [
          "high",
          "10"
         ],
         [
          "guess",
          "8"
         ]
        ],
        "",
        "The middle of 6 and 10."
       ],
       [
        10,
        [
         [
          "secret",
          "6"
         ],
         [
          "low",
          "6"
         ],
         [
          "high",
          "10"
         ],
         [
          "guess",
          "8"
         ]
        ],
        "8\n",
        "Second guess."
       ],
       [
        12,
        [
         [
          "secret",
          "6"
         ],
         [
          "low",
          "6"
         ],
         [
          "high",
          "7"
         ],
         [
          "guess",
          "8"
         ]
        ],
        "",
        "Too high, so 8 to 10 are out."
       ],
       [
        9,
        [
         [
          "secret",
          "6"
         ],
         [
          "low",
          "6"
         ],
         [
          "high",
          "7"
         ],
         [
          "guess",
          "6"
         ]
        ],
        "",
        "13 / 2 is 6."
       ],
       [
        10,
        [
         [
          "secret",
          "6"
         ],
         [
          "low",
          "6"
         ],
         [
          "high",
          "7"
         ],
         [
          "guess",
          "6"
         ]
        ],
        "6\n",
        "Got it, in 3 guesses."
       ]
      ],
      "ask": [
       "binary search",
       "guess in the fewest tries"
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
      "title": "Piece 1: move one letter",
      "id": "cipher-1",
      "text": "A Caesar code moves every letter along the alphabet. With a key of 3, `a` becomes `d`. At the end it wraps round, so `y` becomes `b`.\n\nWrite `char move(char c, int key)`. It moves small letters and leaves everything else alone. Keys go from 0 to 25.",
      "code": "#include <stdio.h>\n\nchar move(char c, int key) {\n    return c;\n}\n\nint main(void) {\n    printf(\"%c%c%c\\n\", move('a', 3), move('y', 3), move('!', 3));\n    return 0;\n}\n",
      "check": "for (const [c, k, want] of [[\"a\", 3, \"d\"], [\"y\", 3, \"b\"], [\"z\", 1, \"a\"], [\"m\", 0, \"m\"], [\"a\", 25, \"z\"], [\"!\", 3, \"!\"], [\" \", 5, \" \"], [\"z\", 25, \"y\"]]) {\n  const got = test(`printf(\"\\\\n[%c]\\\\n\", move('${c}', ${k}));`).lines.at(-1);\n  need(got === `[${want}]`, `move('${c}', ${k}) should be '${want}'. I got ${got}`);\n}",
      "solution": "#include <stdio.h>\n\nchar move(char c, int key) {\n    if (c >= 'a' && c <= 'z') {\n        return 'a' + (c - 'a' + key) % 26;\n    }\n    return c;\n}\n\nint main(void) {\n    printf(\"%c%c%c\\n\", move('a', 3), move('y', 3), move('!', 3));\n    return 0;\n}",
      "hints": [
       "Letters are numbers. `c - 'a'` turns a letter into 0 to 25.",
       "`(c - 'a' + key) % 26` moves it and wraps it round. Add `'a'` to turn it back into a letter.",
       "Only do it when `c >= 'a' && c <= 'z'`."
      ]
     },
     {
      "kind": "code",
      "title": "Piece 2: whole messages",
      "id": "cipher-2",
      "text": "Add `void encode(char *text, int key)`. It changes a whole message, right where it lives. In main, use it to hide `hello robot` with key 3 and print it. You should get `khoor urerw`.",
      "carry": true,
      "check": "const t = (s, k) => test(`char w[60] = \"${s}\"; encode(w, ${k}); printf(\"\\\\n[%s]\\\\n\", w);`).lines.at(-1);\nfor (const [s, k, want] of [[\"hello robot\", 3, \"khoor urerw\"], [\"xyz\", 3, \"abc\"], [\"\", 4, \"\"], [\"stay here!\", 1, \"tubz ifsf!\"]]) need(t(s, k) === `[${want}]`, `\"${s}\" with key ${k} should be \"${want}\". I got ${t(s, k)}`);\nneed(/khoor urerw/.test(out), \"Now use it in main and print the hidden message.\");",
      "solution": "#include <stdio.h>\n\nchar move(char c, int key) {\n    if (c >= 'a' && c <= 'z') {\n        return 'a' + (c - 'a' + key) % 26;\n    }\n    return c;\n}\n\nvoid encode(char *text, int key) {\n    for (int i = 0; text[i] != '\\0'; i++) {\n        text[i] = move(text[i], key);\n    }\n}\n\nint main(void) {\n    char message[] = \"hello robot\";\n    encode(message, 3);\n    printf(\"%s\\n\", message);\n    return 0;\n}",
      "hints": [
       "Loop until `'\\0'`, and use `move` on each letter.",
       "In main: `char message[] = \"hello robot\";`, then `encode(message, 3);`."
      ],
      "code": "#include <stdio.h>\n\nchar move(char c, int key) {\n    if (c >= 'a' && c <= 'z') {\n        return 'a' + (c - 'a' + key) % 26;\n    }\n    return c;\n}\n\nint main(void) {\n    printf(\"%c%c%c\\n\", move('a', 3), move('y', 3), move('!', 3));\n    return 0;\n}\n"
     },
     {
      "kind": "code",
      "title": "Piece 3: crack it",
      "id": "cipher-3",
      "text": "You found this message, but not the key: `wkh wuhdvxuh lv xqghu wkh rog wuhh`.\n\nThere are only 26 keys. Print the message moved by every key from 0 to 25, one on each line, with the key in front. Then read the list and find the secret.\n\nSet `int key` to the one that makes sense, and print that message on the last line.",
      "carry": true,
      "check": "need(lines.length >= 27, `I want 26 lines, one for each key, and then the answer. You printed ${lines.length}.`);\nconst plain = \"the treasure is under the old tree\";\nneed(lines.slice(0, -1).some(l => l.includes(\"wkh wuhdvxuh\")) && lines.slice(0, -1).some(l => l.includes(\"uif usfbtvsf\")), \"I don't see all 26 versions. Start each one from a fresh copy of the message.\");\nneed(lines.at(-1).includes(plain), \"The list is there. Now print the version that makes sense on the last line.\");\nneed(!code.includes(plain), \"Let the program turn it into English. Don't type the answer in.\");",
      "solution": "#include <stdio.h>\n#include <string.h>\n\nchar move(char c, int key) {\n    if (c >= 'a' && c <= 'z') {\n        return 'a' + (c - 'a' + key) % 26;\n    }\n    return c;\n}\n\nvoid encode(char *text, int key) {\n    for (int i = 0; text[i] != '\\0'; i++) {\n        text[i] = move(text[i], key);\n    }\n}\n\nint main(void) {\n    char secret[] = \"wkh wuhdvxuh lv xqghu wkh rog wuhh\";\n    char copy[60];\n    for (int k = 0; k < 26; k++) {\n        strcpy(copy, secret);\n        encode(copy, k);\n        printf(\"%2d %s\\n\", k, copy);\n    }\n    int key = 23;\n    encode(secret, key);\n    printf(\"%s\\n\", secret);\n    return 0;\n}",
      "hints": [
       "`encode` changes the text, so copy it fresh for each key: `strcpy(copy, secret);` with `#include <string.h>`.",
       "Moving forward by 23 is the same as moving back by 3."
      ],
      "code": "#include <stdio.h>\n\nchar move(char c, int key) {\n    if (c >= 'a' && c <= 'z') {\n        return 'a' + (c - 'a' + key) % 26;\n    }\n    return c;\n}\n\nvoid encode(char *text, int key) {\n    for (int i = 0; text[i] != '\\0'; i++) {\n        text[i] = move(text[i], key);\n    }\n}\n\nint main(void) {\n    char message[] = \"hello robot\";\n    encode(message, 3);\n    printf(\"%s\\n\", message);\n    return 0;\n}\n"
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
      "title": "Round and round the alphabet",
      "text": "You want to send your friend a message that nobody else can read. Move every letter 3 places along, and `hi` becomes `kl`. Julius Caesar did this 2,000 years ago. But what comes 3 places after z?\n\nFirst, turn the letter into a number from 0 to 25. `c - 'a'` does that: a is 0, b is 1, and z is 25.\n\nNow add the key. z plus 3 is 28, and there's no letter 28. It should start again at a. `% 26` does exactly that, because 28 % 26 is 2, and that's c. It works like a clock, where 3 hours after 11 is 2.\n\nAt the end, add `'a'` again to turn the number back into a letter.\n\n**When you'd use it:** Use `%` whenever something goes **round**: the hours on a clock, the days of the week, or whose turn it is. With 4 players, `(player + 1) % 4` goes 0, 1, 2, 3 and back to 0.\n\n**When not to bother:** Don't use this code for real secrets. There are only 26 keys, and key 0 changes nothing. In piece 3 you'll crack it yourself.",
      "walk": "#include <stdio.h>\n\nint main(void) {\n    char c = 'y';\n    int place = c - 'a';\n    place = place + 5;\n    place = place % 26;\n    c = 'a' + place;\n    printf(\"%c\\n\", c);\n    return 0;\n}",
      "short": "`c - 'a'` makes a number from 0 to 25. `% 26` wraps it round. `'a' + n` makes it a letter again.",
      "trace": [
       [
        4,
        [
         [
          "c",
          "'y'"
         ]
        ],
        "",
        "We want to move y along by 5."
       ],
       [
        5,
        [
         [
          "c",
          "'y'"
         ],
         [
          "place",
          "24"
         ]
        ],
        "",
        "y is number 24, counting from 0."
       ],
       [
        6,
        [
         [
          "c",
          "'y'"
         ],
         [
          "place",
          "29"
         ]
        ],
        "",
        "Too far. The alphabet ends at 25."
       ],
       [
        7,
        [
         [
          "c",
          "'y'"
         ],
         [
          "place",
          "3"
         ]
        ],
        "",
        "29 % 26 is 3, so it wraps round."
       ],
       [
        8,
        [
         [
          "c",
          "'d'"
         ],
         [
          "place",
          "3"
         ]
        ],
        "",
        "a plus 3 is d."
       ],
       [
        9,
        [
         [
          "c",
          "'d'"
         ],
         [
          "place",
          "3"
         ]
        ],
        "d\n",
        "y, z, a, b, c, d. That's 5 steps."
       ]
      ],
      "ask": [
       "secret code",
       "caesar cipher",
       "encrypt",
       "secret message"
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
      "text": "Ask for a command like `f3` and drive. `f3` means forward 3, `l` means left and `r` means right.\n\n`scanf(\"%9s\", word)` reads the command as text. `word[0]` is the letter, and `atoi(word + 1)` turns the rest into a number. That's a pointer trick: it starts reading one box further along.\n\nTry it with `f3`.",
      "answers": [
       "f3"
      ],
      "world": "########\n#......#\n#>.....#\n#......#\n########",
      "code": "#include <stdio.h>\n#include <stdlib.h>\n#include \"robot.h\"\n\nvoid obey(char *word) {\n\n}\n\nint main(void) {\n    char word[10];\n    printf(\"Command: \");\n    scanf(\"%9s\", word);\n    obey(word);\n    return 0;\n}\n",
      "check": "const w = \"########\\n#......#\\n#......#\\n#..>...#\\n#......#\\n#......#\\n########\";\nconst t = (c, x, y, d) => { const r = test(c.map(s => `{ char k[10] = \"${s}\"; obey(k); }`).join(\"\\n\"), {world: w}); need(r.world.x === x && r.world.y === y && r.world.d === d, `I sent ${c.join(\" \")} and the robot ended up in the wrong place or facing the wrong way.`); };\nt([\"f2\"], 5, 3, 0); t([\"l\"], 3, 3, 3); t([\"r\"], 3, 3, 1); t([\"f1\", \"r\", \"f2\"], 4, 5, 1); t([\"l\", \"f2\", \"l\", \"f1\"], 2, 1, 2);",
      "solution": "#include <stdio.h>\n#include <stdlib.h>\n#include \"robot.h\"\n\nvoid obey(char *word) {\n    switch (word[0]) {\n        case 'f':\n            robot_forward(atoi(word + 1));\n            break;\n        case 'l':\n            robot_left();\n            break;\n        case 'r':\n            robot_right();\n            break;\n    }\n}\n\nint main(void) {\n    char word[10];\n    printf(\"Command: \");\n    scanf(\"%9s\", word);\n    obey(word);\n    return 0;\n}",
      "hints": [
       "`switch (word[0])`, or a few `if`s. Letters go in single quotes: `'f'`.",
       "`robot_forward(atoi(word + 1));`"
      ]
     },
     {
      "kind": "code",
      "title": "Piece 2: stay safe",
      "id": "remote-2",
      "text": "Make `obey` safe, so no command can ever crash the robot. If someone asks for more squares than there are, drive as far as you can and say `bump`.\n\nThen make main keep asking until the command is `stop`. Get to the flag.",
      "carry": true,
      "answers": [
       "f5",
       "r",
       "f3",
       "stop"
      ],
      "world": "########\n#>.....#\n#.####.#\n#.####.#\n#.....G#\n########",
      "check": "const w = \"#####\\n#...#\\n#.>.#\\n#...#\\n#####\";\nconst r = test(`char k[10] = \"f9\"; obey(k); char b[10] = \"f1\"; obey(b);`, {world: w});\nneed(r.world.x === 3 && r.world.moves === 1, \"I sent f9 with one square free. The robot should drive 1 square and stop.\");\nneed(r.events.some(e => e[0] === \"say\" && /bump/i.test(e[1])), \"When it can't go all the way, it should say bump.\");\nconst ok = test(`char k[10] = \"f1\"; obey(k);`, {world: w});\nneed(!ok.events.some(e => e[0] === \"say\" && /bump/i.test(e[1])), \"f1 with one square free is fine. It shouldn't say bump.\");\nconst m = run(\"f1\", \"l\", \"r\", \"stop\"); need(!m.error, \"It crashed when I sent f1, l, r, stop.\");\nneed(world.atGoal, \"The remote works! Now use it to drive to the flag, then type stop.\");",
      "solution": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n#include \"robot.h\"\n\nvoid obey(char *word) {\n    int squares = atoi(word + 1);\n    switch (word[0]) {\n        case 'f':\n            if (squares > robot_distance()) {\n                squares = robot_distance();\n                robot_say(\"bump\");\n            }\n            robot_forward(squares);\n            break;\n        case 'l':\n            robot_left();\n            break;\n        case 'r':\n            robot_right();\n            break;\n    }\n}\n\nint main(void) {\n    char word[10] = \"\";\n    while (strcmp(word, \"stop\") != 0) {\n        printf(\"Command: \");\n        scanf(\"%9s\", word);\n        obey(word);\n    }\n    return 0;\n}",
      "hints": [
       "Before driving, compare the number with `robot_distance()`.",
       "Loop with `while (strcmp(word, \"stop\") != 0)`, and add `#include <string.h>`. Watch out: `stop` doesn't start with f, l or r, so `obey` ignores it."
      ],
      "code": "#include <stdio.h>\n#include <stdlib.h>\n#include \"robot.h\"\n\nvoid obey(char *word) {\n    switch (word[0]) {\n        case 'f':\n            robot_forward(atoi(word + 1));\n            break;\n        case 'l':\n            robot_left();\n            break;\n        case 'r':\n            robot_right();\n            break;\n    }\n}\n\nint main(void) {\n    char word[10];\n    printf(\"Command: \");\n    scanf(\"%9s\", word);\n    obey(word);\n    return 0;\n}\n"
     }
    ],
    "flow": [
     "L1",
     1,
     2
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "Pull a command apart",
      "text": "You type `f12` on the remote control. It means \"forward 12\". But the robot can't drive a piece of text. It needs to know **what** to do and **how much**, so you have to take the command apart.\n\nThe command is a row of characters: `'f'`, `'1'`, `'2'` and the hidden zero.\n\n`word[0]` is the first character, so that's the letter.\n\nThe rest is a number, but still written as text. `atoi` from `<stdlib.h>` turns text into an int, like Python's `int()`. We don't want it to see the `f`, so we start one box further along: `atoi(word + 1)`. An array's name is the address of box 0, so `word + 1` is the address of box 1.\n\n**When you'd use it:** Use it when a letter and a number arrive glued together. 3D printers get orders like `X50`, and lots of robots are driven by short commands like `f12`.\n\n**When not to bother:** If you ask for just a number, let `scanf(\"%d\", &n)` do the work.",
      "walk": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    char word[10] = \"f12\";\n    char letter = word[0];\n    int number = atoi(word + 1);\n    printf(\"%c and %d\\n\", letter, number);\n    return 0;\n}",
      "short": "`word[0]` is the letter. `atoi(word + 1)` is the number after it.",
      "trace": [
       [
        5,
        [
         [
          "word",
          "\"f12\""
         ]
        ],
        "",
        "Four boxes are used: f, 1, 2 and the hidden zero."
       ],
       [
        6,
        [
         [
          "word",
          "\"f12\""
         ],
         [
          "letter",
          "'f'"
         ]
        ],
        "",
        "Box 0."
       ],
       [
        7,
        [
         [
          "word",
          "\"f12\""
         ],
         [
          "letter",
          "'f'"
         ],
         [
          "number",
          "12"
         ]
        ],
        "",
        "Start reading at box 1, so atoi sees 12."
       ],
       [
        8,
        [
         [
          "word",
          "\"f12\""
         ],
         [
          "letter",
          "'f'"
         ],
         [
          "number",
          "12"
         ]
        ],
        "f and 12\n",
        "Now it's a letter and a real number."
       ]
      ],
      "ask": [
       "text to number",
       "atoi",
       "split a command",
       "read a command"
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
      "title": "Piece 1: look right",
      "id": "maze-1",
      "text": "Write `bool right_is_open(void)`. It turns right, looks, and turns back. The robot must finish facing the way it started.",
      "world": "#######\n#..#..#\n#..>..#\n#.....#\n#######",
      "code": "#include \"robot.h\"\n\nbool right_is_open(void) {\n    return false;\n}\n\nint main(void) {\n    if (right_is_open()) {\n        robot_say(\"open\");\n    } else {\n        robot_say(\"wall\");\n    }\n    return 0;\n}\n",
      "check": "const t = w => { const r = test(`int a = right_is_open(); printf(\"\\\\n%d\\\\n\", a);`, {world: w}); return [numbers(r.lines.at(-1))[0], r.world.d]; };\nlet [a, d] = t(\"#####\\n#.>.#\\n#...#\\n#####\");\nneed(a === 1, \"There's space on the right, but it says there isn't.\");\nneed(d === 0, \"The robot should finish facing the way it started.\");\n[a, d] = t(\"#####\\n#...#\\n#.>.#\\n#####\");\nneed(a === 0, \"There's a wall on the right, but it says it's open.\");\nneed(d === 0, \"The robot should finish facing the way it started, even when there's a wall.\");",
      "solution": "#include \"robot.h\"\n\nbool right_is_open(void) {\n    robot_right();\n    bool open = robot_distance() > 0;\n    robot_left();\n    return open;\n}\n\nint main(void) {\n    if (right_is_open()) {\n        robot_say(\"open\");\n    } else {\n        robot_say(\"wall\");\n    }\n    return 0;\n}",
      "hints": [
       "Save the answer in a `bool` before you turn back: `bool open = robot_distance() > 0;`."
      ]
     },
     {
      "kind": "code",
      "title": "Piece 2: the right-hand rule",
      "id": "maze-2",
      "text": "In many mazes you can always get out by keeping your right hand on the wall. At every square:\n\n- if the right is open, turn right and go\n- if not, and ahead is open, go\n- if not, turn left\n\nFinish main. Bring your function from the last piece.",
      "world": "#########\n#>..#...#\n###.#.#.#\n#...#.#.#\n#.###.#.#\n#.....#G#\n#########",
      "code": "#include \"robot.h\"\n\nbool right_is_open(void) {\n    robot_right();\n    bool open = robot_distance() > 0;\n    robot_left();\n    return open;\n}\n\nint main(void) {\n    while (!robot_at_goal()) {\n        if (right_is_open()) {\n            robot_right();\n            robot_forward(1);\n        }\n    }\n    return 0;\n}\n",
      "check": "need(world.atGoal, \"Not out of the maze yet.\");\nconst r = runWorld(\"#######\\n#>..#.#\\n###...#\\n#...#.#\\n#.###.#\\n#....G#\\n#######\");\nneed(!r.error && r.world.atGoal, \"It solved this maze, but not my secret one.\");",
      "solution": "#include \"robot.h\"\n\nbool right_is_open(void) {\n    robot_right();\n    bool open = robot_distance() > 0;\n    robot_left();\n    return open;\n}\n\nint main(void) {\n    while (!robot_at_goal()) {\n        if (right_is_open()) {\n            robot_right();\n            robot_forward(1);\n        } else if (robot_distance() > 0) {\n            robot_forward(1);\n        } else {\n            robot_left();\n        }\n    }\n    return 0;\n}",
      "hints": [
       "You need an `else if` and an `else`, one for each of the other two rules."
      ]
     },
     {
      "kind": "code",
      "title": "Piece 3: leave a trail",
      "id": "maze-3",
      "text": "Solve this maze, and remember the way. Keep an array called `visits` with one number for each square, and add 1 every time the robot enters a square. An array of rows is written `int visits[7][11]`, and you use it with `visits[y][x]`.\n\nThe robot starts at x 1, y 1, facing right. x goes up to the right, and y goes **down** the screen. When you arrive, print how many squares were visited **more than once**, like `3 squares twice`. Count the start square as visited once.",
      "world": "###########\n#>....#...#\n#.###.#.#.#\n#.#.....#.#\n#.#.###.#.#\n#...#...#G#\n###########",
      "code": "#include <stdio.h>\n#include \"robot.h\"\n\nint visits[7][11];  // made outside main, so it starts full of zeros\nint x = 1;\nint y = 1;\nint dx = 1;         // facing right: x changes by 1, y by 0\nint dy = 0;\n\nvoid turn_right(void) {\n    robot_right();\n    int spare = dx;\n    dx = -dy;\n    dy = spare;\n}\n\nvoid turn_left(void) {\n    robot_left();\n    int spare = dx;\n    dx = dy;\n    dy = -spare;\n}\n\nvoid step(void) {\n    robot_forward(1);\n\n}\n\nint main(void) {\n    visits[y][x] = 1;\n\n    return 0;\n}\n",
      "check": "need(world.atGoal, \"Not out of the maze yet. Use step, turn_left and turn_right in place of the robot_ ones.\");\nconst twice = r => { const v = {[r.world.start]: 1}; for (const e of r.events) if (e[0] === \"go\") v[e[1] + \",\" + e[2]] = (v[e[1] + \",\" + e[2]] || 0) + 1; return Object.values(v).filter(n => n > 1).length; };\nconst told = r => numbers(r.lines.at(-1) || \"\")[0];\nneed(told(run()) === twice(run()), `The robot went over ${twice(run())} squares more than once. Your last line says: ${lines.at(-1) || \"nothing\"}`);\nconst r = runWorld(\"###########\\n#>..#.....#\\n###.#.###.#\\n#...#...#.#\\n#.#####.#.#\\n#........G#\\n###########\");\nneed(!r.error && r.world.atGoal && told(r) === twice(r), \"It works in this maze, but not in my secret one.\");",
      "solution": "#include <stdio.h>\n#include \"robot.h\"\n\nint visits[7][11];  // made outside main, so it starts full of zeros\nint x = 1;\nint y = 1;\nint dx = 1;         // facing right: x changes by 1, y by 0\nint dy = 0;\n\nvoid turn_right(void) {\n    robot_right();\n    int spare = dx;\n    dx = -dy;\n    dy = spare;\n}\n\nvoid turn_left(void) {\n    robot_left();\n    int spare = dx;\n    dx = dy;\n    dy = -spare;\n}\n\nvoid step(void) {\n    robot_forward(1);\n    x += dx;\n    y += dy;\n    visits[y][x]++;\n}\n\nint main(void) {\n    visits[y][x] = 1;\n    while (!robot_at_goal()) {\n        turn_right();\n        if (robot_distance() > 0) {\n            step();\n        } else {\n            turn_left();\n            if (robot_distance() > 0) {\n                step();\n            } else {\n                turn_left();\n            }\n        }\n    }\n    int twice = 0;\n    for (int row = 0; row < 7; row++) {\n        for (int col = 0; col < 11; col++) {\n            if (visits[row][col] > 1) {\n                twice++;\n            }\n        }\n    }\n    printf(\"%d squares twice\\n\", twice);\n    return 0;\n}",
      "hints": [
       "In `step`, after driving: `x += dx;`, `y += dy;`, and then `visits[y][x]++;`.",
       "Your right-hand rule from piece 2 goes in main. The look to the right can use `turn_right` and `turn_left` too.",
       "At the end, two loops go over every row and column, and count the boxes where `visits[row][col] > 1`."
      ]
     }
    ],
    "flow": [
     1,
     2,
     "L1",
     "L2",
     3
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "An array of rows",
      "text": "You want to count how often the robot stood on each square. With one long row of boxes, you'd have to work out which box belongs to which square. It's much nicer if the array has the same shape as the map.\n\nA map has rows and columns, so give the array two sizes: `int map[2][3]` is 2 rows of 3 boxes.\n\nUse two numbers to reach a box: first the row, then the column. For a robot map that's `map[y][x]`. The y comes first, which is easy to mix up.\n\nTo visit every box, put one loop inside another.\n\nAn array made **outside** main starts full of zeros. Inside main it needs `= {0}`.\n\n**When you'd use it:** Use it for anything flat: a chessboard, a maze, seats in a cinema, the dots of a picture.\n\n**When not to bother:** If you only need one number to find your thing, like the lap or the day, a plain array will do.",
      "walk": "#include <stdio.h>\n\nint map[2][3];\n\nint main(void) {\n    int x = 2;\n    int y = 1;\n    map[y][x]++;\n    map[0][1] = 5;\n    printf(\"%d %d\\n\", map[1][2], map[0][1]);\n    return 0;\n}",
      "short": "`int map[rows][columns];` and then `map[y][x]`. Row first.",
      "trace": [
       [
        5,
        [
         [
          "row 0",
          "0 0 0"
         ],
         [
          "row 1",
          "0 0 0"
         ]
        ],
        "",
        "The map is made before main starts, full of zeros."
       ],
       [
        6,
        [
         [
          "row 0",
          "0 0 0"
         ],
         [
          "row 1",
          "0 0 0"
         ],
         [
          "x",
          "2"
         ]
        ],
        "",
        "Column 2."
       ],
       [
        7,
        [
         [
          "row 0",
          "0 0 0"
         ],
         [
          "row 1",
          "0 0 0"
         ],
         [
          "x",
          "2"
         ],
         [
          "y",
          "1"
         ]
        ],
        "",
        "Row 1."
       ],
       [
        8,
        [
         [
          "row 0",
          "0 0 0"
         ],
         [
          "row 1",
          "0 0 1"
         ],
         [
          "x",
          "2"
         ],
         [
          "y",
          "1"
         ]
        ],
        "",
        "Add 1 in row 1, column 2."
       ],
       [
        9,
        [
         [
          "row 0",
          "0 5 0"
         ],
         [
          "row 1",
          "0 0 1"
         ],
         [
          "x",
          "2"
         ],
         [
          "y",
          "1"
         ]
        ],
        "",
        "Row 0, column 1."
       ],
       [
        10,
        [
         [
          "row 0",
          "0 5 0"
         ],
         [
          "row 1",
          "0 0 1"
         ],
         [
          "x",
          "2"
         ],
         [
          "y",
          "1"
         ]
        ],
        "1 5\n",
        "Read them back."
       ]
      ],
      "ask": [
       "2d array",
       "grid",
       "map",
       "board"
      ]
     },
     {
      "kind": "learn",
      "title": "Which way am I facing?",
      "text": "The robot takes a step. Which square is it on now? That depends on the way it's facing. You could write four `if`s for every step, one for each direction. There's a trick that needs none.\n\nKeep the direction in two boxes: `dx` is how much x changes in one step, and `dy` is how much y changes. y goes **down** the screen.\n\n- Facing right: dx is 1, dy is 0\n- Facing down: dx is 0, dy is 1\n- Facing left: dx is -1, dy is 0\n- Facing up: dx is 0, dy is -1\n\nA step is then always the same two lines: `x += dx;` and `y += dy;`.\n\nA turn to the right makes the new dx from the old dy, with the sign flipped, and the new dy from the old dx. You need a spare box, just like in a swap. A turn to the left flips the other one.\n\n**When you'd use it:** Use it for anything that moves on a grid and turns: a snake game, a robot that keeps its own map, a ball that bounces off a wall (just flip the sign of `dx`).\n\n**When not to bother:** If something can only go left and right, one box is enough.",
      "walk": "#include <stdio.h>\n\nint main(void) {\n    int x = 1, y = 1;\n    int dx = 1, dy = 0;\n    x += dx;\n    y += dy;\n    int spare = dx;\n    dx = -dy;\n    dy = spare;\n    x += dx;\n    y += dy;\n    printf(\"%d %d\\n\", x, y);\n    return 0;\n}",
      "short": "Step: `x += dx; y += dy;`. Turn right: `spare = dx; dx = -dy; dy = spare;`. Turn left: `spare = dx; dx = dy; dy = -spare;`.",
      "trace": [
       [
        4,
        [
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
        "Start here."
       ],
       [
        5,
        [
         [
          "x",
          "1"
         ],
         [
          "y",
          "1"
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
        "Facing right."
       ],
       [
        6,
        [
         [
          "x",
          "2"
         ],
         [
          "y",
          "1"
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
        "Step: x goes up by 1."
       ],
       [
        7,
        [
         [
          "x",
          "2"
         ],
         [
          "y",
          "1"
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
        "y goes up by 0, so it stays."
       ],
       [
        8,
        [
         [
          "x",
          "2"
         ],
         [
          "y",
          "1"
         ],
         [
          "dx",
          "1"
         ],
         [
          "dy",
          "0"
         ],
         [
          "spare",
          "1"
         ]
        ],
        "",
        "Now turn right. Keep the old dx safe."
       ],
       [
        9,
        [
         [
          "x",
          "2"
         ],
         [
          "y",
          "1"
         ],
         [
          "dx",
          "0"
         ],
         [
          "dy",
          "0"
         ],
         [
          "spare",
          "1"
         ]
        ],
        "",
        "New dx is the old dy, flipped. 0 stays 0."
       ],
       [
        10,
        [
         [
          "x",
          "2"
         ],
         [
          "y",
          "1"
         ],
         [
          "dx",
          "0"
         ],
         [
          "dy",
          "1"
         ],
         [
          "spare",
          "1"
         ]
        ],
        "",
        "New dy is the old dx. Now we face down."
       ],
       [
        11,
        [
         [
          "x",
          "2"
         ],
         [
          "y",
          "1"
         ],
         [
          "dx",
          "0"
         ],
         [
          "dy",
          "1"
         ],
         [
          "spare",
          "1"
         ]
        ],
        "",
        "Step: x stays."
       ],
       [
        12,
        [
         [
          "x",
          "2"
         ],
         [
          "y",
          "2"
         ],
         [
          "dx",
          "0"
         ],
         [
          "dy",
          "1"
         ],
         [
          "spare",
          "1"
         ]
        ],
        "",
        "y goes up by 1, so we're one row lower."
       ],
       [
        13,
        [
         [
          "x",
          "2"
         ],
         [
          "y",
          "2"
         ],
         [
          "dx",
          "0"
         ],
         [
          "dy",
          "1"
         ],
         [
          "spare",
          "1"
         ]
        ],
        "2 2\n",
        "Right one, down one."
       ]
      ],
      "ask": [
       "direction",
       "solve a maze",
       "dx dy",
       "turn right"
      ]
     }
    ]
   }
  ]
 }
];
(window.ASKS ??= {})["c"] = {
 "errors": [
  [
   "expected ';'",
   "hello",
   "The shape of a C program",
   "A semicolon ; is missing. It goes at the end of a statement, here or at the end of the line above."
  ],
  [
   "undeclared (library )?function '(\\w+)'|undeclared function",
   "funcs",
   "Functions with types",
   "C doesn't know this function yet. Check the spelling, write it above the place that uses it, or add the #include it comes from."
  ],
  [
   "undeclared identifier '(\\w+)'",
   "vars",
   "Types: what kind of box?",
   "C doesn't know the name $1. Say its type when you make it, like int, and check the spelling and which { } it's in."
  ],
  [
   "unknown type name",
   "vars",
   "Types: what kind of box?",
   "C doesn't know this type. Check the spelling. Text goes in a char array."
  ],
  [
   "format specifies type|conversions than data|data argument not used|conversion specifier",
   "vars",
   "Printing values with %",
   "The % code doesn't match the value. Use %d for int, %f for double, %c for one character and %s for text."
  ],
  [
   "does not return a value|should return a value|should not return",
   "funcs",
   "Functions with types",
   "The type in front of the function says what it gives back. void means nothing. Any other type needs a return."
  ],
  [
   "too (few|many) arguments",
   "funcs",
   "Functions with types",
   "The number of values in the brackets doesn't match what the function asks for."
  ],
  [
   "comparison against a string literal|array comparison",
   "text",
   "The hidden zero",
   "== can't compare text in C. Use strcmp(a, b) == 0."
  ],
  [
   "array type .* is not assignable",
   "text",
   "The hidden zero",
   "You can't put text into an array with =. Use strcpy(name, \"new text\")."
  ],
  [
   "past the end of the array|before the beginning",
   "arrays",
   "Arrays can't grow",
   "That position isn't in the array. Counting starts at 0, so the last one is the size minus 1."
  ],
  [
   "is a pointer; did you mean|is not a pointer",
   "ptrfun",
   "Arrows: a pointer to a struct",
   "Use a dot for a struct, and an arrow -> for a pointer to one."
  ],
  [
   "indirection requires pointer|incompatible (pointer|integer)",
   "address",
   "Boxes have addresses",
   "A pointer and an ordinary value are mixed up. &x is the address of x. *p goes to the address in p."
  ],
  [
   "no member named '(\\w+)'",
   "structs",
   "Make your own type",
   "There's no part called $1 in this struct. Check the spelling after the dot."
  ],
  [
   "'([^']+)' file not found",
   "hello",
   "The shape of a C program",
   "There's no file called $1 here. Check the spelling."
  ],
  [
   "segmentation fault|out of bounds|null pointer",
   "address",
   "Boxes have addresses",
   "The program used memory that isn't its own. Usually a pointer is wrong or empty, or an array position is too big."
  ],
  [
   "stack overflow",
   "funcs",
   "Functions with types",
   "The program ran out of stack. Usually a function calls itself and never stops."
  ],
  [
   "out of memory",
   "heap",
   "Borrow it, then give it back",
   "The program used up all its memory. Look for a loop that keeps borrowing and never gives back."
  ],
  [
   "division by zero",
   "maths",
   "Whole number division",
   "Nothing can be divided by 0. Check for 0 with an if first."
  ],
  [
   "uninitialized",
   "vars",
   "Types: what kind of box?",
   "This variable is used before it has a value. Give it one when you make it."
  ],
  [
   "assignment as a condition",
   "ifs",
   "if in C",
   "One = stores a value. To compare two things, use ==."
  ],
  [
   "undefined symbol: main",
   "hello",
   "The shape of a C program",
   "Every C program needs int main(). That's where it starts."
  ],
  [
   "redefinition of",
   "vars",
   "Types: what kind of box?",
   "This is made twice. The type goes in front only the first time."
  ],
  [
   "never ends|went on and on",
   "whiles",
   "while and break",
   "The program kept running for a long time, so it was stopped. Something inside the loop has to change, so that its test can become false."
  ],
  [
   "bumped into|crashed into",
   "sense",
   "Functions that answer",
   "The robot drove into something. Let it look before each step, with robot_distance() in the loop's test."
  ],
  [
   "expected '[)}\\]\"(]|expected expression|terminating",
   "hello",
   "The shape of a C program",
   "Something is missing here. Look for a bracket, a brace or a quote without its partner, on that line or the one above it."
  ]
 ],
 "try": [
  "How do I print a number?",
  "What is a pointer?",
  "What does %d mean?",
  "How do I ask for a number?"
 ],
 "unknown": [
  "hello",
  "The shape of a C program"
 ]
};
