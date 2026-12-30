// Compiles and runs C and C++ in the worker. Used by packs/c and packs/cpp.
// clang.js is the compiler (see engine-src/build-engine.mjs). kit.o is engine-src/kit.c.
{
const LIMIT_MS = 5000, CHECK_MS = 2500, MAX_OUT = 30000, MAX_EVENTS = 12000, MAX_ACTIONS = 4000;
const text = new TextDecoder(), bytes = new TextEncoder();
let lang = 'c', runLLVM;

/* ---------------------------------------------------------------- compiling */
const CHECKS = 'alignment,array-bounds,bool,builtin,enum,float-cast-overflow,integer-divide-by-zero,nonnull-attribute,null,pointer-overflow,return,returns-nonnull-attribute,shift-base,shift-exponent,signed-integer-overflow,unreachable,vla-bound';
// Mistakes a compiler normally only warns about, but which nearly always mean the program is wrong.
const STRICT = ['return-type', 'format', 'format-extra-args', 'uninitialized', 'sometimes-uninitialized', 'parentheses', 'implicit-function-declaration', 'int-conversion', 'incompatible-pointer-types', 'empty-body', 'array-bounds', 'string-compare', 'return-stack-address', 'unused-value', 'unused-comparison', 'format-security', 'dangling', 'tautological-compare', 'unsequenced', 'constant-conversion', 'literal-conversion', 'multichar', 'string-plus-int', 'infinite-recursion', 'int-to-pointer-cast', 'pointer-integer-compare', 'non-pod-varargs', 'invalid-source-encoding', 'fortify-source', 'sizeof-array-argument', 'free-nonheap-object', 'bitwise-op-parentheses', 'division-by-zero', 'implicit-int', 'vexing-parse', 'return-local-addr'];
const cc1 = (l, {learner = true, test = false} = {}) => ['clang', '-cc1', '-triple', 'wasm32-unknown-wasip1', '-O0', '-disable-free', '-clear-ast-before-backend',
  '-mrelocation-model', 'static', '-mframe-pointer=none', '-ffp-contract=on', '-fno-rounding-math', '-target-cpu', 'generic', '-fvisibility=hidden',
  '-resource-dir', '/usr', '-isysroot', '/usr', '-internal-isystem', '/usr/kit/' + l,
  ...(l === 'cpp' ? ['-internal-isystem', '/usr/include/wasm32-wasip1/c++/v1', '-internal-isystem', '/usr/include/c++/v1'] : []),
  '-internal-isystem', '/usr/include', '-internal-isystem', '/usr/include/wasm32-wasip1',
  ...(l === 'cpp' ? ['-std=c++20', '-fdeprecated-macro', '-fno-implicit-modules', '-x', 'c++', '-D_LIBCPP_HARDENING_MODE=_LIBCPP_HARDENING_MODE_EXTENSIVE'] : ['-std=gnu17', '-x', 'c']),
  '-ferror-limit', '8', '-fgnuc-version=4.2.1', '-fno-caret-diagnostics',
  ...(learner ? ['-Wall', '-fsanitize=' + CHECKS, '-fsanitize-system-ignorelist=/usr/kit/ignore.txt', '-fsanitize-coverage-type=3', '-fsanitize-coverage-trace-pc', '-fsanitize-coverage-no-prune', '-stack-protector', '2',
    ...(test ? ['-Wno-everything'] : [...STRICT.map(w => '-Werror=' + w), '-Wno-error=logical-op-parentheses'])] : [])];

let cache = new Map();
// The compiler's big part is started once and used again: its own data is put back to how it was at the start.
// A new one for every compile would need up to 90 MB each time, and Safari is slow to give memory back.
let big, table;
const FROM = 8 << 20, MOST = 80 << 20; // the stack is below FROM, and the data is between it and the 64 MB mark. Each run adds a page or two
globalThis.KIT_INSTANCE = (module, imports) => {
  const names = WebAssembly.Module.exports(module).map(e => e.name);
  if (names.includes('sp')) {
    if (big && big.memory.buffer.byteLength > MOST) big = null; // table stays: this run is already using it
    if (big) { new Uint8Array(big.memory.buffer).set(big.data, FROM); big.sp.value = big.top; return big.instance; }
    const instance = new WebAssembly.Instance(module, imports), {memory, sp} = instance.exports;
    big = {instance, memory, sp, top: sp.value, data: new Uint8Array(memory.buffer).slice(FROM, 278 * 65536)};
    return instance;
  }
  if (names.includes('$imports')) return table ??= new WebAssembly.Instance(module, imports);
  return new WebAssembly.Instance(module, imports);
};
function tool(args, files) {
  let log = '';
  const cap = b => { if (b) log += text.decode(b); };
  try { return {files: runLLVM(args, files, {stdout: cap, stderr: cap, synchronously: true, decodeASCII: false}), log}; }
  catch (e) {
    if (e?.files || e instanceof WebAssembly.RuntimeError || e instanceof RangeError) { if (!e.files) big = table = null; return {log, failed: true}; } // a compiler can trip over a program too
    throw e;
  }
}
// Returns {module} or {error}. The last few programs are kept, so answering a question or checking doesn't compile again.
function build(src, test = false) {
  const key = (test ? 'T' : 'L') + src;
  if (cache.has(key)) { const v = cache.get(key); cache.delete(key); cache.set(key, v); return v; }
  const file = lang === 'c' ? 'main.c' : 'main.cpp', v = {};
  const a = tool([...cc1(lang, {test}), ...(lang === 'cpp' ? ['-include-pch', '/usr/kit/kit.pch', '-fno-validate-pch'] : []), '-emit-obj', '-main-file-name', file, '-o', 'main.o', file], {[file]: src});
  if (a.failed || !a.files['main.o']) v.error = compileError(a.log, src);
  else {
    const l = tool(['wasm-ld', '-m', 'wasm32', '-L/usr/lib/wasm32-wasip1', '/usr/lib/wasm32-wasip1/crt1-command.o', 'main.o', '/usr/kit/kit.o', ...(lang === 'cpp' ? ['/usr/kit/kitpp.o', '-lc++', '-lc++abi'] : []), '-lc', '/usr/kit/builtins.a',
      '--strip-debug', '--stack-first', '-z', 'stack-size=262144', '--max-memory=67108864', ...['malloc', 'free', 'calloc', 'realloc', '__assert_fail', 'abort'].map(f => '--wrap=' + f), '-o', 'a.wasm'], {'main.o': a.files['main.o']});
    if (l.failed || !l.files['a.wasm']) v.error = linkError(l.log, src);
    else if (!/\bmain\s*\(/.test(strip(src).bare)) v.error = linkError('undefined symbol: main');
    else v.module = new WebAssembly.Module(l.files['a.wasm']);
  }
  cache.set(key, v);
  while (cache.size > 6) cache.delete(cache.keys().next().value);
  return v;
}

/* ---------------------------------------------------------------- compiler messages in plain words */
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// Which header each common name needs, for "you forgot the #include".
const HEADERS = {
  c: {stdio: 'printf puts putchar scanf fgets getchar sprintf snprintf fprintf stdin stdout', string: 'strlen strcmp strcpy strcat strncpy strstr strchr memset memcpy', stdlib: 'malloc calloc realloc free rand srand atoi atof abs qsort exit', math: 'sqrt pow fabs sin cos tan round floor ceil atan2', ctype: 'toupper tolower isdigit isalpha isupper islower isspace', stdbool: 'bool true false', time: 'time clock', stdint: 'uint8_t uint16_t uint32_t int8_t int16_t int32_t', assert: 'assert', unistd: 'sleep usleep', limits: 'INT_MAX INT_MIN'},
  cpp: {iostream: 'cout cin cerr endl', string: 'string getline to_string stoi stod', vector: 'vector', map: 'map', set: 'set', algorithm: 'sort max_element min_element find count reverse shuffle count_if find_if any_of all_of', memory: 'unique_ptr make_unique shared_ptr make_shared', cmath: 'sqrt pow sin cos round floor ceil', cstdlib: 'rand srand', iomanip: 'setprecision setw setfill', numeric: 'accumulate', functional: 'function', random: 'mt19937 random_device uniform_int_distribution', array: 'array', optional: 'optional', sstream: 'stringstream ostringstream istringstream', utility: 'pair swap move', ctime: 'time', cassert: 'assert'},
};
const headerFor = name => {
  for (const [h, names] of Object.entries(HEADERS[lang])) if (names.split(' ').includes(name)) return lang === 'c' ? h + '.h' : h;
  if (/^robot_|^Robot$|^Colour$|^(RED|GREEN|BLUE)$/.test(name)) return 'robot.h';
  if (/^turtle_|^Turtle$/.test(name)) return 'turtle.h';
};
const inc = h => /\.h$/.test(h) && /^(robot|turtle)/.test(h) ? `#include "${h}"` : `#include <${h}>`;
function compileError(log, src) {
  const found = [...log.matchAll(/^(?:main\.c(?:pp)?|check):(\d+):(\d+): (?:fatal )?error: (.*)$/gm)][0];
  const at = !found && log.match(/ error: (.*)/);
  if (at) { // the mistake shows up inside the library, and a note says which line of the program led there
    const note = log.slice(at.index).match(/^main\.c(?:pp)?:(\d+):\d+: note: /m), line = note ? +note[1] : null;
    return {line, raw: 'error: ' + at[1].slice(0, 300), help: explain(at[1], line ? src.split('\n')[line - 1] : '', at[1], log), strict: false, all: log};
  }
  if (!found) return {line: null, raw: log.split('\n').find(l => /error/.test(l))?.replace(/^\S*?:\d+:\d+: /, '').slice(0, 300) || log.slice(0, 300), help: 'The compiler could not make sense of this program.'};
  let line = +found[1]; const raw = 'error: ' + found[3].replace(/ \[-W.*\]$/, '').replace(/ \[-Werror.*\]$/, ''), m = raw.slice(7);
  const strict = /\[-Werror/.test(found[3]);
  if (new RegExp(`^(?:main\\.c(?:pp)?|check):${line}:\\d+: warning: missing terminating '"'`, 'm').test(log)) return {line, raw, help: 'A piece of text on this line is missing its closing quote ".', strict, all: log};
  return {line, raw, help: explain(m, src.split('\n')[line - 1] || '', found[3], log), strict, all: log};
}
function explain(m, code, full, log = '') {
  let x; const cpp = lang === 'cpp', name = (m.match(/'([^']+)'/) || [])[1], plain = strip(code).bare;
  const has = r => (x = m.match(r));
  if (/^\s*(?:case\b|default\b)/.test(plain) && has(/^expected ':'/)) return 'A case ends with a colon, like case 1:';
  if (has(/^statement requires expression of integer type/)) return 'switch only works with whole numbers, single characters and enum names. For text, use if and else if.';
  if (has(/^empty parentheses interpreted as a function declaration/)) return "Leave the () away here. With them, this line promises a function and doesn't make anything.";
  if (has(/^calling a private constructor|constructor.*private/)) return 'The constructor is private, so nobody can use it. Write public: above it.';
  if (has(/must explicitly initialize the reference member '([^']+)'/)) return `${x[1]} is a reference, so it needs something to refer to from the start. Fill it in after the colon: Name(int &s) : ${x[1]}(s) { }.`;
  if (/\belse\s*\(/.test(plain) && has(/^expected ';'/)) return 'else has no test of its own. For another test, write else if (...).';
  if (!cpp && /[\w)]\s+(and|or)\s+[\w(!]|\bnot\s+\w/.test(plain) && has(/^expected|undeclared/)) return 'In C, and is written &&, or is written || and not is written !.';
  if (/[\w)]\s*\*\*\s*[\w(]/.test(plain) && has(/^indirection|^invalid operands/)) return `There's no ** for powers here. Multiply the number by itself, like n * n, or use pow(n, 3) with #include <${cpp ? 'cmath' : 'math.h'}>.`;
  if (has(/^(?:comparisons like|chained comparison)/)) return "You can't join two comparisons like that. Write two tests: 0 <= x && x < 30.";
  if (has(/^adding '.*' to a string/)) return cpp ? "+ can't join a number to text in quotes. Send them one after the other: << \"x is \" << x." : "+ can't join text in C. Put a gap in the text instead: printf(\"x is %d\", x).";
  if (has(/^reference to non-static member function must be called/)) return 'A method needs its brackets, even when nothing goes in them, like left().';
  if (has(/member function '([^']+)' has type 'const .*not marked const/)) return `${x[1]} is used on something that is const, so it has to promise not to change it. Write const after its brackets: ${x[1]}() const.`;
  if (has(/abstract class/)) { const v = log.match(/unimplemented pure virtual method '([^']+)' in '([^']+)'/), c = (m.match(/abstract class(?: type)? '([^']+)'/) || [])[1] || name; return `${c || 'This class'} is a plan with a hole in it, so you can't make one.${v ? ` It needs its own ${v[1]}. The name, the types and the const have to be exactly the same as in the parent.` : ''}`; }
  if (has(/marked 'override'/)) return 'override says this replaces a method of the parent, but none of them matches. Check that the parent has virtual, and that the name, the types and the const are the same.';
  if (!cpp && has(/^(?:unknown type name|use of undeclared identifier) 'string'/)) return 'C has no string type. Text goes in an array of characters, like char name[20].';
  if (has(/^implicit conversion from 'double' to '(int|long|char)'/)) return `This decimal number goes into ${x[1] === 'int' ? 'an int' : 'a ' + x[1]}, so the part after the dot would be lost. Use double.`;
  if (has(/^expected ';'/)) return 'A semicolon ; is missing. It goes at the end of a statement, here or at the end of the line above.';
  if (/[“”‘’]/.test(code) && /unexpected character|undeclared|expected|unknown/.test(m)) return 'This line has curly quotes. Code needs straight ones. Delete the quote marks and type them again.';
  if (has(/^expected '\)'/)) return 'A closing bracket ) is missing on this line.';
  if (/^\s*for\s+\w+\s+in\b/.test(code)) return `That's a Python for loop. Here it's for (int i = 0; i < 5; i++).`;
  if (has(/^expected '\('/)) return 'This needs an opening bracket (. In C, the test after if and while always goes in brackets.'.replace('In C', cpp ? 'In C++' : 'In C');
  if (has(/^expected '\]'/)) return 'A closing square bracket ] is missing on this line.';
  if (has(/^expected '\}'/)) return 'A closing curly bracket } is missing. Count the { and } and make sure each one has a partner.';
  if (has(/^extraneous closing brace/)) return "There's one } too many. Each } needs a { to go with it.";
  if (has(/missing terminating '"'|missing terminating " /)) return 'A piece of text is missing its closing quote ".';
  if (has(/missing terminating '|character constant|multi-character/)) return "Single quotes are for exactly one character, like 'A'. Text goes in double quotes.";
  if (has(/^'([^']+)' file not found/)) return `There's no file called ${x[1]} here. Check the spelling.`;
  if (has(/^call to undeclared (?:library )?function '([^']+)'/) || has(/^use of undeclared identifier '([^']+)'/) || has(/^unknown type name '([^']+)'/) || has(/^no (?:member|template|type) named '([^']+)' in namespace 'std'/) || has(/^no template named '([^']+)'/) || has(/^implicit instantiation of undefined template 'std::(\w+)/)) {
    const n = x[1], near = (m.match(/did you mean '([^']+)'/) || [])[1], h = headerFor(n.replace(/^std::/, ''));
    if (near && /^std::/.test(near)) return `${n} belongs to std. Write std::${n}, or put using namespace std; near the top.`;
    if (near) return `There's nothing called ${n}. Did you mean ${near}?`;
    if (h) return `${n} comes from a library. Add ${inc(h)} at the top.`;
    if (/^(elif)$/.test(n)) return 'Here it is written else if, in two words.';
    if (/^(True|False)$/.test(n)) return `Here it's ${n.toLowerCase()}, with a small letter.`;
    if (/^(and|or|not)$/.test(n)) return `In C, write ${{and: '&&', or: '||', not: '!'}[n]} instead of ${n}.`;
    if (n === 'print' || n === 'input' || n === 'len' || n === 'range' || n === 'def' || n === 'str') return `${n} is Python. ${{print: cpp ? 'Use std::cout << here.' : 'Use printf here.', input: cpp ? 'Use std::cin >> here.' : 'Use scanf here.', len: cpp ? 'Use .size() here.' : 'C has strlen for text, but no way to ask an array for its length.', range: 'Use for (int i = 0; i < 5; i++) here.', def: 'A function starts with the type it gives back, like int or void.', str: cpp ? 'Use std::string here.' : 'Use char name[20] here.'}[n]}`;
    if (/undeclared function/.test(m)) return `There's no function called ${n} yet. Check the spelling, and write the function above the place that uses it.`;
    if (/unknown type/.test(m)) return `${n} isn't a type I know. A variable starts with its type, like int, double or ${cpp ? 'std::string' : 'char'}. Check the spelling, and check that every { has its }.`;
    return `Nothing called ${n} exists here. Say its type when you make it, like int ${/^\w+$/.test(n) ? n : 'x'} = 0;, and check that it isn't inside a different { } block.`;
  }
  if (has(/^redefinition of '([^']+)'/)) return `${x[1]} is made twice. The type goes in front only the first time. After that, just use its name.`;
  if (has(/^variable '([^']+)' is (?:used uninitialized|uninitialized)/)) return `${x[1]} is used before it has a value. ${cpp ? 'C++' : 'C'} doesn't start variables at 0 for you, so it could hold anything. Give it a value first.`;
  if (has(/^using the result of an assignment as a condition/)) return 'One = stores a value. To compare two things, use ==.';
  if (has(/^format specifies type '([^']+)' but the argument has type '([^']+)'/)) {
    const f = {int: '%d', double: '%f', 'char *': '%s', 'const char *': '%s', char: '%c', long: '%ld', 'unsigned int': '%u', 'unsigned long': '%lu', 'size_t': '%zu'};
    const want = x[1], got = x[2].split(' (aka')[0];
    if (/\*$/.test(want) && !/char/.test(want) && want.replace(/ \*$/, '') === got) return `scanf needs to know where to put the answer. Put & in front of the variable's name.`;
    if (/scanf/.test(code)) return `The % code in scanf doesn't match the variable. Use %d for int, %lf for double and %s for text.`;
    const arr = /^char\[/.test(got) ? 'char *' : got;
    return `The % code doesn't match what you're printing. ${f[arr] ? `This value is ${/char/.test(arr) && arr !== 'char' ? 'text' : /^[aeiou]/.test(arr) ? 'an ' + arr : 'a ' + arr}, so use ${f[arr]}.` : 'Use %d for int, %f for double, %c for one character and %s for text.'}`;
  }
  if (has(/more '%' conversions than data arguments/)) return 'There are more % codes in the text than values after it.';
  if (has(/data argument not used/)) return "There are more values after the text than % codes in it.";
  if (has(/invalid conversion specifier/)) return "That % code doesn't exist. Use %d for int, %f for double, %c for one character and %s for text. For a real % sign, write %%.";
  if (has(/format string is not a string literal/) || (/printf/.test(code) && has(/incompatible.*'const char \*'/))) return 'printf needs text first, like printf("%d\\n", x).';
  if (has(/^non-void function(?: '([^']+)')? does not return a value/) || has(/^non-void function '([^']+)' should return/)) return `${x[1] || 'This function'} promises to give back a value, but it can reach the end without a return.`;
  if (has(/^void function '([^']+)' should not return/)) return `${x[1]} is void, which means it gives nothing back. Change void to the type you want to return, like int.`;
  if (has(/^too (few|many) arguments.*expected (?:at (?:least|most) )?(?:single argument|(\d+))/)) return `The number of values in the brackets doesn't match. This function wants ${x[2] || 1}.`;
  if (has(/^too (few|many) arguments/)) return "The number of values in the brackets doesn't match what the function asks for.";
  if (has(/^no matching function for call to '__/)) return /Robot/.test(log) ? "There's only one robot, so it can't be copied into a list." : "The library can't use these values here. They may not be copyable, or they are the wrong type.";
  if (has(/^no matching (?:function|member function) for call to '([^']+)'/)) return `${x[1]} doesn't work with the values you gave it. Check how many there are, and their types.`;
  if (has(/^no matching constructor for initialization of '([^']+)'/)) return `You can't make a ${x[1]} from those values. Check what its constructor asks for.`;
  if (has(/^cannot assign to variable '([^']+)' with const/) || has(/^cannot assign to non-static data member/) || has(/read-only|const-qualified/)) return 'This is const, which means it can never change.';
  if (has(/^array type '([^']+)' is not assignable/)) return /char/.test(x[1]) ? "You can't store text in an array with =. Use strcpy(name, \"new text\"), with #include <string.h>." : "You can't copy a whole array with =. Copy the items one at a time in a loop.";
  if (has(/^array index (-?\d+) is (?:past the end|before the beginning)/)) return `There's no item ${x[1]} in this array. Counting starts at 0, so the last one is the size minus 1.`;
  if (has(/^incompatible (?:integer to pointer|pointer to integer|pointer types)/) || has(/^cannot initialize a variable of type '([^']+)' with/) || has(/^assigning to '([^']+)'.* from/) || has(/^no viable (?:conversion|overloaded '=')/) || has(/^cannot convert/) || has(/^initializing '([^']+)' with/)) return /\*/.test(m) && !cpp ? "The two sides are different types. One is a value and the other is an address or some text. Check the quotes, the & and the *." : "The value doesn't fit this type. Check that text goes in text and numbers go in numbers.";
  if (has(/result of comparison against a string literal|array comparison|comparison of array/)) return "== can't compare text in C. Use strcmp(a, b) == 0, with #include <string.h>.";
  if (has(/^invalid operands to binary expression/)) return cpp && /<<|>>/.test(code) ? "These two things don't work together. Check the arrows: cout << sends out and cin >> reads in. Some types can't be printed directly." : "This sign doesn't work between these two types.";
  if (has(/^no member named '([^']+)' in '([^']+)'/)) { const near = (m.match(/did you mean '([^']+)'/) || [])[1]; return `${x[2]} has nothing called ${x[1]}.${near ? ` Did you mean ${near}?` : ' Check the spelling.'}`; }
  if (has(/^'([^']+)' is a private member of '([^']+)'/)) return `${x[1]} is private, so only ${x[2]}'s own functions can touch it. Use one of its public functions.`;
  if (has(/member reference type '.*' is a pointer/)) return 'This is a pointer, so use -> instead of the dot.';
  if (has(/member reference type '.*' is not a pointer/)) return "This isn't a pointer, so use a dot instead of ->.";
  if (has(/indirection requires pointer/)) return "You put * in front of something that isn't a pointer, so there's no address to follow.";
  if (has(/reference to stack memory|address of stack memory/)) return 'This hands back the address of something inside the function. That thing disappears when the function ends.';
  if (has(/^(?:for|while|if) (?:loop|statement) has empty body/)) return 'There\'s a ; right after the brackets, so nothing is inside. Take that ; away.';
  if (has(/expression result unused|result of .* unused|comparison result unused/)) return /==/.test(code) ? 'This compares two things and then throws the answer away. To store a value, use one =.' : "This line works something out and then doesn't use it.";
  if (has(/duplicate case value '?([^']*)'?/)) return 'Two cases have the same value. Each one can appear once.';
  if (has(/^expected parameter declarator|^expected function body|^expected identifier or '\('/)) return /^\s*#?\s*\w+.*\)\s*;?\s*$/.test(code) || /^\s*[{}]/.test(code) ? "This line is outside every function, or there's a stray ; or } just above it." : 'Something is missing or extra here. Check the line above too.';
  if (has(/^expected expression/)) return /else/.test(code) ? 'This else has no if just before it. Look for a missing { or an extra ;.' : 'Something is missing here, like a value between two signs. Check for an extra comma, bracket or sign.';
  if (has(/^expected unqualified-id|a type specifier is required|^type specifier missing/)) return cpp ? 'This line needs a type, or it is outside every function. Look for a stray ; or } just above.' : 'This needs a type in front, like int. If it has one, check for a stray ; or } just above.';
  if (has(/invalid preprocessing directive/)) return 'A line that starts with # is an order to the compiler, like #include. Notes start with //.';
  if (has(/unterminated conditional|unterminated \/\*/)) return 'A note that starts with /* needs */ at the end.';
  if (has(/cannot use '(throw|try)' with exceptions disabled/)) return `${x[1]} doesn't work in this kit. It's real C++, but the iPad version leaves it out.`;
  if (has(/called object type|is not a function/)) return "You put ( ) after something that isn't a function.";
  if (has(/integer literal is too large|implicit conversion from '.*' to '.*' changes value/)) return "That number doesn't fit in this type.";
  if (has(/all paths through this function will call itself/)) return 'This function always calls itself, so it never ends. It needs an if that stops it.';
  if (has(/must use 'struct' tag/)) return `Write struct ${name || ''} here, or make a short name with typedef.`;
  if (has(/use of undeclared label|subscripted value is not an array/)) return "The square brackets come after something that isn't an array.";
  if (has(/will always overflow|size argument|writes? \d+ bytes/)) return "The text is too long for the array it's going into. Remember the hidden 0 at the end of text.";
  if (has(/deleted.*'(?:const )?Robot'/)) return "There's only one robot, so it can't be copied. Put & after the type: Robot &robot.";
  if (has(/deleted|unique_ptr/)) return "This can't be copied. A unique_ptr has only one owner. Pass it on with std::move, or use a reference &.";
  if (/-Werror/.test(full)) return 'This is allowed, but it almost always means a mistake.';
  return `The compiler can't read this line. Look for a missing ; or bracket or quote, here or on the line above.`;
}
function linkError(log) {
  const n = (log.match(/undefined symbol: (.*)/) || [])[1];
  if (/^(main|__main_void|__original_main|__main_argc_argv)$/.test(n || '')) return {line: null, raw: 'undefined symbol: main', help: `Every ${lang === 'c' ? 'C' : 'C++'} program needs int main(). That's where it starts.`};
  if (n) return {line: null, raw: 'undefined symbol: ' + n, help: `${n.replace(/\(.*/, '')} was promised but never written. Give it a body in { }.`};
  return {line: null, raw: log.slice(0, 300), help: 'The parts of this program could not be joined together.'};
}

/* ---------------------------------------------------------------- the robot, with the same rules as packs/python */
const DIRS = [[1, 0], [0, 1], [-1, 0], [0, -1]], TILE = {r: 1, g: 2, b: 3};
const PLAIN = '############\n#..........#\n#..........#\n#..........#\n#>.........#\n#..........#\n############';
class World {
  constructor(map) {
    this.grid = map.replace(/^\n+|\n+$/g, '').split('\n'); const w = Math.max(...this.grid.map(r => r.length));
    this.grid = this.grid.map(r => r.padEnd(w, '#')); this.bolts = new Set(); this.tiles = {}; this.x = this.y = this.d = this.moves = this.actions = 0;
    this.grid.forEach((row, y) => [...row].forEach((c, x) => {
      if ('>v<^'.includes(c)) { this.x = x; this.y = y; this.d = '>v<^'.indexOf(c); }
      else if (c === '*') this.bolts.add(x + ',' + y); else if (c === 'G') this.goal = x + ',' + y; else if (TILE[c]) this.tiles[x + ',' + y] = TILE[c];
    }));
    this.start = this.at;
  }
  get at() { return this.x + ',' + this.y; }
  get atGoal() { return this.at === this.goal; }
  get atStart() { return this.at === this.start; }
  get boltsLeft() { return this.bolts.size; }
  wall(x, y) { return this.grid[y][x] === '#'; }
  ahead() { const [dx, dy] = DIRS[this.d]; let n = 0; while (!this.wall(this.x + dx * (n + 1), this.y + dy * (n + 1))) n++; return n; }
}

/* ---------------------------------------------------------------- running */
class Stop extends Error { constructor(help, line = null, raw = '') { super(help); this.help = help; this.line = line || null; this.raw = raw; } }
class NeedInput extends Error {}
const round = n => Number.isInteger(n) ? String(n) : String(+n.toFixed(3));
const typeName = t => t.replace(/^'|'$/g, '').replace(/^std::__\w+::/, 'std::');
function fault(kind, line, t, a, b) {
  t = typeName(t); const C = lang === 'c' ? 'C' : 'C++';
  const size = +(t.match(/\[(\d+)\]/) || [])[1];
  switch (kind) {
    case 1: return new Stop(size ? `You asked for item ${a}, but this array only has ${size}: 0 to ${size - 1}. ${C} on a real robot wouldn't stop you. It would use whatever is next in memory.` : `Item ${a} isn't in this array.`, line, 'index out of bounds');
    case 2: return b === 0 ? new Stop("You can't divide by zero. Check for 0 before you divide.", line, 'division by zero') : new Stop(`The answer is too big for ${t}.`, line, 'overflow');
    case 3: return new Stop(`The answer, ${Math.abs(a) < 1e15 ? round(a) : 'a huge number'}, doesn't fit in ${/^[aeiou]/.test(t) ? 'an' : 'a'} ${t}.${t === 'int' ? ' An int stops at 2147483647. long long goes much higher.' : ''}`, line, 'overflow');
    case 4: return new Stop('This pointer is NULL, so it points at nothing. Check it before you follow it.', line, 'null pointer');
    case 5: return new Stop(`You can't shift by ${b} here. ${b < 0 ? 'It has to be 0 or more.' : 'That pushes bits off the end.'}`, line, 'shift out of range');
    case 6: return new Stop('This function promised to give back a value, but it ended without a return.', line, 'missing return');
    case 8: return new Stop(`An array can't have a size of ${a}.`, line, 'bad array size');
    case 9: return new Stop('This bool holds something that is not true or false. It was probably never given a value.', line, 'invalid bool');
    case 19: return new Stop("This holds a value that isn't in the enum's list. It was probably never given a value.", line, 'invalid enum value');
    case 10: return new Stop('This pointer went outside memory. Check the number you added to it.', line, 'pointer overflow');
    case 11: return new Stop("This decimal number is too big to become a whole number.", line, 'overflow');
    case 12: return new Stop("Something wrote past the end of an array inside a function and damaged the memory next to it. Check your loops, and leave room for the hidden 0 at the end of text.", null, 'stack smashing detected');
    case 13: return new Stop(`This assert is not true: ${t}. That's a test telling you what to fix.`, line, 'assertion failed');
    case 14: return new Stop("free was given an address that didn't come from malloc.", null, 'invalid free');
    case 15: return new Stop('The same block was given back twice. Call free once for each malloc.', null, 'double free');
    case 16: return new Stop(`Something wrote past the end of a block of ${a} bytes that came from ${lang === 'c' ? 'malloc' : 'new'}. Check the size you asked for and your loops. It's noticed when the block is given back, but it happened earlier.`, null, 'heap overflow');
    case 18: return new Stop("This pointer doesn't hold a sensible address. Was it ever given one?", line, 'bad pointer');
    default: return new Stop('The program stopped itself.', line, 'abort');
  }
}
function library(t) {
  const m = t.replace(/^.*?assertion .*? failed: /s, '').trim();
  if (/out_of_range/.test(t) && /sto/.test(t)) return new Stop('That number is too big to read.', null, 'out_of_range');
  if (/invalid_argument/.test(t)) return new Stop("That text can't be turned into a number.", null, 'invalid_argument: ' + (t.match(/message "([^"]*)/) || ['', ''])[1]);
  if (/map::at/.test(t)) return new Stop("The map has no entry with that key. Check with .count(key) or .contains(key) first.", null, 'out_of_range: map::at');
  if (/out_of_range|out of bounds|index/.test(t)) return new Stop("You asked for a position that isn't there. Counting starts at 0, so the last one is .size() minus 1. Check your [ ] and .at( ).", null, 'out of range: ' + (m.match(/message "([^"]*)/) || [0, m])[1]);
  if (/empty/.test(t)) return new Stop("It's empty, so there's nothing to take. Check with .empty() first.", null, m);
  if (/bad_optional/.test(t)) return new Stop("This optional is empty. Check it with if before you use it.", null, 'bad_optional_access');
  if (/null|unique_ptr|optional/.test(t)) return new Stop('This pointer or optional is empty. Check it with if before you use it.', null, m);
  return new Stop('The C++ library found a mistake in how it was used.', null, m.slice(0, 200));
}

const css = c => String(c).replace(/[^\w#(),.% -]/g, '').replace(/ /g, '') || 'black';
function execute(module, {source = '', inputs = [], world = null, seed = 7, live = false, limit = CHECK_MS, now = 1.767e12}) {
  const r = {source, inputs, used: 0, out: '', events: [], waiting: false, error: null, world: world ? new World(world) : null, segments: 0, headings: new Set(), blocks: 0, borrowed: 0, exit: 0};
  const dec = new TextDecoder(), t0 = performance.now(); let pauses = 0, skipped = 0, pending = '', last = 0, count = 0, mem, first = null, end = [0, 0], instance;
  let rnd = seed >>> 0; const random = () => { rnd = rnd + 0x6D2B79F5 | 0; let t = Math.imul(rnd ^ rnd >>> 15, 1 | rnd); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return (t ^ t >>> 14) >>> 0; };
  const view = () => new DataView(mem.buffer), str = p => { const u = new Uint8Array(mem.buffer); let e = p; while (u[e]) e++; return new TextDecoder().decode(u.subarray(p, e)); };
  const push = () => { if (live && pending) { postMessage({t: 'out', text: pending}); pending = ''; last = performance.now(); } };
  const write = s => {
    r.out += s; pending += s;
    if (live && r.used >= inputs.length && (++count < 60 || performance.now() - last > 50)) push();
    if (r.out.length > MAX_OUT) throw new Stop("That's a huge amount of printing, so I stopped it. Is there a loop that never ends?" + (inputs.length ? ' It can also happen when someone types letters and the program wants a number.' : ''));
  };
  const tick = () => { if (performance.now() - t0 - pauses > limit) throw new Stop(`It ran for ${Math.round(limit / 1000)} seconds without finishing, so I stopped it. Is there a loop that never ends?`); };
  const event = (...e) => {
    if (e.some(v => typeof v === 'number' && !Number.isFinite(v))) throw new Stop('That number is too big to draw.');
    r.events.push(e); if (r.events.length > MAX_EVENTS) throw new Stop("That's a lot of moves, so I stopped it. Is there a loop that never ends?");
  };
  const bot = () => {
    if (!r.world) { r.world = new World(PLAIN); event('map', PLAIN); }
    if (++r.world.actions > MAX_ACTIONS) throw new Stop("The robot's battery ran out after 4000 actions. Is there a loop that never ends?");
    return r.world;
  };
  const robot = (op, n, line, t) => {
    const w = bot();
    switch (op) {
      case 0: case 1: {
        if (n < 0) throw new Stop(op ? "back needs a number that isn't negative." : "forward can't go backwards. Turn round first, or use back.", line);
        const [dx, dy] = DIRS[w.d], s = op ? -1 : 1;
        for (let i = 0; i < n; i++) {
          const x = w.x + dx * s, y = w.y + dy * s;
          if (w.wall(x, y)) { event('crash'); throw new Stop('The robot bumped into a wall.', line); }
          w.x = x; w.y = y; w.moves++; event('go', x, y);
        }
        return 0;
      }
      case 2: w.d = (w.d + 3) % 4; event('turn', -1); return 0;
      case 3: w.d = (w.d + 1) % 4; event('turn', 1); return 0;
      case 4: { const k = w.ahead(); event('look', k); return k; }
      case 5: return w.tiles[w.at] || 0;
      case 6: return +w.atGoal;
      case 7: return +w.bolts.has(w.at);
      case 8: if (!w.bolts.delete(w.at)) throw new Stop("There's no bolt here to pick up.", line); event('pick', w.x, w.y); return 0;
      case 9: event('say', str(t).slice(0, 60)); return 0;
    }
  };
  const pens = {};
  const turtle = (id, op, a, b, t) => {
    let p = pens[id]; const show = () => event('t', id, p.x, p.y, p.h, p.shown, p.pen);
    if (!p) { p = pens[id] = {x: 0, y: 0, h: 0, down: true, size: 2, pen: 'black', shown: true, poly: null}; show(); }
    const to = (x, y) => {
      if (p.down) { first ??= [p.x, p.y]; r.segments++; event('line', p.x, p.y, x, y, p.pen, p.size, id, p.h); end = [x, y]; }
      p.x = x; p.y = y; if (!p.down) show(); p.poly?.push([x, y]);
    };
    const step = d => { const g = p.h * Math.PI / 180; to(p.x + d * Math.cos(g), p.y + d * Math.sin(g)); };
    const mark = () => p.down && r.headings.add(+(((p.h % 360) + 360) % 360).toFixed(1) % 360);
    switch (op) {
      case 0: mark(); step(a); break;
      case 1: p.h = (((p.h + a) % 360) + 360) % 360; show(); break;
      case 2: mark(); to(a, b); break;
      case 3: p.down = !!a; break;
      case 4: p.size = Math.max(0, a); break;
      case 5: p.pen = css(str(t)); break;
      case 6: { mark(); const n = Math.max(8, Math.min(60, Math.floor(10 + Math.sqrt(Math.abs(a)) * 3))), g = 360 / n * (a >= 0 ? 1 : -1), s = 2 * Math.abs(a) * Math.sin(Math.PI / n); p.h += g / 2; for (let i = 0; i < n; i++) { step(s); p.h += g; } p.h = (((p.h - g / 2) % 360) + 360) % 360; show(); break; }
      case 7: event('dot', p.x, p.y, a, p.pen); break;
      case 8: if (a) p.poly = [[p.x, p.y]]; else { if (p.poly?.length > 2) event('fill', p.poly, p.pen); p.poly = null; } break;
      case 9: p.shown = !!a; show(); break;
      case 10: event('text', p.x, p.y, str(t), p.pen, 'left', a); break;
      case 11: p.h = ((a % 360) + 360) % 360; show(); break;
      case 12: event('bg', css(str(t))); break;
    }
    return 0;
  };
  const clock = () => now + skipped + (live && r.used >= inputs.length ? performance.now() - t0 : 0);
  let queue = new Uint8Array(0);
  const wasi = {
    fd_write(fd, iov, n, out) {
      const v = view(); let total = 0, s = '';
      for (let i = 0; i < n; i++) { const p = v.getUint32(iov + i * 8, true), l = v.getUint32(iov + i * 8 + 4, true); s += dec.decode(new Uint8Array(mem.buffer, p, l), {stream: true}); total += l; }
      v.setUint32(out, total, true); if (s) write(s); tick(); return 0;
    },
    fd_read(fd, iov, n, out) {
      if (!queue.length) {
        if (r.used >= inputs.length) { push(); if (live) postMessage({t: 'need'}); throw new NeedInput(); }
        const line = inputs[r.used++]; write(line + '\n'); queue = bytes.encode(line + '\n');
      }
      const v = view(); let total = 0;
      for (let i = 0; i < n && queue.length; i++) { const p = v.getUint32(iov + i * 8, true), l = Math.min(v.getUint32(iov + i * 8 + 4, true), queue.length); new Uint8Array(mem.buffer, p, l).set(queue.subarray(0, l)); queue = queue.subarray(l); total += l; }
      v.setUint32(out, total, true); return 0;
    },
    clock_time_get(id, prec, out) { view().setBigUint64(out, BigInt(Math.floor(clock() * 1e6)), true); tick(); return 0; },
    clock_res_get(id, out) { view().setBigUint64(out, 1000000n, true); return 0; },
    random_get(p, n) { const u = new Uint8Array(mem.buffer, p, n); for (let i = 0; i < n; i++) u[i] = random() >>> 11; return 0; },
    poll_oneoff(inp, out, n, got) { // sleep and usleep
      const v = view(); let ns = Infinity;
      for (let i = 0; i < n; i++) if (v.getUint8(inp + i * 48 + 8) === 0) { let t = Number(v.getBigUint64(inp + i * 48 + 24, true)); if (v.getUint16(inp + i * 48 + 40, true) & 1) t -= clock() * 1e6; ns = Math.min(ns, t); }
      const ms = Math.max(0, Math.min(30000, ns / 1e6));
      if (live && r.used >= inputs.length) { push(); const e = performance.now() + ms; while (performance.now() < e); pauses += ms; } else skipped += ms;
      for (let i = 0; i < n; i++) { new Uint8Array(mem.buffer, out + i * 32, 32).fill(0); v.setBigUint64(out + i * 32, v.getBigUint64(inp + i * 48, true), true); }
      v.setUint32(got, n, true); return 0;
    },
    proc_exit(code) { throw Object.assign(new Error('exit'), {exit: code}); },
    environ_sizes_get(a, b) { view().setUint32(a, 0, true); view().setUint32(b, 0, true); return 0; }, environ_get: () => 0,
    args_sizes_get(a, b) { view().setUint32(a, 0, true); view().setUint32(b, 0, true); return 0; }, args_get: () => 0,
    fd_fdstat_get(fd, p) { if (fd > 2) return 8; new Uint8Array(mem.buffer, p, 24).fill(0); view().setUint8(p, 2); view().setBigUint64(p + 8, 0x1fffffdbn, true); return 0; },
    fd_seek: () => 70, fd_close: () => 0, sched_yield: () => 0,
  };
  const kit = {
    tick,
    fault: (k, line, t, a, b) => { throw fault(k, line, str(t), a, b); },
    library: t => { throw library(str(t)); },
    at: n => { r.was = r.at; r.at = n; },
    heap: n => { if (n < 0) { r.full = true; return; } if (n > r.blocks) r.borrowed++; r.blocks = n; },
    robot, turtle,
  };
  try {
    const other = () => 52; // any other system call: "not supported"
    instance = new WebAssembly.Instance(module, {kit, wasi_snapshot_preview1: new Proxy(wasi, {get: (o, k) => o[k] || other})});
    mem = instance.exports.memory;
    instance.exports._start();
  } catch (e) {
    if (e instanceof NeedInput) r.waiting = true;
    else if ('exit' in e) r.exit = e.exit;
    else if (e instanceof Stop) r.error = {line: e.line, raw: e.raw, help: e.help};
    else if (e instanceof RangeError || /call stack|recursion/i.test(e.message) || (/out of bounds memory/i.test(e.message) || /memory access out of bounds/i.test(e.message)) && instance?.exports.__stack_pointer?.value < 0) r.error = {line: null, raw: 'stack overflow', help: 'The program ran out of stack. Usually a function kept calling itself and never stopped. It needs an if that ends it.'};
    else if (/bounds/i.test(e.message)) r.error = {line: null, raw: 'segmentation fault', help: /\[\s*\d{3,}\s*\]/.test(r.source || '') ? 'The arrays inside this function are too big for its memory. Make them smaller, or move them above main.' : 'The program used memory that isn\'t there. Usually a pointer was wrong, or a function kept calling itself and never stopped.'};
    else if (/divide|division/i.test(e.message)) r.error = {line: null, raw: 'division by zero', help: "You can't divide by zero."};
    else if (e instanceof WebAssembly.RuntimeError) r.error = {line: null, raw: e.message, help: 'The program did something impossible and stopped.'};
    else throw e;
    if (r.full && r.error && /null pointer|abort|bad_alloc|length/.test(r.error.raw)) r.error = {line: r.error.line, raw: 'out of memory', help: 'Your program used up all its memory. Is there a loop that keeps asking for more and never ends?'};
  } finally { push(); }
  r.closed = !!first && Math.hypot(first[0] - end[0], first[1] - end[1]) < 0.5;
  r.lines = r.out.split('\n').map(l => l.trimEnd()); while (r.lines.length && !r.lines.at(-1)) r.lines.pop();
  return r;
}

/* ---------------------------------------------------------------- checking */
class CheckFail extends Error {}
// The program with notes blanked out, and with text blanked out too. Positions stay the same.
function strip(src) {
  let code = '', bare = '';
  for (const m of src.matchAll(/\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$)|"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?|[\s\S]/g)) {
    const s = m[0], blank = s.replace(/[^\n]/g, ' ');
    if (/^\/[/*]/.test(s)) { code += blank; bare += blank; }
    else if (s.length > 1) { code += s; bare += s[0] + blank.slice(2) + s.at(-1); }
    else { code += s; bare += s; }
  }
  return {code, bare};
}
function check(src, r, test, world) {
  const {code, bare} = strip(src);
  const need = (ok, message) => { if (!ok) throw new CheckFail(message); };
  const tidy = x => {
    if (x.error) x.lines.push('(crashed: ' + (x.error.raw || x.error.help) + ')');
    if (!x.lines.length) x.lines.push('(nothing)');
    return x;
  };
  const main = build(src).module;
  const run = (...inputs) => {
    const x = execute(main, {inputs: inputs.map(String), world});
    need(!x.waiting, `I typed ${inputs.join(', ') || 'nothing'} and your program asked for more.`);
    return tidy(x);
  };
  // Runs the program with some of its starting variables set to other values.
  const withValues = (values, ...inputs) => {
    let s = src, b = bare;
    for (const [name, v] of Object.entries(values)) {
      const rest = `${esc(name)}\\s*((?:\\[[^\\]]*\\]\\s*)*)(=\\s*|\\{\\s*(?=[^}]*\\}\\s*[;,]))`;
      const m = b.match(new RegExp(`\\b(?:int|double|float|char|bool|long|short|unsigned|auto|size_t|\\w+_t)\\b[^;(){}]*?[\\s*&,]${rest}`)) || b.match(new RegExp(`(?:^|[^\\w.])(?!return\\b|else\\b|case\\b)[A-Za-z_][\\w:]*(?:<[^;=]*>)?[\\s*&]+${rest}`));
      need(m, `Keep a line near the top that makes ${name} and gives it a value, so I can try other values.`);
      const from = m.index + m[0].length, first = m[1].match(/^\[[^\]]*\]/)?.[0] || ''; let to = from, d = 0;
      while (to < b.length && !(d === 0 && /[;,}]/.test(b[to]))) { if ('({['.includes(b[to])) d++; if (')}]'.includes(b[to])) d--; to++; }
      // The size of an array is taken out, so the new values can be more or fewer.
      const at = m.index + m[0].length - m[2].length - m[1].length;
      const put = (t, w) => (first ? t.slice(0, at) + '[]' + t.slice(at + first.length, from) : t.slice(0, from)) + w + t.slice(to);
      s = put(s, v); b = put(b, String(v).replace(/"[^"]*"/g, q => '"' + ' '.repeat(q.length - 2) + '"'));
    }
    const shown = Object.entries(values).map(([k, v]) => `${k} = ${v}`).join(' and '), p = build(s, true);
    need(p.module, `I tried ${shown} and the program didn't compile. ${p.error?.help || ''}`);
    const x = execute(p.module, {inputs: inputs.map(String), world});
    need(!x.error, `I tried ${shown} and it crashed. ${x.error?.help}`);
    need(!x.waiting, `I tried ${shown} and your program asked for more input.`);
    return tidy(x);
  };
  // Swaps main() for one of ours, to try the learner's functions on their own.
  const test_ = (body, {top = '', inputs = [], world: w = world} = {}) => {
    const io = lang === 'c' ? '#include <stdio.h>\n#include <string.h>\n#include <stdlib.h>\n#include <stdbool.h>\n' : '#include <iostream>\n';
    const p = build(`#define main learner_main\n#line 1\n${src}\n#undef main\n${io}${top}\n#line 1 "check"\nint main(${lang === 'c' ? 'void' : ''}) {\n${body}\nreturn 0;\n}\n`, true);
    if (!p.module) {
      const m = p.error.raw, n = (m.match(/(?:undeclared (?:library )?(?:function|identifier)|unknown type name|undefined symbol:) '?([\w:]+)/) || [])[1];
      if (n) throw new CheckFail(`I can't find ${n}. Check the name is exactly right.`);
      const f = (m.match(/no member named '([^']+)' in '([^']+)'/)); if (f) throw new CheckFail(`I looked for something called ${f[1]} in ${f[2]}, and it isn't there yet.`);
      throw new CheckFail(`Your program runs, but I couldn't use it the way the task says. Check the names, the types and the order of the values. (${m.replace(/^error: /, '')})`);
    }
    const x = execute(p.module, {inputs: inputs.map(String), world: w});
    need(!x.waiting, "Your function asked for input. It should use what's in the brackets instead.");
    if (x.error) throw new CheckFail(`I tried your code with my own values and it crashed. ${x.error.help}`);
    return tidy(x);
  };
  const runWorld = w => execute(main, {world: w});
  // The body of one function, without notes.
  const body = name => {
    const m = bare.match(new RegExp(`\\b${esc(name)}\\s*\\([^;{}]*\\)[^;{}]*\\{`)); need(m, `I can't find a function called ${name}.`);
    let i = m.index + m[0].length, d = 1; const from = i; while (i < bare.length && d) { if (bare[i] === '{') d++; if (bare[i] === '}') d--; i++; }
    return bare.slice(from, i - 1);
  };
  // Runs with some answers and may still be waiting for more. For checks that play against the program.
  const run_partly = answers => tidy(execute(main, {inputs: answers.map(String), world}));
  const env = {need, run, run_partly, withValues, test: test_, runWorld, body, code, bare, src, out: r.out, lines: r.lines, world: r.world, events: r.events, blocks: r.blocks, borrowed: r.borrowed, segments: r.segments, closed: r.closed, headings: r.headings,
    has: re => re.test(bare), count: re => (bare.match(new RegExp(re.source, 'g')) || []).length,
    numbers: t => (String(t).match(/-?\d+(?:\.\d+)?/g) || []).map(Number), lastNumbers: x => (String(x.lines.at(-1)).match(/-?\d+(?:\.\d+)?/g) || []).map(Number),
    statements: (bare.match(/;/g) || []).length};
  try { new Function(...Object.keys(env), '"use strict";' + test)(...Object.values(env)); }
  catch (e) { if (e instanceof CheckFail) return e.message; return `Not quite yet. Something isn't what I expected. (${e.message})`; }
  return null;
}

/* ---------------------------------------------------------------- which line was it? */
// Some mistakes are noticed deep inside a library, which doesn't know the learner's line. Then the program is built again
// with a marker before each statement and run once more, with the same input and the same random numbers.
function findLine(src, how, raw) {
  const {bare} = strip(src), lines = src.split('\n'), stack = []; let before = '', round = 0, kind = '', parts = 0;
  const marked = bare.split('\n').map((b, i) => {
    const n = i + 1, t = b.trim(), start = b.length - b.trimStart().length, put = []; let m, sofar = before + ' ';
    if (stack.at(-1) && !round && t && !/^[}#{]/.test(t)) {
      if ((m = b.match(/^\s*(?:case\b(?:[^:]|::)*|default\s*):(?!:)/))) { if (b.slice(m[0].length).trim()) put.push([m[0].length, `kit_mark(${n}); `]); }
      else if (/[;{}]$/.test(before) || /^(?:case\b.*|default\s*):$/.test(before)) { if (!/^else\b/.test(t)) put.push([start, `kit_mark(${n}); `]); }
      else if (/(?:\)|\belse)$/.test(before) && !/^(?:if|for|while|do|switch|break|continue|else)\b/.test(t)) put.push([start + (/^return\b/.test(t) ? 6 : 0), ` kit_mark(${n}), `]); // the one statement of an if without { }
    }
    if (stack.at(-1) && (m = b.match(/\belse\s+(?!if\b|\{|return\b|for\b|while\b|break\b|continue\b)(?=\S)/))) put.push([m.index + m[0].length, `kit_mark(${n}), `]);
    for (let c = 0; c < b.length; c++) {
      const ch = b[c];
      if (ch === '(') {
        if (!round++) { kind = (sofar.match(/\b(if|while|for|switch)\s*$/) || [''])[0].trim(); parts = 0; if (kind && kind !== 'for') put.push([c + 1, `kit_mark(${n}), `]); }
      } else if (ch === ')') round--;
      else if (ch === ';' && round === 1 && kind === 'for' && !parts++ && /^\s*[^\s;]/.test(b.slice(c + 1))) put.push([c + 1, ` kit_mark(${n}), `]);
      else if (ch === '{') {
        const after = /\)\s*(?:const|noexcept|override|\s)*$|\)\s*:[^{}]*$/.test(sofar);
        stack.push(after || /\b(?:else|do)\s*$/.test(sofar) || (!!stack.at(-1) && /[;{}:]\s*$/.test(sofar)));
        if (after && !kind) put.push([c + 1, ` KIT_KEEP kit_mark(${n}); `]); // a function: the caller's line comes back when it ends
      } else if (ch === '}') stack.pop();
      sofar += ch;
    }
    if (t && !t.startsWith('#')) before = t;
    let line = lines[i]; for (const [at, text] of put.map((x, k) => [...x, k]).sort((x, y) => y[0] - x[0] || y[2] - x[2])) line = line.slice(0, at) + text + line.slice(at);
    return line;
  });
  const p = build(`${lang === 'cpp' ? 'extern "C" ' : ''}void kit_at(int);
static int kit_now; static void kit_mark(int n) { kit_at(kit_now = n); } static void kit_back(int *n) { kit_mark(*n); }
#define KIT_KEEP __attribute__((cleanup(kit_back))) int kit_was = kit_now;
#line 1
${marked.join('\n')}`, true);
  if (!p.module) return null; // no line is better than a wrong one
  const again = execute(p.module, how);
  return again.error?.raw === raw && (/stack smashing/.test(raw) ? again.was : again.at) || null; // smashing is noticed just after the caller's line came back
}

/* ---------------------------------------------------------------- one job */
let started = {};
function run(job) {
  const seed = job.seed ?? 7;
  // The clock starts at the same time on every replay, so a program that uses time() plays out the same way.
  if (started.seed !== seed) started = {seed, now: job.seed == null ? 1.767e12 : Date.now()};
  const missing = missingHeader(job.code), b = missing ? {error: missing} : build(job.code);
  if (b.error) { const {line, raw, help} = b.error; return {waiting: false, error: {line, raw, help}, events: [], out: '', checked: false, fail: null}; }
  const how = {source: strip(job.code).bare, inputs: job.inputs || [], world: job.world, seed, limit: LIMIT_MS, now: started.now}, r = execute(b.module, {...how, live: !!CKit.live});
  if (r.error?.raw && !r.error.line) r.error.line = findLine(job.code, how, r.error.raw);
  const res = {waiting: r.waiting, error: r.error, events: r.events, out: r.out, checked: false, fail: null};
  if (!r.waiting && !r.error && job.check) { res.checked = true; res.fail = check(job.code, r, job.check, job.world); }
  return res;
}
// The C++ library is loaded ready-made here, so a forgotten #include would go unnoticed. A real compiler would complain.
function missingHeader(src) {
  if (lang !== 'cpp') return null;
  const {code, bare} = strip(src), have = new Set([...code.matchAll(/^\s*#\s*include\s*[<"]([^>"]+)[>"]/gm)].map(m => m[1]));
  const std = /using\s+namespace\s+std\b/.test(bare);
  const names = {iostream: 'cout cin cerr', vector: 'vector', map: 'map', set: 'set', algorithm: 'sort max_element min_element count_if find_if any_of all_of', memory: 'unique_ptr make_unique shared_ptr make_shared', iomanip: 'setprecision setw setfill', numeric: 'accumulate', functional: 'function', random: 'mt19937 random_device uniform_int_distribution', array: 'array', optional: 'optional', sstream: 'stringstream ostringstream istringstream', string: 'string'};
  for (const [h, list] of Object.entries(names)) {
    if (have.has(h) || (h === 'string' && ['iostream', 'sstream', 'robot.h', 'turtle.h'].some(x => have.has(x)))) continue;
    const m = bare.match(new RegExp(`\\bstd\\s*::\\s*(${list.split(' ').join('|')})\\b`)) || (std && h !== 'functional' && h !== 'array' && bare.match(new RegExp(`(?:^|[;{}(,=!&|?]|<<|>>|\\breturn)\\s*(${list.split(' ').join('|')})\\s*(?=${/^(vector|map|set|array|optional|function|sstream|random)$/.test(h) ? '<' : '[<(]|<<|>>'})`)));
    if (m) return {line: bare.slice(0, m.index + m[0].lastIndexOf(m[1])).split('\n').length, raw: `error: no member named '${m[1]}' in namespace 'std'`, help: `${m[1]} comes from a library. Add #include <${h}> at the top.`};
  }
  return null;
}

// The files the compiler sees under /usr, unpacked from the .tar files. Text and libraries stay as views on one buffer.
function unpack(buffer, root) {
  const u = new Uint8Array(buffer), s = (o, n) => { let e = o; while (e < o + n && u[e]) e++; return text.decode(u.subarray(o, e)); };
  for (let o = 0; o + 512 <= u.length && u[o];) {
    const name = s(o + 345, 155) ? s(o + 345, 155) + '/' + s(o, 100) : s(o, 100), size = parseInt(s(o + 124, 12), 8) || 0;
    const parts = name.split('/').filter(p => p && p !== '.'), file = parts.pop(); let d = root;
    for (const p of parts) d = d[p] ??= {};
    if (u[o + 156] !== 53 && file) d[file] = u.subarray(o + 512, o + 512 + size);
    o += 512 + Math.ceil(size / 512) * 512;
  }
  return root;
}
// `get` fetches a file. Everything big is gzipped, and comes unpacked a bit at a time where the browser can do that.
async function plain(res, type) {
  if (res instanceof ArrayBuffer) return new Response(res, {headers: {'content-type': type}});
  if (typeof DecompressionStream === 'function') return new Response(res.body.pipeThrough(new DecompressionStream('gzip')), {headers: {'content-type': type}});
  return new Response(KitClang.gunzipSync(new Uint8Array(await res.arrayBuffer())), {headers: {'content-type': type}});
}
async function boot(l, tars, get) {
  lang = l;
  globalThis.KIT_FILES = async () => { const root = {}; for (const t of tars) unpack(await (await plain(await get(t), 'application/x-tar')).arrayBuffer(), root); return root; };
  globalThis.KIT_WASM = async () => {
    const mods = {};
    for (const n of ['core', 'core2', 'core3', 'core4']) {
      const r = await plain(await get(`llvm.${n}.wasm.gz`), 'application/wasm');
      mods[`llvm.${n}.wasm`] = await (WebAssembly.compileStreaming ? WebAssembly.compileStreaming(r) : r.arrayBuffer().then(b => WebAssembly.compile(b)));
    }
    return mods;
  };
  runLLVM = globalThis.KitClang.runLLVM;
  await runLLVM(null, {}, {});
}
globalThis.CKit = {boot, run, cc1, tool, unpack, build, live: false};
}
