/* 周次槽位补丁：周一～周日 是固定槽位，排序时移动的是「训练内容」，不是星期几 */
(function(){
  var SLOT = ['周一','周二','周三','周四','周五','周六','周日'];
  function slotWd(i){ return i === 6 ? 0 : i + 1; }

  renderTabs = function(){
    tabsEl.innerHTML = state.dayOrder.map(function(cid, i){
      return '<button data-target="' + cid + '">' + SLOT[i] + '</button>';
    }).join('') + '<button data-target="diet">饮食</button>';
    bindTabs();
  };

  renderTop = function(){
    var today = state.date;
    dateInput.value = today;

    var todayCount = 0;
    var lg = dayLog(today);
    Object.keys(lg).forEach(function(k){ if(lg[k].done) todayCount++; });
    todayNumEl.textContent = todayCount + ' 个动作';

    var d0 = parseDate(today);
    var dow = d0.getDay();
    var mondayOffset = dow === 0 ? -6 : 1 - dow;
    var monday = new Date(d0.getFullYear(), d0.getMonth(), d0.getDate() + mondayOffset);
    var weekDone = 0, weekTotal = 0;
    for(var i = 0; i < 7; i++){
      var dt = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i);
      var ds = dateStr(dt);
      state.dayOrder.forEach(function(cid){
        var day = DAY_MAP[cid];
        weekTotal += day.exercises.length;
        weekDone += countDone(ds, day);
      });
    }
    weekBar.style.width = (weekTotal ? (weekDone / weekTotal * 100).toFixed(1) : 0) + '%';

    pdaysEl.innerHTML = state.dayOrder.map(function(cid, i){
      var day = DAY_MAP[cid];
      var dn = countDone(today, day);
      var full = dn === day.exercises.length ? ' full' : '';
      return '<span class="pday' + full + '"><span>' + SLOT[i] + '</span><b>' + dn + '/' + day.exercises.length + '</b></span>';
    }).join('');
  };

  renderDays = function(){
    var todayWd = new Date().getDay();
    daysEl.innerHTML = state.dayOrder.map(function(cid, i){
      var d = DAY_MAP[cid];
      var label = SLOT[i];
      var list = orderEx(d);
      var lg = dayLog(state.date);
      var dn = list.filter(function(e){ return lg[e.key] && lg[e.key].done; }).length;
      var isToday = slotWd(i) === todayWd;

      var exHTML = list.map(function(e, ei){
        var ent = getEntry(state.date, e.key);
        var prev = lastWeight(e.key, state.date);
        var vid = e.v ? '<a class="vid" href="' + e.v + '" target="_blank" rel="noopener"><span class="play"></span><span>看动作视频</span></a>' : '';
        var pr = prev ? ' · 上次 ' + prev.w + 'kg' : '';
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
            '<ul>' + e.t.map(function(x){ return '<li>' + x + '</li>'; }).join('') + '</ul>' +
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
          '<div class="t"><h2>' + label + ' · ' + d.title + '</h2>' +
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
  };

  renderAll();
})();
