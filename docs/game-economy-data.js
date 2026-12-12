/* Crafting, gathering, vendor and achievement catalogs for the local browser game. */
window.PQ_ECONOMY_DATA={
 materials:[
  {name:"Iron Ore",kind:"Ore",value:3,profession:"Mining"},
  {name:"Copper Ore",kind:"Ore",value:2,profession:"Mining"},
  {name:"Timber",kind:"Wood",value:2,profession:"Herbalism"},
  {name:"Wild Herb",kind:"Herb",value:2,profession:"Herbalism"},
  {name:"Rough Hide",kind:"Hide",value:3,profession:"Skinning"},
  {name:"Arcane Dust",kind:"Essence",value:8,profession:"Enchanting"}
 ],
 recipes:[
  {name:"Iron Longsword",profession:"Blacksmithing",skill:1,materials:{"Iron Ore":3,"Timber":1},result:"Iron Longsword",desc:"A dependable blade for new adventurers."},
  {name:"Copper Ring",profession:"Jewelcrafting",skill:1,materials:{"Copper Ore":2},result:"Copper Ring",desc:"A simple ring set with polished copper."},
  {name:"Traveler's Cloak",profession:"Leatherworking",skill:1,materials:{"Rough Hide":2,"Timber":1},result:"Traveler's Cloak",desc:"A weather-resistant travel cloak."},
  {name:"Minor Healing Tonic",profession:"Alchemy",skill:1,materials:{"Wild Herb":2},result:"Minor Healing Tonic",desc:"Restores a small amount of health."},
  {name:"Runed Shield",profession:"Blacksmithing",skill:3,materials:{"Iron Ore":4,"Arcane Dust":1},result:"Runed Shield",desc:"A reinforced shield carrying a faint rune."},
  {name:"Arcane Focus",profession:"Enchanting",skill:3,materials:{"Arcane Dust":3,"Timber":1},result:"Arcane Focus",desc:"A focus for channeling magical energy."}
 ],
 vendor:[
  {name:"Traveler's Rations",price:4,category:"Supply",desc:"A compact meal for the road."},
  {name:"Minor Healing Tonic",price:12,category:"Consumable",desc:"Restores 35 health when used."},
  {name:"Copper Ore",price:8,category:"Material",desc:"A small bundle of copper ore."},
  {name:"Wild Herb",price:7,category:"Material",desc:"A bundle of common alchemical herbs."},
  {name:"Rough Hide",price:9,category:"Material",desc:"A cured hide ready for crafting."},
  {name:"Arcane Dust",price:20,category:"Material",desc:"A pinch of crystallized arcane residue."}
 ],
 achievements:[
  {id:"first-kill",name:"First Blood",desc:"Defeat your first enemy.",goal:1,stat:"kills",reward:10},
  {id:"road-cleared",name:"Road Warden",desc:"Complete five road-clearing quests.",goal:5,stat:"quests",reward:35},
  {id:"level-five",name:"Rising Adventurer",desc:"Reach character level 5.",goal:5,stat:"level",reward:50},
  {id:"wealth",name:"Purse of Promise",desc:"Carry 100 gold at once.",goal:100,stat:"gold",reward:25},
  {id:"gather-ten",name:"Gatherer's Hands",desc:"Collect ten materials.",goal:10,stat:"gathered",reward:30},
  {id:"craft-five",name:"Artisan's Mark",desc:"Craft five items.",goal:5,stat:"crafted",reward:40},
  {id:"dungeon-one",name:"Into the Depths",desc:"Complete a dungeon run.",goal:1,stat:"dungeons",reward:35}
 ]
};