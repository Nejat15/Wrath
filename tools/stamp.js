// Gives every file a version in its address (game.js?v=1a2b3c4d), so a browser never mixes a new page with old files it still remembers.
// Then writes sw.js, which keeps exactly these files on the device for playing offline.
const fs = require('fs'), crypto = require('crypto'), root = __dirname + '/../', page = root + 'index.html', hash = b => crypto.createHash('sha256').update(b).digest('hex').slice(0, 8);
let html = fs.readFileSync(page, 'utf8'); const files = [];
for (const f of ['style.css', 'game.js', 'pics.webp', 'pics2.webp', 'gods.webp', 'towns.webp', 'isles.webp', 'icon.png', 'manifest.webmanifest']) {
  const v = hash(fs.readFileSync(root + f)), old = new RegExp(f.replace('.', '\\.') + '(\\?v=\\w+)?', 'g'); if (!old.test(html)) throw new Error(f + ' is not used in index.html'); html = html.replace(old, `${f}?v=${v}`); files.push(`${f}?v=${v}`);
}
files.push('lilita.woff2', 'nunito700.woff2', 'nunito800.woff2', 'icon512.png', 'icon-mask.png');
const src = fs.readFileSync(__dirname + '/sw.src.js', 'utf8'), tag = /(<meta name="version" content=")\w*(">)/; if (!tag.test(html)) throw new Error('index.html has no version tag');
const v = hash(html.replace(tag, '$1$2') + src); fs.writeFileSync(page, html.replace(tag, `$1${v}$2`)); fs.writeFileSync(root + 'sw.js', src.replace('__V__', v).replace('__FILES__', JSON.stringify(files)));
