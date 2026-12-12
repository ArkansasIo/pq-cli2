/* Additional page rendering and local interactions for the Eldervale UI. */
(() => {
"use strict";
const data=window.PQ_GAME_DATA;
if(!data)return;
const $=id=>document.getElementById(id);
const STORE="pqcli-systems-ui-v1";
let profile={talents:{},professionLevels:{},clears:{},spellbook:[]};
try{profile={...profile,...JSON.parse(localStorage.getItem(STORE)||"{}")};}catch{}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function persist(){localStorage.setItem(STORE,JSON.stringify(profile));}
function card(title,meta,desc,action,label){return '<article class="system-card"><div><h3>'+esc(title)+'</h3><small>'+esc(meta)+'</small><p>'+esc(desc)+'</p></div>'+(action?'<button data-system-action="'+esc(action)+'" data-system-name="'+esc(title)+'">'+esc(label)+'</button>':'')+'</article>';}
function renderSpellbook(){const el=$("spellbookContent");if(!el)return;el.innerHTML='<div class="system-intro">Spell schools · Arcane · Fire · Frost · Holy · Earth · Storm · Shadow</div>'+data.spells.map(s=>card(s.name,s.school+' · '+s.role+' · Level '+s.level,'Cost '+s.cost+' focus — '+s.desc,'learn-spell','Learn')).join("");}
function renderTalents(){const el=$("talentContent");if(!el)return;el.innerHTML='<div class="system-intro">Talent points are a local progression preview. Character level grants one point per three levels.</div><div class="talent-points">Available points: <b id="talentPoints">'+Math.floor(((window.PQ_STATE?.level||1)-1)/3)-Object.values(profile.talents).reduce((a,b)=>a+b,0)+'</b></div>'+data.talents.map(t=>{const n=profile.talents[t.name]||0;return card(t.name,t.tree+' · Rank '+n+'/'+t.max,t.desc,'talent','Train');}).join("");}
function renderProfessions(){const el=$("professionContent");if(!el)return;el.innerHTML='<div class="system-intro">Eight crafting disciplines and three gathering disciplines. Profession ranks are saved locally.</div>'+data.professions.map(p=>card(p.name,p.type+' · Skill '+(profile.professionLevels[p.name]||1),p.desc,'profession','Practice')).join("");}
function renderDungeons(){const el=$("dungeonContent");if(!el)return;el.innerHTML='<div class="system-intro">Solo dungeon encounters are simulated locally. Recommended level scales by tier.</div>'+data.dungeons.map(d=>card(d.name,'Tier '+d.tier+' · Recommended level '+(d.tier*4)+' · Boss: '+d.boss,'Potential reward: '+d.loot+' · Clears: '+(profile.clears[d.name]||0),'dungeon','Enter')).join("");}
function renderRaids(){const el=$("raidContent");if(!el)return;el.innerHTML='<div class="system-intro">Raid catalog and encounter dossiers. Group matchmaking is not connected in this browser edition.</div>'+data.raids.map(r=>card(r.name,r.size+' · '+r.bosses+' bosses',r.theme,'raid','View dossier')).join("");}
function renderWorld(){const el=$("worldContent");if(!el)return;el.innerHTML='<div class="system-intro">Region progression · unlocks are level-gated in the current single-player simulation.</div>'+data.regions.map(r=>card(r.name,'Level '+r.level+' · '+r.biome+' · Threat: '+r.threat,r.level<=(window.PQ_STATE?.level||1)?'Discovered region.':'Reach level '+r.level+' to discover this region.')).join("");}
function refresh(){renderSpellbook();renderTalents();renderProfessions();renderDungeons();renderRaids();renderWorld();}
document.addEventListener("click",e=>{const b=e.target.closest("[data-system-action]");if(!b)return;const name=b.dataset.systemName,action=b.dataset.systemAction;
if(action==="learn-spell"){if(!profile.spellbook.includes(name))profile.spellbook.push(name);b.textContent="Learned";b.disabled=true;}
if(action==="talent"){const t=data.talents.find(x=>x.name===name);const spent=Object.values(profile.talents).reduce((a,v)=>a+v,0);const points=Math.floor(((window.PQ_STATE?.level||1)-1)/3);const current=profile.talents[name]||0;if(current>=t.max||spent>=points){b.textContent=current>=t.max?"Max rank":"No points";return;}profile.talents[name]=current+1;refresh();}
if(action==="profession"){profile.professionLevels[name]=Math.min(100,(profile.professionLevels[name]||1)+1);refresh();}
if(action==="dungeon"){profile.clears[name]=(profile.clears[name]||0)+1;b.textContent="Cleared";b.disabled=true;}
if(action==="raid"){b.textContent="Dossier opened";b.disabled=true;}
persist();});
document.addEventListener("pq:render",refresh);
refresh();
})();