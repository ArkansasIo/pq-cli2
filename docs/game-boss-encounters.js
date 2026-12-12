/* Phase-based local boss encounters and weapon mastery. */
(()=>{"use strict";
const api=window.PQ_GAME_API,d=window.PQ_WORLD_CONTENT;if(!api||!d)return;
const $=id=>document.getElementById(id),s=()=>api.state,esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const bossHp=(level,raid)=>Math.floor((raid?150:95)+level*(raid?22:13));
function init(x){x.bossEncounter||=null;x.weaponMastery||={};x.bossDefeats||={};}
function weaponType(x){const name=x.equipment?.Weapon||"Unarmed";const item=d.items.find(v=>v.name===name);return item?.type||(/bow/i.test(name)?"Bow":/staff|scepter/i.test(name)?"Staff":/hammer|mace/i.test(name)?"Blunt":"Blade");}
function mastery(x){const type=weaponType(x);return {type,level:1+Math.floor((x.weaponMastery[type]||0)/100),xp:x.weaponMastery[type]||0};}
function render(){
 const x=s();if(!x)return;init(x);const b=x.bossEncounter;
 for(const [id,type] of [["dungeonContent","dungeon"],["raidContent","raid"]]){
  const root=$(id);if(!root)continue;let panel=root.querySelector(".boss-combat");
  if(!panel){panel=document.createElement("section");panel.className="boss-combat";panel.setAttribute("aria-live","polite");root.prepend(panel);}
  if(!b||b.type!==type){panel.hidden=true;panel.innerHTML="";continue;}
  panel.hidden=false;const boss=b.bosses[b.index],pct=Math.max(0,Math.floor(b.hp/b.maxHp*100)),m=mastery(x);
  panel.innerHTML='<div class="boss-heading"><div><small class="eyebrow">ACTIVE '+(type==="raid"?"RAID":"DUNGEON")+' ENCOUNTER</small><h3>'+esc(b.name)+'</h3><p>'+esc(boss)+' · Boss '+(b.index+1)+'/'+b.bosses.length+' · Phase '+b.phase+'/2</p></div><b class="boss-state">'+(b.status==="active"?"IN COMBAT":b.status.toUpperCase())+'</b></div><div class="boss-health"><div><span>ENEMY VITALITY</span><b>'+b.hp+' / '+b.maxHp+'</b></div><i><b style="width:'+pct+'%"></b></i></div><p class="boss-description">'+esc(b.note||"Watch the boss tell, then strike or defend.")+'</p><div class="boss-player"><span>Hero HP <b>'+x.hp+'/'+x.maxHp+'</b></span><span>Weapon mastery: <b>'+esc(m.type)+' '+m.level+'</b> · '+m.xp+' XP</span></div><div class="boss-actions"><button data-boss-action="attack" '+(b.status!=="active"?'disabled':'')+'>⚔ Attack</button><button data-boss-action="guard" '+(b.status!=="active"?'disabled':'')+'>🛡 Guard next strike</button><button data-boss-action="potion" '+(b.status!=="active"?'disabled':'')+'>✚ Use tonic</button><button data-boss-action="retreat" '+(b.status!=="active"?'disabled':'')+'>Retreat</button></div>'+(b.status==="won"?'<p class="boss-result">Encounter cleared. Rewards have been added to your local save.</p>':b.status==="lost"?'<p class="boss-result">Your champion was defeated. Recover at camp before trying again.</p>':"");
 }
}
function begin(name,type){
 const x=s();if(!x)return;init(x);if(x.bossEncounter?.status==="active"){api.log("Finish or retreat from the active boss encounter first.");return;}
 let v,level,bosses;
 if(type==="dungeon"){v=d.dungeons.find(z=>z.name===name);if(!v||x.level<v.tier*4){api.log("Your level is too low for this expedition.");return;}level=v.tier*4;bosses=[v.boss];}
 else{v=d.raids.find(z=>z.name===name);if(!v||x.level<v.level){api.log("Your level is too low for this raid.");return;}level=v.level;bosses=v.bosses.slice();}
 const max=bossHp(level,type==="raid");x.bossEncounter={name,type,bosses,index:0,phase:1,hp:max,maxHp:max,baseHp:max,status:"active",guard:false,level,note:"The boss studies your stance. Choose your opening."};
 api.log("Boss encounter started: "+name+". "+bosses.length+" boss"+(bosses.length===1?"":"es")+" ahead.");api.refresh();render();
}
function finish(x,b){
 b.status="won";const raid=b.type==="raid",reward=raid?(d.raids.find(v=>v.name===b.name)?.loot+" Cache"):d.dungeons.find(v=>v.name===b.name)?.loot;
 const gold=raid?100+b.level*3:20+(b.level/4)*9,xp=raid?250+b.level*12:70+(b.level/4)*30;
 x.bossDefeats[b.bosses[b.bosses.length-1]]=(x.bossDefeats[b.bosses[b.bosses.length-1]]||0)+1;
 api.grantGold(gold);api.grantXP(xp);api.addItem(reward);
 if(window.PQ_LOOT_SYSTEM)window.PQ_LOOT_SYSTEM.roll(reward,n=>Math.floor(Math.random()*n));
 const bonus=b.bosses[b.bosses.length-1]+" Trophy";
 if(Math.random()<(raid?.65:.45)){api.addItem(bonus);if(window.PQ_LOOT_SYSTEM)window.PQ_LOOT_SYSTEM.roll(bonus,n=>Math.floor(Math.random()*n));api.log("Boss-specific trophy drop: "+bonus+".");}
 x.itemMaterials||={Iron:0,Arcane:0};x.itemMaterials.Iron=(x.itemMaterials.Iron||0)+(raid?Math.max(5,Math.floor(b.level/3)):Math.max(1,Math.floor(b.level/16)));
 if(raid)x.itemMaterials.Arcane=(x.itemMaterials.Arcane||0)+2;
 if(raid)x.worldRaidClears[b.name]=(x.worldRaidClears[b.name]||0)+1;else x.worldDungeonClears[b.name]=(x.worldDungeonClears[b.name]||0)+1;
 api.log((raid?"Raid":"Dungeon")+" clear: "+b.name+". "+reward+", "+gold+" gold and "+xp+" XP earned.");
}
function enemyTurn(x,b){
 const masteryLevel=mastery(x).level,raw=Math.floor((b.level*.7+6+Math.random()*8)*(b.type==="raid"?1.15:1));
 const reduction=Math.min(.45,((x.stats.CON||0)*.004)+(window.PQ_LOOT_SYSTEM?.power(x)||0)*.006+(b.guard?0.12:0));
 const hit=Math.max(1,Math.floor(raw*(1-reduction)));x.hp=Math.max(0,x.hp-hit);b.guard=false;
 b.note="The enemy retaliates for "+hit+" damage. "+(b.phase===2?"Its final phase is relentless.":"Look for an opening.");
 if(x.hp<=0){b.status="lost";const loss=Math.min(x.gold,Math.ceil(x.gold*.05));x.gold-=loss;x.hp=Math.max(1,Math.ceil(x.maxHp*.5));api.log("Defeated by "+b.bosses[b.index]+". Lost "+loss+" gold and returned to camp.");}
}
document.addEventListener("click",e=>{
 const b=e.target.closest("[data-boss-action]");if(!b)return;const x=s();if(!x)return;init(x);const q=x.bossEncounter;if(!q||q.status!=="active")return;
 const action=b.dataset.bossAction;
 if(action==="retreat"){q.status="retreated";q.note="You withdrew from the encounter. No clear rewards were granted.";api.log("Retreated from "+q.name+".");}
 else if(action==="potion"){const i=x.inventory.findIndex(v=>/healing tonic/i.test(v));if(i<0){api.log("No healing tonic in your inventory.");}else{x.inventory.splice(i,1);const heal=Math.max(1,Math.floor(x.maxHp*.3));x.hp=Math.min(x.maxHp,x.hp+heal);q.note="You recover "+heal+" health with a tonic.";}}
 else if(action==="guard"){q.guard=true;q.note="You brace for the next strike. Incoming damage will be reduced.";}
 else if(action==="attack"){
  const m=mastery(x),stat=weaponType(x)==="Staff"?(x.stats.INT||0):weaponType(x)==="Bow"?(x.stats.DEX||0):(x.stats.STR||0);
  const damage=Math.max(3,Math.floor(8+stat*1.6+m.level*2+(window.PQ_LOOT_SYSTEM?.power(x)||0)*.7+Math.random()*9));
  q.hp=Math.max(0,q.hp-damage);x.weaponMastery[m.type]=(x.weaponMastery[m.type]||0)+12;q.note="You strike "+q.bosses[q.index]+" for "+damage+" damage. "+m.type+" mastery gained 12 XP.";
  if(q.hp<=0){
   api.log("Boss defeated: "+q.bosses[q.index]+".");
   if(q.index<q.bosses.length-1){q.index++;q.phase=1;q.baseHp=bossHp(q.level+q.index*2,true);q.maxHp=q.baseHp;q.hp=q.maxHp;q.note="A new raid boss enters the arena. Prepare for its mechanics.";api.log("Next boss: "+q.bosses[q.index]+".");}
   else if(q.phase===1){q.phase=2;q.maxHp=Math.floor(q.baseHp*.55);q.hp=q.maxHp;q.note="The boss enters its empowered phase. Its attacks intensify.";api.log(q.bosses[q.index]+" enters the empowered phase!");}
   else finish(x,q);
  }
  if(q.status==="active")enemyTurn(x,q);
 }
 api.refresh();render();
});
window.PQ_BOSS_ENCOUNTERS={begin,render,mastery};document.addEventListener("pq:render",render);render();
})();