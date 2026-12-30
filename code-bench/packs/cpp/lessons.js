// Made by build.py from packs/cpp/content. Edit those, not this.
(window.LESSONS ??= {})["cpp"] = [
 {
  "id": "basics",
  "title": "First steps in C++",
  "blurb": "Python ideas in C++ clothes. If you've done the C lessons, much of this will feel familiar.",
  "topics": [
   {
    "id": "hello",
    "title": "Print",
    "glyph": "cout << \"Hi\"",
    "blurb": "The shape of a C++ program",
    "steps": [
     {
      "kind": "code",
      "title": "Say something in C++",
      "id": "hello-1",
      "text": "Press **Run**. Then print your own name and age on one line, with the age as a number and not in quotes.",
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // This is a note. C++ skips it.\n    cout << \"Hello, workshop!\" << endl;\n    cout << \"Motors: \" << 2 << endl;\n    return 0;\n}\n"
     },
     {
      "kind": "code",
      "title": "Fix the missing pieces",
      "id": "hello-2",
      "text": "This program has **two** mistakes, so it won't start. Run it, read the message, fix one, and run it again.\n\nIt should print `Motors on` and then `Lights on`.",
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << \"Motors on\" << endl\n    cout < \"Lights on\" << endl;\n    return 0;\n}\n",
      "check": "need(lines[0] === \"Motors on\" && lines[1] === \"Lights on\" && lines.length === 2, `I want Motors on, then Lights on. You printed: ${out.trim()}`);",
      "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << \"Motors on\" << endl;\n    cout << \"Lights on\" << endl;\n    return 0;\n}",
      "hints": [
       "What goes at the end of every statement?",
       "Count the arrows after each `cout`."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: draw with letters",
      "id": "hello-3",
      "text": "Print this robot face. It has to match exactly, spaces included.\n\n`[=====]`\n`| o o |`\n`|  -  |`\n`[=====]`",
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << \"[=====]\" << endl;\n    return 0;\n}\n",
      "check": "const want = [\"[=====]\", \"| o o |\", \"|  -  |\", \"[=====]\"];\nneed(lines.length === 4, `The face has 4 lines. You printed ${lines.length}.`);\nwant.forEach((w, i) => need(lines[i] === w, `Line ${i + 1} should be ${w} but you have ${lines[i]}`));",
      "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << \"[=====]\" << endl;\n    cout << \"| o o |\" << endl;\n    cout << \"|  -  |\" << endl;\n    cout << \"[=====]\" << endl;\n    return 0;\n}",
      "hints": [
       "Use one `cout` for each line of the face."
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
     "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << \"Go \" << 2 + 3;\n    cout << \"!\" << endl;\n    return 0;\n}\n",
     "options": [
      "Go 2 + 3!",
      "Go 5!",
      "Go 5 !",
      "Error"
     ],
     "why": "`<<` sends things out one after another, with nothing added between them. The sum is worked out first.",
     "answer": 1
    },
    "learn": [
     {
      "kind": "learn",
      "title": "The shape of a C++ program",
      "text": "You already know Python, so why learn C++? Because it's **fast**. A big game has to work out a new picture 60 times a second. A robot has to react before it hits the wall. C++ is built for that, and it still has lists, dictionaries and classes, like Python.\n\nThe price is a little more typing. C++ needs a frame around your code.\n\n- `#include <iostream>` brings in the tools for printing and reading\n- `using namespace std;` lets you write `cout` where the full name is `std::cout`\n- `int main() { }` is where every program starts. Your code goes between the curly brackets\n\n`cout` is the screen. The arrows `<<` show which way things flow: `cout << \"Hi\"` sends the text to the screen. You can send several things in a row. `endl` ends the line.\n\nEvery statement ends with a semicolon `;`. The spaces at the start of a line are only for people, because the curly brackets do the job.\n\nC++ is **compiled**: the whole program is translated into machine code before it starts. One mistake, and nothing runs.\n\n**When you'd use it:** C++ is a good choice for big games, robots, Arduino boards and web browsers.\n\n**When not to bother:** For a quick sum or a small helper program, Python needs less typing.",
      "walk": "#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << \"Hello\" << endl;\n    cout << \"2 + 2 = \" << 2 + 2 << endl;\n    return 0;\n}",
      "short": "`cout << \"text\" << value << endl;` prints. Statements end with `;`. Code lives in `main`, between `{ }`.",
      "trace": [
       [
        4,
        [],
        "",
        "The program starts at main."
       ],
       [
        5,
        [],
        "Hello\n",
        "Send Hello to the screen, then end the line."
       ],
       [
        6,
        [],
        "2 + 2 = 4\n",
        "Text in quotes is printed as it is. The sum is worked out."
       ],
       [
        7,
        [],
        "",
        "Return 0 means everything went well."
       ]
      ],
      "ask": [
       "print something",
       "hello world",
       "what is cout",
       "what does << do",
       "what is endl",
       "new line",
       "what is main",
       "what does #include do",
       "semicolon",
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
      "text": "Run this. Then add a `double` called `weight` and print it too.",
      "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string name = \"Bolt\";\n    int wheels = 4;\n    char grade = 'A';\n    cout << name << \" has \" << wheels << \" wheels.\" << endl;\n    cout << \"Grade: \" << grade << endl;\n    return 0;\n}\n"
     },
     {
      "kind": "predict",
      "title": "The box decides",
      "id": "vars-2",
      "text": "",
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n = 5;\n    n = n * 1.5;\n    cout << n << endl;\n    return 0;\n}\n",
      "options": [
       "5",
       "7.5",
       "7",
       "8"
      ],
      "why": "5 * 1.5 is 7.5, but n is an int box. Only the whole part fits, so the .5 is cut off.",
      "answer": 2
     },
     {
      "kind": "code",
      "title": "Fix the average",
      "id": "vars-3",
      "text": "Three sensor readings are 10, 11 and 13. The average should be about 11.33, but this prints 11. Fix it without changing the readings.",
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = 10;\n    int b = 11;\n    int c = 13;\n    double average = (a + b + c) / 3;\n    cout << average << endl;\n    return 0;\n}\n",
      "check": "need(Math.abs(numbers(out).at(-1) - 11.3333) < 0.01, `I want about 11.33. You printed: ${out.trim()}`);\nneed(Math.abs(numbers(withValues({a: 1, b: 1, c: 2}).out).at(-1) - 1.3333) < 0.01, \"With readings 1, 1 and 2 I want about 1.33.\");",
      "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = 10;\n    int b = 11;\n    int c = 13;\n    double average = (a + b + c) / 3.0;\n    cout << average << endl;\n    return 0;\n}",
      "hints": [
       "The sum is an int and 3 is an int. Make one of them decimal."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: seconds to minutes",
      "id": "vars-4",
      "text": "A robot ran for 500 seconds. Print it as minutes and seconds: `8 min 20 sec`.\n\nIt has to work if someone changes `total` too. `%` gives what's left over after dividing, like in Python.",
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int total = 500;\n\n    return 0;\n}\n",
      "check": "let r = withValues({total: 500});\nneed(r.lines.at(-1) === \"8 min 20 sec\", `For 500 seconds I want 8 min 20 sec. I got: ${r.lines.at(-1)}`);\nr = withValues({total: 135});\nneed(r.lines.at(-1) === \"2 min 15 sec\", `It works for 500, but for 135 I want 2 min 15 sec. I got: ${r.lines.at(-1)}`);",
      "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int total = 500;\n    cout << total / 60 << \" min \" << total % 60 << \" sec\" << endl;\n    return 0;\n}",
      "hints": [
       "`total / 60` gives whole minutes, because both are ints.",
       "Remember the spaces inside the quotes: `\" min \"`."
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
     "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = 7;\n    int b = 2;\n    cout << a / b << \" \" << a / 2.0 << endl;\n    return 0;\n}\n",
     "options": [
      "3.5 3.5",
      "3 3.5",
      "4 3.5",
      "3 3"
     ],
     "why": "An int divided by an int gives an int, so the .5 is cut off. With a decimal on one side, the answer is decimal.",
     "answer": 1
    },
    "learn": [
     {
      "kind": "learn",
      "title": "Types: what kind of box?",
      "text": "In Python you can put the text `fast` into `speed` by accident. You only find out when the program tries to do maths with it, and maybe your robot is already driving by then. C++ checks **before** it starts. So you say what kind of box each variable is, and it never changes.\n\n- `int` holds a whole number\n- `double` holds a decimal number\n- `string` holds text, in double quotes\n- `char` holds one character, in single quotes\n- `bool` holds `true` or `false`\n\nYou write the type once, when you make the variable. After that you just use the name.\n\nA box only holds its own type. If a sum gives 7.5 and you store it in an `int`, only the 7 fits. The rest is cut off, not rounded. (If you write `int n = 7.5;` yourself, this kit stops you, because that's nearly always a mistake.)\n\nWatch out for division. `7 / 2` is `3`, because int divided by int gives an int. `7 / 2.0` is `3.5`.\n\n**When you'd use it:** Pick `int` for things you **count**, like laps. Pick `double` for things you **measure**, like volts. Pick `string` for names, `char` for one letter and `bool` for yes or no.\n\n**When not to bother:** Don't use `double` for counting \"to be safe\". Sums with decimals like 0.1 can be off by a tiny bit, and there's no such thing as 2.5 laps.",
      "walk": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int laps = 7;\n    double half = laps / 2;\n    double exact = laps / 2.0;\n    laps = laps + 1;\n    cout << half << \" \" << exact << \" \" << laps << endl;\n    return 0;\n}",
      "short": "Say the type once: `int`, `double`, `string`, `char` or `bool`. int / int cuts off the decimals.",
      "trace": [
       [
        5,
        [
         [
          "laps",
          "7"
         ]
        ],
        "",
        "Make an int."
       ],
       [
        6,
        [
         [
          "laps",
          "7"
         ],
         [
          "half",
          "3"
         ]
        ],
        "",
        "int / int is cut to 3 first. Only then does it go into the double."
       ],
       [
        7,
        [
         [
          "laps",
          "7"
         ],
         [
          "half",
          "3"
         ],
         [
          "exact",
          "3.5"
         ]
        ],
        "",
        "2.0 is decimal, so the answer keeps its .5."
       ],
       [
        8,
        [
         [
          "laps",
          "8"
         ],
         [
          "half",
          "3"
         ],
         [
          "exact",
          "3.5"
         ]
        ],
        "",
        "Change laps. No type this time, because the box is already there."
       ],
       [
        9,
        [
         [
          "laps",
          "8"
         ],
         [
          "half",
          "3"
         ],
         [
          "exact",
          "3.5"
         ]
        ],
        "3 3.5 8\n",
        "Show them."
       ]
      ],
      "ask": [
       "variable",
       "what is a variable",
       "make a variable",
       "int",
       "double",
       "string",
       "bool",
       "decimals",
       "why is my answer 0",
       "divide",
       "remainder",
       "what does % do",
       "even or odd",
       "random number"
      ]
     }
    ]
   },
   {
    "id": "ask",
    "title": "Input and text",
    "glyph": "cin >> name",
    "blurb": "Ask questions and work with strings",
    "steps": [
     {
      "kind": "code",
      "title": "Ask and answer",
      "id": "ask-1",
      "text": "Run it and answer in the output box. Then ask one more question of your own.",
      "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string name;\n    int age;\n    cout << \"What's your name? \";\n    cin >> name;\n    cout << \"How old are you? \";\n    cin >> age;\n    cout << \"Hi \" << name << \"! Next year you'll be \" << age + 1 << \".\" << endl;\n    return 0;\n}\n"
     },
     {
      "kind": "code",
      "title": "The wrong arrows",
      "id": "ask-2",
      "text": "This adder has the arrows the wrong way round in two places. Fix it.",
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a;\n    int b;\n    cout << \"First number: \";\n    cin << a;\n    cout << \"Second number: \";\n    cin << b;\n    cout << a + b << endl;\n    return 0;\n}\n",
      "check": "need(numbers(run(2, 3).lines.at(-1)).at(-1) === 5, `I typed 2 and 3 and got: ${run(2, 3).lines.at(-1)}`);\nneed(numbers(run(40, 1).lines.at(-1)).at(-1) === 41, \"I typed 40 and 1 and didn't get 41.\");",
      "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a;\n    int b;\n    cout << \"First number: \";\n    cin >> a;\n    cout << \"Second number: \";\n    cin >> b;\n    cout << a + b << endl;\n    return 0;\n}",
      "hints": [
       "Data flows from the keyboard **into** the variable."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: name badge",
      "id": "ask-3",
      "text": "Ask for a **full name**, which may have spaces in it. Then print a badge with stars above and below, exactly as wide as the name:\n\n`*********`\n`Mira Shah`\n`*********`\n\n`string(5, '*')` makes a string of 5 stars.",
      "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string name;\n    cout << \"Full name: \" << endl;\n\n    return 0;\n}\n",
      "check": "for (const n of [\"Mira Shah\", \"Bo\", \"Ada King Lovelace\"]) {\n  const l = run(n).lines.slice(-3), stars = \"*\".repeat(n.length);\n  need(l[1] === n, `I typed ${n} and wanted it in the middle of the badge. I got: ${l[1] ?? \"nothing\"}${l[1] === n.split(\" \")[0] && n.includes(\" \") ? \". Only the first word got through.\" : \"\"}`);\n  need(l[0] === stars && l[2] === stars, `For ${n} I want ${n.length} stars above and below.`);\n}",
      "solution": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string name;\n    cout << \"Full name: \" << endl;\n    getline(cin, name);\n    string stars(name.size(), '*');\n    cout << stars << endl;\n    cout << name << endl;\n    cout << stars << endl;\n    return 0;\n}",
      "hints": [
       "`cin >> name` stops at the first space. Use `getline(cin, name);`.",
       "`string(name.size(), '*')`"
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
     "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string n;\n    cout << \"Number? \";\n    cin >> n;\n    cout << n + n << endl;\n    return 0;\n}\n",
     "options": [
      "10",
      "55",
      "5 5",
      "Error"
     ],
     "answers": [
      "5"
     ],
     "why": "n is a string, and `+` sticks strings together. If n were an int, the answer would be 10.",
     "answer": 1
    },
    "learn": [
     {
      "kind": "learn",
      "title": "cin and strings",
      "text": "A program that always greets Bolt is only fun for Bolt. If it **asks** for the name, it works for everybody, and nobody has to change the code.\n\n`cin` is the keyboard. Its arrows point the other way: `cin >> age;` takes what was typed and puts it into `age`. The type of the variable decides what gets read, so there's nothing to convert.\n\n`cin >> name` reads **one word** and stops at a space. For a whole line, use `getline(cin, name);`.\n\nStrings can do a lot of what you know from Python:\n\n- `a + b` joins them, and `==` compares them\n- `s.size()` is the length\n- `s[0]` is the first character\n- `to_string(5)` makes text from a number, and `stoi(\"5\")` makes a number from text\n\n**When you'd use it:** Use `cin >>` for a number or a single word, and `getline` for a full name or a sentence.\n\n**When not to bother:** While you're still testing, write the value straight into the code. Typing the same answers in every run gets boring.",
      "walk": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string name = \"Bo\";\n    name = name + \"lt\";\n    name[0] = 'J';\n    int size = name.size();\n    cout << name << \" \" << size << endl;\n    return 0;\n}",
      "short": "`cin >> x;` reads into x. `getline(cin, s);` reads a whole line. Strings have `+`, `==`, `.size()` and `[ ]`.",
      "trace": [
       [
        6,
        [
         [
          "name",
          "\"Bo\""
         ]
        ],
        "",
        "Make a string."
       ],
       [
        7,
        [
         [
          "name",
          "\"Bolt\""
         ]
        ],
        "",
        "Join more text on the end."
       ],
       [
        8,
        [
         [
          "name",
          "\"Jolt\""
         ]
        ],
        "",
        "Change one character. Single quotes, because it's a char. Python doesn't allow this."
       ],
       [
        9,
        [
         [
          "name",
          "\"Jolt\""
         ],
         [
          "size",
          "4"
         ]
        ],
        "",
        "Count the letters."
       ],
       [
        10,
        [
         [
          "name",
          "\"Jolt\""
         ],
         [
          "size",
          "4"
         ]
        ],
        "Jolt 4\n",
        "Show both."
       ]
      ],
      "ask": [
       "get input",
       "ask the user",
       "what is cin",
       "getline",
       "read a whole line",
       "join text",
       "length of text",
       "ask for a name"
      ]
     }
    ]
   },
   {
    "id": "flow",
    "title": "Decisions and loops",
    "glyph": "for (int i = 0;",
    "blurb": "if, while and for with curly brackets",
    "steps": [
     {
      "kind": "code",
      "title": "Stop the runaway",
      "id": "flow-1",
      "text": "This loop never ends. Run it if you like. It gets stopped for you. Then fix it so it counts 5, 4, 3, 2, 1 and prints `Lift off`.",
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int count = 5;\n    while (count > 0) {\n        cout << count << endl;\n    }\n    cout << \"Lift off\" << endl;\n    return 0;\n}\n",
      "check": "need(lines.join() === \"5,4,3,2,1,Lift off\", \"I want 5 4 3 2 1 and then Lift off, each on its own line.\");",
      "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int count = 5;\n    while (count > 0) {\n        cout << count << endl;\n        count--;\n    }\n    cout << \"Lift off\" << endl;\n    return 0;\n}",
      "hints": [
       "What changes `count`? Nothing yet."
      ]
     },
     {
      "kind": "arrange",
      "title": "Put it in order",
      "id": "flow-2",
      "text": "Build a loop that prints `10 20 30 40` on one line. One line is not needed.",
      "code": "#include <iostream>\nusing namespace std;\nint main() {\n    for (int i = 10; i <= 40; i += 10) {\n        cout << i << \" \";\n    }\n    cout << endl;\n}\n",
      "extra": "    for (int i = 10; i < 40; i++) {",
      "check": "need(out.trim() === \"10 20 30 40\", `I want 10 20 30 40. You printed: ${out.trim()}`);\nneed(lines.length === 1 && /\\n$/.test(out), \"Keep it all on one line, and end the line only at the end.\");"
     },
     {
      "kind": "code",
      "title": "Final challenge: FizzBuzz",
      "id": "flow-3",
      "text": "Go through the numbers 1 to 20 and print one line for each:\n\n- `Fizz` if it divides by 3\n- `Buzz` if it divides by 5\n- `FizzBuzz` if it divides by both\n- otherwise the number",
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    for (int n = 1; n <= 20; n++) {\n        cout << n << endl;\n    }\n    return 0;\n}\n",
      "check": "need(lines.length === 20, `I want 20 lines. You printed ${lines.length}.`);\nfor (let n = 1; n <= 20; n++) {\n  const want = n % 15 === 0 ? \"FizzBuzz\" : n % 3 === 0 ? \"Fizz\" : n % 5 === 0 ? \"Buzz\" : String(n);\n  need(lines[n - 1] === want, `For ${n} I want ${want}, but you printed ${lines[n - 1]}.`);\n}",
      "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    for (int n = 1; n <= 20; n++) {\n        if (n % 3 == 0 && n % 5 == 0) {\n            cout << \"FizzBuzz\" << endl;\n        } else if (n % 3 == 0) {\n            cout << \"Fizz\" << endl;\n        } else if (n % 5 == 0) {\n            cout << \"Buzz\" << endl;\n        } else {\n            cout << n << endl;\n        }\n    }\n    return 0;\n}",
      "hints": [
       "`n % 3 == 0` is true when n divides by 3.",
       "Test for both first. If you test for 3 first, 15 never gets to FizzBuzz."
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
     "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int total = 0;\n    for (int i = 1; i <= 5; i++) {\n        if (i % 2 == 0) {\n            total += i;\n        }\n    }\n    cout << total << endl;\n    return 0;\n}\n",
     "options": [
      "15",
      "9",
      "6",
      "2"
     ],
     "why": "i goes from 1 to 5, but only the even ones are added: 2 + 4 = 6.",
     "answer": 2
    },
    "learn": [
     {
      "kind": "learn",
      "title": "if and while in C++",
      "text": "A robot that drives on whatever its battery says will stop in the middle of the room. It has to check and choose: that's `if`. And it has to keep going until something happens: that's `while`. Both work like in Python, with a few changes:\n\n- The test goes in brackets, and the block goes in curly brackets\n- `elif` is two words: `else if`\n- You may see a short `if` on one line without curly brackets, like `if (x > 100) x = 100;`. Only that one statement belongs to it\n- `and`, `or` and `not` are usually written `&&`, `||` and `!`\n\nTwo words help inside a loop, just like in Python. `break;` leaves the loop at once, and `continue;` skips to the next round. So `while (true) { }` runs until a `break`.\n\n`=` stores and `==` compares. Mixing them up is the most common C++ mistake there is. This kit stops you when it sees it.\n\n**When you'd use it:** Use `if` when your program should do different things at different times. Use `while` when you're **waiting** for something and don't know how long it takes: until there's a wall, or until somebody wins.\n\n**When not to bother:** If you know the number of rounds before you start, `for` is better. It comes next.",
      "walk": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int battery = 50;\n    while (battery > 0) {\n        battery -= 30;\n        if (battery < 25 && battery > 0) {\n            cout << \"low\" << endl;\n        }\n    }\n    cout << \"empty\" << endl;\n    return 0;\n}",
      "short": "`if (test) { } else if (test) { } else { }` and `while (test) { }`. Use `&&`, `||` and `!`.",
      "trace": [
       [
        5,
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
        6,
        [
         [
          "battery",
          "50"
         ]
        ],
        "",
        "Is 50 > 0? Yes, go in."
       ],
       [
        7,
        [
         [
          "battery",
          "20"
         ]
        ],
        "",
        "Use 30."
       ],
       [
        8,
        [
         [
          "battery",
          "20"
         ]
        ],
        "",
        "Under 25 and over 0? Both true."
       ],
       [
        9,
        [
         [
          "battery",
          "20"
         ]
        ],
        "low\n",
        "So warn."
       ],
       [
        6,
        [
         [
          "battery",
          "20"
         ]
        ],
        "",
        "Is 20 > 0? Yes, go round again."
       ],
       [
        7,
        [
         [
          "battery",
          "-10"
         ]
        ],
        "",
        "Use 30 more."
       ],
       [
        8,
        [
         [
          "battery",
          "-10"
         ]
        ],
        "",
        "Under 25, yes. Over 0, no. && needs both."
       ],
       [
        6,
        [
         [
          "battery",
          "-10"
         ]
        ],
        "",
        "Is -10 > 0? No, so the loop ends."
       ],
       [
        12,
        [
         [
          "battery",
          "-10"
         ]
        ],
        "empty\n",
        "Carry on below."
       ]
      ],
      "ask": [
       "if else",
       "make a decision",
       "while loop",
       "repeat until",
       "my loop never stops",
       "what does && do",
       "compare",
       "stop a loop",
       "break",
       "infinite loop"
      ]
     },
     {
      "kind": "learn",
      "title": "The three parts of a for loop",
      "text": "To print the numbers 1 to 5 you could write five lines. But what about 1 to 500? You want to write the work once, and only say how often.\n\nPython's `for i in range(5)` does that, but hides the counting. C++ shows it, in three parts:\n\n`for (int i = 0; i < 5; i++)`\n\n- **Start:** `int i = 0` runs once\n- **Test:** `i < 5` is checked before every round. When it's false, the loop is over\n- **Step:** `i++` adds 1 after every round\n\nYou can change any part. `i--` counts down, and `i += 10` jumps in tens.\n\n**When you'd use it:** Use `for` when you can say **how many times** before you start: 10 laps, a countdown from 5, every sensor from 0 to 7.\n\n**When not to bother:** If you're waiting for something to happen, use `while`.",
      "walk": "#include <iostream>\nusing namespace std;\n\nint main() {\n    for (int i = 3; i > 0; i--) {\n        cout << i << endl;\n    }\n    cout << \"Go\" << endl;\n    return 0;\n}",
      "short": "`for (start; test; step)`. The loop stops when the test is false.",
      "trace": [
       [
        5,
        [
         [
          "i",
          "3"
         ]
        ],
        "",
        "Start: i is 3. Test: 3 > 0 is true."
       ],
       [
        6,
        [
         [
          "i",
          "3"
         ]
        ],
        "3\n",
        "Print it."
       ],
       [
        5,
        [
         [
          "i",
          "2"
         ]
        ],
        "",
        "Step: i-- takes 1 away. Still more than 0."
       ],
       [
        6,
        [
         [
          "i",
          "2"
         ]
        ],
        "2\n",
        "Print it."
       ],
       [
        5,
        [
         [
          "i",
          "1"
         ]
        ],
        "",
        "Step again."
       ],
       [
        6,
        [
         [
          "i",
          "1"
         ]
        ],
        "1\n",
        "Print it."
       ],
       [
        5,
        [],
        "",
        "i becomes 0. 0 > 0 is false, so the loop ends and i disappears."
       ],
       [
        8,
        [],
        "Go\n",
        "Carry on below."
       ]
      ],
      "ask": [
       "loop",
       "repeat something",
       "for loop",
       "do something 10 times",
       "count to 10",
       "what does i++ do",
       "what is a loop",
       "count down"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "toolbox",
  "title": "The toolbox",
  "blurb": "Functions, lists and dictionaries. C++ has its own versions of what you like about Python.",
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
      "text": "Write a function called `cheer` that takes a string and prints it with an exclamation mark, like `Bolt!`. Call it twice in main.",
      "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nvoid greet(int number) {\n    cout << \"Robot \" << number << \", reporting\" << endl;\n}\n\nint main() {\n    greet(1);\n    return 0;\n}\n",
      "check": "need(test(`cheer(\"Zed\");`).lines.at(-1) === \"Zed!\", `cheer(\"Zed\") should print Zed! and I got: ${test(`cheer(\"Zed\");`).lines.at(-1)}`);\nneed(lines.filter(l => /!$/.test(l)).length >= 2, \"Now call cheer twice in main.\");",
      "solution": "#include <iostream>\n#include <string>\nusing namespace std;\n\nvoid greet(int number) {\n    cout << \"Robot \" << number << \", reporting\" << endl;\n}\n\nvoid cheer(string name) {\n    cout << name << \"!\" << endl;\n}\n\nint main() {\n    greet(1);\n    cheer(\"Bolt\");\n    cheer(\"Zip\");\n    return 0;\n}",
      "hints": [
       "`void cheer(string name) {`"
      ]
     },
     {
      "kind": "code",
      "title": "The swap that does nothing",
      "id": "funcs-2",
      "text": "This swap only swaps its own copies. Two characters will fix it.",
      "code": "#include <iostream>\nusing namespace std;\n\nvoid swap_speeds(int a, int b) {\n    int spare = a;\n    a = b;\n    b = spare;\n}\n\nint main() {\n    int left = 30;\n    int right = 70;\n    swap_speeds(left, right);\n    cout << left << \" \" << right << endl;\n    return 0;\n}\n",
      "check": "need(lines.at(-1) === \"70 30\", `I want 70 30. You printed: ${lines.at(-1)}`);\nneed(test(\"int p = 1, q = 2; swap_speeds(p, q); cout << endl << p << q << endl;\").lines.at(-1) === \"21\", \"It should swap any two numbers, not just these.\");",
      "solution": "#include <iostream>\nusing namespace std;\n\nvoid swap_speeds(int &a, int &b) {\n    int spare = a;\n    a = b;\n    b = spare;\n}\n\nint main() {\n    int left = 30;\n    int right = 70;\n    swap_speeds(left, right);\n    cout << left << \" \" << right << endl;\n    return 0;\n}",
      "hints": [
       "Make both inputs references."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: motor limits",
      "id": "funcs-3",
      "text": "Write two functions.\n\n- `int limit(int speed)` gives back the speed, but never above 100 or below -100\n- `void slow_down(int &speed)` takes 10 off the real variable, but never goes below 0",
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n\n    return 0;\n}\n",
      "check": "const l = n => numbers(test(`cout << endl << limit(${n}) << endl;`).lines.at(-1))[0];\nfor (const [n, w] of [[50, 50], [250, 100], [-300, -100], [100, 100], [-100, -100]]) need(l(n) === w, `limit(${n}) should be ${w}. I got ${l(n)}.`);\nconst s = n => numbers(test(`int v = ${n}; slow_down(v); cout << endl << v << endl;`).lines.at(-1))[0];\nfor (const [n, w] of [[50, 40], [10, 0], [5, 0], [0, 0]]) need(s(n) === w, `After slow_down, a speed of ${n} should be ${w}. I got ${s(n)}.${s(n) === n ? \" Did you forget the &?\" : \"\"}`);",
      "solution": "#include <iostream>\nusing namespace std;\n\nint limit(int speed) {\n    if (speed > 100) {\n        return 100;\n    }\n    if (speed < -100) {\n        return -100;\n    }\n    return speed;\n}\n\nvoid slow_down(int &speed) {\n    speed -= 10;\n    if (speed < 0) {\n        speed = 0;\n    }\n}\n\nint main() {\n    int speed = limit(250);\n    slow_down(speed);\n    cout << speed << endl;\n    return 0;\n}",
      "hints": [
       "In `limit`, use one `if` for too fast and one for too fast backwards.",
       "In `slow_down`: `speed -= 10;`, then `if (speed < 0) { speed = 0; }`."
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
     "code": "#include <iostream>\nusing namespace std;\n\nvoid boost(int &power) {\n    power += 10;\n}\n\nint main() {\n    int power = 5;\n    boost(power);\n    cout << power << endl;\n    return 0;\n}\n",
     "options": [
      "5",
      "10",
      "15",
      "Error"
     ],
     "why": "The `&` makes power a reference, so the function works on the real variable and not on a copy.",
     "answer": 2
    },
    "learn": [
     {
      "kind": "learn",
      "title": "Functions with types",
      "text": "Say you work out an area in three places. You copy the sum three times. Then you find a mistake in it, and now you have three places to repair. Put the sum in a **function**, and there's only one place.\n\nPython: `def add(a, b):`. C++: `int add(int a, int b)`.\n\nThe first `int` is the type it **gives back**. In the brackets is every input with its type. If nothing comes back, write `void` in front.\n\nC++ reads your file from the top, so write a function **above** the place where you use it.\n\n**When you'd use it:** Make a function when you're about to copy code, or when a few lines do one job that has a good name. Then `main` reads like a plan: `find_wall(); turn(); go_home();`.\n\n**When not to bother:** A single clear line that you use once doesn't need its own function.",
      "walk": "#include <iostream>\nusing namespace std;\n\nint square(int n) {\n    int answer = n * n;\n    return answer;\n}\n\nint main() {\n    int side = 4;\n    int area = square(side);\n    cout << area << endl;\n    return 0;\n}",
      "short": "`type name(type input) { return value; }`. Use `void` when nothing comes back. Write it above the place that uses it.",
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
        "The program always starts at main."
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
         ]
        ],
        "",
        "Make side."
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
         ]
        ],
        "",
        "Jump up to square. n gets a copy of side."
       ],
       [
        5,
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
        "Work it out."
       ],
       [
        6,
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
        "",
        "Back in main. The 16 goes into area."
       ],
       [
        12,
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
       "make a function",
       "what is a function",
       "what does void mean",
       "return",
       "def in C++"
      ]
     },
     {
      "kind": "learn",
      "title": "References: work on the real one",
      "text": "You write `void charge(int battery)`, call it, and the battery is still empty. Why? Normally a function gets **copies** of its inputs. It charged the copy, and main never noticed.\n\nPut `&` after the type, `void charge(int &battery)`, and the input becomes a **reference**. That's a second name for the real variable. No copy is made, and changes stick.\n\n**When you'd use it:** there are two situations.\n\n- The function is **supposed** to change something: charge a battery, swap two scores\n- The thing is big and copying is slow: `void show(const vector<int> &list)`. The `const` is a promise that you won't change it\n\n**When not to bother:** If the function works out one answer, `return` it. And a single `int` that you only read needs no `&`, because copying it costs nothing.",
      "walk": "#include <iostream>\nusing namespace std;\n\nvoid add_ten(int copy, int &real) {\n    copy += 10;\n    real += 10;\n}\n\nint main() {\n    int a = 1;\n    int b = 2;\n    add_ten(a, b);\n    cout << a << \" \" << b << endl;\n    return 0;\n}",
      "short": "`int x` gets a copy. `int &x` is another name for the real variable. `const string &x` means no copy and no changes.",
      "trace": [
       [
        10,
        [
         [
          "in",
          "main"
         ],
         [
          "a",
          "1"
         ]
        ],
        "",
        "Make a."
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
          "1"
         ],
         [
          "b",
          "2"
         ]
        ],
        "",
        "Make b."
       ],
       [
        4,
        [
         [
          "in",
          "add_ten"
         ],
         [
          "copy",
          "1"
         ],
         [
          "real (is b)",
          "2"
         ]
        ],
        "",
        "copy is a new box. real is another name for b."
       ],
       [
        5,
        [
         [
          "in",
          "add_ten"
         ],
         [
          "copy",
          "11"
         ],
         [
          "real (is b)",
          "2"
         ]
        ],
        "",
        "Only the copy changes."
       ],
       [
        6,
        [
         [
          "in",
          "add_ten"
         ],
         [
          "copy",
          "11"
         ],
         [
          "real (is b)",
          "12"
         ]
        ],
        "",
        "This changes b itself."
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
          "1"
         ],
         [
          "b",
          "12"
         ]
        ],
        "",
        "Back in main. a is the same, b is not."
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
          "1"
         ],
         [
          "b",
          "12"
         ]
        ],
        "1 12\n",
        "Show both."
       ]
      ],
      "ask": [
       "what does & do",
       "reference",
       "why does my function not change my variable",
       "const &",
       "swap two values"
      ]
     }
    ]
   },
   {
    "id": "vectors",
    "title": "Vectors",
    "glyph": "vector<int> v;",
    "blurb": "A list that can grow",
    "steps": [
     {
      "kind": "code",
      "title": "Build a list",
      "id": "vectors-1",
      "text": "Run it. Then add two more readings, and print only the ones over 22.",
      "code": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> readings = {23, 25, 21};\n    readings.push_back(90);\n    cout << \"There are \" << readings.size() << endl;\n    for (int r : readings) {\n        cout << r << endl;\n    }\n    return 0;\n}\n"
     },
     {
      "kind": "predict",
      "title": "Copy or real one?",
      "id": "vectors-2",
      "text": "",
      "code": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> v = {1, 2, 3};\n    for (int x : v) {\n        x = x * 10;\n    }\n    for (int &x : v) {\n        x = x + 1;\n    }\n    cout << v[0] << \" \" << v[1] << \" \" << v[2] << endl;\n    return 0;\n}\n",
      "options": [
       "11 21 31",
       "10 20 30",
       "2 3 4",
       "1 2 3"
      ],
      "why": "The first loop changes copies, so nothing happens to v. The second one has `&`, so it adds 1 to the real items.",
      "answer": 2
     },
     {
      "kind": "code",
      "title": "Only the good ones",
      "id": "vectors-3",
      "text": "Write `vector<int> only_big(const vector<int> &list, int limit)`. It gives back a new vector with only the numbers **above** the limit, in the same order.",
      "code": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nvector<int> only_big(const vector<int> &list, int limit) {\n    vector<int> result;\n\n    return result;\n}\n\nint main() {\n    vector<int> readings = {5, 80, 20, 95, 60};\n    for (int r : only_big(readings, 50)) {\n        cout << r << \" \";\n    }\n    cout << endl;\n    return 0;\n}\n",
      "check": "for (const [a, lim] of [[[5, 80, 20, 95, 60], 50], [[1, 2, 3], 9], [[7, 8, 7], 7], [[], 0], [[-5, -1], -3]]) {\n  const want = a.filter(x => x > lim).join(\" \"), got = test(`vector<int> v = {${a.join(\", \")}}; cout << endl << \"got \"; for (int x : only_big(v, ${lim})) cout << x << \" \"; cout << endl;`).lines.at(-1).slice(4).trim();\n  need(got === want, `From ${a.join(\", \") || \"an empty list\"} with limit ${lim} I want ${want || \"nothing\"}. I got ${got || \"nothing\"}.`);\n}",
      "solution": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nvector<int> only_big(const vector<int> &list, int limit) {\n    vector<int> result;\n    for (int x : list) {\n        if (x > limit) {\n            result.push_back(x);\n        }\n    }\n    return result;\n}\n\nint main() {\n    vector<int> readings = {5, 80, 20, 95, 60};\n    for (int r : only_big(readings, 50)) {\n        cout << r << \" \";\n    }\n    cout << endl;\n    return 0;\n}",
      "hints": [
       "Loop through `list`. When a number is above the limit, `push_back` it to `result`."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: sensor report",
      "id": "vectors-4",
      "text": "Keep reading numbers until the person types 0. Then print three lines:\n\n- `count 3`\n- `biggest 42`\n- `average 20.5`\n\nThe 0 doesn't count. If they type 0 first, print only `no readings`.",
      "answers": [
       "12",
       "42",
       "0"
      ],
      "code": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> readings;\n\n    return 0;\n}\n",
      "check": "const go = (...a) => { const r = run(...a, 0), t = r.out; return {n: numbers((t.match(/count.*/i) || [\"\"])[0])[0], big: numbers((t.match(/biggest.*/i) || [\"\"])[0])[0], avg: numbers((t.match(/average.*/i) || [\"\"])[0])[0], t: r.lines.at(-1)}; };\nfor (const a of [[12, 42, 7], [5], [10, 11], [-4, -9]]) {\n  const g = go(...a), avg = a.reduce((x, y) => x + y) / a.length;\n  need(g.n === a.length, `I typed ${a.join(\", \")} and 0, and want count ${a.length}. I got ${g.n ?? \"no count\"}.`);\n  need(g.big === Math.max(...a), `I typed ${a.join(\", \")} and want biggest ${Math.max(...a)}. I got ${g.big ?? \"no biggest\"}.`);\n  need(Math.abs((g.avg ?? 1e9) - avg) < 0.01, `I typed ${a.join(\", \")} and want average ${+avg.toFixed(2)}. I got ${g.avg ?? \"no average\"}.${Math.trunc(avg) === g.avg ? \" The decimals got lost.\" : \"\"}`);\n}\nneed(/no readings$/i.test(go().t), `If I type 0 first, I want no readings. I got: ${go().t}`);",
      "solution": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> readings;\n    while (true) {\n        int r;\n        cout << \"Reading: \";\n        cin >> r;\n        if (r == 0) {\n            break;\n        }\n        readings.push_back(r);\n    }\n    if (readings.empty()) {\n        cout << \"no readings\" << endl;\n        return 0;\n    }\n    int biggest = readings[0];\n    double total = 0;\n    for (int r : readings) {\n        total += r;\n        if (r > biggest) {\n            biggest = r;\n        }\n    }\n    cout << \"count \" << readings.size() << endl;\n    cout << \"biggest \" << biggest << endl;\n    cout << \"average \" << total / readings.size() << endl;\n    return 0;\n}",
      "hints": [
       "Loop `while (true)`, read a number, `break` if it's 0, and `push_back` it if not.",
       "Start `biggest` at `readings[0]`. Make the total a `double`, so the average keeps its decimals."
      ]
     }
    ],
    "flow": [
     "L1",
     1,
     2,
     3,
     "L2",
     4
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "",
     "code": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> v = {4, 8};\n    v.push_back(6);\n    v[0] = 1;\n    cout << v.size() << \" \" << v[0] + v[2] << endl;\n    return 0;\n}\n",
     "options": [
      "2 12",
      "3 9",
      "3 7",
      "3 10"
     ],
     "why": "After `push_back` the vector is 4, 8, 6. Then the first item becomes 1, so 1 + 6 = 7.",
     "answer": 2
    },
    "learn": [
     {
      "kind": "learn",
      "title": "A list with one type",
      "text": "How many people will join the race? You don't know yet, so you can't make a variable for each of them. You need a list that **grows**.\n\nA `vector` is the C++ version of a Python list. The difference is that everything in it has the **same type**, and you write that type in the pointy brackets: `vector<int>` or `vector<string>`.\n\n- `v.push_back(5)` adds to the end, like `append`\n- `v.size()` is like `len(v)`\n- `v[0]` is the first item, and `v.back()` is the last one\n- `v.pop_back()` takes the last one off\n\nTo go through all of them, use a **range for**: `for (int x : v)`. Read the colon as \"in\". It's just like Python's `for x in v`. Here too, x is a copy. With `int &x`, you can change the items in the vector.\n\n**When you'd use it:** Use a vector for many things of the same kind, above all when the number changes: scores, sensor readings, the steps a robot took.\n\n**When not to bother:** To look things up **by name**, like the price of a wheel, use a map. That's the next topic.",
      "walk": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> v = {5, 8};\n    v.push_back(2);\n    int total = 0;\n    for (int x : v) {\n        total += x;\n    }\n    cout << total << endl;\n    return 0;\n}",
      "short": "`vector<int> v;` with `push_back`, `size()` and `[ ]`. Loop with `for (int x : v)`, or `for (int &x : v)` to change the items.",
      "trace": [
       [
        6,
        [
         [
          "v",
          "5, 8"
         ]
        ],
        "",
        "A vector with two ints."
       ],
       [
        7,
        [
         [
          "v",
          "5, 8, 2"
         ]
        ],
        "",
        "Add one at the end. The vector grows."
       ],
       [
        8,
        [
         [
          "v",
          "5, 8, 2"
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
        9,
        [
         [
          "v",
          "5, 8, 2"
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
        "x is the first item."
       ],
       [
        10,
        [
         [
          "v",
          "5, 8, 2"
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
        "Add it."
       ],
       [
        9,
        [
         [
          "v",
          "5, 8, 2"
         ],
         [
          "total",
          "5"
         ],
         [
          "x",
          "8"
         ]
        ],
        "",
        "x is the next item."
       ],
       [
        10,
        [
         [
          "v",
          "5, 8, 2"
         ],
         [
          "total",
          "13"
         ],
         [
          "x",
          "8"
         ]
        ],
        "",
        "Add it."
       ],
       [
        9,
        [
         [
          "v",
          "5, 8, 2"
         ],
         [
          "total",
          "13"
         ],
         [
          "x",
          "2"
         ]
        ],
        "",
        "x is the last item."
       ],
       [
        10,
        [
         [
          "v",
          "5, 8, 2"
         ],
         [
          "total",
          "15"
         ],
         [
          "x",
          "2"
         ]
        ],
        "",
        "Add it."
       ],
       [
        12,
        [
         [
          "v",
          "5, 8, 2"
         ],
         [
          "total",
          "15"
         ]
        ],
        "15\n",
        "No items left, so the loop is over."
       ]
      ],
      "ask": [
       "list",
       "vector",
       "make a list",
       "what is a vector",
       "add to a list",
       "push_back",
       "loop over a list",
       "array",
       "how many things in a list",
       "remove from a list"
      ]
     },
     {
      "kind": "learn",
      "title": "The biggest so far",
      "text": "You have 1,000 sensor readings and want the biggest. A person would look at them all at once, but a program sees only one at a time.\n\nDo what you'd do with a pile of cards. Keep the best card in your hand. Look at the next one. If it's bigger, swap. At the end, the card in your hand is the biggest.\n\nIn code that's one box called `biggest`, and one `if` in the loop:\n\n`if (n > biggest) { biggest = n; }`\n\nWhat should `biggest` be at the start? The first item is the safest choice. To remember **who** was biggest as well, keep a second box, and change both inside the `if`.\n\n**When you'd use it:** Use it for high scores, the hottest day or the fastest lap. Turn the sign round, `n < smallest`, and you find the smallest.",
      "walk": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> v = {-4, -1, -7};\n    int biggest = v[0];\n    for (int n : v) {\n        if (n > biggest) {\n            biggest = n;\n        }\n    }\n    cout << biggest << endl;\n    return 0;\n}",
      "short": "Keep the best one so far in a box. For each number: `if (n > biggest) { biggest = n; }`.",
      "trace": [
       [
        6,
        [
         [
          "v",
          "-4, -1, -7"
         ]
        ],
        "",
        "Three numbers, all below 0."
       ],
       [
        7,
        [
         [
          "v",
          "-4, -1, -7"
         ],
         [
          "biggest",
          "-4"
         ]
        ],
        "",
        "Start with the first one. If we started at 0, nothing would ever be bigger."
       ],
       [
        8,
        [
         [
          "v",
          "-4, -1, -7"
         ],
         [
          "biggest",
          "-4"
         ],
         [
          "n",
          "-4"
         ]
        ],
        "",
        "Look at the first one."
       ],
       [
        9,
        [
         [
          "v",
          "-4, -1, -7"
         ],
         [
          "biggest",
          "-4"
         ],
         [
          "n",
          "-4"
         ]
        ],
        "",
        "Is -4 more than -4? No."
       ],
       [
        8,
        [
         [
          "v",
          "-4, -1, -7"
         ],
         [
          "biggest",
          "-4"
         ],
         [
          "n",
          "-1"
         ]
        ],
        "",
        "The next one."
       ],
       [
        9,
        [
         [
          "v",
          "-4, -1, -7"
         ],
         [
          "biggest",
          "-4"
         ],
         [
          "n",
          "-1"
         ]
        ],
        "",
        "Is -1 more than -4? Yes."
       ],
       [
        10,
        [
         [
          "v",
          "-4, -1, -7"
         ],
         [
          "biggest",
          "-1"
         ],
         [
          "n",
          "-1"
         ]
        ],
        "",
        "So -1 is the biggest so far."
       ],
       [
        8,
        [
         [
          "v",
          "-4, -1, -7"
         ],
         [
          "biggest",
          "-1"
         ],
         [
          "n",
          "-7"
         ]
        ],
        "",
        "The last one."
       ],
       [
        9,
        [
         [
          "v",
          "-4, -1, -7"
         ],
         [
          "biggest",
          "-1"
         ],
         [
          "n",
          "-7"
         ]
        ],
        "",
        "Is -7 more than -1? No."
       ],
       [
        13,
        [
         [
          "v",
          "-4, -1, -7"
         ],
         [
          "biggest",
          "-1"
         ]
        ],
        "-1\n",
        "The biggest of them all."
       ]
      ],
      "ask": [
       "biggest number",
       "maximum",
       "smallest",
       "highest score"
      ]
     }
    ]
   },
   {
    "id": "maps",
    "title": "Maps",
    "glyph": "map<string, int>",
    "blurb": "Look things up by name",
    "steps": [
     {
      "kind": "code",
      "title": "The parts shop",
      "id": "maps-1",
      "text": "Run it. Then add 6 wheels, take away one gear, and find out what happens when you print `stock[\"laser\"]`.",
      "code": "#include <iostream>\n#include <map>\n#include <string>\nusing namespace std;\n\nint main() {\n    map<string, int> stock = {{\"gear\", 12}, {\"motor\", 2}};\n    stock[\"bolt\"] = 40;\n    stock[\"motor\"] += 1;\n    for (auto &[part, count] : stock) {\n        cout << part << \": \" << count << endl;\n    }\n    return 0;\n}\n"
     },
     {
      "kind": "code",
      "title": "Look before you leap",
      "id": "maps-2",
      "text": "Write `string colour_of(map<string, string> &bots, string name)`. It gives back the robot's colour, or `unknown` if the robot isn't in the map. Looking must **not** add anything to the map.",
      "code": "#include <iostream>\n#include <map>\n#include <string>\nusing namespace std;\n\nstring colour_of(map<string, string> &bots, string name) {\n    return bots[name];\n}\n\nint main() {\n    map<string, string> bots = {{\"Bolt\", \"red\"}, {\"Zip\", \"blue\"}};\n    cout << colour_of(bots, \"Bolt\") << endl;\n    cout << colour_of(bots, \"Rusty\") << endl;\n    cout << bots.size() << endl;\n    return 0;\n}\n",
      "check": "const r = test(`map<string, string> m = {{\"A\", \"red\"}, {\"B\", \"teal\"}}; cout << endl << colour_of(m, \"B\") << \" \" << colour_of(m, \"Q\") << \" \" << m.size() << endl;`).lines.at(-1).split(\" \");\nneed(r[0] === \"teal\", `For a robot that's there I want its colour, teal. I got ${r[0]}.`);\nneed(r[1] === \"unknown\", `For a robot that isn't there I want unknown. I got ${r[1] || \"nothing\"}.`);\nneed(r[2] === \"2\", \"Looking for a robot added it to the map. Check with contains first.\");",
      "solution": "#include <iostream>\n#include <map>\n#include <string>\nusing namespace std;\n\nstring colour_of(map<string, string> &bots, string name) {\n    if (bots.contains(name)) {\n        return bots[name];\n    }\n    return \"unknown\";\n}\n\nint main() {\n    map<string, string> bots = {{\"Bolt\", \"red\"}, {\"Zip\", \"blue\"}};\n    cout << colour_of(bots, \"Bolt\") << endl;\n    cout << colour_of(bots, \"Rusty\") << endl;\n    cout << bots.size() << endl;\n    return 0;\n}",
      "hints": [
       "`if (bots.contains(name)) {`"
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: vote counter",
      "id": "maps-3",
      "text": "Count the votes for the robot's name. Print each name with its votes, then the winner on the last line, like `winner: Zip`. It has to work for any votes. There won't be a tie.",
      "code": "#include <iostream>\n#include <map>\n#include <string>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<string> votes = {\"Bolt\", \"Zip\", \"Zip\", \"Rusty\", \"Zip\", \"Bolt\"};\n\n    return 0;\n}\n",
      "check": "const t = v => withValues({votes: \"{\" + v.map(x => `\"${x}\"`).join(\", \") + \"}\"});\nfor (const v of [[\"Bolt\", \"Zip\", \"Zip\", \"Rusty\", \"Zip\", \"Bolt\"], [\"Ada\", \"Ada\", \"Bo\"], [\"Zed\"], [\"Al\", \"Cy\", \"Cy\", \"Cy\", \"Al\", \"Bo\", \"Bo\", \"Bo\", \"Bo\"]]) {\n  const r = t(v), n = {}; v.forEach(x => n[x] = (n[x] || 0) + 1);\n  for (const k in n) need(r.lines.slice(0, -1).some(l => l.includes(k) && numbers(l).includes(n[k])), `With the votes ${v.join(\", \")} I want a line with ${k} and ${n[k]}.`);\n  const win = Object.keys(n).sort((a, b) => n[b] - n[a])[0];\n  need(/winner/i.test(r.lines.at(-1)) && r.lines.at(-1).includes(win), `With the votes ${v.join(\", \")} the winner is ${win}. Your last line was: ${r.lines.at(-1)}`);\n}",
      "solution": "#include <iostream>\n#include <map>\n#include <string>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<string> votes = {\"Bolt\", \"Zip\", \"Zip\", \"Rusty\", \"Zip\", \"Bolt\"};\n    map<string, int> count;\n    for (string name : votes) {\n        count[name]++;\n    }\n    string winner;\n    int most = 0;\n    for (auto &[name, n] : count) {\n        cout << name << \": \" << n << endl;\n        if (n > most) {\n            most = n;\n            winner = name;\n        }\n    }\n    cout << \"winner: \" << winner << endl;\n    return 0;\n}",
      "hints": [
       "First loop: go through the votes and do `count[name]++`.",
       "Second loop: go through the map, print each pair, and remember the best name and its number so far."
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
     "code": "#include <iostream>\n#include <map>\n#include <string>\nusing namespace std;\n\nint main() {\n    map<string, int> stock;\n    stock[\"bolt\"] = 5;\n    stock[\"gear\"]++;\n    cout << stock[\"bolt\"] << \" \" << stock[\"gear\"] << \" \" << stock.size() << endl;\n    return 0;\n}\n",
     "options": [
      "5 0 1",
      "5 1 2",
      "5 1 1",
      "Error"
     ],
     "why": "Asking for a key that isn't there makes it, with the value 0. So `stock[\"gear\"]++` goes from 0 to 1. Python would give a KeyError.",
     "answer": 1
    },
    "learn": [
     {
      "kind": "learn",
      "title": "A dictionary with types",
      "text": "You want to know how many bolts are left in the shop. With a list, you'd have to remember that bolts are number 3, or search through everything. With a **map** you just ask: `stock[\"bolt\"]`.\n\nIt's the C++ version of a Python dictionary. You say two types: the key and the value. `map<string, int>` goes from text to a number.\n\n- `m[\"bolt\"] = 5;` stores, and `m[\"bolt\"]` looks up\n- `m.contains(\"bolt\")` asks if the key is there, like Python's `in`\n- `m.erase(\"bolt\")` takes it out\n\nOne surprise: looking up a key that doesn't exist **makes** it, with the value 0 or empty text. That's handy for counting. When you only want to look, check `contains` first.\n\nTo loop, take the key and value together: `for (auto &[name, count] : m)`. `auto` tells C++ to work out the types by itself. A map always goes in order of its keys.\n\n**When you'd use it:** Use a map when each thing has a **name** you look it up by: prices, phone numbers, high scores by player. It's also the best tool for counting, like how often each word appears.\n\n**When not to bother:** If your things are only numbered 0, 1, 2 and so on, a vector is simpler and faster. A vector also keeps them in your order.",
      "walk": "#include <iostream>\n#include <map>\nusing namespace std;\n\nint main() {\n    map<char, int> seen;\n    for (char c : string(\"noon\")) {\n        seen[c]++;\n    }\n    for (auto &[letter, count] : seen) {\n        cout << letter << count << endl;\n    }\n    return 0;\n}",
      "short": "`map<string, int> m;` with `m[key]`. A missing key is made with 0. Check with `m.contains(key)`. Loop with `for (auto &[k, v] : m)`.",
      "trace": [
       [
        6,
        [
         [
          "seen is empty"
         ]
        ],
        "",
        "An empty map from a character to a number."
       ],
       [
        7,
        [
         [
          "seen is empty"
         ],
         [
          "c",
          "'n'"
         ]
        ],
        "",
        "The first letter."
       ],
       [
        8,
        [
         [
          "seen has n:1"
         ],
         [
          "c",
          "'n'"
         ]
        ],
        "",
        "n isn't there yet, so it starts at 0 and goes to 1."
       ],
       [
        7,
        [
         [
          "seen has n:1"
         ],
         [
          "c",
          "'o'"
         ]
        ],
        "",
        "Next letter."
       ],
       [
        8,
        [
         [
          "seen has n:1 o:1"
         ],
         [
          "c",
          "'o'"
         ]
        ],
        "",
        "A new key for o."
       ],
       [
        7,
        [
         [
          "seen has n:1 o:1"
         ],
         [
          "c",
          "'o'"
         ]
        ],
        "",
        "Another o."
       ],
       [
        8,
        [
         [
          "seen has n:1 o:2"
         ],
         [
          "c",
          "'o'"
         ]
        ],
        "",
        "It's there already, so it goes to 2."
       ],
       [
        7,
        [
         [
          "seen has n:1 o:2"
         ],
         [
          "c",
          "'n'"
         ]
        ],
        "",
        "The last letter."
       ],
       [
        8,
        [
         [
          "seen has n:2 o:2"
         ],
         [
          "c",
          "'n'"
         ]
        ],
        "",
        "n goes to 2."
       ],
       [
        10,
        [
         [
          "seen has n:2 o:2"
         ],
         [
          "letter",
          "'n'"
         ],
         [
          "count",
          "2"
         ]
        ],
        "",
        "Now go through the pairs."
       ],
       [
        11,
        [
         [
          "seen has n:2 o:2"
         ],
         [
          "letter",
          "'n'"
         ],
         [
          "count",
          "2"
         ]
        ],
        "n2\n",
        "Print the first pair."
       ],
       [
        10,
        [
         [
          "seen has n:2 o:2"
         ],
         [
          "letter",
          "'o'"
         ],
         [
          "count",
          "2"
         ]
        ],
        "",
        "The second pair."
       ],
       [
        11,
        [
         [
          "seen has n:2 o:2"
         ],
         [
          "letter",
          "'o'"
         ],
         [
          "count",
          "2"
         ]
        ],
        "o2\n",
        "Print it."
       ]
      ],
      "ask": [
       "dictionary",
       "what is a map",
       "count words",
       "look something up",
       "keys and values"
      ]
     }
    ]
   },
   {
    "id": "sorts",
    "title": "Sorting",
    "glyph": "sort(begin, end)",
    "blurb": "Let the library do the hard work",
    "steps": [
     {
      "kind": "code",
      "title": "Top three",
      "id": "sorts-1",
      "text": "Print the three biggest scores, biggest first, each on its own line. It has to work for any scores. There are always at least three.",
      "code": "#include <iostream>\n#include <algorithm>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> scores = {41, 7, 88, 23, 60};\n    sort(scores.begin(), scores.end());\n\n    return 0;\n}\n",
      "check": "for (const s of [[41, 7, 88, 23, 60], [3, 1, 2], [5, 9, 9, 1]]) {\n  const want = [...s].sort((a, b) => b - a).slice(0, 3).join(\" \"), got = withValues({scores: `{${s.join(\", \")}}`}).lines.map(l => numbers(l).at(-1)).join(\" \");\n  need(got === want, `For ${s.join(\", \")} I want ${want}. I got ${got || \"nothing\"}.`);\n}",
      "solution": "#include <iostream>\n#include <algorithm>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> scores = {41, 7, 88, 23, 60};\n    sort(scores.begin(), scores.end(), [](int a, int b) { return a > b; });\n    for (int i = 0; i < 3; i++) {\n        cout << scores[i] << endl;\n    }\n    return 0;\n}",
      "hints": [
       "Sort from big to small with a lambda. Then print items 0, 1 and 2."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: race results",
      "id": "sorts-2",
      "text": "A `struct` keeps things together: here, a robot's name and its time. Print the names from fastest to slowest, with their place: `1. Zip`. The **smallest** time wins.",
      "code": "#include <iostream>\n#include <algorithm>\n#include <string>\n#include <vector>\nusing namespace std;\n\nstruct Racer {\n    string name;\n    double time;\n};\n\nint main() {\n    vector<Racer> race = {{\"Bolt\", 12.5}, {\"Zip\", 9.8}, {\"Rusty\", 31.0}, {\"Ada\", 10.1}};\n\n    for (Racer r : race) {\n        cout << r.name << endl;\n    }\n    return 0;\n}\n",
      "check": "const t = v => withValues({race: \"{\" + v.map(([n, s]) => `{\"${n}\", ${s}}`).join(\", \") + \"}\"}).lines;\nfor (const v of [[[\"Bolt\", 12.5], [\"Zip\", 9.8], [\"Rusty\", 31.0], [\"Ada\", 10.1]], [[\"Cy\", 3.5], [\"Al\", 3.4]]]) {\n  const want = [...v].sort((a, b) => a[1] - b[1]).map(([n], i) => `${i + 1}. ${n}`), got = t(v);\n  want.forEach((w, i) => need((got[i] || \"\").startsWith(w), `Line ${i + 1} should be ${w}. I got ${got[i] || \"nothing\"}.`));\n}",
      "solution": "#include <iostream>\n#include <algorithm>\n#include <string>\n#include <vector>\nusing namespace std;\n\nstruct Racer {\n    string name;\n    double time;\n};\n\nint main() {\n    vector<Racer> race = {{\"Bolt\", 12.5}, {\"Zip\", 9.8}, {\"Rusty\", 31.0}, {\"Ada\", 10.1}};\n    sort(race.begin(), race.end(), [](Racer a, Racer b) { return a.time < b.time; });\n    int place = 1;\n    for (Racer r : race) {\n        cout << place << \". \" << r.name << endl;\n        place++;\n    }\n    return 0;\n}",
      "hints": [
       "The lambda gets two racers: `[](Racer a, Racer b) { return a.time < b.time; }`.",
       "For the place, keep a number that starts at 1 and goes up in the loop."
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
     "code": "#include <iostream>\n#include <algorithm>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> v = {30, 4, 21};\n    sort(v.begin(), v.end());\n    cout << v[0] << \" \" << v.back() << endl;\n    return 0;\n}\n",
     "options": [
      "30 21",
      "4 30",
      "30 4",
      "21 30"
     ],
     "why": "`sort` puts the smallest first, and changes the vector itself. So 4 is at the front and 30 at the back.",
     "answer": 1
    },
    "learn": [
     {
      "kind": "learn",
      "title": "Algorithms and lambdas",
      "text": "You could write your own code to put a list in order. It takes a while, it's easy to get wrong, and somebody has already done it very well.\n\n`#include <algorithm>` has ready-made tools for lists. You tell them where to start and where to stop: `sort(v.begin(), v.end())` sorts all of v.\n\nWhat if you want a different order? Give `sort` a small function that answers one question: \"should a come before b?\"\n\nThat little question is only asked here, so a function with its own name somewhere else would just be in the way. You can write it right there, without a name. It's called a **lambda**, like in Python:\n\n`[](int a, int b) { return a > b; }`\n\nThe `[]` says \"a function starts here\". Then come the inputs and the body, as usual. Here the bigger number comes first, so the list is sorted from big to small.\n\n**When you'd use it:** Sort when people should read the list, like a top ten, or when you want the first few. Write a lambda when a small function is needed in just one place.\n\n**When not to bother:** For only the biggest one, you don't have to sort. One walk through the list is quicker. And if you need the same function in two places, give it a name.",
      "walk": "#include <iostream>\n#include <algorithm>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> v = {5, 9, 2};\n    sort(v.begin(), v.end());\n    cout << v[0] << endl;\n    sort(v.begin(), v.end(), [](int a, int b) { return a > b; });\n    cout << v[0] << endl;\n    return 0;\n}",
      "short": "`sort(v.begin(), v.end());` sorts small to big. Add a lambda, `[](int a, int b) { return a > b; }`, to choose the order.",
      "trace": [
       [
        7,
        [
         [
          "v",
          "5, 9, 2"
         ]
        ],
        "",
        "In no special order."
       ],
       [
        8,
        [
         [
          "v",
          "2, 5, 9"
         ]
        ],
        "",
        "Sorted from small to big."
       ],
       [
        9,
        [
         [
          "v",
          "2, 5, 9"
         ]
        ],
        "2\n",
        "The first one is the smallest."
       ],
       [
        10,
        [
         [
          "v",
          "9, 5, 2"
         ]
        ],
        "",
        "The lambda says: a goes first if it's bigger."
       ],
       [
        11,
        [
         [
          "v",
          "9, 5, 2"
         ]
        ],
        "9\n",
        "Now the first one is the biggest."
       ]
      ],
      "ask": [
       "sort a list",
       "what is a lambda",
       "biggest first",
       "put in order"
      ]
     },
     {
      "kind": "learn",
      "title": "Sort your own things",
      "text": "You have a list of names and a list of times. Sort the times, and the names stay where they were. Now Zip has someone else's time! Things that belong together have to move together.\n\nA `struct` keeps a name **and** a time in one box:\n\n`struct Racer { string name; double time; };`\n\nIt's a plan for a new type. Make one with `Racer r = {\"Zip\", 9.8};` and reach a part with a dot: `r.name`.\n\n`sort` doesn't know how to compare two racers. Should it look at the name or at the time? You tell it with a lambda that takes two racers: `[](Racer a, Racer b) { return a.time < b.time; }`. It says \"a goes first if its time is smaller\".\n\n**When you'd use it:** Use a struct for a list of things with several parts, and a lambda to say which part counts: racers by time, books by title, players by score.\n\n**When not to bother:** For a list of plain numbers or words, `sort` already knows what to do.",
      "walk": "#include <iostream>\n#include <algorithm>\n#include <string>\n#include <vector>\nusing namespace std;\n\nstruct Box {\n    string label;\n    int weight;\n};\n\nint main() {\n    vector<Box> pile = {{\"books\", 9}, {\"socks\", 1}};\n    sort(pile.begin(), pile.end(), [](Box a, Box b) { return a.weight < b.weight; });\n    for (Box b : pile) {\n        cout << b.label << endl;\n    }\n    return 0;\n}",
      "short": "`struct` groups parts, and a dot reaches them. Sort by one part with `[](Racer a, Racer b) { return a.time < b.time; }`.",
      "trace": [
       [
        13,
        [
         [
          "pile[0]",
          "books 9"
         ],
         [
          "pile[1]",
          "socks 1"
         ]
        ],
        "",
        "Two boxes, each with a label and a weight."
       ],
       [
        14,
        [
         [
          "pile[0]",
          "socks 1"
         ],
         [
          "pile[1]",
          "books 9"
         ]
        ],
        "",
        "The lighter one goes first. Label and weight move together."
       ],
       [
        15,
        [
         [
          "pile[0]",
          "socks 1"
         ],
         [
          "pile[1]",
          "books 9"
         ],
         [
          "b",
          "socks 1"
         ]
        ],
        "",
        "The first box."
       ],
       [
        16,
        [
         [
          "pile[0]",
          "socks 1"
         ],
         [
          "pile[1]",
          "books 9"
         ],
         [
          "b",
          "socks 1"
         ]
        ],
        "socks\n",
        "Show only its label."
       ],
       [
        15,
        [
         [
          "pile[0]",
          "socks 1"
         ],
         [
          "pile[1]",
          "books 9"
         ],
         [
          "b",
          "books 9"
         ]
        ],
        "",
        "The next box."
       ],
       [
        16,
        [
         [
          "pile[0]",
          "socks 1"
         ],
         [
          "pile[1]",
          "books 9"
         ],
         [
          "b",
          "books 9"
         ]
        ],
        "books\n",
        "Show it."
       ]
      ],
      "ask": [
       "struct",
       "sort by score",
       "leaderboard",
       "group values together"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "robots",
  "title": "Robot lab",
  "blurb": "Drive a robot on screen in C++, the language of big robots and Arduino boards.",
  "topics": [
   {
    "id": "drive",
    "title": "Drive",
    "glyph": "robot.forward(3);",
    "blurb": "Steer the robot to the flag",
    "steps": [
     {
      "kind": "code",
      "title": "First drive",
      "id": "drive-1",
      "text": "Run it. Then get the robot to the flag.",
      "world": "#########\n#>.....G#\n#########",
      "code": "#include \"robot.h\"\n\nint main() {\n    Robot robot;\n    robot.forward(3);\n    return 0;\n}\n",
      "check": "need(world.atGoal, \"Not at the flag yet. Count the squares.\");",
      "solution": "#include \"robot.h\"\n\nint main() {\n    Robot robot;\n    robot.forward(6);\n    return 0;\n}",
      "hints": [
       "The flag is 6 squares from the start."
      ]
     },
     {
      "kind": "code",
      "title": "The staircase",
      "id": "drive-2",
      "text": "This path repeats. Use a `for` loop, so that `forward` appears no more than twice.",
      "world": "#######\n#>.####\n##..###\n###..##\n####..#\n#####G#\n#######",
      "code": "#include \"robot.h\"\n\nint main() {\n    Robot robot;\n    robot.forward(1);\n    robot.right();\n    robot.forward(1);\n    robot.left();\n    return 0;\n}\n",
      "check": "need(world.atGoal, \"Not at the flag yet.\");\nneed(count(/\\bforward\\b/) <= 2, \"It gets there. Now use a loop, so forward appears only twice.\");",
      "solution": "#include \"robot.h\"\n\nint main() {\n    Robot robot;\n    for (int step = 0; step < 4; step++) {\n        robot.forward(1);\n        robot.right();\n        robot.forward(1);\n        robot.left();\n    }\n    return 0;\n}",
      "hints": [
       "Which 4 lines happen again and again? How many times?"
      ]
     },
     {
      "kind": "predict",
      "title": "Which robot?",
      "id": "drive-3",
      "text": "Nothing is drawn for this one. `Bot` is a tiny robot that only remembers its place, x. Look closely at the brackets after `drive`.",
      "code": "#include <iostream>\nusing namespace std;\n\nstruct Bot {\n    int x = 0;\n    void forward(int n) { x += n; }\n};\n\nvoid drive(Bot bot) {\n    bot.forward(5);\n}\n\nint main() {\n    Bot bot;\n    bot.forward(2);\n    drive(bot);\n    cout << bot.x << endl;\n    return 0;\n}\n",
      "options": [
       "7",
       "5",
       "2",
       "0"
      ],
      "why": "`drive` gets a **copy** of the robot, and drives the copy. To drive the real one, write `Bot &bot`.",
      "answer": 2
     },
     {
      "kind": "code",
      "title": "Final challenge: your own moves",
      "id": "drive-4",
      "text": "Collect all the bolts, then stop on the flag. Write a function for the part that repeats. It needs a reference, so it drives the real robot: `void collect_row(Robot &robot, int gap)`.",
      "world": "###########\n#>.*.*.*.##\n########.##\n##.*.*.*.##\n##.########\n##.*.*.*.G#\n###########",
      "code": "#include \"robot.h\"\n\nint main() {\n    Robot robot;\n    robot.forward(2);\n    robot.pick_up();\n    return 0;\n}\n",
      "check": "need(world.boltsLeft === 0, `There are ${world.boltsLeft} bolts left.`);\nneed(world.atGoal, \"All bolts collected! Now stop on the flag.\");\nneed(has(/Robot\\s*&/), \"Use a function that takes Robot &robot.\");",
      "solution": "#include \"robot.h\"\n\nvoid collect_row(Robot &robot, int gap) {\n    robot.forward(gap);\n    robot.pick_up();\n    for (int i = 0; i < 2; i++) {\n        robot.forward(2);\n        robot.pick_up();\n    }\n}\n\nint main() {\n    Robot robot;\n    collect_row(robot, 2);\n    robot.forward(1);\n    robot.right();\n    robot.forward(2);\n    robot.right();\n    collect_row(robot, 1);\n    robot.forward(1);\n    robot.left();\n    robot.forward(2);\n    robot.left();\n    collect_row(robot, 1);\n    robot.forward(2);\n    return 0;\n}",
      "hints": [
       "The bolts are 2 squares apart in every row. Row one starts 2 squares before its first bolt.",
       "After row one, the robot goes forward 1, right, forward 2, right. Then the first bolt is only 1 square away."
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
      "title": "An object you can give orders",
      "text": "To drive one square, a real robot has to power two motors, count how far the wheels turn and stop at the right moment. You don't want to write that every time. So somebody put it all inside a robot **object**, and you just give the orders.\n\n`#include \"robot.h\"` brings in the robot. Quotes instead of `< >` mean it's a file from this project, not one of C++'s own.\n\n`Robot` is a **type**, just like `int`. So `Robot robot;` makes one, and calls it robot. Then you give it orders with a dot:\n\n- `robot.forward(3);` and `robot.back(1);` drive\n- `robot.left();` and `robot.right();` turn on the spot\n- `robot.pick_up();` picks up a bolt\n- `robot.say(\"Hi\");` shows a speech bubble\n\nA function that lives inside an object is called a **method**. Always write its brackets, even with nothing in them.\n\n**When you'd use it:** You'll use objects like this for almost every part you plug into a robot: a motor, a servo, a distance sensor. Each comes with a file to include and a type to make.",
      "short": "`Robot robot;` makes a robot. `robot.forward(3);`, `robot.left();` and `robot.right();` give it orders.",
      "ask": [
       "move the robot",
       "turn the robot",
       "how do I use the robot"
      ]
     },
     {
      "kind": "learn",
      "title": "Hand the robot to a function",
      "text": "Your robot has to drive and pick up a bolt five times. You could write the same two lines five times, or make your own order for it. That's a function, and it needs to know which robot to drive.\n\nRemember that a function gets **copies**. But there's only one robot on the screen, and it can't be copied. So `void go(Robot robot)` won't compile. Put `&` after the type: `void go(Robot &robot)`. Now the function gets the real one.\n\nThe walkthrough uses a tiny `struct` in place of the robot. It has a place, `x`, and a method, `forward`, that changes it.\n\n**When you'd use it:** Use it to give a name to moves that you repeat, like `turn_round(robot)` or `next_step(robot)`.\n\n**When not to bother:** If you do the moves only once, write them straight in main.",
      "walk": "#include <iostream>\nusing namespace std;\n\nstruct Cart {\n    int x = 0;\n    void forward(int n) { x += n; }\n};\n\nvoid go(Cart &c) {\n    c.forward(3);\n}\n\nint main() {\n    Cart cart;\n    go(cart);\n    go(cart);\n    cout << cart.x << endl;\n    return 0;\n}",
      "short": "`void go(Robot &robot)` drives the real robot. Don't forget the `&`.",
      "trace": [
       [
        13,
        [
         [
          "in",
          "main"
         ]
        ],
        "",
        "Start in main."
       ],
       [
        14,
        [
         [
          "in",
          "main"
         ],
         [
          "cart.x",
          "0"
         ]
        ],
        "",
        "Make a cart at 0."
       ],
       [
        9,
        [
         [
          "in",
          "go"
         ],
         [
          "c.x",
          "0"
         ]
        ],
        "",
        "c is another name for cart, because of the &."
       ],
       [
        10,
        [
         [
          "in",
          "go"
         ],
         [
          "c.x",
          "3"
         ]
        ],
        "",
        "Drive the real cart."
       ],
       [
        15,
        [
         [
          "in",
          "main"
         ],
         [
          "cart.x",
          "3"
         ]
        ],
        "",
        "Back in main. The cart moved."
       ],
       [
        9,
        [
         [
          "in",
          "go"
         ],
         [
          "c.x",
          "3"
         ]
        ],
        "",
        "The same again."
       ],
       [
        10,
        [
         [
          "in",
          "go"
         ],
         [
          "c.x",
          "6"
         ]
        ],
        "",
        "3 more."
       ],
       [
        16,
        [
         [
          "in",
          "main"
         ],
         [
          "cart.x",
          "6"
         ]
        ],
        "",
        "Back in main."
       ],
       [
        17,
        [
         [
          "in",
          "main"
         ],
         [
          "cart.x",
          "6"
         ]
        ],
        "6\n",
        "Without the & it would still be 0."
       ]
      ],
      "ask": [
       "robot in a function",
       "pass the robot"
      ]
     }
    ]
   },
   {
    "id": "sense",
    "title": "Sensors",
    "glyph": "robot.distance()",
    "blurb": "Let the robot look before it moves",
    "steps": [
     {
      "kind": "code",
      "title": "Stop at any wall",
      "id": "sense-1",
      "text": "Drive until there is a wall right in front. It has to work in any corridor, so don't count the squares yourself.",
      "world": "##########\n#>.......#\n##########",
      "code": "#include \"robot.h\"\n\nint main() {\n    Robot robot;\n    robot.say(robot.distance());\n    return 0;\n}\n",
      "check": "need(world.ahead() === 0 && world.moves > 0, \"Keep going until the wall is right in front.\");\nfor (const n of [3, 12]) { const r = runWorld(\"#\".repeat(n + 2) + \"\\n#>\" + \".\".repeat(n - 1) + \"#\\n\" + \"#\".repeat(n + 2)); need(!r.error && r.world.moves === n - 1, `It works here, but not in a corridor ${n} squares long.`); }",
      "solution": "#include \"robot.h\"\n\nint main() {\n    Robot robot;\n    while (robot.distance() > 0) {\n        robot.forward(1);\n    }\n    return 0;\n}",
      "hints": [
       "`while (robot.distance() > 0) {` and one step at a time. You could also drive forward by the distance."
      ]
     },
     {
      "kind": "code",
      "title": "Follow the colours",
      "id": "sense-2",
      "text": "The coloured squares are signs. Red means turn right, blue means turn left, and green means say `beep`. Drive to the flag.",
      "world": "#########\n#>.g.r###\n#####.###\n###b.r###\n###g#####\n###b...G#\n#########",
      "code": "#include \"robot.h\"\n\nint main() {\n    Robot robot;\n    while (!robot.at_goal()) {\n        robot.forward(1);\n        if (robot.colour() == Colour::red) {\n            robot.right();\n        }\n    }\n    return 0;\n}\n",
      "check": "need(world.atGoal, \"Not at the flag yet.\");\nconst beeps = r => (r.events || []).filter(e => e[0] === \"say\" && /beep/i.test(e[1])).length;\nneed(beeps({events}) === 2, `There are 2 green squares on the way, so I want 2 beeps. I got ${beeps({events})}.`);\nconst r = runWorld(\"#######\\n#>gr###\\n###.###\\n###b.r#\\n#####.#\\n#####G#\\n#######\");\nneed(!r.error && r.world.atGoal && beeps(r) === 1, \"It works here, but not on my secret track. Use the colours, not the number of squares.\");",
      "solution": "#include \"robot.h\"\n\nint main() {\n    Robot robot;\n    while (!robot.at_goal()) {\n        robot.forward(1);\n        if (robot.colour() == Colour::red) {\n            robot.right();\n        } else if (robot.colour() == Colour::blue) {\n            robot.left();\n        } else if (robot.colour() == Colour::green) {\n            robot.say(\"beep\");\n        }\n    }\n    return 0;\n}",
      "hints": [
       "Add an `else if` for `Colour::blue` and one for `Colour::green`."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: remember the way",
      "id": "sense-3",
      "text": "Drive to the end of the corridor and pick up every bolt. Keep the **distance from the start** of each bolt in a vector. At the end, print the distances, like `2 5 6`.\n\nIt has to work in a corridor you haven't seen.",
      "world": "############\n#>.*..**..*#\n############",
      "code": "#include <iostream>\n#include <vector>\n#include \"robot.h\"\nusing namespace std;\n\nint main() {\n    Robot robot;\n    vector<int> found;\n\n    for (int place : found) {\n        cout << place << \" \";\n    }\n    cout << endl;\n    return 0;\n}\n",
      "check": "const go = (w, want, where) => { const r = runWorld(w); need(!r.error, `${where} it crashed. ${r.error?.help}`); need(r.world.boltsLeft === 0, `${where} it left ${r.world.boltsLeft} bolts behind.`); const got = numbers(r.lines.at(-1) || \"\").join(\" \"); need(got === want || numbers(r.out).join(\" \") === want, `${where} I want ${want}. I got ${got || \"nothing\"}.`); };\ngo(\"############\\n#>.*..**..*#\\n############\", \"2 5 6 9\", \"Here\");\ngo(\"########\\n#>*..*.#\\n########\", \"1 4\", \"In my secret corridor\");",
      "solution": "#include <iostream>\n#include <vector>\n#include \"robot.h\"\nusing namespace std;\n\nint main() {\n    Robot robot;\n    vector<int> found;\n    int steps = 0;\n    while (robot.distance() > 0) {\n        robot.forward(1);\n        steps++;\n        if (robot.on_bolt()) {\n            robot.pick_up();\n            found.push_back(steps);\n        }\n    }\n    for (int place : found) {\n        cout << place << \" \";\n    }\n    cout << endl;\n    return 0;\n}",
      "hints": [
       "Keep an int that counts your steps. Add 1 after each `forward(1)`.",
       "When `robot.on_bolt()` is true, pick it up and `found.push_back(steps);`."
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
      "title": "Look, decide, move",
      "text": "`robot.forward(5)` works in one room. Move the wall a little, and the robot crashes. If it **looks** first, the same program works in every room.\n\nSo some of the robot's methods give an answer:\n\n- `robot.distance()` is how many clear squares are ahead\n- `robot.at_goal()` and `robot.on_bolt()` are true or false\n- `robot.colour()` is `Colour::red`, `Colour::green`, `Colour::blue` or `Colour::none`\n\n`Colour` is an **enum class**, a type with a fixed list of names. The `::` means \"from\". So `Colour::red` is \"red, from Colour\".\n\nThe usual pattern is a loop: look, decide, take a small step, look again. Real robots do this hundreds of times a second.\n\n**When you'd use it:** Use sensors when you can't be sure what's ahead. Robot vacuum cleaners, line followers and cars that park themselves all work like this.\n\n**When not to bother:** If nothing ever moves, like in the first drive on our map, fixed steps are fine and shorter.",
      "short": "`while (robot.distance() > 0) { robot.forward(1); }`. Compare colours with `robot.colour() == Colour::red`.",
      "ask": [
       "stop before the wall",
       "robot crashes",
       "sensor",
       "colour",
       "robot bumps into the wall"
      ]
     }
    ]
   },
   {
    "id": "art",
    "title": "Turtle art",
    "glyph": "t.left(90);",
    "blurb": "Draw patterns with a pen that moves",
    "steps": [
     {
      "kind": "code",
      "title": "Two turtles",
      "id": "art-1",
      "text": "Run it. Then add a third turtle with its own colour and direction.",
      "code": "#include \"turtle.h\"\n\nint main() {\n    Turtle a;\n    Turtle b;\n    a.colour(\"tomato\");\n    b.colour(\"royalblue\");\n    b.left(180);\n    for (int i = 0; i < 4; i++) {\n        a.forward(80);\n        a.left(90);\n        b.forward(80);\n        b.left(90);\n    }\n    return 0;\n}\n"
     },
     {
      "kind": "code",
      "title": "Any shape",
      "id": "art-2",
      "text": "Write `void polygon(Turtle &t, int sides, double length)`. Then use it to draw one shape with 7 sides.",
      "code": "#include \"turtle.h\"\n\nint main() {\n    Turtle t;\n    t.pensize(3);\n\n    return 0;\n}\n",
      "check": "for (const n of [7, 3, 11]) { const r = test(`Turtle zz; polygon(zz, ${n}, 40);`); need(r.segments === n, `polygon with ${n} sides drew ${r.segments}.`); need(r.closed, `The shape with ${n} sides doesn't end where it started. Check the angle. Is it int divided by int?`); }\nneed(segments === 7 && closed, \"Now draw one shape with 7 sides in main.\");",
      "solution": "#include \"turtle.h\"\n\nvoid polygon(Turtle &t, int sides, double length) {\n    for (int i = 0; i < sides; i++) {\n        t.forward(length);\n        t.left(360.0 / sides);\n    }\n}\n\nint main() {\n    Turtle t;\n    t.pensize(3);\n    polygon(t, 7, 60);\n    return 0;\n}",
      "hints": [
       "Loop `sides` times: forward, then turn `360.0 / sides`."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: a tree",
      "id": "art-3",
      "text": "Some shapes are made of smaller copies of themselves. A tree is a trunk with two smaller trees on top.\n\nFinish `tree`. It should: draw forward, turn left 30, draw a smaller tree, turn right 60, draw another smaller tree, and then get back to exactly where it started. It stops when the length is under 10.\n\nA function that calls itself is called **recursive**.",
      "code": "#include \"turtle.h\"\n\nvoid tree(Turtle &t, double length) {\n    if (length < 10) {\n        return;\n    }\n    t.forward(length);\n\n}\n\nint main() {\n    Turtle t;\n    t.penup();\n    t.go_to(0, -120);\n    t.pendown();\n    t.heading(90);\n    t.colour(\"seagreen\");\n    tree(t, 80);\n    return 0;\n}\n",
      "check": "const r = test(\"Turtle zz; tree(zz, 20);\");\nneed(r.segments >= 3, `tree(t, 20) should draw a trunk with at least two smaller branches. It drew ${r.segments} line${r.segments === 1 ? \"\" : \"s\"}.`);\nconst last = r.events.filter(e => e[0] === \"t\").at(-1); const end = r.events.filter(e => e[0] === \"t\" || e[0] === \"line\").at(-1), [ex, ey] = end[0] === \"t\" ? [end[2], end[3]] : [end[3], end[4]];\nneed(Math.hypot(ex, ey) < 0.5, \"At the end of tree, go back to where that tree started. Use t.back(length), and undo the turns first.\");\nneed(!last || Math.abs(((last[4] + 180) % 360) - 180) < 0.01, \"The turtle gets back, but it's facing another way. The turns have to add up to 0.\");\nneed(segments >= 20, \"Now draw the big tree in main.\");",
      "solution": "#include \"turtle.h\"\n\nvoid tree(Turtle &t, double length) {\n    if (length < 10) {\n        return;\n    }\n    t.forward(length);\n    t.left(30);\n    tree(t, length * 0.7);\n    t.right(60);\n    tree(t, length * 0.7);\n    t.left(30);\n    t.back(length);\n}\n\nint main() {\n    Turtle t;\n    t.penup();\n    t.go_to(0, -120);\n    t.pendown();\n    t.heading(90);\n    t.colour(\"seagreen\");\n    tree(t, 80);\n    return 0;\n}",
      "hints": [
       "A smaller tree is `tree(t, length * 0.7);`.",
       "Left 30, tree, right 60, tree, left 30, back. The turns add up to 0."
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
      "title": "A turtle is an object",
      "text": "To draw a star with a list of points, you'd have to work out where every corner goes. That's hard. A turtle is easier: it carries a pen, and you only say how far to walk and how much to turn.\n\n`Turtle t;` makes one. You can make as many turtles as you like, and each one has its own place, direction and colour.\n\n- `t.forward(100)` draws, `t.back(100)` goes backwards, and `t.left(90)` turns\n- `t.colour(\"tomato\")` and `t.pensize(4)` change the pen\n- `t.penup()` lifts the pen, and `t.pendown()` puts it back\n- `t.circle(50)`, `t.dot(10)` and `t.go_to(x, y)` do what they say\n\n`t.heading(90)` points it in a direction, wherever it was facing before: 0 is right, 90 is up, 180 is left and 270 is down.\n\nSome colour names to try: `tomato`, `gold`, `orange`, `seagreen`, `teal`, `skyblue`, `royalblue`, `purple`, `hotpink` and `black`.\n\nTo close a shape, the turns have to add up to 360. For n sides, turn `360.0 / n` each time. The `.0` matters: `360 / 7` is cut off to 51, and the shape won't close.\n\n**When you'd use it:** Use a turtle for shapes and patterns where the same move repeats: squares, stars, flowers, snowflakes.\n\n**When not to bother:** If you already know the exact place, `t.go_to(x, y)` is quicker than working out turns.",
      "short": "`Turtle t;` makes one. For a closed shape with n sides, turn `360.0 / n` at each corner.",
      "ask": [
       "draw a square",
       "draw a star",
       "draw a shape",
       "pen colour",
       "angle",
       "draw a picture"
      ]
     },
     {
      "kind": "learn",
      "title": "A function that calls itself",
      "text": "Try to draw a tree with loops. There's a trunk with two branches. Each branch has two smaller branches, and each of those has two more. You'd need a loop in a loop in a loop, and you'd have to know how deep it goes.\n\nLook again: every branch is just a **smaller tree**. So a function that draws a tree can call **itself** to draw the branches. That's called recursion.\n\nIt needs two parts:\n\n- When to **stop**. Without it, the function calls itself until the memory is full\n- A call with something **smaller**, so it gets closer to stopping\n\nEach call has its own boxes. When the small one is finished, the bigger one carries on where it was. The walkthrough shows it with a simple countdown.\n\n**When you'd use it:** Use it for things made of smaller copies of themselves: trees, snowflakes, folders inside folders. It's also how a robot can search a maze: try one way, and search on from there.\n\n**When not to bother:** To repeat something in a row, like counting from 1 to 10, a loop is simpler. It also can't run out of memory.",
      "walk": "#include <iostream>\nusing namespace std;\n\nvoid count(int n) {\n    if (n == 0) {\n        return;\n    }\n    cout << \"in \" << n << endl;\n    count(n - 1);\n    cout << \"out \" << n << endl;\n}\n\nint main() {\n    count(2);\n    return 0;\n}",
      "short": "A recursive function calls itself with something smaller, and has an `if` that stops it.",
      "trace": [
       [
        13,
        [
         [
          "in",
          "main"
         ]
        ],
        "",
        "Start in main."
       ],
       [
        4,
        [
         [
          "in",
          "count"
         ],
         [
          "n",
          "2"
         ]
        ],
        "",
        "The first call."
       ],
       [
        5,
        [
         [
          "in",
          "count"
         ],
         [
          "n",
          "2"
         ]
        ],
        "",
        "Not 0, so carry on."
       ],
       [
        8,
        [
         [
          "in",
          "count"
         ],
         [
          "n",
          "2"
         ]
        ],
        "in 2\n",
        "Print, then call count again with 1."
       ],
       [
        4,
        [
         [
          "in",
          "count inside count"
         ],
         [
          "n",
          "1"
         ]
        ],
        "",
        "A new call with its own n. The first one waits."
       ],
       [
        5,
        [
         [
          "in",
          "count inside count"
         ],
         [
          "n",
          "1"
         ]
        ],
        "",
        "Not 0."
       ],
       [
        8,
        [
         [
          "in",
          "count inside count"
         ],
         [
          "n",
          "1"
         ]
        ],
        "in 1\n",
        "Print, then call count with 0."
       ],
       [
        4,
        [
         [
          "in",
          "the third count"
         ],
         [
          "n",
          "0"
         ]
        ],
        "",
        "The smallest one."
       ],
       [
        6,
        [
         [
          "in",
          "the third count"
         ],
         [
          "n",
          "0"
         ]
        ],
        "",
        "n is 0, so stop here and go back."
       ],
       [
        10,
        [
         [
          "in",
          "count inside count"
         ],
         [
          "n",
          "1"
         ]
        ],
        "out 1\n",
        "The second call carries on. Its n is still 1."
       ],
       [
        10,
        [
         [
          "in",
          "count"
         ],
         [
          "n",
          "2"
         ]
        ],
        "out 2\n",
        "The first call carries on. Its n is still 2."
       ],
       [
        15,
        [
         [
          "in",
          "main"
         ]
        ],
        "",
        "All finished."
       ]
      ],
      "ask": [
       "recursion",
       "draw a tree",
       "fractal"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "classes",
  "title": "Classes and memory",
  "blurb": "Design your own types. This is what C++ is famous for.",
  "topics": [
   {
    "id": "classes",
    "title": "Classes",
    "glyph": "class Motor { };",
    "blurb": "Your own kind of thing, with its own rules",
    "steps": [
     {
      "kind": "code",
      "title": "Give it orders",
      "id": "classes-1",
      "text": "Run it. Then add a public method called `stop` that sets the speed to 0, and use it in main before the last line.",
      "code": "#include <iostream>\nusing namespace std;\n\nclass Motor {\npublic:\n    void faster() { speed += 10; }\n    int read() { return speed; }\nprivate:\n    int speed = 0;\n};\n\nint main() {\n    Motor left;\n    left.faster();\n    left.faster();\n    cout << left.read() << endl;\n    cout << left.read() << endl;\n    return 0;\n}\n",
      "check": "need(numbers(test(\"Motor m; m.faster(); m.faster(); m.stop(); cout << endl << m.read() << endl;\").lines.at(-1))[0] === 0, \"After stop(), read() should give 0.\");\nneed(numbers(out).join() === \"20,0\", `Main should print 20, then 0. You printed: ${numbers(out).join(\", \")}`);",
      "solution": "#include <iostream>\nusing namespace std;\n\nclass Motor {\npublic:\n    void faster() { speed += 10; }\n    void stop() { speed = 0; }\n    int read() { return speed; }\nprivate:\n    int speed = 0;\n};\n\nint main() {\n    Motor left;\n    left.faster();\n    left.faster();\n    cout << left.read() << endl;\n    left.stop();\n    cout << left.read() << endl;\n    return 0;\n}",
      "hints": [
       "It looks a lot like `faster`: `void stop() { speed = 0; }`."
      ]
     },
     {
      "kind": "code",
      "title": "Keep out",
      "id": "classes-2",
      "text": "Someone reached into the safe. Run it and read the message. Then fix **main** so that it uses the class the right way. It should print `42`. Leave the class as it is.\n\nThere's a new sign in the class. `test ? a : b` is a short `if` that gives a value: a when the test is true, and b when it's not. So `look` gives the gold if the code is right, and 0 if it isn't.",
      "code": "#include <iostream>\nusing namespace std;\n\nclass Safe {\npublic:\n    bool open(int code) { return code == secret; }\n    int look(int code) { return open(code) ? gold : 0; }\nprivate:\n    int secret = 1234;\n    int gold = 42;\n};\n\nint main() {\n    Safe safe;\n    cout << safe.gold << endl;\n    return 0;\n}\n",
      "check": "need(lines.at(-1) === \"42\", `I want 42. You printed: ${lines.at(-1)}`);\nneed(/private\\s*:\\s*int secret = 1234;\\s*int gold = 42;/.test(bare), \"Leave the class as it is, and change main.\");\nneed(/\\.\\s*look\\s*\\(/.test(bare), \"Use the safe's look method.\");",
      "solution": "#include <iostream>\nusing namespace std;\n\nclass Safe {\npublic:\n    bool open(int code) { return code == secret; }\n    int look(int code) { return open(code) ? gold : 0; }\nprivate:\n    int secret = 1234;\n    int gold = 42;\n};\n\nint main() {\n    Safe safe;\n    cout << safe.look(1234) << endl;\n    return 0;\n}",
      "hints": [
       "Which public method gives back the gold? What does it want in the brackets?"
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: a motor that can't break",
      "id": "classes-3",
      "text": "Write a class `Motor` with these public methods:\n\n- `void set(int s)` sets the speed, but never above 100 or below -100\n- `int get()` gives back the speed\n- `void flip()` makes it run the other way\n\nA new motor starts at 0. The speed must be private.",
      "code": "#include <iostream>\nusing namespace std;\n\nclass Motor {\npublic:\n\nprivate:\n\n};\n\nint main() {\n    Motor m;\n\n    return 0;\n}\n",
      "check": "const t = c => numbers(test(`Motor m; ${c} cout << endl << m.get() << endl;`).lines.at(-1))[0];\nfor (const [c, w, say] of [[\"\", 0, \"A new motor\"], [\"m.set(50);\", 50, \"After set(50), the motor\"], [\"m.set(900);\", 100, \"After set(900), the motor\"], [\"m.set(-900);\", -100, \"After set(-900), the motor\"], [\"m.set(30); m.flip();\", -30, \"After set(30) and flip(), the motor\"], [\"m.set(-30); m.flip(); m.flip();\", -30, \"After set(-30) and two flips, the motor\"]]) need(t(c) === w, `${say} should be at ${w}. I got ${t(c)}.`);\nneed(/private\\s*:[^}]*\\bint\\b/.test(bare) || /class\\s+Motor\\s*\\{\\s*int\\b/.test(bare), \"Keep the speed in the private part.\");",
      "solution": "#include <iostream>\nusing namespace std;\n\nclass Motor {\npublic:\n    void set(int s) {\n        speed = s;\n        if (speed > 100) speed = 100;\n        if (speed < -100) speed = -100;\n    }\n    int get() { return speed; }\n    void flip() { speed = -speed; }\nprivate:\n    int speed = 0;\n};\n\nint main() {\n    Motor m;\n    m.set(250);\n    m.flip();\n    cout << m.get() << endl;\n    return 0;\n}",
      "hints": [
       "The private part has one line: `int speed = 0;`.",
       "In `set`, store s first. Then fix it with two `if`s."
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
     "code": "#include <iostream>\nusing namespace std;\n\nclass Counter {\npublic:\n    void add() { n++; }\n    int get() { return n; }\nprivate:\n    int n = 0;\n};\n\nint main() {\n    Counter a;\n    Counter b;\n    a.add();\n    a.add();\n    b.add();\n    cout << a.get() << \" \" << b.get() << endl;\n    return 0;\n}\n",
     "options": [
      "3 3",
      "2 1",
      "2 2",
      "Error"
     ],
     "why": "Each object has its own n. a was counted up twice and b once.",
     "answer": 1
    },
    "learn": [
     {
      "kind": "learn",
      "title": "Data and functions together",
      "text": "Your program has a variable `battery`, and 20 places that change it. One day it says 5000. Which of the 20 did it? You'd have to check them all.\n\nA **class** solves this. It's a plan for making objects, and it holds the data **and** the functions that work on that data. It's like a Python class, but shorter: there's no `self`. Inside a method you just use the names.\n\nThe new idea is **public** and **private**:\n\n- `public:` can be used by anyone\n- `private:` can only be touched by the class's own methods\n\nIn the walkthrough, nobody can write `b.level = 5000`, because level is private. The only way in is `charge`, and it follows the rules. If something goes wrong, there's only one place to look.\n\nDon't forget the semicolon after the last `}`.\n\n**When you'd use it:** Write a class when data has **rules**, or when you need several things that each remember their own state: motors, players, bank accounts.\n\n**When not to bother:** If it's just a few values with no rules, like the x and y of a point, a `struct` will do. For one small job, write a function.",
      "walk": "#include <iostream>\nusing namespace std;\n\nclass Battery {\npublic:\n    void charge(int amount) {\n        level += amount;\n        if (level > 100) level = 100;\n    }\n    int read() { return level; }\nprivate:\n    int level = 80;\n};\n\nint main() {\n    Battery b;\n    b.charge(50);\n    cout << b.read() << endl;\n    return 0;\n}",
      "short": "`class Name { public: ... private: ... };`. Data goes in private. Public methods are the only way in, so the rules always hold.",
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
        "Start here. The class above is only a plan."
       ],
       [
        16,
        [
         [
          "in",
          "main"
         ],
         [
          "b's level",
          "80"
         ]
        ],
        "",
        "Make a battery. It starts at 80."
       ],
       [
        6,
        [
         [
          "in",
          "charge"
         ],
         [
          "b's level",
          "80"
         ],
         [
          "amount",
          "50"
         ]
        ],
        "",
        "Jump into b's method."
       ],
       [
        7,
        [
         [
          "in",
          "charge"
         ],
         [
          "b's level",
          "130"
         ],
         [
          "amount",
          "50"
         ]
        ],
        "",
        "level means b's level."
       ],
       [
        8,
        [
         [
          "in",
          "charge"
         ],
         [
          "b's level",
          "100"
         ],
         [
          "amount",
          "50"
         ]
        ],
        "",
        "The rule: never above 100."
       ],
       [
        17,
        [
         [
          "in",
          "main"
         ],
         [
          "b's level",
          "100"
         ]
        ],
        "",
        "Back in main."
       ],
       [
        10,
        [
         [
          "in",
          "read"
         ],
         [
          "b's level",
          "100"
         ],
         [
          "gives back",
          "100"
         ]
        ],
        "",
        "Ask for the level."
       ],
       [
        18,
        [
         [
          "in",
          "main"
         ],
         [
          "b's level",
          "100"
         ]
        ],
        "100\n",
        "Show it."
       ]
      ],
      "ask": [
       "what is a class",
       "make a class",
       "what does private mean",
       "public",
       "method",
       "object"
      ]
     }
    ]
   },
   {
    "id": "ctors",
    "title": "Constructors",
    "glyph": "Robot(string n)",
    "blurb": "Start every object the right way",
    "steps": [
     {
      "kind": "code",
      "title": "Build a pet",
      "id": "ctors-1",
      "text": "Run it. Then give every pet an age too: one more input, one more private box, and show it in `hello`.",
      "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nclass Pet {\npublic:\n    Pet(string n) : name(n) {}\n    void hello() const { cout << \"I'm \" << name << endl; }\nprivate:\n    string name;\n};\n\nint main() {\n    Pet a(\"Rex\");\n    Pet b(\"Kit\");\n    a.hello();\n    b.hello();\n    return 0;\n}\n"
     },
     {
      "kind": "code",
      "title": "Write the constructor",
      "id": "ctors-2",
      "text": "This `Box` doesn't compile, because it has no constructor that takes three numbers. Add one, and finish `volume`. It should print `24`.",
      "code": "#include <iostream>\nusing namespace std;\n\nclass Box {\npublic:\n\n    int volume() const { return 0; }\nprivate:\n    int width;\n    int height;\n    int depth;\n};\n\nint main() {\n    Box b(2, 3, 4);\n    cout << b.volume() << endl;\n    return 0;\n}\n",
      "check": "const v = (a, b, c) => numbers(test(`Box q(${a}, ${b}, ${c}); cout << endl << q.volume() << endl;`).lines.at(-1))[0];\nneed(v(2, 3, 4) === 24, `A 2 by 3 by 4 box has volume 24. I got ${v(2, 3, 4)}.`);\nneed(v(5, 1, 7) === 35, `A 5 by 1 by 7 box has volume 35. I got ${v(5, 1, 7)}.`);",
      "solution": "#include <iostream>\nusing namespace std;\n\nclass Box {\npublic:\n    Box(int w, int h, int d) : width(w), height(h), depth(d) {}\n    int volume() const { return width * height * depth; }\nprivate:\n    int width;\n    int height;\n    int depth;\n};\n\nint main() {\n    Box b(2, 3, 4);\n    cout << b.volume() << endl;\n    return 0;\n}",
      "hints": [
       "`Box(int w, int h, int d) : width(w), height(h), depth(d) {}`"
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: a tank of fuel",
      "id": "ctors-3",
      "text": "Write a class `Tank`:\n\n- `Tank(double size)` builds a **full** tank\n- `bool use(double litres)` takes fuel out and gives back `true`. If there isn't enough, it takes **nothing** and gives back `false`\n- `double left() const` gives back how much is left\n- `void refill()` fills it to the top again\n\nKeep the data private.",
      "code": "#include <iostream>\nusing namespace std;\n\nclass Tank {\n\n};\n\nint main() {\n\n    return 0;\n}\n",
      "check": "const t = c => numbers(test(`const auto show = [](const Tank &k) { return k.left(); }; Tank a(10); ${c}`).lines.at(-1));\nlet g = t(\"cout << endl << show(a) << endl;\"); need(g[0] === 10, `Tank a(10) should start full, with 10 left. I got ${g[0]}.`);\ng = t(\"bool ok = a.use(4); cout << endl << ok << ' ' << show(a) << endl;\"); need(g[0] === 1 && g[1] === 6, `After use(4) I want true and 6 left. I got ${g[0] ? \"true\" : \"false\"} and ${g[1]}.`);\ng = t(\"a.use(4); bool ok = a.use(7); cout << endl << ok << ' ' << show(a) << endl;\"); need(g[0] === 0 && g[1] === 6, `With 6 left, use(7) should give false and take nothing. I got ${g[0] ? \"true\" : \"false\"} and ${g[1]} left.`);\ng = t(\"bool ok = a.use(10); cout << endl << ok << ' ' << show(a) << endl;\"); need(g[0] === 1 && g[1] === 0, `With 10 left, use(10) should give true and leave 0. I got ${g[0] ? \"true\" : \"false\"} and ${g[1]} left.`);\ng = t(\"a.use(9); a.refill(); cout << endl << show(a) << endl;\"); need(g[0] === 10, `After refill() I want 10 again. I got ${g[0]}. The tank has to remember its size.`);\nneed(/private\\s*:/.test(bare) || /class\\s+Tank\\s*\\{\\s*double/.test(bare), \"Keep the data private.\");",
      "solution": "#include <iostream>\nusing namespace std;\n\nclass Tank {\npublic:\n    Tank(double size) : full(size), now(size) {}\n    bool use(double litres) {\n        if (litres > now) {\n            return false;\n        }\n        now -= litres;\n        return true;\n    }\n    double left() const { return now; }\n    void refill() { now = full; }\nprivate:\n    double full;\n    double now;\n};\n\nint main() {\n    Tank tank(40);\n    tank.use(15);\n    cout << tank.left() << endl;\n    return 0;\n}",
      "hints": [
       "You need two private boxes: the size, and how much is in it now.",
       "`Tank(double size) : full(size), now(size) {}`"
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
     "code": "#include <iostream>\nusing namespace std;\n\nclass Lamp {\npublic:\n    Lamp(int w) : watts(w) {}\n    int watts;\n};\n\nint main() {\n    Lamp a(40);\n    Lamp b = a;\n    b.watts = 60;\n    cout << a.watts << \" \" << b.watts << endl;\n    return 0;\n}\n",
     "options": [
      "60 60",
      "40 40",
      "40 60",
      "Error"
     ],
     "why": "`Lamp b = a` makes a copy. In Python both names would share one object, but in C++ you get two.",
     "answer": 2
    },
    "learn": [
     {
      "kind": "learn",
      "title": "The function that builds an object",
      "text": "Imagine someone makes a robot and forgets to give it a name. Later the program prints an empty line, and you wonder why. It would be better if nobody **could** make a robot without a name.\n\nA **constructor** does that. In Python you write `__init__`. In C++ it's a method with **the same name as the class**, and with no type in front. It runs by itself when an object is made.\n\n`Robot(string n, int s) : name(n), speed(s) { }`\n\nThe part after the colon fills the boxes: name gets n, and speed gets s. The curly brackets are for anything else you want to do.\n\nNow `Robot bolt(\"Bolt\", 50);` builds a robot that's ready to use. `Robot x;` won't even compile, because the name and speed are missing. That's good: nobody can make a half-finished robot.\n\n`Robot b = a;` makes a second robot, a copy with its own boxes. In Python both names would share one robot.\n\nOne more word: `int get() const` promises that the method only looks and doesn't change anything.\n\n**When you'd use it:** Write one when an object needs values from the start: a pet needs a name, a tank needs a size.\n\n**When not to bother:** If every object starts the same way, give the boxes their start values in the class, like `int level = 80;`. Then you need no constructor.",
      "walk": "#include <iostream>\n#include <string>\nusing namespace std;\n\nclass Robot {\npublic:\n    Robot(string n, int s) : name(n), speed(s) {\n        cout << name << \" is ready\" << endl;\n    }\n    int double_speed() const { return speed * 2; }\nprivate:\n    string name;\n    int speed;\n};\n\nint main() {\n    Robot bolt(\"Bolt\", 50);\n    cout << bolt.double_speed() << endl;\n    return 0;\n}",
      "short": "A constructor has the class's name and no type: `Robot(string n) : name(n) { }`. It runs when the object is made.",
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
        "Start in main."
       ],
       [
        7,
        [
         [
          "in",
          "Robot"
         ],
         [
          "n",
          "\"Bolt\""
         ],
         [
          "s",
          "50"
         ],
         [
          "bolt's name",
          "\"Bolt\""
         ],
         [
          "bolt's speed",
          "50"
         ]
        ],
        "",
        "Making bolt calls the constructor. It fills the two boxes."
       ],
       [
        8,
        [
         [
          "in",
          "Robot"
         ],
         [
          "bolt's name",
          "\"Bolt\""
         ],
         [
          "bolt's speed",
          "50"
         ]
        ],
        "Bolt is ready\n",
        "Then the body runs."
       ],
       [
        17,
        [
         [
          "in",
          "main"
         ],
         [
          "bolt's name",
          "\"Bolt\""
         ],
         [
          "bolt's speed",
          "50"
         ]
        ],
        "",
        "bolt is finished."
       ],
       [
        10,
        [
         [
          "in",
          "double_speed"
         ],
         [
          "bolt's speed",
          "50"
         ],
         [
          "gives back",
          "100"
         ]
        ],
        "",
        "It only looks, so it's const."
       ],
       [
        18,
        [
         [
          "in",
          "main"
         ],
         [
          "bolt's name",
          "\"Bolt\""
         ],
         [
          "bolt's speed",
          "50"
         ]
        ],
        "100\n",
        "Show the answer."
       ]
      ],
      "ask": [
       "what is a constructor",
       "build an object",
       "what is __init__ in C++"
      ]
     }
    ]
   },
   {
    "id": "memory",
    "title": "Who owns it?",
    "glyph": "unique_ptr<Robot>",
    "blurb": "Objects that clean up after themselves",
    "steps": [
     {
      "kind": "code",
      "title": "Watch them come and go",
      "id": "memory-1",
      "text": "Run it and follow the order. Then take away the inner `{ }` and see what changes.",
      "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nclass Robot {\npublic:\n    Robot(string n) : name(n) { cout << name << \" wakes up\" << endl; }\n    ~Robot() { cout << name << \" switches off\" << endl; }\nprivate:\n    string name;\n};\n\nint main() {\n    Robot a(\"Bolt\");\n    {\n        Robot b(\"Zip\");\n        cout << \"Zip's block ends here\" << endl;\n    }\n    cout << \"main ends here\" << endl;\n    return 0;\n}\n"
     },
     {
      "kind": "code",
      "title": "Hand it over",
      "id": "memory-2",
      "text": "This won't compile, because a `unique_ptr` has only one owner. Fix the line marked `HERE`, so the garage becomes the owner. It should print `Garage has Bolt`.",
      "code": "#include <iostream>\n#include <memory>\n#include <string>\nusing namespace std;\n\nstruct Robot {\n    string name;\n};\n\nint main() {\n    unique_ptr<Robot> mine = make_unique<Robot>();\n    mine->name = \"Bolt\";\n    unique_ptr<Robot> garage = mine;  // HERE\n    cout << \"Garage has \" << garage->name << endl;\n    return 0;\n}\n",
      "check": "need(lines.at(-1) === \"Garage has Bolt\", `I want Garage has Bolt. You printed: ${lines.at(-1)}`);\nneed(has(/\\bmove\\s*\\(\\s*mine\\s*\\)/) || has(/mine\\s*\\.\\s*release/), \"Keep both pointers, and hand the robot over from mine to garage.\");",
      "solution": "#include <iostream>\n#include <memory>\n#include <string>\nusing namespace std;\n\nstruct Robot {\n    string name;\n};\n\nint main() {\n    unique_ptr<Robot> mine = make_unique<Robot>();\n    mine->name = \"Bolt\";\n    unique_ptr<Robot> garage = move(mine);  // HERE\n    cout << \"Garage has \" << garage->name << endl;\n    return 0;\n}",
      "hints": [
       "`move(...)` hands something over."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: a safe motor",
      "id": "memory-3",
      "text": "Write a class `MotorGuard`. It gets a reference to a speed. When it's made, it sets that speed to 50. When it's destroyed, it sets it back to 0. So the motor always stops, however the block ends.\n\nA class can keep a reference: `int &speed;` in the private part, filled in by the constructor.",
      "code": "#include <iostream>\nusing namespace std;\n\nclass MotorGuard {\n\n};\n\nint main() {\n    int motor = 0;\n    // When your class is ready, take away the // signs below.\n    // {\n    //     MotorGuard guard(motor);\n    //     cout << \"running at \" << motor << endl;\n    // }\n    cout << \"after the block: \" << motor << endl;\n    return 0;\n}\n",
      "check": "const g = numbers(test(\"int m = 7; int in = 0; { MotorGuard z(m); in = m; } cout << endl << in << ' ' << m << endl;\").lines.at(-1));\nneed(g[0] === 50, `Inside the block the speed should be 50. I got ${g[0]}.`);\nneed(g[1] === 0, `After the block the speed should be back to 0. I got ${g[1]}.`);\nneed(/running at 50/.test(out) && /after the block: 0/.test(out), \"The class works. Now take away the // signs in main and run it.\");",
      "solution": "#include <iostream>\nusing namespace std;\n\nclass MotorGuard {\npublic:\n    MotorGuard(int &s) : speed(s) { speed = 50; }\n    ~MotorGuard() { speed = 0; }\nprivate:\n    int &speed;\n};\n\nint main() {\n    int motor = 0;\n    // When your class is ready, take away the // signs below.\n    {\n        MotorGuard guard(motor);\n        cout << \"running at \" << motor << endl;\n    }\n    cout << \"after the block: \" << motor << endl;\n    return 0;\n}",
      "hints": [
       "The constructor: `MotorGuard(int &s) : speed(s) { speed = 50; }`.",
       "The destructor is one line: `~MotorGuard() { speed = 0; }`."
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
     "code": "#include <iostream>\nusing namespace std;\n\nclass Light {\npublic:\n    Light() { cout << \"on \"; }\n    ~Light() { cout << \"off \"; }\n};\n\nint main() {\n    {\n        Light a;\n        cout << \"work \";\n    }\n    cout << \"end\" << endl;\n    return 0;\n}\n",
     "options": [
      "on work end off",
      "on work off end",
      "on off work end",
      "work end"
     ],
     "why": "a lives only inside its own `{ }`. When that block ends, its destructor runs, before `end` is printed.",
     "answer": 1
    },
    "learn": [
     {
      "kind": "learn",
      "title": "Objects that clean up",
      "text": "Your robot switches a motor on, does some work, and has to switch it off again. But halfway there's a `return`, and the motor is never switched off. It's easy to forget, and on a real robot it's dangerous. What if the motor switched **itself** off?\n\nEvery object lives inside the `{ }` where it was made. When that block ends, the object is destroyed. A **destructor** is a method that runs at exactly that moment. Its name is the class's name with a `~` in front: `~Light()`.\n\nIt runs whichever way you leave the block, even with a `return` in the middle.\n\n**When you'd use it:** Write one when something has to be **undone** at the end: switch off a motor, close a file, give back something you borrowed.\n\n**When not to bother:** Most classes don't need one. Numbers, strings and vectors clean up after themselves.",
      "walk": "#include <iostream>\nusing namespace std;\n\nclass Light {\npublic:\n    Light() { cout << \"on\" << endl; }\n    ~Light() { cout << \"off\" << endl; }\n};\n\nvoid blink() {\n    Light a;\n    cout << \"blinking\" << endl;\n}\n\nint main() {\n    blink();\n    cout << \"end\" << endl;\n    return 0;\n}",
      "short": "A destructor, `~Name()`, runs by itself when the object's `{ }` block ends. Put the cleaning up there.",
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
        "Start in main."
       ],
       [
        10,
        [
         [
          "in",
          "blink"
         ]
        ],
        "",
        "Jump into blink."
       ],
       [
        11,
        [
         [
          "in",
          "blink"
         ],
         [
          "a exists"
         ]
        ],
        "on\n",
        "Making a runs the constructor."
       ],
       [
        12,
        [
         [
          "in",
          "blink"
         ],
         [
          "a exists"
         ]
        ],
        "blinking\n",
        "Do the work."
       ],
       [
        13,
        [
         [
          "in",
          "blink"
         ]
        ],
        "off\n",
        "The block ends, so a is destroyed. The destructor runs by itself."
       ],
       [
        17,
        [
         [
          "in",
          "main"
         ]
        ],
        "end\n",
        "Back in main."
       ]
      ],
      "ask": [
       "destructor",
       "what does ~ do",
       "clean up"
      ]
     },
     {
      "kind": "learn",
      "title": "Pointers and owners",
      "text": "So far, every object disappears at the end of its block. But a function might make a monster for your game, and the monster should stay when the function is finished. And you want **different kinds** of monster in one list, which you'll do in the next topic. For both, you need a way to hold on to an object that lives somewhere else.\n\nA **pointer** holds an address: where something lives in memory. `int *p = &x;` means \"p knows where x lives\", and `*p` goes there. For an object, `p->say()` means \"follow p, then call say\".\n\nTo make an object that isn't tied to its block, ask for memory with `make_unique`:\n\n`auto bot = make_unique<Robot>(\"Bolt\");`\n\nThis gives you a `unique_ptr`. It's a pointer that **owns** the object. When the owner goes away, the object is destroyed too, so nothing is forgotten.\n\nThere can only be one owner. You can't copy a `unique_ptr`, but you can hand it over: `auto other = move(bot);`. After that, bot is empty.\n\nIn older code you'll see `new` and `delete`. It's the same idea, but you have to clean up yourself.\n\n**When you'd use it:** Use a `unique_ptr` when an object must live longer than its block, or when you only find out while the program runs which **kind** you need: a digger or a drone.\n\n**When not to bother:** Most of the time a normal object, `Robot bot(\"Bolt\");`, is all you need. For a list of the same kind of thing, use a vector.",
      "walk": "#include <iostream>\n#include <memory>\nusing namespace std;\n\nint main() {\n    unique_ptr<int> a = make_unique<int>(5);\n    *a = *a + 1;\n    unique_ptr<int> b = move(a);\n    if (a == nullptr) {\n        cout << \"a is empty\" << endl;\n    }\n    cout << *b << endl;\n    return 0;\n}",
      "short": "`auto p = make_unique<Type>(...)` makes an object with one owner. Use `->` to reach into it, and `move(p)` to hand it over.",
      "trace": [
       [
        6,
        [
         [
          "a owns a box with 5"
         ]
        ],
        "",
        "Ask for a box, and let a own it."
       ],
       [
        7,
        [
         [
          "a owns a box with 6"
         ]
        ],
        "",
        "*a opens the box."
       ],
       [
        8,
        [
         [
          "a is empty"
         ],
         [
          "b owns a box with 6"
         ]
        ],
        "",
        "Hand it over. Now b is the owner."
       ],
       [
        9,
        [
         [
          "a is empty"
         ],
         [
          "b owns a box with 6"
         ]
        ],
        "",
        "nullptr means \"points at nothing\"."
       ],
       [
        10,
        [
         [
          "a is empty"
         ],
         [
          "b owns a box with 6"
         ]
        ],
        "a is empty\n",
        "So this is printed."
       ],
       [
        12,
        [
         [
          "a is empty"
         ],
         [
          "b owns a box with 6"
         ]
        ],
        "6\n",
        "b has the box."
       ],
       [
        13,
        [],
        "",
        "main ends, b goes away, and the box is given back."
       ]
      ],
      "ask": [
       "unique_ptr",
       "use unique_ptr",
       "what is a null pointer",
       "what is a pointer",
       "unique_ptr",
       "what does -> do",
       "new and delete",
       "make_unique",
       "move"
      ]
     }
    ]
   },
   {
    "id": "family",
    "title": "Families of classes",
    "glyph": "class Digger : public Robot",
    "blurb": "Same orders, different behaviour",
    "steps": [
     {
      "kind": "code",
      "title": "A noisy zoo",
      "id": "family-1",
      "text": "Run it. Then add a class `Frog` that says `ribbit`, and put one in the list.\n\n`vector<unique_ptr<Animal>>` is a list of owners. Each one can point at a different kind of animal.",
      "code": "#include <iostream>\n#include <memory>\n#include <vector>\nusing namespace std;\n\nclass Animal {\npublic:\n    virtual void speak() { cout << \"...\" << endl; }\n    virtual ~Animal() = default;\n};\n\nclass Dog : public Animal {\npublic:\n    void speak() override { cout << \"woof\" << endl; }\n};\n\nint main() {\n    vector<unique_ptr<Animal>> zoo;\n    zoo.push_back(make_unique<Animal>());\n    zoo.push_back(make_unique<Dog>());\n    for (auto &a : zoo) {\n        a->speak();\n    }\n    return 0;\n}\n",
      "check": "need(test(\"Frog zz; Animal &q = zz; cout << endl; q.speak();\").lines.at(-1) === \"ribbit\", \"Make a class Frog that is an Animal. Its speak should say ribbit, even when it's called through an Animal &.\");\nneed(lines.includes(\"ribbit\"), \"Now put a Frog in the zoo.\");",
      "solution": "#include <iostream>\n#include <memory>\n#include <vector>\nusing namespace std;\n\nclass Animal {\npublic:\n    virtual void speak() { cout << \"...\" << endl; }\n    virtual ~Animal() = default;\n};\n\nclass Dog : public Animal {\npublic:\n    void speak() override { cout << \"woof\" << endl; }\n};\n\nclass Frog : public Animal {\npublic:\n    void speak() override { cout << \"ribbit\" << endl; }\n};\n\nint main() {\n    vector<unique_ptr<Animal>> zoo;\n    zoo.push_back(make_unique<Animal>());\n    zoo.push_back(make_unique<Dog>());\n    zoo.push_back(make_unique<Frog>());\n    for (auto &a : zoo) {\n        a->speak();\n    }\n    return 0;\n}",
      "hints": [
       "Copy Dog and change two things."
      ]
     },
     {
      "kind": "predict",
      "title": "Without virtual",
      "id": "family-2",
      "text": "One word is missing here. What does that change?",
      "code": "#include <iostream>\nusing namespace std;\n\nstruct Bot {\n    void act() { cout << \"roll \"; }\n};\nstruct Drone : Bot {\n    void act() { cout << \"fly \"; }\n};\n\nvoid go(Bot &b) {\n    b.act();\n}\n\nint main() {\n    Drone d;\n    d.act();\n    go(d);\n    cout << endl;\n    return 0;\n}\n",
      "options": [
       "fly fly",
       "fly roll",
       "roll roll",
       "Error"
      ],
      "why": "Without `virtual`, `go` only knows it has a Bot, so it uses Bot's version. If you write `override`, the compiler warns you when virtual is missing.",
      "answer": 1
     },
     {
      "kind": "code",
      "title": "One more shape",
      "id": "family-triangle",
      "text": "`Square` is done. Write `Triangle` in the same way. It's made with a base and a height, and its area is base * height / 2.\n\nThen take away the `//` signs in main.",
      "code": "#include <iostream>\n#include <memory>\n#include <vector>\nusing namespace std;\n\nclass Shape {\npublic:\n    virtual double area() const = 0;\n    virtual ~Shape() = default;\n};\n\nclass Square : public Shape {\npublic:\n    Square(double s) : side(s) {}\n    double area() const override { return side * side; }\nprivate:\n    double side;\n};\n\nint main() {\n    vector<unique_ptr<Shape>> shapes;\n    shapes.push_back(make_unique<Square>(3));\n    // shapes.push_back(make_unique<Triangle>(5, 4));\n    for (auto &s : shapes) {\n        cout << s->area() << endl;\n    }\n    return 0;\n}\n",
      "check": "const t = c => numbers(test(c).lines.at(-1))[0];\nlet g = t(\"Triangle a(5, 4); const Shape &s = a; cout << endl << s.area() << endl;\"); need(g === 10, `A Triangle(5, 4) has area 10. I got ${g}.`);\ng = t(\"Triangle a(3, 1); const Shape &s = a; cout << endl << s.area() << endl;\"); need(g === 1.5, `A Triangle(3, 1) has area 1.5. I got ${g}.`);\nneed(numbers(out).includes(10), \"It works. Now take away the // signs in main and run it.\");",
      "solution": "#include <iostream>\n#include <memory>\n#include <vector>\nusing namespace std;\n\nclass Shape {\npublic:\n    virtual double area() const = 0;\n    virtual ~Shape() = default;\n};\n\nclass Square : public Shape {\npublic:\n    Square(double s) : side(s) {}\n    double area() const override { return side * side; }\nprivate:\n    double side;\n};\n\nclass Triangle : public Shape {\npublic:\n    Triangle(double b, double h) : base(b), height(h) {}\n    double area() const override { return base * height / 2; }\nprivate:\n    double base;\n    double height;\n};\n\nint main() {\n    vector<unique_ptr<Shape>> shapes;\n    shapes.push_back(make_unique<Square>(3));\n    shapes.push_back(make_unique<Triangle>(5, 4));\n    for (auto &s : shapes) {\n        cout << s->area() << endl;\n    }\n    return 0;\n}",
      "hints": [
       "Copy Square and change its name. It needs two numbers now: `Triangle(double b, double h) : base(b), height(h) {}`."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: shapes",
      "id": "family-3",
      "text": "Write two children of `Shape`:\n\n- `Rect` is made with a width and a height. Its area is width * height\n- `Circle` is made with a radius. Its area is 3.14159 * radius * radius\n\nThen write `double total(const vector<unique_ptr<Shape>> &shapes)`, which adds up all the areas.",
      "code": "#include <iostream>\n#include <memory>\n#include <vector>\nusing namespace std;\n\nclass Shape {\npublic:\n    virtual double area() const = 0;\n    virtual ~Shape() = default;\n};\n\nint main() {\n    vector<unique_ptr<Shape>> shapes;\n    // shapes.push_back(make_unique<Rect>(3, 4));\n    // shapes.push_back(make_unique<Circle>(1));\n    // cout << total(shapes) << endl;\n    return 0;\n}\n",
      "check": "const t = c => numbers(test(c, {top: \"#include <memory>\\n#include <vector>\"}).lines.at(-1))[0];\nlet g = t(\"Rect a(3, 4); const Shape &s = a; cout << endl << s.area() << endl;\"); need(g === 12, `A Rect(3, 4) has area 12. I got ${g}.`);\ng = t(\"Circle a(2); const Shape &s = a; cout << endl << s.area() << endl;\"); need(Math.abs(g - 12.566) < 0.01, `A Circle(2) has area about 12.57. I got ${g}.`);\ng = t(\"std::vector<std::unique_ptr<Shape>> v; v.push_back(std::make_unique<Rect>(3, 4)); v.push_back(std::make_unique<Circle>(1)); v.push_back(std::make_unique<Rect>(1, 2)); cout << endl << total(v) << endl;\"); need(Math.abs(g - 17.1416) < 0.01, `Rect(3, 4), Circle(1) and Rect(1, 2) make about 17.14 together. I got ${g}.`);\nneed(Math.abs((numbers(out).at(-1) ?? 0) - 15.1416) < 0.01, \"It all works. Now take away the // signs in main and run it.\");",
      "solution": "#include <iostream>\n#include <memory>\n#include <vector>\nusing namespace std;\n\nclass Shape {\npublic:\n    virtual double area() const = 0;\n    virtual ~Shape() = default;\n};\n\nclass Rect : public Shape {\npublic:\n    Rect(double w, double h) : width(w), height(h) {}\n    double area() const override { return width * height; }\nprivate:\n    double width;\n    double height;\n};\n\nclass Circle : public Shape {\npublic:\n    Circle(double r) : radius(r) {}\n    double area() const override { return 3.14159 * radius * radius; }\nprivate:\n    double radius;\n};\n\ndouble total(const vector<unique_ptr<Shape>> &shapes) {\n    double sum = 0;\n    for (auto &s : shapes) {\n        sum += s->area();\n    }\n    return sum;\n}\n\nint main() {\n    vector<unique_ptr<Shape>> shapes;\n    shapes.push_back(make_unique<Rect>(3, 4));\n    shapes.push_back(make_unique<Circle>(1));\n    cout << total(shapes) << endl;\n    return 0;\n}",
      "hints": [
       "`class Rect : public Shape {` with a constructor, and `double area() const override { return w * h; }`.",
       "In `total`, loop with `for (auto &s : shapes)` and add `s->area()`."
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
     4
    ],
    "quick": {
     "kind": "quick",
     "title": "",
     "text": "",
     "code": "#include <iostream>\nusing namespace std;\n\nstruct Bot {\n    virtual void act() { cout << \"roll \"; }\n    virtual ~Bot() = default;\n};\nstruct Drone : Bot {\n    void act() override { cout << \"fly \"; }\n};\n\nint main() {\n    Bot a;\n    Drone b;\n    Bot &c = b;\n    a.act();\n    c.act();\n    cout << endl;\n    return 0;\n}\n",
     "options": [
      "roll roll",
      "roll fly",
      "fly fly",
      "Error"
     ],
     "why": "c is a Bot reference, but the real object is a Drone. Because `act` is virtual, the real object decides.",
     "answer": 1
    },
    "learn": [
     {
      "kind": "learn",
      "title": "A class that starts from another",
      "text": "You have a class for a digger and one for a drone. Both have a name, a battery and a way to charge, so you wrote all that twice. Now you find a mistake in charging, and you have to repair it twice.\n\nA digger **is** a robot, and so is a drone. So write the shared part once, in a class called Robot. Then build on it:\n\n`class Digger : public Robot { ... };`\n\nDigger now has everything Robot has, and you can add more. This is called **inheritance**, and it's like `class Digger(Robot):` in Python. Robot is the **parent** and Digger is the **child**.\n\nA child can't touch the parent's private data. It uses the parent's public methods, like everybody else.\n\n**When you'd use it:** Use it when you can say \"a digger **is a** robot\": a cat is an animal, a square is a shape.\n\n**When not to bother:** A robot **has a** battery, but it isn't one. Then just put a battery inside the robot. And if you only have one kind of robot, one class is enough.",
      "walk": "#include <iostream>\nusing namespace std;\n\nclass Robot {\npublic:\n    void drive() { cout << \"driving\" << endl; }\n};\n\nclass Digger : public Robot {\npublic:\n    void dig() { cout << \"digging\" << endl; }\n};\n\nint main() {\n    Digger d;\n    d.drive();\n    d.dig();\n    return 0;\n}",
      "short": "`class Digger : public Robot { };` gives Digger everything Robot has. Then add what's new.",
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
        "Start in main."
       ],
       [
        15,
        [
         [
          "in",
          "main"
         ],
         [
          "d is a Digger"
         ]
        ],
        "",
        "Make a digger."
       ],
       [
        6,
        [
         [
          "in",
          "drive"
         ]
        ],
        "driving\n",
        "Digger has no drive of its own, so it uses the one from Robot."
       ],
       [
        16,
        [
         [
          "in",
          "main"
         ],
         [
          "d is a Digger"
         ]
        ],
        "",
        "Back in main."
       ],
       [
        11,
        [
         [
          "in",
          "dig"
         ]
        ],
        "digging\n",
        "This one belongs to Digger."
       ],
       [
        17,
        [
         [
          "in",
          "main"
         ],
         [
          "d is a Digger"
         ]
        ],
        "",
        "A plain Robot couldn't do this."
       ]
      ],
      "ask": [
       "inheritance",
       "child class",
       "parent class"
      ]
     },
     {
      "kind": "learn",
      "title": "Same order, different work",
      "text": "You have diggers, drones and cleaners, and all of them should start work. You could ask each one what it is: `if` it's a digger, dig, `else if` it's a drone, fly. For every new robot, you'd have to find all those `if`s and add one more. It's better to say \"work!\" and let each robot do it **its own way**.\n\nPut `virtual` in front of the method in Robot, and `override` after it in Digger.\n\nNow a function that takes `Robot &r` works with every kind of robot, even kinds you haven't invented yet. When it calls `r.work()`, the real object decides what to do.\n\nIf you leave out `virtual`, `r.work()` always runs Robot's version, even when the real object is a Digger.\n\nTwo rules go with this. A class with virtual methods needs `virtual ~Robot() = default;`. And always pass it as a reference or pointer, because a plain copy would cut off the special parts.\n\n**When you'd use it:** Use it when many kinds of things get the **same order** and each one does it differently: the monsters in a game move, the shapes on a screen draw themselves.\n\n**When not to bother:** If all kinds do the same thing, leave `virtual` out. If there are only two cases and there will never be more, a simple `if` is fine.",
      "walk": "#include <iostream>\nusing namespace std;\n\nclass Robot {\npublic:\n    virtual void work() { cout << \"rolling\" << endl; }\n    virtual ~Robot() = default;\n};\n\nclass Digger : public Robot {\npublic:\n    void work() override { cout << \"digging\" << endl; }\n};\n\nvoid start(Robot &r) {\n    r.work();\n}\n\nint main() {\n    Robot a;\n    Digger b;\n    start(a);\n    start(b);\n    return 0;\n}",
      "short": "`class Digger : public Robot`. Use `virtual` in the parent and `override` in the child. Then a `Robot &` does the right thing for every kind.",
      "deeper": {
       "title": "How does it know which one to run?",
       "text": "Some objects carry a secret note.\n\nWhen a class has a `virtual` method, C++ makes a small table for that class: \"for work, run this function\". There's one table for Robot and another for Digger. Every object gets a hidden extra part, which says where the table of its **real** class is.\n\nSo `r.work()` does three small things: look in the object, go to its table, run the function it finds there. The function `start` never needs to know what `r` is.\n\nYou can see the hidden part. The program below asks for the size of two classes, in bytes. (A byte is a small piece of memory.) They hold the same `int`, but one of them has a virtual method.\n\n**What can go wrong:** not much, but it isn't free. The object gets bigger, and the extra looking takes a tiny bit of time. That's why C++ only does it when you write `virtual`. In Python and Java, methods work like this by themselves.\n\n**Find out:** add another virtual method to Digger. Does it get even bigger? Why not? (On most computers you'd see 16 for Digger, because addresses are bigger there.)\n\n**Look up next:** vtable.",
       "code": "#include <iostream>\nusing namespace std;\n\nclass Box {\npublic:\n    int power = 5;\n    void work() { cout << \"box\" << endl; }\n};\n\nclass Digger {\npublic:\n    int power = 5;\n    virtual void work() { cout << \"digging\" << endl; }\n    virtual ~Digger() = default;\n};\n\nint main() {\n    cout << \"Box: \" << sizeof(Box) << \" bytes\" << endl;\n    cout << \"Digger: \" << sizeof(Digger) << \" bytes\" << endl;\n    return 0;\n}\n"
      },
      "trace": [
       [
        20,
        [
         [
          "in",
          "main"
         ],
         [
          "a is a Robot"
         ]
        ],
        "",
        "Make a plain robot."
       ],
       [
        21,
        [
         [
          "in",
          "main"
         ],
         [
          "a is a Robot"
         ],
         [
          "b is a Digger"
         ]
        ],
        "",
        "Make a digger."
       ],
       [
        15,
        [
         [
          "in",
          "start"
         ],
         [
          "r (is a)",
          "a Robot"
         ]
        ],
        "",
        "start only knows that r is some kind of Robot."
       ],
       [
        6,
        [
         [
          "in",
          "work"
         ]
        ],
        "rolling\n",
        "The real object is a plain Robot, so its own work runs."
       ],
       [
        22,
        [
         [
          "in",
          "main"
         ],
         [
          "a is a Robot"
         ],
         [
          "b is a Digger"
         ]
        ],
        "",
        "Back in main."
       ],
       [
        15,
        [
         [
          "in",
          "start"
         ],
         [
          "r (is b)",
          "a Digger"
         ]
        ],
        "",
        "Same function, but now r is b."
       ],
       [
        12,
        [
         [
          "in",
          "work"
         ]
        ],
        "digging\n",
        "The real object is a Digger, so Digger's work runs."
       ],
       [
        23,
        [
         [
          "in",
          "main"
         ],
         [
          "a is a Robot"
         ],
         [
          "b is a Digger"
         ]
        ],
        "",
        "Done."
       ]
      ],
      "ask": [
       "what is a vtable",
       "how does virtual work inside",
       "what does virtual do",
       "override",
       "polymorphism"
      ]
     },
     {
      "kind": "learn",
      "title": "A plan with a hole in it",
      "text": "Your drawing program adds up the areas of all its shapes. What should the area of a plain `Shape` be? If you write 0, and someone forgets to write the area of a triangle, the total is wrong and nobody notices. It's better if C++ stops you as soon as you try to make a shape that has no area of its own.\n\nSo the parent can promise that every shape has an area, without writing the method:\n\n`virtual double area() const = 0;`\n\nThe `= 0` means \"there's nothing here, every child must write it\". A class with a hole like that is called **abstract**. You can't make a plain `Shape`, only its children.\n\nThe child writes the same line again, with a body: `double area() const override { ... }`. It has to match exactly, and that includes the `const`.\n\nA list of different shapes holds owners: `vector<unique_ptr<Shape>> shapes;`. Loop with `for (auto &s : shapes)` and use the arrow: `s->area()`.\n\n**When you'd use it:** Use it when every child must have a method, but there's no sensible answer for the parent: the area of a shape, the sound of an animal, the next move of a game player.\n\n**When not to bother:** If there's a good answer that fits most children, write a normal `virtual` method. Then only the special ones have to override it.",
      "walk": "#include <iostream>\nusing namespace std;\n\nclass Shape {\npublic:\n    virtual double area() const = 0;\n    virtual ~Shape() = default;\n};\n\nclass Square : public Shape {\npublic:\n    Square(double s) : side(s) {}\n    double area() const override { return side * side; }\nprivate:\n    double side;\n};\n\nvoid show(const Shape &s) {\n    cout << s.area() << endl;\n}\n\nint main() {\n    Square q(3);\n    show(q);\n    return 0;\n}",
      "short": "`virtual double area() const = 0;` is a promise. Each child keeps it with `double area() const override { ... }`.",
      "trace": [
       [
        22,
        [
         [
          "in",
          "main"
         ]
        ],
        "",
        "Start in main."
       ],
       [
        12,
        [
         [
          "in",
          "Square"
         ],
         [
          "s",
          "3"
         ]
        ],
        "",
        "The constructor fills side."
       ],
       [
        23,
        [
         [
          "in",
          "main"
         ],
         [
          "q's side",
          "3"
         ]
        ],
        "",
        "q is ready. Shape q; would not compile."
       ],
       [
        18,
        [
         [
          "in",
          "show"
         ]
        ],
        "",
        "show only knows that s is some kind of Shape."
       ],
       [
        13,
        [
         [
          "in",
          "area"
         ],
         [
          "side",
          "3"
         ],
         [
          "gives back",
          "9"
         ]
        ],
        "",
        "The real object is a Square, so Square's area runs."
       ],
       [
        19,
        [
         [
          "in",
          "show"
         ]
        ],
        "9\n",
        "Print it."
       ],
       [
        25,
        [
         [
          "in",
          "main"
         ],
         [
          "q's side",
          "3"
         ]
        ],
        "",
        "Done."
       ]
      ],
      "ask": [
       "what does = 0 mean",
       "abstract class",
       "pure virtual"
      ]
     }
    ]
   },
   {
    "id": "generic",
    "title": "Templates",
    "glyph": "template <typename T>",
    "blurb": "Write it once, use it for every type",
    "steps": [
     {
      "kind": "code",
      "title": "Print any list",
      "id": "generic-1",
      "text": "`show` only works for ints. Turn it into a template, so all three calls work. Then take away the `//` signs.",
      "code": "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\n\nvoid show(const vector<int> &list) {\n    for (int x : list) {\n        cout << x << \" \";\n    }\n    cout << endl;\n}\n\nint main() {\n    show(vector<int>{1, 2, 3});\n    // show(vector<string>{\"go\", \"stop\"});\n    // show(vector<double>{1.5, 2.5});\n    return 0;\n}\n",
      "check": "const t = c => test(`cout << endl; ${c}`, {top: \"#include <vector>\\n#include <string>\"}).lines.at(-1);\nneed(t('show(std::vector<std::string>{\"go\", \"stop\"});') === \"go stop\", \"show should work for a vector of strings.\");\nneed(t(\"show(std::vector<double>{1.5, 2.5});\") === \"1.5 2.5\", `show should work for doubles, and keep the decimals. I got ${t(\"show(std::vector<double>{1.5, 2.5});\")}.`);\nneed(lines.length === 3, \"Now take away the // signs, so all three lists are printed.\");",
      "solution": "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\n\ntemplate <typename T>\nvoid show(const vector<T> &list) {\n    for (T x : list) {\n        cout << x << \" \";\n    }\n    cout << endl;\n}\n\nint main() {\n    show(vector<int>{1, 2, 3});\n    show(vector<string>{\"go\", \"stop\"});\n    show(vector<double>{1.5, 2.5});\n    return 0;\n}",
      "hints": [
       "Write `template <typename T>` on the line above. Then change `int` to `T` in **two** places."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: a stack of anything",
      "id": "generic-2",
      "text": "A stack is a pile. You put things on top, and take them off the top. Write a class template `Stack` with:\n\n- `void push(T item)` puts something on top\n- `T pop()` takes the top thing off and gives it back\n- `int size() const` says how many there are\n\nUse a `vector<T>` inside. You can assume nobody pops an empty stack.",
      "code": "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\n\ntemplate <typename T>\nclass Stack {\npublic:\n\nprivate:\n\n};\n\nint main() {\n    // Stack<string> pile;\n    return 0;\n}\n",
      "check": "const t = c => test(`cout << endl; ${c}`, {top: \"#include <string>\"}).lines.at(-1);\nneed(t(\"Stack<int> s; s.push(1); s.push(2); s.push(3); int a = s.pop(); int b = s.pop(); cout << a << b << s.size() << endl;\") === \"321\", `After pushing 1, 2, 3 and popping twice I want 3, then 2, and size 1. I got ${t(\"Stack<int> s; s.push(1); s.push(2); s.push(3); int a = s.pop(); int b = s.pop(); cout << a << ' ' << b << ' ' << s.size() << endl;\")}`);\nneed(t('Stack<std::string> s; s.push(\"hi\"); s.push(\"yo\"); std::string a = s.pop(); cout << a << s.size() << endl;') === \"yo1\", \"It works for ints, but not for strings.\");\nneed(t(\"Stack<int> s; s.push(4); s.pop(); s.push(9); int a = s.pop(); cout << a << s.size() << endl;\") === \"90\", \"Pushing again after the stack is empty should work.\");",
      "solution": "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\n\ntemplate <typename T>\nclass Stack {\npublic:\n    void push(T item) { items.push_back(item); }\n    T pop() {\n        T top = items.back();\n        items.pop_back();\n        return top;\n    }\n    int size() const { return items.size(); }\nprivate:\n    vector<T> items;\n};\n\nint main() {\n    Stack<string> pile;\n    pile.push(\"plate\");\n    pile.push(\"cup\");\n    cout << pile.pop() << endl;\n    return 0;\n}",
      "hints": [
       "`pop` has three steps: remember `items.back()`, call `items.pop_back()`, then return what you remembered."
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
     "code": "#include <iostream>\nusing namespace std;\n\ntemplate <typename T>\nT twice(T x) {\n    return x + x;\n}\n\nint main() {\n    cout << twice(4) << \" \" << twice(string(\"ab\")) << endl;\n    return 0;\n}\n",
     "options": [
      "8 ab",
      "8 abab",
      "44 abab",
      "Error"
     ],
     "why": "T becomes int for the first call and string for the second. `+` adds ints and joins strings.",
     "answer": 1
    },
    "learn": [
     {
      "kind": "learn",
      "title": "A plan with a blank in it",
      "text": "Your function `biggest` works for ints. But it can't compare the times 9.2 and 9.8, because an int has no room for the .2 and the .8. So you make a second one for doubles, and a third one for strings. The code is the same every time. **Only the type** is different.\n\nWrite a **template** instead. It's a plan with a blank for the type:\n\n`template <typename T>` says \"T is a blank\".\n\nNow write the function with T where the type goes. When you call it, C++ looks at what you gave it, fills in the blank, and makes the right version for you.\n\nYou've been using templates all along. `vector<int>` is the vector template with int in the blank.\n\n**When you'd use it:** Use one when you're about to copy a function and change **only the type**: biggest of two, print a list, count how often something appears.\n\n**When not to bother:** If you only ever need ints, write `int`. It's shorter, and the error messages are easier to understand.",
      "walk": "#include <iostream>\nusing namespace std;\n\ntemplate <typename T>\nT bigger(T a, T b) {\n    if (a > b) return a;\n    return b;\n}\n\nint main() {\n    cout << bigger(3, 8) << endl;\n    cout << bigger(2.5, 1.5) << endl;\n    return 0;\n}",
      "short": "Put `template <typename T>` above a function or class, and use T as the type. C++ fills it in when you call it.",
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
        "Start in main."
       ],
       [
        5,
        [
         [
          "in",
          "bigger"
         ],
         [
          "T",
          "int"
         ],
         [
          "a",
          "3"
         ],
         [
          "b",
          "8"
         ]
        ],
        "",
        "Two ints, so T is int."
       ],
       [
        7,
        [
         [
          "in",
          "bigger"
         ],
         [
          "T",
          "int"
         ],
         [
          "a",
          "3"
         ],
         [
          "b",
          "8"
         ],
         [
          "gives back",
          "8"
         ]
        ],
        "",
        "3 is not more than 8, so give back b."
       ],
       [
        11,
        [
         [
          "in",
          "main"
         ]
        ],
        "8\n",
        "Show it."
       ],
       [
        5,
        [
         [
          "in",
          "bigger"
         ],
         [
          "T",
          "double"
         ],
         [
          "a",
          "2.5"
         ],
         [
          "b",
          "1.5"
         ]
        ],
        "",
        "Two doubles, so C++ made a second version."
       ],
       [
        6,
        [
         [
          "in",
          "bigger"
         ],
         [
          "T",
          "double"
         ],
         [
          "a",
          "2.5"
         ],
         [
          "b",
          "1.5"
         ],
         [
          "gives back",
          "2.5"
         ]
        ],
        "",
        "a is bigger."
       ],
       [
        12,
        [
         [
          "in",
          "main"
         ]
        ],
        "2.5\n",
        "Show it."
       ]
      ],
      "ask": [
       "what is a template",
       "function for any type"
      ]
     },
     {
      "kind": "learn",
      "title": "A class with a blank in it",
      "text": "You built a stack for the undo button of a drawing program, and it holds strings. Now your maze robot needs a stack too, but for numbers. Do you write the whole class again? No, a class can have a blank too. Put `template <typename T>` above it, and use T for the parts whose type can change.\n\nA function can work out T from what you give it. For a class you say it yourself, in pointy brackets: `Holder<int> a;` or `Holder<string> b;`. That looks familiar, because `vector<int>` works the same way.\n\nInside the class, T can go anywhere a type can go: for data, for inputs, for what comes back, and even in `vector<T>`.\n\n**When you'd use it:** Use it for classes that **hold** things and don't care what they are: a stack, a queue, a box with a lid. That's why `vector` and `map` are made this way.\n\n**When not to bother:** If the class is about one special thing, like a motor, there's no blank to fill.",
      "walk": "#include <iostream>\n#include <string>\nusing namespace std;\n\ntemplate <typename T>\nclass Holder {\npublic:\n    void put(T item) { thing = item; }\n    T get() const { return thing; }\nprivate:\n    T thing;\n};\n\nint main() {\n    Holder<int> a;\n    Holder<string> b;\n    a.put(7);\n    b.put(\"bolt\");\n    cout << a.get() << \" \" << b.get() << endl;\n    return 0;\n}",
      "short": "`template <typename T> class Holder { ... };`. Make one with `Holder<int> a;`.",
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
        "Start in main."
       ],
       [
        15,
        [
         [
          "in",
          "main"
         ],
         [
          "a holds an int"
         ]
        ],
        "",
        "Here T is int. Nothing is in it yet."
       ],
       [
        16,
        [
         [
          "in",
          "main"
         ],
         [
          "a holds an int"
         ],
         [
          "b",
          "\"\""
         ]
        ],
        "",
        "Here T is string. A string starts empty."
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
          "7"
         ],
         [
          "b",
          "\"\""
         ]
        ],
        "",
        "Put an int in."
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
          "7"
         ],
         [
          "b",
          "\"bolt\""
         ]
        ],
        "",
        "Put text in."
       ],
       [
        19,
        [
         [
          "in",
          "main"
         ],
         [
          "a",
          "7"
         ],
         [
          "b",
          "\"bolt\""
         ]
        ],
        "7 bolt\n",
        "Each one gives back its own type."
       ]
      ],
      "ask": [
       "template class",
       "class for any type"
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
    "id": "adventure",
    "title": "Text adventure",
    "glyph": "> go north",
    "blurb": "Build a world to explore",
    "steps": [
     {
      "kind": "code",
      "title": "Piece 1: rooms",
      "id": "adventure-1",
      "text": "A room has a description and doors. A door is a direction and the name of the room it leads to, so a `map<string, string>` is perfect.\n\nFinish `move_to`. If the room has that door, it changes `here` to the new room and gives back `true`. If not, it changes nothing and gives back `false`.",
      "code": "#include <iostream>\n#include <map>\n#include <string>\nusing namespace std;\n\nstruct Room {\n    string text;\n    map<string, string> doors;\n};\n\nmap<string, Room> world = {\n    {\"lab\", {\"A lab full of robots.\", {{\"north\", \"hall\"}}}},\n    {\"hall\", {\"A long, dark hall.\", {{\"south\", \"lab\"}, {\"east\", \"roof\"}}}},\n    {\"roof\", {\"You can see the whole town.\", {{\"west\", \"hall\"}}}},\n};\n\nbool move_to(string &here, string direction) {\n    return false;\n}\n\nint main() {\n    string here = \"lab\";\n    cout << world[here].text << endl;\n    if (move_to(here, \"north\")) {\n        cout << world[here].text << endl;\n    }\n    return 0;\n}\n",
      "check": "const t = (from, dir) => test(`string h = \"${from}\"; bool ok = move_to(h, \"${dir}\"); cout << endl << ok << \" \" << h << endl;`).lines.at(-1);\nfor (const [f, d, w, say] of [[\"lab\", \"north\", \"1 hall\", \"From the lab, north goes to the hall\"], [\"hall\", \"east\", \"1 roof\", \"From the hall, east goes to the roof\"], [\"lab\", \"east\", \"0 lab\", \"The lab has no door to the east, so you stay in the lab and get false\"], [\"roof\", \"up\", \"0 roof\", \"The roof has no door called up, so you stay and get false\"]]) need(t(f, d) === w, `${say}. I got ${t(f, d).startsWith(\"1\") ? \"true\" : \"false\"} and ${t(f, d).slice(2) || \"no room\"}.`);\nneed(/dark hall/.test(out), \"Then main should show the hall.\");",
      "solution": "#include <iostream>\n#include <map>\n#include <string>\nusing namespace std;\n\nstruct Room {\n    string text;\n    map<string, string> doors;\n};\n\nmap<string, Room> world = {\n    {\"lab\", {\"A lab full of robots.\", {{\"north\", \"hall\"}}}},\n    {\"hall\", {\"A long, dark hall.\", {{\"south\", \"lab\"}, {\"east\", \"roof\"}}}},\n    {\"roof\", {\"You can see the whole town.\", {{\"west\", \"hall\"}}}},\n};\n\nbool move_to(string &here, string direction) {\n    if (!world[here].doors.contains(direction)) {\n        return false;\n    }\n    here = world[here].doors[direction];\n    return true;\n}\n\nint main() {\n    string here = \"lab\";\n    cout << world[here].text << endl;\n    if (move_to(here, \"north\")) {\n        cout << world[here].text << endl;\n    }\n    return 0;\n}",
      "hints": [
       "The doors of this room are `world[here].doors`. Check with `.contains(direction)`.",
       "`here = world[here].doors[direction];`"
      ]
     },
     {
      "kind": "code",
      "title": "Piece 2: explore",
      "id": "adventure-2",
      "text": "Turn main into a game loop. Show the room, then ask for a word.\n\n- `quit` prints `Bye` and ends the game\n- any other word is a direction. If there's no door, print `You can't go that way`\n\nKeep the three rooms for now, starting in the lab. You can add your own afterwards.",
      "carry": true,
      "answers": [
       "north",
       "quit"
      ],
      "check": "let r = run(\"quit\"); need(/bye/i.test(r.lines.at(-1)), \"When I type quit, I want Bye at the end.\");\nneed(/lab full/.test(r.out), \"Show the first room before you ask.\");\nr = run(\"north\", \"east\", \"quit\"); need(/dark hall/.test(r.out) && /whole town/.test(r.out), \"I typed north and east from the lab, and didn't get to the roof.\");\nr = run(\"east\", \"quit\"); need(/can.?t go/i.test(r.out), \"I typed east in the lab, where there's no door, and wanted You can't go that way.\");\nr = run(\"north\", \"south\", \"north\", \"quit\"); need((r.out.match(/dark hall/g) || []).length >= 2, \"Show the room again each time I come back.\");",
      "solution": "#include <iostream>\n#include <map>\n#include <string>\nusing namespace std;\n\nstruct Room {\n    string text;\n    map<string, string> doors;\n};\n\nmap<string, Room> world = {\n    {\"lab\", {\"A lab full of robots.\", {{\"north\", \"hall\"}}}},\n    {\"hall\", {\"A long, dark hall.\", {{\"south\", \"lab\"}, {\"east\", \"roof\"}}}},\n    {\"roof\", {\"You can see the whole town.\", {{\"west\", \"hall\"}}}},\n};\n\nbool move_to(string &here, string direction) {\n    if (!world[here].doors.contains(direction)) {\n        return false;\n    }\n    here = world[here].doors[direction];\n    return true;\n}\n\nint main() {\n    string here = \"lab\";\n    while (true) {\n        cout << world[here].text << endl;\n        cout << \"> \";\n        string word;\n        cin >> word;\n        if (word == \"quit\") {\n            break;\n        }\n        if (!move_to(here, word)) {\n            cout << \"You can't go that way\" << endl;\n        }\n    }\n    cout << \"Bye\" << endl;\n    return 0;\n}",
      "hints": [
       "`while (true)`: show, ask, then decide. Use `break` for quit.",
       "`if (!move_to(here, word)) { cout << \"You can't go that way\" << endl; }`"
      ],
      "code": "#include <iostream>\n#include <map>\n#include <string>\nusing namespace std;\n\nstruct Room {\n    string text;\n    map<string, string> doors;\n};\n\nmap<string, Room> world = {\n    {\"lab\", {\"A lab full of robots.\", {{\"north\", \"hall\"}}}},\n    {\"hall\", {\"A long, dark hall.\", {{\"south\", \"lab\"}, {\"east\", \"roof\"}}}},\n    {\"roof\", {\"You can see the whole town.\", {{\"west\", \"hall\"}}}},\n};\n\nbool move_to(string &here, string direction) {\n    if (!world[here].doors.contains(direction)) {\n        return false;\n    }\n    here = world[here].doors[direction];\n    return true;\n}\n\nint main() {\n    string here = \"lab\";\n    cout << world[here].text << endl;\n    if (move_to(here, \"north\")) {\n        cout << world[here].text << endl;\n    }\n    return 0;\n}\n"
     },
     {
      "kind": "code",
      "title": "Piece 3: a way to win",
      "id": "adventure-3",
      "text": "Add things to find. Give `Room` a third part, `string item`, and put a `key` in the hall and nothing (`\"\"`) in the other rooms.\n\n- When there's an item, show `You see a key`\n- `take` picks it up, and it's gone from the room. Keep what you have in a `vector<string> bag`\n- If you reach the roof with the key, print `You win` and end the game",
      "carry": true,
      "answers": [
       "north",
       "take",
       "east"
      ],
      "check": "let r = run(\"north\", \"quit\"); need(/see a key/i.test(r.out), \"In the hall I want to read You see a key.\");\nr = run(\"north\", \"take\", \"south\", \"north\", \"quit\"); need((r.out.match(/see a key/gi) || []).length === 1, \"Once I've taken the key, it shouldn't be in the hall any more.\");\nr = run(\"north\", \"east\", \"quit\"); need(!/you win/i.test(r.out), \"I went to the roof without the key, and it said I won.\");\nr = run(\"north\", \"take\", \"east\"); need(/you win/i.test(r.out), \"I took the key to the roof, and I want You win.\");\nr = run(\"take\", \"quit\"); need(!r.error && /bye/i.test(r.out), \"Typing take in a room with nothing in it shouldn't break the game.\");",
      "solution": "#include <iostream>\n#include <map>\n#include <string>\n#include <vector>\nusing namespace std;\n\nstruct Room {\n    string text;\n    map<string, string> doors;\n    string item;\n};\n\nmap<string, Room> world = {\n    {\"lab\", {\"A lab full of robots.\", {{\"north\", \"hall\"}}, \"\"}},\n    {\"hall\", {\"A long, dark hall.\", {{\"south\", \"lab\"}, {\"east\", \"roof\"}}, \"key\"}},\n    {\"roof\", {\"You can see the whole town.\", {{\"west\", \"hall\"}}, \"\"}},\n};\n\nbool move_to(string &here, string direction) {\n    if (!world[here].doors.contains(direction)) {\n        return false;\n    }\n    here = world[here].doors[direction];\n    return true;\n}\n\nint main() {\n    string here = \"lab\";\n    vector<string> bag;\n    while (true) {\n        cout << world[here].text << endl;\n        if (here == \"roof\" && !bag.empty()) {\n            cout << \"You win\" << endl;\n            break;\n        }\n        if (world[here].item != \"\") {\n            cout << \"You see a \" << world[here].item << endl;\n        }\n        cout << \"> \";\n        string word;\n        cin >> word;\n        if (word == \"quit\") {\n            break;\n        }\n        if (word == \"take\") {\n            if (world[here].item != \"\") {\n                bag.push_back(world[here].item);\n                world[here].item = \"\";\n                cout << \"Taken\" << endl;\n            } else {\n                cout << \"Nothing here\" << endl;\n            }\n        } else if (!move_to(here, word)) {\n            cout << \"You can't go that way\" << endl;\n        }\n    }\n    cout << \"Bye\" << endl;\n    return 0;\n}",
      "hints": [
       "The room becomes `{\"hall\", {\"A long, dark hall.\", {{\"south\", \"lab\"}, {\"east\", \"roof\"}}, \"key\"}}`.",
       "For take: if `world[here].item` isn't `\"\"`, `push_back` it into the bag and set the room's item to `\"\"`.",
       "Check for winning right after you show the room. The bag has only one kind of thing in it, so `!bag.empty()` is enough."
      ],
      "code": "#include <iostream>\n#include <map>\n#include <string>\nusing namespace std;\n\nstruct Room {\n    string text;\n    map<string, string> doors;\n};\n\nmap<string, Room> world = {\n    {\"lab\", {\"A lab full of robots.\", {{\"north\", \"hall\"}}}},\n    {\"hall\", {\"A long, dark hall.\", {{\"south\", \"lab\"}, {\"east\", \"roof\"}}}},\n    {\"roof\", {\"You can see the whole town.\", {{\"west\", \"hall\"}}}},\n};\n\nbool move_to(string &here, string direction) {\n    if (!world[here].doors.contains(direction)) {\n        return false;\n    }\n    here = world[here].doors[direction];\n    return true;\n}\n\nint main() {\n    string here = \"lab\";\n    while (true) {\n        cout << world[here].text << endl;\n        cout << \"> \";\n        string word;\n        cin >> word;\n        if (word == \"quit\") {\n            break;\n        }\n        if (!move_to(here, word)) {\n            cout << \"You can't go that way\" << endl;\n        }\n    }\n    cout << \"Bye\" << endl;\n    return 0;\n}\n"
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
      "title": "A map of rooms",
      "text": "You could write an adventure with `if`s: if you're in the lab and type north, you go to the hall. With 3 rooms that works. With 30 rooms you'd get lost in your own code. It's better to keep the world as **data** and write one small piece of code that works for every room.\n\nGive every room a name, and put the rooms in a map: `map<string, Room> world`. The **key** is the room's name, and the **value** is a struct with everything about it.\n\nDoors are a map as well. The key is a direction, and the value is the name of the room behind it. So the world is a map with small maps inside.\n\nTake it step by step from the left: `world[\"lab\"].doors[\"north\"]` means \"go to the world, take the lab, take its doors, look up north\". The answer is the name of the next room.\n\nThe player isn't an object that moves. It's only a string called `here` with the name of a room. To move, change that string.\n\n**When you'd use it:** Use this for places with ways between them: rooms in a game, stations on a train line, web pages with links.\n\n**When not to bother:** If the world is a grid of equal squares, like a chessboard, row and column numbers are simpler.",
      "walk": "#include <iostream>\n#include <map>\n#include <string>\nusing namespace std;\n\nstruct Place {\n    map<string, string> doors;\n};\n\nint main() {\n    map<string, Place> town;\n    town[\"shop\"].doors[\"left\"] = \"park\";\n    string here = \"shop\";\n    if (town[here].doors.contains(\"left\")) {\n        here = town[here].doors[\"left\"];\n    }\n    cout << here << endl;\n    return 0;\n}",
      "short": "`world[here].doors[direction]` is the name of the next room. Check with `contains` first, because looking up a missing key makes it.",
      "trace": [
       [
        11,
        [
         [
          "town is empty"
         ]
        ],
        "",
        "A map from a name to a place."
       ],
       [
        12,
        [
         [
          "shop has left:park"
         ]
        ],
        "",
        "The shop has one door. Go left, and you're in the park."
       ],
       [
        13,
        [
         [
          "shop has left:park"
         ],
         [
          "here",
          "\"shop\""
         ]
        ],
        "",
        "The player is in the shop."
       ],
       [
        14,
        [
         [
          "shop has left:park"
         ],
         [
          "here",
          "\"shop\""
         ]
        ],
        "",
        "Does the shop have a door on the left? Yes."
       ],
       [
        15,
        [
         [
          "shop has left:park"
         ],
         [
          "here",
          "\"park\""
         ]
        ],
        "",
        "Look up where it goes. Moving is just changing here."
       ],
       [
        17,
        [
         [
          "shop has left:park"
         ],
         [
          "here",
          "\"park\""
         ]
        ],
        "park\n",
        "Show where we are."
       ]
      ],
      "ask": [
       "make a game",
       "text adventure",
       "rooms",
       "story game"
      ]
     }
    ]
   },
   {
    "id": "tictac",
    "title": "Noughts and crosses",
    "glyph": "X O X",
    "blurb": "A two-player game with a proper class",
    "steps": [
     {
      "kind": "code",
      "title": "Piece 1: the board",
      "id": "tictac-1",
      "text": "The board is a string of 9 characters, numbered 0 to 8 from the top left. Empty squares are dots.\n\nWrite two public methods:\n\n- `void show() const` prints 3 rows of 3\n- `bool put(int place, char who)` puts X or O there and gives back `true`. If the place is taken or not from 0 to 8, it changes nothing and gives back `false`",
      "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nclass Board {\npublic:\n    void show() const {\n\n    }\n    bool put(int place, char who) {\n        return false;\n    }\nprivate:\n    string squares = \".........\";\n};\n\nint main() {\n    Board b;\n    b.put(4, 'X');\n    b.put(0, 'O');\n    b.show();\n    return 0;\n}\n",
      "check": "const t = c => test(`Board q; cout << endl << \"ZZ\" << endl; ${c}`).lines;\nconst rows = l => l.slice(l.indexOf(\"ZZ\") + 1).map(x => x.replace(/[^XO.]/g, \"\")).filter(Boolean).join(\"/\");\nlet g = rows(t(\"q.show();\")); need(g === \".../.../...\", `An empty board should show 3 rows of 3 dots. I got ${g || \"nothing\"}`);\ng = rows(t(\"q.put(4, 'X'); q.put(2, 'O'); q.put(6, 'X'); q.show();\")); need(g === \"..O/.X./X..\", `X at 4, O at 2 and X at 6 should show ..O then .X. then X.. I got ${g}`);\ng = t(\"bool a = q.put(4, 'X'), b = q.put(4, 'O'), c = q.put(9, 'O'), d = q.put(-1, 'O'), e = q.put(8, 'O'); cout << a << b << c << d << e << endl;\").at(-1); need(g === \"10001\", `put should give true for a free place, and false for a taken one, for 9 and for -1. ${g[1] === \"1\" ? \"Your board lets someone take a square that's already taken.\" : \"Check places outside 0 to 8.\"}`);\nneed(rows(lines.length ? {slice: () => lines, indexOf: () => 0} : []) === \"O../.X./...\", \"Main should show O in the corner and X in the middle.\");",
      "solution": "#include <iostream>\n#include <string>\nusing namespace std;\n\nclass Board {\npublic:\n    void show() const {\n        for (int i = 0; i < 9; i++) {\n            cout << squares[i];\n            if (i % 3 == 2) {\n                cout << endl;\n            }\n        }\n    }\n    bool put(int place, char who) {\n        if (place < 0 || place > 8 || squares[place] != '.') {\n            return false;\n        }\n        squares[place] = who;\n        return true;\n    }\nprivate:\n    string squares = \".........\";\n};\n\nint main() {\n    Board b;\n    b.put(4, 'X');\n    b.put(0, 'O');\n    b.show();\n    return 0;\n}",
      "hints": [
       "In `show`, loop over 0 to 8. After places 2, 5 and 8, end the line: `if (i % 3 == 2)`.",
       "In `put`, check `place < 0 || place > 8` **before** you look at `squares[place]`."
      ]
     },
     {
      "kind": "code",
      "title": "Piece 2: who won?",
      "id": "tictac-2",
      "text": "Add `bool wins(char who) const`. It's true when that player has three in a row: across, down or diagonal.\n\nThere are only 8 lines. You can put them in a list: `int lines[8][3] = {{0, 1, 2}, {3, 4, 5}, ...};`. Then one loop checks them all.",
      "carry": true,
      "check": "const all = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];\nconst body8 = all.map(l => `{ Board q; ${l.map(p => `q.put(${p}, 'X');`).join(\" \")} cout << q.wins('X') << q.wins('O'); }`).join(\"\\n\");\nconst g = test(`cout << endl; ${body8} cout << endl;`).lines.at(-1);\nall.forEach((l, i) => { need(g[i * 2] === \"1\", `X has ${l.join(\", \")} but wins('X') says no.`); need(g[i * 2 + 1] === \"0\", `X has ${l.join(\", \")} and wins('O') says yes.`); });\nconst no = test(`cout << endl; { Board q; cout << q.wins('X'); q.put(0, 'X'); q.put(1, 'X'); q.put(2, 'O'); q.put(5, 'X'); q.put(8, 'X'); cout << q.wins('X'); } { Board q; q.put(2, 'X'); q.put(3, 'X'); q.put(4, 'X'); cout << q.wins('X'); } cout << endl;`).lines.at(-1);\nneed(no[0] === \"0\", \"On an empty board nobody has won.\"); need(no[1] === \"0\", \"X has 0, 1, 5 and 8. That's not three in a row.\"); need(no[2] === \"0\", \"X has 2, 3 and 4. They're next to each other in the string, but not in a row on the board.\");",
      "solution": "#include <iostream>\n#include <string>\nusing namespace std;\n\nclass Board {\npublic:\n    void show() const {\n        for (int i = 0; i < 9; i++) {\n            cout << squares[i];\n            if (i % 3 == 2) {\n                cout << endl;\n            }\n        }\n    }\n    bool put(int place, char who) {\n        if (place < 0 || place > 8 || squares[place] != '.') {\n            return false;\n        }\n        squares[place] = who;\n        return true;\n    }\n    bool wins(char who) const {\n        int lines[8][3] = {{0, 1, 2}, {3, 4, 5}, {6, 7, 8}, {0, 3, 6}, {1, 4, 7}, {2, 5, 8}, {0, 4, 8}, {2, 4, 6}};\n        for (auto &line : lines) {\n            if (squares[line[0]] == who && squares[line[1]] == who && squares[line[2]] == who) {\n                return true;\n            }\n        }\n        return false;\n    }\nprivate:\n    string squares = \".........\";\n};\n\nint main() {\n    Board b;\n    b.put(4, 'X');\n    b.put(0, 'O');\n    b.show();\n    return 0;\n}",
      "hints": [
       "For each line, check that all three squares are `who`. If one line has all three, return true. After the loop, return false."
      ],
      "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nclass Board {\npublic:\n    void show() const {\n        for (int i = 0; i < 9; i++) {\n            cout << squares[i];\n            if (i % 3 == 2) {\n                cout << endl;\n            }\n        }\n    }\n    bool put(int place, char who) {\n        if (place < 0 || place > 8 || squares[place] != '.') {\n            return false;\n        }\n        squares[place] = who;\n        return true;\n    }\nprivate:\n    string squares = \".........\";\n};\n\nint main() {\n    Board b;\n    b.put(4, 'X');\n    b.put(0, 'O');\n    b.show();\n    return 0;\n}\n"
     },
     {
      "kind": "code",
      "title": "Piece 3: play!",
      "id": "tictac-3",
      "text": "Write the game in main. X goes first. Show the board, ask for a place, and take turns.\n\n- If `put` says no, print `Try again`, and the **same** player goes again\n- When someone wins, show the board and print `X wins` or `O wins`\n- After 9 moves with no winner, print `Draw`",
      "carry": true,
      "answers": [
       "0",
       "3",
       "1",
       "4",
       "2"
      ],
      "check": "let r = run(0, 3, 1, 4, 2); need(/X wins/i.test(r.lines.at(-1)), `X played 0, 1, 2 and O played 3, 4. I want X wins at the end. I got: ${r.lines.at(-1)}`);\nr = run(0, 2, 1, 4, 8, 6); need(/O wins/i.test(r.lines.at(-1)), `O played 2, 4, 6. I want O wins at the end. I got: ${r.lines.at(-1)}`);\nr = run(0, 0, 3, 1, 4, 2); need(/try again/i.test(r.out) && /X wins/i.test(r.lines.at(-1)), \"When O picks a taken square, print Try again and let O go again.\");\nr = run(0, 1, 2, 4, 3, 5, 7, 6, 8); need(/draw/i.test(r.lines.at(-1)), `The board is full with no winner. I want Draw at the end. I got: ${r.lines.at(-1)}`);\nr = run(1, 0, 2, 3, 4, 5, 6, 8, 7); need(!/O wins/i.test(r.lines.at(-1)) && /X wins/i.test(r.lines.at(-1)), `X won with the ninth move. That's a win, not a draw. I got: ${r.lines.at(-1)}`);",
      "solution": "#include <iostream>\n#include <string>\nusing namespace std;\n\nclass Board {\npublic:\n    void show() const {\n        for (int i = 0; i < 9; i++) {\n            cout << squares[i];\n            if (i % 3 == 2) {\n                cout << endl;\n            }\n        }\n    }\n    bool put(int place, char who) {\n        if (place < 0 || place > 8 || squares[place] != '.') {\n            return false;\n        }\n        squares[place] = who;\n        return true;\n    }\n    bool wins(char who) const {\n        int lines[8][3] = {{0, 1, 2}, {3, 4, 5}, {6, 7, 8}, {0, 3, 6}, {1, 4, 7}, {2, 5, 8}, {0, 4, 8}, {2, 4, 6}};\n        for (auto &line : lines) {\n            if (squares[line[0]] == who && squares[line[1]] == who && squares[line[2]] == who) {\n                return true;\n            }\n        }\n        return false;\n    }\nprivate:\n    string squares = \".........\";\n};\n\nint main() {\n    Board b;\n    char who = 'X';\n    int moves = 0;\n    while (moves < 9) {\n        b.show();\n        int place;\n        cout << who << \" plays (0 to 8): \";\n        cin >> place;\n        if (!b.put(place, who)) {\n            cout << \"Try again\" << endl;\n            continue;\n        }\n        moves++;\n        if (b.wins(who)) {\n            b.show();\n            cout << who << \" wins\" << endl;\n            return 0;\n        }\n        who = (who == 'X') ? 'O' : 'X';\n    }\n    b.show();\n    cout << \"Draw\" << endl;\n    return 0;\n}",
      "hints": [
       "Keep `char who = 'X';` and `int moves = 0;`. Loop while `moves < 9`.",
       "Only after a move that worked: count it, check for a win, then change player. If it was `'X'`, make it `'O'`, and if not, make it `'X'`."
      ],
      "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nclass Board {\npublic:\n    void show() const {\n        for (int i = 0; i < 9; i++) {\n            cout << squares[i];\n            if (i % 3 == 2) {\n                cout << endl;\n            }\n        }\n    }\n    bool put(int place, char who) {\n        if (place < 0 || place > 8 || squares[place] != '.') {\n            return false;\n        }\n        squares[place] = who;\n        return true;\n    }\n    bool wins(char who) const {\n        int lines[8][3] = {{0, 1, 2}, {3, 4, 5}, {6, 7, 8}, {0, 3, 6}, {1, 4, 7}, {2, 5, 8}, {0, 4, 8}, {2, 4, 6}};\n        for (auto &line : lines) {\n            if (squares[line[0]] == who && squares[line[1]] == who && squares[line[2]] == who) {\n                return true;\n            }\n        }\n        return false;\n    }\nprivate:\n    string squares = \".........\";\n};\n\nint main() {\n    Board b;\n    b.put(4, 'X');\n    b.put(0, 'O');\n    b.show();\n    return 0;\n}\n"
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
      "title": "A board in a row",
      "text": "You need to remember 9 squares and check them for a winner. Nine variables called `top_left`, `top_middle` and so on would mean a very long list of `if`s, and no loop could help you.\n\nThe board looks like a square, but you can store it in one string of 9 characters. Number the squares from the top left:\n\n`0 1 2`\n`3 4 5`\n`6 7 8`\n\nAfter square 2, a new row begins. And after 5 and after 8. Those are the numbers where `i % 3 == 2`, because dividing them by 3 leaves 2.\n\nThree in a row is then just three numbers. The top row is 0, 1, 2. The left side is 0, 3, 6. One diagonal is 0, 4, 8. There are 8 lines like that, and they fit in a list of lists, so a loop can check them all: `int lines[8][3] = {{0, 1, 2}, {0, 3, 6}, ...};`. `lines[1]` is the second line, and `lines[1][2]` is the last number in it.\n\n**When you'd use it:** It's good for small boards and for pictures. Many programs keep a picture as one long row of dots and start a new line after each full width.\n\n**When not to bother:** If you often need \"the square above\" or \"row 5, column 2\", a list of rows is easier to think about.",
      "walk": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string s = \"X.OO\";\n    for (int i = 0; i < 4; i++) {\n        cout << s[i];\n        if (i % 2 == 1) {\n            cout << endl;\n        }\n    }\n    return 0;\n}",
      "short": "Print a line end when `i % 3 == 2`. A line on the board is three numbers, like 0, 4, 8.",
      "trace": [
       [
        6,
        [
         [
          "s",
          "\"X.OO\""
         ]
        ],
        "",
        "A tiny board, 2 squares wide."
       ],
       [
        7,
        [
         [
          "s",
          "\"X.OO\""
         ],
         [
          "i",
          "0"
         ]
        ],
        "",
        "Square 0."
       ],
       [
        8,
        [
         [
          "s",
          "\"X.OO\""
         ],
         [
          "i",
          "0"
         ]
        ],
        "",
        "Send X to the screen, with no new line yet."
       ],
       [
        9,
        [
         [
          "s",
          "\"X.OO\""
         ],
         [
          "i",
          "0"
         ]
        ],
        "",
        "0 % 2 is 0, so the row isn't full."
       ],
       [
        7,
        [
         [
          "s",
          "\"X.OO\""
         ],
         [
          "i",
          "1"
         ]
        ],
        "",
        "Square 1."
       ],
       [
        8,
        [
         [
          "s",
          "\"X.OO\""
         ],
         [
          "i",
          "1"
         ]
        ],
        "",
        "Send the dot."
       ],
       [
        9,
        [
         [
          "s",
          "\"X.OO\""
         ],
         [
          "i",
          "1"
         ]
        ],
        "",
        "1 % 2 is 1. The row is full."
       ],
       [
        10,
        [
         [
          "s",
          "\"X.OO\""
         ],
         [
          "i",
          "1"
         ]
        ],
        "X.\n",
        "End the line."
       ],
       [
        7,
        [
         [
          "s",
          "\"X.OO\""
         ],
         [
          "i",
          "2"
         ]
        ],
        "",
        "Square 2."
       ],
       [
        8,
        [
         [
          "s",
          "\"X.OO\""
         ],
         [
          "i",
          "2"
         ]
        ],
        "",
        "Send O."
       ],
       [
        9,
        [
         [
          "s",
          "\"X.OO\""
         ],
         [
          "i",
          "2"
         ]
        ],
        "",
        "2 % 2 is 0. Not full."
       ],
       [
        7,
        [
         [
          "s",
          "\"X.OO\""
         ],
         [
          "i",
          "3"
         ]
        ],
        "",
        "Square 3."
       ],
       [
        8,
        [
         [
          "s",
          "\"X.OO\""
         ],
         [
          "i",
          "3"
         ]
        ],
        "",
        "Send O."
       ],
       [
        9,
        [
         [
          "s",
          "\"X.OO\""
         ],
         [
          "i",
          "3"
         ]
        ],
        "",
        "3 % 2 is 1. Full."
       ],
       [
        10,
        [
         [
          "s",
          "\"X.OO\""
         ],
         [
          "i",
          "3"
         ]
        ],
        "OO\n",
        "End the line."
       ]
      ],
      "ask": [
       "noughts and crosses",
       "tic tac toe",
       "board",
       "grid",
       "check who won"
      ]
     }
    ]
   },
   {
    "id": "maze",
    "title": "Maze explorer",
    "glyph": "class Explorer",
    "blurb": "A robot that remembers where it has been",
    "steps": [
     {
      "kind": "code",
      "title": "Piece 1: know where you are",
      "id": "maze-1",
      "text": "Build a class around the robot. An `Explorer` has a `Robot` inside, and also remembers its own x and y. It starts at 0, 0 facing right. x goes up to the right, and y goes up **down** the screen.\n\n`step()` drives forward one square and updates x and y. Finish `step`, `left` and `right`.",
      "world": "#######\n#>....#\n#.....#\n#....G#\n#######",
      "code": "#include <iostream>\n#include \"robot.h\"\nusing namespace std;\n\nclass Explorer {\npublic:\n    int x = 0;\n    int y = 0;\n    void step() {\n        robot.forward(1);\n\n    }\n    void left() {\n        robot.left();\n\n    }\n    void right() {\n        robot.right();\n\n    }\n    bool clear() { return robot.distance() > 0; }\n    bool done() { return robot.at_goal(); }\nprivate:\n    Robot robot;\n    int dx = 1;  // which way one step goes\n    int dy = 0;\n};\n\nint main() {\n    Explorer e;\n    for (int i = 0; i < 4; i++) {\n        e.step();\n    }\n    e.right();\n    e.step();\n    e.step();\n    cout << e.x << \" \" << e.y << endl;\n    return 0;\n}\n",
      "check": "const w = \"#######\\n#.....#\\n#.....#\\n#..>..#\\n#.....#\\n#.....#\\n#######\";\nconst t = c => { const r = test(`Explorer q; ${c} cout << endl << q.x << \" \" << q.y << endl;`, {world: w}); return numbers(r.lines.at(-1)).join(\" \"); };\nfor (const [c, want, say] of [[\"q.step(); q.step();\", \"2 0\", \"two steps right\"], [\"q.left(); q.step();\", \"0 -1\", \"left and one step, so up the screen\"], [\"q.right(); q.step();\", \"0 1\", \"right and one step, so down the screen\"], [\"q.left(); q.left(); q.step();\", \"-1 0\", \"two lefts and a step\"], [\"q.right(); q.right(); q.right(); q.step(); q.right(); q.step();\", \"1 -1\", \"three rights, a step, a right and a step\"]]) need(t(c) === want, `After ${say}, I want x and y to be ${want}. I got ${t(c)}.`);\nneed(lines.at(-1) === \"4 2\", \"Main should end with 4 2.\");",
      "solution": "#include <iostream>\n#include \"robot.h\"\nusing namespace std;\n\nclass Explorer {\npublic:\n    int x = 0;\n    int y = 0;\n    void step() {\n        robot.forward(1);\n        x += dx;\n        y += dy;\n    }\n    void left() {\n        robot.left();\n        int old = dx;\n        dx = dy;\n        dy = -old;\n    }\n    void right() {\n        robot.right();\n        int old = dx;\n        dx = -dy;\n        dy = old;\n    }\n    bool clear() { return robot.distance() > 0; }\n    bool done() { return robot.at_goal(); }\nprivate:\n    Robot robot;\n    int dx = 1;  // which way one step goes\n    int dy = 0;\n};\n\nint main() {\n    Explorer e;\n    for (int i = 0; i < 4; i++) {\n        e.step();\n    }\n    e.right();\n    e.step();\n    e.step();\n    cout << e.x << \" \" << e.y << endl;\n    return 0;\n}",
      "hints": [
       "In `step`: `x += dx;` and `y += dy;`.",
       "Turning right: 1,0 becomes 0,1, then -1,0, then 0,-1. So the new dx is `-dy`, and the new dy is the **old** dx. You need a spare variable.",
       "Turning left is the other way round: the new dx is `dy`, and the new dy is minus the old dx."
      ]
     },
     {
      "kind": "code",
      "title": "Piece 2: search everywhere",
      "id": "maze-2",
      "text": "Now the clever part. This maze has loops, so the right-hand rule can go round in circles. Instead, **remember** every square you've been to in a `set`. A set is a list where nothing appears twice.\n\n`explore` tries all four directions from where it stands. If the way is clear and that square is new, it steps in, explores from there, and then comes back. Fill in the missing part.\n\nYour Explorer has two new helpers: `ahead()` tells you which square is in front, and `back()` reverses one step.",
      "world": "#########\n#>..#...#\n#.#...#.#\n#...#...#\n#.#.###.#\n#...#G..#\n#########",
      "code": "#include <iostream>\n#include <set>\n#include <utility>\n#include \"robot.h\"\nusing namespace std;\n\nclass Explorer {\npublic:\n    void step() { robot.forward(1); x += dx; y += dy; }\n    void back() { robot.back(1); x -= dx; y -= dy; }\n    void right() { robot.right(); int old = dx; dx = -dy; dy = old; }\n    bool clear() { return robot.distance() > 0; }\n    bool done() { return robot.at_goal(); }\n    pair<int, int> here() { return {x, y}; }\n    pair<int, int> ahead() { return {x + dx, y + dy}; }\nprivate:\n    Robot robot;\n    int x = 0, y = 0, dx = 1, dy = 0;\n};\n\n// Gives back true when the flag is found.\nbool explore(Explorer &e, set<pair<int, int>> &seen) {\n    seen.insert(e.here());\n    if (e.done()) {\n        return true;\n    }\n    for (int side = 0; side < 4; side++) {\n        // If the way is clear, and seen doesn't contain e.ahead():\n        //   step, explore from there, and return true if that found the flag.\n        //   If it didn't, go back.\n\n        e.right();\n    }\n    return false;\n}\n\nint main() {\n    Explorer e;\n    set<pair<int, int>> seen;\n    if (explore(e, seen)) {\n        cout << \"Found it after seeing \" << seen.size() << \" squares\" << endl;\n    } else {\n        cout << \"No way out\" << endl;\n    }\n    return 0;\n}\n",
      "check": "need(world.atGoal, \"Not at the flag yet.\");\nlet r = runWorld(\"#######\\n#>....#\\n#.###.#\\n#.#G#.#\\n#.#.#.#\\n#.....#\\n#######\"); need(!r.error && r.world.atGoal, `It solved this maze, but not my secret one. ${r.error?.help || \"\"}`);\nr = runWorld(\"######\\n#>..##\\n#.#.##\\n#...G#\\n######\"); need(!r.error && r.world.atGoal, \"It solved this maze, but not my small one with a loop.\");\nr = runWorld(\"#######\\n#>..#G#\\n#.#.###\\n#...#.#\\n#######\"); need(!r.error && /no way out/i.test(r.out) && r.world.atStart, \"When there's no way to the flag, it should look everywhere, come back to the start, and say No way out.\");",
      "solution": "#include <iostream>\n#include <set>\n#include <utility>\n#include \"robot.h\"\nusing namespace std;\n\nclass Explorer {\npublic:\n    void step() { robot.forward(1); x += dx; y += dy; }\n    void back() { robot.back(1); x -= dx; y -= dy; }\n    void right() { robot.right(); int old = dx; dx = -dy; dy = old; }\n    bool clear() { return robot.distance() > 0; }\n    bool done() { return robot.at_goal(); }\n    pair<int, int> here() { return {x, y}; }\n    pair<int, int> ahead() { return {x + dx, y + dy}; }\nprivate:\n    Robot robot;\n    int x = 0, y = 0, dx = 1, dy = 0;\n};\n\n// Gives back true when the flag is found.\nbool explore(Explorer &e, set<pair<int, int>> &seen) {\n    seen.insert(e.here());\n    if (e.done()) {\n        return true;\n    }\n    for (int side = 0; side < 4; side++) {\n        if (e.clear() && !seen.contains(e.ahead())) {\n            e.step();\n            if (explore(e, seen)) {\n                return true;\n            }\n            e.back();\n        }\n        e.right();\n    }\n    return false;\n}\n\nint main() {\n    Explorer e;\n    set<pair<int, int>> seen;\n    if (explore(e, seen)) {\n        cout << \"Found it after seeing \" << seen.size() << \" squares\" << endl;\n    } else {\n        cout << \"No way out\" << endl;\n    }\n    return 0;\n}",
      "hints": [
       "`if (e.clear() && !seen.contains(e.ahead())) {`",
       "Inside: `e.step();`, then `if (explore(e, seen)) { return true; }`, then `e.back();`.",
       "After `explore` comes back with false, the robot has turned right four times, so it faces the same way as before. That's why `back()` works."
      ]
     }
    ],
    "flow": [
     "L1",
     1,
     "L2",
     2
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "Which way am I facing?",
      "text": "The robot takes a step. Which square is it on now? That depends on the way it's facing. You could write four `if`s for every step, one for each direction. There's a trick that needs none.\n\nKeep the direction in two boxes: `dx` is how much x changes in one step, and `dy` is how much y changes. y goes **down** the screen.\n\n- Facing right: dx is 1, dy is 0\n- Facing down: dx is 0, dy is 1\n- Facing left: dx is -1, dy is 0\n- Facing up: dx is 0, dy is -1\n\nA step is then always the same: `x += dx;` and `y += dy;`.\n\nA turn to the right makes the new dx from the old dy, with the sign flipped, and the new dy from the old dx. Keep the old dx safe first, just like in a swap. A turn to the left flips the other one.\n\n**When you'd use it:** Use it for anything that moves on a grid and turns: a snake game, a robot that keeps its own map, a ball that bounces off a wall (just flip the sign of `dx`).\n\n**When not to bother:** If something can only go left and right, one box is enough.",
      "walk": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int x = 0, y = 0;\n    int dx = 1, dy = 0;\n    x += dx;\n    int old = dx;\n    dx = -dy;\n    dy = old;\n    y += dy;\n    cout << x << \" \" << y << endl;\n    return 0;\n}",
      "short": "Turn right: `old = dx; dx = -dy; dy = old;`. Turn left: `old = dx; dx = dy; dy = -old;`.",
      "trace": [
       [
        5,
        [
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
        "Start here."
       ],
       [
        6,
        [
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
        "Facing right."
       ],
       [
        7,
        [
         [
          "x",
          "1"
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
        "One step: x goes up by 1."
       ],
       [
        8,
        [
         [
          "x",
          "1"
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
         ],
         [
          "old",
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
          "1"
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
          "0"
         ],
         [
          "old",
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
          "1"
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
         ],
         [
          "old",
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
          "1"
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
          "old",
          "1"
         ]
        ],
        "",
        "One step: y goes up by 1, so one row lower."
       ],
       [
        12,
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
          "0"
         ],
         [
          "dy",
          "1"
         ],
         [
          "old",
          "1"
         ]
        ],
        "1 1\n",
        "Right one, down one."
       ]
      ],
      "ask": [
       "direction",
       "dx dy",
       "turn right"
      ]
     },
     {
      "kind": "learn",
      "title": "Remember where you've been",
      "text": "Some mazes have loops. If you don't remember where you were, you walk in circles forever. So the robot needs a list of the squares it has already visited.\n\nA `set` is a list where nothing appears twice. `seen.insert(5)` puts something in, and `seen.contains(5)` asks if it's there.\n\nA square has two numbers, x and y. A `pair<int, int>` holds two things as one: `{3, 1}`. So `set<pair<int, int>>` is a set of squares.\n\nNow you can search the whole maze with a function that calls itself. Stand on a square and mark it as seen. For each direction, if the way is clear and the next square is new, step there and **search from there** with the same function. If that finds nothing, step back and try the next direction.\n\n**When you'd use it:** Use a set when you only want to know \"have I seen this before?\": visited squares, names that are already taken, letters already guessed. The search works for anything with ways to go on, like finding the way out of a maze.\n\n**When not to bother:** If you want to know **how often** something came up, use a map. If the maze has no loops, following the right-hand wall is enough, and you need no memory.",
      "walk": "#include <iostream>\n#include <set>\n#include <utility>\nusing namespace std;\n\nint main() {\n    set<pair<int, int>> seen;\n    seen.insert({0, 0});\n    seen.insert({1, 0});\n    seen.insert({0, 0});\n    cout << seen.size() << endl;\n    if (!seen.contains({2, 0})) {\n        cout << \"new\" << endl;\n    }\n    return 0;\n}",
      "short": "`set<pair<int, int>> seen;` with `insert` and `contains`. Search: mark it, try each new direction, and come back if it leads nowhere.",
      "trace": [
       [
        7,
        [
         [
          "seen is empty"
         ]
        ],
        "",
        "No squares yet."
       ],
       [
        8,
        [
         [
          "seen has (0,0)"
         ]
        ],
        "",
        "We've been to the start."
       ],
       [
        9,
        [
         [
          "seen has (0,0) (1,0)"
         ]
        ],
        "",
        "And to the square on its right."
       ],
       [
        10,
        [
         [
          "seen has (0,0) (1,0)"
         ]
        ],
        "",
        "The start again. It's there already, so nothing changes."
       ],
       [
        11,
        [
         [
          "seen has (0,0) (1,0)"
         ]
        ],
        "2\n",
        "Only two squares."
       ],
       [
        12,
        [
         [
          "seen has (0,0) (1,0)"
         ]
        ],
        "",
        "Have we been to (2,0)? No."
       ],
       [
        13,
        [
         [
          "seen has (0,0) (1,0)"
         ]
        ],
        "new\n",
        "So it's worth a look."
       ]
      ],
      "ask": [
       "solve a maze",
       "set",
       "visited",
       "been here before",
       "find a way"
      ]
     }
    ]
   }
  ]
 }
];
(window.ASKS ??= {})["cpp"] = {
 "errors": [
  [
   "expected ';'",
   "hello",
   "The shape of a C++ program",
   "A semicolon ; is missing. It goes at the end of a statement, here or at the end of the line above."
  ],
  [
   "no member named '(\\w+)' in namespace 'std'",
   "hello",
   "The shape of a C++ program",
   "$1 comes from a library. Add its #include at the top, and check the spelling."
  ],
  [
   "did you mean 'std::(\\w+)'",
   "hello",
   "The shape of a C++ program",
   "$1 belongs to std. Put using namespace std; near the top, or write std::$1."
  ],
  [
   "undeclared (identifier|function) '(cout|cin|endl|string|vector|map)'",
   "hello",
   "The shape of a C++ program",
   "$2 comes from a library. Put its #include and using namespace std; at the top."
  ],
  [
   "undeclared (?:identifier|function) '(\\w+)'",
   "vars",
   "Types: what kind of box?",
   "C++ doesn't know the name $1. Say its type when you make it, like int, and check the spelling and which { } it's in."
  ],
  [
   "redefinition of",
   "vars",
   "Types: what kind of box?",
   "This is made twice. The type goes in front only the first time."
  ],
  [
   "no viable conversion",
   "vars",
   "Types: what kind of box?",
   "This kind of value doesn't fit in that kind of box. Look at the type on the left and the value on the right."
  ],
  [
   "unknown type name",
   "vars",
   "Types: what kind of box?",
   "C++ doesn't know this type. Check the spelling, and that the right #include is at the top."
  ],
  [
   "no matching (member )?function|too (few|many) arguments",
   "funcs",
   "Functions with types",
   "The function doesn't work with these values. Check how many there are, and their types."
  ],
  [
   "does not return a value|should return a value|should not return",
   "funcs",
   "Functions with types",
   "The type in front of the function says what it gives back. void means nothing. Any other type needs a return."
  ],
  [
   "is a private member",
   "classes",
   "Data and functions together",
   "This is private, so only the class's own functions can touch it. Use one of its public functions."
  ],
  [
   "abstract class|pure virtual",
   "family",
   "A plan with a hole in it",
   "This class still has a promise that nobody has kept. Write the missing function in the child class."
  ],
  [
   "marked 'override'",
   "family",
   "Same order, different work",
   "override says this replaces a function of the parent, but none matches. Check virtual, the name, the types and const."
  ],
  [
   "no matching constructor",
   "ctors",
   "The function that builds an object",
   "This object can't be made from those values. Check what its constructor asks for."
  ],
  [
   "(call to|use of) .*deleted",
   "memory",
   "Pointers and owners",
   "This can't be copied, because it has only one owner. Hand it over with move, or use a reference."
  ],
  [
   "is a pointer|is not a pointer|indirection requires",
   "memory",
   "Pointers and owners",
   "Use a dot for an object, and an arrow -> for a pointer to one."
  ],
  [
   "segmentation fault|null pointer|out of bounds|out_of_range",
   "vectors",
   "A list with one type",
   "The program used something that isn't there. Often a position is too big: counting starts at 0, so the last one is the size minus 1."
  ],
  [
   "stack overflow",
   "art",
   "A function that calls itself",
   "A function kept calling itself and never stopped. It needs an if that ends it."
  ],
  [
   "division by zero",
   "vars",
   "Types: what kind of box?",
   "Nothing can be divided by 0. Check for 0 with an if first."
  ],
  [
   "binary expression.*(ostream|istream)",
   "ask",
   "cin and strings",
   "Check the arrows: cout << sends out and cin >> reads in. Some types can't be printed directly."
  ],
  [
   "binary expression",
   "ask",
   "cin and strings",
   "This sign doesn't work between these two types. Text and numbers don't mix: to_string(n) turns a number into text."
  ],
  [
   "no member named '(\\w+)' in",
   "classes",
   "Data and functions together",
   "There's nothing called $1 in this. Check the spelling after the dot."
  ],
  [
   "assignment as a condition",
   "flow",
   "if and while in C++",
   "One = stores a value. To compare two things, use ==."
  ],
  [
   "undefined symbol: main",
   "hello",
   "The shape of a C++ program",
   "Every C++ program needs int main(). That's where it starts."
  ],
  [
   "never ends|went on and on",
   "flow",
   "if and while in C++",
   "The program kept running for a long time, so it was stopped. Something inside the loop has to change, so that its test can become false."
  ],
  [
   "bumped into|crashed into",
   "sense",
   "Look, decide, move",
   "The robot drove into something. Let it look before each step, with robot.distance() in the loop's test."
  ],
  [
   "expected '[)}\\]\"(]|expected expression|expected unqualified-id|terminating",
   "hello",
   "The shape of a C++ program",
   "Something is missing here. Look for a bracket, a brace or a quote without its partner, on that line or the one above it."
  ]
 ],
 "try": [
  "How do I print something?",
  "How do I make a list?",
  "What does & do?",
  "What is a class?"
 ],
 "unknown": [
  "hello",
  "The shape of a C++ program"
 ]
};
