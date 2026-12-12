/* Local item affix rolls, enhancement, salvage and rune socket progression. */
(()=>{"use strict";
const t=window.PQ_ITEM_PROGRESSION,api=window.PQ_GAME_API;if(!t||!api)return;
const s=()=>api.state,$=id=>document.getElementById(id);
const safe=x=>String(x).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function init(){const x=s();if(!x)return;x.itemAffixes||={};x.itemUpgrades||={};x.itemSockets||={};x.itemMaterials||={Iron:0,Arcane:0};}
function roll(name,rand){init();const x=s();if(x.itemAffixes[name])return;const base=window.PQ_WORLD_CONTENT?.items.find(i=>i.name===name);const rarity=base?.rarity||"Common";const pool=t.affixes[rarity]||t.affixes.Common;const a=pool[rand(pool.length)];x.itemAffixes[name]={name:a[0],effect:a[1],rarity};}
function describe(name){init();const x=s(),a=x.itemAffixes[name],level=x.itemUpgrades[name]||0;return name+(a?" ["+a.name+": "+a.effect+"]":"")+(level?" +"+level:"");}
function power(x){let p=0;for(const name of Object.values(x.equipment||{})){const lv=x.itemUpgrades?.[name]||0;p+=lv*2;const a=x.itemAffixes?.[name];if(a)p+=a.rarity==="Mythic"?8:a.rarity==="Legendary"?6:a.rarity==="Epic"?4:a.rarity==="Rare"?3:1;}return p;}
function render(){init();const x=s(),el=$("itemForgeContent");if(!el||!x)return;const weapon=x.equipment.Weapon||"Sharp Rock",lv=x.itemUpgrades[weapon]||0,cost=t.upgradeCosts[lv],ore=x.itemMaterials.Iron||0;
el.innerHTML='<div class="forge-status"><b>Equipped weapon:</b> '+safe(describe(weapon))+'<br><b>Enhancement:</b> +'+lv+'/10 · <b>Iron:</b> '+ore+' · <b>Arcane:</b> '+(x.itemMaterials.Arcane||0)+'</div><div class="forge-actions"><button data-forge="upgrade" '+(!cost||x.gold<cost.gold||ore<cost.ore?'disabled':'')+'>Upgrade weapon'+(cost?' · '+cost.gold+' gold / '+cost.ore+' iron':' · MAX')+'</button><button data-forge="salvage">Salvage one spare item</button><button data-forge="socket">Socket a rune</button></div><p class="tiny">Gear power currently reduces incoming damage in the local auto-battle simulation. Affix text is descriptive; individual attribute modifiers are not yet recalculated into the character sheet.</p>';
}
document.addEventListener("click",e=>{const b=e.target.closest("[data-forge]");if(!b)return;init();const x=s(),action=b.dataset.forge,weapon=x.equipment.Weapon||"Sharp Rock";
if(action==="upgrade"){const lv=x.itemUpgrades[weapon]||0,c=t.upgradeCosts[lv];if(!c||x.gold<c.gold||(x.itemMaterials.Iron||0)<c.ore)return;x.gold-=c.gold;x.itemMaterials.Iron-=c.ore;x.itemUpgrades[weapon]=lv+1;api.log(weapon+" upgraded to +"+(lv+1)+".");}
if(action==="salvage"){const item=x.inventory.find(n=>n!=="Traveler's Rations");if(!item){api.log("No spare equipment or materials to salvage.");return;}x.inventory.splice(x.inventory.indexOf(item),1);x.itemMaterials.Iron=(x.itemMaterials.Iron||0)+2;x.itemMaterials.Arcane=(x.itemMaterials.Arcane||0)+(x.itemAffixes[item]?1:0);delete x.itemAffixes[item];delete x.itemUpgrades[item];api.log("Salvaged "+item+" into 2 iron"+(x.itemMaterials.Arcane?" and arcane residue.":"."));}
if(action==="socket"){const rune=x.runes?.find(n=>!Object.values(x.itemSockets).some(v=>v.includes(n)));if(!rune){api.log("No uninscribed rune is available to socket. Record a rune in the Armory first.");return;}const list=x.itemSockets[weapon]||[];if(list.length>=2){api.log("This weapon has no open rune sockets.");return;}list.push(rune);x.itemSockets[weapon]=list;api.log("Socketed "+rune+" into "+weapon+".");}
api.refresh();render();
});
window.PQ_LOOT_SYSTEM={roll,describe,power};document.addEventListener("pq:render",render);render();
})();