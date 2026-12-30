# Wrath

A turn-based 3D game where you are the disaster.

Each turn you get a hand of disaster cards to play on a small toy island. Disasters set each other off, and every building in a chain is worth more than the one before. Bring the island down before its rocket launches, pick a new card and a blessing, then move on to the next one. A map shows every island ahead, and you pick your route: hard ones leave you a blessing.

A run has two rounds. The first is twelve islands and then the Last Harbour, a much bigger one that comes in three parts, with 6 turns for all of them. One rocket gets away from it, and round two follows it into space: twelve islands on moons, planets and stations, and then the Ark, again in three parts. Bring that down and you've won. Or play without an end: then Earth and space take turns, and it gets harder until you miss one.

Things work differently up there. Loose pieces float on and hit the next building in their way, towers fall twice as far, and glass domes protect what's inside until they break and the air rushes out. Fire only jumps to what stands right next to it.

There are thirty-nine gods to play as. The Storm, the Tide, the Furnace and Old Winter are open from the start, and the other thirty-five join you once you do what they ask, which is always something that suits them. There are said to be a few more. Each one breaks things its own way. The Storm charges the island until everything goes at once, the Furnace burns hotter the more it burns, the Gale throws buildings, the Tide washes them out to sea, the Fury gets angrier until its fist comes down, the Hive raises a swarm that grows over the whole run, the Collector puts everyone in debt and then makes them pay at once, the Child slides buildings together like toys, the Idol lays down laws, the Choir fills the sky with singers, the Gunslinger counts his six bullets, the Samurai cuts his way across the island and lets it all fall at once when he puts the sword away, the Sun sends a ray around the island with mirrors, the Dragon carries buildings home to its hoard, the Mayor builds a town of his own that pushes everything else into the sea, the Vampire pays with a jar of blood and sends out bats at night, and the Pulse is a heart that beats with every card and hits along its veins.

Every god has its own level. Playing one teaches it new cards and blessings that only it can use, and gives it head starts of its own, up to level 10. Level 3 brings a legendary blessing and a legendary card. From level 7 on you choose between two huge moves, master one card and pick a blessing to start with. At level 10 a god can ascend: a second form with a twist on its main rule.

Chains charge a huge move. It works once on an island at most, and takes longer to charge every time it's used. The god itself rises out of the sea for it, as big as a mountain, and every one of the 110 huge moves has a scene of its own. A few islands are bigger than the others, and need a lot more. Some fight back: a cannon shoots cards out of your hand, a wizard locks them, thieves steal them, a bell ends your turn, a lighthouse and a robot keep buildings safe, balloons carry them away, and one island has a god of its own. After every island there's a temple to spend your faith in, with an altar that takes whatever you have left. On the way between two islands you may come across a strange place. Seven of them are on Earth, and eight others are only up in space: a black hole that eats cards, a wormhole to another island, a comet that brings your faith back with interest, a vending machine that floats around by itself. One of those on Earth is a forge, where two cards melt into something entirely new: every card belongs to one of ten families, and each pair of families makes a card of its own. With many gods, two of their own cards make something only that god could have made. There are 78 to find, and a forge is rare. A fused card works once per island.

Space plays by its own rules. The burnt Earth hangs behind every island. Whatever you destroy joins a ring around the island, and once per turn you can drop the ring on a row or column for free. Every turn one marked building is up to something: three of them take off, a new dome goes up, your next turn is jammed. Destroy it in time and nothing happens. The Ark has a head start of forty days: every turn to spare brings you a day closer, and the closer you are, the less damage it needs. There are 21 disasters you only find up there, and every temple gives you one blessing instead of as many as you can pay for.

Once in every run the moon slides in front of the sun, and nobody can say on which island. While it's dark, another god can move in with yours, for the rest of the run: you keep playing the way you do, but everything you do gets its touch, 3 of its cards join your deck, and it joins in with your huge move. Every god has a touch, and any two fit together. Sixteen pairs are made for each other: fused, they turn into somebody new, with rules, two cards and a huge move of their own, and once you've found one you can start a run with it.

After the Ark a run can go on without an end. From then on nobody sells blessings any more, but every island leaves you one. The Last Harbour and the Ark both keep coming back, harder each time.

Twelve blessings come in pairs, six from Earth and six from space, and each only turns up where it's from: a crack through every island, four seasons, a dark side, footprints that never fade. Every one has a twin on the other side, and with both, each works twice as well.

Cards grow. Each one remembers what it has brought down, and after 30 buildings you choose one of two ways it changes, after 90 once more: harder, cheaper, always in your first hand, playing itself if you leave it too long. Two decks with the same god end up different.

After every island the morning paper has a front page about what you've just done, with a picture of your best moment that you can share.

There's a new daily island every day. Everyone gets the same god, island and cards, has one try, and can share the score.

Win with a god to see its ending and to unlock new colours for it and its disasters. Tap one to see what it looks like.

While you aim, the game shows what the card would bring down and what that's worth. If chance plays a part, it shows the range. The first island teaches the basics, and How to play in the menu brings it back.

Works with touch, mouse or keyboard, on phones and computers.

## Controls

| | |
|---|---|
| Play a card | Drag it onto the island, or tap the card and then a tile |
| Huge move | Tap your god next to End turn, or press `Q` |
| End the turn | The End turn button, or `E` |
| Keyboard | Number keys pick a card, arrow keys move, `Enter` plays it, `Esc` cancels |

## Play

**https://nejat15.github.io/Wrath/**

It's hosted on GitHub Pages straight from the `main` branch, with no server behind it. Anything pushed to `main` is live a minute or two later. Progress is saved in the browser it's played in.

### Install it and play offline

Tap the download button in the main menu. On phones and computers the game installs like an app, starts without internet, and picks up every new version from here by itself the next time it's online. On an iPhone or iPad, use Share, then Add to Home Screen, in Safari.

The same page gives you your progress as a code, to carry it from one copy of the game to another.

## Work on it

You need [Node.js](https://nodejs.org).

```
npm install
npm run build    # writes game.js, run this before you commit
npm test         # plays every card with every god, and checks that the preview tells the truth
npm start        # optional, tries your changes at http://localhost:8000 before you push
```

| Where | What |
|---|---|
| `src/rules.js` | The whole game without any drawing: cards, gods, islands, levels, chains |
| `src/stage.js` | The 3D islands and every effect |
| `src/space.js`, `space_fx.js` | Round two: the buildings, islands and rules of space, and what they look like |
| `src/orbit.js`, `orbit_fx.js` | What only space has: the ring, buildings that are up to something, the chase after the Ark, its own disasters, and the burnt Earth |
| `src/souls.js`, `soul_fx.js`, `fusion.js` | Two gods in one: every god's touch, the cards it brings along, what they look like, and the eclipse where it happens |
| `src/pairs.js`, `pair_ults.js` | The gods that are made for each other: their rules, cards and huge moves, and the scenes of those |
| `src/twins.js`, `twins_fx.js` | The blessings that come in pairs, one half from Earth and one from space, and what they look like |
| `src/blood.js`, `blood_fx.js` | The rules of the Vampire, the Pulse and one more, and what they put on the island |
| `src/sweep.js`, `sweep_fx.js` | The Chimney Sweep: his run over the roofs, his sack of soot, and how both look |
| `src/grow.js` | The ways a card can grow |
| `src/paper.js`, `paper_words.js`, `paper_page.js` | What the morning paper writes, and the page it's printed on |
| `src/ults.js` | The big animated scenes of the 110 huge moves |
| `src/pantheon.js`, `pantheon2.js`, `pantheon3.js` | The rules of fifteen of the gods, and what every god wants before it joins you |
| `src/pantheon_page.js`, `pantheon_fx.js`, `pantheon_ults.js` | Their texts and counters, their effects on the island, and their huge moves |
| `src/samurai.js`, `samurai_fx.js` | The Samurai: the rules of his cuts, and what they look like |
| `src/stats.js` | What's counted while you play, and the stats page |
| `src/fold_fx.js` | Folding the island like a sheet of paper |
| `src/fused.js`, `sigs_fx.js` | What each of the 78 fused cards does on screen |
| `src/sigs.js` | The rules of the 23 fused cards that are made of two cards of the same god |
| `src/guns.js` | How the revolver sounds: every shot is worked out, not recorded |
| `src/scenes.js` | What those scenes are staged with, and a few scenes that some of them are built on |
| `src/light.js` | What the scenes are made of: clouds, flames, bursts, lightning, lava, stars |
| `src/post.js` | The glow, shock waves and colours over the whole picture during a huge move. Turns itself off on phones that are too slow for it |
| `src/main.js` | Hand, aiming, menus, sound and saving |
| `src/lesson.js` | The first island and its steps |
| `src/days.js` | The daily islands and what their medals are measured against, written by `test/days.js` |
| `src/music.js` | The music, written as notes and played by small synths |
| `tools/sw.src.js` | Keeps the game on the device for playing offline, and swaps in new versions |
| `src/models.js` | The 3D models, made by the scripts in `art/` |
| `test/players.js` | Simulated players for checking balance, for example `GOD=beast node test/players.js 50 human` |
| `art/` | Python scripts that build every model and picture in Blender. `art/build.sh` redoes all of them |

`game.js`, `sw.js`, `src/models.js`, `src/pics.json` and the `.webp` files are generated, so change what they're made from instead.

## Made with

[three.js](https://threejs.org) (MIT), and the fonts Lilita One and Nunito (SIL Open Font License). Their licences are in `licenses/`.
