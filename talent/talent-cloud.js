/* ================= 人才盘点系统 · 云端同步层 =================
   后端：Supabase 项目 ltjmbmgofjqeezoskqrc（与门店带训追踪系统共用同一个项目、同一个 publishable key）
   - 拉取：rpc talent_fetch_reports(账号, 密码)  → 仅返回本账号范围内的填报
   - 上传：rpc talent_save_report(账号, 密码, 类型, 记录ID, 数据) → 服务端校验账号与范围后 upsert
   - 数据表 talent_accounts / talent_reports 开启 RLS 且未授予 anon 直连权限，只能经上面两个函数访问
   - 本机 localStorage 作为离线缓存：离线照常填写，联网后自动补传；每 20 秒拉取一次
   ============================================================= */
(function () {
  'use strict';

  var CFG = {
    url: 'https://ltjmbmgofjqeezoskqrc.supabase.co',
    key: 'sb_publishable_KrCOzlUPTcrb8S4-ajTjww_EhKibtaC'
  };
  var REPORT_PREFIX = 'talent_report_v1_';
  var AREA_PREFIX = 'talent_area_v1_';
  var META_KEY = 'talent_cloud_meta_v1';
  var PENDING_KEY = 'talent_cloud_pending_v1';
  var POLL_MS = 20000;

  var client = null;
  var initErr = '';
  var timer = null;
  var listenersBound = false;
  var currentUser = null;
  var onRemoteChange = null;
  var pushing = false;
  var pushTimer = null;

  var pending = loadJSON(PENDING_KEY, {});
  var meta = loadJSON(META_KEY, {});
  var state = { mode: 'local', text: '本机模式', lastAt: 0, error: '' };

  /* ---------- 工具 ---------- */
  function loadJSON(k, d) {
    try { var raw = localStorage.getItem(k); return raw ? JSON.parse(raw) : d; } catch (e) { return d; }
  }
  function saveJSON(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  }
  function clone(v) {
    try { return JSON.parse(JSON.stringify(v)); } catch (e) { return v; }
  }
  function emit() {
    try {
      window.dispatchEvent(new CustomEvent('talent-sync-state', {
        detail: { mode: state.mode, text: state.text, lastAt: state.lastAt, error: state.error, pending: pendingCount() }
      }));
    } catch (e) {}
  }
  function setState(mode, text, error) {
    state.mode = mode; state.text = text; state.error = error || '';
    emit();
  }
  function pendingCount() {
    var n = 0;
    Object.keys(pending).forEach(function (k) { if (pending[k] && pending[k].userId === (currentUser && currentUser.id)) n += 1; });
    return n;
  }
  function keyOf(kind, refId) { return (kind === 'area' ? AREA_PREFIX : REPORT_PREFIX) + refId; }
  function metaKey(kind, refId) { return kind + ':' + refId; }

  function rpc(name, payload) {
    if (typeof fetch !== 'function') return Promise.resolve({ ok: false, code: 'NOFETCH', error: '浏览器不支持网络请求' });
    return fetch(CFG.url + '/rest/v1/rpc/' + name, {
      method: 'POST',
      headers: {
        'apikey': CFG.key,
        'Authorization': 'Bearer ' + CFG.key,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload || {})
    }).then(function (res) {
      return res.text().then(function (txt) {
        var data = null;
        try { data = txt ? JSON.parse(txt) : null; } catch (e) {}
        if (!res.ok) {
          return {
            ok: false,
            code: (data && data.code) || String(res.status),
            error: (data && (data.message || data.msg || data.error_description)) || ('HTTP ' + res.status),
            status: res.status
          };
        }
        return { ok: true, data: data };
      });
    }, function (e) {
      return { ok: false, code: 'NETWORK', error: (e && e.message) || '网络异常' };
    });
  }
  function isFatal(res) {
    var t = String((res && res.code) || '') + ' ' + String((res && res.error) || '');
    return /42501|28000|22023|invalid_credentials|forbidden|invalid_data/.test(t);
  }
  function credOf(userId) {
    var list = window.TALENT_ACCOUNTS || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === userId) return { code: list[i].id, password: list[i].password };
    }
    return null;
  }
  function rpcError(err) {
    if (!err) return '未知错误';
    var c = String(err.code || '');
    var m = String(err.message || err.error || '');
    if (c === '28000' || /invalid_credentials/.test(m)) return '账号校验未通过';
    if (c === '42501' || /forbidden/.test(m)) return '无权限操作该记录';
    if (c === '22023' || /invalid_data/.test(m)) return '数据格式无效';
    if (c === 'PGRST202' || /does not exist|not find|Could not find/i.test(m)) return '云端接口未就绪';
    if (c === 'NETWORK' || c === 'NOFETCH') return '网络异常';
    return m || ('错误 ' + c);
  }

  /* ---------- 范围判断（与服务端 talent_save_report 规则一致） ---------- */
  function allowed(user, kind, refId) {
    var org = window.TALENT_ORG || { areas: [], stores: [] };
    var areas = org.areas || [], stores = org.stores || [];
    if (!user) return false;
    if (user.role === 'region') {
      if (kind === 'store') return stores.some(function (s) { return s.id === refId; });
      return areas.some(function (a) { return a.id === refId; });
    }
    if (user.role === 'area') {
      if (kind === 'area') return refId === user.refId;
      return stores.some(function (s) { return s.id === refId && s.areaId === user.refId; });
    }
    return kind === 'store' && refId === user.refId;
  }

  function hasContent(kind, rep) {
    if (!rep) return false;
    var arrs = kind === 'area'
      ? ['slots', 'moves', 'mgmt', 'newHire', 'plans', 'regionPlans', 'roster']
      : ['plans', 'staff', 'helpers'];
    for (var i = 0; i < arrs.length; i++) {
      if (Array.isArray(rep[arrs[i]]) && rep[arrs[i]].length) return true;
    }
    if (kind === 'store') {
      var act = rep.actual || {};
      return Object.keys(act).some(function (k) { return act[k] !== '' && act[k] !== null && act[k] !== undefined; });
    }
    if (rep.rosterEval && Object.keys(rep.rosterEval).length) return true;
    var sum = rep.summary || {};
    return ['recruitActual', 'reason', 'note'].some(function (k) { return sum[k] !== '' && sum[k] !== null && sum[k] !== undefined; });
  }

  /* ---------- 云端调用 ---------- */
  function fetchAll(user) {
    var cr = credOf(user.id);
    if (!cr) return Promise.resolve({ ok: false, error: '账号信息缺失' });
    return rpc('talent_fetch_reports', { p_code: cr.code, p_password: cr.password }).then(function (res) {
      if (!res.ok) return { ok: false, error: rpcError(res), code: res.code };
      return { ok: true, rows: Array.isArray(res.data) ? res.data : [] };
    });
  }

  function pushOne(user, kind, refId, data) {
    var cr = credOf(user.id);
    if (!cr) return Promise.resolve({ ok: false, error: '账号信息缺失' });
    var payload = {
      p_code: cr.code, p_password: cr.password,
      p_kind: kind, p_ref_id: refId, p_data: clone(data)
    };
    return rpc('talent_save_report', payload).then(function (res) {
      if (!res.ok) return { ok: false, error: rpcError(res), code: res.code };
      var out = res.data;
      var row = Array.isArray(out) ? out[0] : out;
      return { ok: true, updatedAt: (row && row.updated_at) || new Date().toISOString() };
    });
  }

  /* ---------- 合并远端到本机缓存 ---------- */
  function applyRemote(rows) {
    var changed = [];
    (rows || []).forEach(function (r) {
      if (!r || (r.kind !== 'store' && r.kind !== 'area') || !r.ref_id) return;
      var mk = metaKey(r.kind, r.ref_id);
      if (pending[mk]) return; // 本机有未上传的改动，本轮保本机，随后上传
      var remoteTs = Date.parse(r.updated_at) || 0;
      var lastSrv = Date.parse(meta[mk] || '') || 0;
      if (meta[mk] && remoteTs <= lastSrv) return;
      var data = r.data;
      if (!data || typeof data !== 'object') return;
      var local = loadJSON(keyOf(r.kind, r.ref_id), null);
      if (local) {
        var localTs = Number(local.updatedAt) || 0;
        if (localTs > remoteTs) {
          // 本机改动比云端那条更新（例如离线期间改过且队列丢失）：保留本机并排队上传
          meta[mk] = r.updated_at; saveJSON(META_KEY, meta);
          if (allowed(currentUser, r.kind, r.ref_id)) {
            pending[mk] = { kind: r.kind, refId: r.ref_id, userId: currentUser && currentUser.id, data: clone(local), ts: Date.now() };
            saveJSON(PENDING_KEY, pending);
          }
          return;
        }
      }
      var next = clone(data);
      next.updatedAt = Math.max(Number(next.updatedAt) || 0, remoteTs);
      try { localStorage.setItem(keyOf(r.kind, r.ref_id), JSON.stringify(next)); } catch (e) {}
      meta[mk] = r.updated_at; saveJSON(META_KEY, meta);
      changed.push({ kind: r.kind, refId: r.ref_id });
    });
    return changed;
  }

  /* ---------- 待上传队列 ---------- */
  function seedUnsynced(user) {
    var items = [];
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k.indexOf(REPORT_PREFIX) === 0) items.push({ kind: 'store', refId: k.slice(REPORT_PREFIX.length) });
        else if (k.indexOf(AREA_PREFIX) === 0) items.push({ kind: 'area', refId: k.slice(AREA_PREFIX.length) });
      }
    } catch (e) { return; }
    var added = 0;
    items.forEach(function (it) {
      var mk = metaKey(it.kind, it.refId);
      if (meta[mk] || pending[mk]) return;
      if (!allowed(user, it.kind, it.refId)) return;
      var rep = loadJSON(keyOf(it.kind, it.refId), null);
      if (!rep || !rep.updatedAt || !hasContent(it.kind, rep)) return;
      pending[mk] = { kind: it.kind, refId: it.refId, userId: user.id, data: clone(rep), ts: Date.now() };
      added += 1;
    });
    if (added) saveJSON(PENDING_KEY, pending);
  }

  function queue(user, kind, refId, data) {
    if (!user || !data) return;
    if (!allowed(user, kind, refId)) return;
    var mk = metaKey(kind, refId);
    pending[mk] = { kind: kind, refId: refId, userId: user.id, data: clone(data), ts: Date.now() };
    saveJSON(PENDING_KEY, pending);
    emit();
    schedulePush();
  }

  function schedulePush() {
    if (pushTimer) clearTimeout(pushTimer);
    pushTimer = setTimeout(function () { pushTimer = null; flush(); }, 700);
  }

  function flush() {
    if (pushing || !currentUser) return;
    var u = currentUser;
    var keys = Object.keys(pending).filter(function (k) { return pending[k] && pending[k].userId === u.id; });
    if (!keys.length) return;
    var mk = keys[0];
    var item = pending[mk];
    pushing = true;
    pushOne(u, item.kind, item.refId, item.data).then(function (res) {
      pushing = false;
      if (res.ok) {
        delete pending[mk];
        meta[mk] = res.updatedAt;
        saveJSON(PENDING_KEY, pending);
        saveJSON(META_KEY, meta);
        state.lastAt = Date.now();
        if (state.mode !== 'online') setState('online', '云端已同步', '');
        else emit();
        flush();
        return;
      }
      if (isFatal(res)) {
        // 权限/账号/格式问题不会靠重试自愈：移出队列并提示
        delete pending[mk];
        saveJSON(PENDING_KEY, pending);
        setState('error', '云端拒绝保存：' + res.error, res.error);
        flush();
        return;
      }
      setState('error', '云端同步失败 · 本机已保存', res.error);
    });
  }

  /* ---------- 拉取 ---------- */
  function pull(user, silent) {
    var u = user || currentUser;
    if (!u) return Promise.resolve({ ok: false, error: '未登录', changed: [] });
    if (!silent) setState('syncing', '同步中…', '');
    return fetchAll(u).then(function (res) {
      if (!res.ok) {
        setState('error', '云端未连接 · 本机保存', res.error);
        return { ok: false, error: res.error, changed: [] };
      }
      var changed = applyRemote(res.rows);
      state.lastAt = Date.now();
      setState('online', '云端已同步', '');
      if (pendingCount()) schedulePush();
      if (changed.length && onRemoteChange) { try { onRemoteChange(changed); } catch (e) {} }
      return { ok: true, changed: changed };
    });
  }

  /* ---------- 生命周期 ---------- */
  function onVisible() {
    if (document.visibilityState === 'visible' && currentUser) pull(currentUser, true);
  }
  function onFocus() {
    if (currentUser && document.visibilityState === 'visible') pull(currentUser, true);
  }
  function bindListeners() {
    if (listenersBound) return;
    listenersBound = true;
    try {
      document.addEventListener('visibilitychange', onVisible);
      window.addEventListener('focus', onFocus);
    } catch (e) {}
  }
  function unbindListeners() {
    if (!listenersBound) return;
    listenersBound = false;
    try {
      document.removeEventListener('visibilitychange', onVisible);
      window.removeEventListener('focus', onFocus);
    } catch (e) {}
  }

  function start(user, onUpdate) {
    stop();
    currentUser = user;
    onRemoteChange = onUpdate || null;
    if (!user) return;
    if (typeof fetch !== 'function') { setState('local', '本机模式（云端未连接）', '浏览器不支持网络请求'); return; }
    setState('syncing', '连接云端…', '');
    bindListeners();
    pull(user).then(function (res) {
      if (!currentUser || currentUser.id !== user.id) return;
      seedUnsynced(user);
      schedulePush();
      if (timer) clearInterval(timer);
      timer = setInterval(function () {
        if (document.visibilityState === 'visible' && currentUser) pull(currentUser, true);
      }, POLL_MS);
    });
  }

  function stop() {
    if (timer) { clearInterval(timer); timer = null; }
    if (pushTimer) { clearTimeout(pushTimer); pushTimer = null; }
    unbindListeners();
    currentUser = null;
    onRemoteChange = null;
  }

  function syncNow(user) {
    var u = user || currentUser;
    if (!u) return Promise.resolve({ ok: false });
    return pull(u).then(function (res) {
      if (res.ok) { schedulePush(); }
      return res;
    });
  }

  function status() {
    return { mode: state.mode, text: state.text, lastAt: state.lastAt, error: state.error, pending: pendingCount() };
  }

  window.TalentCloud = {
    start: start,
    stop: stop,
    pull: pull,
    syncNow: syncNow,
    queue: queue,
    status: status,
    allowed: allowed,
    _debug: function () { return { pending: pending, meta: meta, state: state }; }
  };
})();
