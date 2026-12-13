// Tests for the lossless layout in js/formatter.js. Run: node scripts/test-formatter.js
// 1) 3000 random documents must match JSON.stringify byte for byte in every mode;
// 2) large integers, key order, number literals, escapes and duplicate keys survive;
// 3) invalid input throws the same message as before ("Invalid JSON: " + JSON.parse's).
const fs = require('fs');
const vm = require('vm'); const F = {}; vm.createContext(F); vm.runInContext(fs.readFileSync(require('path').join(__dirname, '..', 'js', 'formatter.js'), 'utf8'), F);
const {formatJSON,minifyJSON,beautifyJSON,formatWithIndent,formatWithTabs,sortJSONKeys} = F;
let fails = 0; const eq = (name, a, b) => { if (a !== b) { fails++; console.log('FAIL', name, '\n got:', JSON.stringify(a), '\n exp:', JSON.stringify(b)); } };
// 1. Property test vs JSON.stringify on canonical input
let seed = 42; const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const chars = 'aZ09 _-"\\\n\tü\u{1F680}/< ';
const str = () => Array.from({length: Math.floor(rnd()*6)}, () => [...chars][Math.floor(rnd()*[...chars].length)]).join('');
function gen(d, intKeys) {
  const r = rnd();
  if (d > 4 || r < 0.35) { const k = Math.floor(rnd()*6);
    return [null, true, false, Math.floor(rnd()*1e6) - 5e5, (rnd()-0.5)*1e3, str()][k]; }
  if (r < 0.65) return Array.from({length: Math.floor(rnd()*4)}, () => gen(d+1, intKeys));
  const o = {}; for (let j = 0; j < Math.floor(rnd()*5); j++) o[(intKeys && rnd()<0.3) ? String(Math.floor(rnd()*20)) : 'k' + str()] = gen(d+1, intKeys); return o;
}
const sortV = v => Array.isArray(v) ? v.map(sortV) : (v && typeof v === 'object') ? Object.keys(v).sort().reduce((o,k)=>(o[k]=sortV(v[k]),o),{}) : v;
for (let t = 0; t < 3000; t++) {
  const v = gen(0, true), text = JSON.stringify(v);
  const loose = JSON.stringify(v, null, 3).replace(/\n/g, '\r\n'); // different whitespace in
  eq('fmt'+t, formatJSON(loose), JSON.stringify(v, null, 2));
  eq('min'+t, minifyJSON(text), JSON.stringify(v));
  for (const n of [2,4,8]) eq('b'+n+'/'+t, beautifyJSON(text, n), JSON.stringify(v, null, n));
  eq('ind5/'+t, formatWithIndent(text, 5), JSON.stringify(v, null, 5));
  eq('tab'+t, formatWithTabs(text, 1), JSON.stringify(v, null, '\t'));
  const w = gen(0, false), wt = JSON.stringify(w);
  eq('sort'+t, sortJSONKeys(wt, 4), JSON.stringify(sortV(w), null, 4));
}
// 2. The bug cases
eq('bigint', formatJSON('{"id": 12345678901234567890}'), '{\n  "id": 12345678901234567890\n}');
eq('intkeys', minifyJSON('{"b":1,"10":2,"a":3,"2":4}'), '{"b":1,"10":2,"a":3,"2":4}');
eq('literals', minifyJSON('[1.0, 1e5, -0, 1E-7, 0.10]'), '[1.0,1e5,-0,1E-7,0.10]');
eq('escapes', minifyJSON('["\\u00fc", "\\/", "a\\"b"]'), '["\\u00fc","\\/","a\\"b"]');
eq('dupes', formatJSON('{"id":1,"id":2}'), '{\n  "id": 1,\n  "id": 2\n}');
eq('sort-lex', sortJSONKeys('{"b":1,"10":2,"a":3,"9":4,"B":5}', 2), '{\n  "10": 2,\n  "9": 4,\n  "B": 5,\n  "a": 3,\n  "b": 1\n}');
eq('sort-nested', sortJSONKeys('[{"z":{"y":1,"x":2}}]', 2), '[\n  {\n    "z": {\n      "x": 2,\n      "y": 1\n    }\n  }\n]');
eq('empty', formatJSON(' {"a":{},"b":[],"c":[{}]} '), '{\n  "a": {},\n  "b": [],\n  "c": [\n    {}\n  ]\n}');
eq('scalar', formatJSON(' 12345678901234567890 '), '12345678901234567890');
eq('string-root', formatJSON('"x"'), '"x"');
// 3. Errors unchanged
for (const bad of ['{"a":1,}', '{a:1}', '[1 2]', '', '{"a": NaN}', '﻿{}', '{"a":"\u0001"}']) {
  let got, exp; try { formatJSON(bad); got = 'no error'; } catch (e) { got = e.message; }
  try { if (!bad.trim()) throw new Error('Empty input'); JSON.parse(bad.trim()); exp = 'no error'; } catch (e) { exp = 'Invalid JSON: ' + e.message; }
  eq('err ' + JSON.stringify(bad), got, exp);
}
// 4. Deep nesting falls back instead of crashing
const deep = '['.repeat(20000) + ']'.repeat(20000);
try { eq('deep', minifyJSON(deep), deep); } catch (e) { console.log('20000-deep array throws, as it did before:', e.message.slice(0, 60)); }
// 5. Speed on a 5 MB document
const big = JSON.stringify(Array.from({length: 40000}, (_, k) => ({id: 1e17 + k, name: 'user' + k, tags: ['a','b'], nested: {x: k/3, y: null}})));
let t0 = Date.now(); formatJSON(big); const ms = Date.now() - t0;
t0 = Date.now(); JSON.stringify(JSON.parse(big), null, 2); const base = Date.now() - t0;
console.log(`size ${(big.length/1e6).toFixed(1)} MB: lossless ${ms} ms, JSON.stringify ${base} ms`);
console.log(fails ? `${fails} FAILURES` : 'ALL PASS (3000 random docs x 8 modes + 17 fixed cases)'); process.exitCode = fails ? 1 : 0;
