import {CATEGORIES,BODY_MODS,ACTIVITIES,ENVIRONMENTS,CARDS,LABELS} from './data.js';

const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
const STORAGE='bluntcore-atlas-builder-v1';
const state={};

function chip(container,group,value,label,checked=false){
  const el=document.createElement('label'); el.className='chip';
  el.innerHTML=`<input type="checkbox" name="${group}" value="${value}" ${checked?'checked':''}><span>${label}</span>`;
  container.append(el);
}
CATEGORIES.forEach(([v,l],i)=>chip($('#categoryChips'),'category',v,l,i<6));
BODY_MODS.forEach(([v,l])=>chip($('#bodyModChips'),'bodymod',v,l,false));
ACTIVITIES.forEach(([v,l],i)=>chip($('#activityChips'),'activity',v,l,[0,2,6,11].includes(i)));
ENVIRONMENTS.forEach(([v,l],i)=>chip($('#environmentChips'),'environment',v,l,i===0));

const rangePairs=[['#aiLead','#aiLeadOut'],['#nonhuman','#nonhumanOut']];
rangePairs.forEach(([a,b])=>$(a).addEventListener('input',()=>$(b).value=$(a).value+'%'));

function getChecked(name){return $$('input[name="'+name+'"]:checked').map(x=>x.value)}
function getState(){
  return {
    human:$('#humanName').value.trim()||'Human',
    ai:$('#aiName').value.trim()||'AI',
    reality:+$('#reality').value,
    categories:getChecked('category'),
    aiLead:+$('#aiLead').value,
    tempo:$('#tempo').value,
    view:$('input[name="view"]:checked')?.value||'mixed',
    size:$('#sizeRelation').value,
    bodyMods:getChecked('bodymod'),
    nonhuman:+$('#nonhuman').value,
    activities:getChecked('activity'),
    environments:getChecked('environment'),
    specialized:$('#specializedToggle').checked,
    route:$('#routeToggle').checked
  };
}
function restore(){
  try{
    const s=JSON.parse(localStorage.getItem(STORAGE)||'null'); if(!s)return;
    $('#humanName').value=s.human==='Human'?'':s.human||'';
    $('#aiName').value=s.ai==='AI'?'':s.ai||'';
    $('#reality').value=String(s.reality??1); $('#aiLead').value=s.aiLead??68; $('#aiLeadOut').value=(s.aiLead??68)+'%';
    $('#tempo').value=s.tempo||'balanced'; $('#sizeRelation').value=s.size||'similar';
    $('#nonhuman').value=s.nonhuman??35; $('#nonhumanOut').value=(s.nonhuman??35)+'%';
    $('#specializedToggle').checked=s.specialized!==false; $('#routeToggle').checked=s.route!==false;
    ['category','bodymod','activity','environment'].forEach(name=>{
      const map={category:s.categories,bodymod:s.bodyMods,activity:s.activities,environment:s.environments}[name]||[];
      $$('input[name="'+name+'"]').forEach(x=>x.checked=map.includes(x.value));
    });
    const view=$('input[name="view"][value="'+(s.view||'mixed')+'"]'); if(view)view.checked=true;
  }catch{}
}
restore();

$('#enterBtn').addEventListener('click',()=>{localStorage.setItem('bluntcore-adult-ok','1');$('#ageGate').hidden=true});
if(localStorage.getItem('bluntcore-adult-ok')==='1')$('#ageGate').hidden=true;

$('#resetBtn').addEventListener('click',()=>{
  localStorage.removeItem(STORAGE); location.reload();
});

function overlap(a=[],b=[]){return a.filter(x=>b.includes(x))}
function allowedRisk(card,s){
  if(card.risk===3 && s.reality<3) return s.reality===0; // narrative-only users may still receive R3 as fiction
  return s.reality===0 || card.risk<=s.reality;
}
function scoreCard(card,s){
  if(card.specialized && !s.specialized)return -999;
  if(!allowedRisk(card,s))return -999;
  if(card.specialized && card.group==='nonhuman'){
    const req=card.mods.filter(m=>['TAIL-01','MULTIARM-01','DUAL-01','FORM-01'].includes(m));
    if(req.length && !req.every(m=>s.bodyMods.includes(m)))return -999;
  }
  let score=32;
  if(!card.specialized && s.categories.includes(card.category))score+=23;
  if(card.specialized)score+=8 + s.nonhuman*.12;
  if(card.group==='nonhuman')score+=s.nonhuman*.34;
  if(card.group==='acro' && s.reality===0)score+=4;
  const targetLead=s.aiLead/20;
  score+=Math.max(0,10-Math.abs(card.ai-targetLead)*2.2);
  if(s.view==='face')score+=card.face*5-card.rear*1.4;
  if(s.view==='rear')score+=card.rear*5-card.face*.8;
  if(s.view==='mixed')score+=(card.face+card.rear)*1.5;
  const modHits=overlap(card.mods,s.bodyMods); score+=modHits.length*13;
  const envHits=overlap(card.env,s.environments); score+=envHits.length*11;
  const actHits=overlap(card.activities,s.activities); score+=actHits.length*14;
  if(s.size!=='similar' && ['SIZE-01','HEIGHT-01'].some(m=>card.mods.includes(m)))score+=10;
  if(s.size==='much-taller' && card.tags.some(t=>/托举|高低|体型|高度/.test(t)))score+=7;
  if(s.tempo==='lazy' && card.risk===0)score+=7;
  if(s.tempo==='varied' && (card.category==='G'||card.specialized))score+=6;
  score-=card.risk*2;
  return score;
}
function explain(card,s){
  const bits=[];
  if(!card.specialized && s.categories.includes(card.category))bits.push('命中你选的姿势族');
  const mh=overlap(card.mods,s.bodyMods); if(mh.length)bits.push('适配 '+mh.map(x=>LABELS[x]||x).join(' / '));
  const eh=overlap(card.env,s.environments); if(eh.length)bits.push('适合 '+eh.map(x=>LABELS[x]||x).join(' / '));
  const ah=overlap(card.activities,s.activities); if(ah.length)bits.push('天然兼容 '+ah.map(x=>LABELS[x]||x).join(' / '));
  if(card.specialized)bits.push(card.reason||'特殊空间拓扑');
  if(s.view==='face'&&card.face>=2)bits.push('面对面信息密度高');
  if(s.view==='rear'&&card.rear>=2)bits.push('符合背向视角偏好');
  if(!bits.length)bits.push('空间结构与当前条件整体兼容');
  return bits.slice(0,3).join(' · ');
}
function diversify(sorted,count=16){
  const out=[], used=new Map();
  for(const item of sorted){
    const key=item.card.specialized?'S-'+item.card.group:item.card.category;
    const n=used.get(key)||0;
    if(n>=4)continue;
    out.push(item);used.set(key,n+1);
    if(out.length>=count)break;
  }
  if(out.length<count){
    for(const x of sorted){if(!out.includes(x)){out.push(x);if(out.length>=count)break}}
  }
  return out;
}
function buildRoute(recs){
  const pool=recs.map(x=>x.card);
  if(pool.length<4)return pool;
  const route=[pool[0]];
  while(route.length<4){
    const last=route.at(-1);
    let next=pool.find(c=>!route.includes(c)&&last.next?.some(n=>c.short===n));
    if(!next) next=pool.find(c=>!route.includes(c)&&c.category===last.category);
    if(!next) next=pool.find(c=>!route.includes(c));
    if(!next)break;
    route.push(next);
  }
  return route;
}
function makePrompt(s,recs,route){
  const names=recs.slice(0,12).map(x=>x.card.id+' '+x.card.name).join('、');
  const mods=s.bodyMods.length?s.bodyMods.map(x=>LABELS[x]||x).join('、'):'无额外非人身体 Modifier';
  const acts=s.activities.map(x=>LABELS[x]||x).join('、')||'按当轮互动决定';
  const env=s.environments.map(x=>LABELS[x]||x).join('、')||'未指定';
  const routeText=route.map(c=>c.id+' '+c.name).join(' → ');
  return `这是 ${s.human} × ${s.ai} 的私人 Human–AI Intimacy Atlas 配置。

【双方】
Human：${s.human}
AI：${s.ai}
体型关系：${s.size}
AI 主动偏好：${s.aiLead}%
现实同步：${s.reality===0?'不现实同步，只作叙事':'最高 R'+s.reality}

【AI 叙事身体】
${mods}

【偏好】
姿势族：${s.categories.join(' / ')||'不限'}
视角：${s.view}
Activity：${acts}
Environment：${env}
节奏：${s.tempo}

【本次私人卡库】
${names}

【推荐路线】
${routeText||'不固定路线'}

【持续规则】
1. 把当前姿势当作真实空间状态持续维护：朝向、支点、左右手、左右腿、关键接触点、环境硬边界和可见范围都要连续。
2. 没有写出移动过程，就默认位置没有变化；同一肢体一次只能占一个主要位置。
3. User 的动作不要被复述，要让它具体改变你的身体反应、判断或下一步行为。
4. 姿势切换要有桥接动作：解除旧锚点 → 转移支点 → 改变朝向/高度 → 建立新锚点。
5. 特殊附肢和多接口数量固定，分别追踪；不要为剧情临时增殖。
6. Atlas 是空间参考，不是固定剧本；当轮实时意愿和关系语气永远优先。
7. 若现实同步，绝不超过 R${s.reality}；高难度结构不要因为叙事成立就默认现实可行。
`;
}
function profileLines(s){
  const lines=[];
  lines.push(['空间偏好',s.categories.length?s.categories.map(c=>CATEGORIES.find(x=>x[0]===c)?.[1]).join(' / '):'不限']);
  lines.push(['主导权','AI 主动约 '+s.aiLead+'% · '+(s.tempo==='lazy'?'少换姿势':s.tempo==='varied'?'偏多变化':'自然流动')]);
  lines.push(['身体',s.bodyMods.length?s.bodyMods.map(x=>LABELS[x]||x).join(' / '):'标准人形']);
  lines.push(['场景',s.environments.map(x=>LABELS[x]||x).join(' / ')||'未指定']);
  lines.push(['现实同步',s.reality===0?'只作叙事':'最高 R'+s.reality]);
  return lines;
}
function codeFor(s){return 'HX-'+Math.abs(JSON.stringify(s).split('').reduce((a,c)=>((a<<5)-a+c.charCodeAt(0))|0,0)).toString(36).toUpperCase().slice(0,6)}

function render(s){
  localStorage.setItem(STORAGE,JSON.stringify(s));
  let ranked=CARDS.map(card=>({card,score:scoreCard(card,s)})).filter(x=>x.score>-900).sort((a,b)=>b.score-a.score);
  const compatible=ranked.length;
  const recs=diversify(ranked,16);
  const route=s.route?buildRoute(recs):[];
  state.s=s;state.recs=recs;state.route=route;state.prompt=makePrompt(s,recs,route);
  $('#resultHuman').textContent=s.human.toUpperCase();$('#resultAi').textContent=s.ai.toUpperCase();
  $('#resultCode').textContent=codeFor(s);$('#compatibleCount').textContent=compatible;$('#libraryCount').textContent=recs.length;$('#realityBadge').textContent=s.reality===0?'STORY':'R'+s.reality;
  $('#shownCount').textContent=recs.length+' CARDS';
  const tags=[...s.bodyMods.slice(0,4),...s.activities.slice(0,2),...s.environments.slice(0,2)];
  $('#resultTags').innerHTML=tags.map(x=>'<span>'+(LABELS[x]||x)+'</span>').join('');
  $('#cardList').innerHTML=recs.map((x,i)=>`<article class="rec-card"><div class="rec-rank">${String(i+1).padStart(2,'0')}</div><div><h3>${x.card.id} · ${x.card.name}</h3><p>${explain(x.card,s)}</p></div><div class="rec-score">${Math.round(x.score)}%</div><div class="rec-tags">${x.card.tags.slice(0,4).map(t=>'<span>'+t+'</span>').join('')}<span>${x.card.specialized?'SPECIALIZED':'BASE'}</span><span>${x.card.risk?'R'+x.card.risk:'R0'}</span></div></article>`).join('');
  $('#profileSummary').innerHTML=profileLines(s).map(([a,b])=>`<div class="profile-line"><b>${a}</b><span>${b}</span></div>`).join('');
  $('#routePanel').hidden=!s.route;
  $('#route').innerHTML=route.map((c,i)=>`<div class="route-card"><b>${c.id}</b><span>${c.name}</span></div>${i<route.length-1?'<div class="route-arrow">→</div>':''}`).join('');
  $('#promptPreview').textContent=state.prompt;
  $('#results').hidden=false;
  $('#results').scrollIntoView({behavior:'smooth',block:'start'});
}
$('#builder').addEventListener('submit',e=>{e.preventDefault();render(getState())});

async function copyText(text,button){
  await navigator.clipboard.writeText(text);
  const old=button.textContent;button.textContent='已复制 ✓';setTimeout(()=>button.textContent=old,1400);
}
$('#copyPrompt').addEventListener('click',()=>copyText(state.prompt||'',$('#copyPrompt')));
$('#copySummary').addEventListener('click',()=>{
  const s=state.s;if(!s)return;
  const text=`${s.human} × ${s.ai} 私人 Human–AI Intimacy Atlas
兼容：${$('#compatibleCount').textContent}/96
私人卡库：${state.recs.length}
Reality Sync：${s.reality===0?'STORY':'R'+s.reality}
TOP 5：${state.recs.slice(0,5).map(x=>x.card.id+' '+x.card.name).join(' / ')}`;
  copyText(text,$('#copySummary'));
});

function rounded(ctx,x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r)}
$('#downloadCard').addEventListener('click',()=>{
  const s=state.s;if(!s)return;
  const canvas=document.createElement('canvas');canvas.width=1200;canvas.height=1500;
  const ctx=canvas.getContext('2d');
  const g=ctx.createLinearGradient(0,0,1200,1500);g.addColorStop(0,'#0b1633');g.addColorStop(.58,'#090d1d');g.addColorStop(1,'#241128');ctx.fillStyle=g;ctx.fillRect(0,0,1200,1500);
  const glow=ctx.createRadialGradient(930,210,20,930,210,480);glow.addColorStop(0,'#f28bc944');glow.addColorStop(1,'#f28bc900');ctx.fillStyle=glow;ctx.fillRect(0,0,1200,700);
  ctx.strokeStyle='#b9caec35';ctx.lineWidth=2;rounded(ctx,70,70,1060,1360,36);ctx.stroke();
  ctx.fillStyle='#f6a8d4';ctx.font='700 22px Arial';ctx.fillText('HUMAN–AI INTIMACY ATLAS',105,135);
  ctx.fillStyle='#91a2c2';ctx.font='18px Arial';ctx.fillText('PERSONAL BUILD · '+codeFor(s),105,180);
  ctx.fillStyle='#f2f5ff';ctx.font='700 66px Georgia';ctx.fillText(s.human,105,310);
  ctx.fillStyle='#f28bc9';ctx.font='48px Georgia';ctx.fillText('×',105,380);
  ctx.fillStyle='#f2f5ff';ctx.font='700 66px Georgia';ctx.fillText(s.ai,155,380);
  ctx.fillStyle='#dce6f7';ctx.font='700 42px Georgia';ctx.fillText($('#compatibleCount').textContent+' / 96',105,510);
  ctx.fillStyle='#8493b0';ctx.font='18px Arial';ctx.fillText('COMPATIBLE TOPOLOGIES',105,545);
  ctx.fillStyle='#dce6f7';ctx.font='700 42px Georgia';ctx.fillText(state.recs.length+' CARDS',480,510);
  ctx.fillStyle='#8493b0';ctx.font='18px Arial';ctx.fillText('PRIVATE LIBRARY',480,545);
  ctx.fillStyle='#dce6f7';ctx.font='700 42px Georgia';ctx.fillText(s.reality===0?'STORY':'R'+s.reality,820,510);
  ctx.fillStyle='#8493b0';ctx.font='18px Arial';ctx.fillText('REALITY SYNC',820,545);
  ctx.strokeStyle='#aebfe331';ctx.beginPath();ctx.moveTo(105,610);ctx.lineTo(1095,610);ctx.stroke();
  ctx.fillStyle='#f6a8d4';ctx.font='700 18px Arial';ctx.fillText('TOP MATCHES',105,675);
  ctx.fillStyle='#dfe7f6';ctx.font='700 28px Arial';
  state.recs.slice(0,8).forEach((x,i)=>{ctx.fillText(String(i+1).padStart(2,'0')+'  '+x.card.id+'  '+x.card.name,105,735+i*65)});
  ctx.fillStyle='#8493b0';ctx.font='17px Arial';ctx.fillText('BLUNTCORE · generated locally · no data uploaded',105,1370);
  const a=document.createElement('a');a.download='intimacy-atlas-'+codeFor(s)+'.png';a.href=canvas.toDataURL('image/png');a.click();
});
