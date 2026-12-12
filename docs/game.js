(() => {
"use strict";
const $ = id => document.getElementById(id);
const KEY = "pqcli-browser-save-v1";
const zones = ["The Green Fields","Whispering Woods","Misty Mountains","The Sunken Road","Ashen Wastes","The Crystal Caverns","The Dragon's March","The Obsidian Keep"];
const monsters = ["Goblin Scout","Wild Boar","Cave Spider","Skeleton Warrior","Orc Raider","Wraith","Stone Golem","Young Dragon","Dread Knight"];
const loot = ["Copper Ring","Worn Leather Boots","Traveler's Cloak","Iron Longsword","Lucky Charm","Silver Amulet","Runed Shield","Knight's Greaves"];
const titles = ["Novice","Wayfarer","Adventurer","Veteran","Champion","Hero","Legend"];
let state = null, timer = null;
const rand = n => Math.floor(Math.random()*n);
const xpNeed = level => Math.floor(35 + level*level*18);
function fresh(name,race,cls){return {name,race,cls,level:1,xp:0,gold:12,hp:100,maxHp:100,stats:{STR:10,DEX:10,CON:10,INT:10,WIS:10,CHA:10},kills:0,quests:0,inventory:["Traveler's Rations"],equipment:{Weapon:"Rusty Sword",Armor:"Cloth Tunic",Accessory:"Wooden Charm"},log:[],lastSeen:Date.now(),paused:false};}
function log(message){state.log.unshift({message,time:new Date().toLocaleTimeString()});state.log=state.log.slice(0,35);}
function save(){if(!state)return;state.lastSeen=Date.now();localStorage.setItem(KEY,JSON.stringify(state));}
function addXP(amount){state.xp+=amount;while(state.xp>=xpNeed(state.level)){state.xp-=xpNeed(state.level);state.level++;state.maxHp+=8;state.hp=state.maxHp;state.stats.STR++;state.stats.CON++;log("Level up! You are now level "+state.level+". Your health is restored.");}}
function encounter(){if(!state||state.paused)return;const monster=monsters[Math.min(monsters.length-1,Math.floor(state.level/3)+rand(3))];const power=state.level*4+rand(12)+5;const damage=Math.max(1,Math.floor(power*.45+rand(7)-state.stats.CON*.18));state.hp=Math.max(0,state.hp-damage);
if(state.hp===0){const loss=Math.min(state.gold,Math.ceil(state.gold*.08));state.gold-=loss;state.hp=Math.ceil(state.maxHp*.65);log(state.name+" was defeated by a "+monster+" and returns to camp. Lost "+loss+" gold.");}
else{const gain=8+state.level*3+rand(9);const coins=2+rand(7)+state.level;state.gold+=coins;state.kills++;addXP(gain);log(state.name+" defeats a "+monster+" and gains "+gain+" XP and "+coins+" gold.");if(rand(100)<24){const item=loot[rand(loot.length)];state.inventory.unshift(item);log("Found loot: "+item+".");if(rand(2)===0)state.equipment.Weapon=item;}}
if(state.kills>0&&state.kills%8===0){state.quests++;const reward=15+state.level*5;state.gold+=reward;addXP(20+state.level*5);log("Quest completed: Clear the road! Reward: "+reward+" gold.");}
if(state.kills%12===0){log("The party reaches "+zones[Math.min(zones.length-1,Math.floor(state.level/2))]+".");}
render();save();}
function render(){if(!state)return;$("create").hidden=true;$("game").hidden=false;$("name").textContent=state.name;$("identity").textContent=state.race+" "+state.cls+" · "+(titles[Math.min(titles.length-1,Math.floor(state.level/4))]);$("level").textContent=state.level;$("title").textContent=titles[Math.min(titles.length-1,Math.floor(state.level/4))];$("zone").textContent=zones[Math.min(zones.length-1,Math.floor(state.level/2))];$("encounter").textContent=state.paused?"The adventure is paused. Resume when ready.": "Your hero travels onward, seeking fame and fortune."; $("status").textContent=state.paused?"PAUSED":"AUTOPLAY ACTIVE";$("pauseBtn").textContent=state.paused?"Resume":"Pause";
$("hpText").textContent=state.hp+" / "+state.maxHp;$("hpBar").style.width=(state.hp/state.maxHp*100)+"%";$("xpText").textContent=state.xp+" / "+xpNeed(state.level);$("xpBar").style.width=(state.xp/xpNeed(state.level)*100)+"%";
$("stats").innerHTML=[["Kills",state.kills],["Gold",state.gold],["Quests",state.quests],["XP to next",xpNeed(state.level)-state.xp]].map(([k,v])=>'<div class="stat"><strong>'+v+'</strong><small>'+k+'</small></div>').join("");
$("attributes").innerHTML=Object.entries(state.stats).map(([k,v])=>'<div class="attribute"><span>'+k+'</span><b>'+v+'</b></div>').join("");
$("equipment").innerHTML=Object.entries(state.equipment).map(([k,v])=>'<div><span>'+k+'</span>'+v+'</div>').join("");
$("inventory").innerHTML=state.inventory.slice(0,12).map(v=>'<li>'+escapeHtml(v)+'</li>').join("")||"<li>Empty</li>";
$("questText").textContent="Clear the road — defeat 8 enemies to earn a bonus.";const q=state.kills%8;$("questBar").style.width=(q/8*100)+"%";$("questCount").textContent=q+" / 8 enemies defeated · "+state.quests+" completed";
$("log").innerHTML=state.log.map(x=>'<li><span class="tiny">'+x.time+'</span> · '+escapeHtml(x.message)+'</li>').join("");}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function start(){clearInterval(timer);timer=setInterval(encounter,2600);}
function load(){try{const raw=localStorage.getItem(KEY);if(raw){state=JSON.parse(raw);if(!state.stats||!state.equipment)throw Error("Invalid save");const elapsed=Math.min(3600,Math.max(0,(Date.now()-(state.lastSeen||Date.now()))/1000));const ticks=Math.floor(elapsed/2.6);if(ticks&&!state.paused){for(let i=0;i<Math.min(ticks,100);i++)encounter();log("Welcome back. Your hero continued adventuring while you were away.");}render();start();}}catch(e){localStorage.removeItem(KEY);state=null;}}
$("createForm").addEventListener("submit",e=>{e.preventDefault();state=fresh($("heroName").value.trim()||"Adventurer",$("race").value,$("heroClass").value);log("The quest begins! "+state.name+" sets out from the village.");render();save();start();});
$("pauseBtn").addEventListener("click",()=>{if(!state)return;state.paused=!state.paused;render();save();});
$("restBtn").addEventListener("click",()=>{state.hp=state.maxHp;state.gold=Math.max(0,state.gold-2);log("You rest at the inn and recover all health. The innkeeper takes 2 gold.");render();save();});
$("saveBtn").addEventListener("click",()=>{save();log("Game saved in this browser.");render();});
$("clearLog").addEventListener("click",()=>{state.log=[];render();});
$("resetBtn").addEventListener("click",()=>{if(confirm("Start a new hero? Export your current save first if you want a backup.")){clearInterval(timer);localStorage.removeItem(KEY);state=null;$("game").hidden=true;$("create").hidden=false;}});
$("exportBtn").addEventListener("click",()=>{const blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=(state.name.replace(/[^a-z0-9_-]/gi,"_")||"hero")+".pqsave.json";a.click();URL.revokeObjectURL(a.href);});
$("importBtn").addEventListener("click",()=>$("importFile").click());
$("importFile").addEventListener("change",async e=>{const f=e.target.files[0];if(!f)return;try{const v=JSON.parse(await f.text());if(!v.name||!v.stats||!v.equipment)throw Error("This file is not a Progress Quest browser save.");state=v;state.paused=false;log("Save imported successfully.");save();render();start();}catch(err){alert("Could not import save: "+err.message);}e.target.value="";});
window.addEventListener("beforeunload",save);
load();
})();