/* Eldervale browser-game content catalog. Local reference data; no network services. */
window.PQ_GAME_DATA = {
  spells: [
    {name:"Arcane Bolt",school:"Arcane",role:"Damage",cost:8,level:1,desc:"A focused missile of raw arcane force."},
    {name:"Ember Lance",school:"Fire",role:"Damage",cost:14,level:3,desc:"Pierce a foe with a line of flame."},
    {name:"Frostbind",school:"Frost",role:"Control",cost:12,level:5,desc:"Slow an enemy with biting cold."},
    {name:"Renewing Light",school:"Holy",role:"Healing",cost:16,level:2,desc:"Restore a portion of your vitality."},
    {name:"Stoneguard",school:"Earth",role:"Defense",cost:18,level:7,desc:"Raise a protective earthen ward."},
    {name:"Gale Step",school:"Storm",role:"Mobility",cost:10,level:4,desc:"Move swiftly on a burst of wind."},
    {name:"Umbral Mark",school:"Shadow",role:"Debuff",cost:20,level:9,desc:"Mark a target with lingering shadow."},
    {name:"Dawnflare",school:"Holy",role:"Damage",cost:28,level:15,desc:"Release a radiant burst around the caster."}
  ],
  talents: [
    {name:"Weapon Discipline",tree:"Vanguard",max:5,desc:"Improve physical strike potency."},
    {name:"Iron Resolve",tree:"Vanguard",max:5,desc:"Increase maximum health."},
    {name:"Arcane Focus",tree:"Arcanist",max:5,desc:"Improve spell effectiveness."},
    {name:"Efficient Casting",tree:"Arcanist",max:3,desc:"Reduce spell resource costs."},
    {name:"Shadowstep",tree:"Wayfarer",max:3,desc:"Improve evasion and initiative."},
    {name:"Field Medicine",tree:"Wayfarer",max:5,desc:"Increase recovery from healing."},
    {name:"Fortune Finder",tree:"Wayfarer",max:3,desc:"Improve chance to discover bonus loot."}
  ],
  professions: [
    {name:"Alchemy",type:"Crafting",desc:"Potions, tonics and combat elixirs."},
    {name:"Blacksmithing",type:"Crafting",desc:"Weapons, plate armor and repairs."},
    {name:"Enchanting",type:"Crafting",desc:"Imbue equipment with magical properties."},
    {name:"Engineering",type:"Crafting",desc:"Gadgets, traps and utility devices."},
    {name:"Inscription",type:"Crafting",desc:"Runes, scrolls and spell diagrams."},
    {name:"Jewelcrafting",type:"Crafting",desc:"Rings, gems and amulets."},
    {name:"Leatherworking",type:"Crafting",desc:"Leather armor and field gear."},
    {name:"Tailoring",type:"Crafting",desc:"Cloth armor, bags and robes."},
    {name:"Herbalism",type:"Gathering",desc:"Gather herbs and alchemical plants."},
    {name:"Mining",type:"Gathering",desc:"Extract ore, stone and gems."},
    {name:"Skinning",type:"Gathering",desc:"Collect hides and creature reagents."}
  ],
  dungeons: [
    {name:"Hollowroot Cellar",tier:1,boss:"The Rootbound",loot:"Greenwood Signet"},
    {name:"Gloamwatch Crypt",tier:2,boss:"Warden of Dust",loot:"Cryptguard Mantle"},
    {name:"Frostvein Halls",tier:3,boss:"Thane Skeld",loot:"Frostvein Greatblade"},
    {name:"Sunken Observatory",tier:4,boss:"The Drowned Astrologer",loot:"Tideglass Focus"},
    {name:"Ashen Foundry",tier:5,boss:"Forgemaster Vulk",loot:"Cinderplate Harness"},
    {name:"Obsidian Sanctum",tier:6,boss:"The Umbral Regent",loot:"Regent's Black Sigil"}
  ],
  raids: [
    {name:"Citadel of the First Flame",size:"8 adventurers",bosses:3,theme:"Ancient fire temple"},
    {name:"The Shattered Crown",size:"10 adventurers",bosses:5,theme:"Fallen royal fortress"},
    {name:"Eclipse of Aelmoor",size:"12 adventurers",bosses:7,theme:"Eclipse-spawned citadel"}
  ],
  regions: [
    {name:"The Green Fields",level:1,biome:"Grassland",threat:"Low"},
    {name:"Whispering Woods",level:3,biome:"Ancient forest",threat:"Low"},
    {name:"Misty Mountains",level:6,biome:"Highlands",threat:"Moderate"},
    {name:"The Sunken Road",level:10,biome:"Flooded ruins",threat:"Moderate"},
    {name:"Ashen Wastes",level:15,biome:"Volcanic badlands",threat:"High"},
    {name:"The Crystal Caverns",level:22,biome:"Crystal depths",threat:"High"},
    {name:"The Dragon's March",level:30,biome:"Wyrm-haunted valley",threat:"Severe"},
    {name:"The Obsidian Keep",level:40,biome:"Fortress",threat:"Severe"}
  ]
};