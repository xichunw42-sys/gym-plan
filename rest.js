/* 组间休息标注：按动作类型标在「组数 × 次数」后面 */
(function(){
  var REST = {
    '哑铃卧推':'2:00',
    '哑铃高脚杯深蹲':'2:00',
    '哑铃罗马尼亚硬拉':'2:00',
    '上斜哑铃卧推':'2:00',
    '引体向上（可辅助）':'2:00',

    '坐姿哑铃推举':'1:30',
    '双杠臂屈伸 / 器械推胸':'1:30',
    '器械推胸':'1:30',
    '腿举':'1:30',
    '高位下拉':'1:30',
    '坐姿绳索划船':'1:30',
    '单臂哑铃划船':'1:30',

    '绳索夹胸':'1:00',
    '哑铃侧平举':'1:00',
    '面拉':'1:00',
    '哑铃弯举':'1:00',
    '绳索下压':'1:00',
    '坐姿腿弯举':'1:00',
    '山羊挺身':'1:00',
    '站姿提踵':'1:00',
    '健腹轮':'1:00',

    '负重卷腹':'0:45',
    '绳索卷腹':'0:45',
    '悬垂举腿':'0:45',
    'Pallof 抗旋转推':'0:45',
    '平板支撑':'0:45'
  };

  function decorate(){
    var nodes = document.querySelectorAll('details.ex');
    for(var i=0;i<nodes.length;i++){
      var el = nodes[i];
      if(el.querySelector('.rest')) continue;
      var key = el.getAttribute('data-key') || '';
      var name = key.split('|')[1] || '';
      var r = REST[name];
      if(!r) continue;
      var sEl = el.querySelector('.ex-name .s');
      if(!sEl) continue;
      var b = document.createElement('b');
      b.className = 'rest';
      b.textContent = '· 休 ' + r;
      b.style.cssText = 'font-weight:600;color:#c97400;margin-left:1px';
      sEl.appendChild(b);
    }
  }

  var orig = renderDays;
  renderDays = function(){
    orig.apply(null, arguments);
    decorate();
  };

  decorate();
})();