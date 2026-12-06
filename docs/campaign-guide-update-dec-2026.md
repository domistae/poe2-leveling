# Campaign guide — update review (Dec 2026)

A comparison of three campaign videos (transcripts pasted on 6 Dec 2026) against what the site says
today: the leveling hub (`poe2_leveling_guide.html`, including the *Speedrun & Efficiency Tips*) and
the Act I–IV pages. For each difference: **Add**, **Change**, **Delete** or **Verify**, and why.

Nothing here has been applied to the HTML yet.

---

## 1. Sources and how far to trust them

| Code | Video | Patch / era | Good for |
|---|---|---|---|
| **A** | "10 early-game power spikes" (ExileCon finals racer) | General advice; says "1.2" twice, almost certainly a mis-heard "1.0" | Gear, gems, XP rule, ascendancy timing — mostly patch-independent |
| **B** | Angormus — full Act I–IV walkthrough (Warrior, Smith of Kitava) | **0.5.5, Forbidden Rites** (Rituals in every zone) — the same patch the site covers | Rewards, secrets, lieutenants, routing tells, speedrun tricks |
| **C** | Disciple of Varashta 1-to-maps "100%" stream (Sorceress → Varashta) | Pre-1.0 (still has Interludes) | XP management, early-ascend builds, a few tricks |

**Before anything else:** 1.0 launches on **11 December 2026** with Acts V and VI and **without the
Interludes**. None of the three videos covers 1.0. Everything below is about Acts I–IV as they were in
0.5.5; each Add/Change should be re-checked in the first days of 1.0 before it goes live, and items
marked **Verify** must be checked in game.

**B's Forbidden Rites rewards are league-only.** B lists a guaranteed Ritual reward in almost every
zone (Lv 2–12 gems, Alchemy/Exalted/Vaal Orbs, a Lesser Jeweller's Orb in Buried Shrines, a Greater
Jeweller's Orb in Ngakanu, a GCP on the Isle of Kin…). That league ends with 1.0, so **do not add
these to the act pages**. At most, summarise them in the Forbidden Rites entry of the
"Previous leagues" archive on `poe2_league_guide.html`.

### Name fixes when reading the transcripts

Auto-captions mangle names. The site's spelling on the right:

| Transcript | Site |
|---|---|
| Wrath Breaker | Rathbreaker |
| Trial of the Sisyphus / Secumas | Trial of the Sekhemas |
| Balbala's Barrier | Djinn Barya |
| Zayclution / Exclusion, the Chimera · Cimmerian Witlands | Xyclucian, the Chimera · Chimeral Wetlands |
| Arakaali / Aria Agni | Areagne |
| Cervie / Survi | Servi |
| Ossuary bug / Azoc | Azak Bog / Orok |
| the Shard | Deshar |
| Ketch / Catch / Tadj Bay | Kedge Bay |
| Fakapanu | Whakapanu Island |
| Cannu / Nikanu / Nano | Ngakanu |
| nod jawbone / rib / collar bone | Gnawed Jawbone / Rib / Collarbone |
| Mahr Gear | crop-circle lieutenant (Ogham Farmlands) |
| GCP | Gemcutter's Prism |

---

## 2. Top priorities

1. **Rewrite three hub tips that the videos contradict**: "Don't study layouts", "Don't over-craft /
   save artificers until the end of Act 4" and the Cemetery Draven/Asinia tip (§3).
2. **Add missing guaranteed rewards** — mostly Zarka's quest turn-ins in Act II and boss gem drops in
   Act III, which the site lists as plain "talk to" steps (§4).
3. **Settle four direct conflicts in game**: Rog vs Makoru for the boat charter, the Matlan portal
   skip, Brambleghast/Lachlann gem type, the Shark Fin reward (§5).
4. **Add a "Power spikes" block to the hub** (from A) — the site has nothing on gear crafting, gem
   levelling, jeweller's orbs, curses or keystones.
5. **Add a level-targets table and the "new instance vs respawn at checkpoint" rule** (from B and C).
6. **Turn the layout tells from B/C into `note cue` boxes** in the zones where they apply; the site
   already has the Cues toggle for exactly this.

---

## 3. Leveling hub — Speedrun & Efficiency Tips

### Change

| Current tip | Change to | Why |
|---|---|---|
| **Don't study layouts.** (Sunna: too much reworked in 0.5) | **Learn the tells, not the layouts.** Hug the outer wall when unsure; use zone tells (see the Cues boxes on each act page). | B and C both run 0.5.x and navigate almost every zone with a tell (stairs always up in Traitor's Passage, follow the lava in Volcanic Warrens, checkpoint in the middle of Heart of the Tribe = wrong way…). The Sunna quote is still true for memorising exact maps, but "push forward even when unsure" undersells what players actually do. |
| **Don't over-craft.** Expect a whole act without a weapon upgrade. | Upgrade weapon **bases** as they drop (check poe2db for when your next base unlocks); Transmute + Augment early bases only. At **Lvl 16** do one proper craft (see Power spikes). | A: base upgrade alone ≈ +50% DPS (Crude Bow 9 → Short Bow 13.1); a level-16 regal/exalt craft is one of the biggest attack-build spikes. The current tip tells attack builds to skip it. |
| **Save artificers, runes and whetstones for the end of Act 4.** | Spend 1–2 Artificer's Orbs and a **Storm Rune** on the Lvl 16 weapon; save the rest. | A: Storm Rune is the highest-damage rune and its Shock makes enemies take 20% more damage. |
| **Ration regals and exalts** — one or two regals per act; save exalts. | Keep, but note the exception: the Lvl 16 weapon craft (Regal → Exalts to fill prefixes) is worth it. If the regal rolls badly, keep the currency and wait for a better base. | A. |
| **Act I — Cemetery.** Do Draven first, then leave and re-enter to refresh the zone before Asinia. | Peek into both tombs; the **second** tomb you enter is area Lvl 9. Ctrl+click the first tomb's entrance → **instance manager → new instance** so both bosses are Lvl 9. | B: the zone level rises when you enter the second tomb, and uniques drop items 2 item levels above the area — so both bosses at Lvl 9 can drop ilvl 11 bases (Forge Maul). "Leave and re-enter" does not reset a zone; a new instance does. |
| **Act II — trial room preference: Ritual > Chalice > Hourglass > Gauntlet.** | **Verify**, then either keep or switch to: rooms that give **keys** and **many rares** first (Hourglass, Chalice), Ritual over Gauntlet; always open blue chests (relics). | B ranks Hourglass/Chalice highest when ascending at 28 for gear. Not necessarily wrong, but the reason (keys, rares, relics) should be in the tip. |
| **Menu hotkeys.** "Ctrl+Shift+L/R-click on the hotbar assigns weapon-swap skills." | **Verify**: B uses Ctrl+Shift+**left** / **right** click **on the passive tree** to put a point into weapon set 1 / 2. | Probably the current text is wrong about where it applies. |
| **Pick a levelling Ascendancy.** | Add: **builds that only work after ascending** (e.g. Disciple of Varashta) should kill **Balbala at ~Lvl 17–22** and ascend early, and respec at the Hooded One at the same time. | A and C. Today's tips say "skip Balbala, ascend at 28" for everyone. |
| **Focus magic packs** (≈3.5× XP). | Keep; B says "over three times". Fine as is. | — |
| **Stay on the XP curve.** | Add: below your level, zones give far less XP — **push into a new zone rather than farming an old one**; and **respawn at checkpoint does not bring back magic packs; a new instance does**. | A (push forward), C (new instance for magic packs). |

### Add (new tips)

| Tip | Why / source |
|---|---|
| **Wolf form dodge-roll to travel.** Equip a talisman in weapon set 2, go wolf, hold a *dodge-only* key bound next to sprint. Faster than sprinting and you can't be knocked down. | B and C both do this all campaign; bind "Dodge roll only" in the options. |
| **Respawn at checkpoint tricks**: refills flasks (waypoint checkpoints); rerolls a lieutenant's / strongbox's modifiers; skips lore (Lachlann's gate); snaps Asala to you; skips the Mawdun Mine elevator. | B. Only in Softcore — in Hardcore use the waypoint. |
| **Skip walks and talk**: Esc twice closes NPC dialogue; dodge-roll out of an NPC after clicking; exit to character select and back to start in town (Oswald, Act II end, Act III end). | B. |
| **Never vendor a weapon that holds a skill's support gem.** Skills granted by an item keep their supports in the item; sell it and the support is gone (buy it back before leaving town). | C lost a support gem this way. |
| **Rarity from Act II on.** Pick up item rarity on gear when it's free; it pays off in currency (B found two Divines). | B. |
| **Item levels matter.** Unique monsters drop items 2 ilvl above the area; rares in Ogham Manor can drop ilvl 16 (the next weapon-modifier breakpoint). | B. |
| **Gamble at Tujen at Lvl 46, 54, 60** — the base/modifier breakpoints. | B. |
| **Loot filter with sounds** for quest items (Soul Cores, Chapel Key) — you hear which direction they dropped. | B, C. |
| **Keep a clean inventory**: useful items left, junk right. | C. Minor; optional. |
| **Chest armour hides a movement-speed penalty** — take it off for long walks (Temple of Kopec stairs). | B. **Verify** before adding. |

### Delete (after 1.0)

| Item | Why |
|---|---|
| "Confirm your Ascendancy is final before the +2 SP completion turn-in at the end of the Interludes." | Interludes are gone in 1.0; move to whatever replaces it in Act V/VI. |
| Interludes card in *Campaign Progress* (Lvl 52–59) and the Interludes link in the act strip | Same. Not in the videos' scope, listed so it isn't forgotten. |
| "Before maps — the Arbiter of Ash…" | Check whether still true in 1.0; not covered by the videos. |

### New hub section: Power spikes (from A)

A short block, one line each, above or below the speedrun tips:

1. **Weapon bases** — upgrade as soon as the next base drops; Transmute + Augment only.
2. **Flat added damage to attacks on gloves and rings** — big for one-handers; A went 9 → 16 DPS at Lvl 3 with two items. Use the vendor regex.
3. **Support gems** — first from Renly (Mud Burrow) or Areagne. Put them on your main damage skill.
4. **Jeweller's Orbs** — Lesser = 3rd support socket, Greater = 4th. Guaranteed Lesser: Orok/Azak campfire basket (Sandswept Marsh, kill the two rares first) and the Isle of Kin delving site. Greater: **Verify** in 1.0 (A: "historically" at the end of Act IV; in 0.5.5 it was the Ngakanu Ritual reward).
5. **Skill gem levels** — use uncut gems to level your main skill (≈15% more per level for attacks, 35%+ for spells). Amulets can roll **+1/+2 to skill levels** — check every amulet and vendor.
6. **Levels** — the margin rule, and hit the right level *before* a power boss (Lvl 14 Geonor, 28 Jamanra…).
7. **Spirit** — 30 from the King in the Mists (~Lvl 10). War Banner is a strong first pick for attacks.
8. **Debuffs** — Shock (Storm Rune), curses (Elemental Weakness / Despair), Exposure (Frost Bomb).
9. **Keystones** — grab them as soon as you can path there (e.g. Wild Surge Incantation, Hollow Palm Technique).
10. **Respec and ascend together** — refund at the Hooded One for gold; Disciple of Varashta is the example.
11. **Ascendancy** — Act II Balbala/Barya → Sekhemas; Act III Chimera → Inscribed Ultimatum → Chaos.

Optional extra from A: the **Lvl 16 weapon craft** — best magic base → Regal → Exalts for prefixes
(Alt shows prefix/suffix) → 1–2 Artificer's Orbs → Storm Rune + damage runes → quality. An
**Essence of Abrasion** on a base with %physical damage works instead of the Regal.

### New hub block: level targets (from A, B, C)

| Point | Target | Source |
|---|---|---|
| Ervig, the Rotted Druid (Grim Tangle) | 6 | A, B (gem tier unlocks) |
| Before Ogham Village | 11 (Forge Maul ilvl) | B |
| Geonor | **14** (new instance in Ogham Manor if short) | site ✓, B, C |
| Entering Act II zones | 3 under area; from Lvl 16, 4 under | A, C |
| End of Traitor's Passage | 16–17 | C |
| Valley of the Titans | 22 | C |
| Jamanra (Dreadnought) | **28 minimum**; reset the Dreadnought in a new instance for its magic pack if short | site ✓, C |
| End of Act II | 28–29 | site ✓, B |
| Trial of Chaos | 32 (area 38 within margin) | B |
| Leaving Chimeral Wetlands | 32 | C |
| End of Act III | 39 minimum, 40–41 ideal | B, C |
| Act IV farm spot if behind | Isle of Kin | C |
| Arastas | 45 | C |
| End of Act IV | 46–48 | C |

The current hub tip "aim Lvl 30 entering Act III" is fine but sits apart; fold it into this table.

---

## 4. Act pages — additions and changes

New steps need new `data-step` numbers (current highest: Act I 67, Act II 78, Act III 90, Act IV 67).
Existing step ids must not change.

### Act I

| Where | What | Type | Why / source |
|---|---|---|---|
| Riverbank | Warrior/martial one-hander: keep the starter weapon, respawn at checkpoint → second weapon to dual-wield. Identify Miller's drops to sell. | Add (tip) | B |
| Clearfell | Abandoned Stash is "next to Vera at the Grelwood entrance" — add location hint. | Change | B |
| Grelwood | Lieutenant mods too hard? Respawn at checkpoint rerolls them (Areagne). | Add (tip) | B |
| Gerung, the Brambleghast | Site: *Skill Gem Lv2*. B: *Support Gem Lv2*. | **Verify** | Conflict |
| Red Vale | Obelisks hum — you hear them from far off. Casters: weapon racks drop only martial weapons/quivers. | Add (cue/tip) | B, C |
| Grim Tangle | Layout tell: spiral out from the entrance; boss room has a checkpoint. | Add (cue) | B |
| Cemetery of the Eternals | **Take the waypoint at the start — it isn't granted automatically.** | Add (step) | B |
| Cemetery | Rewrite the Draven/Asinia ordering (see hub tips). | Change | B |
| Lachlann | Respawn at checkpoint after opening the Memorial Gate skips his speech. Site: *Skill Gem Lv3*; B says "level three support skill gem". | Add (tip) + **Verify** | B |
| Hunting Grounds | Hugging the wall finds Freythorn, Farmlands and Crowbell; signpost points to Farmlands (already a cue ✓). | — | B confirms site |
| Crowbell | Stun him back into the bell to shorten the fight. | Add (tip) | B |
| Ogham Farmlands | The blockage on the road is in every layout: Pounce/Leap Slam over it or walk around. | Add (cue) | B |
| Ogham Village — Smithing Tools | Reward also includes a **rune choice** (Desert / Glacial / Storm / Iron) from Renly. | Add (reward) | B |
| Executioner → Leitis | Talk to Leitis at the lever, or she won't come to town and you miss her **Uncut Skill Gem Lv5**. | Add (reward) + **Verify** | B |
| Freythorn | Rare baskets in the side outcroppings; after turning in, right-click a cut spirit gem to activate it. | Add (tip) | B |
| Manor Ramparts | One way is always a dead end. | Add (cue) | B |
| Ogham Manor floor 3 | Always go through the table; the other way is a dead end. | Add (cue) | B |
| Geonor | (1) Keep him in the middle of the arena to stop one of his phase attacks. (2) A raised shield / parry blocks his beams. (3) Speedrun: kill Geonor first, checkpoint to Candlemass while Geonor's loot drops (~40 s). | Add (tips) | B. C says the opposite about the middle — **Verify** (1). |

### Act II

| Where | What | Type | Why / source |
|---|---|---|---|
| Vastiri Outskirts | **(Opt) Raider camp chest → Uncut Support Gem Lv2** (first tier-2 support). Tell: thrown spears point to Rathbreaker. | Add (step + cue) | B |
| Halani Gates (steps 7–9) | B: talking to Asala at the Halani Gates is "no longer required". | **Verify** → mark optional | B |
| Mawdun Quarry | Forsaken Hulks (wheel) hit very hard; monsters here drop extra whetstones and scraps. | Add (warning) | B |
| Mawdun Mine | Elevator skip: respawn at checkpoint lands you at the bottom. Possible guaranteed Essence of Insulation. | Add (tip) + **Verify** essence | B |
| Traitor's Passage | Tell: **always take stairs up**. Bell chest: B says it holds an Uncut Skill Gem Lv6 (site: "random loot"). | Add (cue) + **Verify** | B |
| Traitor's Passage — Balbala | Add the early-ascend exception (Varashta-type builds kill her here). | Change (tip) | A, C |
| Halani Gates | **(Opt) Lim the Impaler** (lieutenant) → guaranteed rare martial weapon; impaled corpses → martial weapons. Pounce through the gates to skip waiting for Asala. | Add (step + tip) | B |
| After Halani Gates — Zarka (step 26) | Reward: **Uncut Skill Gem Lv7** (the first one). | Add (reward) | B |
| Mastodon Badlands | **(Opt) Abyss → Gnawed Jawbone**. Fossilized Memorial = the site's "Shrine of Bones" (Support Gem Lv2) — check name. | Add + check name | B |
| Bone Pits | Tell: green fires light up as you pass on the correct path. Kill the mage first (Bob drops loot at once). | Add (cue/tip) | B |
| Mastodon Tusks → Zarka (step 34) | Reward: **Uncut Support Gem Lv2**. | Add (reward) | B |
| Keth | Snakes along the way = you're heading to Kabala. | Add (cue) | B |
| Buried Shrines | Offering gives a **resist ring + a matching rune**. Stone statues encounter → Support Gem Lv2. The "Guarded sarcophagus — Lesser Jeweller's Orb" may have been the Ritual reward. | Change + **Verify** | B |
| Water Goddess | Esc twice at the bed edge skips her speech. | Add (tip) | B |
| Essence of Water → Zarka (step 49) | Reward: **Uncut Support Gem Lv2**. | Add (reward) | B |
| Valley of the Titans | **Essence of Enhancement** on one of the three side paths; **(Opt) Abyss → Gnawed Rib**; a rare chest. | Add (steps) | B |
| Titan Grotto | Titan sword → **Lesser Iron Rune**. Zalmarath's "armpit" is a safe spot. | Add | B |
| Flame Ruby → Zarka (step 56) | Reward: **Uncut Support Gem Lv2**. Clear 4×2 inventory space for the horn item. | Add (reward + tip) | B |
| Deshar backup Barya | Hub says "Watchful Twins", act page says "2 Vultures". Use one name. | Change | B uses Watchful Twins |
| Trial of the Sekhemas | If you skipped Balbala you must **talk to Zarka with the Barya in your inventory** before you can travel. Keep every relic (3-to-1 at the Reforging Bench). | Add (tips) | B |
| Path of Mourning | A Pounce/Leap Slam crosses floor gaps; otherwise you walk around. | Add (tip) | B |
| After Tor Gul | B gets an **Uncut Skill Gem Lv8** here. | **Verify** source NPC | B |
| Jamanra | Raise shield during the lightning attack → no damage. | Add (tip) | B |

### Act III

| Where | What | Type | Why / source |
|---|---|---|---|
| Orok campsite basket | Note: kill the **two lieutenant rares** first. | Change | A, B |
| Jungle Ruins | Snakes on the ground lead to the Venom Crypts. | Add (cue) | B |
| Venom Crypts | **(Opt) Abyss → Gnawed Collarbone**; **(Opt) Priesthood Crypt rare chest → Uncut Support Gem Lv3**. Corpse exit drops you near the Jungle Ruins exit. | Add (steps) | B |
| Mighty Silverfist | Also drops **Uncut Skill Gem Lv9**. Respawn at checkpoint resets his position. | Add (reward + tip) | B |
| Infested Barrens | Tell: ground changes sand → jungle near the exit. | Add (cue) | B |
| Xyclucian | Pillar mechanic: hit him off a pillar, finish him before he returns. Drops **Lv9 gem** with the Ultimatum. | Add | B |
| Trial of Chaos | Enter at Lvl 32+ (area 38). | Add (tip) | B |
| Machinarium / Sanctum | Soul Cores drop out of your inventory on death, reset or leaving. Reset trick: respawning rerolls core positions. Run along the outer wall so you can place a core by sound. | Add (tips) | B, C |
| Zicoatl | Drops **Uncut Skill Gem Lv10**. | Add (reward) | B |
| Matlan Waterways | B still does the canal-mechanism **portal skip** in 0.5.5; the site says it's no longer needed. | **Verify** | Conflict |
| Drowned City | Route: bottom path, then right, then up. Side doors here hold rare chests (no idols). | Add (cue) | B |
| The Molten Vault | Frost Core chests: 1st → **Support Gem Lv3**, 2nd → **rare Ruby Ring** (site says "gold chests"). | Change (rewards) | B |
| Temple of Kopec | Floor 2: the way to the boss is across a gap — needs a movement skill. Ketzuli drops **Uncut Skill Gem Lv11**. | Add | B |
| Utzaal / Aggorat idols | 4 idols in total: 2 in Utzaal, **2 in Aggorat** → ~20,000 gold with Oswald. Site only mentions Utzaal. | Change | B |
| Utzaal | Cross water whenever you can; go up/right. Pounce into Viper's arena in wolf form to skip the walk-in. | Add (cue/tip) | B, C |
| Aggorat | Poor XP zone — be 39+ before the Black Chambers. Dead end near a passage = the passage is on the other side. | Add (tip) | C |
| Black Chambers | After Doryani: Ctrl+click idols to sell; exit to character select to skip the walk. | Add (tip) | B |

### Act IV

| Where | What | Type | Why / source |
|---|---|---|---|
| Kingsmarch — boat charter | B (0.5.5) waits for **Rog** to walk through town to get the charter; site says "Rog does nothing this patch — Makoru". | **Verify** | Conflict |
| Kingsmarch | Talk to Tujen now (needed for him in your hideout later). | Add (tip) | B |
| Rare-only vendors | **Arastas servitor** (before the story, rare jewellery/caster items), **Ngakanu martial-weapon vendor**, **Kaimana** (rare jewellery, after the Shark Fin). | Add (routing note) | B |
| Kedge Bay | **(Opt) Noxious lieutenant → Alchemy Orb.** | Add | B |
| Journey's End | **Warning: the loot boat explodes** and sends you back to the start of the zone. Hug the edge to find Captain Hartlin. Tujen's reward also includes an **Uncut Gem Lv13**. | Add | B |
| Abandoned Prison | Tell: hug the ship side (3 of 4 layouts). **Chapel Key drops only from Necromancers and is lost if you leave or respawn** — open the chapel in one go. | Add (cue + warning) | B, C |
| Solitary Confinement | Linear; a Silver Charm ignores the wave slow. Prisoner: use the ballista at ~50% and ~25% or he regenerates. | Add (tips) | B |
| Shrike Island | Spiral, counter-clockwise. A checkpoint inside a cave = map piece; a shrine cave = save it for the boss. | Add (cues) | B, C |
| Isle of Kin | **Voltaxic Spire** next to the checkpoint: movement speed + lightning damage buff, survives a reset. | Add | B |
| Volcanic Warrens | Tell: follow the lava flow to the boss. | Add (cue) | B |
| Whakapanu — Clawcrunch | **One chance only**: if you die or respawn after he appears, he's gone. | Add (warning) | B |
| Whakapanu — Shark | Walk up to the water to summon it. | Add (tip) | B |
| Singing Caverns | Follow the singing; a blocking position skips Diamora's second phase. **Talk to Matiki** or he won't board. | Add | B |
| Matiki | The site says "her" in Routing Notes and "he" in step 33. B says "him". | Change (consistency) | B |
| Shark Fin → Kaimana | B's choice: +30% global Armour/Evasion/ES, 15% of armour vs elemental, deflection from evasion, or faster ES recharge. Site: "Uncut Gem Lv11 + Tukuama stat blessing". | **Verify** | Conflict |
| Halls of the Dead | Keep the res recommendation; add that blank tattoos can be used later at the totem if you forget. | Add (tip) | B |
| Arastas | Talk to the Hooded One **and Makoru** in town first. **Clear the church pack fully** — respawning before that locks you in the church again. Torvian drops **Uncut Skill Gem Lv12**. | Add | B |
| Excavation | Pounce through in wolf form to skip the walk-in; you don't need to talk to the Hooded One after Benedictus. | Add (tip) | B, C |
| Ngakanu | Hug the buildings rather than the outer wall; go the waypoint's side. | Add (cue) | C |
| Heart of the Tribe | Tell: a checkpoint in the middle = wrong way; go uphill. | Add (cue) | B |
| Tavakai | Stay on top of him in melee (he won't use his big attacks); phase 2 opener fires deadly projectiles; hug the arena edge to avoid the sun blast. | Add (tips) | B |

---

## 5. Open conflicts — check in game (1.0)

| # | Question | Site says | Video says |
|---|---|---|---|
| 1 | Who gives the boat charter? | Makoru; Rog does nothing | Rog (B) |
| 2 | Is the Matlan canal portal skip still a thing? | No, final canal pre-drained | Yes (B) |
| 3 | Brambleghast and Lachlann drops | Skill Gem Lv2 / Lv3 | Support Gem Lv2 / "support skill gem" Lv3 (B) |
| 4 | Shark Fin reward | Uncut Gem Lv11 + Tukuama blessing | Defence lesson choice (B) |
| 5 | Halani Gates visit with Asala | Required steps | Optional (B) |
| 6 | Leitis Lv5 gem after Executioner | not listed | yes, if you talk to her (B) |
| 7 | Lv8 gem after Tor Gul / Deshar | not listed | yes (B) |
| 8 | Traitor's Passage bell chest | random loot | Lv6 skill gem (B) |
| 9 | Buried Shrines Lesser Jeweller's | guarded sarcophagus | Ritual reward (B) |
| 10 | Weapon-set point hotkey | Ctrl+Shift click on hotbar | Ctrl+Shift click on passive tree (B) |
| 11 | Geonor in the middle of the arena | — | good (B) / bad (C) |
| 12 | Hidden movement penalty on chest armour | — | yes (B) |
| 13 | First guaranteed Greater Jeweller's Orb | — | end of Act IV "historically" (A) |

---

## 6. What the videos confirm (no change needed)

Margin-of-safety XP rule · magic packs ≈3× XP · Red Vale weapon racks · Mastodon before Keth for
the Kabala Lv7 gem · ascend at Lvl 28 with the Deshar Barya (for most builds) · Smith of Kitava white
chest · Servi's permanent choice · Flameskin rituals · Vaal Goliath heart · Magma Twins kill order ·
Mimok T4 support · Blind Beast Greater Rune · Eye of Hinekora waterfall chest · Arastas bells ·
Torvian rock tactic · Candlemass +20 life · Geonor at Lvl 14 · Ogham Manor floor-direction rule.

---

## 7. Suggested order of work

1. Wait for the 1.0 patch notes (11 Dec) and settle §5.
2. Hub: rewrite/add tips (§3), Power spikes block, level-targets table.
3. Acts I–IV: rewards first (quick, high value), then cues, then tips.
4. Forbidden Rites archive: optional one-paragraph summary of its campaign Ritual rewards.
5. Bump "Last updated" and the patch label once the pages say 1.0.
