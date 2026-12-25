// Wrath: the first island. A fixed little place where every step has one thing to learn, then you finish it on your own.
const HIGH = '2222222,2222222,1111111,0000000,1111111,1111111,1111111'.replace(/,/g, '');
const WHO = { h: 'hut', b: 'barn', H: 'house', c: 'church', o: 'office', p: 'petrol', f: 'flats', t: 'tree', '.': 0 };
const MAP = `H H . h . H h
             . H h h h H .
             . . H h h . t
             t . b p h . h
             . . . H b b h
             . o H c H t h
             t . . . t h b`.trim().split(/\s+/);
const LESSON = [
  { card: 'rain', at: 10, t: 'Start with water. Put Downpour on the marked tile: it runs downhill.' },
  { card: 'bolt', at: 10, t: 'Lightning runs through water. Strike the marked tile. What has a red cross will fall.' },
  { card: 'flick', at: 36, t: 'In a chain, the 5th building counts 5 times. Now flick the tower onto its neighbours.' },
  { card: 'ember', t: 'One wrath left. Fire spreads through wood and trees. Find where Ember does the most.' },
  { end: 1, t: 'Your wrath is used up. End your turn: the island rebuilds a little.' },
  { t: 'Fill the bar on top before the rocket leaves. Set things up first, then set them off.' }
];
function makeLesson(R) {
  const S = R.newRun(20, 0, 'storm', [], 0, 1); S.faith = 0; S.wind = 0; S.lesson = 0; S.turns = 6; S.goal = 2300;
  S.t.forEach((t, i) => { for (const k in t) t[k] = k == 'def' || k == 'b' ? null : 0; t.h = +HIGH[i]; const b = WHO[MAP[i]]; if (b == 'tree') t.tree = 1; else if (b) { t.b = b; t.hp = R.B[b].hp; } });
  S.hand = ['rain', 'bolt', 'flick', 'ember'].map(id => ({ id, u: 0, n: S.id++ })); S.wrath = 3; S.draw = [...S.deck].reverse().map(c => ({ ...c })); S.disc = []; return S;
}
if (typeof module != 'undefined') module.exports = { LESSON, makeLesson };
