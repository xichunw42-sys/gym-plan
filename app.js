/* ================= 训练数据 ================= */
/* 训练数据放在 plan19.js，加载顺序：plan19.js → app.js → cloud.js → slots.js */
const DAYS = PLAN_DAYS;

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
      '<div class="cardio">' + d.cardio + '　<span style="color:#8d97a6;font-size:10.5px">当天摄入 ' + (d.kcal || 1950) + ' kcal</span></div>' +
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
    { key:'mon|哑铃卧推', name:'哑铃卧推（胸）' },
    { key:'tue|哑铃俯身划船', name:'哑铃俯身划船（背）' },
    { key:'wed|坐姿哑铃推举', name:'坐姿哑铃推举（肩）' }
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

function setStatus(msg){
  var el = document.getElementById('gistStatus');
  if(el) el.textContent = msg;
}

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

/* ================= v19 迁移：周一到周日固定，记录按动作名跟到新的一天 ================= */
(function(){
  if(lsGet('gym2_mig19', false)) return;
  var byName = {};
  DAYS.forEach(function(d){ d.exercises.forEach(function(e){ if(!byName[e.n]) byName[e.n] = d.id; }); });

  var moved = 0;
  Object.keys(state.log).forEach(function(dt){
    var lg = state.log[dt], next = {};
    Object.keys(lg).forEach(function(k){
      var i = k.indexOf('|');
      var oldDay = k.slice(0, i), nm = k.slice(i + 1);
      var cur = DAY_MAP[oldDay];
      var target = (cur && cur.exercises.some(function(e){ return e.n === nm; })) ? oldDay : byName[nm];
      var nk = target ? (target + '|' + nm) : k;
      if(nk !== k) moved++;
      if(!next[nk]) next[nk] = lg[k];
      else next[nk] = Object.assign({}, lg[k], next[nk]);
    });
    state.log[dt] = next;
  });

  state.dayOrder = DAYS.map(function(d){ return d.id; });
  lsSet(KEY.day, state.dayOrder);
  lsSet(KEY.log, state.log);
  lsSet('gym2_mig19', true);
  if(moved) setStatus('已把 ' + moved + ' 条旧记录对到新的一天');
})();

/* ================= 启动 ================= */
renderAll();
