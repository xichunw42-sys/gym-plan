/* ================= 训练数据 ================= */
const DAYS = [
  {
    id:'mon', wd:1, label:'周一', title:'胸主导 + 腹', no:'上肢 A', duration:'约 90 分钟',
    note:'本周最重要的一天。卧推是唯一的 5 组动作，把它练到力竭前留 1 次。',
    exercises:[
      {n:'杠铃卧推', s:'5 组 × 5–6 次', v:'https://www.iesdouyin.com/share/video/7508340036779478308',
       t:['躺下后<b>肩胛后收下沉</b>，胸口自然顶起，腰下留一掌空隙。','握距略宽于肩，杠铃落在<b>乳头连线</b>附近。','双脚踩实、臀不离凳，用腿驱动把力传上来。','下放 2 秒有控制，推起时肘不锁死；手腕中立，压在掌根。']},
      {n:'上斜哑铃卧推', s:'4 组 × 8–10 次', v:'https://www.iesdouyin.com/share/video/7686888075494347697',
       t:['凳面角度 <b>30–45 度</b>，太高就变成推肩了。','哑铃下落至胸上侧两边，肘约 45 度，不要完全外张。','上推想「把两只哑铃挤到一起」，顶端挤紧上胸。','腰贴住凳子，别为了重量起桥。']},
      {n:'双杠臂屈伸 / 器械推胸', s:'3 组 × 8–10 次', v:'https://www.iesdouyin.com/share/video/7119698640813231400',
       t:['身体<b>前倾、腿向后摆</b>，重心放在胸而不是三头。','肘向两侧打开做「内收夹胸」，不是直上直下弯肘。','下降到大臂接近水平即可，肩不舒服就减小幅度。','肩膀有旧伤直接换成器械推胸。']},
      {n:'绳索夹胸', s:'3 组 × 12–15 次', v:'https://www.iesdouyin.com/share/video/7530935656064224531',
       t:['滑轮调到<b>与面部同高</b>，向前站半步、微屈髋。','肘保持固定微屈，全程角度不变。','想「两个手肘互相靠近」，不是用手去拉。','顶端停 1 秒挤压，回放要慢。']},
      {n:'坐姿绳索划船', s:'3 组 × 8–10 次', v:'https://www.iesdouyin.com/share/video/7646884329734036954',
       t:['<b>半握</b>放松小臂，避免小臂先力竭。','先沉肩，再让肘贴着身体把重量拉过来。','拉到肚脐位置，顶端肩胛后缩夹紧 1 秒。','回放让背完全展开，别用腰后仰借力。']},
      {n:'哑铃侧平举', s:'3 组 × 15 次', v:'https://www.iesdouyin.com/share/video/7693116176285799546',
       t:['身体略前倾，哑铃从大腿斜前方出发。','<b>肘带动</b>，想象「往远处倒水」，不是向上抬。','抬到与肩同高就停，耸肩说明重量太大。','宁轻勿重，节奏慢。']},
      {n:'负重卷腹', s:'3 组 × 12 次', v:'https://www.iesdouyin.com/share/video/7674844489350155891',
       t:['抱杠铃片在胸前，或双臂伸直举过头顶。','先收下巴，<b>只卷起上背</b>，不是整个上身坐起来。','吐气发力，感受腹部两端靠近。','回落慢，别用惯性甩。']},
      {n:'悬垂举腿', s:'3 组 × 10 次', v:'https://www.iesdouyin.com/share/video/7670391731384916390',
       t:['悬挂先<b>沉肩</b>，身体不要前后摆。','关键在骨盆后倾——把尾骨往肚子方向卷。','膝盖弯着做也算数，先求控制再加伸直。','下落慢，2 秒以上。']}
    ],
    cardio:'训练后 <b>坡度快走 20 分钟</b>，心率约 130–145，能说话但略喘。'
  },
  {
    id:'tue', wd:2, label:'周二', title:'腿 + 下背', no:'下肢', duration:'约 75 分钟',
    note:'最累的一天。深蹲放在状态最好的时候做，做完腿举之后别再拼大重量。',
    exercises:[
      {n:'杠铃深蹲', s:'4 组 × 6 次', v:'https://www.iesdouyin.com/share/video/7639102910932542857',
       t:['双脚与肩同宽，脚尖外开约 30 度。','握距收窄，肘收在杠铃正下方，上背收紧。','吸气屏住下蹲，<b>膝盖始终跟脚尖同向</b>，不要内扣。','蹲到大腿平行或略低，起身别塌腰、别先抬臀。']},
      {n:'罗马尼亚硬拉', s:'3 组 × 8–10 次', v:'https://www.iesdouyin.com/share/video/7671852814386030521',
       t:['膝微屈后固定，靠<b>髋往后推</b>把重量送下去。','杠铃贴着腿走，离身体越远越伤腰。','下到小腿中上部、大腿后侧拉紧就起，不必触地。','背全程打直，出现弓背立刻减重量。']},
      {n:'腿举', s:'3 组 × 10–12 次', v:'https://www.iesdouyin.com/share/video/7038163949115821352',
       t:['脚踩踏板中下部，与髋同宽。','腰和臀<b>贴紧靠垫</b>，别让骨盆翻起来。','下放到膝约 90 度，蹬起时膝微曲、不锁死。','不要用手推膝盖。']},
      {n:'坐姿腿弯举', s:'3 组 × 12 次', v:'https://www.iesdouyin.com/share/video/7523550483714919718',
       t:['滚轮对准脚踝，压腿板卡住大腿。','收到 90 度以上，再慢慢放回去。','只让小腿动，臀部不要抬离座椅。','离心 2–3 秒，腿后侧才有感觉。']},
      {n:'山羊挺身', s:'3 组 × 12–15 次', v:'https://www.iesdouyin.com/share/video/7377973346551532840',
       t:['器械高度调到髋部略高于垫子上缘。','以髋为轴下放，<b>背保持中立不弓</b>。','起到身体成一条直线就停，不要过度后仰。','腰有刺痛感立即停止，别硬撑。']},
      {n:'站姿提踵', s:'4 组 × 12–15 次', v:'https://www.iesdouyin.com/share/video/7669597728967601329',
       t:['前脚掌踩在踏板边缘，脚跟悬空。','下放到最低充分拉长，再顶到最高点。','顶端停 1 秒，不要弹跳借力。','重量大时躯干别前后晃。']}
    ],
    cardio:'训练后 <b>慢走 15 分钟</b>，帮助放松，别再做高强度有氧。'
  },
  {
    id:'wed', wd:3, label:'周三', title:'主动恢复', no:'休息', duration:'30 分钟',
    note:'今天不碰铁。碳水降到 190g，蛋白照样 160g。睡够 7–8 小时，比多练一天更有用。',
    exercises:[
      {n:'快走或椭圆机', s:'30 分钟 · 轻松', v:'',
       t:['强度控制在「能正常聊天」，心率 110–125。','重点是促进循环、缓解酸痛，不是消耗。','走完做 10 分钟拉伸：胸、背、髋、腿后侧。','状态差就完全休息，取消今天的有氧。']}
    ],
    cardio:'可选。<b>不想动就躺着</b>，恢复也是训练的一部分。'
  },
  {
    id:'thu', wd:4, label:'周四', title:'胸肩 + 腹', no:'上肢 B', duration:'约 85 分钟',
    note:'第二次练胸，重点换成上斜角度和器械，避开周一的疲劳。',
    exercises:[
      {n:'上斜杠铃卧推', s:'4 组 × 6–8 次', v:'https://www.iesdouyin.com/share/video/7629551934864739634',
       t:['握距约肩宽 1.5 倍，掌根偏虎口全握。','杠铃落在<b>锁骨下方一拳</b>的位置，不是胸前。','小臂垂直地面，肩胛后收下沉。','肘约 60 度外展，别完全打开成 90 度。']},
      {n:'器械推胸', s:'3 组 × 10–12 次', v:'https://www.iesdouyin.com/share/video/7034437698651753768',
       t:['座椅调到<b>把手与乳头同高</b>。','背贴靠垫，肩胛后收下沉再推。','推到肘微曲，顶端挤一下胸。','回放慢，别让配重砸回来。']},
      {n:'站姿杠铃推举', s:'3 组 × 8 次', v:'https://www.iesdouyin.com/share/video/7686155222939453093',
       t:['杠铃放在锁骨前，握距略宽于肩。','先<b>沉肩、收紧核心、夹臀</b>。','杠铃贴着脸走直线向上，头略后让。','别后仰，后仰就变成上斜卧推了。']},
      {n:'高位下拉', s:'3 组 × 10–12 次', v:'https://www.iesdouyin.com/share/video/7641312798798431986',
       t:['握距略宽于肩，半握。','先沉肩，再让<b>肘向下向内收</b>。','小臂只当钩子，别主动发力。','拉到上胸，回放让背完全拉长。']},
      {n:'哑铃侧平举', s:'3 组 × 15 次', v:'https://www.iesdouyin.com/share/video/7693116176285799546',
       t:['同周一：肘带动，抬到肩高即停。','如果斜方肌先酸，减重量、身体再前倾一点。','最后 3 次可以借一点力，保证总量。','组间休息 45–60 秒。']},
      {n:'绳索下压', s:'3 组 × 12 次', v:'https://www.iesdouyin.com/share/video/7466971487098899769',
       t:['身体前倾约 10 度，大臂夹紧身体不动。','肘固定，只有小臂在动。','底端做一点外旋，三头收得更紧。','别耸肩、别用体重往下压。']},
      {n:'绳索卷腹', s:'3 组 × 15 次', v:'https://www.iesdouyin.com/share/video/7590731932695115761',
       t:['跪姿，绳索放颈后，手肘夹住耳朵。','把<b>脊柱弓起来卷</b>，像用额头找地面。','靠腹部收缩带动，不是用手拉。','回放把腹肌充分拉长。']},
      {n:'平板支撑', s:'3 组 × 45 秒', v:'https://www.iesdouyin.com/share/video/7706163559658474803',
       t:['肘在肩正下方，手指张开压地。','肋骨下沉、臀夹紧，骨盆略后倾。','背像桥一样微拱，别塌腰。','呼吸不要憋，动作变形就结束这一组。']}
    ],
    cardio:'训练后 <b>坡度快走 20 分钟</b>。'
  },
  {
    id:'fri', wd:5, label:'周五', title:'背手臂 + 腹', no:'上肢 C', duration:'约 70 分钟',
    note:'今天不做有氧，练完直接走。背和手臂的恢复直接影响周一的卧推。',
    exercises:[
      {n:'引体向上（可辅助）', s:'4 组 × 6–8 次', v:'https://www.iesdouyin.com/share/video/7561385330138713401',
       t:['握距略宽于肩，半握。','先<b>沉肩把身体「压」起来</b>，再屈臂拉。','拉到下巴过杠，别甩腿借力。','做不了就用辅助器械或弹力带，别硬凑次数。']},
      {n:'单臂哑铃划船', s:'3 组 × 10–12 次', v:'https://www.iesdouyin.com/share/video/7714935952511552744',
       t:['一手撑凳，背保持水平，不要塌腰。','哑铃拉向<b>肚脐方向</b>，肘贴身体。','顶端停一下再放。','不要转体借力。']},
      {n:'面拉', s:'3 组 × 15 次', v:'https://www.iesdouyin.com/share/video/7692822894996360484',
       t:['绳索调到<b>面部高度</b>，双手对握绳头。','肘先向后拉，大臂与地面平行。','拉到头两侧做外旋，虎口朝下。','重量小、次数多，全程别耸肩。']},
      {n:'哑铃弯举', s:'3 组 × 12 次', v:'https://www.iesdouyin.com/share/video/7599682851135141696',
       t:['站直收紧核心，身体别后仰。','肘固定在身体两侧。','上弯时小臂外旋，顶端挤一下。','下放 2–3 秒，别直接松掉。']},
      {n:'绳索下压', s:'3 组 × 12 次', v:'https://www.iesdouyin.com/share/video/7466971487098899769',
       t:['同周四，重在控制不重在重量。','大臂全程夹紧，肘不乱晃。','底端停 1 秒再回。','如果三头已经很酸，减到 2 组。']},
      {n:'健腹轮', s:'3 组 × 10 次', v:'https://www.iesdouyin.com/share/video/7233347702833171769',
       t:['跪姿，<b>含胸弓背</b>，腹肌预先收紧。','只推出自己能控制的最远距离。','靠腹部把身体拉回来，不是用手臂。','腰一塌就是超出能力了，缩短幅度。']},
      {n:'Pallof 抗旋转推', s:'3 组 × 12 次 / 侧', v:'https://www.iesdouyin.com/share/video/7612982754258557105',
       t:['侧对绳索，双手把绳头抱在胸前。','核心收紧，双手向前推直。','<b>身体不被拉转</b>，骨盆和胸廓始终朝前。','推出停 1–2 秒再收回，做完换边。']}
    ],
    cardio:'不做有氧。想动的话只散步 15 分钟。'
  },
  {
    id:'sat', wd:6, label:'周六', title:'有氧日', no:'恢复', duration:'40 分钟',
    note:'纯有氧，不碰力量。今天的目的只有一个：多消耗一点，同时不影响下周恢复。',
    exercises:[
      {n:'坡度快走 / 椭圆机 / 单车', s:'40 分钟 · 中低强度', v:'',
       t:['心率控制在 <b>130–145</b>，能说话但略喘。','不要跑到上气不接下气，那会拖垮恢复。','状态特别好时可以换成 15–20 分钟 HIIT。','HIIT 不要连续两周以上每周都做，容易累积疲劳。']}
    ],
    cardio:'<b>40 分钟低强度</b>为主，别把它练成第二次力量课。'
  },
  {
    id:'sun', wd:0, label:'周日', title:'完全休息', no:'休息', duration:'—',
    note:'不训练、不走长路。今天做两件事：备下周的餐，睡个好觉。',
    exercises:[
      {n:'备餐 + 恢复', s:'30 分钟', v:'',
       t:['一次煮好 3 天的鸡胸，分装冷藏。','称一次体重、量一次腰围，记录到手机里。','23:00 前上床睡觉。','下一周从周一重新开始。']}
    ],
    cardio:'没有有氧。<b>完全休息</b>是计划的一部分。'
  }
];

const DAY_MAP = {};
DAYS.forEach(d=>{
  DAY_MAP[d.id] = d;
  d.exercises.forEach(e=>{ e.key = d.id + '|' + e.n; });
});

/* ================= 存储 ================= */
const KEY = {
  day:'gym2_day_order', ex:'gym2_ex_order', open:'gym2_open',
  log:'gym2_log', cloud:'gym2_cloud'
};
function lsGet(k, def){ try{ const v = localStorage.getItem(k); return v ? JSON.parse(v) : def; }catch(e){ return def; } }
function lsSet(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); return true; }catch(e){ return false; } }

function pad(n){ return n < 10 ? '0' + n : '' + n; }
function dateStr(dt){ return dt.getFullYear() + '-' + pad(dt.getMonth()+1) + '-' + pad(dt.getDate()); }
function todayStr(){ return dateStr(new Date()); }
function parseDate(s){ const p = s.split('-'); return new Date(+p[0], +p[1]-1, +p[2]); }
const WD = ['周日','周一','周二','周三','周四','周五','周六'];
function prettyDate(s){ const d = parseDate(s); return (d.getMonth()+1) + '月' + d.getDate() + '日 ' + WD[d.getDay()]; }

const state = {
  dayOrder: null,
  exOrder: {},
  open: {},
  log: {},
  cloud: { token:'', gistId:'', enabled:false },
  date: todayStr(),
  editing: false
};

/* 初始化顺序 */
(function(){
  const ids = DAYS.map(d=>d.id);
  const saved = lsGet(KEY.day, null);
  if(Array.isArray(saved) && saved.length){
    const kept = saved.filter(id=>ids.includes(id));
    state.dayOrder = kept.concat(ids.filter(id=>!kept.includes(id)));
  } else state.dayOrder = ids.slice();

  const savedEx = lsGet(KEY.ex, {}) || {};
  DAYS.forEach(d=>{
    const all = d.exercises.map(e=>e.key);
    const s = Array.isArray(savedEx[d.id]) ? savedEx[d.id].filter(k=>all.includes(k)) : [];
    state.exOrder[d.id] = s.concat(all.filter(k=>!s.includes(k)));
  });
})();

state.open = lsGet(KEY.open, {}) || {};
state.log  = lsGet(KEY.log, {}) || {};
state.cloud = Object.assign({ token:'', gistId:'', enabled:false }, lsGet(KEY.cloud, {}) || {});

function saveAll(){
  lsSet(KEY.day, state.dayOrder);
  lsSet(KEY.ex, state.exOrder);
  lsSet(KEY.open, state.open);
  lsSet(KEY.log, state.log);
  scheduleCloudSync();
}

/* ================= 记录读写 ================= */
function dayLog(date){ return state.log[date] || {}; }
function getEntry(date, key){
  const d = state.log[date];
  return (d && d[key]) ? d[key] : { done:false, w:'', r:'' };
}
function setEntry(date, key, patch){
  if(!state.log[date]) state.log[date] = {};
  const cur = state.log[date][key] || {};
  const next = Object.assign({}, cur, patch);
  const empty = !next.done && (next.w === '' || next.w === undefined || next.w === null) && (next.r === '' || next.r === undefined || next.r === null);
  if(empty) delete state.log[date][key];
  else state.log[date][key] = next;
  if(Object.keys(state.log[date]).length === 0) delete state.log[date];
  lsSet(KEY.log, state.log);
  scheduleCloudSync();
}

/* ================= 渲染 ================= */
const tabsEl = document.getElementById('tabs');
const daysEl = document.getElementById('days');
const pdaysEl = document.getElementById('pdays');
const dateInput = document.getElementById('dateInput');
const todayNumEl = document.getElementById('todayNum');
const weekBar = document.getElementById('weekBar');
const statsBody = document.getElementById('statsBody');
const statsTip = document.getElementById('statsTip');

function orderEx(d){
  const o = state.exOrder[d.id];
  if(!o) return d.exercises.slice();
  return o.map(k=>d.exercises.find(e=>e.key===k)).filter(Boolean);
}

function countDone(date, d){
  const lg = dayLog(date);
  return d.exercises.filter(e=>lg[e.key] && lg[e.key].done).length;
}

/* 找某个动作在指定日期之前最近一次记录的重量 */
function lastWeight(key, before){
  const ds = Object.keys(state.log).filter(d=>d < before).sort();
  for(let i = ds.length - 1; i >= 0; i--){
    const e = state.log[ds[i]][key];
    if(e && e.w !== '' && e.w !== undefined && Number(e.w) > 0){
      return { w:Number(e.w), r:e.r, date:ds[i] };
    }
  }
  return null;
}
function hasDone(ds){
  return !!(state.log[ds] && Object.keys(state.log[ds]).some(k=>state.log[ds][k].done));
}

function renderTabs(){
  tabsEl.innerHTML = state.dayOrder.map(id=>{
    const d = DAY_MAP[id];
    return '<button data-target="' + d.id + '">' + d.label + '</button>';
  }).join('') + '<button data-target="diet">饮食</button>';
  bindTabs();
}

function renderTop(){
  const today = state.date;
  dateInput.value = today;

  // 今日完成数
  let todayCount = 0;
  const lg = dayLog(today);
  Object.keys(lg).forEach(k=>{ if(lg[k].done) todayCount++; });
  todayNumEl.textContent = todayCount + ' 个动作';

  // 本周（周一起）
  const d0 = parseDate(today);
  const dow = d0.getDay(); // 0=周日
  const mondayOffset = dow === 0 ? -6 : 1 - dow;
  const monday = new Date(d0.getFullYear(), d0.getMonth(), d0.getDate() + mondayOffset);
  let weekDone = 0, weekTotal = 0;
  for(let i=0; i<7; i++){
    const dt = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i);
    const ds = dateStr(dt);
    state.dayOrder.forEach(id=>{
      const day = DAY_MAP[id];
      weekTotal += day.exercises.length;
      weekDone += countDone(ds, day);
    });
  }
  weekBar.style.width = (weekTotal ? (weekDone/weekTotal*100).toFixed(1) : 0) + '%';

  pdaysEl.innerHTML = state.dayOrder.map(id=>{
    const day = DAY_MAP[id];
    const dn = countDone(today, day);
    const full = dn === day.exercises.length ? ' full' : '';
    return '<span class="pday' + full + '"><span>' + day.label + '</span><b>' + dn + '/' + day.exercises.length + '</b></span>';
  }).join('');
}

function renderDays(){
  const todayWd = new Date().getDay();
  daysEl.innerHTML = state.dayOrder.map(id=>{
    const d = DAY_MAP[id];
    const list = orderEx(d);
    const lg = dayLog(state.date);
    const dn = list.filter(e=>lg[e.key] && lg[e.key].done).length;
    const isToday = d.wd === todayWd;

    const exHTML = list.map((e, ei)=>{
      const ent = getEntry(state.date, e.key);
      const prev = lastWeight(e.key, state.date);
      const vid = e.v ? '<a class="vid" href="' + e.v + '" target="_blank" rel="noopener"><span class="play"></span><span>看动作视频</span></a>' : '';
      const pr = prev ? ' · 上次 ' + prev.w + 'kg' : '';
      return '' +
      '<details class="ex' + (ent.done ? ' done' : '') + '" data-key="' + e.key + '"' + (state.open[e.key] ? ' open' : '') + '>' +
        '<summary>' +
          '<span class="ex-name"><span class="n">' + e.n + '</span><span class="s">' + e.s + '</span></span>' +
          (ent.done ? '<span class="badge">已记录</span>' : '') +
          '<span class="movers">' +
            '<button data-mv="ex" data-day="' + d.id + '" data-key="' + e.key + '" data-dir="-1">▲</button>' +
            '<button data-mv="ex" data-day="' + d.id + '" data-key="' + e.key + '" data-dir="1">▼</button>' +
          '</span>' +
          '<span class="arrow"></span>' +
        '</summary>' +
        '<div class="ex-body">' +
          '<ul>' + e.t.map(x=>'<li>' + x + '</li>').join('') + '</ul>' +
          vid +
          '<div class="setrow">' +
            '<label class="ipt"><span>重量</span><input type="number" inputmode="decimal" step="0.5" min="0" placeholder="kg" data-w="' + e.key + '" value="' + (ent.w === undefined || ent.w === null ? '' : ent.w) + '"><span>kg</span></label>' +
            '<label class="ipt"><span>次数</span><input type="number" inputmode="numeric" step="1" min="0" placeholder="次" data-r="' + e.key + '" value="' + (ent.r === undefined || ent.r === null ? '' : ent.r) + '"><span>次</span></label>' +
          '</div>' +
          '<div class="check">' +
            '<input type="checkbox" id="c_' + ei + '_' + d.id + '" data-check="' + e.key + '"' + (ent.done ? ' checked' : '') + '>' +
            '<label for="c_' + ei + '_' + d.id + '">已完成（记在 ' + prettyDate(state.date) + '）' + pr + '</label>' +
          '</div>' +
        '</div>' +
      '</details>';
    }).join('');

    return '' +
    '<section class="day" id="' + d.id + '" style="padding:0 12px">' +
      '<div class="day-head">' +
        '<div class="t"><h2>' + d.label + ' · ' + d.title + '</h2>' +
          (isToday ? '<span class="today">今天</span>' : '') +
          '<span class="no">' + d.no + '</span></div>' +
        '<span class="movers">' +
          '<button data-mv="day" data-id="' + d.id + '" data-dir="-1">▲</button>' +
          '<button data-mv="day" data-id="' + d.id + '" data-dir="1">▼</button>' +
        '</span>' +
        '<span class="meta">' + dn + '/' + list.length + ' · ' + d.duration + '</span>' +
      '</div>' +
      '<p class="note">' + d.note + '</p>' +
      exHTML +
      '<div class="cardio">' + d.cardio + '　<span style="color:#8d97a6;font-size:10.5px">当天摄入 ' + (d.id==='mon'||d.id==='tue'||d.id==='thu'||d.id==='fri' ? '2100' : '1950') + ' kcal</span></div>' +
    '</section>';
  }).join('');
}

/* ---------- 统计 ---------- */
function collectLift(key){
  const pts = [];
  Object.keys(state.log).sort().forEach(dt=>{
    const e = state.log[dt][key];
    if(e && e.w !== '' && e.w !== undefined && Number(e.w) > 0){
      pts.push({ date: dt, w: Number(e.w), r: Number(e.r) || 0 });
    }
  });
  return pts;
}

function spark(pts){
  if(pts.length < 2) return '';
  const ws = pts.map(p=>p.w);
  const min = Math.min(...ws), max = Math.max(...ws);
  const W = 300, H = 52, pad2 = 6;
  const span = (max - min) || 1;
  const coords = pts.map((p, i)=>{
    const x = pad2 + (W - pad2*2) * (i / (pts.length - 1));
    const y = H - pad2 - (H - pad2*2) * ((p.w - min) / span);
    return x.toFixed(1) + ',' + y.toFixed(1);
  }).join(' ');
  const area = '0,' + H + ' ' + coords + ' ' + W + ',' + H;
  return '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none">' +
    '<polygon points="' + area + '" fill="rgba(76,201,240,.10)" stroke="none"></polygon>' +
    '<polyline points="' + coords + '" fill="none" stroke="#4cc9f0" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"></polyline>' +
  '</svg>';
}

function renderStats(){
  const dates = Object.keys(state.log).sort();
  // 有效训练日：至少完成 1 个动作
  const trainDays = dates.filter(dt=>Object.keys(state.log[dt]).some(k=>state.log[dt][k].done));

  // 连续天数（到今天为止，今天没练则从昨天算）
  let streak = 0;
  let cur = new Date();
  if(!hasDone(dateStr(cur))) cur = new Date(cur.getFullYear(), cur.getMonth(), cur.getDate() - 1);
  while(hasDone(dateStr(cur))){
    streak++;
    cur = new Date(cur.getFullYear(), cur.getMonth(), cur.getDate() - 1);
  }

  // 总容量
  let vol = 0, sets = 0;
  dates.forEach(dt=>{
    Object.keys(state.log[dt]).forEach(k=>{
      const e = state.log[dt][k];
      if(e.done && e.w && e.r){ vol += Number(e.w) * Number(e.r); sets++; }
    });
  });

  // 本月训练次数
  const nowM = todayStr().slice(0,7);
  const monthDays = trainDays.filter(dt=>dt.slice(0,7) === nowM).length;

  const nums =
    '<div class="num"><span class="k">累计训练</span><span class="v">' + trainDays.length + '<em>天</em></span></div>' +
    '<div class="num"><span class="k">连续打卡</span><span class="v">' + streak + '<em>天</em></span></div>' +
    '<div class="num"><span class="k">本月训练</span><span class="v">' + monthDays + '<em>次</em></span></div>' +
    '<div class="num"><span class="k">累计容量</span><span class="v">' + Math.round(vol).toLocaleString() + '<em>kg</em></span></div>';

  const lifts = [
    { key:'mon|杠铃卧推', name:'杠铃卧推' },
    { key:'tue|杠铃深蹲', name:'杠铃深蹲' },
    { key:'thu|上斜杠铃卧推', name:'上斜杠铃卧推' }
  ];

  let liftHTML = '<div style="font-size:11.5px;color:#8d97a6;margin:14px 0 8px">主力动作重量趋势</div>';
  let hasLift = false;
  lifts.forEach(l=>{
    const pts = collectLift(l.key);
    if(pts.length === 0) return;
    hasLift = true;
    const first = pts[0].w, last = pts[pts.length-1].w;
    const diff = last - first;
    const dTxt = (diff > 0 ? '+' : '') + diff.toFixed(1) + 'kg';
    const cls = diff < 0 ? ' down' : '';
    liftHTML += '<div class="lift">' +
      '<div class="lift-h"><span class="n">' + l.name + '</span>' +
      '<span class="d' + cls + '">' + last.toFixed(1) + 'kg · ' + dTxt + '</span></div>' +
      spark(pts) +
      '<div style="display:flex;justify-content:space-between;font-size:10px;color:#5d6674">' +
        '<span>' + pts[0].date.slice(5) + ' · ' + first.toFixed(1) + 'kg</span>' +
        '<span>' + pts.length + ' 次记录</span>' +
        '<span>' + pts[pts.length-1].date.slice(5) + '</span>' +
      '</div>' +
    '</div>';
  });
  if(!hasLift) liftHTML += '<div class="empty">还没有重量记录，今天练完在动作里填一下重量就会出现在这里</div>';

  statsBody.innerHTML = '<div class="nums">' + nums + '</div>' + liftHTML +
    '<div style="font-size:10.5px;color:#5d6674;margin-top:6px">容量 = 重量 × 次数 的累计，只统计已勾选且填了重量次数的动作</div>';

  statsTip.textContent = '累计 ' + trainDays.length + ' 次训练';
}

function renderAll(){
  renderTabs();
  renderTop();
  renderDays();
  renderStats();
}

function bindTabs(){
  tabsEl.querySelectorAll('button').forEach(b=>{
    b.addEventListener('click', ()=>{
      const el = document.getElementById(b.dataset.target);
      if(el) el.scrollIntoView({behavior:'smooth', block:'start'});
    });
  });
}

/* ================= 交互 ================= */
document.addEventListener('click', function(ev){
  const btn = ev.target.closest('[data-mv]');
  if(!btn) return;
  ev.preventDefault(); ev.stopPropagation();
  const dir = parseInt(btn.dataset.dir, 10);
  if(btn.dataset.mv === 'day'){
    const i = state.dayOrder.indexOf(btn.dataset.id), j = i + dir;
    if(i < 0 || j < 0 || j >= state.dayOrder.length) return;
    const arr = state.dayOrder.slice();
    const t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    state.dayOrder = arr;
  } else {
    const dayId = btn.dataset.day, key = btn.dataset.key;
    const arr = state.exOrder[dayId].slice();
    const i = arr.indexOf(key), j = i + dir;
    if(i < 0 || j < 0 || j >= arr.length) return;
    const t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    state.exOrder[dayId] = arr;
  }
  saveAll(); renderAll();
}, true);

document.addEventListener('toggle', function(ev){
  const d = ev.target;
  if(!d.dataset || !d.dataset.key) return;
  if(d.open) state.open[d.dataset.key] = true; else delete state.open[d.dataset.key];
  lsSet(KEY.open, state.open);
}, true);

document.addEventListener('change', function(ev){
  const cb = ev.target.closest('[data-check]');
  if(!cb) return;
  const key = cb.dataset.check;
  setEntry(state.date, key, { done: cb.checked });
  const box = cb.closest('details');
  if(box) box.classList.toggle('done', cb.checked);
  const dayId = key.split('|')[0];
  const day = DAY_MAP[dayId];
  if(day){
    const dn = countDone(state.date, day);
    const head = document.querySelector('#' + dayId + ' .day-head .meta');
    if(head) head.textContent = dn + '/' + day.exercises.length + ' · ' + day.duration;
  }
  renderTop(); renderStats();
}, true);

let inputTimer = null;
document.addEventListener('input', function(ev){
  const wEl = ev.target.closest('[data-w]');
  const rEl = ev.target.closest('[data-r]');
  if(!wEl && !rEl) return;
  const key = (wEl || rEl).dataset.w || (wEl || rEl).dataset.r;
  clearTimeout(inputTimer);
  inputTimer = setTimeout(()=>{
    const wv = document.querySelector('[data-w="' + CSS.escape(key) + '"]');
    const rv = document.querySelector('[data-r="' + CSS.escape(key) + '"]');
    setEntry(state.date, key, {
      w: wv && wv.value !== '' ? Number(wv.value) : '',
      r: rv && rv.value !== '' ? Number(rv.value) : ''
    });
    renderStats();
  }, 700);
}, true);

/* 日期切换 */
dateInput.addEventListener('change', function(){
  if(!dateInput.value) return;
  state.date = dateInput.value;
  renderTop(); renderDays();
});
document.getElementById('todayBtn').addEventListener('click', function(){
  state.date = todayStr();
  renderTop(); renderDays();
});

/* 排序模式 */
document.getElementById('editBtn').addEventListener('click', function(){
  state.editing = !state.editing;
  document.body.classList.toggle('editing', state.editing);
  this.classList.toggle('on', state.editing);
  this.textContent = state.editing ? '完成排序' : '调整顺序';
});

/* 清空当日 */
document.getElementById('clearDayBtn').addEventListener('click', function(){
  if(!confirm('清空 ' + prettyDate(state.date) + ' 的全部记录？')) return;
  delete state.log[state.date];
  lsSet(KEY.log, state.log);
  renderAll();
  scheduleCloudSync();
});

/* ================= 导出 / 导入 ================= */
function exportData(){
  const payload = {
    app:'gym-plan', version:2, exportedAt:new Date().toISOString(),
    log: state.log, dayOrder: state.dayOrder, exOrder: state.exOrder
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], {type:'application/json'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'gym-backup-' + todayStr() + '.json';
  document.body.appendChild(a); a.click();
  setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}
document.getElementById('exportBtn').addEventListener('click', exportData);

document.getElementById('importBtn').addEventListener('click', ()=>{
  document.getElementById('importFile').click();
});
document.getElementById('importFile').addEventListener('change', function(){
  const f = this.files && this.files[0];
  if(!f) return;
  const reader = new FileReader();
  reader.onload = function(){
    try{
      const d = JSON.parse(reader.result);
      const log = d.log || d;
      if(typeof log !== 'object') throw new Error('格式不对');
      const merged = Object.assign({}, state.log);
      Object.keys(log).forEach(dt=>{
        merged[dt] = Object.assign({}, merged[dt] || {}, log[dt]);
      });
      state.log = merged;
      if(Array.isArray(d.dayOrder)) state.dayOrder = d.dayOrder.filter(id=>DAY_MAP[id]);
      lsSet(KEY.log, state.log);
      lsSet(KEY.day, state.dayOrder);
      renderAll();
      alert('恢复成功，共 ' + Object.keys(log).length + ' 天记录');
    }catch(err){ alert('文件解析失败：' + err.message); }
  };
  reader.readAsText(f);
  this.value = '';
});

/* ================= 云端备份（GitHub Gist） ================= */
const gistTokenEl = document.getElementById('gistToken');
const gistIdEl = document.getElementById('gistId');
const gistStatusEl = document.getElementById('gistStatus');

function setStatus(msg){ gistStatusEl.textContent = msg; }

function gistPayload(){
  return JSON.stringify({
    app:'gym-plan', version:2, savedAt:new Date().toISOString(),
    log: state.log, dayOrder: state.dayOrder, exOrder: state.exOrder
  }, null, 2);
}

async function gistPush(manual){
  const token = state.cloud.token;
  if(!token){ if(manual) setStatus('先填 token 再备份'); return; }
  setStatus(manual ? '正在上传…' : '自动备份中…');
  const body = {
    description: '健身周计划数据备份 ' + todayStr(),
    public: false,
    files: { 'gym-data.json': { content: gistPayload() } }
  };
  try{
    let res, url, method;
    if(state.cloud.gistId){
      url = 'https://api.github.com/gists/' + state.cloud.gistId;
      method = 'PATCH';
    } else {
      url = 'https://api.github.com/gists';
      method = 'POST';
    }
    res = await fetch(url, {
      method,
      headers: {'Authorization':'Bearer ' + token, 'Accept':'application/vnd.github+json', 'Content-Type':'application/json'},
      body: JSON.stringify(body)
    });
    const data = await res.json();
    if(!res.ok){
      setStatus('失败：' + (data.message || res.status));
      return;
    }
    if(!state.cloud.gistId){
      state.cloud.gistId = data.id;
      state.cloud.enabled = true;
      lsSet(KEY.cloud, state.cloud);
      gistIdEl.value = data.id;
    }
    setStatus('已备份到云端 · ' + new Date().toLocaleTimeString('zh-CN', {hour:'2-digit', minute:'2-digit'}));
  }catch(err){
    setStatus('网络失败：' + err.message);
  }
}

async function gistPull(){
  const token = state.cloud.token;
  const id = state.cloud.gistId;
  if(!token || !id){ setStatus('需要 token 和 Gist ID'); return; }
  setStatus('正在读取…');
  try{
    const res = await fetch('https://api.github.com/gists/' + id, {
      headers: {'Authorization':'Bearer ' + token, 'Accept':'application/vnd.github+json'}
    });
    const data = await res.json();
    if(!res.ok){ setStatus('失败：' + (data.message || res.status)); return; }
    const file = data.files && data.files['gym-data.json'];
    if(!file){ setStatus('云端没有数据文件'); return; }
    let content = file.content;
    if(file.truncated && file.raw_url){
      content = await (await fetch(file.raw_url)).text();
    }
    const d = JSON.parse(content);
    state.log = d.log || {};
    if(Array.isArray(d.dayOrder) && d.dayOrder.length) state.dayOrder = d.dayOrder.filter(x=>DAY_MAP[x]);
    lsSet(KEY.log, state.log);
    lsSet(KEY.day, state.dayOrder);
    renderAll();
    setStatus('已从云端恢复 ' + Object.keys(state.log).length + ' 天记录');
  }catch(err){
    setStatus('恢复失败：' + err.message);
  }
}

let cloudTimer = null;
function scheduleCloudSync(){
  if(!state.cloud.token || !state.cloud.enabled) return;
  clearTimeout(cloudTimer);
  cloudTimer = setTimeout(()=>{ gistPush(false); }, 4000);
}

/* 初始化云备份表单 */
gistTokenEl.value = state.cloud.token || '';
gistIdEl.value = state.cloud.gistId || '';
if(state.cloud.token) setStatus(state.cloud.enabled ? '云备份已开启' : '已保存 token，点击按钮启用');

document.getElementById('gistSave').addEventListener('click', function(){
  state.cloud.token = gistTokenEl.value.trim();
  state.cloud.gistId = gistIdEl.value.trim();
  state.cloud.enabled = true;
  lsSet(KEY.cloud, state.cloud);
  gistPush(true);
});
document.getElementById('gistPull').addEventListener('click', function(){
  state.cloud.token = gistTokenEl.value.trim();
  state.cloud.gistId = gistIdEl.value.trim();
  lsSet(KEY.cloud, state.cloud);
  gistPull();
});

/* ================= 启动 ================= */
renderAll();
