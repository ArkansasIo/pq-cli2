/* Local gathering, crafting, merchant and achievement interactions. */
(() => {
"use strict";
const data=window.PQ_ECONOMY_DATA,api=window.PQ_GAME_API;
if(!data||!api)return;
const $=id=>document.getElementById(id), get=()=>api.state;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function init(){const s=get();if(!s)return;s.materials ||= {};s.gathered ||= 0;s.crafted ||= 0;s.achievementClaims ||= [];s.gatherCooldowns ||= {};}
function count(item){const s=get();return s.inventory.filter(x=>x===item).length+(s.materials[item]||0);}
function card(title,meta,desc,action,label,disabled=false){return '<article class="system-card"><div><h3>'+esc(title)+'</h3><small>'+esc(meta)+'</small><p>'+esc(desc)+'</p></div><button data-economy-action="'+action+'" data-economy-name="'+esc(title)+'" '+(disabled?'disabled':'')+'>'+esc(label)+'</button></article>';}
function renderGathering(){const el=$("gatheringContent"),s=get();if(!el||!s)return;el.innerHTML='<div class="system-intro">Gather materials for crafting. Each gathering action yields one to three resources and is saved with your character.</div>'+data.materials.map(m=>card(m.name,m.profession+' · '+m.kind,'Owned: '+count(m.name)+' · Vendor value: '+m.value+' gold.','gather','Gather')).join("");}
function renderCrafting(){const el=$("craftingContent"),s=get();if(!el||!s)return;el.innerHTML='<div class="system-intro">Recipes consume materials and create items in your inventory. Profession skill requirements apply.</div>'+data.recipes.map(r=>{const missing=Object.entries(r.materials).filter(([n,q])=>count(n)<q).map(([n,q])=>q+' '+n);const skill=s.professionLevels[r.profession]||1;return card(r.name,r.profession+' · Skill '+r.skill,'Requires '+Object.entries(r.materials).map(([n,q])=>q+' '+n).join(', ')+'. '+(missing.length?'Missing: '+missing.join(', '):'Materials ready.'),'craft',skill<r.skill?'Need skill '+r.skill:missing.length?'Gather materials':'Craft',skill<r.skill||missing.length>0);}).join("");}
function renderVendor(){const el=$("vendorContent"),s=get();if(!el||!s)return;el.innerHTML='<div class="system-intro">Village merchant · Current purse: '+s.gold+' gold. Purchases are added to your inventory.</div>'+data.vendor.map(v=>card(v.name,v.category+' · '+v.price+' gold',v.desc,'buy','Buy · '+v.price+'g',s.gold<v.price)).join("")+card("Sell gathered materials","Merchant service","Sell all spare materials for their listed base value. Equipped gear and quest items are not sold.","sell-materials","Sell materials",Object.values(s.materials).every(v=>!v));}
function renderAchievements(){const el=$("achievementContent"),s=get();if(!el||!s)return;el.innerHTML='<div class="system-intro">Milestones track your character progress. Each reward can be claimed once.</div>'+data.achievements.map(a=>{const value=Number(s[a.stat]||0),done=value>=a.goal,claimed=s.achievementClaims.includes(a.id);return card(a.name,(done?'Completed':'Progress '+Math.min(value,a.goal)+'/'+a.goal)+' · Reward '+a.reward+'g',a.desc,'claim-achievement',claimed?'Claimed':done?'Claim reward':'In progress',!done||claimed);}).join("");}
function refresh(){init();if(!get())return;renderGathering();renderCrafting();renderVendor();renderAchievements();}
document.addEventListener("click",e=>{
const b=e.target.closest("[data-economy-action]");if(!b)return;
const s=get();if(!s)return;init();const name=b.dataset.economyName,action=b.dataset.economyAction;
if(action==="gather"){const m=data.materials.find(x=>x.name===name);if(!m)return;const qty=1+Math.floor(Math.random()*3);s.materials[name]=(s.materials[name]||0)+qty;s.gathered+=qty;api.log("Gathered "+qty+" "+name+".");}
if(action==="craft"){const r=data.recipes.find(x=>x.name===name);if(!r)return;for(const [n,q] of Object.entries(r.materials))if(count(n)<q)return;for(const [n,q] of Object.entries(r.materials)){let left=q;const fromInv=s.inventory.filter(x=>x===n).length,take=Math.min(left,fromInv);for(let i=0;i<take;i++)s.inventory.splice(s.inventory.indexOf(n),1);left-=take;if(left)s.materials[n]-=left;}s.inventory.unshift(r.result);s.crafted++;s.professionLevels[r.profession]=Math.min(100,(s.professionLevels[r.profession]||1)+1);api.log("Crafted "+r.result+" with "+r.profession+".");}
if(action==="buy"){const v=data.vendor.find(x=>x.name===name);if(!v||s.gold<v.price)return;s.gold-=v.price;s.inventory.unshift(v.name);api.log("Purchased "+v.name+" for "+v.price+" gold.");}
if(action==="sell-materials"){let earned=0;for(const m of data.materials){const q=s.materials[m.name]||0;earned+=q*m.value;s.materials[m.name]=0;}s.gold+=earned;api.log("Sold gathered materials for "+earned+" gold.");}
if(action==="claim-achievement"){const a=data.achievements.find(x=>x.name===name);if(!a||s.achievementClaims.includes(a.id)||Number(s[a.stat]||0)<a.goal)return;s.achievementClaims.push(a.id);s.gold+=a.reward;api.log("Achievement earned: "+a.name+". Reward: "+a.reward+" gold.");}
api.refresh();refresh();
});
document.addEventListener("pq:render",refresh);refresh();
})();