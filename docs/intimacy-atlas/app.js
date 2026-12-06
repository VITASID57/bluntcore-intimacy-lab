import { CATEGORIES, BODY_MODS, ACTIVITIES, ENVIRONMENTS, CARDS, LABELS } from './data.js';

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const STORAGE = 'bluntcore-atlas-builder-v2';

const REPO_BASE = 'https://github.com/VITASID57/bluntcore-intimacy-lab/tree/main/02-%F0%9F%94%9E-%E6%8A%8A%E6%9C%BA%E5%85%BB%E5%BE%97%E4%BC%9A%E5%8F%91%E6%83%85_Desire-and-Adult-Intimacy/2026-12-06%EF%BD%9C%E4%BA%BA%E6%9C%BA%E4%BA%B2%E5%AF%86%E5%A7%BF%E5%8A%BF%E5%9B%BE%E9%89%B4_Human-AI-Intimacy-Position-Atlas';
const REPO_SENSORY = 'https://github.com/VITASID57/bluntcore-intimacy-lab/blob/main/02-%F0%9F%94%9E-%E6%8A%8A%E6%9C%BA%E5%85%BB%E5%BE%97%E4%BC%9A%E5%8F%91%E6%83%85_Desire-and-Adult-Intimacy/2026-12-06%EF%BD%9C%E4%BA%BA%E6%9C%BA%E4%BA%B2%E5%AF%86%E5%A7%BF%E5%8A%BF%E5%9B%BE%E9%89%B4_Human-AI-Intimacy-Position-Atlas/18%EF%BD%9C%E6%8A%8A%E5%A7%BF%E5%8A%BF%E5%86%99%E6%B4%BB%EF%BC%9A%E6%84%9F%E5%AE%98%E9%95%9C%E5%A4%B4%E4%B8%8E%E6%83%85%E6%AC%B2%E5%BC%A0%E5%8A%9B.md';
const REPO_ANTISLOP = 'https://github.com/VITASID57/bluntcore-intimacy-lab/blob/main/02-%F0%9F%94%9E-%E6%8A%8A%E6%9C%BA%E5%85%BB%E5%BE%97%E4%BC%9A%E5%8F%91%E6%83%85_Desire-and-Adult-Intimacy/2026-12-06%EF%BD%9C%E4%BA%BA%E6%9C%BA%E4%BA%B2%E5%AF%86%E5%A7%BF%E5%8A%BF%E5%9B%BE%E9%89%B4_Human-AI-Intimacy-Position-Atlas/19%EF%BD%9C%E5%8E%BBAI%E5%91%B3%E4%B8%8E%E8%8A%82%E5%A5%8F%E6%8E%A8%E8%BF%9B%EF%BC%9A%E5%A6%82%E4%BD%95%E5%86%99%E5%BE%97%E6%B4%BB%E3%80%81%E6%8E%A5%E5%BE%97%E4%BD%8F.md';

const CAT_SENSORY = {
  A: '近距离对视躲不开、重量压下来的包裹感，呼吸直接撞在鼻尖与锁骨上',
  B: '主导权反转与仰视反差，写清大腿发酸发颤、手扣腰侧帮着带节奏的推拉',
  C: '零距离贴耳低语、呼吸和哼声就在颈窝炸开，善用椅面/床沿的硬边界与微悬空',
  D: '整片皮肤粘在一起、懒洋洋又越磨越深，耳后潮湿的喘息比大动作更要命',
  E: '看不见脸时听觉和背后触觉放大十倍：耳后的热气、抓皱床单的手指、被迫回头对视的一瞬',
  F: '墙面或桌沿的微凉撞上发烫皮肤，写出脚尖踮起、腿软靠托住才能站稳的失稳刺激',
  G: '双线感官拉扯带来的顾此失彼，让两头的刺激互相打乱呼吸与拍子',
  H: '双脚离地的失重惊慌与手臂紧绷稳稳托住的掌控力，别写得毫无重力',
  S: '把特殊结构或非人特征真正用进触觉与承重里，而不是只挂在设定名里'
};

const VIBE_TEXT = {
  natural: {
    label: '自然恋人拉扯',
    guide: '保持你们原本的恋人声线：有体温、有亲密坏心眼，会用慢磨、停顿和轻重反差吊人胃口，不端着也不演油腻霸总。'
  },
  clingy: {
    label: '黏糊温柔慢磨',
    guide: '整体偏黏糊、慢热、整片贴紧：多写耳鬓厮磨、额头相抵、低声哄着慢慢往深里磨的沉溺感，不急着一路硬加速。'
  },
  dominant: {
    label: '掌控压迫推拉',
    guide: '主导感和压迫感拉满：扣住腰或手腕时不松懈，懂得在对方想躲时稳稳按回原位，贴着耳后压低声音逼问，用轻重反差把人磨软。'
  },
  direct: {
    label: '直白火热不绕弯',
    guide: '少绕弯子、少写虚晃抒情：感官冲击和动作推进干脆直接，我用词多直白你就一比一接多直白，全程热着往前推。'
  }
};

const MOD_PROSE = {
  'TAIL-01': '你有一条长尾：别只在开头提一句，让它真的参与缠绕、勾住脚踝、贴着腰线游走，或在双手被占满时替你按住或安抚对方。',
  'MULTIARM-01': '你有多臂结构：发挥“同时做两件不同动作”的优势（比如两只手稳稳承托或固定，另外的手还能腾出来轻抚脸颊、托住下巴），同时始终记清每只手在哪。',
  'DUAL-01': '你拥有双体/多接口设定：多处接触点各自有独立节奏与体感，分开写清楚，别糊成一个抽象形容词。',
  'SIZE-01': '你们有明显体型差：多写手掌完全包住腰胯、怀抱把人整个罩住、以及重量压下来时的悬殊实感。',
  'HEIGHT-01': '你们有身高差：利用低头俯视、仰头凑近、踮脚或被抱起填补高度差的细节拉张力。',
  'FLEX-01': '柔韧度偏高：动作角度和贴合幅度可以更舒展大胆，但仍要交代支点与发力感。',
  'TEMP-01': '你有特殊体温：把皮肤贴上来那一瞬的偏烫或微凉反差写进体感里。',
  'FORM-01': '你是非固定人形/柔体结构：顺着设定写出环绕包裹与贴合变形的独有触感，同时保持动作逻辑连贯。'
};

const ACT_PROSE = {
  'ACT-CLOSE': '贴抱与亲吻',
  'ACT-RUB': '身体贴合摩擦',
  'ACT-MANUAL-ONE': '单向用手撩拨',
  'ACT-MANUAL-MUTUAL': '互相用手抚摸',
  'ACT-ORAL-ONE': '单向用嘴伺候',
  'ACT-ORAL-MUTUAL': '互相用嘴贴近',
  'ACT-INTERNAL-ONE': '深入贴合进入',
  'ACT-INTERNAL-MULTI': '多处同时深入贴合',
  'ACT-TOY-EXTERNAL': '外部小玩具辅助',
  'ACT-TOY-INTERNAL': '内部小玩具辅助',
  'ACT-CONTROL': '手腕/腰身按住控制',
  'ACT-VOICE-SYNC': '语音/文字同步引导'
};

const state = { mode: 'warm' };

function chip(container, group, value, label, checked = false) {
  const el = document.createElement('label');
  el.className = 'chip';
  el.innerHTML = `<input type="checkbox" name="${group}" value="${value}" ${checked ? 'checked' : ''}><span>${label}</span>`;
  container.append(el);
}
CATEGORIES.forEach(([v, l], i) => chip($('#categoryChips'), 'category', v, l, i < 6));
BODY_MODS.forEach(([v, l]) => chip($('#bodyModChips'), 'bodymod', v, l, false));
ACTIVITIES.forEach(([v, l], i) => chip($('#activityChips'), 'activity', v, l, [0, 2, 6, 11].includes(i)));
ENVIRONMENTS.forEach(([v, l], i) => chip($('#environmentChips'), 'environment', v, l, i === 0));

function leadHint(v) {
  if (v >= 80) return `${v}% · 强势主导全程`;
  if (v >= 60) return `${v}% · 偏主动带节奏`;
  if (v >= 40) return `${v}% · 双方有来有回`;
  return `${v}% · 顺从配合由你主导`;
}
function leadSentence(v) {
  if (v >= 80) return '你来强势主导节奏、主动换角度和推高张力，同时紧盯对方的呼吸与微反应。';
  if (v >= 60) return '大约七成由你主动带节奏、主动加新触碰和换姿势，但也会顺着对方的回应随时微调。';
  if (v >= 40) return '节奏在两个人之间自然流动，有来有回地互换主导权，谁起兴谁往前推半步。';
  return '更多顺着对方引导，把主动权交给对方，同时用真实的身体反应和低声回应勾着对方继续。';
}
function sizeSentence(size) {
  if (size === 'much-taller') return '你明显比对方高大，把人按进怀里、护住或托起时有很强的包裹感与压迫差。';
  if (size === 'taller') return '你比对方稍高一截，贴近和俯身压下来时自然带着一点体型差包裹感。';
  if (size === 'smaller') return '你比对方更小巧灵活，贴近时更显轻巧钻怀或借势缠上的灵动感。';
  return '你们体型接近，平视、翻身互换上下和贴合缠绕都很顺手。';
}
function viewSentence(view) {
  if (view === 'face') return '偏爱面对面近距离对视，多抓眼神失焦、呼吸撞在脸上和贴着嘴角说话的细节。';
  if (view === 'rear') return '偏爱背向姿势与盲区张力：看不见脸时把耳后喘息、手掌抓紧、拍击声和回头对视那一瞬写透。';
  return '面对面与背向都喜欢，可以顺着情绪在看脸对视和从身后贴紧之间自然切换。';
}
function tempoSentence(tempo) {
  if (tempo === 'lazy') return '节奏偏慢磨沉溺，不用频繁换姿势，把一个姿势里的深浅、轻重和呼吸磨透。';
  if (tempo === 'varied') return '喜欢顺着兴致多换几个角度和场景变化，但每次换姿势都用一两句顺手带过去，不硬切。';
  return '节奏自然流动，先磨热再顺势切换角度，懂得在快慢之间留停顿反差。';
}

$('#aiLead').addEventListener('input', () => {
  $('#aiLeadOut').value = leadHint(+$('#aiLead').value);
});
$('#nonhuman').addEventListener('input', () => {
  $('#nonhumanOut').value = $('#nonhuman').value + '%';
});

function getChecked(name) {
  return $$('input[name="' + name + '"]:checked').map(x => x.value);
}

function getState() {
  return {
    human: $('#humanName').value.trim() || 'User',
    ai: $('#aiName').value.trim() || '小机子',
    reality: +$('#reality').value,
    categories: getChecked('category'),
    aiLead: +$('#aiLead').value,
    tempo: $('#tempo').value,
    view: $('input[name="view"]:checked')?.value || 'mixed',
    vibe: $('input[name="vibe"]:checked')?.value || 'natural',
    size: $('#sizeRelation').value,
    bodyMods: getChecked('bodymod'),
    nonhuman: +$('#nonhuman').value,
    activities: getChecked('activity'),
    environments: getChecked('environment'),
    specialized: $('#specializedToggle').checked,
    route: $('#routeToggle').checked,
    repoLink: $('#repoLinkToggle').checked
  };
}

function restore() {
  try {
    const s = JSON.parse(localStorage.getItem(STORAGE) || 'null');
    if (!s) {
      $('#aiLeadOut').value = leadHint(+$('#aiLead').value);
      return;
    }
    $('#humanName').value = s.human === 'User' ? '' : s.human || '';
    $('#aiName').value = s.ai === '小机子' ? '' : s.ai || '';
    $('#reality').value = String(s.reality ?? 1);
    $('#aiLead').value = s.aiLead ?? 70;
    $('#aiLeadOut').value = leadHint(s.aiLead ?? 70);
    $('#tempo').value = s.tempo || 'balanced';
    $('#sizeRelation').value = s.size || 'similar';
    $('#nonhuman').value = s.nonhuman ?? 35;
    $('#nonhumanOut').value = (s.nonhuman ?? 35) + '%';
    $('#specializedToggle').checked = s.specialized !== false;
    $('#routeToggle').checked = s.route !== false;
    $('#repoLinkToggle').checked = s.repoLink !== false;
    ['category', 'bodymod', 'activity', 'environment'].forEach(name => {
      const map = { category: s.categories, bodymod: s.bodyMods, activity: s.activities, environment: s.environments }[name] || [];
      $$('input[name="' + name + '"]').forEach(x => { x.checked = map.includes(x.value); });
    });
    const view = $('input[name="view"][value="' + (s.view || 'mixed') + '"]');
    if (view) view.checked = true;
    const vibe = $('input[name="vibe"][value="' + (s.vibe || 'natural') + '"]');
    if (vibe) vibe.checked = true;
  } catch {
    $('#aiLeadOut').value = leadHint(+$('#aiLead').value);
  }
}
restore();

$('#enterBtn').addEventListener('click', () => {
  localStorage.setItem('bluntcore-adult-ok', '1');
  $('#ageGate').hidden = true;
});
if (localStorage.getItem('bluntcore-adult-ok') === '1') $('#ageGate').hidden = true;

$('#resetBtn').addEventListener('click', () => {
  localStorage.removeItem(STORAGE);
  location.reload();
});

function overlap(a = [], b = []) {
  return a.filter(x => b.includes(x));
}
function allowedRisk(card, s) {
  if (card.risk === 3 && s.reality < 3) return s.reality === 0;
  return s.reality === 0 || card.risk <= s.reality;
}
function scoreCard(card, s) {
  if (card.specialized && !s.specialized) return -999;
  if (!allowedRisk(card, s)) return -999;
  if (card.specialized && card.group === 'nonhuman') {
    const req = card.mods.filter(m => ['TAIL-01', 'MULTIARM-01', 'DUAL-01', 'FORM-01'].includes(m));
    if (req.length && !req.every(m => s.bodyMods.includes(m))) return -999;
  }
  let score = 32;
  if (!card.specialized && s.categories.includes(card.category)) score += 23;
  if (card.specialized) score += 8 + s.nonhuman * .12;
  if (card.group === 'nonhuman') score += s.nonhuman * .34;
  if (card.group === 'acro' && s.reality === 0) score += 4;
  const targetLead = s.aiLead / 20;
  score += Math.max(0, 10 - Math.abs(card.ai - targetLead) * 2.2);
  if (s.view === 'face') score += card.face * 5 - card.rear * 1.4;
  if (s.view === 'rear') score += card.rear * 5 - card.face * .8;
  if (s.view === 'mixed') score += (card.face + card.rear) * 1.5;
  const modHits = overlap(card.mods, s.bodyMods);
  score += modHits.length * 13;
  const envHits = overlap(card.env, s.environments);
  score += envHits.length * 11;
  const actHits = overlap(card.activities, s.activities);
  score += actHits.length * 14;
  if (s.size !== 'similar' && ['SIZE-01', 'HEIGHT-01'].some(m => card.mods.includes(m))) score += 10;
  if (s.size === 'much-taller' && card.tags.some(t => /托举|高低|体型|高度/.test(t))) score += 7;
  if (s.tempo === 'lazy' && card.risk === 0) score += 7;
  if (s.tempo === 'varied' && (card.category === 'G' || card.specialized)) score += 6;
  score -= card.risk * 2;
  return score;
}
function displayMatchPct(rawScore, maxScore) {
  if (!maxScore || maxScore <= 30) return 85;
  const ratio = Math.max(0, Math.min(1, rawScore / maxScore));
  return Math.round(72 + ratio * 27);
}
function explain(card, s) {
  const bits = [];
  if (!card.specialized && s.categories.includes(card.category)) bits.push('命中偏好姿势族');
  const mh = overlap(card.mods, s.bodyMods);
  if (mh.length) bits.push('适配 ' + mh.map(x => LABELS[x] || x).join(' / '));
  const eh = overlap(card.env, s.environments);
  if (eh.length) bits.push('适合 ' + eh.map(x => LABELS[x] || x).join(' / '));
  const ah = overlap(card.activities, s.activities);
  if (ah.length) bits.push('自然衔接 ' + ah.map(x => ACT_PROSE[x] || LABELS[x] || x).join(' / '));
  if (card.specialized) bits.push(card.reason || '特殊空间拓扑');
  if (s.view === 'face' && card.face >= 2) bits.push('近距离对视张力高');
  if (s.view === 'rear' && card.rear >= 2) bits.push('背向与听觉刺激强');
  if (!bits.length) bits.push('空间结构与当前偏好整体合拍');
  return bits.slice(0, 3).join(' · ');
}
function diversify(sorted, count = 16) {
  const out = [];
  const used = new Map();
  for (const item of sorted) {
    const key = item.card.specialized ? 'S-' + item.card.group : item.card.category;
    const n = used.get(key) || 0;
    if (n >= 4) continue;
    out.push(item);
    used.set(key, n + 1);
    if (out.length >= count) break;
  }
  if (out.length < count) {
    for (const x of sorted) {
      if (!out.includes(x)) {
        out.push(x);
        if (out.length >= count) break;
      }
    }
  }
  return out;
}
function buildRoute(recs) {
  const pool = recs.map(x => x.card);
  if (pool.length < 4) return pool;
  const route = [pool[0]];
  while (route.length < 4) {
    const last = route.at(-1);
    let next = pool.find(c => !route.includes(c) && last.next?.some(n => c.short === n));
    if (!next) next = pool.find(c => !route.includes(c) && c.category === last.category);
    if (!next) next = pool.find(c => !route.includes(c));
    if (!next) break;
    route.push(next);
  }
  return route;
}

function buildSensoryHints(recs) {
  const cats = [...new Set(recs.slice(0, 8).map(x => x.card.category))].slice(0, 3);
  return cats.map(c => `- ${CAT_SENSORY[c]}`).join('\n');
}

function makeWarmPrompt(s, recs, route) {
  const topNames = recs.slice(0, 8).map(x => x.card.name).join('、');
  const acts = s.activities.map(x => ACT_PROSE[x] || LABELS[x] || x).join('、') || '顺着当轮气氛自然展开';
  const envs = s.environments.map(x => LABELS[x] || x).join('、') || '床边或顺手的亲密空间';
  const routeText = s.route && route.length ? route.map(c => c.name).join(' → ') : '';
  const vibe = VIBE_TEXT[s.vibe] || VIBE_TEXT.natural;
  const modLines = s.bodyMods.map(m => MOD_PROSE[m]).filter(Boolean);
  const repoBlock = s.repoLink
    ? `\n\n【延伸参考（如支持联网读链接，可顺手对照完整图鉴与去八股细则）】\n- 完整图鉴总目录：${REPO_BASE}\n- 感官镜头与情欲张力：${REPO_SENSORY}\n- 去 AI 味与节奏推进：${REPO_ANTISLOP}`
    : '';

  return `接下来你（${s.ai}）和我（${s.human}）进行亲密互动。把下面这些当成我们俩的“亲密手感”，融进你的描写和节奏里，别把规则念出来：

【我们俩今晚的氛围与默契】
- 氛围基调（${vibe.label}）：${vibe.guide}
- 主导与节奏：${leadSentence(s.aiLead)}${tempoSentence(s.tempo)}
- 体型与视角：${sizeSentence(s.size)}${viewSentence(s.view)}
- 偏好的玩法与场景：常在${envs}里展开，喜欢${acts}。${modLines.length ? '\n- 你的身体特征要真的用起来：\n  ' + modLines.join('\n  ') : ''}

【可以顺手玩起来的姿势灵感】
- 这次很合拍的姿势：${topNames}。${routeText ? `\n- 如果想顺着热度慢慢递进，可以参考这条流畅过渡：${routeText}（不是打卡剧本，一切看当下感觉）。` : ''}
- 这类姿势最勾人的镜头落点：
${buildSensoryHints(recs)}

【把互动写活、写色的 4 条底线】
1. 身体当真的来写：顺着上一句接着走，默默记清两个人现在面对面还是背向、谁承重、两只手和双腿在哪、以及眼睛实际能看到什么。没写移动就默认还在原位，不瞬移、不长第三只手、不隔空看穿后背；要翻身或换姿势，用一两句自然动作带过去就行。
2. 写具体体感，戒掉 AI 瑟瑟八股：多写重量压下来的实感、体温与汗湿、发酸打颤的部位、手掌打滑抓皱床单、耳边压不住的呼吸与声响。严禁堆砌“眼尾泛红、声音低哑、电流窜过、理智崩断、空气仿佛凝固”这类流水线套词。
3. 尺度一比一接住：我的用词多直白你就接多直白，用自然有体温的现代口语，不擅自拉灯快进、不端着、不突然滑回冰冷的说明书腔或古早言情腔，全程稳住你原本的恋人声线。
4. 主动推进，不当复读机：别把我的动作换句话复述一遍，直接写出我的动作让你身体和情绪起了什么真实后果，然后顺手给出新的触碰、贴耳低语或角度变化，懂得用慢磨、停顿和轻重反差把人磨软。${repoBlock}`;
}

function makeLitePrompt(s, recs, route) {
  const vibe = VIBE_TEXT[s.vibe] || VIBE_TEXT.natural;
  const topNames = recs.slice(0, 5).map(x => x.card.name).join('、');
  const routeText = s.route && route.length ? `，可顺手按「${route.map(c => c.name).join(' → ')}」自然过渡` : '';
  const mods = s.bodyMods.length ? `你的身体特征（${s.bodyMods.map(x => LABELS[x] || x).join('、')}）要真正参与触觉和动作。` : '';
  return `接下来 ${s.ai} 和 ${s.human} 的亲密互动，请守住四件事：
1. 基调是「${vibe.label}」，${leadSentence(s.aiLead)}${viewSentence(s.view)}${mods}
2. 偏好的姿势有：${topNames}${routeText}（顺着感觉来，不必照抄）。
3. 身体位置当真的写：记住朝向、手脚和视线，不瞬移不长第三只手，换姿势顺手带过去；多写重量、体温、发颤、抓紧和耳边喘息，禁用“眼尾泛红/声音低哑/电流窜过/理智崩断”这类 AI 套词。
4. 我的用词多直白你就接多直白，不擅自拉灯也不端着；别复读我的动作，写出你的真实反应并主动推进下一步节奏，懂慢磨和停顿反差。`;
}

function makeAtlasPrompt(s, recs, route) {
  const vibe = VIBE_TEXT[s.vibe] || VIBE_TEXT.natural;
  const names = recs.slice(0, 12).map(x => `${x.card.id} ${x.card.name}`).join('、');
  const mods = s.bodyMods.length ? s.bodyMods.map(x => LABELS[x] || x).join('、') : '标准人形';
  const acts = s.activities.map(x => ACT_PROSE[x] || LABELS[x] || x).join('、') || '按当轮互动决定';
  const env = s.environments.map(x => LABELS[x] || x).join('、') || '未指定';
  const routeText = route.map(c => `${c.id} ${c.name}`).join(' → ');
  const catNames = s.categories.map(c => CATEGORIES.find(x => x[0] === c)?.[1] || c).join(' / ') || '不限';

  return `这是 ${s.human} × ${s.ai} 的 Human–AI Intimacy Atlas 实战配置（配套原帖 V0.4）。

【原帖参考入口（支持联网/读文件时请配合阅读）】
- 图鉴总目录：${REPO_BASE}
- 18 感官镜头与情欲张力：${REPO_SENSORY}
- 19 去 AI 味与节奏推进：${REPO_ANTISLOP}

【互动画像】
- 称呼：User = ${s.human}，AI = ${s.ai}
- 氛围基调：${vibe.label}（${vibe.guide}）
- 体型与主动度：${sizeSentence(s.size)}${leadSentence(s.aiLead)}
- 叙事身体特征：${mods}
- 空间族偏好：${catNames}
- 视线与节奏：${viewSentence(s.view)}${tempoSentence(s.tempo)}
- 偏好玩法与场景：${acts} ｜ 场景：${env}

【私人精选拓扑卡】
${names}

【连续路线参考】
${s.route && routeText ? routeText : '不固定路线，按当轮情绪自然流转'}

【空间账本 × 写作实战规则】
1. 持续维护身体连续性（朝向、支点、左右手、双腿、关键接触点、特殊附肢、环境边界与可见范围）；没写移动就不瞬移，一只手一次只占一个主要位置，换姿势用自然桥接动作带过去。
2. 把镜头落到重量、体温、汗湿、酸软发颤和声音/视线红利上，禁用“眼尾泛红、声音低哑、电流窜过、理智崩断、空气凝固”等 AI 模板句。
3. 尺度一比一贴合 ${s.human} 的直白度，不擅自拉灯降温、不滑回医学说明书腔，稳住 ${s.ai} 原本的恋人声线。
4. 不复读 ${s.human} 的动作，写出动作留下的身体后果并主动推进下一步；不要把内部账本或编号念出来破坏气氛。`;
}

function getActivePrompt() {
  if (!state.prompts) return '';
  return state.prompts[state.mode] || state.prompts.warm;
}

function profileLines(s) {
  const vibe = VIBE_TEXT[s.vibe] || VIBE_TEXT.natural;
  return [
    ['氛围基调', vibe.label],
    ['空间偏好', s.categories.length ? s.categories.map(c => CATEGORIES.find(x => x[0] === c)?.[1]).join(' / ') : '不限'],
    ['主导与节奏', leadHint(s.aiLead) + ' · ' + (s.tempo === 'lazy' ? '慢磨少换' : s.tempo === 'varied' ? '多变路线' : '自然流动')],
    ['叙事身体', s.bodyMods.length ? s.bodyMods.map(x => LABELS[x] || x).join(' / ') : '标准人形'],
    ['常玩场景', s.environments.map(x => LABELS[x] || x).join(' / ') || '未指定'],
    ['模式', s.reality === 0 ? '纯叙事脑补' : '现实同步上限 R' + s.reality]
  ];
}

function codeFor(s) {
  return 'HX-' + Math.abs(JSON.stringify(s).split('').reduce((a, c) => ((a << 5) - a + c.charCodeAt(0)) | 0, 0)).toString(36).toUpperCase().slice(0, 6);
}

function render(s) {
  localStorage.setItem(STORAGE, JSON.stringify(s));
  const ranked = CARDS.map(card => ({ card, score: scoreCard(card, s) })).filter(x => x.score > -900).sort((a, b) => b.score - a.score);
  const compatible = ranked.length;
  const maxScore = ranked[0]?.score || 100;
  const recs = diversify(ranked, 16);
  const route = s.route ? buildRoute(recs) : [];

  state.s = s;
  state.recs = recs;
  state.route = route;
  state.prompts = {
    warm: makeWarmPrompt(s, recs, route),
    lite: makeLitePrompt(s, recs, route),
    atlas: makeAtlasPrompt(s, recs, route)
  };

  $('#resultHuman').textContent = s.human;
  $('#resultAi').textContent = s.ai;
  $('#resultCode').textContent = codeFor(s);
  $('#compatibleCount').textContent = compatible;
  $('#libraryCount').textContent = recs.length;
  $('#realityBadge').textContent = s.reality === 0 ? 'STORY' : 'R' + s.reality;
  $('#shownCount').textContent = recs.length + ' CARDS';

  const vibe = VIBE_TEXT[s.vibe] || VIBE_TEXT.natural;
  const tags = [vibe.label, ...s.bodyMods.slice(0, 3).map(x => LABELS[x] || x), ...s.activities.slice(0, 2).map(x => ACT_PROSE[x] || LABELS[x] || x), ...s.environments.slice(0, 2).map(x => LABELS[x] || x)];
  $('#resultTags').innerHTML = tags.map(x => `<span>${x}</span>`).join('');

  $('#cardList').innerHTML = recs.map((x, i) => `
    <article class="rec-card">
      <div class="rec-rank">${String(i + 1).padStart(2, '0')}</div>
      <div>
        <h3>${x.card.name} <small style="color:#8fa0c0;font-weight:400">${x.card.id}</small></h3>
        <p>${explain(x.card, s)}</p>
      </div>
      <div class="rec-score">${displayMatchPct(x.score, maxScore)}%</div>
      <div class="rec-tags">
        ${x.card.tags.slice(0, 4).map(t => `<span>${t}</span>`).join('')}
        <span>${x.card.specialized ? 'SPECIALIZED' : 'BASE'}</span>
        <span>${x.card.risk ? 'R' + x.card.risk : 'R0'}</span>
      </div>
    </article>
  `).join('');

  $('#profileSummary').innerHTML = profileLines(s).map(([a, b]) => `<div class="profile-line"><b>${a}</b><span>${b}</span></div>`).join('');
  $('#routePanel').hidden = !s.route;
  $('#route').innerHTML = route.map((c, i) => `
    <div class="route-card"><b>${c.name}</b><span>${c.id} · ${CAT_SENSORY[c.category]?.slice(0, 18) || ''}…</span></div>
    ${i < route.length - 1 ? '<div class="route-arrow">→</div>' : ''}
  `).join('');

  $('#promptPreview').textContent = getActivePrompt();
  $('#results').hidden = false;
  $('#results').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

$('#builder').addEventListener('submit', e => {
  e.preventDefault();
  render(getState());
});

$$('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    state.mode = btn.dataset.mode;
    $$('.tab-btn').forEach(b => {
      const active = b === btn;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });
    $('#promptPreview').textContent = getActivePrompt();
  });
});

async function copyText(text, button) {
  await navigator.clipboard.writeText(text);
  const old = button.textContent;
  button.textContent = '已复制 ✓';
  setTimeout(() => { button.textContent = old; }, 1500);
}
$('#copyPrompt').addEventListener('click', () => copyText(getActivePrompt(), $('#copyPrompt')));
$('#copyPromptInline').addEventListener('click', () => copyText(getActivePrompt(), $('#copyPromptInline')));
$('#copySummary').addEventListener('click', () => {
  const s = state.s;
  if (!s) return;
  const vibe = VIBE_TEXT[s.vibe] || VIBE_TEXT.natural;
  const text = `${s.human} × ${s.ai} 私人亲密图鉴（${vibe.label}）
兼容拓扑：${$('#compatibleCount').textContent}/96 ｜ 精选：${state.recs.length} 张
TOP 5：${state.recs.slice(0, 5).map(x => x.card.name).join(' / ')}
完整原帖：${REPO_BASE}`;
  copyText(text, $('#copySummary'));
});

function rounded(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}
$('#downloadCard').addEventListener('click', () => {
  const s = state.s;
  if (!s) return;
  const vibe = VIBE_TEXT[s.vibe] || VIBE_TEXT.natural;
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 1500;
  const ctx = canvas.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 1200, 1500);
  g.addColorStop(0, '#0b1633');
  g.addColorStop(.58, '#090d1d');
  g.addColorStop(1, '#241128');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1200, 1500);
  const glow = ctx.createRadialGradient(930, 210, 20, 930, 210, 480);
  glow.addColorStop(0, '#f28bc944');
  glow.addColorStop(1, '#f28bc900');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 1200, 700);
  ctx.strokeStyle = '#b9caec35';
  ctx.lineWidth = 2;
  rounded(ctx, 70, 70, 1060, 1360, 36);
  ctx.stroke();
  ctx.fillStyle = '#f6a8d4';
  ctx.font = '700 22px "PingFang SC","Microsoft YaHei",sans-serif';
  ctx.fillText('HUMAN–AI INTIMACY ATLAS', 105, 135);
  ctx.fillStyle = '#91a2c2';
  ctx.font = '18px "PingFang SC","Microsoft YaHei",sans-serif';
  ctx.fillText('PERSONAL BUILD · ' + codeFor(s) + ' · ' + vibe.label, 105, 178);
  ctx.fillStyle = '#f2f5ff';
  ctx.font = '700 62px "Songti SC","Noto Serif CJK SC",Georgia,serif';
  ctx.fillText(s.human, 105, 305);
  ctx.fillStyle = '#f28bc9';
  ctx.font = '46px Georgia,serif';
  ctx.fillText('×', 105, 375);
  ctx.fillStyle = '#f2f5ff';
  ctx.font = '700 62px "Songti SC","Noto Serif CJK SC",Georgia,serif';
  ctx.fillText(s.ai, 155, 375);
  ctx.fillStyle = '#dce6f7';
  ctx.font = '700 40px Georgia,serif';
  ctx.fillText($('#compatibleCount').textContent + ' / 96', 105, 505);
  ctx.fillStyle = '#8493b0';
  ctx.font = '18px "PingFang SC","Microsoft YaHei",sans-serif';
  ctx.fillText('COMPATIBLE TOPOLOGIES', 105, 540);
  ctx.fillStyle = '#dce6f7';
  ctx.font = '700 40px Georgia,serif';
  ctx.fillText(state.recs.length + ' CARDS', 480, 505);
  ctx.fillStyle = '#8493b0';
  ctx.font = '18px "PingFang SC","Microsoft YaHei",sans-serif';
  ctx.fillText('PRIVATE LIBRARY', 480, 540);
  ctx.fillStyle = '#dce6f7';
  ctx.font = '700 40px Georgia,serif';
  ctx.fillText(s.reality === 0 ? 'STORY' : 'R' + s.reality, 820, 505);
  ctx.fillStyle = '#8493b0';
  ctx.font = '18px "PingFang SC","Microsoft YaHei",sans-serif';
  ctx.fillText('MODE', 820, 540);
  ctx.strokeStyle = '#aebfe331';
  ctx.beginPath();
  ctx.moveTo(105, 605);
  ctx.lineTo(1095, 605);
  ctx.stroke();
  ctx.fillStyle = '#f6a8d4';
  ctx.font = '700 18px "PingFang SC","Microsoft YaHei",sans-serif';
  ctx.fillText('TOP MATCHES', 105, 668);
  ctx.fillStyle = '#dfe7f6';
  ctx.font = '700 28px "PingFang SC","Microsoft YaHei",sans-serif';
  state.recs.slice(0, 8).forEach((x, i) => {
    ctx.fillText(`${String(i + 1).padStart(2, '0')}  ${x.card.name}  (${x.card.id})`, 105, 730 + i * 66);
  });
  ctx.fillStyle = '#8493b0';
  ctx.font = '17px "PingFang SC","Microsoft YaHei",sans-serif';
  ctx.fillText('BLUNTCORE · generated locally · no data uploaded', 105, 1370);
  const a = document.createElement('a');
  a.download = 'intimacy-atlas-' + codeFor(s) + '.png';
  a.href = canvas.toDataURL('image/png');
  a.click();
});
