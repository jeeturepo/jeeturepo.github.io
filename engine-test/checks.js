// The programs each engine has to get right. `ok` looks at the result.
const says = text => r => !r.error && r.out.trim() === text;
const errorAt = line => r => !!r.error && r.error.line === line && !r.out;           // told where, before running
const crashAt = line => r => !!r.error && r.error.line === line && r.out.includes('start'); // keeps what it printed
const stopped = r => !!r.error && /time limit|never ends/.test(`${r.error.raw} ${r.error.help}`) && r.out.includes('start');

const cHello = '#include <stdio.h>\nint main(void) {\n  printf("Hello from C\\n");\n  return 0;\n}\n';
const cppHello = '#include <iostream>\nint main() {\n  std::cout << "Hello from C++\\n";\n}\n';
const rsHello = 'fn main() {\n    println!("Hello from Rust");\n}\n';

const CHECKS = {
  c: {name: 'C', list: [
    {name: 'Hello world', code: cHello, ok: says('Hello from C')},
    {name: 'Reads typed input', inputs: ['Robo 12'], ok: r => !r.error && r.out.includes('Hi Robo, next year 13'),
      code: '#include <stdio.h>\nint main(void) {\n  char name[50];\n  int age;\n  scanf("%49s %d", name, &age);\n  printf("Hi %s, next year %d\\n", name, age + 1);\n}\n'},
    {name: 'Memory, structs and sorting', ok: says('1 2 5 9 | 14'),
      code: '#include <stdio.h>\n#include <stdlib.h>\nstruct Node { int value; struct Node *next; };\nint cmp(const void *a, const void *b) { return *(int *)a - *(int *)b; }\nint main(void) {\n  int a[] = {5, 2, 9, 1};\n  qsort(a, 4, sizeof(int), cmp);\n  struct Node *head = NULL;\n  for (int i = 1; i < 4; i++) {\n    struct Node *n = malloc(sizeof *n);\n    n->value = i * i;\n    n->next = head;\n    head = n;\n  }\n  int sum = 0;\n  for (struct Node *p = head; p; p = p->next) sum += p->value;\n  printf("%d %d %d %d | %d\\n", a[0], a[1], a[2], a[3], sum);\n}\n'},
    {name: 'Mistake gives a message with the line', ok: errorAt(3),
      code: '#include <stdio.h>\nint main(void) {\n  int x = 5\n  printf("%d\\n", x);\n}\n'},
    {name: 'Dividing by zero is explained', ok: crashAt(6),
      code: '#include <stdio.h>\nint main(void) {\n  int sweets = 12, friends = 3;\n  puts("start");\n  friends = friends - 3;\n  printf("%d\\n", sweets / friends);\n}\n'},
    {name: 'Never-ending loop is stopped', loop: true, ok: stopped,
      code: '#include <stdio.h>\nint main(void) {\n  puts("start");\n  int i = 5;\n  while (i > 0) {\n    if (i == 3) continue;\n    i--;\n  }\n}\n'},
    {name: '10 runs in a row', times: 10, code: cHello, ok: says('Hello from C')},
  ]},
  cpp: {name: 'C++', list: [
    {name: 'Hello world', code: cppHello, ok: says('Hello from C++')},
    {name: 'Strings, vectors and classes', inputs: ['3 10 20 30'], ok: r => !r.error && r.out.includes('Zed the rover has 60'),
      code: '#include <iostream>\n#include <string>\n#include <vector>\nclass Robot {\n  std::string name;\npublic:\n  Robot(std::string n) : name(n) {}\n  std::string title() const { return name + " the rover"; }\n};\nint main() {\n  int n, sum = 0;\n  std::cin >> n;\n  std::vector<int> v(n);\n  for (auto &x : v) std::cin >> x;\n  for (int x : v) sum += x;\n  std::cout << Robot("Zed").title() << " has " << sum << "\\n";\n}\n'},
    {name: 'Bigger program (map, sort, smart pointers)', ok: says('apple=2 pear=1 | 9 5 2 | 7'),
      code: '#include <algorithm>\n#include <iostream>\n#include <map>\n#include <memory>\n#include <string>\n#include <vector>\nint main() {\n  std::map<std::string, int> count;\n  for (std::string w : {"pear", "apple", "apple"}) count[w]++;\n  for (auto &[w, n] : count) std::cout << w << "=" << n << " ";\n  std::vector<int> v{5, 9, 2};\n  std::sort(v.rbegin(), v.rend());\n  std::cout << "| ";\n  for (int x : v) std::cout << x << " ";\n  auto p = std::make_unique<int>(7);\n  std::cout << "| " << *p << "\\n";\n}\n'},
    {name: 'Mistake gives a message with the line', ok: errorAt(4),
      code: '#include <iostream>\n#include <string>\nint main() {\n  std::string s = 5;\n  std::cout << s;\n}\n'},
    {name: 'Going past the end of a list is explained', ok: r => !!r.error && r.out.includes('start'),
      code: '#include <iostream>\n#include <vector>\nint main() {\n  std::cout << "start\\n";\n  std::vector<int> v{1, 2, 3};\n  for (int i = 0; i <= 3; i++) std::cout << v.at(i) << "\\n";\n}\n'},
    {name: 'Never-ending loop is stopped', loop: true, ok: stopped,
      code: '#include <iostream>\nint main() {\n  std::cout << "start" << std::endl;\n  int n = 3;\n  while (n != 0) {\n    n = n - 2;\n    if (n < -9) n = 3;\n  }\n}\n'},
    {name: '5 runs in a row', times: 5, code: cppHello, ok: says('Hello from C++')},
  ]},
  rust: {name: 'Rust', list: [
    {name: 'Hello world', code: rsHello, ok: says('Hello from Rust')},
    {name: 'Reads typed input', inputs: ['Robo', '12'], ok: r => !r.error && r.out.includes('Hi Robo, next year 13'),
      code: 'use std::io;\nfn main() {\n    let mut name = String::new();\n    io::stdin().read_line(&mut name).unwrap();\n    let mut age = String::new();\n    io::stdin().read_line(&mut age).unwrap();\n    let age: u32 = age.trim().parse().unwrap();\n    println!("Hi {}, next year {}", name.trim(), age + 1);\n}\n'},
    {name: 'Enums, traits and HashMap', ok: says('go 9, stop | 3'),
      code: 'use std::collections::HashMap;\nenum Cmd { Go(i32), Stop }\ntrait Act { fn act(&self) -> String; }\nimpl Act for Cmd {\n    fn act(&self) -> String {\n        match self {\n            Cmd::Go(n) => format!("go {n}"),\n            Cmd::Stop => "stop".to_string(),\n        }\n    }\n}\nfn main() {\n    let all: Vec<String> = [Cmd::Go(9), Cmd::Stop].iter().map(|c| c.act()).collect();\n    let mut m = HashMap::new();\n    for w in ["a", "a", "a"] { *m.entry(w).or_insert(0) += 1; }\n    println!("{} | {}", all.join(", "), m["a"]);\n}\n'},
    {name: 'Mistake gives a message with the line', ok: errorAt(4),
      code: 'fn main() {\n    let s = String::from("hi");\n    let t = s;\n    println!("{}", s);\n    println!("{}", t);\n}\n'},
    {name: 'Longer loop (30,000 steps)', ok: says('449985000'),
      code: 'fn main() {\n    let mut sum = 0u64;\n    for i in 0..30_000 { sum += i; }\n    println!("{sum}");\n}\n'},
    {name: 'Going past the end of a list is explained', ok: crashAt(5),
      code: 'fn main() {\n    println!("start");\n    let v = vec![1, 2, 3];\n    for i in 0..=3 {\n        println!("{}", v[i]);\n    }\n}\n'},
    {name: 'Never-ending loop is stopped', loop: true, ok: stopped,
      code: 'fn main() {\n    println!("start");\n    let mut n = 5;\n    while n > 0 {\n        if n == 3 { continue; }\n        n -= 1;\n    }\n}\n'},
    {name: '10 runs in a row', times: 10, code: rsHello, ok: says('Hello from Rust')},
  ]},
};
