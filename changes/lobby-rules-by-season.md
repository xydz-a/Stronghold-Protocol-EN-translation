## 2026-12-12

### YuriRestia's lobby rules, now with Season 3

- Merged [YuriRestia/Stronghold-Protocol-EN-translation](https://github.com/YuriRestia/Stronghold-Protocol-EN-translation)'s `staging` (0.3.4-13): the Custom Lobby Modifications (cheats, alliance modules, rebalanced alliances, chosen map and bans), the SPA-CC Risk tags, Mod Z / W / V, Challenges, vanilla or modded matchmaking, match records and the newer AI profiles. Season 3 keeps everything it had.
- A room offers only the lobby rules its season can play. Season 3 rooms offer these Risk tags: Objective: Intern, Barge, Low Efficiency, Deep Infiltration, Last Line of Defense and Junk; Environment: Suffocation; Originium Zone: Activation, Elements, Arts, Physical and Lockout; Famiglia, Delegation and Vengeance. The cheats, the map choice and the automatic tag award are offered there too.
- The rules written for Season 2's own operators, items and Strategies (Objective: Investor and Strategy, Patriot, Mod Z, the alliance modules, the rebalanced alliances, Transmitter+, Isomorph+) stay in Season 2: the same ids are other operators in other seasons. Objective: Swift and Foresight and the chosen bans are offered in Seasons 1 and 2. Switching a room to another season drops the rules that season does not offer.
- Season 3 matches now actually play with the room's lobby rules. A Season 3 room's match runs in that season's own match host, and the rules (and the AI seats' chosen bot profiles) were lost on the way there, so a Season 3 match played the original rules whatever the room had set.
- New lobby rule **Battle speed** (Match tab): battles run at 3×, 4× or 6× instead of the original 2×, in every season; the Rest Phase, the shop and every choice keep their timers. Not a cheat. Like every lobby rule, it keeps the room out of matchmaking.
- The shop's Deck button (the shared deck: copies left of each operator) is in Season 3's shop too, as a small pill beside the "Remaining placements" count.
- Season 3's final bosses and their parts count for Originium Zone: Activation (the final Leader's ATK) and Elements (the Leaders' damage reduction).

Kind: player

Server cost: none (the same match code paths; the rules are checked once per room change and once per match)

Operator notes:

- Scene extracts are now version 7 (Yuri's vertex-colour fix on top of upstream's 6): `node tools/setup.mjs` asks to re-run `--scenes` once.
- New outfits' own effects arrive in the CN client's hot update first: `extract.py --only fx --fx-skins --fx-add-only` now reads `Arknights_Data/PersistentData/Bundles` too (with hashed bundle names), and `fetch-assets` ends with a list of outfits whose effects are missing (`tools/assets/outfit-fx-check.mjs`).
