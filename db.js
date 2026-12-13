/* 哑铃化补丁：一个人练，杠铃类换成哑铃，器械/绳索保留 */
(function(){
  var REPL = {
    mon: [
      { from:'杠铃卧推', to:{
        n:'哑铃卧推', s:'4 组 × 8–10 次',
        v:'https://www.iesdouyin.com/share/video/7355044643043642678',
        t:[
          '两个哑铃先放在大腿上，<b>用腿顶起来</b>带到起始位，别从地上硬拽。',
          '躺下后肩胛后收下沉，胸口顶起，哑铃在胸口两侧，肘约 45–60 度。',
          '下放到哑铃与胸口齐平、胸有拉伸感，<b>别为了幅度让肩顶出去</b>。',
          '推起时想「两个哑铃往中间挤」，顶端不碰响、肘不锁死；下放 2 秒。'
        ]}}
    ],
    tue: [
      { from:'杠铃深蹲', to:{
        n:'哑铃高脚杯深蹲', s:'4 组 × 10–12 次',
        v:'https://www.iesdouyin.com/share/video/7320911386857458995',
        t:[
          '双手掌根托住一只哑铃<b>贴紧锁骨</b>，两肘向内夹住固定。',
          '双脚与肩同宽或略宽，脚尖外开 15–30 度。',
          '先屈髋再屈膝下蹲，<b>膝盖始终朝脚尖方向</b>，蹲到大腿平行或略低。',
          '上身保持直立别前趴，起身用全脚掌蹬地、别先抬臀。',
          '哑铃够重了就换成分腿蹲或靠凳深蹲加负荷，别硬加次数。'
        ]}},
      { from:'罗马尼亚硬拉', to:{
        n:'哑铃罗马尼亚硬拉', s:'3 组 × 10–12 次',
        v:'https://www.iesdouyin.com/share/video/7671852814386030521',
        t:[
          '两只哑铃虎口相对垂在大腿前侧，膝微屈后<b>固定角度</b>。',
          '靠髋往后推把哑铃送下去，背全程打直，肩胛微收。',
          '下到小腿中上部、大腿后侧拉紧就起，不必触地。',
          '哑铃贴着腿走，离身体越远腰越吃力；起身夹臀，别过度后仰。'
        ]}}
    ],
    thu: [
      { from:'上斜杠铃卧推', to:{
        n:'上斜哑铃卧推', s:'4 组 × 6–8 次',
        v:'https://www.iesdouyin.com/share/video/7686888075494347697',
        t:[
          '凳面角度 <b>30–45 度</b>，太高就变成推肩了。',
          '哑铃下落至胸上侧两边，肘约 45 度，不要完全外张。',
          '上推想「把两只哑铃挤到一起」，顶端挤紧上胸。',
          '腰贴住凳子，别为了重量起桥。'
        ]}},
      { from:'站姿杠铃推举', to:{
        n:'坐姿哑铃推举', s:'3 组 × 8–10 次',
        v:'https://www.iesdouyin.com/share/video/7306079792481324338',
        t:[
          '靠背调到 <b>75–85 度</b>，后背贴紧，双脚踩实。',
          '哑铃举到肩两侧、掌心朝前，手腕中立不塌腕。',
          '肘略向内收、不完全展平，垂直向上推，顶端肘不锁死。',
          '下放到上臂与地面平行或略低，别让肩过度下沉。'
        ]}}
    ]
  };

  var MIG = {};
  Object.keys(REPL).forEach(function(dayId){
    var d = DAY_MAP[dayId];
    if(!d) return;
    REPL[dayId].forEach(function(r){
      var i = -1;
      d.exercises.forEach(function(e, idx){ if(e.n === r.from) i = idx; });
      if(i < 0) return;
      var oldKey = d.exercises[i].key;
      var nu = {};
      Object.keys(r.to).forEach(function(k){ nu[k] = r.to[k]; });
      nu.key = dayId + '|' + nu.n;
      d.exercises[i] = nu;
      MIG[oldKey] = nu.key;
    });
  });

  /* 动作顺序跟着改名（旧的排序键迁移到新键，位置不变） */
  Object.keys(state.exOrder).forEach(function(dayId){
    state.exOrder[dayId] = state.exOrder[dayId].map(function(k){ return MIG[k] || k; });
  });
  lsSet('gym2_ex_order', state.exOrder);

  /* 统计里的主力动作换成哑铃版 */
  renderStats = function(){
    var dates = Object.keys(state.log).sort();
    var trainDays = dates.filter(function(dt){ return Object.keys(state.log[dt]).some(function(k){ return state.log[dt][k].done; }); });

    var streak = 0;
    var cur = new Date();
    if(!hasDone(dateStr(cur))) cur = new Date(cur.getFullYear(), cur.getMonth(), cur.getDate() - 1);
    while(hasDone(dateStr(cur))){
      streak++;
      cur = new Date(cur.getFullYear(), cur.getMonth(), cur.getDate() - 1);
    }

    var vol = 0;
    dates.forEach(function(dt){
      Object.keys(state.log[dt]).forEach(function(k){
        var e = state.log[dt][k];
        if(e.done && e.w && e.r){ vol += Number(e.w) * Number(e.r); }
      });
    });

    var nowM = todayStr().slice(0,7);
    var monthDays = trainDays.filter(function(dt){ return dt.slice(0,7) === nowM; }).length;

    var nums =
      '<div class="num"><span class="k">累计训练</span><span class="v">' + trainDays.length + '<em>天</em></span></div>' +
      '<div class="num"><span class="k">连续打卡</span><span class="v">' + streak + '<em>天</em></span></div>' +
      '<div class="num"><span class="k">本月训练</span><span class="v">' + monthDays + '<em>次</em></span></div>' +
      '<div class="num"><span class="k">累计容量</span><span class="v">' + Math.round(vol).toLocaleString() + '<em>kg</em></span></div>';

    var lifts = [
      { key:'mon|哑铃卧推', name:'哑铃卧推' },
      { key:'tue|哑铃高脚杯深蹲', name:'哑铃高脚杯深蹲' },
      { key:'thu|上斜哑铃卧推', name:'上斜哑铃卧推' }
    ];

    var liftHTML = '<div style="font-size:11.5px;color:#8d97a6;margin:14px 0 8px">主力动作重量趋势</div>';
    var hasLift = false;
    lifts.forEach(function(l){
      var pts = collectLift(l.key);
      if(pts.length === 0) return;
      hasLift = true;
      var first = pts[0].w, last = pts[pts.length-1].w;
      var diff = last - first;
      var dTxt = (diff > 0 ? '+' : '') + diff.toFixed(1) + 'kg';
      var cls = diff < 0 ? ' down' : '';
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
  };

  renderAll();
})();
