/* Integrated local RPG progression systems for the browser edition. */
(() => {
"use strict";
const data=window.PQ_GAME_DATA, api=window.PQ_GAME_API;
if(!data)return;
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const state=()=>window.PQ_GAME_API?.state;
function profile(){const s=state();if(!s)return null;s.learnedSpells ||= [];s.talents ||= {};s.professionLevels ||= {};s.dungeonClears ||= {};return s;}
function persist(){api?.refresh();}
function card(title,meta,desc,action,label,disabled=false){return '<article class="system-card"><div><h3>'+esc(title)+'</h3><small>'+esc(meta)+'</small><p>'+esc(desc)+'</p></div>'+(action?'<button data-system-action="'+esc(action)+'" data-system-name="'+esc(title)+'" '+(disabled?'disabled':'')+'>'+esc(label)+'</button>':'')+'</article>';}
function renderSpellbook(){const el=$("spellbookContent"),s=profile();if(!el||!s)return;el.innerHTML='<div class="system-intro">Learned spells are saved with your hero. Spells unlock at their listed character level.</div>'+data.spells.map(x=>{const learned=s.learnedSpells.includes(x.name),locked=s.level<x.level;return card(x.name,x.school+' · '+x.role+' · Level '+x.level,'Focus cost '+x.cost+' — '+x.desc,'learn-spell',learned?'Learned':locked?'Level locked':'Learn spell',learned||locked);}).join("");}
function renderTalents(){const el=$("talentContent"),s=profile();if(!el||!s)return;const spent=Object.values(s.talents).reduce((a,b)=>a+b,0),points=Math.max(0,Math.floor((s.level-1)/3)-spent);el.innerHTML='<div class="system-intro">Earn one talent point every three character levels. Talent ranks are stored in your character save.</div><div class="talent-points">Available talent points: <b>'+points+'</b></div>'+data.talents.map(t=>{const n=s.talents[t.name]||0;return card(t.name,t.tree+' · Rank '+n+'/'+t.max,t.desc,'talent',n>=t.max?'Max rank':'Train',n>=t.max||points<=0);}).join("");}
function renderProfessions(){const el=$("professionContent"),s=profile();if(!el||!s)return;el.innerHTML='<div class="system-intro">Train eight crafting and three gathering disciplines. Practice costs 3 gold and increases the selected profession rank.</div>'+data.professions.map(p=>{const n=s.professionLevels[p.name]||1;return card(p.name,p.type+' · Skill '+n,p.desc+' Practice cost: 3 gold.','profession',s.gold<3?'Need 3 gold':'Practice',n>=100||s.gold<3);}).join("");}
function renderDungeons(){const el=$("dungeonContent"),s=profile();if(!el||!s)return;el.innerHTML='<div class="system-intro">Defeat a dungeon boss to earn XP, gold and its listed reward. Recommended level is four times the dungeon tier.</div>'+data.dungeons.map(d=>{const need=d.tier*4,clears=s.dungeonClears[d.name]||0;return card(d.name,'Tier '+d.tier+' · Recommended level '+need+' · Boss: '+d.boss,'Reward: '+d.loot+' · Completed runs: '+clears,'dungeon',s.level<need?'Requires level '+need:'Challenge boss',s.level<need);}).join("");}
function renderRaids(){const el=$("raidContent");if(!el)return;el.innerHTML='<div class="system-intro">Raid encounter dossiers are available for planning. These are reference encounters; online group matchmaking and raid combat are not implemented.</div>'+data.raids.map(r=>card(r.name,r.size+' · '+r.bosses+' bosses',r.theme+' · Encounter roster and mechanics are planned content.',null,'')).join("");}
function renderWorld(){const el=$("worldContent"),s=profile();if(!el||!s)return;el.innerHTML='<div class="system-intro">Region unlocks are based on your current character level.</div>'+data.regions.map(r=>card(r.name,'Level '+r.level+' · '+r.biome+' · Threat: '+r.threat,r.level<=s.level?'Discovered. Available for exploration.':'Reach level '+r.level+' to unlock this region.')).join("");}
function refresh(){renderSpellbook();renderTalents();renderProfessions();renderDungeons();renderRaids();renderWorld();}
document.addEventListener("click",e=>{
const b=e.target.closest("[data-system-action]");if(!b)return;
const s=profile();if(!s||!api)return;
const name=b.dataset.systemName,action=b.dataset.systemAction;
if(action==="learn-spell"){const spell=data.spells.find(x=>x.name===name);if(!spell||s.level<spell.level||s.learnedSpells.includes(name))return;s.learnedSpells.push(name);api.log("Spell learned: "+name+".");}
else if(action==="talent"){const t=data.talents.find(x=>x.name===name);if(!t)return;const spent=Object.values(s.talents).reduce((a,v)=>a+v,0),points=Math.floor((s.level-1)/3);if((s.talents[name]||0)>=t.max||spent>=points)return;s.talents[name]=(s.talents[name]||0)+1;api.log("Talent trained: "+name+" (rank "+s.talents[name]+").");}
else if(action==="profession"){if(s.gold<3)return;s.gold-=3;s.professionLevels[name]=Math.min(100,(s.professionLevels[name]||1)+1);api.log(name+" practice complete. Profession rank "+s.professionLevels[name]+".");}
else if(action==="dungeon"){const d=data.dungeons.find(x=>x.name===name);if(!d||s.level<d.tier*4)return;const clear=(s.dungeonClears[name]||0)+1;s.dungeonClears[name]=clear;s.dungeons=(s.dungeons||0)+1;const gold=12+d.tier*8,xp=35+d.tier*25;api.grantGold(gold);api.grantXP(xp);api.addItem(d.loot);api.log("Dungeon boss defeated: "+d.boss+". Reward: "+d.loot+", "+gold+" gold and "+xp+" XP.");}
persist();refresh();
});
document.addEventListener("pq:render",refresh);
refresh();
})();