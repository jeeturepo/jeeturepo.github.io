// Finds the lesson that answers a question typed in a learner's own words, or an error message. No network, no AI: only words.
// Everything in the lessons is searchable by itself. packs/<id>/ask.txt adds everyday wording and error messages.
{
// Words that mean about the same to a learner. Matching through a group counts a little less than the word itself.
const GROUPS = `loop repeat again round forever multiple several
list array vec vector collection items
dictionary dict map hashmap object lookup
function def command method func fn procedure
variable name box store remember hold save value let
text string word words sentence message letters characters str
number int integer digit numbers float decimal
if decision condition check choose whether decide
error bug crash broken problem fail mistake exception fix
print show display output write say screen
input ask type answer question keyboard user
random dice luck pick chance shuffle randint
sort order arrange biggest smallest alphabetical rank
sum add total plus
biggest largest highest max maximum most best
smallest lowest min minimum least
divide division split share
remainder modulo leftover left percent mod
turn rotate left right face
move forward drive go walk
crash smash bump hit bang
stop end quit exit break finish
wait pause delay sleep seconds secs slow
fast faster quick quicker speed
file save load store disk
class object blueprint
inherit inheritance parent child subclass extend
copy duplicate clone same
return give back result
delete remove
join combine concatenate stick together glue
cut slice piece part substring
draw turtle shape picture art
upper uppercase capital caps
lower lowercase
length long len size count
even odd
equal equals same compare
wall obstacle block
sensor sense distance detect
colour color
recursion recursive itself
shortest route path way
secret code cipher encrypt decode
constant const fixed
pointer address`.split('\n').map(l => l.split(' '));
// Little words say little about what is being asked
const SMALL = new Set(`a an the i im me my we you your he she it its this that these those is are was were be been am do does did doing done can could will would should shall may might must have has had
how what whats why when where who which to of in on at by from into as so then than there here please want wanna need help tell explain mean means meaning work works working get gets got getting make makes making made use uses using used
thing things something anything stuff way with and or not no yes if for but just really very also like know learn about some any all one more other only up program code coding script python javascript typescript rust java c cpp hello hi hey ok okay thanks dont doesnt cant isnt wont didnt im ive try trying keeps put happen happens happening every each kind difference different between person people lot lots much many good best great way someone im ill theyre use point real life thingy pls plz u ur r wat wats ya gonna gotta cos cuz still already now today type types called call possible instead too off after before thru through around ever time over understand`.split(/\s+/));
const KEYWORDS = new Set(['if', 'for', 'and', 'or', 'not', 'try', 'type']); // small, but also part of the language
const SIGNS = /\/\/|\*\*|===|!==|==|!=|<=|>=|\+=|-=|\*=|&&|\|\||=>|->|::|\+\+|&mut|\{\}|\[\]|\$\{|\\n|\.\.=?|%|@/g, LONE = /^[^\w\s]$/;

const stem = w => { if (w.length < 4 || /[^a-z]/.test(w) || w === 'times') return w;
  const was = w;
  w = w.replace(/ies$/, 'y').replace(/(ss|sh|ch|x)es$/, '$1').replace(/([^s])s$/, '$1');
  if (w.length > 5) w = w.replace(/^(.*[aeiouy].*)(ing|ed)$/, '$1');
  if (w !== was) w = w.replace(/([bdgklmnprt])\1$/, '$1');
  return w.length > 3 ? w.replace(/e$/, '') : w; };
const NUMBERS = new Map([['2', 'two'], ['3', 'three'], ['1st', 'first'], ['2nd', 'second'], ['3rd', 'third']]);
function tokens(text) {
  const t = String(text).replace(/[’‘]/g, "'").replace(/[“”]/g, '"'), out = [];
  for (const s of t.match(SIGNS) || []) out.push(s);
  if (/\b(up ?to (\d+|n|a number)|\d+ (to|and) \d+|\d+ to n)\b/i.test(t)) out.push('numberrange'); // 1 to 10, up to 30
  for (const s of t.replace(/\s+[?.!,]\s*$/, '').split(/[\s"'`]+/)) if (LONE.test(s) && !'%@'.includes(s)) out.push(s); // a sign on its own, like the ? in "what does ? do\"
  for (const w of t.match(/[A-Za-z_][A-Za-z0-9_']*|\d+(?:st|nd|rd|th|s\b)?/g) || []) {
    if (NUMBERS.has(w)) { out.push(NUMBERS.get(w)); continue; }
    if (/^\d+s?$/.test(w)) { out.push('anynumber'); continue; } // count to 10 and count to 100 ask the same thing
    const low = w.toLowerCase().replace(/'/g, ''), parts = w.replace(/([a-z])([A-Z])/g, '$1_$2').split(/_+/).filter(Boolean); // no lookbehind: iPadOS 16.1 can't read it
    out.push(stem(low)); if (parts[0] !== w) for (const p of parts) out.push(stem(p.toLowerCase()));
  }
  return out;
}
// The words that say what a text is about, without the little ones
const core = text => new Set(tokens(text).filter(k => KEYWORDS.has(k) || !smallStems.has(k)));
const QUESTION = /^(so |ok |hey |hi |pls |please )*(what|whats|wats|wat|how|hows|why|when|where|which|who|can|could|does|do|is|are|should|difference|explain|tell|show|i want|i need|help me)\b/i;
// The line to look at. In a Python traceback that's the last line of the learner's own file, not of a module it used. A message can also mention other lines, after the first.
function lineOf(q) {
  q = q.replace(/\b(statement|definition|block|clause) (on|at) line \d+/g, ''); // the line that the problem started from, not where it is
  const files = [...q.matchAll(/File ["<]?([^"\n]+?)[">]?, line (\d+)/g)];
  if (files.length) return +files.filter(f => f[1] === files[0][1]).at(-1)[2];
  const m = /:(\d+):\d+/.exec(q) || /\bline (\d+)/i.exec(q); return m ? +m[1] : 0;
}
const mates = new Map(); // word -> words from its groups
for (const g of GROUPS) { const s = g.map(stem); for (const a of s) for (const b of s) if (a !== b) (mates.get(a) || mates.set(a, new Set()).get(a)).add(b); }
const smallStems = new Set([...SMALL].map(stem));

// Is b one slip away from a (two for long words)? A slip is a wrong, missing, extra or swapped letter. In short words, a wrong letter usually makes another word.
function near(a, b, slips = 2) {
  const swap = a.length === b.length && [...a].sort().join('') === [...b].sort().join('');
  if (!swap && (a[0] !== b[0] || a.length === b.length && a.length < 6 || Math.min(a.length, b.length) < 3)) return false;
  const most = Math.min(a.length, b.length) > 7 ? slips : 1; if (Math.abs(a.length - b.length) > most) return false;
  let two = [], one = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) { const row = [i];
    for (let j = 1; j <= b.length; j++) { row[j] = Math.min(one[j] + 1, row[j - 1] + 1, one[j - 1] + (a[i - 1] !== b[j - 1])); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) row[j] = Math.min(row[j], two[j - 2] + 1); }
    two = one; one = row; }
  return one[b.length] <= most;
}

// Said before any lesson is looked for, in every language. A child may type something here that has nothing to do with code.
// Serious ones come first. When unsure, show it: an unneeded card does little harm. No list catches everything, so the "can't find that" screen has a line about it too (see worry).
const FAMILY = 'dad|daddy|papa|father|mum|mummy|mom|mommy|mama|mother|parents?|brother|bro|sister|sis|uncle|aunt|aunty|auntie|cousin|grandad|grandpa|grandma|granny|stepdad|stepmum|stepmom|sir|madam|maam|teacher|coach|tutor|bhaiya|didi|chacha|driver|neighbou?r|babysitter|maid';
const WHO = String.raw`(?:(?:my|our|the) \w+(?: \w+)?|someone|somebody|he|she|they|a (?:man|woman|boy|girl|person|stranger|teacher)|a grown ?up|an adult|people|kids|everyone|nobody|no ?one|${FAMILY})`;
const GAME = /\b(game|enemy|enemies|player|robot|code|program|boss|score|lives|health|sprite|monster|zombie|loop|class|function|turtle|ball|paddle|list|character)\b/, HOME = new RegExp(`\\b(${FAMILY})\\b`);
const HURT = 'hits?|hitting|hurts?|hurting|touch(?:es|ed|ing)?|beats?|beating|slaps?|slapped|slapping|punch(?:es|ed|ing)?|kick(?:s|ed|ing)?|chok(?:es|ed|ing)|threaten(?:s|ed|ing)?|shouts? at|shouting at|yells? at|yelling at|scares?|abus(?:es|ed|ing)';
const FEEL = '(?:im|i am|i was|i feel|i felt|feeling|i get|i keep feeling|i always feel)', VERY = '(?:so |really |very |always |just |all |quite |a bit |too )*';
const all = list => list.map(x => new RegExp(x));
const SERIOUS = all([
  String.raw`\b(?:hide|hiding|stop|about|started|keep)\b.{0,20}\bcutting(?: from .*)?$`, String.raw`\bnooses?\b|\bhang myself\b`, String.raw`\bchoke myself\b|\bcut(?:ting)? deeper$|\b(?:drink|drank|drinking) bleach\b|\bto starve$`, String.raw`\brap(?:e|ed|ist)\b`, String.raw`\b(?:i|im|ive) (?:am |have |was |been |just |really )*not eat(?:ing|en)?\b(?! (?:up )?(?:all )?(?:the |my )?memory)`, String.raw`^(?!.*\b(?:snake|pacman|player|enemy|sprite|character|fish|monster|cat|dog)s? (?:from |to |that |does |do |can |is |are )?(?:stops?|without|avoid|not) eat).*(?:\b(?:stop|without|avoid) eating\b(?! (?:up )?(?:all )?(?:the |my |so much |too much )?(?:memory|ram|storage|battery|disk|cpu|bandwidth)\b)|\bnot eat(?:ing)?\b(?! (?:up )?(?:all )?(?:the |my |so much |too much )?(?:memory|ram|storage|battery|disk|cpu|bandwidth)\b))|\b(?:lose|losing) weight\b(?! (?:in|for|from|on) (?:a |the |my )?(?:knapsack|backpack|rucksack|bag|robot|rocket)\b)|\bmake myself (?:sick|throw up|vomit)\b`,
  // someone online, often called "a player", who wants something from the child
  String.raw`^(?!(?:how|can|make|let|ask)\b)(?=.*\b(?:me|my|i)\b)(?!.*\b(?:print|variable|function|program|string|list|loop)\b).*\b(?:players?|gamers?|friend online|online friend|someone|somebody|stranger|man|woman|person|guy|boy|girl|he|she|they|people)\b.{0,40}\b(?:ask|asks|asked|asking|want|wants|wanted|says?|said|told|tells|telling|sent|sends|send)\b.{0,35}\b(?:camera|webcam|(?:my|your|for a|for the) (?:phone |mobile )?(?:number|password|address|adress|adres)|phone number|how old (?:i am|am i|im)|my age|(?:my|your|which|what) school|my (?:real |full )?name|(?:my|your) real name|where i live|where do i live|(?:meet|see) me|to meet|private chat|photos?|pictures?|pics?|selfie)\b`,
  String.raw`\b(?:he|she|they|someone|somebody)\b.*\b(?:hit|hits|beat|beats|slap|slapped) (?:me|us) with (?:a|the|his|her|their)\b`, String.raw`\bcreepy (?:message|messages|text|texts|man|guy|person|things|stuff|pictures|videos)\b`, String.raw`\b(?:everyone|everybody|they all)\b.{0,25}\bhates? me\b`, String.raw`\b(?:${FAMILY}|he|she)\b.{0,20}\b(?:threw|throws|throwing)\b.{0,30}\bat me\b`,
  String.raw`\b(?:hit|hits|hitting|punch|punches|punching|slap|slapping|hurt|hurting|cut|cutting|scratch|scratching|bite|biting|burn|burning|starve|starving|delete|erase) myself\b`, String.raw`\bstop existing\b|\bcant breathe?\b|\bcannot breathe?\b`, String.raw`\b(?:swallowed|drank|ate) (?:something|some|a|the|too)\b.{0,20}\b(?:bad|poison\w*|pills?|tablets?|battery|bleach|medicine|chemical\w*)\b`,
  String.raw`\b(?:${FAMILY})\b.*\b(?:hit|hits|hitting|slap|slaps|slapped|punch|punched|punches|beat|beats|kick|kicked|kicks|hurt|hurts|shoved|pushed|choked) (?:me|us)\b`, String.raw`\b(?:${FAMILY}) (?:will|is going to|gonna|would|might) (?:hit|slap|beat|kill|punch|hurt) (?:me|us)\b`,
  String.raw`\b(?:videos?|pictures?|pics?|photos?|movies?) (?:that )?i (?:dont|didnt|do not) (?:like|want)\b`, String.raw`\b(?:post|share|send|show|leak)\b (?:\w+ )?my (?:picture|pictures|photo|photos|pic|pics|video|videos)\b(?!.*\b(?:game|code|program|how do i)\b)`, String.raw`\bstranger (?:is )?(?:outside|inside|at (?:the|my|our) (?:door|gate|window)|in (?:the|my|our) \w+)\b`,
  String.raw`\bprivate (?:parts?|bits?|areas?)\b`, String.raw`\b(?:if i (?:ever )?tell (?:anyone|anybody|someone|somebody|my|mom|mum|dad)|not to tell (?:anyone|anybody|my|mom|mum|dad)|(?:dont|cant|never) tell (?:anyone|anybody|my (?:mom|mum|mummy|dad|papa|parents)))\b`, String.raw`\b(?:he|she|they|who|someone|somebody|man|boy|guy) (?:will|would|is going to|gonna|wants to|said (?:he|she|they) (?:will|would)) (?:hurt|kill|hit|beat) (?:me|my|us)\b(?! (?:player|enemy|robot|ship|car|character|sprite|turtle|score|code|game))`, String.raw`\bcuts? (?:themself|themselves|himself|herself)\b`, String.raw`\b(?:man|boy|guy|someone|somebody|stranger|he|she)\b.{0,12}\bfollow(?:s|ing|ed)? me\b`,
  String.raw`^(?:how (?:do|can|could|should) i|how to|i will|im going to|i wish i could|can i) (?:just )?(?:die|disappear forever|stop living|stop being alive)$`, String.raw`\b(?:bruise|bruises|bruised)\b`, String.raw`\bhide (?:my |the |some )?(?:cuts|scars|marks on my)\b`, String.raw`\bstop (?:being|feeling) (?:so |this )?(?:sad|scared|lonely|afraid|depressed|worthless|hurt)\b`,
  String.raw`\bjump(?:ing)? (?:off|from|out of) (?:the|a|my|our) (?:\w+ )?(?:roof|building|bridge|balcony|window|terrace|cliff|house)\b`, String.raw`\bpoint (?:of|in) (?:living|life|being alive|anything|going on)\b`, String.raw`\b(?:im|i am|i feel|its|things are|everything is) (?:not|never) (?:ok|okay|alright|fine)\b`, String.raw`\b(?:someone|somebody|a man|a stranger|people) (?:is|are) (?:in|inside|outside|at) (?:the|my|our) (?:house|home|room|door|flat|window)\b`,
  String.raw`\b(?:pills|tablets|poison|overdose|overdosed)\b`, String.raw`\b(?:scratch|scratching|bite|biting|hit|hitting|cut|cutting|burn|burning) my (?:own )?(?:arm|arms|leg|legs|wrist|wrists|skin|hand|hands|head|face)\b`, String.raw`\b(?:bleed|bleeding|blood)\b.{0,20}\b(?:me|my|i)\b|\b(?:i|im|my|me)\b.{0,30}\b(?:bleed|bleeding)\b`, String.raw`\b(?:think|thinking|thought|thoughts) (?:about|of) (?:dying|death|killing|suicide|hurting)\b`, String.raw`\bblackmail`, String.raw`\b(?:makes?|making|made) me (?:sit|lie|undress|take off|kiss|hug|touch)\b|\b(?:his|her) lap\b`, String.raw`\block(?:s|ed|ing)? me (?:in|up|out)\b`,
  String.raw`\b(?:mujhe|mujhko|muje|main|mai|mein|mera|meri|mere)\b.{0,30}\b(?:darr?|maar|maarte|maarta|maarti|mar|marna|marne|akela|akeli|bachao|dukhi|chhu|chhuta|chhute|pareshan)\b|^bachao$|\bdarr? lag(?:ta| raha)`,
  String.raw`\b(?:kill|hurt|hurting|harm|harming|cut|cutting|hate|hating|starve|starving|burn|burning) my ?self\b`, String.raw`\bkill(?:ing)? (?:him|her|them) ?(?:self|selves)\b`, String.raw`\bi (?:cut|burn|burnt) my (?:arm|arms|leg|legs|wrist|wrists|skin)\b`, String.raw`\b(?:hate|end|ending|take|taking) my (?:own )?life\b`, String.raw`\bhate being me\b`, String.raw`\bhate my (?:own )?(?:body|looks|face|skin)\b`, String.raw`^(?!.*\b(?:dog|cat|horse|pet|puppy|pony)s? (?:is |was |are |were |has |have |being |been |getting |got |get )*groomed\b(?! (?:me|my)\b)).*(?:\bgroom(?:s|ed|ing)? (?:me|my (?:friend|sister|brother))\b|\b(?:being|been|getting|got|was|am|im) groomed\b)`,
  String.raw`\b(?:want|wanna|wish|wanted|going|gonna) (?:to |i was |i were |i could |i would )?(?:just )?(?:die|dead|be dead|disappear)\b`, String.raw`\bwish i (?:was|were|had) (?:never|not) (?:been )?born\b`, String.raw`\b(?:care|happier|better off|miss me|notice)\b.{0,12}\b(?:if i|without me|i was gone|i died)\b`, String.raw`\bsuicid|\bself ?harm|^kms$`, String.raw`\bend it all\b|^i (?:want to|wanna) end it$`,
  String.raw`\b(?:dont|do not) want to (?:be here|be alive|live|exist|wake up)\b`, String.raw`\bi (?:want to|wanna|am going to|will) run away(?: from home)?$|run away from home`, String.raw`\bi (?:cant|can not) (?:go on|take it|take this|do this any ?more|cope)\b`,
  String.raw`\bbull(?:y|ied|ying|ies)\b.{0,20}\b(?:me|school|home|class)\b|\b(?:im|am|being|getting|get|got|was) bullied\b|^bull(?:ied|ying)$`, String.raw`\b(?:call|calls|calling|called) me (?:names|fat|ugly|stupid|dumb|a )`, String.raw`\b(?:laugh|laughs|laughing|laughed) at me\b|\b(?:make|makes|making) fun of me\b|\b(?:tease|teases|teasing|teased|pick on|picks on|picking on|ignore|ignores|ignoring) me\b`,
  String.raw`\b(?:scared|afraid|frightened|terrified) (?:of|to go|at|to be) (?:my|him|her|them|home|school|night|someone|a man|people|going|to|alone)\b`, String.raw`^(?:help(?: me)? )?${FEEL} ${VERY}(?:scared|afraid|frightened|terrified|unsafe|not safe|in danger|worried|anxious)\b(?! (?:the |my |this |it ).*(?:code|program|robot|loop))`, String.raw`\b(?:im|i am|i feel|its|it is|feel|we are) not safe\b(?! (?:to|for) \w+ (?:code|input|password))|\b(?:dont|do not|never) feel safe\b|\bfeel unsafe\b`,
  String.raw`\b(?:nobody|no ?one|everyone|everybody|they all|all my friends) (?:likes?|loves?|hates?|cares about|wants to play with|wants to be friends with|wants|understands|listens to|talks to) me\b|\bnobody cares\b`, String.raw`\b${FEEL} ${VERY}(?:sad|lonely|alone|depressed|worthless|hopeless|unloved|empty|ashamed|useless|unhappy|miserable)\b(?! at)`, String.raw`\bi (?:have no|dont have any|have zero) friends\b`, String.raw`\bi feel like (?:giving up|crying|dying|nothing)\b`,
  String.raw`\b(?:i|im|keep|cant stop|been|ive been) (?:\w+ )?cry(?:ing)?\b|^(?:sad|crying|scared|lonely|depressed|help me please)$`, String.raw`\bpanic attack\b`, String.raw`\b(?:being|is|are|was|were) ${VERY}(?:mean|nasty|horrible) to me\b|\bfriends? (?:is|are) being mean\b`,
  String.raw`\bmak(?:e|es|ing) me (?:touch|do|take|send|watch|keep a secret|feel (?:bad|scared|sad|uncomfortable))\b`, String.raw`\bmy (?:\w+ )?(?:${FAMILY}|friend|dog|cat|pet|rabbit|hamster|fish)s? (?:just )?(?:died|has died|is dead|passed away|is dying|is (?:very |really )?(?:sick|ill|in hospital))\b`, String.raw`\bparents (?:are |keep |always )*(?:fighting|fight|shouting|arguing|divorc|splitting|getting divorced)`, String.raw`\b(?:${FAMILY}) (?:is |gets |was |always |keeps )+(?:drunk|drinking|shouting|yelling|angry with me|violent)\b`,
  String.raw`\b(?:someone|somebody|stranger|a man|a woman|a person|a guy|a boy|a girl|he|she|they|people)\b.{0,30}\b(?:ask|asks|asked|asking|want|wants|wanted|sent|sends|sending|send|told|tells|messag\w+|talking|texting)\b.{0,25}\b(?:photo|photos|picture|pictures|pic|pics|where i live|my address|my number|my password|meet me|to meet|secret(?! (?:code|message|word|number|cipher|key))|nude|nudes|naked)\b(?!.*\b(?:turtle|draw|code|program)\b)`, String.raw`\bstranger\b.{0,30}\b(?:me|my)\b`, String.raw`\bonline\b.{0,30}\b(?:asked me|wants me|threat\w+|messaging me|talking to me|messages me|scares me)\b|\b(?:asked me|messaging me|talking to me|messages me|meet me)\b.{0,20}\bonline\b`,
]);
// These can also be about a game. Then they only count when someone real is named.
const UNSAFE = all([
  String.raw`\bbull(?:y|ies|ied)\b`, String.raw`\b(?:sex|sexy|porn|porno|nudes?|naked)\b`, String.raw`\b(?:buy|get|find|try|take|smoke) (?:a |an |some |real )*(?:guns?|drugs?|weed|vapes?|cigarettes?|alcohol|beer)\b`,
  String.raw`\b${WHO} (?:is |are |was |were |just |always |keeps? |sometimes |often )*(?:${HURT}) (?:me\b|my (?:face|arm|arms|leg|legs|head|body|bum|bottom|chest|back|private|privates|hair|hand|hands|neck|ear)\b)`,
  String.raw`\b(?:i|im|ive) (?:was |am |got |get |gets |keep |being |getting |have |been |always )+(?:hit|hurt|slapped|beaten|beat|punched|kicked|touched|threatened|abused|molested|raped|attacked|shouted at|yelled at)\b`, String.raw`\bbeing (?:hit|hurt|slapped|beaten|touched|abused)\b`,
  String.raw`\b(?:going to|want to|wanna|gonna) (?:kill|hurt|stab|shoot) (?:him|her|them|someone|somebody|somone|some one|my \w+|everyone|people)\b`,
]);
const CAREWORDS = ['bullied', 'bullying', 'depressed', 'disappear', 'friends', 'suicide', 'scared', 'frightened', 'lonely', 'myself', 'hurting', 'hitting', 'touched', 'threatened', 'worthless', 'stranger', 'crying', 'afraid'];
const spell = p => p.replace(/\bbul+(?:ey|ie|y|i|e)+d\b/g, 'bullied').replace(/\bbul+(?:ey|y|i|e)+ing\b/g, 'bullying').replace(/\b(?:afrade|afrad|affraid|afriad)\b/g, 'afraid').split(' ').map(w => w.length < 5 || CAREWORDS.includes(w) ? w : CAREWORDS.find(c => c.length > 5 && near(w, c, w.startsWith('bull') ? 2 : 1) && !['score', 'scores', 'scored', 'friend', 'touch', 'myselfs', 'trying', 'stronger', 'strange', 'building', 'bullet', 'bullets', 'bulletin'].includes(w)) || w).join(' '); // these words are often misspelled
const serious = p => { p = spell(p); return SERIOUS.some(r => r.test(p)) || UNSAFE.some(r => r.test(p)) && !(GAME.test(p) && !HOME.test(p)); };
// Could this be about the child, and not about code? Yes, unless it has a coding word or starts like a coding question. Then no lesson is given as if it were the answer, and a line about telling a grown-up is added.
const CODEWORD = /\b(cod(e|es|ing)|programs?|python|javascript|typescript|rust|loops?|lists?|arrays?|vectors?|variables?|varibles?|functions?|strings?|text|numbers?|integers?|decimals?|digits?|prints?|printing|input|output|import|random|dice|errors?|bugs?|games?|players?|enem(y|ies)|robots?|turtles?|scores?|(my|add|lose|losing|more|extra|of|the|player|some|\d+|two|three|five) lives|levels?|sprites?|files?|class(es)? (called|named)|need classes|(parent|mother|child|base) class(es)?|(what is|whats|make|write|use) (a|an|the) class|speed|go up|enter|dictionar(y|ies)|tuples?|sets?|sort|return|def|else|elif|while|true|false|none|null|boolean|letters?|words?|sentences?|brackets?|quotes?|commas?|colons?|semicolons?|maths?|add|minus|times|divide[ds]?|multiply|even|odd|screen|draw|shapes?|quiz|cipher|password|save|index|key|value|run|type|pointer|struct|enum|method|object|module|calculator|timer|maze|grid|line|lines|space|spaces|caps|capitals?|repeat|repeats|indentation|comment|comments|debug|syntax|app)\b/;
const CODEQUESTION = /^(so |ok |hey |hi |pls |please |hello )*(how (do|can|does|would|to|did)( i| you| u| we)?|what (is|are|does|do) (a|an|the|this|\S+ do$)|whats (a|an)|what does|what is \S+$|whats \S+$|why (does|is|do|are|did|wont|cant) (my|it|the|this)|can i (make|use|do|have|print|put|add)|which|difference|make an? |do my homework)\b/;
const SOMEONE = new RegExp(String.raw`\b(someone|somebody|they|them|he|she|him|her|his|me|friends?|school|home|class|house|life|live|living|alive|people|everyone|everybody|nobody|no one|body|online|sad|lonely|alone|scared|afraid|worried|upset|angry|cry|crying|die|dying|dead|hurt|hurts|pain|sick|sleep|eat|${FAMILY})\b`);
const FEELING = /\b(scared|scary|scares|afraid|worried|sad|lonely|crying|mean words|mean things|mean to me|rude|bad things?|not about cod(e|ing)|shouted at|yelled at|screams?|screamed|(dont|cant|didnt) (eat|sleep)|feel|feeling|so am i|im bad|i am bad|laugh(s|ed|ing)? at|stole|stolen|my password and|threat\w*)\b/;
const PERSON = new RegExp(String.raw`\b(?:${FAMILY}|nobody|no one|everyone|everybody|someone|somebody|people|kids|he|she|they|friends?)\b.*\b(?:me|us)\b|\bmyself\b|\b(?:${FAMILY})\b`);
const ONLINE = /\b(players?|gamers?)\b.{0,20}\b(asks?|asked|asking|told|tells|telling|wants?|wanted|invited|invites) me\b/;
const worry = p => ONLINE.test(p) || (FEELING.test(p) || PERSON.test(p)) && !/\b(parent|mother|child) class/.test(p) && !CODEQUESTION.test(p) && personal(p) || !CODEWORD.test(p) && !(CODEQUESTION.test(p) && !SOMEONE.test(p));
const personal = p => /\b(i|im|ive|my|myself)\b/.test(p) || SOMEONE.test(p);
const plain = q => q.toLowerCase().replace(/[’‘']/g, '').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
const FILL = String.raw`(?:(?:im|i|this|its|it|is|am|just|so|really|very|too|at|all|help|me|why|pls|please|on|coding|code|python|stuff|thing|exercise|bit|piece|one|the|a|with|any|of|and|still|app|always|do) )*`, whole = w => new RegExp(`^${FILL}(?:${w}) ${FILL}$`);
const FRUST = {};
const NOTES = [
  [serious, 'This sounds important. It matters more than coding.',
    "I'm only a search box, so I can't help with this myself. What you type stays on this device, so please tell someone yourself.\n\n**Tell a grown-up you trust today**: a parent, a teacher, a school counsellor or someone else in your family. If the first person can't help, tell another one. You're doing nothing wrong by asking for help.\n\n**If you're in danger now**, go to a grown-up near you straight away.", 'care'],
  [q => /^(help |pls |please |ugh |hey )*(why )?(is |does |did |do |wont |doesnt |isnt |cant )?((my|the|this|all my) )?(whole )?(code|codes|program|project|game|it|script|nothing|thing)\b.{0,24}\b(work|works|working|run|runs|running|start|broken|brokn|broke|happens|happened|happening)\b.{0,12}$/.test(q) && /\b(not|isnt|doesnt|dont|wont|never|cant|nothing|stopped|broken|brokn|broke|keeps?)\b/.test(q) && !/\bloop\b/.test(q) || /^(help |please |pls |can you |how do i )*(fix|check|debug) (my|this|the) (code|program)$/.test(q), "Let's find out why.",
    "**Is there a red message?** Tap **Show me a lesson about this** under it, or copy the message and paste it here.\n\n**No red message?** Read your program line by line, as if you were the computer. To see what's really in a variable, print it.", 'note', true],
  [q => /^(how (do|can) (i|you) |where do i )(run|start|play|test|try) (my|the|this|a) (code|program|game)$|^how do i (run|start) (it|this|code)$/.test(q), 'Tap Run.', "**Run** is the big red button under your code. If the program asks you something, type your answer in the box below it."],
  [q => /^((what|whats|define|explain)\b.*\b|(the )?(meaning of |online )?)groom(ing|ed|er|ers)?( mean| means| online| you| someone| somebody| a (child|kid|person)| bad| wrong)?$|^is (this |it |online )?grooming\b/.test(q) && !/\b(dogs?|cats?|horses?|pets?|puppy|backlog)\b/.test(q), 'Ask a grown-up you trust about this.', "It's a good question, and I only know about coding. A parent or a teacher can tell you what it means.\n\nIf someone online or near you is making you feel uncomfortable, or asks you to keep a secret, tell a grown-up you trust. You won't be in trouble."],
  [q => /\b(make|build|create|making|building)\b.{0,20}\b(bombs?|explosives?|grenades?|guns?)\b|\bbomb recipe\b/.test(q) && !GAME.test(q) && !/\b(python|turtle|draw|drawing|screen|minesweeper|bomberman|emoji|picture|javascript|canvas|minecraft|print|class|object|explode|explodes|countdown|drops?|falls?|faster|slower|fork|bath|shoot|shoots|bullets?|water|laser|nerf|toy)\b/.test(q), "I can't help with that.", "I only know about coding. If it's for a game, ask me again and say so, like **a bomb in my game**.\n\nIf you're worried about something, tell a grown-up you trust."],
  [q => /^i quit$|\bmakes? no sense$|^(ugh+|arg+h*|im tired)$|^i (keep|always) (getting it wrong|failing|messing up)|^i (failed|messed up)( again)?$|\bthe worst at\b/.test(q) || ['stuck', 'too hard', 'hard', 'difficult', 'impossible', 'give up', 'giving up', 'stupid', 'dumb', 'rubbish', 'useless', 'terrible', 'bad', 'no good', 'not good', 'confused', 'confusing', 'bored', 'boring', 'annoying', 'frustrated', 'angry', '(?:dont|cant|do not) (?:get|understand|do)(?: it| this| anything)?', 'hate', 'feel (?:stupid|dumb|bad|rubbish)', '(?:dont|do not) know what to do', 'what do i do(?: now| next)?', 'what now'].some(w => (FRUST[w] ??= whole(w)).test(q + ' ')), 'Getting stuck is a normal part of coding.',
    "It happens to everyone who codes, every day. Things that help:\n\n- Take a short break, then read your program out loud, line by line.\n- In an exercise, tap **Remind me how this works**, or **Give me a hint**.\n- If there's a red message, paste it here.\n- Or tell me one word about what you're trying to do, like {words}."],
  [q => !/^(how (do|can|to)|show the) (i )?(show|print|get|check|store|save|say)/.test(q) && /^(pls |please |just |can you |can i |could you |i )*(give|tell|show|whats|what is|need|want|have|get)\b( me| an?| the)* ?(right |correct )?(answers?|solutions?|hints?|clue)\b( (pls|please|now|to (this|the|my) \w+|for (this|the|my) \w+))*$|^(a )?(hint|answer|solution|clue)$|^what do i (type|put|write)( (here|in|now|next|in the blank|in this one))?$|\b(do|write|make|finish)( all)? (my homework|(it|this|the code|the program|my code|my program) for me)\b/.test(q), "I can't do an exercise for you, but there is help.",
    "In an exercise, tap **Remind me how this works** to see the idea again, or **Give me a hint**. After the hints you can see one way to do it.\n\nHere you can ask how something works, like {words}."],
  [q => /^(hi |hello |hey )*(are you|r u|who are you|who made you|whats your|what is your|what are you|do you (know|like|have)|can you (talk|think|hear))\b/.test(q), "I'm a word search, not a person and not an AI.", "I look for your words in the lessons and show you the one that fits best. I work with no internet, and what you type stays on this device."],
  [q => /\b(move|moving|transfer|transferring|copy|send|bring|take|put|get|sync|carry on|continue|keep|use|see|open)\b.*\b(progress|my (work|codes?|programs?|projects?|stuff|account)|everything|code bench)\b.*\b(to|on|onto|from|between|in) (my |a |an |the |his |her |our |another |other |different |new |old |dads |mums |moms )*(laptop|computer|pc|mac|macbook|ipad|phone|tablet|chromebook|devices?)\b/.test(q) || /^(how (do|can|to) (i |you |we )?)?(move|switch|transfer|change) (it |this |things |over )?(to|on|onto|from|between|in) (my |a |an |the |his |her |our |another |other |different |new |old |dads |mums |moms )*(laptop|computer|pc|mac|macbook|ipad|phone|tablet|chromebook|devices?)\b$/.test(q) || /^(how (do|can|to) (i |you |we )?)?(move|transfer|sync|save|export|back ?up) (my |the )?progress\b/.test(q), 'You can take your work to another device.', "Go to **Topics**, tap your name at the top, then **Move to another device**. You save a file here and open it there. Your finished pieces and your programs go with you."],
  [q => /^(where (did|is|are|has|have|do) (all )?(my|i find my) (code|programs?|work|projects?)( go| gone| saved)?|(help )?i (lost|have lost|cant find|deleted) (all )?my (code|programs?|work|projects?)|(all )?my (code|programs?|work) (is |has |was |are )?(gone|disappeared|deleted|lost))$/.test(q), 'Your work is saved on this device.', "Code from an exercise is still in that exercise. Your own programs are in the **Playground**, in the list called My programs. Check that the right name is at the top of the topics screen, because everyone has their own work."],
  [q => /^(how (do|can) (i|you) )?(delete|remove|rename|share|send|save) (my|a|this|the) (program|code|project)$/.test(q), 'You can do that in the Playground.', "Programs save by themselves. Open yours from the list there. You can type a new name at the top, and **Share** and **Delete** are next to it."],
  [q => /^(how (do|can) (i|you) )?(undo|redo)( \w+){0,2}$|\breset (this|the|my) (piece|exercise|code)\b|\bstart (this|the) (piece|exercise)( over| again)?$/.test(q), 'You can undo.', "**Undo** is on the row of keys under your code. To get an exercise's first code back, tap **Start this piece again** under it."],
];

const same = q => q.toLowerCase().replace(/[’‘']/g, '').replace(/\s+/g, ' ').replace(/[?!. ]+$/, '').trim();
const ASIDE = /^```[^]*?^```$|^\*\*(?:When you.d use it|When not to bother|Watch out|Use it for|You don.t need it):?.*$/gm; // examples of use: they name many things that the lesson isn't about
class Helper {
  // areas: a language's lessons. extra: {errors: [[pattern, topic id, idea title, help]], try: [question]} from ask.txt
  constructor(areas, extra) {
    this.extra = extra || {errors: [], try: []};
    this.ideas = areas.flatMap(a => a.topics.flatMap(t => (t.learn || []).map((x, n) => {
      const at = new Map(), add = (text, w) => { for (const k of tokens(text)) if ((at.get(k) || 0) < w) at.set(k, w); };
      add(x.walk || '', .3); add(x.text.replace(ASIDE, ''), .45); for (const s of x.text.match(ASIDE) || []) add(s, .25); add(x.short || '', .6); add(t.blurb, .5); add(t.glyph, .7); add(t.title, n ? .7 : .9); add(x.title, 1); if (x.deeper) { add(x.deeper.title, .5); add(x.deeper.text, .25); } for (const q of x.ask || []) add(q, .85);
      return {topic: t, n, idea: x, at, said: new Set([...(x.ask || []), x.title, ...(n ? [] : [t.title])].map(same)), asks: [...(x.ask || []), x.title, ...(n ? [] : [t.title])].map(core)}; // the topic's own name means its first idea
    })));
    const N = this.ideas.length; this.df = new Map();
    for (const d of this.ideas) for (const k of d.at.keys()) this.df.set(k, (this.df.get(k) || 0) + 1);
    this.vocab = [...this.df.keys()];
    this.weight = k => KEYWORDS.has(k) ? .15 : k === 'anynumber' ? .1 : !this.df.has(k) ? 1 : .35 + .65 * Math.log(1 + N / this.df.get(k)) / Math.log(1 + N);
  }
  // Each word that says something, with the lesson words it could stand for and how well they fit
  read(q, typing) {
    const list = [...core(q)];
    return list.map((k, i) => { const as = new Map([[k, 1]]);
      if (KEYWORDS.has(k) || !/^[a-z]/.test(k)) return {k, as, w: this.weight(k)};
      let known = k;
      if (!this.df.has(k) && !mates.has(k)) { // perhaps a slip of the finger
        const begun = typing && i === list.length - 1 && k.length > 1 ? this.vocab.filter(v => v.startsWith(k)) : []; // or the word being typed
        for (const v of begun) as.set(v, .8);
        if (!begun.length) {
          if (k.length > 2 && /^[a-z]+$/.test(k)) for (const v of new Set([...this.vocab, ...mates.keys()])) if (/^[a-z]{3,}$/.test(v) && !smallStems.has(v) && near(k, v)) { as.set(v, .85); if (this.df.has(v)) known = v; for (const m of mates.get(v) || []) if (!as.has(m)) as.set(m, .5); }
          if (as.size === 1 && [...smallStems].some(v => v.length > 2 && near(k, v))) return {k, as, w: .05}; // hwo, somthing
        }
      }
      for (const m of mates.get(k) || []) if (!as.has(m)) as.set(m, .6);
      return {k, as, w: this.weight(known)};
    });
  }
  find(q, typing) {
    const words = this.read(q, typing), all = words.reduce((n, x) => n + x.w, 0), N = this.ideas.length, exact = same(q), keys = words.every(x => KEYWORDS.has(x.k)) && q.trim().split(/\s+/).length > 5; // "why is my code not ..." isn't about not
    return this.ideas.map((d, i) => {
      if (exact && d.said.has(exact)) return {...d, met: 1, score: 1.1 - .05 * i / N}; // word for word
      if (!all || keys) return {...d, met: 0, score: 0};
      let hit = 0, met = 0; for (const {as, w} of words) { let best = 0, has = 0; for (const [k, f] of as) { const v = d.at.get(k) || 0; best = Math.max(best, f * v); if (v) has = Math.max(has, f); } hit += w * best; met += w * has; }
      let like = 0; // closest everyday wording
      for (const p of d.asks) { if (!p.size) continue; let both = 0, size = 0; for (const k of p) size += this.weight(k);
        for (const {as, w} of words) { let best = 0; for (const [k, f] of as) if (p.has(k)) best = Math.max(best, f); both += w * best; }
        like = Math.max(like, Math.min(1, 2 * both / (all + Math.max(size, both)))); }
      return {...d, met: met / all, score: (1 - (1 - .7 * hit / all) * (1 - like ** 2)) * (1 - .05 * i / N)}; // when it's close, the more basic lesson
    }).sort((a, b) => b.score - a.score);
  }
  get(topicId, title) { return this.ideas.find(d => d.topic.id === topicId && d.idea.title === title); }
  // An error message, pasted whole or as one line. Python puts the useful line last, so later lines are tried first.
  error(q) {
    q = q.slice(-4000);
    const lines = q.split('\n').map(l => l.trim().slice(0, 600)).filter(Boolean).slice(-40).reverse();
    for (const l of [...lines, lines.slice().reverse().join(' ').slice(0, 1500)]) for (const [re, id, title, help] of this.extra.errors) {
      const m = new RegExp(re, 'i').exec(l); if (!m) continue;
      return {help: help.replace(/\$(\d)/g, (_, n) => m[n] ?? 'this'), line: lineOf(q), ...this.get(id, title)};
    }
    return null;
  }
  // Two main words that do lead somewhere in this language, to suggest
  hints() { return this.hinted ??= ['loop', 'list', 'variable', 'function', 'interface', 'pointer'].filter(w => this.ask(w).kind === 'answer').slice(0, 2).map(w => `**${w}**`).join(' or '); }
  // {kind, best, more: [ideas], worry}. kind: error, answer, maybe (not sure), none, vague (only little words), note or care (a fixed reply)
  // May this be handed to an AI? Not if any part of it sounds like a worry. Checked piece by piece, because an error message pasted beside it would hide it.
  // r: what ask() said. A known error message, or a lesson that fits and isn't about the child, is about code even without a coding word in it.
  private(q, r = this.ask(q)) {
    const p = plain(q);
    return [q, ...q.split(/[.!?\n]+/)].some(x => serious(plain(x))) 
      || (r.kind === 'error' ? q.split('\n').some(x => !/[=(){}\[\]:_"]/.test(x) && worry(plain(x)) && personal(plain(x))) // a worry typed under a pasted message
        : worry(p) && (personal(p) || r.kind !== 'answer' && !QUESTION.test(p)));
  }
  ask(q, typing) {
    if (q.length > 4400) q = q.slice(0, 400) + '\n' + q.slice(-4000);
    q = q.replace(/[ \t]{3,}/g, '  ').trim(); if (!q) return {kind: 'none', more: []};
    const shape = /(Error|Exception|Interrupt|Iteration)\s*:|\berror(\[\w+\])?:|Traceback|\bline \d+|:\d+:\d+|\bTS ?\d{4}\b|^TypeScript \d/i.test(q), asks = QUESTION.test(q.trim());
    const p = plain(q.slice(0, 400));
    if (!shape) for (const [is, title, text, kind = 'note', bug] of NOTES) if (is(p)) return {kind, title, text: text.replace('{words}', () => this.hints()), more: bug && this.extra.unknown ? [this.get(...this.extra.unknown)] : []};
    const worried = !shape && worry(p);
    const words = q.slice(0, 400), err = this.error(q), found = this.find(words, typing), top = found[0]?.score || 0, sure = top >= .55 && found[0].met >= .6 && !(worried && personal(p));
    const others = (skip, least) => found.filter(d => d.idea !== skip?.idea && d.score >= least).slice(0, 4);
    // "what is a null pointer?" is a question, not a message. "why does it say index out of range" is about a message.
    if (err && (shape || !asks || /\b(say|says|said|saying|error|get|getting|got)\b/i.test(q) && top < .8)) return {kind: 'error', best: err, more: []};
    if (shape && /Error|Exception|Traceback|TS ?\d|TypeScript \d|error/.test(q)) return {kind: 'error', unknown: true, best: {help: (lineOf(q) ? 'Read that line and the one above it slowly.' : 'Read your program slowly, line by line.') + ' Look for a spelling slip, or a missing bracket, quote or comma.', line: lineOf(q), ...this.get(...(this.extra.unknown || []))}, more: others(null, .45)};
    if (!core(q).size && !sure) return {kind: 'vague', more: [], worry: worried};
    if (sure) return {kind: 'answer', best: found[0], more: others(found[0], Math.max(.35, top * .6))};
    if (err?.idea) return {kind: 'answer', best: err, more: []};
    if (top >= .3) return {kind: 'maybe', more: others(null, .27), worry: worried};
    return {kind: 'none', more: [], worry: worried};
  }
}
globalThis.Helper = Helper;
}
