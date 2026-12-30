// Made by build.py from packs/typescript/content. Edit those, not this.
(window.LESSONS ??= {})["typescript"] = [
 {
  "id": "types",
  "title": "Meet types",
  "blurb": "TypeScript is JavaScript with a helper that reads your code first. First do Variables, Text, Numbers, Decisions, For loops, Functions, Arrays and Drive in JavaScript.",
  "topics": [
   {
    "id": "why",
    "title": "Why TypeScript?",
    "glyph": "let power: number",
    "blurb": "Catch the mistake before the robot moves",
    "steps": [
     {
      "kind": "code",
      "title": "The helper",
      "id": "why-1",
      "text": "In JavaScript, a mix-up can hide until the robot does something strange. In TypeScript you say what **type** of thing goes where, after a colon. It checks the whole program **before** running any of it.\n\nRun it. Then change 40 to `\"40\"`, with quotes, and run it again.",
      "code": "let power: number = 40;\n\npower = power + 5;\nconsole.log(\"Power:\", power);\n"
     },
     {
      "kind": "predict",
      "title": "Before or during?",
      "id": "why-2",
      "text": "",
      "code": "console.log(\"Starting\");\nlet power: number = 40;\npower = \"fast\";\n",
      "options": [
       "Starting",
       "Starting fast",
       "40",
       "Error"
      ],
      "why": "The mistake is on line 3, but not even `Starting` is printed. TypeScript checks everything first, and only runs it if it all fits.",
      "answer": 3
     },
     {
      "kind": "code",
      "title": "Final challenge: find the bug",
      "id": "why-3",
      "text": "Someone's robot has a power of `\"505\"`. It should be 55. Read what TypeScript says and fix the program. Leave the types as they are.",
      "code": "const base: number = 50;\nconst extra: number = \"5\";\nconst power: number = base + extra;\n\nconsole.log(power);\n",
      "check": "need(get(\"power\") === 55, `power should be the number 55. Yours is ${show(get(\"power\"))}.`);\nneed((src.match(/:\\s*number/g) || []).length === 3, \"Keep all three marked as numbers.\");\nneed(!/=\\s*55/.test(src), \"Let the program add up 50 and 5.\");",
      "solution": "const base: number = 50;\nconst extra: number = 5;\nconst power: number = base + extra;\n\nconsole.log(power);",
      "hints": [
       "Which line does the message point to? What's wrong with the 5?"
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
      "title": "Labels on the boxes",
      "text": "In JavaScript, `\"40\" + 5` is `\"405\"`, and nobody warns you. You find out when the robot shoots across the room. In a long program, it can take hours to find the line where the text got in.\n\nTypeScript finds it before the robot moves. You put a label on the box: `let power: number`. The label comes after a colon, and it says what kind of thing belongs inside.\n\nBefore the program starts, TypeScript reads all of it and checks the labels. If something doesn't fit, it tells you the line, and nothing runs. If it all fits, the program runs just like JavaScript.\n\n**Use it for** long programs, programs you write with other people, and anything where a mistake costs something.\n\n**You don't need it** to try out an idea in ten lines. JavaScript is quicker for that.",
      "walk": "let power: number = 40;\npower = power + 5;\nconst name: string = \"Bolt\";\nconsole.log(name, power);",
      "short": "`let name: type = value;` The type says what may go in the box, and it's checked before the program runs.",
      "deeper": {
       "title": "Where do the types go when it runs?",
       "text": "They're gone! No browser and no iPad runs TypeScript as it is. First every label is rubbed out, and what's left is JavaScript.\n\nYou can see it. `String(add)` gives you the text of a function while the program is running. In the program below, you wrote `a: number`. Look for it in what gets printed.\n\nSo the types work like a careful friend who reads your program **before** it starts. Once it runs, the friend has gone home. Checking costs no time while the program runs, and that's the idea.\n\n**What can go wrong:** some things only arrive while the program runs, like a file, or an answer from the internet. No label can check those. The type `unknown` says exactly that: nobody knows yet. If you then say `as number`, TypeScript believes you, even when it isn't true. The last lines show that. (`JSON.parse` turns text from a file into a value. Here it gives the text \"40\", as if it came from a file.)\n\nThat's why careful programs check such things themselves, with `typeof`. That one is still there when it runs.\n\n**Find out:** take away `as number`. What does TypeScript say now? Then put it back, and write `if (typeof power === \"number\")` in front of `console.log` in the last line. What gets printed?\n\n**Look up next:** type erasure.",
       "code": "function add(a: number, b: number): number {\n  return a + b;\n}\nconsole.log(String(add));\n\nconst fromFile: unknown = JSON.parse('\"40\"');\nconst power = fromFile as number;\nconsole.log(add(power, 5));\n"
      },
      "trace": [
       [
        1,
        [
         [
          "power",
          "40"
         ]
        ],
        "",
        "A box called power, with the label number. 40 fits."
       ],
       [
        2,
        [
         [
          "power",
          "45"
         ]
        ],
        "",
        "A number plus a number is a number, so that fits too."
       ],
       [
        3,
        [
         [
          "power",
          "45"
         ],
         [
          "name",
          "\"Bolt\""
         ]
        ],
        "",
        "This box is for text. Its label is string."
       ],
       [
        4,
        [
         [
          "power",
          "45"
         ],
         [
          "name",
          "\"Bolt\""
         ]
        ],
        "Bolt 45\n",
        "Everything was checked, so it runs like JavaScript."
       ]
      ],
      "ask": [
       "where do the types go",
       "are types there when it runs",
       "type erasure",
       "what does : mean",
       "what does : string mean",
       "what does : number mean",
       "what is a type",
       "what is typescript",
       "why use typescript",
       "what does the colon do",
       "difference between javascript and typescript",
       "make a variable",
       "what is the point of typescript",
       "why do i need types",
       "when is typescript better than javascript"
      ]
     }
    ]
   },
   {
    "id": "basic",
    "title": "Everyday types",
    "glyph": "string, boolean",
    "blurb": "The four you'll use most",
    "steps": [
     {
      "kind": "code",
      "title": "Four types",
      "id": "basic-1",
      "text": "- `number` is any number, whole or not\n- `string` is text\n- `boolean` is `true` or `false`\n- `number[]` is a list of numbers\n\nRun it. Then add a `string[]` called `parts` and print it.",
      "code": "const name: string = \"Bolt\";\nconst wheels: number = 4;\nconst ready: boolean = true;\nconst readings: number[] = [12, 40, 33];\n\nconsole.log(name, wheels, ready, readings);\n"
     },
     {
      "kind": "code",
      "title": "Label them",
      "id": "basic-2",
      "text": "Replace every `any` with the right type. `any` means \"don't check this\", so it switches the helper off. People use it when they turn an old JavaScript program into TypeScript bit by bit. In a new program, it only hides mistakes.",
      "code": "const owner: any = \"Mira\";\nconst battery: any = 87.5;\nconst charging: any = false;\nconst route: any = [\"left\", \"right\", \"left\"];\n\nconsole.log(owner, battery, charging, route);\n",
      "check": "need(!usesAny(), \"At least one label still says any. Change it to the right type.\");\nneed(!/:\\s*(String|Number|Boolean)\\b/.test(src), \"Type names start with a small letter: string, number, boolean.\");\nfor (const [name, type] of [[\"owner\", \"string\"], [\"battery\", \"number\"], [\"charging\", \"boolean\"], [\"route\", \"string[]\"]])\n  need(!problems(src + `\\nconst kitTest1: ${type} = ${name};`).length && new RegExp(`${name}\\\\s*:`).test(src), `${name} should be marked ${type}.`);\nneed(lines.length === 1, \"Keep the line that prints them.\");",
      "solution": "const owner: string = \"Mira\";\nconst battery: number = 87.5;\nconst charging: boolean = false;\nconst route: string[] = [\"left\", \"right\", \"left\"];\n\nconsole.log(owner, battery, charging, route);",
      "hints": [
       "The list holds text, so it's `string` with `[]` after it."
      ]
     },
     {
      "kind": "predict",
      "title": "One bad item",
      "id": "basic-3",
      "text": "",
      "code": "const speeds: number[] = [10, 20];\nspeeds.push(30);\nconsole.log(speeds.length);\n",
      "options": [
       "2",
       "3",
       "30",
       "Error"
      ],
      "why": "30 is a number, so it fits. `speeds.push(\"30\")` would be an error.",
      "answer": 1
     },
     {
      "kind": "code",
      "title": "Final challenge: mend the program",
      "id": "basic-4",
      "text": "Every line that TypeScript complains about has a wrong **value** or a wrong **type**. Fix them so it prints:\n\n`Zip has 2 wheels`\n`[5, 10, 15]`",
      "code": "const bot: number = \"Zip\";\nconst wheels: string = 2;\nconst gaps: number[] = [5, 10, \"15\"];\n\nconsole.log(`${bot} has ${wheels} wheels`);\nconsole.log(gaps);\n",
      "check": "need(same(lines, [\"Zip has 2 wheels\", \"[5, 10, 15]\"]), \"Compare your two lines with the example.\");\nneed(!usesAny(), \"Fix it without any.\");\nneed(typeof get(\"wheels\") === \"number\", \"wheels should be a number.\");",
      "solution": "const bot: string = \"Zip\";\nconst wheels: number = 2;\nconst gaps: number[] = [5, 10, 15];\n\nconsole.log(`${bot} has ${wheels} wheels`);\nconsole.log(gaps);",
      "hints": [
       "TypeScript shows one mistake at a time. Fix it, run it, then read the next one."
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
     "code": "let count = 3;\ncount = \"three\";\nconsole.log(count);\n",
     "options": [
      "3",
      "three",
      "undefined",
      "Error"
     ],
     "why": "There's no `: number`, but TypeScript worked it out from the 3. After that, only numbers fit.",
     "answer": 3
    },
    "learn": [
     {
      "kind": "learn",
      "title": "The words for types",
      "text": "A label only helps if it says exactly what fits. If one piece of text gets into a list of speeds, the sum at the end is nonsense, so you want to say \"only numbers in here\".\n\nThere are three small types you'll use all the time. `number` is for numbers. `string` is for text, because it's a string of letters. `boolean` is for `true` or `false`. Put `[]` after a type and it means \"a list of those\". So `number[]` is a list of numbers.\n\n**You don't always need the label.** If you write `let count = 3`, TypeScript sees the 3 and works out that it's a number.\n\n**Do write it** when TypeScript can't see enough. With `const parts: string[] = [];` the list is still empty, so the label says what you're going to put in.",
      "walk": "const owner: string = \"Mira\";\nconst ready: boolean = true;\nconst speeds: number[] = [10, 20];\nspeeds.push(30);\nlet count = speeds.length;\nconsole.log(owner, ready, count);",
      "short": "`number`, `string`, `boolean`, and `number[]` for a list of numbers.",
      "trace": [
       [
        1,
        [
         [
          "owner",
          "\"Mira\""
         ]
        ],
        "",
        ""
       ],
       [
        2,
        [
         [
          "owner",
          "\"Mira\""
         ],
         [
          "ready",
          "true"
         ]
        ],
        "",
        ""
       ],
       [
        3,
        [
         [
          "owner",
          "\"Mira\""
         ],
         [
          "ready",
          "true"
         ],
         [
          "speeds",
          "[10, 20]"
         ]
        ],
        "",
        "A list where every item must be a number."
       ],
       [
        4,
        [
         [
          "owner",
          "\"Mira\""
         ],
         [
          "ready",
          "true"
         ],
         [
          "speeds",
          "[10, 20, 30]"
         ]
        ],
        "",
        "30 is a number, so it may join."
       ],
       [
        5,
        [
         [
          "owner",
          "\"Mira\""
         ],
         [
          "ready",
          "true"
         ],
         [
          "speeds",
          "[10, 20, 30]"
         ],
         [
          "count",
          "3"
         ]
        ],
        "",
        "No label here. TypeScript works out that it's a number."
       ],
       [
        6,
        [
         [
          "owner",
          "\"Mira\""
         ],
         [
          "ready",
          "true"
         ],
         [
          "speeds",
          "[10, 20, 30]"
         ],
         [
          "count",
          "3"
         ]
        ],
        "Mira true 3\n",
        ""
       ]
      ],
      "ask": [
       "what types are there",
       "list of numbers",
       "array of strings",
       "boolean",
       "text type",
       "number type",
       "string or number"
      ]
     }
    ]
   },
   {
    "id": "funcs",
    "title": "Typed functions",
    "glyph": "(n: number): number",
    "blurb": "Say what goes in and what comes out",
    "steps": [
     {
      "kind": "code",
      "title": "In and out",
      "id": "funcs-1",
      "text": "Each input gets a type. The type after the brackets is what comes back. `void` means nothing comes back.\n\nRun it. Then try `area(\"3\", 4)` and read the message.",
      "code": "function area(width: number, height: number): number {\n  return width * height;\n}\n\nfunction report(name: string, size: number): void {\n  console.log(`${name}: ${size}`);\n}\n\nreport(\"Floor\", area(3, 4));\n"
     },
     {
      "kind": "code",
      "title": "Add the types",
      "id": "funcs-2",
      "text": "TypeScript won't run this, because it doesn't know what the inputs are. Add types to both inputs, and say what comes back.",
      "code": "function label(name, power) {\n  return `${name} at ${power}%`;\n}\n\nconsole.log(label(\"left\", 40));\n",
      "check": "need(call(fn(\"label\"), \"arm\", 5) === \"arm at 5%\", 'label(\"arm\", 5) should return arm at 5%.');\nneed(problems(src + '\\nlabel(1, 2);').length > 0, \"name should only accept text.\");\nneed(problems(src + '\\nlabel(\"a\", \"b\");').length > 0, \"power should only accept a number.\");\nneed(/\\)\\s*:\\s*string\\b/.test(src), \"Say what comes back, after the brackets.\");",
      "solution": "function label(name: string, power: number): string {\n  return `${name} at ${power}%`;\n}\n\nconsole.log(label(\"left\", 40));",
      "hints": [
       "Inside the brackets: `name: string, power: number`.",
       "A template makes text, so what comes back is a `string`."
      ]
     },
     {
      "kind": "code",
      "title": "You don't have to give everything",
      "id": "funcs-3",
      "text": "An input can have a normal value to fall back on. With `times: number = 1`, people can leave it out and get 1.\n\nWrite `honk(times)` that returns `beep` that many times, with a space between. If nobody says how many, it's 1.\n\nBuild the text in a loop, starting from `\"\"` and adding `\"beep \"` each time. That leaves a space at the end. `text.trim()` gives the text without spaces at its two ends, so `\"beep beep \".trim()` is `\"beep beep\"`.",
      "code": "function honk(times: number): string {\n  return \"beep\";\n}\n\nconsole.log(honk(3));\n",
      "check": "need(!problems(src + \"\\nhonk();\").length, \"honk() with empty brackets should be allowed.\");\nconst f = fn(\"honk\");\nneed(call(f, 3) === \"beep beep beep\", `honk(3) should return beep beep beep. I got ${show(call(f, 3))}.`);\nneed(call(f, 5) === \"beep beep beep beep beep\", \"honk(5) should return beep five times.\");\nneed(call(f) === \"beep\", `honk() should return beep. I got ${show(call(f))}.`);\nneed(problems(src + '\\nhonk(\"2\");').length > 0, \"times should still only accept a number.\");",
      "solution": "function honk(times: number = 1): string {\n  let text = \"\";\n  for (let i = 0; i < times; i++) {\n    text += \"beep \";\n  }\n  return text.trim();\n}\n\nconsole.log(honk(3));",
      "hints": [
       "`function honk(times: number = 1): string {`",
       "The loop goes round `times` times: `i < times`. After it, `return text.trim();`"
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: speed",
      "id": "funcs-4",
      "text": "Write `speed(distance, seconds)`. Both are numbers, and it returns a number. If `seconds` is 0, the robot hasn't started yet, so return 0.\n\nThen write `show(name, value)`. It takes text and a number, prints `Bolt: 5 cm/s`, and returns nothing.",
      "code": "function speed() {\n}\n\nconsole.log(speed());\n",
      "check": "const a = fn(\"speed\"), b = fn(\"show\");\nneed(call(a, 9, 2) !== undefined, \"speed gives nothing back. Use return, not console.log.\");\nneed(call(a, 100, 20) === 5 && call(a, 9, 2) === 4.5, \"speed(100, 20) should return 5.\");\nneed(call(a, 10, 0) === 0, `speed(10, 0) should return 0. I got ${show(call(a, 10, 0))}.`);\nneed(shown(b, \"Bolt\", 5) === \"Bolt: 5 cm/s\", `show(\"Bolt\", 5) should print Bolt: 5 cm/s. I got ${shown(b, \"Bolt\", 5) || \"nothing\"}.`);\nneed(!usesAny() && problems(src + '\\nspeed(\"1\", 2);').length && problems(src + '\\nspeed(1, \"2\");').length, \"speed should only accept numbers.\");\nneed(problems(src + '\\nshow(1, 2);').length && problems(src + '\\nshow(\"a\", \"b\");').length, \"show should only accept text and then a number.\");\nneed(problems(src + '\\nconst kitTestV: number = show(\"a\", 1);').length, \"show should give nothing back. Its type is void.\");\nneed(!problems(src + '\\nconst kitTest2: number = speed(1, 2);').length, \"speed should say it returns a number.\");",
      "solution": "function speed(distance: number, seconds: number): number {\n  if (seconds === 0) {\n    return 0;\n  }\n  return distance / seconds;\n}\n\nfunction show(name: string, value: number): void {\n  console.log(`${name}: ${value} cm/s`);\n}\n\nshow(\"Bolt\", speed(100, 20));",
      "hints": [
       "`function speed(distance: number, seconds: number): number {`",
       "`show` gives nothing back, so its type is `void`."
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
     "code": "function double(n: number): number {\n  return n * 2;\n}\nconsole.log(double(\"4\"));\n",
     "options": [
      "8",
      "44",
      "undefined",
      "Error"
     ],
     "why": "`double` only takes a number, and `\"4\"` is text. In plain JavaScript this would run and hide the mix-up.",
     "answer": 3
    },
    "learn": [
     {
      "kind": "learn",
      "title": "What goes in, what comes out",
      "text": "Your friend wrote a function called `area`. Does it want numbers or text? Does it give the answer back or only print it? Without types you have to read all the code inside. With types, the first line tells you, and TypeScript checks every line that calls it.\n\nThink of a juice machine. The sign on the front says \"put fruit in here\", and the one at the bottom says \"juice comes out here\".\n\nA function in TypeScript has the same two signs. Each input has its type after a colon. The type after the brackets says what comes back. If nothing comes back, write `void`, which means \"empty\".\n\n**Write a type for every input** of a function like this. TypeScript can often work out what comes back by itself, but write it anyway: if you forget a `return`, it will tell you.",
      "walk": "function area(width: number, height: number): number {\n  return width * height;\n}\nfunction show(size: number): void {\n  console.log(\"Size:\", size);\n}\nconst floor = area(3, 4);\nshow(floor);",
      "short": "`function name(input: type): type { }` The first types go in, and the last one comes out. `void` means nothing comes back.",
      "trace": [
       [
        7,
        [],
        "",
        "Call area. 3 and 4 are both numbers, so they may go in."
       ],
       [
        2,
        [
         [
          "in",
          "area"
         ],
         [
          "width",
          "3"
         ],
         [
          "height",
          "4"
         ],
         [
          "gives back",
          "12"
         ]
        ],
        "",
        "The sign said a number comes out, and 12 is one."
       ],
       [
        7,
        [
         [
          "floor",
          "12"
         ]
        ],
        "",
        "TypeScript knows floor is a number, because area said so."
       ],
       [
        8,
        [
         [
          "floor",
          "12"
         ]
        ],
        "",
        "12 is a number, so show takes it."
       ],
       [
        5,
        [
         [
          "in",
          "show"
         ],
         [
          "size",
          "12"
         ]
        ],
        "Size: 12\n",
        "This one only prints. Nothing comes back."
       ]
      ],
      "ask": [
       "type of a function",
       "what does void mean",
       "return type",
       "make a function",
       "parameter types"
      ]
     },
     {
      "kind": "learn",
      "title": "An input you can leave out",
      "text": "You write a function called `pause`, and nearly everybody who calls it wants 5 seconds. Why should they all have to write the 5?\n\nAn input can have a normal value to fall back on, like a pizza that comes with cheese unless you ask for something else. Write it after the type: `seconds: number = 5`. If you give a number, it's used. If the brackets are empty, it's 5.\n\n**Use it:**\n\n- when one value is right most of the time, like a volume or a speed\n- when a function that's already used in 20 places gets a new input at the end. The old calls keep working\n\n**Don't use it** when there's no normal value. A function that sends a message can't guess who it's for.",
      "walk": "function pause(seconds: number = 5): string {\n  return `Waiting ${seconds} seconds`;\n}\nconsole.log(pause(2));\nconsole.log(pause());",
      "short": "`name: type = value` in the brackets means people can leave that input out.",
      "trace": [
       [
        4,
        [],
        "",
        "Call it with 2, so seconds is 2."
       ],
       [
        2,
        [
         [
          "in",
          "pause"
         ],
         [
          "seconds",
          "2"
         ],
         [
          "gives back",
          "\"Waiting 2 seconds\""
         ]
        ],
        "",
        ""
       ],
       [
        4,
        [],
        "Waiting 2 seconds\n",
        "Call it with 2, so seconds is 2."
       ],
       [
        5,
        [],
        "",
        "Empty brackets, so seconds is 5."
       ],
       [
        2,
        [
         [
          "in",
          "pause"
         ],
         [
          "seconds",
          "5"
         ],
         [
          "gives back",
          "\"Waiting 5 seconds\""
         ]
        ],
        "",
        ""
       ],
       [
        5,
        [],
        "Waiting 5 seconds\n",
        "Empty brackets, so seconds is 5."
       ]
      ],
      "ask": [
       "default value",
       "optional input"
      ]
     }
    ]
   },
   {
    "id": "union",
    "title": "One of these",
    "glyph": "\"left\"|\"right\"",
    "blurb": "Only allow the values that make sense",
    "steps": [
     {
      "kind": "code",
      "title": "Make your own type",
      "id": "union-1",
      "text": "`type` gives a name to a type. The `|` means **or**, so `Turn` below is one of two words and nothing else.\n\nRun it. Then misspell one of the words and see what happens.",
      "code": "type Turn = \"left\" | \"right\";\n\nfunction steer(way: Turn): void {\n  if (way === \"left\") {\n    robot.left();\n  } else {\n    robot.right();\n  }\n  robot.forward(2);\n}\n\nsteer(\"left\");\nsteer(\"right\");\nsteer(\"right\");\n"
     },
     {
      "kind": "code",
      "title": "Text or number",
      "id": "union-2",
      "text": "A type can also be `string | number`. `typeof length` tells you which one you have, as text: `\"string\"` or `\"number\"`. After you check, TypeScript knows too.\n\nFinish `toCm(length)`. A number is already in cm. Text is like `\"2 m\"`, which should give 200.\n\n`length.split(\" \")` cuts text at the spaces, so `length.split(\" \")[0]` is `\"2\"`.",
      "code": "function toCm(length: string | number): number {\n  if (typeof length === \"number\") {\n    return length;\n  }\n  return 0;\n}\n\nconsole.log(toCm(50), toCm(\"2 m\"));\n",
      "check": "const f = fn(\"toCm\");\nneed(call(f, 50) === 50, `toCm(50) should return 50. I got ${show(call(f, 50))}.`);\nfor (const [text, want] of [[\"2 m\", 200], [\"7 m\", 700]]) need(call(f, text) === want, `toCm(\"${text}\") should return ${want}. I got ${show(call(f, text))}.`);\nneed(call(f, \"15 m\") === 1500, 'toCm(\"15 m\") should return 1500.');\nneed(!usesAny(), \"Do it without any.\");",
      "solution": "function toCm(length: string | number): number {\n  if (typeof length === \"number\") {\n    return length;\n  }\n  return Number(length.split(\" \")[0]) * 100;\n}\n\nconsole.log(toCm(50), toCm(\"2 m\"));",
      "hints": [
       "After the `if`, you have text. Only the last `return` needs to change.",
       "Turn the part before the space into a number with `Number(...)`. How many cm are in a metre?"
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: traffic light",
      "id": "union-3",
      "text": "Make a type `Light` that is `\"red\"`, `\"green\"` or `\"yellow\"`. Write `next(light)` that returns the one that comes after: red, green, yellow, red.\n\nUse your type for the input **and** for what comes back. TypeScript wants a `return` that always runs, so after checking two colours, end with a plain `return` for the last one.",
      "code": "function next(light: string): string {\n  return \"green\";\n}\n\nconsole.log(next(\"red\"));\n",
      "check": "const f = fn(\"next\");\nfor (const [a, b] of [[\"red\", \"green\"], [\"green\", \"yellow\"], [\"yellow\", \"red\"]]) need(call(f, a) === b, `next(\"${a}\") should be ${b}, not ${show(call(f, a))}.`);\nneed(!problems(src + '\\nconst kitTest3: Light[] = [\"red\", \"green\", \"yellow\"];').length, \"I can't find a type called Light with all three colours in it.\");\nneed(problems(src + '\\nnext(\"blue\");').length > 0, 'next(\"blue\") should be an error. Use Light for the input.');\nneed(!problems(src + '\\nconst kitTest4: Light = next(\"red\");').length, \"Use Light for what comes back, too.\");",
      "solution": "type Light = \"red\" | \"green\" | \"yellow\";\n\nfunction next(light: Light): Light {\n  if (light === \"red\") {\n    return \"green\";\n  }\n  if (light === \"green\") {\n    return \"yellow\";\n  }\n  return \"red\";\n}\n\nconsole.log(next(\"red\"));",
      "hints": [
       "`type Light = \"red\" | \"green\" | \"yellow\";`",
       "Three ifs aren't enough for TypeScript. It wants a `return` that always runs. Use an `if` for red and one for green. Then only yellow is left, so end with `return \"red\";`."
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
     "code": "type Light = \"red\" | \"green\";\nlet light: Light = \"red\";\nlight = \"gren\";\nconsole.log(light);\n",
     "options": [
      "red",
      "green",
      "gren",
      "Error"
     ],
     "why": "`Light` can only be `\"red\"` or `\"green\"`. The spelling mistake is caught before the program starts.",
     "answer": 3
    },
    "learn": [
     {
      "kind": "learn",
      "title": "Only these will do",
      "text": "You write `turn(\"lefft\")`. That's perfectly good text, so the label `string` lets it through. The robot doesn't know the word, and drives into the wall.\n\n`string` allows too much here. A light switch can be on or off. It can't be \"banana\". With `|`, which means **or**, you can say exactly that.\n\n`type Light = \"on\" | \"off\";` makes a new type with only two allowed values. If you misspell one of them, TypeScript catches it before the program starts.\n\n**Use it for** a short list of choices: small, medium or large, or a game that is playing, paused or over.\n\n**Don't use it** when anything is allowed, like a person's name. Then `string` is right.",
      "walk": "type Light = \"on\" | \"off\";\nlet lamp: Light = \"off\";\nif (lamp === \"off\") {\n  lamp = \"on\";\n}\nconsole.log(\"The lamp is\", lamp);",
      "short": "`type Name = \"a\" | \"b\";` allows only those values.",
      "trace": [
       [
        2,
        [
         [
          "lamp",
          "\"off\""
         ]
        ],
        "",
        "\"off\" is one of the two, so it fits."
       ],
       [
        3,
        [
         [
          "lamp",
          "\"off\""
         ]
        ],
        "",
        "It's off, so go in."
       ],
       [
        4,
        [
         [
          "lamp",
          "\"on\""
         ]
        ],
        "",
        "\"on\" is allowed too. \"onn\" would be an error."
       ],
       [
        6,
        [
         [
          "lamp",
          "\"on\""
         ]
        ],
        "The lamp is on\n",
        ""
       ]
      ],
      "ask": [
       "only allow some words",
       "what does | do",
       "union type",
       "pick from a few choices",
       "type alias",
       "why is string not enough"
      ]
     },
     {
      "kind": "learn",
      "title": "Text or number?",
      "text": "People write a length as `50` or as `\"2 m\"`. If your function takes both, they don't have to change it first. But you can't multiply text, so the function has to know which one it got. The program below keeps it simple and takes text like `\"2\"`, for 2 metres. In the next step, you'll teach it `\"2 m\"`.\n\n`string | number` allows the two kinds. Then you have to look before you use it, like feeling a parcel before you open it.\n\n`typeof` tells you what's inside, as text: `\"string\"` or `\"number\"`. After you've checked with an `if`, TypeScript knows as well, and lets you use it that way.\n\n**Use it for** things that come from other people or other programs, where you can't choose.\n\n**Don't use it** if you can choose. With one type, you never have to check.",
      "walk": "function toCm(length: string | number): number {\n  if (typeof length === \"number\") {\n    return length;\n  }\n  return Number(length) * 100;\n}\nconst a = toCm(50);\nconst b = toCm(\"2\");\nconsole.log(a, b);",
      "short": "Check with `if (typeof x === \"number\")` before you use something that could be two types.",
      "trace": [
       [
        7,
        [],
        "",
        "Send in a number."
       ],
       [
        2,
        [
         [
          "in",
          "toCm"
         ],
         [
          "length",
          "50"
         ]
        ],
        "",
        "Is it a number? Yes."
       ],
       [
        3,
        [
         [
          "in",
          "toCm"
         ],
         [
          "length",
          "50"
         ],
         [
          "gives back",
          "50"
         ]
        ],
        "",
        "Then it's already in cm."
       ],
       [
        7,
        [
         [
          "a",
          "50"
         ]
        ],
        "",
        "Back with 50."
       ],
       [
        8,
        [
         [
          "a",
          "50"
         ]
        ],
        "",
        "Now send in text."
       ],
       [
        2,
        [
         [
          "in",
          "toCm"
         ],
         [
          "length",
          "\"2\""
         ]
        ],
        "",
        "Is it a number? No, so skip the if."
       ],
       [
        5,
        [
         [
          "in",
          "toCm"
         ],
         [
          "length",
          "\"2\""
         ],
         [
          "gives back",
          "200"
         ]
        ],
        "",
        "Only text can get this far. Turn it into a number first."
       ],
       [
        8,
        [
         [
          "a",
          "50"
         ],
         [
          "b",
          "200"
         ]
        ],
        "",
        "Back with 200."
       ],
       [
        9,
        [
         [
          "a",
          "50"
         ],
         [
          "b",
          "200"
         ]
        ],
        "50 200\n",
        ""
       ]
      ],
      "ask": [
       "what does typeof do",
       "two types",
       "check the type"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "shapes",
  "title": "Shapes of things",
  "blurb": "Describe your objects, and TypeScript makes sure they stay that way. You'll use Objects, List superpowers and Classes from JavaScript.",
  "topics": [
   {
    "id": "interfaces",
    "title": "Interfaces",
    "glyph": "interface Robot { }",
    "blurb": "A checklist for objects",
    "steps": [
     {
      "kind": "code",
      "title": "A checklist",
      "id": "interfaces-1",
      "text": "An **interface** lists what an object must have. If something is missing or misspelled, TypeScript tells you.\n\nRun it. Then take out `wheels` and see the message.",
      "code": "interface Robot {\n  name: string;\n  wheels: number;\n  battery: number;\n}\n\nconst bolt: Robot = { name: \"Bolt\", wheels: 4, battery: 80 };\n\nconsole.log(bolt.name, bolt.battery);\n"
     },
     {
      "kind": "code",
      "title": "Write the interface",
      "id": "interfaces-2",
      "text": "Write the missing interface `Sensor` so this program runs.",
      "code": "const front: Sensor = { name: \"front\", reading: 42, working: true };\nconst back: Sensor = { name: \"back\", reading: 7, working: false };\n\nconsole.log(front.name, front.reading);\nconsole.log(back.name, back.working);\n",
      "check": "need(/interface\\s+Sensor|type\\s+Sensor/.test(src), \"Make an interface called Sensor.\");\nneed(same(lines, [\"front 42\", \"back false\"]), \"Leave the rest of the program as it was.\");\nconst bad = v => problems(src + `\\nconst kitTest5: Sensor = ${v};`).length > 0;\nneed(bad('{ name: 1, reading: 1, working: true }'), \"name should be text.\");\nneed(bad('{ name: \"a\", reading: \"1\", working: true }'), \"reading should be a number.\");\nneed(bad('{ name: \"a\", reading: 1, working: \"yes\" }'), \"working should be true or false.\");\nneed(bad('{ name: \"a\", reading: 1 }'), \"All three should be needed.\");",
      "solution": "interface Sensor {\n  name: string;\n  reading: number;\n  working: boolean;\n}\n\nconst front: Sensor = { name: \"front\", reading: 42, working: true };\nconst back: Sensor = { name: \"back\", reading: 7, working: false };\n\nconsole.log(front.name, front.reading);\nconsole.log(back.name, back.working);",
      "hints": [
       "It goes at the top: `interface Sensor {` and then one line for each thing."
      ]
     },
     {
      "kind": "code",
      "title": "A list of them",
      "id": "interfaces-3",
      "text": "`Robot[]` is a list of robots. Write `tired(robots)` that returns the **names** of the ones with a battery under 20. Say what comes in and what goes out.",
      "code": "interface Robot {\n  name: string;\n  battery: number;\n}\n\nconst team: Robot[] = [\n  { name: \"Bolt\", battery: 80 },\n  { name: \"Zip\", battery: 12 },\n  { name: \"Moss\", battery: 5 },\n];\n\nfunction tired(robots) {\n  return [];\n}\n\nconsole.log(tired(team));\n",
      "check": "const f = fn(\"tired\"), team = [{name: \"A\", battery: 19}, {name: \"B\", battery: 20}, {name: \"C\", battery: 0}];\nneed(same(call(f, team), [\"A\", \"C\"]), `For batteries 19, 20 and 0 I want the first and third name. I got ${show(call(f, team))}.`);\nneed(!problems(src + \"\\nconst kitTest6: string[] = tired([]);\").length && !usesAny(), \"It should give back a string[].\");\nneed(problems(src + \"\\ntired([1]);\").length > 0, \"It should only accept a list of robots.\");",
      "solution": "interface Robot {\n  name: string;\n  battery: number;\n}\n\nconst team: Robot[] = [\n  { name: \"Bolt\", battery: 80 },\n  { name: \"Zip\", battery: 12 },\n  { name: \"Moss\", battery: 5 },\n];\n\nfunction tired(robots: Robot[]): string[] {\n  return robots.filter(r => r.battery < 20).map(r => r.name);\n}\n\nconsole.log(tired(team));",
      "hints": [
       "`function tired(robots: Robot[]): string[] {`",
       "`filter` the robots, then `map` each one to its name."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: a safe route",
      "id": "interfaces-4",
      "text": "A robot that follows a wrong step can hit something, so it's good to check the whole route before it moves. A route is a list of steps, and each step is an object.\n\n- Make an interface `Step` with `action`, which is `\"forward\"`, `\"left\"` or `\"right\"`, and `amount`, a number\n- Write `drive(route)` that does every step. For a turn, ignore the amount\n\nA fact can have a list of allowed values too, like `size: \"big\" | \"small\";`.\n\nThen get to the flag.",
      "world": "#######\n#>....#\n#####.#\n#####.#\n#####G#\n#######",
      "code": "function drive(route) {\n}\n\ndrive([\n  { action: \"forward\", amount: 4 },\n  { action: \"right\", amount: 0 },\n  { action: \"forward\", amount: 3 },\n]);\n",
      "check": "need(world.atGoal, \"Not at the flag yet.\");\nfn(\"drive\");\nneed(!usesAny(), \"Do it without any.\");\nneed(problems(src + '\\ndrive([{ action: \"jump\", amount: 1 }]);').length > 0, 'An action called \"jump\" should be an error.');\nneed(problems(src + '\\ndrive([{ action: \"left\", amount: \"1\" }]);').length > 0, \"amount should be a number.\");\nneed(!problems(src + '\\nconst kitTest7: Step = { action: \"left\", amount: 1 };').length, \"I can't find a type called Step.\");\nconst w = runWorld(\"####\\n#.G#\\n#^##\\n####\", 'drive([{ action: \"forward\", amount: 1 }, { action: \"right\", amount: 0 }, { action: \"forward\", amount: 1 }]);');\nneed(!w.error && w.world.atGoal, \"It works here, but not with another route.\");",
      "solution": "interface Step {\n  action: \"forward\" | \"left\" | \"right\";\n  amount: number;\n}\n\nfunction drive(route: Step[]): void {\n  for (const step of route) {\n    if (step.action === \"forward\") {\n      robot.forward(step.amount);\n    } else if (step.action === \"left\") {\n      robot.left();\n    } else {\n      robot.right();\n    }\n  }\n}\n\ndrive([\n  { action: \"forward\", amount: 4 },\n  { action: \"right\", amount: 0 },\n  { action: \"forward\", amount: 3 },\n]);",
      "hints": [
       "Inside the interface: `action: \"forward\" | \"left\" | \"right\";`",
       "`for (const step of route)` and then an if for each action."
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
     "code": "interface Bot { name: string; wheels: number; }\nconst b: Bot = { name: \"Zip\" };\nconsole.log(b.name);\n",
     "options": [
      "Zip",
      "undefined",
      "Zip undefined",
      "Error"
     ],
     "why": "`Bot` says there must be `wheels` too. It's missing, so the program never starts.",
     "answer": 3
    },
    "learn": [
     {
      "kind": "learn",
      "title": "A checklist for objects",
      "text": "Write `bolt.batery` in JavaScript, with one t missing, and nothing complains. You get `undefined`, and the robot never charges.\n\nWhen you pack for a trip, a checklist tells you what must be in the bag. An **interface** is a checklist for an object. It says which facts must be there, and what type each one is.\n\nIt doesn't make anything by itself. It's only the list. When you write `const bolt: Robot`, TypeScript checks the object against the list: is anything missing, misspelled, or the wrong type?\n\n**Use it for** objects that turn up in many places, like the players in a game or the parts in a shop. You write the list once, and it's checked everywhere.\n\n**You don't need it** for an object you make and use in the same few lines. TypeScript works out what's in it by itself.",
      "walk": "interface Robot {\n  name: string;\n  battery: number;\n}\nconst bolt: Robot = { name: \"Bolt\", battery: 80 };\nbolt.battery = 60;\nconst team: Robot[] = [bolt];\nconsole.log(team.length, bolt.battery);",
      "short": "`interface Name { fact: type; }` lists what an object must have.",
      "trace": [
       [
        5,
        [
         [
          "bolt",
          "{name: \"Bolt\", battery: 80}"
         ]
        ],
        "",
        "Start here. Lines 1 to 4 are only the checklist. This object has everything on it."
       ],
       [
        6,
        [
         [
          "bolt",
          "{name: \"Bolt\", battery: 60}"
         ]
        ],
        "",
        "60 is a number, so it may go in."
       ],
       [
        7,
        [
         [
          "bolt",
          "{name: \"Bolt\", battery: 60}"
         ],
         [
          "team",
          "[{name: \"Bolt\", battery: 60}]"
         ]
        ],
        "",
        "Robot[] is a list where every item passes the checklist."
       ],
       [
        8,
        [
         [
          "bolt",
          "{name: \"Bolt\", battery: 60}"
         ],
         [
          "team",
          "[{name: \"Bolt\", battery: 60}]"
         ]
        ],
        "1 60\n",
        ""
       ]
      ],
      "ask": [
       "what is an interface",
       "type for an object",
       "describe an object"
      ]
     }
    ]
   },
   {
    "id": "maybe",
    "title": "Maybe it's empty",
    "glyph": "name?: string",
    "blurb": "No more surprises from undefined",
    "steps": [
     {
      "kind": "code",
      "title": "Might be missing",
      "id": "maybe-1",
      "text": "A `?` in an interface means \"might not be there\". TypeScript then makes you check before you use it.\n\nRun it. Then take away the `if` and its braces, and read the message.",
      "code": "interface Robot {\n  name: string;\n  owner?: string;\n}\n\nfunction tag(robot: Robot): void {\n  console.log(robot.name);\n  if (robot.owner !== undefined) {\n    console.log(\"Belongs to\", robot.owner.toUpperCase());\n  }\n}\n\ntag({ name: \"Bolt\", owner: \"Mira\" });\ntag({ name: \"Zip\" });\n"
     },
     {
      "kind": "code",
      "title": "Not found",
      "id": "maybe-2",
      "text": "`find` gives the first match, or `undefined` if there isn't one. So TypeScript won't let you use it straight away.\n\nWrite `batteryOf(name)`. If there's no robot with that name, return -1.",
      "code": "const team = [\n  { name: \"Bolt\", battery: 80 },\n  { name: \"Zip\", battery: 12 },\n];\n\nfunction batteryOf(name: string): number {\n  const found = team.find(r => r.name === name);\n  return found.battery;\n}\n\nconsole.log(batteryOf(\"Zip\"));\nconsole.log(batteryOf(\"Nobody\"));\n",
      "check": "const f = fn(\"batteryOf\");\nneed(call(f, \"Zip\") === 12 && call(f, \"Bolt\") === 80, 'batteryOf(\"Zip\") should be 12.');\nneed(call(f, \"Nobody\") === -1, `batteryOf(\"Nobody\") should be -1. I got ${show(call(f, \"Nobody\"))}.`);\nneed(!(usesAny() || /found!/.test(src)), \"Use an if to check it.\");",
      "solution": "const team = [\n  { name: \"Bolt\", battery: 80 },\n  { name: \"Zip\", battery: 12 },\n];\n\nfunction batteryOf(name: string): number {\n  const found = team.find(r => r.name === name);\n  if (found === undefined) {\n    return -1;\n  }\n  return found.battery;\n}\n\nconsole.log(batteryOf(\"Zip\"));\nconsole.log(batteryOf(\"Nobody\"));",
      "hints": [
       "`if (found === undefined) {` and then return -1."
      ]
     },
     {
      "kind": "code",
      "title": "Final challenge: name tags",
      "id": "maybe-3",
      "text": "Make an interface `Pet` with a `name`, and a `nickname` that can be left out. Write `callIt(pet)` that returns the nickname if there is one, and the name if there isn't.",
      "code": "function callIt(pet) {\n  return pet.name;\n}\n\nconsole.log(callIt({ name: \"Sir Barks\", nickname: \"Barky\" }));\nconsole.log(callIt({ name: \"Tom\" }));\n",
      "check": "const f = fn(\"callIt\");\nneed(call(f, {name: \"Sir Barks\", nickname: \"Barky\"}) === \"Barky\", `With a nickname I want Barky. I got ${show(call(f, {name: \"Sir Barks\", nickname: \"Barky\"}))}.`);\nneed(call(f, {name: \"Tom\"}) === \"Tom\", `Without a nickname I want Tom. I got ${show(call(f, {name: \"Tom\"}))}.`);\nneed(!usesAny(), \"Do it without any.\");\nneed(!problems(src + '\\nconst kitTest8: Pet = { name: \"a\" };\\nconst kitTest9: string = callIt(kitTest8);').length, \"Pet should allow a missing nickname, and callIt should give back text.\");\nneed(problems(src + '\\ncallIt({ nickname: \"a\" });').length > 0, \"A Pet must always have a name.\");",
      "solution": "interface Pet {\n  name: string;\n  nickname?: string;\n}\n\nfunction callIt(pet: Pet): string {\n  if (pet.nickname !== undefined) {\n    return pet.nickname;\n  }\n  return pet.name;\n}\n\nconsole.log(callIt({ name: \"Sir Barks\", nickname: \"Barky\" }));\nconsole.log(callIt({ name: \"Tom\" }));",
      "hints": [
       "`nickname?: string;`"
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
     "code": "interface Bot { name: string; owner?: string; }\nconst b: Bot = { name: \"Zip\" };\nconsole.log(b.owner);\n",
     "options": [
      "Zip",
      "null",
      "undefined",
      "Error"
     ],
     "why": "The `?` says `owner` can be left out. Then it's `undefined`, and TypeScript knows that might happen.",
     "answer": 2
    },
    "learn": [
     {
      "kind": "learn",
      "title": "It might not be there",
      "text": "Not everybody in your contacts has a second phone number. If the checklist says they must, people make something up, like `\"none\"`, and one day your program tries to call \"none\".\n\nIt's better to say honestly that it may be missing. A `?` after a name in an interface means just that. Some books have a second title in small letters, for example, and some don't.\n\nIf it's missing, you get `undefined`, which means \"nothing here\". Many crashes happen when a program uses something that isn't there. So TypeScript makes you ask first, with an `if`, before you do things like count its letters.\n\n**Use it** only for facts that can really be missing.\n\n**Don't put it everywhere \"to be safe\".** Every `?` means one more `if` each time you use that fact.",
      "walk": "interface Book {\n  title: string;\n  subtitle?: string;\n}\nfunction show(book: Book): void {\n  console.log(book.title);\n  if (book.subtitle !== undefined) {\n    console.log(\"  or:\", book.subtitle);\n  }\n}\nshow({ title: \"Robots\" });\nshow({ title: \"Moss\", subtitle: \"Small and green\" });",
      "short": "`name?: type` means it may be missing. Check it's not `undefined` before you use it.",
      "trace": [
       [
        11,
        [],
        "",
        "This book has no subtitle. The question mark in line 3 allows that."
       ],
       [
        6,
        [
         [
          "in",
          "show"
         ],
         [
          "book",
          "{title: \"Robots\"}"
         ]
        ],
        "Robots\n",
        "Every book has a title, so there's no need to ask."
       ],
       [
        7,
        [
         [
          "in",
          "show"
         ],
         [
          "book",
          "{title: \"Robots\"}"
         ]
        ],
        "",
        "Is there a subtitle? No, so skip the braces."
       ],
       [
        12,
        [],
        "",
        "This book has both."
       ],
       [
        6,
        [
         [
          "in",
          "show"
         ],
         [
          "book",
          "{title: \"Moss\", subtitle: \"Small and green\"}"
         ]
        ],
        "Moss\n",
        "Every book has a title, so there's no need to ask."
       ],
       [
        7,
        [
         [
          "in",
          "show"
         ],
         [
          "book",
          "{title: \"Moss\", subtitle: \"Small and green\"}"
         ]
        ],
        "",
        "Is there a subtitle? Yes."
       ],
       [
        8,
        [
         [
          "in",
          "show"
         ],
         [
          "book",
          "{title: \"Moss\", subtitle: \"Small and green\"}"
         ]
        ],
        "  or: Small and green\n",
        "In here TypeScript knows it's really there."
       ]
      ],
      "ask": [
       "what does ? do",
       "what does ? mean",
       "what does ? mean after a name",
       "optional",
       "undefined",
       "might be missing",
       "possibly undefined",
       "why use a question mark"
      ]
     },
     {
      "kind": "learn",
      "title": "Finding one thing in a list",
      "text": "Which contact is called Mira? Which robot has the number 7? With a loop, that takes a box for the answer, a `for` and an `if`. `find` does it in one line.\n\nIt walks along a list and asks a question about each thing. It gives you the first one that gets a \"yes\", and then it stops looking.\n\nIf none of them does, it gives you `undefined`. TypeScript knows that can happen, so you have to check before you use what you found.\n\n**Use it** when you want one thing from a list of objects.\n\n**Use something else** if you want all the matches: that's `filter`. And for \"is this word in my list?\", `includes` is enough.",
      "walk": "interface Part {\n  name: string;\n  price: number;\n}\nconst shelf: Part[] = [\n  { name: \"wheel\", price: 12 },\n  { name: \"motor\", price: 30 },\n];\nconst found = shelf.find(p => p.name === \"motor\");\nif (found !== undefined) {\n  console.log(\"It costs\", found.price);\n}\nconst other = shelf.find(p => p.name === \"banana\");\nconsole.log(other);",
      "short": "`list.find(x => question)` gives the first match, or `undefined`.",
      "trace": [
       [
        5,
        [
         [
          "shelf",
          "[{name: \"wheel\", price: 12}, {name: \"motor\", price: 30}]"
         ]
        ],
        "",
        "A shelf with two parts."
       ],
       [
        9,
        [
         [
          "shelf",
          "[{name: \"wheel\", price: 12}, {name: \"motor\", price: 30}]"
         ],
         [
          "found",
          "{name: \"motor\", price: 30}"
         ]
        ],
        "",
        "Is the wheel called motor? No. Is the next one? Yes, take it."
       ],
       [
        10,
        [
         [
          "shelf",
          "[{name: \"wheel\", price: 12}, {name: \"motor\", price: 30}]"
         ],
         [
          "found",
          "{name: \"motor\", price: 30}"
         ]
        ],
        "",
        "Did we find something? Yes."
       ],
       [
        11,
        [
         [
          "shelf",
          "[{name: \"wheel\", price: 12}, {name: \"motor\", price: 30}]"
         ],
         [
          "found",
          "{name: \"motor\", price: 30}"
         ]
        ],
        "It costs 30\n",
        "So it's safe to ask for the price."
       ],
       [
        13,
        [
         [
          "shelf",
          "[{name: \"wheel\", price: 12}, {name: \"motor\", price: 30}]"
         ],
         [
          "found",
          "{name: \"motor\", price: 30}"
         ],
         [
          "other",
          "undefined"
         ]
        ],
        "",
        "Nothing on the shelf is called banana."
       ],
       [
        14,
        [
         [
          "shelf",
          "[{name: \"wheel\", price: 12}, {name: \"motor\", price: 30}]"
         ],
         [
          "found",
          "{name: \"motor\", price: 30}"
         ],
         [
          "other",
          "undefined"
         ]
        ],
        "undefined\n",
        "So you get undefined."
       ]
      ],
      "ask": [
       "find something in a list",
       "search a list",
       "what does find do"
      ]
     }
    ]
   },
   {
    "id": "classes",
    "title": "Typed classes",
    "glyph": "private power",
    "blurb": "Keep the insides safe",
    "steps": [
     {
      "kind": "code",
      "title": "Types in a class",
      "id": "classes-1",
      "text": "In TypeScript you list what each object will hold at the top of the class, with types.\n\n`private` means only code **inside** the class can touch it. `Math.min(100, power)` stops it going above 100, and `Math.max(-100, ...)` stops it going below -100. Run it. Then add `m.power = 500;` at the end and read the message.",
      "code": "class Motor {\n  name: string;\n  private power: number = 0;\n\n  constructor(name: string) {\n    this.name = name;\n  }\n\n  set(power: number): void {\n    this.power = Math.max(-100, Math.min(100, power));\n  }\n\n  status(): string {\n    return `${this.name}: ${this.power}`;\n  }\n}\n\nconst m = new Motor(\"left\");\nm.set(250);\nconsole.log(m.status());\n"
     },
     {
      "kind": "code",
      "title": "Final challenge: a safe battery",
      "id": "classes-2",
      "text": "Write a class `Battery`:\n\n- a **private** `level` that starts at 100\n- `use(amount)` takes some away, but never goes below 0\n- `left()` returns the level\n- `isEmpty()` returns true or false\n\nGive every input and every answer a type.",
      "code": "class Battery {\n  level: number = 100;\n}\n\nconst b = new Battery();\nconsole.log(b.level);\n",
      "check": "const b = call(fn(\"Battery\"));\nneed(call(method(b, \"left\")) === 100, \"A new battery should have 100 left.\");\nneed(call(method(b, \"isEmpty\")) === false, \"A new battery isn't empty, so isEmpty() should be false.\");\ncall(method(b, \"use\"), 30);\nneed(call(method(b, \"left\")) === 70, `After use(30), left() should be 70. I got ${show(call(method(b, \"left\")))}.`);\ncall(method(b, \"use\"), 500);\nneed(call(method(b, \"left\")) === 0, \"After using far too much, left() should be 0.\");\nneed(call(method(b, \"isEmpty\")) === true, \"Now isEmpty() should be true.\");\nneed(problems(src + \"\\nnew Battery().level = 5;\").length > 0, \"Make level private.\");\nneed(problems(src + '\\nnew Battery().use(\"5\");').length > 0 && !usesAny(), \"use should only accept a number.\");\nneed(!problems(src + \"\\nconst kitTestA: number = new Battery().left();\\nconst kitTestB: boolean = new Battery().isEmpty();\").length, \"left() should give a number and isEmpty() should give a boolean.\");",
      "solution": "class Battery {\n  private level: number = 100;\n\n  use(amount: number): void {\n    this.level = Math.max(0, this.level - amount);\n  }\n\n  left(): number {\n    return this.level;\n  }\n\n  isEmpty(): boolean {\n    return this.level === 0;\n  }\n}\n\nconst b = new Battery();\nb.use(30);\nconsole.log(b.left(), b.isEmpty());",
      "hints": [
       "`private level: number = 100;`",
       "`Math.max(0, this.level - amount)` never goes below 0."
      ]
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
      "title": "Hands off the insides",
      "text": "In a long program, a motor suddenly has a power of 5000. Which line did that? If every line may change it, you have to check them all.\n\nA washing machine has buttons on the front. You use the buttons, and you don't reach in and pull on the motor. In a class, `private` works the same way. It locks away the things that only the class's own code may change. Everybody else has to use the methods, which are the buttons. Now only a few lines can change the power, and those lines can check it first.\n\n**Use it for** anything with a rule: a battery that can't go below 0, or money that can't be spent twice.\n\n**You don't need it** for a fact that anybody may change to anything, like a robot's nickname.",
      "walk": "class Motor {\n  private power: number = 0;\n  set(value: number): void {\n    this.power = Math.min(100, value);\n  }\n  read(): number {\n    return this.power;\n  }\n}\nconst m = new Motor();\nm.set(250);\nconsole.log(m.read());",
      "short": "`private` means only code inside the class can use it. Others go through the methods.",
      "trace": [
       [
        10,
        [],
        "",
        "Build a motor."
       ],
       [
        2,
        [
         [
          "in",
          "constructor"
         ],
         [
          "this",
          "Motor {power: 0}"
         ]
        ],
        "",
        "Its power starts at 0."
       ],
       [
        10,
        [
         [
          "m",
          "Motor {power: 0}"
         ]
        ],
        "",
        "The new motor is ready."
       ],
       [
        11,
        [
         [
          "m",
          "Motor {power: 0}"
         ]
        ],
        "",
        "Press the \"set\" button with 250."
       ],
       [
        4,
        [
         [
          "in",
          "set"
         ],
         [
          "value",
          "250"
         ],
         [
          "this",
          "Motor {power: 100}"
         ]
        ],
        "",
        "The method keeps the power at 100 or below."
       ],
       [
        11,
        [
         [
          "m",
          "Motor {power: 100}"
         ]
        ],
        "",
        "So the motor is safe. m.power = 250 would be an error, because power is private."
       ],
       [
        12,
        [
         [
          "m",
          "Motor {power: 100}"
         ]
        ],
        "",
        "Press the \"read\" button."
       ],
       [
        7,
        [
         [
          "in",
          "read"
         ],
         [
          "this",
          "Motor {power: 100}"
         ],
         [
          "gives back",
          "100"
         ]
        ],
        "",
        "Hand the power back."
       ],
       [
        12,
        [
         [
          "m",
          "Motor {power: 100}"
         ]
        ],
        "100\n",
        "It shows 100."
       ]
      ],
      "ask": [
       "what does private mean",
       "class",
       "public",
       "constructor",
       "secret variable in a class"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "projects",
  "title": "Projects",
  "blurb": "Build something whole, one piece at a time. Each piece starts with the code from the last one. You'll also need Input and While loops from JavaScript.",
  "topics": [
   {
    "id": "shop",
    "title": "Robot shop",
    "glyph": "Budget: 50",
    "blurb": "A shop that can't be fooled",
    "steps": [
     {
      "kind": "code",
      "title": "Piece 1: the shelf",
      "id": "shop-1",
      "text": "Make an interface `Part` with a `name` (text), a `price` (number) and `inStock` (true or false). Then make a list `shelf` of type `Part[]` with at least 3 parts, and print each one like `wheel costs 12`, with nothing after it.",
      "code": "interface Part {\n  name: string;\n}\n\nconst shelf: Part[] = [];\n",
      "check": "const shelf = get(\"shelf\");\nneed(Array.isArray(shelf) && shelf.length >= 3, \"Put at least 3 parts in shelf.\");\nneed(!problems(src + '\\nconst kitTest1: Part = { name: \"a\", price: 1, inStock: true };').length, \"Part needs a name, a price and inStock, and nothing else.\");\nneed(problems(src + '\\nconst kitTest2: Part = { name: \"a\", price: \"1\", inStock: true };').length > 0, \"price should be a number.\");\nfor (const p of shelf) need(lines.includes(`${p.name} costs ${p.price}`), `I can't see the line: ${p.name} costs ${p.price}`);",
      "solution": "interface Part {\n  name: string;\n  price: number;\n  inStock: boolean;\n}\n\nconst shelf: Part[] = [\n  { name: \"wheel\", price: 12, inStock: true },\n  { name: \"motor\", price: 30, inStock: true },\n  { name: \"laser\", price: 99, inStock: false },\n];\n\nfor (const part of shelf) {\n  console.log(`${part.name} costs ${part.price}`);\n}",
      "hints": [
       "`{ name: \"wheel\", price: 12, inStock: true },`",
       "`for (const part of shelf)` goes through them all."
      ]
     },
     {
      "kind": "code",
      "title": "Piece 2: can I have it?",
      "id": "shop-2",
      "text": "Write `buy(name, money)` that returns one of these four words:\n\n- `\"no such part\"` if it isn't on the shelf\n- `\"sold out\"` if it isn't in stock\n- `\"too expensive\"` if it costs more than the money\n- `\"yours\"` if all is well\n\nMake a type `Answer` for the four, and use it for what comes back.",
      "carry": true,
      "check": "const f = fn(\"buy\"), shelf = get(\"shelf\");\nconst ask = (n, m, want) => need(call(f, n, m) === want, `buy(\"${n}\", ${m}) should be ${want}. I got ${show(call(f, n, m))}.`);\nask(\"banana\", 999, \"no such part\");\nfor (const p of shelf) {\n  if (!p.inStock) { ask(p.name, 9999, \"sold out\"); continue; }\n  ask(p.name, p.price, \"yours\");\n  ask(p.name, p.price - 1, \"too expensive\");\n}\nneed(shelf.some(p => p.inStock) && shelf.some(p => !p.inStock), \"Have at least one part in stock and one sold out, so you can test both.\");\nneed(!problems(src + '\\nconst kitTest3: Answer[] = [\"no such part\", \"sold out\", \"too expensive\", \"yours\"];\\nconst kitTest4: Answer = buy(\"a\", 1);').length, \"Make a type called Answer with exactly those four, and use it for what comes back.\");\nneed(problems(src + '\\nconst kitTest5: Answer = \"maybe\";').length > 0, \"Answer should only allow the four words.\");",
      "solution": "interface Part {\n  name: string;\n  price: number;\n  inStock: boolean;\n}\n\ntype Answer = \"no such part\" | \"sold out\" | \"too expensive\" | \"yours\";\n\nconst shelf: Part[] = [\n  { name: \"wheel\", price: 12, inStock: true },\n  { name: \"motor\", price: 30, inStock: true },\n  { name: \"laser\", price: 99, inStock: false },\n];\n\nfunction buy(name: string, money: number): Answer {\n  const part = shelf.find(p => p.name === name);\n  if (part === undefined) {\n    return \"no such part\";\n  }\n  if (!part.inStock) {\n    return \"sold out\";\n  }\n  if (part.price > money) {\n    return \"too expensive\";\n  }\n  return \"yours\";\n}\n\nfor (const part of shelf) {\n  console.log(`${part.name} costs ${part.price}`);\n}\nconsole.log(buy(\"motor\", 50));",
      "hints": [
       "Use `shelf.find(p => p.name === name)` and check for `undefined` first.",
       "Go through the list in order. Each `if` returns straight away."
      ],
      "code": "interface Part {\n  name: string;\n  price: number;\n  inStock: boolean;\n}\n\nconst shelf: Part[] = [\n  { name: \"wheel\", price: 12, inStock: true },\n  { name: \"motor\", price: 30, inStock: true },\n  { name: \"laser\", price: 99, inStock: false },\n];\n\nfor (const part of shelf) {\n  console.log(`${part.name} costs ${part.price}`);\n}\n"
     },
     {
      "kind": "code",
      "title": "Piece 3: open the shop",
      "id": "shop-3",
      "text": "Start with 50 coins. Keep asking `What would you like? ` until the customer types `stop`.\n\nAfter each try, print the answer. When it's `\"yours\"`, take the price off the money. At the end, print what's left, like `You have 8 left`.\n\nYour shelf needs a `wheel` for 12 and a `motor` for 30, both in stock.",
      "carry": true,
      "check": "let r = run(\"wheel\", \"motor\", \"wheel\", \"stop\");\nneed(r.lines[r.lines.length - 1].endsWith(\"You have 8 left\"), `I bought a wheel and a motor, tried another wheel, and said stop. 50 - 12 - 30 is 8. I got: ${r.lines[r.lines.length - 1]}`);\nneed(r.out.includes(\"too expensive\"), \"With 8 coins left, a wheel should be too expensive.\");\nr = run(\"banana\", \"stop\");\nneed(r.out.includes(\"no such part\") && r.lines[r.lines.length - 1].endsWith(\"You have 50 left\"), \"I asked for a banana and then said stop. I want no such part, and 50 left.\");",
      "solution": "interface Part {\n  name: string;\n  price: number;\n  inStock: boolean;\n}\n\ntype Answer = \"no such part\" | \"sold out\" | \"too expensive\" | \"yours\";\n\nconst shelf: Part[] = [\n  { name: \"wheel\", price: 12, inStock: true },\n  { name: \"motor\", price: 30, inStock: true },\n  { name: \"laser\", price: 99, inStock: false },\n];\n\nfunction buy(name: string, money: number): Answer {\n  const part = shelf.find(p => p.name === name);\n  if (part === undefined) {\n    return \"no such part\";\n  }\n  if (!part.inStock) {\n    return \"sold out\";\n  }\n  if (part.price > money) {\n    return \"too expensive\";\n  }\n  return \"yours\";\n}\n\nfor (const part of shelf) {\n  console.log(`${part.name} costs ${part.price}`);\n}\n\nlet money = 50;\nwhile (true) {\n  const wanted = prompt(\"What would you like? \");\n  if (wanted === \"stop\") {\n    break;\n  }\n  const answer = buy(wanted, money);\n  console.log(answer);\n  const part = shelf.find(p => p.name === wanted);\n  if (answer === \"yours\" && part !== undefined) {\n    money -= part.price;\n  }\n}\nconsole.log(`You have ${money} left`);",
      "hints": [
       "`while (true) {` with a `break;` when they type `stop`.",
       "`buy` only gives an answer. To take off the price you need the part, so use `find` again. TypeScript will ask you to check it isn't `undefined`."
      ],
      "code": "interface Part {\n  name: string;\n  price: number;\n  inStock: boolean;\n}\n\ntype Answer = \"no such part\" | \"sold out\" | \"too expensive\" | \"yours\";\n\nconst shelf: Part[] = [\n  { name: \"wheel\", price: 12, inStock: true },\n  { name: \"motor\", price: 30, inStock: true },\n  { name: \"laser\", price: 99, inStock: false },\n];\n\nfunction buy(name: string, money: number): Answer {\n  const part = shelf.find(p => p.name === name);\n  if (part === undefined) {\n    return \"no such part\";\n  }\n  if (!part.inStock) {\n    return \"sold out\";\n  }\n  if (part.price > money) {\n    return \"too expensive\";\n  }\n  return \"yours\";\n}\n\nfor (const part of shelf) {\n  console.log(`${part.name} costs ${part.price}`);\n}\nconsole.log(buy(\"motor\", 50));\n"
     }
    ],
    "flow": [
     1,
     "L1",
     2,
     3
    ],
    "learn": [
     {
      "kind": "learn",
      "title": "Finding one thing in a list",
      "text": "A customer asks for a motor. The shop has to look along the shelf, see if there is one, and only then talk about the price.\n\n`find` walks along a list and asks a question about each thing. It gives you the first one that gets a \"yes\".\n\nIf none of them does, it gives you `undefined`. Customers ask for things you don't have all the time, so that will happen. TypeScript knows it too, and makes you check before you use what you found.\n\n**Use it** when you want one thing. If you wanted everything under 20 coins, you'd use `filter`.",
      "walk": "interface Part {\n  name: string;\n  price: number;\n}\nconst shelf: Part[] = [\n  { name: \"wheel\", price: 12 },\n  { name: \"motor\", price: 30 },\n];\nconst found = shelf.find(p => p.name === \"motor\");\nif (found !== undefined) {\n  console.log(\"It costs\", found.price);\n}\nconst other = shelf.find(p => p.name === \"banana\");\nconsole.log(other);",
      "short": "`list.find(x => question)` gives the first match, or `undefined`.",
      "trace": [
       [
        5,
        [
         [
          "shelf",
          "[{name: \"wheel\", price: 12}, {name: \"motor\", price: 30}]"
         ]
        ],
        "",
        "A shelf with two parts."
       ],
       [
        9,
        [
         [
          "shelf",
          "[{name: \"wheel\", price: 12}, {name: \"motor\", price: 30}]"
         ],
         [
          "found",
          "{name: \"motor\", price: 30}"
         ]
        ],
        "",
        "Is the wheel called motor? No. Is the next one? Yes, take it."
       ],
       [
        10,
        [
         [
          "shelf",
          "[{name: \"wheel\", price: 12}, {name: \"motor\", price: 30}]"
         ],
         [
          "found",
          "{name: \"motor\", price: 30}"
         ]
        ],
        "",
        "Did we find something? Yes."
       ],
       [
        11,
        [
         [
          "shelf",
          "[{name: \"wheel\", price: 12}, {name: \"motor\", price: 30}]"
         ],
         [
          "found",
          "{name: \"motor\", price: 30}"
         ]
        ],
        "It costs 30\n",
        "So it's safe to ask for the price."
       ],
       [
        13,
        [
         [
          "shelf",
          "[{name: \"wheel\", price: 12}, {name: \"motor\", price: 30}]"
         ],
         [
          "found",
          "{name: \"motor\", price: 30}"
         ],
         [
          "other",
          "undefined"
         ]
        ],
        "",
        "Nothing on the shelf is called banana."
       ],
       [
        14,
        [
         [
          "shelf",
          "[{name: \"wheel\", price: 12}, {name: \"motor\", price: 30}]"
         ],
         [
          "found",
          "{name: \"motor\", price: 30}"
         ],
         [
          "other",
          "undefined"
         ]
        ],
        "undefined\n",
        "So you get undefined."
       ]
      ]
     }
    ]
   }
  ]
 }
];
(window.ASKS ??= {})["typescript"] = {
 "errors": [
  [
   "is not assignable to type 'never'",
   "union",
   "Text or number?",
   "TypeScript has worked out that nothing can be here. Look at the ifs above: one of them already ruled this out."
  ],
  [
   "is not assignable to parameter",
   "funcs",
   "What goes in, what comes out",
   "The function asks for one type, and it's being given another. Look at the type after the colon in the function's brackets."
  ],
  [
   "Type '(.+?)' is not assignable to type '(.+?)'",
   "why",
   "Labels on the boxes",
   "This place is for $2, but it's being given $1. Change the value, or change the type."
  ],
  [
   "Expected \\d+.* arguments, but got",
   "funcs",
   "What goes in, what comes out",
   "The number of values in the brackets doesn't match what the function asks for."
  ],
  [
   "possibly '?(undefined|null)",
   "maybe",
   "It might not be there",
   "This might be empty ($1). Check it with an if before you use it."
  ],
  [
   "Cannot find name '(\\w+)'",
   "why",
   "Labels on the boxes",
   "TypeScript doesn't know the name $1. Check the spelling. If it's text, it needs quotes."
  ],
  [
   "Property '(\\w+)' is private",
   "classes",
   "Hands off the insides",
   "$1 is private, so only code inside the class can use it. Use one of the class's methods."
  ],
  [
   "Property '(\\w+)' is missing|missing the following properties",
   "interfaces",
   "A checklist for objects",
   "A part that the type asks for is missing. Add it to the object."
  ],
  [
   "Property '(\\w+)' does not exist",
   "interfaces",
   "A checklist for objects",
   "There's nothing called $1 on this. Check the spelling, or add it to the type."
  ],
  [
   "may only specify known properties",
   "interfaces",
   "A checklist for objects",
   "The object has a part that the type doesn't list. Check the spelling, or add it to the type."
  ],
  [
   "no overlap",
   "union",
   "Only these will do",
   "These two can never be the same, so the question makes no sense. Check the spelling."
  ],
  [
   "implicitly has an 'any' type",
   "funcs",
   "What goes in, what comes out",
   "TypeScript needs to know the type of this input. Write it after a colon, like n: number."
  ],
  [
   "whose declared type is neither|lacks ending return|Not all code paths",
   "funcs",
   "What goes in, what comes out",
   "The function promises to give something back, but it doesn't always do it. Add a return."
  ],
  [
   "arithmetic operation|cannot be applied to types",
   "basic",
   "The words for types",
   "This maths doesn't work with these types. Is one of them text?"
  ],
  [
   "(TypeScript |TS ?)1\\d{3}\\b|^'.{1,3}' expected",
   "why",
   "Labels on the boxes",
   "TypeScript couldn't read the line. A bracket, quote, comma or semicolon is missing, on that line or the one above it."
  ],
  [
   "Cannot assign to '(\\w+)' because it is a (constant|read-only)",
   "why",
   "Labels on the boxes",
   "$1 can't be given a new value. Use let if it needs to change."
  ],
  [
   "Cannot redeclare|Duplicate identifier",
   "why",
   "Labels on the boxes",
   "This name is used twice. Write let or const only the first time."
  ],
  [
   "TypeScript \\d+:|TS ?\\d{4}",
   "why",
   "Labels on the boxes",
   "The types don't fit together. Read the message slowly: it names the two things that clash."
  ]
 ],
 "try": [
  "What is a type?",
  "How do I make a list of numbers?",
  "What does ? mean after a name?",
  "What is an interface?"
 ],
 "none": "Loops, lists and functions work the same as in JavaScript, so you can ask about those there.",
 "unknown": [
  "why",
  "Labels on the boxes"
 ]
};
