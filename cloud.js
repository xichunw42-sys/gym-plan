/* ================= 云端备份（GitHub Gist） ================= */
/* 依赖 app.js 里的 state / KEY / lsSet，加载顺序：plan19.js → app.js → cloud.js */
const gistTokenEl = document.getElementById('gistToken');
const gistIdEl = document.getElementById('gistId');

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
