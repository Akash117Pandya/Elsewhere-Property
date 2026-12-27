const fs = require('fs');
const path = require('path');
function walk(dir) {
  let out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out = out.concat(walk(p));
    else if (/\.(js|jsx)$/.test(e.name)) out.push(p);
  }
  return out;
}
const files = walk('src');
let count = 0;
for (const f of files) {
  let s = fs.readFileSync(f, 'utf8');
  const orig = s;
  s = s.replace(/'\/images\//g, "'images/");
  s = s.replace(/"\/images\//g, '"images/');
  if (s !== orig) { fs.writeFileSync(f, s); count++; }
}
console.log('changed', count);
