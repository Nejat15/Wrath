// Gives every file a version in its address (game.js?v=1a2b3c4d), so a browser never mixes a new page with old files it still remembers.
const fs = require('fs'), crypto = require('crypto'), root = __dirname + '/../', page = root + 'index.html';
let html = fs.readFileSync(page, 'utf8');
for (const f of ['style.css', 'game.js', 'pics.webp', 'gods.webp', 'towns.webp', 'icon.png']) {
  const v = crypto.createHash('sha256').update(fs.readFileSync(root + f)).digest('hex').slice(0, 8), old = new RegExp(f.replace('.', '\\.') + '(\\?v=\\w+)?', 'g');
  if (!old.test(html)) throw new Error(f + ' is not used in index.html'); html = html.replace(old, `${f}?v=${v}`);
}
fs.writeFileSync(page, html);
