## 2026-11-24

### Upstream merge: 规程·序列Ⅰ (Regulation · Sequence I)

- Merged upstream 0.4.0 work (`master`) at [`55f528e9`](https://github.com/sganggs/Stronghold-Protocol/commit/55f528e9fc4872388360ee85e13eca8594856204), bringing in the CN-only season 规程·序列Ⅰ (`act3autochess@V3_1`): its laddered solo modes (Rapid Simulation, Regulation Levels 1–20), Commands, the 5-slot equipment row, 选择自编 (Choose Custom Squad), bond groups, its opening film, season music and themes. Fork-side decisions:
  - Every fork feature stays: Grand Alliance rooms (squads, password, One for All), the core-bond call, match and room chat, outfits and outfit voices, official skill triggers, animated illustrations, preload, the fit-to-width bond strip and the always-on damage meter.
  - Upstream's start-up default is kept: the title and lobby open on 规程 (`LOBBY_DEFAULT_VERSION`); a host can pin another version with `SP_VERSION_DEFAULT`.
  - The Grand Alliance's `entry` prop of the protocol picker is renamed from `modeId`, which upstream now uses for the laddered official modes.
  - Upstream's 下载资源管理 (resource manager) is in the tree but not on the fork's title screen; the fork's preload stays the download path.

### English for 规程·序列Ⅰ

- The new season is in English: 90 % of its texts come from the official EN tables (operators, skills, enemies, items shared with released content), the rest (alliances, strategies, Stronghold Abilities, equipment, the new OpFor leaders, Commands) from a community dictionary written for this fork, `tools/i18n/dict-en.act3autochess-v3_1.json`. No official EN exists for this season: these names are unofficial and will change when Yostar's arrive.

### Nymph's 规程 ability adds Swift stacks again

- In 规程, Nymph's ability now adds [Swift] stacks whenever an enemy in her range is Feared (+4 / +8, up to 20 / 40 a battle).
- Before (upstream 0.4.0): it watched for Frozen instead, so it never added stacks.

### 规程 playtest fixes (2026-11-25)

- Mutant Sand Beasts and Mutant Rock Spiders (and their α) now split into 2 / 3 Originiutant Excrescences (α: Tumors) when defeated, as the Giant Rock Spider already did. Before (upstream 0.4.0): they split into nothing.
- Focused / Prism Soul Remnants and Infused / Penumbral Soul Husks now pick up Soul Maelstroms that come within 0.25 tiles (up to 3; the Maelstrom leaves the field, no kill and no lost LP). With charges, a Remnant spends them all on a 7.8 s beam along its target's row or column: 40 % ATK Arts damage a second to every operator in a 0.65-wide line, its ATK rising 40 % a second up to +25 % per charge (Prism: 50 %, +200 %, +40 %) [src: PRTS 聚焦魂灵残迹 §天赋与能力; official enemy_database Laser blackboard]. A Husk spends one charge per orbiting fragment. Before (upstream 0.4.0): no pickup, so the Remnant never fired and the Husk summoned fragments for free.
- Defeated Infused Glacial Originium Slug α and 'Jet' / 'Boom Canisters' now chill the operators around them (10 s Cold) [src: official enemy_database boom.freeze / Boom.freeze; PRTS “喷射罐” §天赋与能力]. Before (upstream 0.4.0): no effect (the Canisters had no blast at all).
- An Icefield Arts Fighter / Guard's blast now comes 1.2 s after it is defeated, reaches 1.65 tiles and applies 5 s of Cold to operators and other enemies [src: PRTS 冰原卫法者 §天赋与能力]; a second Cold during it freezes as usual. Before (upstream 0.4.0): it froze every operator in reach at once.
- The bond strip keeps the same number of bonds before its +N button through the match. Before: in the 规程 layout it could drop to one or two bonds and fewer each round, because it measured a row whose width followed what it already showed.
- A Command switched mid-match (with the dice item) is described in the player's language. Before: in Chinese.
- 规程 texts say "defeated" where they said "knocked down" (the official EN wording for 被击倒).

### 规程 playtest fixes, part 2 (2026-11-25)

- Roberta's Full-Auto Modeler and Ebenholz's Old Day Remnants can no longer be targeted or damaged (Originium tiles, enemy effects). Before: Originium tiles and enemy effects that ignore targeting wore them down, and enemies could target the Remnants [src: PRTS 旧日残影 §属性 (装置); David's playtest].
- Bestial Hou (Bestial Ju's companion) stays visible while it walks. Before: its walk animation has no length, so it was drawn in an empty pose and vanished whenever it moved.
- Treasure Hunter's Simulated Treasure keeps its chest model during combat. Before: it turned into the generic device box when the battle began.

### Grand Alliance on Season 3, and the item effect tooltips (2026-11-25)

- Grand Alliance rooms can now be created on any official season, Regulation · Sequence I included (still only when the server runs with `SP_LARGE_ROOMS=1`). The room browser names a room's season when it isn't Season 2. Before: Season 2 only; a room created from the Season 3 lobby could not start.
- A Season 3 Grand Alliance plays with squads and the scaled pool: the options now reach the separate process that runs another season's matches. An 8-seat all-AI Season 3 match plays to its end with no engine error [src: test/match/version-host.test.js (g)].
- Outfits for the operators Season 3 added (40 more, 347 in all) and their Elite 2 artwork; the wide room card now frames that artwork instead of zooming into the half-body portrait. Their outfit names still show in Chinese until the English overlay is rebuilt.
- The effects column's tooltip for an item with a lasting effect (Budget-Savvy Doll) is in the player's language. Before: always in Chinese, in every season.

### 规程 playtest fixes, part 3 (2026-11-26)

- Mitm's placed Cherry-3 is her only car: it leaves the wreckage when defeated, and the replacement car comes back on the tile where it was placed. Before: a second car appeared next to her, and only that second car left wreckage or came back.
- Touch of the Sanguinarch, Gift of the Sanguinarch, Touch of Benevolence and Gift of Magnanimity take 90% less physical and arts damage. The unit blocking them gets +1 block per one it blocks, up to 6. Before: they had neither [src: enemies.json talents dmg_res / buff_to_blocker].
- Enemies that appear when another one is defeated (the Sanguinarch spawns from Sarkaz Heirbearers, split children, the Parasite's gift) cost LP when they leak. They still don't count toward the wave's enemy total. Before: they leaked for free.

### 规程 playtest fixes, part 4 (2026-11-26)

- Arcane at 3 operators strips stealth from every enemy inside an Arcane operator's attack range, for as long as it stays there. Before: only a stealth that started inside a range was removed, so enemies that walked in already stealthed stayed hidden.
- Bestial Hou stays in the middle of the field instead of walking the route. Its Time Shift buffs are gone with the movement they depended on [src: David's playtest].
- Bestial Ju's extra blast when it gets blocked fires once per block. Before: it repeated every 2 s for as long as it stayed blocked, a 2× ATK area on top of its trample, which wiped most lineups [src: enemies.json enemy_2124_dyjsfg CombatAoe cooldown, combat_atk_scale].
- Light / Heavy Rapid Crossbowmen fire their Straight Strike: 3 bolts at the first unit in their row or column, at any distance. Before: they had no ability, and with no range they never attacked [src: BWIKI 速射劲弩手].
- Mateo's Guard's two bombs reach the first unit in line at any distance and blast a 1.1 radius around it. Before: the blast radius was read as its reach, so it fired only at units within 1.1 tiles [src: BWIKI 马特奥的近卫].
- The Impetuous Grenadier throws one bomb down each of the four directions the first time it is hit while unblocked (200% ATK, 1.1 radius), then speeds up and loses 2 weight. Before: it had no ability.
- Sarkaz Heirbearer Bombardiers / Annihilators fire delayed shells. Each attack lands where its target stands and explodes 4 s later, dealing the attack's physical damage within 1.1 tiles. Before: an ordinary ranged hit [src: BWIKI 萨卡兹子裔毁击者].
- Divicellular Hoarders split once below half HP: one copy at the same HP ratio, which does not split again [src: BWIKI 异光体集养者].
- Jessica the Liberated casts her S3 once an enemy is within its range, as she already did in the other seasons. Season 3's data triggers it only when she takes damage, and her taunting Mobile Shield takes most hits, so she cast it seemingly at random (a deliberate change from the official trigger).

### 规程 playtest fixes, part 5 (2026-11-27)

- Raging Direswines and Bounty Hunter 'Knight's speed up as they walk. The Direswine gains +33.3% every 0.333 s, up to 35 times, after a 3 s wind-up; the Knight gains +50% every 0.5 s, up to 25 times. A stun or a bind clears it. Their first hit on a blocker adds damage scaled by their speed, physical for the Direswine and arts for the Knight. The Direswine also damages each unit it runs over, and only a unit with 2 block can stop it. Before: neither had any ability [src: BWIKI 狂暴凶豕兽, 赏金猎人“大骑士”].
- Brave Palladulis charges the nearest unit in its row or column every 10 s (first at 5 s) while unblocked. It can't be blocked during the charge and deals 200% ATK on contact. Before: no ability [src: Arknights Terra Wiki, Palladulis].
- The 'Catapult' and 'Mortar' throw their snowball: the first attack reaches 2.5 tiles and hits the target and the four tiles around it for 150% ATK. After that they only fight what blocks them. Before: their range was 0, so the throw never happened [src: BWIKI “投石机”].

### 规程 playtest fixes, part 6 (2026-11-27): an audit of enemy abilities

Every Season 3 enemy whose handbook lists an ability was checked for code behind it. These had none and now act:
- Skybuster Soda speeds up as it walks (+30% every 0.5 s, up to 25 times) and loses HP as it goes [src: enemies.json enemy_10146_nscola Passive; David 2026-11-27].
- Dazzling Blade Chef: ground enemies around it gain attack speed and arts resistance [src: its talent].
- Witch King's / Remnant Orchestra Drummer: it attacks from range, and every third attack hits every unit in range. The Hornist's third attack hits a second target. Silence stops both.
- Yeti Operative: more damage against frozen targets.
- Bloodboil Knightclub Elite: stronger each time another enemy falls, up to 10 times.
- Blade Helmet Knightclub Trainee: weakens your strongest unit and revives once.
- Sarkaz Heirbearer ASV: Sanguinarch spawns gain ATK and add Apoptosis while it lives.
- Caustic Originium Slug: explodes on death.
- Toxocellular Drifter: adds Nervous Impairment and targets units on high ground first.
- Windlistener Hunter: blinks next to whoever hits it.
- Mockup Auto Meal Distributor: summons a helper every 5 s [src: enemies.json enemy_10077_mpbarr Spawn cooldown].
- Flying Toaster: damages units around it while unblocked.
- Exocellular Depositor: draws attacks. Its shell is still left out.
- Bloodborn Spawn: heals from its hits, hits harder against units that block more enemies, and leaves a Blood Amber.
- The straight-line shooters (crossbowmen, Mateo's Guard, the Grenadier) stop to fire, like the Heavy Crossbowman Ambusher.
- Not done: abilities tied to event-only mechanics (the Miner Guerrillas, power armor, chains, heaters, music modes), the Raging Man Eater's devour, the Fortbreaker's missiles and the Desperate Breadwinner's aura.

Also:
- Blemishine casts her S3 once an enemy is within its range, as she already did in the other seasons. Season 3's data triggers it only when she takes damage, and her Sword and Shield Knight talent fills that skill's SP on attack too, so a full skill waited for her to get hit.
- Touch's Field Medic appears in battle on every player's field. Before: when an AI or another player took Touch, the others saw the medic in preparation but not in battle.

### Upstream merge: dev at 4c623070 (2026-11-28, toward 0.4.1)

- Merged upstream `dev` at [`4c623070`](https://github.com/sganggs/Stronghold-Protocol/commit/4c623070f76b0c892d612e19263a0b30e01ff03d) (378 commits since the 0.4.0 merge).
- New from upstream: Settings split into tabs with a search box; operators turn to face the enemy they attack; the team panel's alliance bond quick view; the canvas shop for the Closure theme and the optional PRTS cursor; spectator seats per room as a server setting; the room's last "AI teammates pick last" choice is remembered; an iPhone / iPad Home Screen guide behind the fullscreen button; name cards of other seasons resolve in the band draft and the room.
- Gameplay from upstream: Ursus's temporary layers now count in battle; 规程 co-op round stats and per-item equipment caps; Hoshiguma's S3 saw; Kazimierz II / Aegir II bench fixes; many 规程 enemy abilities rebuilt from PRTS (the crossbowmen, the Grenadier, the Bombardiers, Palladulis's charge, the Direswine, the Divicellular Hoarders, the Sanguinarch spawns, the supply carts).
- Kept from the fork over upstream: the battle effects engine (upstream's round 86–88 official effects are not included; those skills keep the fork's effects or the procedural ones), the straight-line shooters' unlimited reach, Palladulis charging at 1.5 tiles/s, leaked spawns and splits costing LP, the Frost Guard's delayed cold blast and the Soul Remnants' pickup and beam, the fit-to-width bond strip, outfits and outfit voices, and the always-on damage meter.
- Touch's Field Medic now follows upstream's rule: every player of the match gets it, the holder included after changing commands.

### Upstream merge: 0.4.1

- Merged upstream's [`v0.4.1`](https://github.com/sganggs/Stronghold-Protocol/releases/tag/v0.4.1) release (47 commits after the previous merge).
- New from upstream: 规程's lobby after the official one (the Solo / Team Simulation switch, the Protocol Database, the Change Theme screen, the 规程 achievement banner), the official briefing proportions and Ready cards, the Protocol Start loading screen with the map fly-through, the alliance quick view after the official panel, and the official "Perfect Operation!" banner. Settings → Classic Interface keeps the earlier screens.
- In 规程's lobby the fork's Solo Matchmaking takes the official "Search for Teammates" place beside Team Simulation; Grand Alliance rooms stay under Team Simulation.
- Kept from the fork: the Operator Loadout card deck and its Custom Squad picker (upstream's official Supply Depot panel and Custom Squad picker are not included).
- Gameplay from upstream: Bestial Ju comes alone, as in the official levels (no Bestial Hou, so the fork's "Hou stays in the centre" fix is gone with it); the Handmade Catapult throws its stones again; Grumpy Tin's S1 casts correctly; in solo 规程 the briefing opens on the first core group and you can switch until you are ready.
- 规程's map preview and in-game board need the scenes in the newer layout: install the 0.4.1 release art (`npm run assets:release-local -- --tag v0.4.1`) or re-extract with `--only scene`.

### Official effects come with the release art

- `npm run assets:release-local` now also installs `data/local-fx.json`, the file list of the official battle effects, when the release zip has one (v0.4.0 does). Before: the effects' files arrived but were never served, so the board drew the game's own effects and the "Official Effects" setting stayed hidden.

### Upstream merge: 0.4.2 (Season 3 · Part 2)

- Merged upstream's [`v0.4.2`](https://github.com/sganggs/Stronghold-Protocol/releases/tag/v0.4.2) release (114 commits after the 0.4.1 merge).
- New from upstream: the version **Season 3 · Part 2** (第三期下半, the official 2 December 规程 update), now the default; the old 规程 becomes Season 3 · Part 1 and stays as it was. It brings the new operators Caleido, 截云 and Swire (replacing Ju and Wuyou in the rotation), Morpheus as a Custom Squad pick, the swapped Siracusa / Kjerag effects and strategies, Lemuen's DEA-X and Thorns the Lodestar's ALC-Y modules, and its own battle music. Also: our own match interface follows the theme's colours, the Closure theme's board TV, the test bench can pick any version, theme voices follow the voice language, and the bond popup lists a banned bond's banned members again.
- Gameplay from upstream: Bestial Ju blocks two tiles in the Final Assault; Clemence's cabin follows PRTS (huge units are not carried); Weightless no longer stacks; the Pegasus item on an Arcane operator no longer loops with Arcane's extra damage; Rose Salt's S1 no longer defers allies' damage while armed; Earthspirit's S2 slows; the death-spawns of a few enemies cost 1 LP each when they leak.
- Kept from the fork: the battle effects engine (upstream's new 截云 flywheel binding is ported into it, and the Closure TV's two-sided material), the Operator Loadout deck and its Custom Squad picker, Thorns the Lodestar's S3 area between the targeted operators, and leaked spawns costing LP (upstream now charges for the death spawns too, but keeps the Giant Rock Spider's periodic summons free; here they cost LP as well). With ALC-Y his special unit is one more corner of that area, as upstream has it; a single landing point is that point (the client's rule), not upstream's assumed disc.
- Season 3 · Part 2's data is built with the fork's tools, so Togawa Sakiko is in its Custom Squad pool like in Part 1. Its English is the fork's own (see below).

### Bond progress rings sit on their discs

- An alliance that is not active yet showed its partial ring (the member progress) off-centre and smaller than the full ring. The partial ring pictures are cut from the full ring's corner, so each is now placed where it belongs in the full ring's frame: a ring keeps one size and one centre as it fills.

### Season 3 · Part 2 in English

- Everything in Season 3 · Part 2 now shows in English. The new texts had no translation: Caleido, Jieyun, Morpheus and his Kaltons, Thorns the Lodestar's ALC-Y and Lemuen's DEA-X modules, the Siracusa / Kjerag alliance effects and strategies that swapped places, the attributes that changed, two new enemies and the Breaching Gear LVIII–LX enemy effects. They are the fork's translations (`tools/i18n/dict-en.act3autochess-v3_1_1.json`), in the wording of the earlier seasons.
- Upstream's English for this version matched records by their position in the roster, which Part 2 reshuffles, so several operators showed someone else's name and texts (Jieyun as Andreana, Olga as Minimalist), and changed attributes kept their old wording. The English is now matched by the Chinese text itself: every other text uses the fork's existing translation of the same text in the earlier seasons.

### OpFor: Cocoon and OpFor: Fin fight as described

- OpFor: Cocoon's camouflage dodge was meant to come in three 15-second windows: the first time its HP falls under 75%, 50% and 25%. It was renewed every moment once it had lost a quarter of its HP, so it kept 50% physical and arts dodge (80% in the Hidden Core) for the rest of the fight. Each threshold now gives one window.
- OpFor: Fin's Hidden Core attack jumped between operators at full strength. Each jump now hits at 75% of the one before (PRTS), so a fully charged attack's six jumps deal about 45% less in total (a lightly charged one barely changes).

### Room cards, the Grand Alliance overview and match chat

- A room card of an operator whose full art the server does not have yet (Season 3 · Part 2's Caleido, Jieyun and Morpheus until the art is fetched) showed the half-body portrait stretched across the wide card, a close-up of the face. It now shows the portrait whole from the head to the waist, centred: the official portraits all place the face alike, so one framing fits them all.
- In a Grand Alliance, the overview beside the roster (bonds, operators, strategy per player) drifted lower than its players row by row, and the last row was cut off. Its rows now keep the roster's spacing, so each stays level with its player.
- Match chat: every line may hold up to 50 letters, from round 1 on; sending no longer uses them up (it was last round's kills, spent letter by letter).

Kind: player

Server cost: none

Operator notes:

- Re-run `npm run assets:release-local` once to get `data/local-fx.json` (the official effects), then turn on Settings → Official Effects.
- Grand Alliance needs the server started with `SP_LARGE_ROOMS=1` (unchanged from the fork); it is now offered on every season.
- Season 3 · Part 2 needs its art and music: install the 0.4.2 release art (`npm run assets:release-local -- --tag v0.4.2`) or fetch it with the asset tools.
- The room cards of Caleido, Jieyun and Morpheus get their full art (the Default outfit's, framed on the face) once it is fetched: `node tools/fetch-assets.mjs` (it plans every roster operator's default art), then `node tools/card-art-framing.mjs --register none --keep-registered --stills --keep-stills` on the machine with the art (it frames only the arts the table lacks).
- After pulling, rebuild the unit art the merge touched on a machine with the art (`node tools/fetch-assets.mjs --offline --add-only --refresh-units=<list from npm run merge:generated>`, then `npm run merge:generated -- --rebuilt`).
