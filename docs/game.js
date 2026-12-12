(() => {
"use strict";
const $ = id => document.getElementById(id);
const KEY = "pqcli-browser-save-v1";
const SHARED_KEY = "pqcli-shared-profile-v1";
const zones = ["The Green Fields","Whispering Woods","Misty Mountains","The Sunken Road","Ashen Wastes","The Crystal Caverns","The Dragon's March","The Obsidian Keep"];
const monsters = ["Goblin Scout","Wild Boar","Cave Spider","Skeleton Warrior","Orc Raider","Wraith","Stone Golem","Young Dragon","Dread Knight"];
const loot = ["Copper Ring","Worn Leather Boots","Traveler's Cloak","Iron Longsword","Lucky Charm","Silver Amulet","Runed Shield","Knight's Greaves"];
const titles = ["Novice","Wayfarer","Adventurer","Veteran","Champion","Hero","Legend"];
let state = null, timer = null;
function mash(){let n=0xEFC8249D;return data=>{const units=String(data);for(let i=0;i<units.length;i++){n+=units.charCodeAt(i);let h=0.02519603282416938*n;n=h>>>0;h-=n;h*=n;n=h>>>0;h-=n;n+=h*4294967296;}return (n>>>0)/4294967296;};}
function alea(seed){const m=mash();let s0=m(" "),s1=m(" "),s2=m(" "),c=1;for(const arg of [String(seed)]){s0-=m(arg);if(s0<0)s0++;s1-=m(arg);if(s1<0)s1++;s2-=m(arg);if(s2<0)s2++;}return [s0,s1,s2,c];}
const rand = n => {if(!state?.rng)return Math.floor(Math.random()*n);let [s0,s1,s2,c]=state.rng;const t=2091639*s0+c*2.3283064365386963e-10;s0=s1;s1=s2;c=Math.floor(t);s2=t-c;state.rng=[s0,s1,s2,c];return Math.floor(s2*4294967296)%n;};
const xpNeed = level => Math.floor((20+Math.pow(1.15,level))*60+0.5);
function fresh(name,race,cls){const seed=Date.now();state={name,race,cls,level:1,xp:0,gold:12,hp:100,maxHp:100,stats:{STR:0,CON:0,DEX:0,INT:0,WIS:0,CHA:0},kills:0,quests:0,inventory:["Traveler's Rations"],equipment:{Weapon:"Sharp Rock",Head:"—",Chest:"-3 Burlap",Hands:"—",Legs:"—",Feet:"—",Accessory:"—",Offhand:"—"},log:[],lastSeen:Date.now(),paused:false,rng:alea(seed)};for(const k of Object.keys(state.stats))state.stats[k]=3+rand(6)+rand(6)+rand(6);try{if(!localStorage.getItem(KEY)){const shared=JSON.parse(localStorage.getItem(SHARED_KEY)||"null");if(shared){state.level=shared.level||state.level;state.gold=shared.gold??state.gold;state.stats={...state.stats,...(shared.stats||{})};state.inventory=Array.isArray(shared.inventory)?shared.inventory:state.inventory;state.equipment={Weapon:shared.gear?.Weapon||state.equipment.Weapon,Chest:shared.gear?.Hauberk||state.equipment.Chest};}}}catch{}state.maxHp=20+state.stats.CON*2;state.hp=state.maxHp;return state;}
function log(message){state.log.unshift({message,time:new Date().toLocaleTimeString()});state.log=state.log.slice(0,35);}
function save(){if(!state)return;state.lastSeen=Date.now();localStorage.setItem(KEY,JSON.stringify(state));try{const shared=JSON.parse(localStorage.getItem(SHARED_KEY)||"{}");Object.assign(shared,{name:state.name,level:state.level,gold:state.gold,stats:state.stats,inventory:state.inventory,gear:{...(shared.gear||{}),Weapon:state.equipment.Weapon,Hauberk:state.equipment.Chest||""}});localStorage.setItem(SHARED_KEY,JSON.stringify(shared));}catch{}}
function addXP(seconds){state.xp+=seconds;while(state.xp>=xpNeed(state.level)){state.xp-=xpNeed(state.level);state.level++;const hpGain=Math.floor(state.stats.CON/3)+1+rand(4);state.maxHp+=hpGain;state.hp=state.maxHp;for(let i=0;i<2;i++){const prime=["STR","CON","DEX","INT","WIS","CHA"];const total=prime.reduce((n,k)=>n+state.stats[k]*state.stats[k],0);let roll=rand(total),chosen=prime[0];for(const k of prime){roll-=state.stats[k]*state.stats[k];if(roll<0){chosen=k;break;}}state.stats[chosen]++;}log("Level up! You are now level "+state.level+". Your health is restored.");}}
function encounter(){if(!state||state.paused)return;const monster=monsters[Math.min(monsters.length-1,Math.floor(state.level/3)+rand(3))];const power=state.level*4+rand(12)+5;const gearPower=window.PQ_LOOT_SYSTEM?window.PQ_LOOT_SYSTEM.power(state):0;const bonuses=window.PQ_LOOT_SYSTEM?.bonuses(state)||{};const reduction=Math.min(.3,(bonuses.damageReduction||0)/100);const damage=Math.max(1,Math.floor((power*.45+rand(7)-(state.stats.CON+(bonuses.CON||0))*.18-gearPower)*(1-reduction)));state.hp=Math.max(0,state.hp-damage);
if(state.hp===0){const loss=Math.min(state.gold,Math.ceil(state.gold*.08));state.gold-=loss;state.hp=Math.ceil(state.maxHp*.65);log(state.name+" was defeated by a "+monster+" and returns to camp. Lost "+loss+" gold.");}
else{const gain=6*state.level;const coins=2+rand(7)+state.level;state.gold+=coins;state.kills++;addXP(gain);log(state.name+" defeats a "+monster+" and advances "+gain+" seconds toward the next level, gaining "+coins+" gold.");if(rand(100)<24){const item=loot[rand(loot.length)];state.inventory.unshift(item);if(window.PQ_LOOT_SYSTEM)window.PQ_LOOT_SYSTEM.roll(item,rand);log("Found loot: "+(window.PQ_LOOT_SYSTEM?window.PQ_LOOT_SYSTEM.describe(item):item)+".");if(rand(2)===0)state.equipment.Weapon=item;}}
if(state.kills>0&&state.kills%8===0){state.quests++;const reward=15+state.level*5;state.gold+=reward;addXP(20+state.level*5);log("Quest completed: Clear the road! Reward: "+reward+" gold.");}
if(state.kills%12===0){log("The party reaches "+zones[Math.min(zones.length-1,Math.floor(state.level/2))]+".");}
render();save();}
function render(){if(!state)return;window.PQ_STATE=state;document.dispatchEvent(new Event("pq:render"));$("create").hidden=true;$("game").hidden=false;$("name").textContent=state.name;$("identity").textContent=state.race+" "+state.cls+" · "+(titles[Math.min(titles.length-1,Math.floor(state.level/4))]);$("level").textContent=state.level;$("topLevel").textContent=state.level;$("topGold").textContent=state.gold;$("bottomZone").textContent=zones[Math.min(zones.length-1,Math.floor(state.level/2))];$("bottomStatus").textContent=state.paused?"ADVENTURE PAUSED":"ADVENTURE ACTIVE";$("title").textContent=titles[Math.min(titles.length-1,Math.floor(state.level/4))];$("zone").textContent=zones[Math.min(zones.length-1,Math.floor(state.level/2))];$("encounter").textContent=state.paused?"The adventure is paused. Resume when ready.": "Your hero travels onward, seeking fame and fortune."; $("status").textContent=state.paused?"PAUSED":"AUTOPLAY ACTIVE";$("pauseBtn").textContent=state.paused?"Resume":"Pause";
$("hpText").textContent=state.hp+" / "+state.maxHp;$("hpBar").style.width=(state.hp/state.maxHp*100)+"%";$("xpText").textContent=Math.floor(state.xp)+" / "+xpNeed(state.level)+" sec";$("xpBar").style.width=(state.xp/xpNeed(state.level)*100)+"%";
$("stats").innerHTML=[["Kills",state.kills],["Gold",state.gold],["Quests",state.quests],["Seconds to level",Math.ceil(xpNeed(state.level)-state.xp)]].map(([k,v])=>'<div class="stat"><strong>'+v+'</strong><small>'+k+'</small></div>').join("");
const bonuses=window.PQ_LOOT_SYSTEM?.bonuses(state)||{};$("attributes").innerHTML=Object.entries(state.stats).map(([k,v])=>'<div class="attribute"><span>'+k+'</span><b>'+(v+(bonuses[k]||0))+(bonuses[k]?" (+"+bonuses[k]+")":"")+'</b></div>').join("");
$("equipment").innerHTML=Object.entries(state.equipment).map(([k,v])=>'<div><span>'+k+'</span>'+v+'</div>').join("");
$("inventory").innerHTML=state.inventory.slice(0,12).map(v=>'<li>'+escapeHtml(v)+'</li>').join("")||"<li>Empty</li>";
$("questText").textContent="Clear the road — defeat 8 enemies to earn a bonus.";const q=state.kills%8;$("questBar").style.width=(q/8*100)+"%";$("questCount").textContent=q+" / 8 enemies defeated · "+state.quests+" completed";
$("log").innerHTML=state.log.map(x=>'<li><span class="tiny">'+x.time+'</span> · '+escapeHtml(x.message)+'</li>').join("");}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function equipmentSlot(item){const n=String(item).toLowerCase();if(n.includes("boots")||n.includes("greaves"))return "Feet";if(n.includes("cloak")||n.includes("robe")||n.includes("armor")||n.includes("mantle")||n.includes("harness"))return "Chest";if(n.includes("helm")||n.includes("hood")||n.includes("crown"))return "Head";if(n.includes("glove")||n.includes("gauntlet"))return "Hands";if(n.includes("ring")||n.includes("amulet")||n.includes("charm"))return "Accessory";if(n.includes("shield"))return "Offhand";return "Weapon";}
document.addEventListener("click",e=>{const li=e.target.closest("#inventory li");if(!li||!state)return;const item=li.textContent.trim();if(!item||item==="Empty"||item==="Traveler's Rations")return;const slot=equipmentSlot(item),old=state.equipment[slot];if(old&&old!=="—"&&old!=="-3 Burlap")state.inventory.unshift(old);const index=state.inventory.indexOf(item);if(index<0)return;state.inventory.splice(index,1);state.equipment[slot]=item;log("Equipped "+item+" in the "+slot+" slot.");render();save();});
function start(){clearInterval(timer);timer=setInterval(encounter,2600);}
function load(){try{const raw=localStorage.getItem(KEY);if(raw){state=JSON.parse(raw);if(!state.stats||!state.equipment)throw Error("Invalid save");state.equipment={Weapon:"Sharp Rock",Head:"—",Chest:"—",Hands:"—",Legs:"—",Feet:"—",Accessory:"—",Offhand:"—",...state.equipment};try{const shared=JSON.parse(localStorage.getItem(SHARED_KEY)||"null");if(shared){state.name=shared.name||state.name;state.level=Math.max(state.level||1,shared.level||1);state.gold=Number.isFinite(shared.gold)?shared.gold:state.gold;state.stats={...state.stats,...(shared.stats||{})};if(Array.isArray(shared.inventory))state.inventory=shared.inventory;state.equipment={...state.equipment,Weapon:shared.gear?.Weapon||state.equipment.Weapon,Chest:shared.gear?.Hauberk||state.equipment.Chest};state.maxHp=Math.max(state.maxHp||1,20+(state.stats.CON||0)*2);state.hp=Math.min(state.hp||state.maxHp,state.maxHp);}}catch{}if(!Array.isArray(state.rng)||state.rng.length!==4)state.rng=alea(state.name+":"+state.lastSeen);const elapsed=Math.min(3600,Math.max(0,(Date.now()-(state.lastSeen||Date.now()))/1000));const ticks=Math.floor(elapsed/2.6);if(ticks&&!state.paused){for(let i=0;i<Math.min(ticks,100);i++)encounter();log("Welcome back. Your hero continued adventuring while you were away.");}render();start();}}catch(e){localStorage.removeItem(KEY);state=null;}}
$("createForm").addEventListener("submit",e=>{e.preventDefault();state=fresh($("heroName").value.trim()||"Adventurer",$("race").value,$("heroClass").value);log("The quest begins! "+state.name+" sets out from the village.");render();save();start();});
$("pauseBtn").addEventListener("click",()=>{if(!state)return;state.paused=!state.paused;render();save();});
$("restBtn").addEventListener("click",()=>{state.hp=state.maxHp;state.gold=Math.max(0,state.gold-2);log("You rest at the inn and recover all health. The innkeeper takes 2 gold.");render();save();});
$("saveBtn").addEventListener("click",()=>{save();log("Game saved in this browser.");render();});
$("clearLog").addEventListener("click",()=>{state.log=[];render();});
$("resetBtn").addEventListener("click",()=>{if(confirm("Start a new hero? Export your current save first if you want a backup.")){clearInterval(timer);localStorage.removeItem(KEY);localStorage.removeItem(SHARED_KEY);state=null;$("game").hidden=true;$("create").hidden=false;}});
$("exportBtn").addEventListener("click",()=>{const blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=(state.name.replace(/[^a-z0-9_-]/gi,"_")||"hero")+".pqsave.json";a.click();URL.revokeObjectURL(a.href);});
$("importBtn").addEventListener("click",()=>$("importFile").click());
$("importFile").addEventListener("change",async e=>{const f=e.target.files[0];if(!f)return;try{const v=JSON.parse(await f.text());if(!v.name||!v.stats||!v.equipment)throw Error("This file is not a Progress Quest browser save.");state=v;state.paused=false;log("Save imported successfully.");save();render();start();}catch(err){alert("Could not import save: "+err.message);}e.target.value="";});

$("fullscreenBtn").addEventListener("click",async()=>{const active=!document.body.classList.contains("game-fullscreen");document.body.classList.toggle("game-fullscreen",active);$("fullscreenBtn").setAttribute("aria-pressed",String(active));$("fullscreenBtn").textContent=active?"⛶ Exit full screen":"⛶ Full screen";try{if(active&&document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();else if(!active&&document.fullscreenElement)await document.exitFullscreen();}catch{}});
document.addEventListener("fullscreenchange",()=>{const active=!!document.fullscreenElement||document.body.classList.contains("game-fullscreen");$("fullscreenBtn").setAttribute("aria-pressed",String(active));});

document.querySelectorAll("[data-zone]").forEach(node=>node.addEventListener("click",()=>{if(!state)return;const destination=node.dataset.zone;const idx=zones.indexOf(destination);if(idx>Math.min(zones.length-1,Math.floor(state.level/2))+1){log("That region is beyond your current exploration range.");render();return;}$("zone").textContent=destination;$("encounter").textContent="You travel toward "+destination+". The road awaits.";log("Travel destination selected: "+destination+".");save();}));
document.querySelectorAll("[data-skill]").forEach(node=>node.addEventListener("click",()=>{if(!state)return;const skill=node.dataset.skill;if(skill==="Auto Battle"){state.paused=!state.paused;render();save();return;}if(state.paused){log("Resume the adventure before using abilities.");render();return;}if(skill==="Second Wind"){const heal=Math.ceil(state.maxHp*.3);state.hp=Math.min(state.maxHp,state.hp+heal);log("Second Wind restores "+heal+" health.");render();save();return;}if(skill==="Guard"){state.hp=Math.min(state.maxHp,state.hp+Math.ceil(state.maxHp*.08));log("You brace behind your guard, recovering a little health.");render();save();return;}log(skill+" unleashed!");encounter();}));

const pageInfo={
adventure:["THE FRONTIER","Adventure","Explore the realm, discover destinations and continue your journey."],
spellbook:["ARCANE KNOWLEDGE","Spellbook","Browse magical schools, learn spells and review abilities."],
talents:["CHARACTER BUILD","Talents","Develop a specialization through persistent talent ranks."],
professions:["CRAFTING & GATHERING","Professions","Train crafting and gathering disciplines."],
dungeons:["PVE CHALLENGES","Dungeons","Choose a dungeon challenge and review its boss and rewards."],
raids:["ENDGAME ENCOUNTERS","Raids","Explore raid wings, boss rosters and encounter dossiers."],
armory:["EQUIPMENT CODEX","Armory","Browse original weapons, armour sets, rarity tiers and rune effects."],
rumours:["WORLD DISCOVERIES","Rumours","Collect traveler tales, regional clues and hidden dungeon leads."],
world:["REALM ATLAS","World Atlas","Browse regions, biomes, recommended levels and threats."],
gathering:["RESOURCE COLLECTION","Gathering","Collect ore, herbs, hides and arcane materials for crafting."],
crafting:["PROFESSION WORKSHOP","Crafting","Use learned recipes and gathered materials to create equipment and supplies."],
vendor:["MERCHANT & SUPPLIES","Merchant","Purchase useful supplies and materials with your earned gold."],
achievements:["FEATS & MILESTONES","Achievements","Track completed milestones and claim one-time rewards."],
character:["HERO PROFILE","Character","Review your attributes, combat statistics and current character profile."],
equipment:["GEAR & LOADOUT","Equipment","Inspect the gear currently carried by your adventurer."],
inventory:["PACK & MATERIALS","Inventory","Review collected items, supplies and rewards."],
quest:["OBJECTIVES","Quests","Track your active objective and completed quest progress."],
journal:["RECENT HISTORY","Chronicle","Review the latest events from your adventure."],
settings:["GAME SYSTEM","Settings","Manage your local save, import or export your progress, or begin a new hero."]
};
function showPage(page){
if(!pageInfo[page])page="adventure";
document.querySelectorAll("[data-view]").forEach(panel=>panel.classList.toggle("is-visible",panel.dataset.view===page));
document.querySelectorAll("[data-page]").forEach(button=>button.classList.toggle("active",button.dataset.page===page));
const layout=document.querySelector(".layout");
if(layout)layout.classList.toggle("single-view",page!=="adventure");
$("pageEyebrow").textContent=pageInfo[page][0];
$("pageTitle").textContent=pageInfo[page][1];
$("pageDescription").textContent=pageInfo[page][2];
}
document.querySelectorAll("[data-page]").forEach(button=>button.addEventListener("click",()=>showPage(button.dataset.page)));

window.PQ_GAME_API={
get state(){return state;},
log(message){if(!state)return;log(message);render();save();},
grantXP(amount){if(!state)return;addXP(Math.max(0,Number(amount)||0));render();save();},
grantGold(amount){if(!state)return;state.gold=Math.max(0,state.gold+(Number(amount)||0));render();save();},
addItem(item){if(!state)return;state.inventory.unshift(String(item));render();save();},
heal(amount){if(!state)return;state.hp=Math.min(state.maxHp,state.hp+Math.max(0,Number(amount)||0));render();save();},
equip(slot,item){if(!state)return;state.equipment[slot]=String(item);render();save();},
refresh(){if(state){render();save();}}
};
window.PQ_STATE=state;showPage("adventure");
window.addEventListener("beforeunload",save);
load();
})();