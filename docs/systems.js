(()=>{"use strict";
const $=id=>document.getElementById(id),KEY="pqcli-systems-v1",SHARED_KEY="pqcli-shared-profile-v1",GAME_KEY="pqcli-browser-save-v1";
const groups=[
{id:"overview",label:"Overview",subs:["Dashboard","System status"]},
{id:"character",label:"Character",subs:["Profile","Attributes","Talents","Titles"]},
{id:"inventory",label:"Inventory",subs:["Backpack","Materials","Collections"]},
{id:"equipment",label:"Equipment",subs:["Loadout","Item details","Enhancement"]},
{id:"spells",label:"Spells & Skills",subs:["Spellbook","Combat skills","Skill loadouts"]},
{id:"quests",label:"Quests",subs:["Quest journal","Story chapters","Daily & weekly"]},
{id:"world",label:"World",subs:["World map","Regions","Exploration"]},
{id:"dungeons",label:"Dungeons",subs:["Dungeon finder","Instances","Boss journal"]},
{id:"raids",label:"Raids",subs:["Raid finder","Raid wings","Boss strategies"]},
{id:"professions",label:"Professions",subs:["Profession list","Gathering","Crafting"]},
{id:"guild",label:"Guild",subs:["Guild hall","Roster","Guild progression"]},
{id:"party",label:"Party & Social",subs:["Party setup","Companions","Social tools"]},
{id:"pvp",label:"PvP",subs:["Training arena","Battlegrounds","Rankings"]},
{id:"achievements",label:"Achievements",subs:["Milestones","Collections","Feats"]},
{id:"codex",label:"Codex",subs:["Creatures","Items","Lore"]},
{id:"settings",label:"Settings",subs:["Gameplay","Interface","Save data"]}
];
groups.push(
{id:"mounts",label:"Mounts & Travel",subs:["Mount stable","Mount collection","Flight paths","Travel routes"]},
{id:"companions",label:"Companions",subs:["Companion roster","Companion gear","Companion talents","Companion missions"]},
{id:"housing",label:"Housing",subs:["Home overview","Rooms & furnishings","Storage vault","Decorations"]},
{id:"transmog",label:"Appearance",subs:["Outfit wardrobe","Appearance slots","Dye studio","Saved outfits"]},
{id:"pets",label:"Pets & Minions",subs:["Pet collection","Pet abilities","Pet training","Pet journal"]},
{id:"economy",label:"Economy",subs:["Wallet","Trading post","Auction listings","Price history"]},
{id:"mail",label:"Mail & Trading",subs:["Inbox","Send mail","Trade requests","Trade history"]},
{id:"factions",label:"Factions & Reputation",subs:["Faction overview","Reputation tracks","Faction vendors","Renown rewards"]},
{id:"events",label:"World Events",subs:["Event calendar","World bosses","Public events","Seasonal events"]},
{id:"tower",label:"Towers & Trials",subs:["Tower floors","Trial challenges","Floor rewards","Tower rankings"]},
{id:"rifts",label:"Rifts & Expeditions",subs:["Rift finder","Rift modifiers","Expedition log","Rift rewards"]},
{id:"boons",label:"Boons & Stones",subs:["Boonstone map","Guild control","Blessings","Siege schedule"]},
{id:"runeforge",label:"Runeforge",subs:["Rune collection","Rune crafting","Rune combinations","Socket management"]},
{id:"relics",label:"Relics & Artifacts",subs:["Relic inventory","Artifact powers","Set bonuses","Relic upgrades"]},
{id:"seasons",label:"Seasons & Challenges",subs:["Season journey","Battle pass","Weekly challenges","Season rewards"]},
{id:"leaderboards",label:"Leaderboards",subs:["Character rankings","Dungeon records","Raid rankings","PvP ladder"]},
{id:"social",label:"Social Hub",subs:["Friends list","Groups","Community channels","Block list"]},
{id:"interface",label:"Interface & HUD",subs:["HUD layout","Action bars","Panels & windows","Key bindings"]},
{id:"accessibility",label:"Accessibility",subs:["Text & readability","Motion settings","Input assistance","Color settings"]},
{id:"account",label:"Account & Security",subs:["Local profile","Privacy","Data management","About this build"]}
);
const raceData=["Half Orc","Half Man","Half Halfling","Double Hobbit","Hob-Hobbit","Low Elf","Dung Elf","Talking Pony","Gyrognome","Lesser Dwarf","Crested Dwarf","Eel Man","Panda Man","Trans-Kobold","Enchanted Motorcycle","Will o' the Wisp","Battle-Finch","Double Wookiee","Skraeling","Demicanadian","Land Squid"];
const classData=["Ur-Paladin","Voodoo Princess","Robot Monk","Mu-Fu Monk","Mage Illusioner","Shiv-Knight","Inner Mason","Fighter/Organist","Puma Burgular","Runeloremaster","Hunter Strangler","Battle-Felon","Tickle-Mimic","Slow Poisoner","Bastard Lunatic","Lowling","Birdrider","Vermineer"];
const creatures=["Anhkheg","Ant","Ape","Baluchitherium","Beholder","Black Pudding","Blink Dog","Bugbear","Carrion Crawler","Catoblepas","Centaur","Cockatrice","Couatl","Demogorgon","Djinn","Doppelganger","Black Dragon","Blue Dragon","Gold Dragon","Dryad","Efreet","Gargoyle","Gelatinous Cube","Ghost","Ghoul","Griffon","Banshee","Harpy","Hell Hound","Hydra","Lich","Manticore","Medusa","Minotaur","Mimic","Mind Flayer","Ogre","Owlbear","Pegasus","Purple Worm","Rakshasa","Rust Monster","Troll","Vampire","Werewolf","Wraith"];
const spells=["Slime Finger","Rabbit Punch","Hastiness","Good Move","Sadness","Seasick","Shoelaces","Inoculate","Cone of Annoyance","Magnetic Orb","Invisible Hands","Revolting Cloud","Aqueous Humor","Spectral Miasma","Clever Fellow","Lockjaw","History Lesson","Hydrophobia","Big Sister","Cone of Paste","Mulligan","Nestor's Bright Idea","Holy Batpole","Tumor (Benign)","Braingate","Summon a Bitch","Nonplus","Animate Nightstand","Eye of the Troglodyte","Curse Name","Dropsy","Vitreous Humor","Roger's Grand Illusion","Covet","Black Idaho","Astral Miasma","Spectral Oyster","Acrid Hands","Angioplasty","Grognor's Big Day Off","Tumor (Malignant)","Animate Tunic","Ursine Armor","Holy Roller","Tonsillectomy","Curse Family","Infinite Confusion"];
const gearSlots=["Weapon","Shield","Helm","Hauberk","Brassairts","Vambraces","Gauntlets","Gambeson","Cuisses","Greaves","Sollerets"];
const profs=["Mining","Herbalism","Skinning","Alchemy","Blacksmithing","Leatherworking","Tailoring","Enchanting","Jewelcrafting","Cooking","Engineering"];
const worldNames=["Green Fields","Whispering Woods","Misty Mountains","Sunken Road","Ashen Wastes","Crystal Caverns","Dragon's March","Obsidian Keep","Eclipse Frontier"];
const defaults={name:"Adventurer",level:1,world:1,gold:50,stats:{STR:12,CON:12,DEX:12,INT:12,WIS:12,CHA:12},inventory:["Traveler's Rations","Iron Ore","Healing Potion"],gear:{Weapon:"Stick",Shield:"",Helm:"",Hauberk:"Burlap",Brassairts:"",Vambraces:"",Gauntlets:"",Gambeson:"",Cuisses:"",Greaves:"",Sollerets:""},professions:{},quests:[],achievements:[],materials:{"Iron Ore":4,"Herbs":3,"Hide":2},guild:"Wayfarers",party:["Adventurer","Companion: Mira","Companion: Borin"],skills:[],dungeonClears:0,raidClears:0};
let data;try{data=JSON.parse(localStorage.getItem(SHARED_KEY)||"null")||JSON.parse(localStorage.getItem(KEY)||"null")}catch{};if(!data){let g=null;try{g=JSON.parse(localStorage.getItem(GAME_KEY)||"null")}catch{};data={...defaults,...(g?{name:g.name,level:g.level,gold:g.gold,stats:g.stats,inventory:g.inventory,gear:{...defaults.gear,Weapon:g.equipment?.Weapon||defaults.gear.Weapon,Hauberk:g.equipment?.Armor||defaults.gear.Hauberk}}:{})};}
data={...defaults,...data};data.stats={...defaults.stats,...(data.stats||{})};data.gear={...defaults.gear,...(data.gear||{})};data.materials={...defaults.materials,...(data.materials||{})};data.professions=data.professions||{};data.quests=Array.isArray(data.quests)?data.quests:[];data.achievements=Array.isArray(data.achievements)?data.achievements:[];data.inventory=Array.isArray(data.inventory)?data.inventory:[];data.party=Array.isArray(data.party)?data.party:defaults.party.slice();data.systems=data.systems&&typeof data.systems==="object"?data.systems:{};
let current="overview",sub="Dashboard";
const save=()=>{localStorage.setItem(KEY,JSON.stringify(data));localStorage.setItem(SHARED_KEY,JSON.stringify(data));try{const raw=localStorage.getItem(GAME_KEY);if(raw){const g=JSON.parse(raw);g.name=data.name;g.level=Math.max(g.level||1,data.level||1);g.gold=data.gold;g.stats={...g.stats,...data.stats};g.inventory=data.inventory.slice();g.equipment={...g.equipment,Weapon:data.gear.Weapon||g.equipment?.Weapon,Armor:data.gear.Hauberk||g.equipment?.Armor};localStorage.setItem(GAME_KEY,JSON.stringify(g));}}catch{}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const card=(title,body,cls="")=>'<article class="card '+cls+'"><h2>'+title+'</h2>'+body+'</article>';
const metric=(n,l)=>'<div class="metric"><b>'+n+'</b><small>'+l+'</small></div>';
const entries=arr=>'<div class="list">'+arr.map(x=>'<div class="entry"><span>'+esc(x[0])+(x[1]?'<small>'+esc(x[1])+'</small>':'')+'</span>'+(x[2]?'<span class="pill">'+esc(x[2])+'</span>':'')+'</div>').join("")+'</div>';
function bodyFor(id,s){
if(id==="overview")return card("Adventure overview",'<div class="metricrow">'+metric(data.level,"Character level")+metric(data.gold,"Gold")+metric(data.world,"World tier")+'</div><h3>Current expedition</h3><p class="muted">Your hero is exploring '+worldNames[(data.world-1)%worldNames.length]+'. Choose a system from the left navigation to inspect its subpages.</p><div class="notice">This edition runs locally in one browser. Party, guild, PvP and raid pages are local simulations, not connected online services.</div>')+card("System directory",entries(groups.slice(1).map(g=>[g.label,g.subs.length+" subpages","OPEN"])),"wide")+card("Progress",'<div class="metricrow">'+metric(data.dungeonClears,"Dungeon clears")+metric(data.raidClears,"Raid clears")+metric(data.achievements.length,"Achievements")+'</div>');
if(id==="character"){if(s==="Attributes")return card("Primary attributes",entries(Object.entries(data.stats).map(([k,v])=>[k,"Character attribute",v])));if(s==="Talents")return card("Talent paths",entries(["Vanguard","Warden","Arcanist","Shadow","Invoker","Beastmaster"].map((x,i)=>[x,"Talent path "+(i+1),i===0?"ACTIVE":"LOCKED"])));if(s==="Titles")return card("Titles",entries(["Novice","Wayfarer","Adventurer","Veteran","Champion","Hero","Legend"].map((x,i)=>[x,"Earned through progression",i===0?"UNLOCKED":"LOCKED"])));return card("Character profile",'<label class="field">Hero name<input id="rename" value="'+esc(data.name)+'" maxlength="22"></label><div class="metricrow">'+metric(data.level,"Level")+metric(data.gold,"Gold")+metric(data.world,"World tier")+'</div><div class="actions"><button data-action="rename">Save profile</button><button data-action="level">Train (+1 level)</button></div>')+card("Race & class archive",'<p class="muted">Original Progress Quest race and class catalogs.</p>'+entries([["Available races",raceData.length+" original entries"],["Available classes",classData.length+" original entries"]])+"<p>"+esc(raceData.join(" · "))+"</p><p>"+esc(classData.join(" · "))+"</p>","wide");}
if(id==="inventory"){if(s==="Materials")return card("Crafting materials",entries(Object.entries(data.materials).map(([k,v])=>[k,"Gathered resource",v+" units"])));if(s==="Collections")return card("Collections",entries(["Mount collection","Pet collection","Transmog collection","Relic collection"].map(x=>[x,"Collection tracking","0 / 25"])));return card("Backpack",entries(data.inventory.map((x,i)=>[x,"Carried item", "x1"]))+ '<div class="actions"><button data-action="potion">Use healing potion</button><button data-action="loot">Find supplies</button></div>')+card("Currency",'<div class="metricrow">'+metric(data.gold,"Gold")+metric(data.materials["Iron Ore"],"Iron ore")+metric(data.materials.Herbs,"Herbs")+'</div>');}
if(id==="equipment"){if(s==="Enhancement")return card("Enhancement station",'<p class="muted">Spend gold and materials to improve the equipped weapon.</p>'+entries([["Tempering","Adds a random weapon bonus"],["Masterworking","Improves item quality"],["Enchanting","Rerolls a property"],["Socketing","Adds a gem slot"]])+'<div class="actions"><button data-action="temper">Temper weapon · 20 gold</button><button data-action="masterwork">Masterwork · 35 gold</button></div>');if(s==="Item details")return card("Item details",entries(Object.entries(data.gear).map(([k,v])=>[v||"Empty "+k,k,v?"EQUIPPED":"EMPTY"])));return card("Equipment loadout",entries(gearSlots.map(k=>[k,data.gear[k]||"Empty slot",data.gear[k]?"EQUIPPED":"EMPTY"]))+'<div class="actions"><button data-action="equip">Equip found weapon</button><button data-action="repair">Repair gear · 10 gold</button></div>');}
if(id==="spells"){if(s==="Combat skills")return card("Combat skills",entries(["Basic attack","Power strike","Guard break","Arcane burst","Healing light","Evasion roll","Battle focus","Finisher"].map((x,i)=>[x,"Rank "+(i+1),"AVAILABLE"])));if(s==="Skill loadouts")return card("Skill loadouts",entries(["Solo adventure","Boss encounter","Defensive setup"].map(x=>[x,"Local saved skill bar","EDIT"])));return card("Spellbook",entries(spells.map((x,i)=>[x,"Spell rank "+(i+1),i<5?"LEARNED":"DISCOVER"])));}
if(id==="quests"){if(s==="Story chapters")return card("Story campaign",entries(Array.from({length:12},(_,i)=>["Chapter "+(i+1),["The First Road","A Kingdom Divided","The Hollow Crown","Ashes of the Past"][i%4],i===0?"ACTIVE":"LOCKED"])));if(s==="Daily & weekly")return card("Repeatable contracts",entries(["Daily hunt: defeat 10 creatures","Daily gather: collect 8 herbs","Weekly delve: clear 3 dungeons","Weekly champion: defeat a raid boss"].map(x=>[x,"Resettable local challenge","0%"])));return card("Quest journal",entries(["A New Beginning","Clear the Green Fields","Gather Iron Ore","Explore the Crystal Caverns","Defeat the Warden"].map((x,i)=>[x,"Adventure objective",i===0?"ACTIVE":"AVAILABLE"]))+'<div class="actions"><button data-action="quest">Complete next objective</button></div>');}
if(id==="world"){if(s==="Regions")return card("Regions & tiers",entries(worldNames.map((x,i)=>[x,"World tier "+(i+1),i+1<=data.world?"UNLOCKED":"LOCKED"])));if(s==="Exploration")return card("Exploration journal",entries(["Waypoints","Discoveries","Rare spawns","World events","Treasure maps"].map(x=>[x,"Exploration record","TRACK"])));return card("World map",'<div class="metricrow">'+metric(data.world,"Current tier")+metric(worldNames.length,"Regions")+metric(100,"Tower floors")+'</div>'+entries(worldNames.map((x,i)=>[x,"Region "+(i+1),i+1===data.world?"CURRENT":i+1<data.world?"CLEARED":"LOCKED"]))+'<div class="actions"><button data-action="world">Advance to next world tier</button></div>');}
if(id==="dungeons"){if(s==="Instances")return card("Dungeon instances",entries(["The Goblin Warrens","Sunken Archive","Crypt of the Pale King","Crystal Depths","Obsidian Labyrinth","The Wyrm's Lair"].map(x=>[x,"5-player-style local encounter","ENTER"])));if(s==="Boss journal")return card("Boss journal",entries(["Cavern Matriarch","The Iron Abbot","Ashen Wyrm","Crystal Sentinel","Dread Sovereign"].map(x=>[x,"Boss tactics and loot record","UNKNOWN"])));return card("Dungeon finder",'<div class="metricrow">'+metric(5,"Party size target")+metric(data.dungeonClears,"Clears")+metric("Normal / Heroic","Difficulties")+'</div>'+entries(["Normal","Heroic","Mythic","Challenge"].map(x=>[x,"Dungeon difficulty",x==="Normal"?"SELECTED":"LOCKED"]))+'<div class="actions"><button data-action="dungeon">Queue local dungeon run</button></div>');}
if(id==="raids"){if(s==="Raid wings")return card("Raid wings",entries(["Wing I · The Broken Gate","Wing II · Halls of Cinder","Wing III · Throne of Night","Wing IV · The Eclipse"].map(x=>[x,"3 boss encounters","EXPLORE"])));if(s==="Boss strategies")return card("Raid boss dossiers",entries(["Gatebreaker","The Ashen Matriarch","Malgreth Shadowbane","The Eclipse Sovereign"].map(x=>[x,"Mechanics · phases · rewards","VIEW"])));return card("Raid finder",'<div class="metricrow">'+metric(10,"Raid target players")+metric(data.raidClears,"Raid clears")+metric(4,"Raid wings")+'</div><p class="muted">Local encounter simulation. This does not connect to a multiplayer raid server.</p><div class="actions"><button data-action="raid">Start raid encounter</button></div>');}
if(id==="professions"){if(s==="Gathering")return card("Gathering professions",entries(["Mining","Herbalism","Skinning"].map(x=>[x,"Gathering skill",data.professions[x]||1]))+'<div class="actions"><button data-action="gather">Gather resources</button></div>');if(s==="Crafting")return card("Crafting stations",entries(["Blacksmithing","Leatherworking","Tailoring","Alchemy","Enchanting","Jewelcrafting","Engineering","Cooking"].map(x=>[x,"Crafting profession",data.professions[x]||1]))+'<div class="actions"><button data-action="craft">Craft a basic item</button></div>');return card("Profession mastery",entries(profs.map(x=>[x,"Profession level",data.professions[x]||1])));}
if(id==="guild"){if(s==="Roster")return card("Guild roster",entries(["Adventurer · Guild leader","Mira · Companion","Borin · Companion","Lysa · Scout"].map(x=>[x,"Local roster entry","ONLINE (SIMULATED)"])));if(s==="Guild progression")return card("Guild progression",entries(["Guild level","Guild reputation","Shared vault","Guild missions","Guild achievements"].map(x=>[x,"Progression system","0"])));return card("Guild hall",'<label class="field">Guild name<input id="guildName" value="'+esc(data.guild)+'" maxlength="28"></label><div class="actions"><button data-action="guild">Save guild name</button><button data-action="donate">Donate 10 gold</button></div>');}
if(id==="party"){if(s==="Companions")return card("Companion roster",entries(data.party.map(x=>[x,"AI party member","ACTIVE"])));if(s==="Social tools")return card("Social tools",entries(["Friends list","Mail","Group finder","Emotes","Community bulletin"].map(x=>[x,"Local interface placeholder","OFFLINE"])));return card("Party setup",'<div class="metricrow">'+metric(data.party.length,"Party members")+metric(5,"Party capacity")+metric("Balanced","Role setup")+'</div>'+entries(data.party.map(x=>[x,"Companion slot","READY"]))+'<div class="actions"><button data-action="party">Recruit companion</button></div>');}
if(id==="pvp")return card(s==="Rankings"?"PvP rankings":s==="Battlegrounds"?"Battleground queue":"Training arena",'<p class="muted">Practice against a local combat dummy. Competitive matchmaking, rankings and battlegrounds require online server services.</p>'+entries(["Practice duel","Damage trial","Survival trial","Season record"].map(x=>[x,"Local training activity","AVAILABLE"]))+'<div class="actions"><button data-action="pvp">Start training match</button></div>');
if(id==="achievements")return card(s==="Collections"?"Collection achievements":s==="Feats"?"Feats of strength":"Achievement milestones",entries(["First steps","Level 10","First dungeon","First raid","Master gatherer","Spell collector","World explorer","Legendary champion"].map((x,i)=>[x,"Achievement reward",data.achievements.includes(x)?"EARNED":"LOCKED"]))+'<div class="actions"><button data-action="achievement">Claim exploration milestone</button></div>');
if(id==="codex"){const arr=s==="Creatures"?creatures:s==="Items"?["Stick","Broken Bottle","Shiv","Bowie Knife","Longsword","Bandyclef","Burlap","Mithril Mail","Diamond Mail"]:["The First Realm","The Green Fields","The Crystal Caverns","The Obsidian Keep","The Eclipse"];return card(s+" codex",entries(arr.map(x=>[x,"Archive entry","DISCOVERED"])));}
if(id==="settings")return card(s+" settings",'<p class="muted">Browser edition preferences and local data controls.</p>'+entries(["Autosave","Reduced motion","Compact layout","Sound effects","Combat log detail"].map(x=>[x,"Local preference","DEFAULT"]))+'<div class="actions"><button data-action="export">Export systems profile</button><button data-action="reset">Reset systems profile</button></div>');
const panelSets={
mounts:["Stable manager","Mount equipment","Unlock requirements"],companions:["Roster manager","Bond progression","Mission board"],housing:["Property status","Interior editor","Storage management"],transmog:["Wardrobe slots","Appearance presets","Dye materials"],pets:["Collection book","Pet skill deck","Training grounds"],economy:["Currency balances","Market browser","Listing manager"],mail:["Mailbox folders","Compose message","Trade confirmation"],factions:["Faction standings","Reputation milestones","Vendor catalogue"],events:["Live event board","Encounter schedule","Reward track"],tower:["Floor selection","Trial modifiers","Reward chest"],rifts:["Rift portal","Affix selection","Expedition rewards"],boons:["Territory overview","Guild influence","Blessing effects"],runeforge:["Rune inventory","Forge recipes","Socket planner"],relics:["Relic loadout","Artifact traits","Set collection"],seasons:["Season objectives","Challenge tracker","Reward path"],leaderboards:["Regional standings","Personal records","Rank filters"],social:["Friends and contacts","Group finder","Channel directory"],interface:["HUD editor","Window manager","Action bar setup"],accessibility:["Display preferences","Input preferences","Motion preferences"],account:["Profile overview","Privacy controls","Local data tools"]};
if(panelSets[id]){const names=panelSets[id];const active=names[0];const descriptions={
"Stable manager":"Review travel companions, unlock status and active mount selection.",
"Mount equipment":"Inspect mount tack, movement bonuses and cosmetic slots.",
"Unlock requirements":"Track achievements and quests required for new travel options.",
"Roster manager":"View recruited companions, roles and availability.",
"Bond progression":"Track companion affinity, passive bonuses and loyalty milestones.",
"Mission board":"Review companion assignments and their return rewards.",
"Property status":"Manage your personal home and available upgrade spaces.",
"Interior editor":"Organize rooms, furniture sets and decorative themes.",
"Storage management":"Review personal vault capacity and stored materials.",
"Wardrobe slots":"Manage armor appearance independently of equipped statistics.",
"Appearance presets":"Save and switch between complete cosmetic outfits.",
"Dye materials":"Track color pigments and customization resources.",
"Collection book":"Browse collected pets and companion variants.",
"Pet skill deck":"Review support abilities and passive effects.",
"Training grounds":"Track pet experience and training milestones.",
"Currency balances":"Review earned currencies and account-bound balances.",
"Market browser":"Browse trade listings; live marketplace access is not connected.",
"Listing manager":"Manage local listing drafts and trade notes.",
"Mailbox folders":"Organize received and saved messages.",
"Compose message":"Prepare a local mail draft and item checklist.",
"Trade confirmation":"Review trade safety steps before exchanging items.",
"Faction standings":"Compare reputation progress across factions.",
"Reputation milestones":"Track standing thresholds and unlocks.",
"Vendor catalogue":"Browse faction reward categories.",
"Live event board":"Review scheduled and recurring world activities.",
"Encounter schedule":"Track boss and public encounter rotations.",
"Reward track":"Review event currency and reward milestones.",
"Floor selection":"Choose from the 100-floor tower progression plan.",
"Trial modifiers":"Review challenge rules and difficulty modifiers.",
"Reward chest":"Track tower completion rewards.",
"Rift portal":"Review available rift tiers and entry requirements.",
"Affix selection":"Inspect challenge modifiers before entering a rift.",
"Expedition rewards":"Track rift completion and earned rewards.",
"Territory overview":"Review boonstone ownership and contested territories.",
"Guild influence":"Track local guild control contributions.",
"Blessing effects":"Inspect active regional blessings and bonuses.",
"Rune inventory":"Browse collected runes and their effects.",
"Forge recipes":"Review rune recipes and crafting requirements.",
"Socket planner":"Plan rune placement on compatible equipment.",
"Relic loadout":"Manage relics and their equipped slots.",
"Artifact traits":"Inspect artifact powers and upgrade paths.",
"Set collection":"Track set pieces and completion bonuses.",
"Season objectives":"Review seasonal progression milestones.",
"Challenge tracker":"Track weekly and repeatable challenge objectives.",
"Reward path":"Review season rewards and unlock requirements.",
"Regional standings":"Browse locally stored ranking snapshots.",
"Personal records":"Track best times and personal achievements.",
"Rank filters":"Filter leaderboards by activity and category.",
"Friends and contacts":"Manage local contact notes and favorite players.",
"Group finder":"Review party roles and group composition tools.",
"Channel directory":"Browse available chat channel categories.",
"HUD editor":"Plan the layout of the in-game heads-up display.",
"Window manager":"Review panels, windows and dock positions.",
"Action bar setup":"Organize skills and quick-access actions.",
"Display preferences":"Adjust readable text and visual presentation.",
"Input preferences":"Review keyboard, controller and touch controls.",
"Motion preferences":"Configure reduced-motion presentation.",
"Profile overview":"Review local account identity and profile settings.",
"Privacy controls":"Review local privacy and data-handling options.",
"Local data tools":"Export or reset locally stored game data."
};
const state=data.systems[id]||(data.systems[id]={progress:0,records:[],active:"",flags:{}});
const actions={
mounts:["Unlock mount","Select Swiftwind","Stable"],
companions:["Recruit companion","Send mission","Companion"],
housing:["Upgrade home","Store materials","Home"],
transmog:["Save outfit","Apply outfit","Outfit"],
pets:["Train pet","Unlock pet skill","Pet"],
economy:["Collect income","Create listing draft","Market"],
mail:["Create mail draft","Review trade checklist","Mail"],
factions:["Earn reputation","Claim renown reward","Faction"],
events:["Complete event","Claim event reward","Event"],
tower:["Clear next floor","Claim floor reward","Tower"],
rifts:["Complete rift","Claim expedition cache","Rift"],
boons:["Contribute influence","Activate blessing","Boonstone"],
runeforge:["Forge rune","Socket rune","Rune"],
relics:["Upgrade relic","Equip relic","Relic"],
seasons:["Complete objective","Claim season reward","Season"],
leaderboards:["Record personal best","Refresh local ranking","Record"],
social:["Add contact","Create group draft","Contact"],
interface:["Toggle compact HUD","Save HUD layout","HUD"],
accessibility:["Toggle reduced motion","Increase text size","Preference"],
account:["Export local profile","Review privacy checklist","Account"]
};
const cfg=actions[id]||["Complete activity","Claim reward","Activity"];
const count=Number(state.progress)||0;
const recent=(state.records||[]).slice(-4).reverse();
const buttons='<div class="actions"><button type="button" data-system-action="primary">'+esc(cfg[0])+'</button><button type="button" data-system-action="secondary">'+esc(cfg[1])+'</button></div>';
const activity=recent.length?entries(recent.map((x,i)=>[x,"Saved locally", "LOG "+(recent.length-i)])):'<p class="empty">No activity recorded yet. Use the controls to begin.</p>';
const subcards=names.map((n,i)=>card(n,'<p class="muted">'+esc(descriptions[n]||"Manage this game system and its progression.")+'</p><div class="metricrow">'+metric(i===0?count:(state.flags&&state.flags[n]?1:0),i===0?"Progress":"Status")+metric("LOCAL","Mode")+metric(i===0?"ACTIVE":"READY","Panel")+'</div><p class="tag">SUBPANEL '+(i+1)+' · '+esc(s.toUpperCase())+'</p>',i===0?"wide":"third")).join("");
return card(cfg[2]+" control center",'<p class="muted">Interactive controls update this browser profile and persist automatically.</p><div class="metricrow">'+metric(count,"Progress")+metric((state.records||[]).length,"Activity records")+metric(state.active||"None","Active selection")+'</div>'+buttons,"wide")+
subcards+card("Activity log",activity,"wide")+
card("Related submenus",'<div class="panel-links">'+groups.find(x=>x.id===id).subs.map(x=>'<button type="button" data-sub="'+esc(x)+'">'+esc(x)+'</button>').join("")+'</div>',"wide");
}
return card("Subpage",'<p class="muted">System panel under construction.</p>');
}
function render(){const g=groups.find(x=>x.id===current);const query=($("navSearch")?.value||"").trim().toLowerCase();$("nav").innerHTML=groups.map(x=>{const matches=!query||x.label.toLowerCase().includes(query)||x.subs.some(y=>y.toLowerCase().includes(query));return '<details class="nav-group" data-menu="'+x.id+'" '+(x.id===current||query?"open":"")+(matches?"":" hidden")+'><summary>'+esc(x.label)+'</summary><div class="nav-children"><a href="#'+x.id+'" data-group="'+x.id+'" class="'+(x.id===current?"active":"")+'">Overview</a>'+x.subs.map(y=>'<a href="#'+x.id+'/'+encodeURIComponent(y)+'" data-group="'+x.id+'" data-sub="'+esc(y)+'" class="'+(x.id===current&&y===sub?"active":"")+'" '+(query&&!y.toLowerCase().includes(query)&&!x.label.toLowerCase().includes(query)?"hidden":"")+'>'+esc(y)+'</a>').join("")+'</div></details>';}).join("");$("crumb").textContent="CODEX / "+g.label.toUpperCase()+" / "+sub.toUpperCase();$("heading").textContent=g.label;$("intro").textContent="Explore "+g.label.toLowerCase()+" features, controls and progression."; $("subnav").innerHTML=g.subs.map(x=>'<button class="'+(x===sub?"active":"")+'" data-sub="'+esc(x)+'">'+esc(x)+'</button>').join("");$("page").innerHTML=bodyFor(current,sub);}
$("nav").addEventListener("click",e=>{const a=e.target.closest("[data-group]");if(!a)return;e.preventDefault();current=a.dataset.group;sub=a.dataset.sub||groups.find(x=>x.id===current).subs[0];render();});
$("subnav").addEventListener("click",e=>{const b=e.target.closest("[data-sub]");if(!b)return;sub=b.dataset.sub;render();});
$("page").addEventListener("click",e=>{const b=e.target.closest("[data-sub]");if(!b)return;sub=b.dataset.sub;render();});
$("navSearch").addEventListener("input",render);
$("menuHome").addEventListener("click",()=>{current="overview";sub="Dashboard";$("navSearch").value="";render();});
$("expandMenus").addEventListener("click",()=>document.querySelectorAll(".nav-group:not([hidden])").forEach(x=>x.open=true));
$("collapseMenus").addEventListener("click",()=>document.querySelectorAll(".nav-group").forEach(x=>x.open=false));
$("page").addEventListener("click",e=>{const sb=e.target.closest("[data-system-action]");if(sb){const id=current;const st=data.systems[id]||(data.systems[id]={progress:0,records:[],active:"",flags:{}});const action=sb.dataset.systemAction;let msg="";const record=t=>{st.records=Array.isArray(st.records)?st.records:[];st.records.push(t);if(st.records.length>30)st.records.shift();};if(action==="primary"){st.progress=(Number(st.progress)||0)+1;switch(id){case"mounts":st.active="Swiftwind";break;case"companions":if(data.party.length<8)data.party.push("Companion: "+["Tarin","Eira","Kestrel","Orin","Mira","Borin"][data.party.length%6]);break;case"housing":if(data.gold>=25)data.gold-=25;else{st.progress--;msg="Upgrade costs 25 gold.";}}if(id==="pets")st.active="Trained pet";if(id==="economy")data.gold+=5;if(id==="factions")st.progress+=9;if(id==="tower")st.active="Floor "+Math.min(100,st.progress);if(id==="rifts")data.gold+=15;if(id==="boons")st.active="Regional influence";if(id==="runeforge"){if((data.materials["Iron Ore"]||0)>=2)data.materials["Iron Ore"]-=2;else{st.progress--;msg="Forging requires 2 Iron Ore.";}}if(id==="relics"&&data.gold>=20)data.gold-=20;if(id==="seasons")st.active="Season journey";if(id==="leaderboards")st.active="Personal best "+st.progress;if(id==="social")st.active="New contact "+st.progress;if(id==="accessibility")st.flags["Reduced motion"]=!st.flags["Reduced motion"];if(id==="interface")st.flags["Compact HUD"]=!st.flags["Compact HUD"];if(id==="transmog")st.active="Outfit "+st.progress;if(id==="mail")st.active="Draft "+st.progress;if(id==="events")st.active="Event "+st.progress;record(msg||"Completed: "+id);msg=msg||"System progress saved.";}else{switch(id){case"mounts":st.active="Swiftwind";break;case"companions":st.active="Mission dispatched";break;case"housing":st.active="Materials stored";break;case"transmog":st.active="Saved outfit "+(st.progress||1);break;case"pets":st.active="Pet skill unlocked";break;case"economy":st.active="Local listing draft "+(st.progress||1);break;case"mail":st.active="Mail draft "+(st.progress||1);break;case"factions":st.active="Renown reward claimed";data.gold+=5;break;case"events":st.active="Event reward claimed";data.gold+=5;break;case"tower":st.active="Floor reward claimed";data.gold+=10;break;case"rifts":st.active="Expedition cache claimed";data.gold+=10;break;case"boons":st.active="Blessing activated";break;case"runeforge":st.active="Rune socket plan saved";break;case"relics":st.active="Relic equipped";break;case"seasons":st.active="Season reward claimed";break;case"leaderboards":st.active="Local ranking refreshed";break;case"social":st.active="Group draft created";break;case"interface":st.active="HUD layout saved";st.flags["Layout saved"]=true;break;case"accessibility":st.flags["Large text"]=!st.flags["Large text"];st.active=st.flags["Large text"]?"Large text enabled":"Large text disabled";break;case"account":if(action==="secondary"){st.active="Privacy checklist reviewed";}else{const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="progress-quest-profile.json";a.click();URL.revokeObjectURL(url);st.active="Profile exported";}break;default:st.active="Action saved";}record(st.active);msg=st.active+"."; }save();render();if(msg)alert(msg);return;}const b=e.target.closest("[data-action]");if(!b)return;const a=b.dataset.action;let msg="";if(a==="rename"){data.name=$("rename").value.trim()||"Adventurer";msg="Character profile saved."}if(a==="level"){data.level++;msg="Training complete. Level increased."}if(a==="potion"){const i=data.inventory.indexOf("Healing Potion");if(i>=0){data.inventory.splice(i,1);msg="Healing potion used."}else msg="No healing potion available."}if(a==="loot"){data.inventory.push("Mysterious Supply Crate");data.gold+=5;msg="Found supplies and 5 gold."}if(a==="equip"){data.gear.Weapon="Iron Longsword";msg="Iron Longsword equipped."}if(a==="repair"){if(data.gold>=10){data.gold-=10;msg="Equipment repaired."}else msg="Not enough gold."}if(a==="temper"||a==="masterwork"){const cost=a==="temper"?20:35;if(data.gold>=cost){data.gold-=cost;data.gear.Weapon+=(a==="temper"?" · Tempered":" · Masterworked");msg="Weapon enhancement complete."}else msg="Not enough gold."}if(a==="quest"){data.quests.push("Clear the Green Fields");data.gold+=10;msg="Quest objective completed. 10 gold earned."}if(a==="world"){if(data.world<9){data.world++;msg="Advanced to world tier "+data.world+"."}else msg="All world tiers unlocked."}if(a==="dungeon"){data.dungeonClears++;data.gold+=20;msg="Dungeon cleared. 20 gold earned."}if(a==="raid"){data.raidClears++;data.gold+=50;msg="Raid encounter cleared. 50 gold earned."}if(a==="gather"){data.materials["Iron Ore"]+=2;data.materials.Herbs+=1;data.professions.Mining=(data.professions.Mining||1)+1;msg="Gathered ore and herbs. Mining skill increased."}if(a==="craft"){if(data.materials["Iron Ore"]>=2){data.materials["Iron Ore"]-=2;data.inventory.push("Forged Iron Blade");data.professions.Blacksmithing=(data.professions.Blacksmithing||1)+1;msg="Crafted Forged Iron Blade."}else msg="Need 2 Iron Ore to craft."}if(a==="guild"){data.guild=$("guildName").value.trim()||"Wayfarers";msg="Guild hall updated."}if(a==="donate"){if(data.gold>=10){data.gold-=10;msg="10 gold donated to the guild."}else msg="Not enough gold."}if(a==="party"){if(data.party.length<5){data.party.push("Companion: "+["Tarin","Eira","Kestrel","Orin"][data.party.length%4]);msg="Companion recruited."}else msg="Party is full."}if(a==="achievement"){if(!data.achievements.includes("World explorer"))data.achievements.push("World explorer");msg="World explorer achievement claimed."}if(a==="export"){const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="progress-quest-systems.json";a.click();URL.revokeObjectURL(url);msg="Systems profile exported."}if(a==="reset"){if(confirm("Reset this systems profile?")){localStorage.removeItem(KEY);localStorage.removeItem(SHARED_KEY);localStorage.removeItem(GAME_KEY);location.reload();return;}}if(a==="pvp"){data.gold+=3;msg="Training match complete. You earned 3 gold."}save();render();if(msg)alert(msg);});
render();
})();