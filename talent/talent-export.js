/* 人才盘点系统 · 导出 / 导入模块
 * 思路：不重建工作簿，直接在原 xlsx 母版（templates/*.xlsx）的 sheet XML 上
 * 写入目标单元格的值（保留原样式、合并、公式、下拉校验、批注、图形），再原样打包，
 * 保证下载后的文件与模板版式一致。
 *   - 门店模板 templates/store-template.xlsx（sheet1 = 1月人才盘点空白版）
 *   - 区经模板 templates/area-template.xlsx（sheet3 = A区经人才盘点表，sheet4 = B区域全职工盘点表）
 * 另提供 parseStoreWorkbook：把门店导出的 xlsx 读回为填报对象（供小区/大区导入汇总）。
 */
(function (global) {
  var NS = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main';
  var TEMPLATE_URL = 'templates/store-template.xlsx?v=20270104';
  var AREA_TEMPLATE_URL = 'templates/area-template.xlsx?v=20270101';
  var EPOCH = Date.UTC(1899, 11, 30); // Excel 序列号 1 = 1900-01-01，1899-12-30 为零点
  var tplCache = null;
  var areaTplCache = null;

  function s(v) {
    if (v === null || v === undefined) return { v: '' };
    return { v: String(v) };
  }
  function n(v) {
    if (v === '' || v === null || v === undefined) return { v: null };
    var x = Number(v);
    return isFinite(x) ? { v: x } : { v: null };
  }
  function d(v) {
    var m = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(String(v || '').trim());
    if (!m) return { v: null };
    var t = Date.UTC(+m[1], +m[2] - 1, +m[3]);
    if (isNaN(t)) return { v: null };
    return { v: Math.round((t - EPOCH) / 86400000), date: true };
  }

  /* ---------- 好帮手（兼职）班次工时核算 ---------- */
  var HELPER_DAY_KEYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
  var HELPER_DAY_DOW = [1, 2, 3, 4, 5, 6, 0]; // 周一..周日 对应 JS getDay()
  function pad2(x) { return (x < 10 ? '0' : '') + x; }
  function parseShiftRanges(text) {
    var out = [], str = String(text || '').replace(/：/g, ':');
    var re = /(\d{1,2})\s*:\s*(\d{2})\s*[-–—~～至到]\s*(\d{1,2})\s*:\s*(\d{2})/g, m;
    while ((m = re.exec(str))) {
      var sh = +m[1], sm = +m[2], eh = +m[3], em = +m[4];
      if (sh > 23 || eh > 24 || sm > 59 || em > 59) continue;
      var a = sh * 60 + sm, b = eh * 60 + em;
      if (b <= a) continue;
      out.push({ a: a, b: b, sh: sh, sm: sm, eh: eh, em: em });
    }
    return out;
  }
  /* 规范化为 08:00-11:00 或 两班用换行分隔 */
  function normShift(text) {
    return parseShiftRanges(text).map(function (r) {
      return pad2(r.sh) + ':' + pad2(r.sm) + '-' + pad2(r.eh) + ':' + pad2(r.em);
    }).join('\n');
  }
  function shiftHours(text) {
    return parseShiftRanges(text).reduce(function (sum, r) { return sum + (r.b - r.a); }, 0) / 60;
  }
  function weekHours(h) {
    return HELPER_DAY_KEYS.reduce(function (sum, k) { return sum + shiftHours(h && h[k]); }, 0);
  }
  /* 报告月份（如「1月」）在该自然年各星期的实际天数：1月 2027 → 周一..周日 4/4/4/4/5/5/5 */
  function monthWeekdayCounts(monthLabel, yearLabel) {
    var m = parseInt(String(monthLabel || '1月').replace(/[^0-9]/g, ''), 10);
    if (!(m >= 1 && m <= 12)) m = 1;
    var y = Number(yearLabel) || new Date().getFullYear();
    var counts = [0, 0, 0, 0, 0, 0, 0];
    var days = new Date(y, m, 0).getDate();
    for (var d = 1; d <= days; d++) counts[new Date(y, m - 1, d).getDay()] += 1;
    return counts;
  }
  /* 月工时 = 当月每天对应星期的班次工时累加 */
  function monthHours(h, monthLabel, yearLabel) {
    var c = monthWeekdayCounts(monthLabel, yearLabel);
    return HELPER_DAY_KEYS.reduce(function (sum, k, i) { return sum + shiftHours(h && h[k]) * c[HELPER_DAY_DOW[i]]; }, 0);
  }
  function roundHours(x) { return Math.round((Number(x) || 0) * 100) / 100; }

  function loadTemplate() {
    if (tplCache) return Promise.resolve(tplCache);
    return fetch(TEMPLATE_URL).then(function (res) {
      if (!res.ok) throw new Error('模板加载失败 HTTP ' + res.status);
      return res.arrayBuffer();
    }).then(function (buf) { tplCache = buf; return buf; });
  }
  function loadAreaTemplate() {
    if (areaTplCache) return Promise.resolve(areaTplCache);
    return fetch(AREA_TEMPLATE_URL).then(function (res) {
      if (!res.ok) throw new Error('区经模板加载失败 HTTP ' + res.status);
      return res.arrayBuffer();
    }).then(function (buf) { areaTplCache = buf; return buf; });
  }

  /* ---------- 列号工具 ---------- */
  function colName(idx) { // 1 -> A
    var out = '';
    while (idx > 0) { var r = (idx - 1) % 26; out = String.fromCharCode(65 + r) + out; idx = Math.floor((idx - 1) / 26); }
    return out;
  }
  function colIndex(letter) {
    var x = 0;
    for (var i = 0; i < letter.length; i++) x = x * 26 + (letter.charCodeAt(i) - 64);
    return x;
  }
  function colAdd(letter, n) { return colName(colIndex(letter) + n); }

  /* ---------- 生成单元格值表（门店） ---------- */
  function buildStoreCells(report, store) {
    var cells = {};
    var month = report.month || '1月';
    cells['B2'] = s((store.short || store.name || '门店') + '---' + month + '人才盘点表-1230版');

    var std = report.std || {}, act = report.actual || {};
    cells['C6'] = n(std['店长']); cells['D6'] = n(act['店长']);
    cells['C7'] = n(std['主管']); cells['D7'] = n(act['主管']);
    cells['C8'] = n(std['师傅']); cells['D8'] = n(act['师傅']);
    cells['C9'] = n(std['全职']); cells['D9'] = n(act['全职']);
    cells['D10'] = n(act['离职']);   // 离职（已知+预估）
    cells['D11'] = n(act['新店']);   // 区经统筹新店招人
    cells['H6'] = n(act['计划招募']); // 本月计划招募人数

    // 合计行：实际 = 在岗（店长+主管+师傅+全职）− 离职 − 新店招人；差异 = 标配 − 实际
    var ROLES4 = ['店长', '主管', '师傅', '全职'];
    var stdTotal = 0, onDuty = 0;
    for (var ri = 0; ri < ROLES4.length; ri++) { stdTotal += Number(std[ROLES4[ri]]) || 0; onDuty += Number(act[ROLES4[ri]]) || 0; }
    var leaveN = Number(act['离职']) || 0, newN = Number(act['新店']) || 0;
    var netAct = onDuty - leaveN - newN;
    cells['E10'] = { f: 'D10', v: leaveN };
    cells['E11'] = { f: 'D11', v: newN };
    cells['D12'] = { f: 'SUM(D6:D9)-D10-D11', v: netAct };
    cells['E12'] = { f: 'C12-D12', v: stdTotal - netAct };

    // 2、带训计划表：第 6–12 行，I–O 列
    var plans = report.plans || [];
    for (var i = 0; i < 7; i++) {
      var r = 6 + i, p = plans[i] || {};
      cells['I' + r] = s(p.name);
      cells['J' + r] = s(p.trainer);
      cells['K' + r] = s(p.level);
      cells['L' + r] = s(p.cycle);
      cells['M' + r] = d(p.start);
      cells['N' + r] = d(p.end);
      cells['O' + r] = s(p.note);
    }

    // 3、门店全职工盘点清单：第 19–31 行，C–O 列
    var staff = report.staff || [];
    for (var j = 0; j < 13; j++) {
      var rr = 19 + j, st = staff[j] || {};
      cells['C' + rr] = s(st.name);
      cells['D' + rr] = s(st.position);
      cells['E' + rr] = d(st.joinDate);
      cells['F' + rr] = d(st.posDate);
      cells['G' + rr] = n(st.age);
      cells['H' + rr] = s(st.edu);
      cells['I' + rr] = s(st.keyCultivate);
      cells['J' + rr] = s(st.cultivateLevel);
      cells['K' + rr] = s(st.storeEval);
      cells['L' + rr] = s(st.areaEval);
      cells['M' + rr] = n(st.potential);
      cells['N' + rr] = s(st.reserve);
      cells['O' + rr] = s(st.note);
    }

    // 4、好帮手盘点表：第 38–50 行，C–M 列
    var helpers = report.helpers || [];
    for (var k = 0; k < 13; k++) {
      var rh = 38 + k, h = helpers[k] || {};
      cells['C' + rh] = s(h.name);
      cells['D' + rh] = s(normShift(h.mon)); cells['E' + rh] = s(normShift(h.tue)); cells['F' + rh] = s(normShift(h.wed));
      cells['G' + rh] = s(normShift(h.thu)); cells['H' + rh] = s(normShift(h.fri)); cells['I' + rh] = s(normShift(h.sat));
      cells['J' + rh] = s(normShift(h.sun));
      cells['K' + rh] = n(h.name ? roundHours(weekHours(h)) : '');
      cells['L' + rh] = n(h.name ? roundHours(monthHours(h, month)) : '');
      cells['M' + rh] = s(h.note);
    }
    return cells;
  }

  /* ---------- 区经表版式常量（与 A区经人才盘点表 对应） ---------- */
  var SLOT_COLS = ['B', 'H', 'N', 'T', 'Z'];   // 每段 5 个门店位（店名合并 B:G / H:M / N:S / T:Y / Z:AE）
  var SLOT_BANDS = [14, 24, 34, 44];           // 4 段，共 20 个门店位
  var SLOT_POS = ['店长', '主管', '师傅', '全职'];
  var MOVE_START = 57, MOVE_MAX = 9;           // 2、高级以上离职及异动清单（第 57–65 行，第 56 行为示例）
  var MGMT_START = 59, MGMT_MAX = 7;           // 3、新开店接任-管理组分配（第 59–65 行）
  var HIRE_START = 59, HIRE_MAX = 7;           // 4、新开店接任-全职工招募（第 59–65 行）
  var PLAN_START = 71, PLAN_MAX = 37;          // 5、区域带训计划（第 71–107 行，第 69–70 行为示例）
  var ROSTER_START = 6, ROSTER_MAX = 58;       // B区域全职工盘点表：第 6–63 行（第 4–5 行为示例）

  /* ---------- 生成单元格值表（区经） ---------- */
  function buildAreaCells(report, area) {
    var A = {}, B = {};
    var month = report.month || '1月';
    var title = (report.title || (area && area.name) || '区域');
    A['B2'] = s(title + '---' + month + '人才盘点表-1230版');

    var sm = report.summary || {};
    A['H6'] = n(sm.recruitActual);     // 实际招募人数（H6:I12 合并）
    A['J6'] = s(sm.reason);            // 原因（J6:K12 合并）
    A['L5'] = s(sm.note);              // 盘点总结（L5:T12 合并）
    A['D11'] = n(sm.newStores);        // 新开业门店数

    // 20 个门店位
    var slots = report.slots || [];
    for (var i = 0; i < 20; i++) {
      var band = Math.floor(i / 5), j = i % 5;
      var r0 = SLOT_BANDS[band], c0 = SLOT_COLS[j];
      var sl = slots[i] || {};
      var std = sl.std || {}, act = sl.actual || {};
      A[c0 + r0] = s(sl.name);
      for (var k = 0; k < 4; k++) {
        A[colAdd(c0, 1) + (r0 + 2 + k)] = n(std[SLOT_POS[k]]);
        A[colAdd(c0, 2) + (r0 + 2 + k)] = n(act[SLOT_POS[k]]);
      }
      A[colAdd(c0, 2) + (r0 + 6)] = n(sl.leave);     // 离职（已知+预估）
      A[colAdd(c0, 2) + (r0 + 7)] = n(sl.newStore);  // 区经统筹新店招人
      // 门店位合计：实际 = 在岗合计 − 离职 − 新店招人；差异 = 标配合计 − 实际
      var cs = colAdd(c0, 1), ca = colAdd(c0, 2), cd = colAdd(c0, 3);
      var sTot = 0, aTot = 0;
      for (var k2 = 0; k2 < 4; k2++) { sTot += Number(std[SLOT_POS[k2]]) || 0; aTot += Number(act[SLOT_POS[k2]]) || 0; }
      var netSlot = aTot - (Number(sl.leave) || 0) - (Number(sl.newStore) || 0);
      A[ca + (r0 + 8)] = { f: 'SUM(' + ca + (r0 + 2) + ':' + ca + (r0 + 5) + ')-' + ca + (r0 + 6) + '-' + ca + (r0 + 7), v: netSlot };
      A[cd + (r0 + 8)] = { f: cs + (r0 + 8) + '-' + ca + (r0 + 8), v: sTot - netSlot };
    }

    // 1、区域全职工编制汇总 合计行：实际 = 各职级在岗合计 − 离职 − 新开业门店（与 A区经表 D6:D11 一致）
    var sumStdTot = 0, sumActOn = 0, sumLeave = 0;
    for (var si = 0; si < 20; si++) {
      var s2 = slots[si] || {}, ss = s2.std || {}, sa = s2.actual || {};
      for (var k3 = 0; k3 < 4; k3++) { sumStdTot += Number(ss[SLOT_POS[k3]]) || 0; sumActOn += Number(sa[SLOT_POS[k3]]) || 0; }
      sumLeave += Number(s2.leave) || 0;
    }
    var newStoresN = Number(sm.newStores) || 0;
    var sumNet = sumActOn - sumLeave - newStoresN;
    A['D12'] = { f: 'SUM(D6:D9)-D10-D11', v: sumNet };
    A['E12'] = { f: 'C12-D12', v: sumStdTot - sumNet };

    // 2、三个月内高级以上离职及异动清单
    var moves = report.moves || [];
    for (var m = 0; m < MOVE_MAX; m++) {
      var rm = MOVE_START + m, mv = moves[m] || {};
      A['B' + rm] = s(mv.store); A['D' + rm] = s(mv.person); A['E' + rm] = d(mv.date);
      A['G' + rm] = s(mv.successor); A['H' + rm] = s(mv.succStore); A['I' + rm] = s(mv.succNow);
      A['J' + rm] = s(mv.succNew); A['K' + rm] = s(mv.note);
    }
    // 3、新开店接任计划-管理组分配
    var mgmt = report.mgmt || [];
    for (var g = 0; g < MGMT_MAX; g++) {
      var rg = MGMT_START + g, mg = mgmt[g] || {};
      A['L' + rg] = s(mg.store); A['N' + rg] = d(mg.openDate); A['O' + rg] = s(mg.person);
      A['P' + rg] = s(mg.fromStore); A['Q' + rg] = s(mg.nowPos); A['R' + rg] = s(mg.futurePos);
      A['S' + rg] = s(mg.needTrain); A['T' + rg] = s(mg.comment);
    }
    // 4、新开店接任计划-全职工招募
    var hires = report.newHire || [];
    for (var h2 = 0; h2 < HIRE_MAX; h2++) {
      var rh2 = HIRE_START + h2, hr = hires[h2] || {};
      A['V' + rh2] = s(hr.store); A['X' + rh2] = d(hr.openDate); A['Y' + rh2] = s(hr.fromStore);
      A['Z' + rh2] = n(hr.count);
    }
    // 5、区域带训计划表：左（门店带训计划）B–H，右（区域统筹新店带训）I–O
    var plans = report.plans || [], rplans = report.regionPlans || [];
    for (var p = 0; p < PLAN_MAX; p++) {
      var rp = PLAN_START + p, pl = plans[p] || {}, rl = rplans[p] || {};
      A['B' + rp] = s(pl.store); A['C' + rp] = s(pl.trainee); A['D' + rp] = s(pl.trainer);
      A['E' + rp] = s(pl.level); A['F' + rp] = s(pl.cycle); A['G' + rp] = d(pl.start); A['H' + rp] = d(pl.end);
      A['I' + rp] = s(rl.store); A['J' + rp] = s(rl.trainee); A['K' + rp] = s(rl.trainer);
      A['L' + rp] = s(rl.level); A['M' + rp] = s(rl.cycle); A['N' + rp] = d(rl.start); A['O' + rp] = d(rl.end);
    }

    // B区域全职工盘点表（第 6–63 行，A–O 列）
    var roster = report.roster || [];
    for (var q = 0; q < ROSTER_MAX; q++) {
      var rr = ROSTER_START + q, ro = roster[q] || {};
      B['A' + rr] = { v: q + 1 };
      B['B' + rr] = s(ro.store);
      B['C' + rr] = s(ro.name);
      B['D' + rr] = s(ro.position);
      B['E' + rr] = d(ro.joinDate);
      B['F' + rr] = d(ro.posDate);
      B['G' + rr] = n(ro.age);
      B['H' + rr] = s(ro.edu);
      B['I' + rr] = s(ro.keyCultivate);
      B['J' + rr] = s(ro.cultivateLevel);
      B['K' + rr] = s(ro.storeEval);
      B['L' + rr] = s(ro.areaEval);
      B['M' + rr] = n(ro.potential);
      B['N' + rr] = s(ro.reserve);
      B['O' + rr] = s(ro.note);
    }
    return { A: A, B: B };
  }

  /* ---------- 改写 sheet XML ---------- */
  function patchSheetXml(xml, cells) {
    var doc = new DOMParser().parseFromString(xml, 'application/xml');
    if (doc.getElementsByTagName('parsererror').length) throw new Error('模板 XML 解析失败');
    var sheetData = doc.getElementsByTagNameNS(NS, 'sheetData')[0];
    if (!sheetData) throw new Error('模板缺少 sheetData');

    // 缓存现有单元格
    var map = {};
    var rows = sheetData.getElementsByTagNameNS(NS, 'row');
    for (var ri = 0; ri < rows.length; ri++) {
      var cs = rows[ri].getElementsByTagNameNS(NS, 'c');
      for (var ci = 0; ci < cs.length; ci++) {
        var ref = cs[ci].getAttribute('r');
        if (ref) map[ref] = cs[ci];
      }
    }

    function rowOf(num) {
      var all = sheetData.getElementsByTagNameNS(NS, 'row');
      for (var i = 0; i < all.length; i++) {
        if (String(all[i].getAttribute('r')) === String(num)) return all[i];
      }
      // 理论上不会走到这里（模板所有目标行均已存在）
      var nr = doc.createElementNS(NS, 'row');
      nr.setAttribute('r', String(num));
      sheetData.appendChild(nr);
      return nr;
    }

    function clearChildren(c) {
      while (c.firstChild) c.removeChild(c.firstChild);
    }

    Object.keys(cells).forEach(function (ref) {
      var spec = cells[ref];
      var c = map[ref];
      if (!c) {
        var rnum = ref.replace(/^[A-Z]+/, '');
        c = doc.createElementNS(NS, 'c');
        c.setAttribute('r', ref);
        rowOf(rnum).appendChild(c);
      }
      clearChildren(c);
      c.removeAttribute('t');
      if (spec.f) {
        var fe = doc.createElementNS(NS, 'f');
        fe.textContent = String(spec.f).replace(/^=/, '');
        c.appendChild(fe);
        var fv = null;
        if (spec.v !== null && spec.v !== undefined && spec.v !== '') {
          fv = doc.createElementNS(NS, 'v');
          fv.textContent = String(spec.v);
          c.appendChild(fv);
        }
        return;
      }
      if (spec.v === null || spec.v === undefined || spec.v === '') return; // 留空但保留 s 样式

      if (spec.date) {
        if (spec.v === null) return;
        var v1 = doc.createElementNS(NS, 'v');
        v1.textContent = String(spec.v);
        c.appendChild(v1);
        return;
      }
      if (typeof spec.v === 'number') {
        var v2 = doc.createElementNS(NS, 'v');
        v2.textContent = String(spec.v);
        c.appendChild(v2);
        return;
      }
      // 字符串：inlineStr，避免动 sharedStrings
      c.setAttribute('t', 'inlineStr');
      var is = doc.createElementNS(NS, 'is');
      var t = doc.createElementNS(NS, 't');
      t.setAttribute('xml:space', 'preserve');
      t.textContent = String(spec.v);
      is.appendChild(t);
      c.appendChild(is);
    });

    var out = new XMLSerializer().serializeToString(doc);
    if (out.indexOf('<?xml') !== 0) out = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n' + out;
    return out;
  }

  function toArrayBuffer(base64) {
    var bin = atob(base64), len = bin.length, bytes = new Uint8Array(len);
    for (var i = 0; i < len; i++) bytes[i] = bin.charCodeAt(i);
    return bytes;
  }

  function forceCalcOnLoad(zip) {
    var wb = zip.file('xl/workbook.xml');
    if (!wb) return Promise.resolve();
    return wb.async('string').then(function (xml) {
      var out = xml.replace(/<calcPr\b([^>]*?)\/>/, function (m, attrs) {
        if (/fullCalcOnLoad=/.test(attrs)) return '<calcPr' + attrs + '/>';
        return '<calcPr' + attrs + ' fullCalcOnLoad="1"/>';
      });
      zip.file('xl/workbook.xml', out);
    });
  }

  function buildStoreBase64(report, store) {
    return loadTemplate().then(function (buf) {
      return JSZip.loadAsync(buf);
    }).then(function (zip) {
      var f = zip.file('xl/worksheets/sheet1.xml');
      if (!f) throw new Error('模板中找不到 sheet1.xml');
      return f.async('string').then(function (xml) {
        var patched = patchSheetXml(xml, buildStoreCells(report, store));
        zip.file('xl/worksheets/sheet1.xml', patched);
        return forceCalcOnLoad(zip);
      }).then(function () {
        return zip.generateAsync({ type: 'base64', compression: 'DEFLATE', compressionOptions: { level: 6 } });
      });
    });
  }

  function buildAreaBase64(report, area) {
    return loadAreaTemplate().then(function (buf) {
      return JSZip.loadAsync(buf);
    }).then(function (zip) {
      var fa = zip.file('xl/worksheets/sheet3.xml');
      var fb = zip.file('xl/worksheets/sheet4.xml');
      if (!fa || !fb) throw new Error('模板中找不到 sheet3/sheet4');
      var cells = buildAreaCells(report, area);
      return fa.async('string').then(function (xA) {
        return fb.async('string').then(function (xB) {
          zip.file('xl/worksheets/sheet3.xml', patchSheetXml(xA, cells.A));
          zip.file('xl/worksheets/sheet4.xml', patchSheetXml(xB, cells.B));
          return forceCalcOnLoad(zip);
        });
      }).then(function () {
        return zip.generateAsync({ type: 'base64', compression: 'DEFLATE', compressionOptions: { level: 6 } });
      });
    });
  }

  function triggerDownload(base64, filename) {
    var bytes = toArrayBuffer(base64);
    var blob = new Blob([bytes], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 3000);
  }

  function downloadStore(report, store) {
    return buildStoreBase64(report, store).then(function (b64) {
      triggerDownload(b64, (store.short || '门店') + '-' + (report.month || '1月') + '人才盘点表.xlsx');
    });
  }
  function downloadArea(report, area) {
    return buildAreaBase64(report, area).then(function (b64) {
      triggerDownload(b64, ((area && (area.short || area.name)) || '小区') + '-' + (report.month || '1月') + '区经人才盘点表.xlsx');
    });
  }

  /* ---------- 读回门店导出的 xlsx（导入汇总用） ---------- */
  function readCellsFromXml(xml, shared) {
    var doc = new DOMParser().parseFromString(xml, 'application/xml');
    if (doc.getElementsByTagName('parsererror').length) throw new Error('文件解析失败');
    var cells = {};
    var cs = doc.getElementsByTagName('c');
    for (var i = 0; i < cs.length; i++) {
      var c = cs[i], ref = c.getAttribute('r'), t = c.getAttribute('t');
      if (!ref) continue;
      if (c.getElementsByTagName('f').length) continue; // 公式不取缓存
      var vEl = c.getElementsByTagName('v')[0];
      var isEl = c.getElementsByTagName('is')[0];
      var val = '';
      if (t === 's') {
        var idx = vEl ? Number(vEl.textContent) : -1;
        val = idx >= 0 ? (shared[idx] || '') : '';
      } else if (t === 'inlineStr') {
        val = isEl ? isEl.textContent : (vEl ? vEl.textContent : '');
      } else {
        val = vEl ? vEl.textContent : '';
      }
      cells[ref] = val;
    }
    return cells;
  }

  function parseStoreWorkbook(arrayBuffer) {
    return JSZip.loadAsync(arrayBuffer).then(function (zip) {
      var ssFile = zip.file('xl/sharedStrings.xml');
      var sheetFile = zip.file('xl/worksheets/sheet1.xml');
      if (!sheetFile) throw new Error('文件中找不到工作表（sheet1.xml）');
      return Promise.all([
        ssFile ? ssFile.async('string') : Promise.resolve(''),
        sheetFile.async('string')
      ]).then(function (arr) {
        var ssXml = arr[0], xml = arr[1];
        var shared = [];
        if (ssXml) {
          var sdoc = new DOMParser().parseFromString(ssXml, 'application/xml');
          var sis = sdoc.getElementsByTagName('si');
          for (var i = 0; i < sis.length; i++) {
            var ts = sis[i].getElementsByTagName('t'), buf = '';
            for (var j = 0; j < ts.length; j++) buf += ts[j].textContent;
            shared.push(buf);
          }
        }
        var cells = readCellsFromXml(xml, shared);
        return cellsToStoreReport(cells);
      });
    });
  }

  function numOr(v) {
    if (v === '' || v === undefined || v === null) return '';
    var x = Number(v);
    return isFinite(x) ? x : '';
  }
  function serialToDate(v) {
    var x = Number(v);
    if (!isFinite(x) || !x) return '';
    var dt = new Date(EPOCH + x * 86400000);
    var p = function (k) { return k < 10 ? '0' + k : '' + k; };
    return dt.getUTCFullYear() + '-' + p(dt.getUTCMonth() + 1) + '-' + p(dt.getUTCDate());
  }
  function textOr(v) { return v === undefined || v === null ? '' : String(v); }

  function cellsToStoreReport(cells) {
    var title = textOr(cells['B2']);
    var shopName = title.split('---')[0] || '';
    var report = {
      month: '1月', updatedAt: Date.now(),
      std: {}, actual: {}, plans: [], staff: [], helpers: []
    };
    var mt = /(\d{1,2})月/.exec(title);
    if (mt) report.month = mt[1] + '月';
    report.std = { '店长': numOr(cells['C6']), '主管': numOr(cells['C7']), '师傅': numOr(cells['C8']), '全职': numOr(cells['C9']) };
    report.actual = {
      '店长': numOr(cells['D6']), '主管': numOr(cells['D7']), '师傅': numOr(cells['D8']), '全职': numOr(cells['D9']),
      '离职': numOr(cells['D10']), '新店': numOr(cells['D11']), '计划招募': numOr(cells['H6'])
    };
    var i, r;
    for (i = 0; i < 7; i++) {
      r = 6 + i;
      var p = {
        name: textOr(cells['I' + r]), trainer: textOr(cells['J' + r]), level: textOr(cells['K' + r]),
        cycle: textOr(cells['L' + r]), start: serialToDate(cells['M' + r]), end: serialToDate(cells['N' + r]),
        note: textOr(cells['O' + r])
      };
      if (p.name || p.trainer || p.level || p.cycle || p.start || p.end) report.plans.push(p);
    }
    for (i = 0; i < 13; i++) {
      r = 19 + i;
      var st = {
        name: textOr(cells['C' + r]), position: textOr(cells['D' + r]),
        joinDate: serialToDate(cells['E' + r]), posDate: serialToDate(cells['F' + r]),
        age: numOr(cells['G' + r]), edu: textOr(cells['H' + r]),
        keyCultivate: textOr(cells['I' + r]), cultivateLevel: textOr(cells['J' + r]),
        storeEval: textOr(cells['K' + r]), areaEval: textOr(cells['L' + r]),
        potential: numOr(cells['M' + r]), reserve: textOr(cells['N' + r]), note: textOr(cells['O' + r])
      };
      if (st.name || st.position || st.joinDate) report.staff.push(st);
    }
    for (i = 0; i < 13; i++) {
      r = 38 + i;
      var h = {
        name: textOr(cells['C' + r]),
        mon: textOr(cells['D' + r]), tue: textOr(cells['E' + r]), wed: textOr(cells['F' + r]),
        thu: textOr(cells['G' + r]), fri: textOr(cells['H' + r]), sat: textOr(cells['I' + r]), sun: textOr(cells['J' + r]),
        weekHours: numOr(cells['K' + r]), monthHours: numOr(cells['L' + r]), note: textOr(cells['M' + r])
      };
      if (h.name) report.helpers.push(h);
    }
    return { shopName: shopName, title: title, report: report };
  }

  global.TalentHours = {
    DAY_KEYS: HELPER_DAY_KEYS,
    parseShiftRanges: parseShiftRanges,
    normShift: normShift,
    shiftHours: shiftHours,
    weekHours: weekHours,
    monthHours: monthHours,
    monthWeekdayCounts: monthWeekdayCounts,
    roundHours: roundHours
  };
  global.TalentExport = {
    loadTemplate: loadTemplate,
    loadAreaTemplate: loadAreaTemplate,
    buildStoreCells: buildStoreCells,
    buildAreaCells: buildAreaCells,
    patchSheetXml: patchSheetXml,
    buildStoreBase64: buildStoreBase64,
    buildAreaBase64: buildAreaBase64,
    downloadStore: downloadStore,
    downloadArea: downloadArea,
    parseStoreWorkbook: parseStoreWorkbook,
    AREA_LAYOUT: {
      SLOT_COLS: SLOT_COLS, SLOT_BANDS: SLOT_BANDS, SLOT_POS: SLOT_POS,
      MOVE_START: MOVE_START, MOVE_MAX: MOVE_MAX,
      MGMT_START: MGMT_START, MGMT_MAX: MGMT_MAX,
      HIRE_START: HIRE_START, HIRE_MAX: HIRE_MAX,
      PLAN_START: PLAN_START, PLAN_MAX: PLAN_MAX,
      ROSTER_START: ROSTER_START, ROSTER_MAX: ROSTER_MAX
    }
  };
})(typeof window !== 'undefined' ? window : this);
