/* Original fantasy content inspired by broad action-RPG, MMO and raid design traditions. */
window.PQ_WORLD_CONTENT={
 dungeons:[
  ["Hollowroot Cellar",2,"The Rootbound","Verdant Signet","Overgrown crypt beneath an abandoned orchard."],
  ["Gloamwatch Crypt",4,"Warden of Dust","Cryptguard Mantle","A burial maze patrolled by oathless sentinels."],
  ["Frostvein Halls",8,"Thane Skeld","Frostvein Greatblade","A mountain hold sealed beneath blue ice."],
  ["Sunken Observatory",12,"The Drowned Astrologer","Tideglass Focus","A drowned academy where constellations move below the water."],
  ["Ashen Foundry",16,"Forgemaster Vulk","Cinderplate Harness","A furnace complex still forging armour for a dead army."],
  ["Obsidian Sanctum",20,"The Umbral Regent","Regent's Black Sigil","A fortress-temple built around a living shadow."],
  ["Thornwake Warrens",24,"Matriarch Veyra","Thornwake Bow","A root-choked burrow ruled by a venomous broodmother."],
  ["The Hollow Crown",28,"Crownless Marshal","Crownless Greathelm","A royal keep trapped in an endless siege."],
  ["Stormglass Archive",32,"Archivist of Thunder","Stormglass Grimoire","A sky library struck by a storm that never ends."],
  ["Gravetide Catacombs",36,"Admiral Morcant","Gravetide Cutlass","A drowned fleet's dead crew march through salt crypts."],
  ["Emberdeep Caldera",40,"The Molten Choir","Caldera Heart","A volcanic cavern where fire spirits sing in unison."],
  ["Nightbloom Garden",44,"The Pale Gardener","Nightbloom Circlet","A moonlit garden that feeds on forgotten memories."],
  ["Wyrmglass Reliquary",48,"Vael the Glass Wyrm","Wyrmglass Fang","A crystal vault guarded by an ancient scaled horror."],
  ["The Shattered Belfry",52,"Bell-Keeper Odran","Resonant Warhammer","A ruined tower whose bells fracture time."],
  ["Sablemoon Bastion",56,"The Eclipse Knight","Sablemoon Plate","A fortress caught between dusk and dawn."],
  ["Root of the World",60,"The Worldroot Avatar","Worldroot Aegis","Descend into the heart of the oldest living tree."]
 ].map(([name,tier,boss,loot,theme])=>({name,tier,boss,loot,theme})),
 raids:[
  {name:"Citadel of the First Flame",size:"8 players",bosses:["Gatewarden Rhun","The Cinder Twins","High Pyre Seraph"],level:12,loot:"First Flame Regalia",theme:"A three-wing assault on a sunken fire citadel."},
  {name:"The Shattered Crown",size:"10 players",bosses:["Marshal of Ash","The Mirror Regent","Queen Without Dawn","Crown-Eater"],level:24,loot:"Crownfall Armaments",theme:"A fallen dynasty's fortress and fractured throne."},
  {name:"Eclipse of Aelmoor",size:"12 players",bosses:["Night Herald","The Bound Star","Aelmoor's Warden","The Eclipse Sovereign"],level:36,loot:"Eclipsebound Relics",theme:"A celestial breach over the old capital."},
  {name:"Vault of the Deep Titans",size:"12 players",bosses:["Anchor Colossus","Silt-Mother","The Drowned Titan"],level:44,loot:"Titanwake Arsenal",theme:"A pressure-sealed vault beneath the continental shelf."},
  {name:"Throne of Storms",size:"16 players",bosses:["Tempest Marshal","Four Sky Sentinels","Stormheart Dragon"],level:52,loot:"Stormheart Regalia",theme:"A moving sky citadel above the thunder sea."},
  {name:"The Worldroot Siege",size:"16 players",bosses:["Barkbound General","The Sap-Forged","Worldroot Devourer"],level:60,loot:"Worldroot Mythics",theme:"Defend the living axis of the realm from a blight host."},
  {name:"Abyssal Star Engine",size:"20 players",bosses:["Engine Custodian","The Null Choir","Star-Eater Prime"],level:68,loot:"Nullstar Relics",theme:"A cosmic machine buried under a dead observatory."},
  {name:"Crown of the Last Dawn",size:"20 players",bosses:["Dawnless Champion","The Three Oaths","Last Dawn Ascendant"],level:76,loot:"Last Dawn Mythic Set",theme:"A final trial at the edge of a collapsing age."}
 ],
 items:[
  ["Ashen Oathblade","Weapon","Greatsword","Epic",18,"A broad blade tempered in the First Flame."],
  ["Moon-Sunder Katana","Weapon","Katana","Legendary",22,"A curved blade that leaves a pale arc in the air."],
  ["Thornwake Longbow","Weapon","Bow","Rare",14,"A yew bow strung with living briar."],
  ["Stormcall Glaive","Weapon","Polearm","Epic",20,"A polearm that gathers static before impact."],
  ["Gravetide Twinblades","Weapon","Dual Blades","Epic",19,"Paired blades recovered from a drowned admiral."],
  ["Oathkeeper Warhammer","Weapon","Hammer","Rare",16,"A hammer carried by the old border wardens."],
  ["Runebound Scepter","Weapon","Staff","Legendary",24,"A scepter etched with a shifting spell lattice."],
  ["Dawnward Mace","Weapon","Mace","Rare",13,"A sun-marked mace made for temple guardians."],
  ["Blackglass Dagger","Weapon","Dagger","Epic",17,"A dark shard honed to a silent edge."],
  ["Wyrmglass Fang","Weapon","Greatsword","Legendary",26,"A weapon shaped from the scale of Vael."],
  ["Cinderplate Helm","Armor","Head","Rare",12,"A heat-resistant helm from the Ashen Foundry."],
  ["Cinderplate Hauberk","Armor","Chest","Epic",18,"Layered plates that retain a furnace glow."],
  ["Cinderplate Gauntlets","Armor","Hands","Rare",11,"Heavy gloves with fireproof joints."],
  ["Cinderplate Greaves","Armor","Legs","Rare",12,"Greaves built for a forge champion."],
  ["Cinderplate Sabatons","Armor","Feet","Rare",10,"Boots with a tempered iron sole."],
  ["Sablemoon Circlet","Armor","Head","Epic",16,"A circlet that dims nearby light."],
  ["Sablemoon Mantle","Armor","Chest","Legendary",24,"A mantle woven from dusk-thread."],
  ["Sablemoon Grips","Armor","Hands","Epic",15,"Gloves stitched with silver eclipse marks."],
  ["Sablemoon Tassets","Armor","Legs","Epic",16,"Flexible armour for a twilight duelist."],
  ["Sablemoon Boots","Armor","Feet","Epic",14,"Soft steps across stone and ash."],
  ["Worldroot Aegis","Offhand","Shield","Legendary",25,"A shield grown around an ancient seed."],
  ["Tideglass Buckler","Offhand","Shield","Rare",12,"A translucent guard that ripples when struck."],
  ["Signet of the First Flame","Accessory","Ring","Epic",17,"A ring holding a coal that never cools."],
  ["Wyrm-Eye Pendant","Accessory","Amulet","Legendary",23,"A pendant set with a dragon's seeing stone."],
  ["Nullstar Band","Accessory","Ring","Mythic",30,"A band that seems to contain a pinprick of night."],
  ["Stormheart Torque","Accessory","Amulet","Epic",19,"A torque that hums before a storm."],
  ["Runescarred Charm","Accessory","Charm","Rare",10,"A small charm marked by an unknown alphabet."],
  ["Dawn Oath Cloak","Armor","Chest","Rare",13,"A travel cloak bearing a faded sun sigil."]
 ].map(([name,slot,type,rarity,level,desc])=>({name,slot,type,rarity,level,desc})),
 weaponSets:[
  {name:"Ashen Oath",pieces:["Ashen Oathblade","Cinderplate Helm","Cinderplate Hauberk"],bonus:"2 pieces: +4 STR. 3 pieces: +6% boss damage."},
  {name:"Sablemoon Duelist",pieces:["Moon-Sunder Katana","Sablemoon Circlet","Sablemoon Mantle"],bonus:"2 pieces: +5 DEX. 3 pieces: +8% critical chance."},
  {name:"Stormcaller",pieces:["Stormcall Glaive","Stormheart Torque","Tideglass Buckler"],bonus:"2 pieces: +4 INT. 3 pieces: +10% storm damage."},
  {name:"Wyrmglass Hunter",pieces:["Wyrmglass Fang","Thornwake Longbow","Wyrm-Eye Pendant"],bonus:"2 pieces: +5 DEX. 3 pieces: +8% damage to elite foes."}
 ],
 armorSets:[
  {name:"Cinderplate Vanguard",pieces:["Cinderplate Helm","Cinderplate Hauberk","Cinderplate Gauntlets","Cinderplate Greaves","Cinderplate Sabatons"],bonus:"2 pieces: +5 CON. 4 pieces: +8% damage reduction."},
  {name:"Sablemoon Regalia",pieces:["Sablemoon Circlet","Sablemoon Mantle","Sablemoon Grips","Sablemoon Tassets","Sablemoon Boots"],bonus:"2 pieces: +5 INT. 4 pieces: +10% dodge recovery."},
  {name:"Dawnward Sentinel",pieces:["Dawnward Mace","Dawn Oath Cloak","Worldroot Aegis"],bonus:"2 pieces: +5 WIS. 3 pieces: +10% healing received."}
 ],
 runes:[
  ["Ember Rune","Weapon","+3% fire damage","Rare"],["Frost Rune","Weapon","+3% frost damage","Rare"],["Gale Rune","Weapon","+2% attack speed","Epic"],["Grave Rune","Weapon","+4% damage to undead","Rare"],["Titan Rune","Armor","+4% maximum health","Epic"],["Bastion Rune","Armor","+2% damage reduction","Epic"],["Mender Rune","Armor","+3% healing received","Rare"],["Fortune Rune","Accessory","+2% loot discovery","Epic"],["Starfall Rune","Weapon","+5% critical damage","Legendary"],["Worldroot Rune","Armor","+5 CON and +2% regeneration","Mythic"]]
  .map(([name,slot,effect,rarity])=>({name,slot,effect,rarity})),
 rumours:[
  ["The Bell Beneath the Mire","A ferryman swears a bell rings below the drowned road when no moon is visible.","Sunken Observatory","A hidden cache is said to appear after the observatory's guardian falls.",18],
  ["Ash on the Wind","Forge smoke rises from a mountain whose furnaces have been cold for a century.","Ashen Foundry","The foundry's master may still be crafting a forbidden blade.",25],
  ["A Crown in the Roots","A child found a royal coin growing inside an ancient tree.","Root of the World","Follow the root tunnels to a forgotten royal vault.",35],
  ["The Wyrm's Glass Eye","Caravan guards saw a star moving beneath the crystal cliffs.","Wyrmglass Reliquary","A dragon relic may be hidden behind the glass scales.",32],
  ["Footsteps at Sablemoon","The watch hears armour crossing the ramparts at dusk, but finds no tracks.","Sablemoon Bastion","The Eclipse Knight's patrol can be challenged for a rare armour piece.",40],
  ["The Unlit Beacon","A beacon on the north ridge shines only in reflections.","Throne of Storms","A storm sigil is rumored to unlock a sealed raid cache.",48],
  ["The Last Gardener","A masked gardener offers seeds that bloom only in forgotten graves.","Nightbloom Garden","The seeds may lead to a rare circlet and a buried memory.",22],
  ["Stars Under Stone","Miners found a chamber where the ceiling shows an unfamiliar night sky.","Abyssal Star Engine","An ancient engine may hold a fragment of nullstar power.",60]
 ].map(([name,clue,location,lead,level],i)=>({id:"rumour-"+i,name,clue,location,lead,level}))
};