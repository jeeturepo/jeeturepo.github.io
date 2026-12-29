// Checks TypeScript and turns it into JavaScript. Needs typescript.js, lib.js and kit-types.js first.
(function (root) {
'use strict';
const ts = root.ts, kit = root.kit, MAIN = 'main.ts';
const options = {target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.ES2020, moduleDetection: ts.ModuleDetectionKind.Force, moduleResolution: ts.ModuleResolutionKind.Classic,
  strict: true, noLib: true, types: [], sourceMap: true, newLine: ts.NewLineKind.LineFeed};
// Reading the type files is the slow part, so do it once.
const fixed = {'lib.d.ts': root.TS_LIB, 'kit.d.ts': root.KIT_TYPES};
for (const n in fixed) fixed[n] = ts.createSourceFile(n, fixed[n], ts.ScriptTarget.ES2022, true);

const B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
// Line in the JavaScript -> line in the TypeScript, both counting from 1.
function lineMap(mappings) {
  const map = []; let from = 0;
  mappings.split(';').forEach((row, i) => {
    for (const seg of row.split(',')) {
      const v = []; let shift = 0, n = 0;
      for (const c of seg) { const d = B64.indexOf(c); n |= (d & 31) << shift; if (d & 32) shift += 5; else { v.push(n & 1 ? -(n >> 1) : n >> 1); n = shift = 0; } }
      if (v.length > 3) { from += v[2]; map[i + 1] ??= from + 1; }
    }
  });
  return map;
}

function help(code, msg, line) {
  const t = line.trim(), q = [...msg.matchAll(/'([^']*)'/g)].map(m => m[1]);
  switch (code) {
    case 2322: return `This place is for ${say(q[1])}, but you're giving it ${say(q[0])}.`;
    case 2345: return `The function wants ${say(q[1])} here, but you're giving it ${say(q[0])}.`;
    case 2554: case 2555: return "The number of things in the brackets doesn't match what the function asks for.";
    case 2304: case 2552: return code === 2552 && q[1] ? `TypeScript doesn't know the name ${q[0]}. Did you mean ${q[1]}?` : `TypeScript doesn't know the name ${q[0]}. If it's text, it needs quotes. If it's a type, make it first.`;
    case 2339: return `There's no ${q[0]} on this. Check the spelling, or add it to the type.`;
    case 2551: return `There's no ${q[0]} on this. Did you mean ${q[2]}?`;
    case 2353: return `The type doesn't have anything called ${q[0]}. Check the spelling, or add it to the type.`;
    case 2561: return `The type has nothing called ${q[0]}. Did you mean ${q[2]}?`;
    case 2741: return `${q[0]} is missing. The type says it must be there.`;
    case 2739: case 2740: return 'Some parts that the type asks for are missing.';
    case 2588: case 2540: return "This can't be given a new value. Use let if it needs to change.";
    case 7006: return `Say what type ${q[0]} is, like ${q[0]}: number.`;
    case 7053: return "TypeScript can't be sure this name is in the object.";
    case 2532: case 18048: case 2533: case 18047: case 18049: return `${q[0] || 'This'} might be empty (undefined or null). Check it with an if first.`;
    case 2367: return "These two can never be the same, so this question makes no sense. Check the spelling.";
    case 2362: case 2363: case 2365: return "You can't do this maths with these types. Is one of them text?";
    case 2355: case 7030: return "The function promises to return something, but it doesn't always do it. Add a return.";
    case 2366: return "TypeScript sees a way to reach the end without a return. Make the last one an else, or a return with no if.";
    case 2693: return PLAIN[q[0]] ? `Put ${q[0]} in quotes here: "${q[0]}".` : `${q[0]} is only a type, so you can't use it as a thing. Write the object with { } instead.`;
    case 2663: return `Put this. in front: this.${q[0]}`;
    case 1015: return 'Use ? or = here, not both. With = the input is already optional.';
    case 1378: case 1375: case 1308: return 'await only works inside an async function.';
    case 2792: case 2307: return "This kit runs one file at a time, so there's no import.";
    case 2722: return 'This might be undefined, so it may not be a function. Check it with an if first.';
    case 2564: return `${q[0]} never gets a first value. Set it in the constructor.`;
    case 2451: case 2300: return `The name ${q[0]} is used twice. If you want to change a variable, leave out the let.`;
    case 2454: case 2448: return `${q[0]} is used before it has a value.`;
    case 2420: return 'The class is missing something that the interface asks for.';
    case 18046: return `TypeScript doesn't know what ${q[0]} is yet. Check it with typeof or instanceof first.`;
    case 2341: return `${q[0]} is private, so only code inside the class can use it.`;
    case 18004: return `There's no variable called ${q[0]}.`;
    case 2364: return 'One = stores a value. To compare two things, use ===.';
  }
  return 'The types here do not fit together. Read the message below slowly: it names the two things that clash.';
}
const PLAIN = {string: 'text (string)', number: 'a number', boolean: 'true or false (boolean)', undefined: 'nothing (undefined)', null: 'nothing (null)', void: 'nothing (void)', never: 'nothing at all (never)'};
const say = t => PLAIN[t] || (/^"[^"]*"$/.test(t) ? `the text ${t}` : t);

function compile(src) {
  const file = ts.createSourceFile(MAIN, src, {languageVersion: options.target, setExternalModuleIndicator: f => { f.externalModuleIndicator ||= true; }}, true);   // a module, so names like robot can be reused
  let js = '', map = null;
  const program = ts.createProgram(['lib.d.ts', 'kit.d.ts', MAIN], options, {
    getSourceFile: n => n === MAIN ? file : fixed[n], writeFile: (n, text) => { if (n.endsWith('.map')) map = JSON.parse(text); else js = text; },
    getDefaultLibFileName: () => 'lib.d.ts', useCaseSensitiveFileNames: () => true, getCanonicalFileName: n => n, getCurrentDirectory: () => '', getNewLine: () => '\n',
    fileExists: n => n === MAIN || n in fixed, readFile: () => undefined,
  }, compile.last);
  const problems = file.parseDiagnostics.length ? file.parseDiagnostics : program.getSemanticDiagnostics(file);
  compile.last = program;
  if (problems.length) {
    const d = problems[0], line = file.getLineAndCharacterOfPosition(Math.min(d.start || 0, src.trimEnd().length)).line + 1;
    const text = src.split('\n')[line - 1] || '', msg = ts.flattenDiagnosticMessageText(d.messageText, '\n');
    // Broken grammar: the JavaScript reader already explains that in plain words, unless it's new grammar.
    const names = {__proto__: null, print: 'use console.log().', input: 'use prompt().', len: 'put .length after the text or list.', str: 'use String(), or a template with backticks.', int: 'use Number().', range: 'use for (let i = 0; i < 5; i++).', True: 'write true, with a small t.', False: 'write false, with a small f.', None: 'write null or undefined.'};
    const name = (msg.match(/^Cannot find name '([^']+)'/) || [])[1];
    // Python's words for types, used where a type goes
    const TYPES = {__proto__: null, str: 'string', text: 'string', int: 'number', float: 'number', bool: 'boolean', list: 'string[] or number[]', array: 'string[] or number[]'};
    const inType = name && TYPES[name.toLowerCase()] && /[:|<]\s*$/.test(src.slice(0, d.start));
    const h = inType ? `TypeScript's word for this type is ${TYPES[name.toLowerCase()]}.` : file.parseDiagnostics.length ? kit.syntaxHelp(text, msg, src, line).replace(/JavaScript/g, 'TypeScript') : names[name] ? `That's Python. In TypeScript, ${names[name]}` : help(d.code, msg.split('\n')[0], text);
    return {error: {line, raw: `TypeScript ${d.code}: ${msg.split('\n')[0]}`, help: h}, all: problems.length};
  }
  program.emit();
  let any = false;
  (function look(n) { if (n.kind === ts.SyntaxKind.AnyKeyword) any = true; else ts.forEachChild(n, look); })(file);
  return {any, plain: ts.createPrinter({removeComments: true}).printFile(file), js: js.replace(/^export \{\};\n?/m, '').replace(/^\/\/# sourceMappingURL.*$/m, ''), map: lineMap(map.mappings)};
}
kit.useCompiler(compile); kit.compile = compile;
compile('let warm: number = 1;');   // so the first Run is quick
})(self);
