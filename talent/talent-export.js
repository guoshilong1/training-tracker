/* 人才盘点系统 · 导出模块
 * 思路：不重建工作簿，直接在原 xlsx 母版（templates/store-template.xlsx）的 sheet XML 上
 * 写入目标单元格的值（保留原样式、合并、公式、下拉校验、批注、图形），再原样打包，
 * 保证下载后的文件与模板版式一致。
 */
(function (global) {
  var NS = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main';
  var TEMPLATE_URL = 'templates/store-template.xlsx?v=20270101';
  var EPOCH = Date.UTC(1899, 11, 30); // Excel 序列号 1 = 1900-01-01，1899-12-30 为零点
  var tplCache = null;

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

  function loadTemplate() {
    if (tplCache) return Promise.resolve(tplCache);
    return fetch(TEMPLATE_URL).then(function (res) {
      if (!res.ok) throw new Error('模板加载失败 HTTP ' + res.status);
      return res.arrayBuffer();
    }).then(function (buf) { tplCache = buf; return buf; });
  }

  /* ---------- 生成单元格值表 ---------- */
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
      cells['D' + rh] = s(h.mon); cells['E' + rh] = s(h.tue); cells['F' + rh] = s(h.wed);
      cells['G' + rh] = s(h.thu); cells['H' + rh] = s(h.fri); cells['I' + rh] = s(h.sat);
      cells['J' + rh] = s(h.sun);
      cells['K' + rh] = n(h.weekHours);
      cells['L' + rh] = n(h.monthHours);
      cells['M' + rh] = s(h.note);
    }
    return cells;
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

  function buildStoreBase64(report, store) {
    return loadTemplate().then(function (buf) {
      return JSZip.loadAsync(buf);
    }).then(function (zip) {
      var f = zip.file('xl/worksheets/sheet1.xml');
      if (!f) throw new Error('模板中找不到 sheet1.xml');
      return f.async('string').then(function (xml) {
        var patched = patchSheetXml(xml, buildStoreCells(report, store));
        zip.file('xl/worksheets/sheet1.xml', patched);
        return zip.generateAsync({ type: 'base64', compression: 'DEFLATE', compressionOptions: { level: 6 } });
      });
    });
  }

  function downloadStore(report, store) {
    return buildStoreBase64(report, store).then(function (b64) {
      var bin = atob(b64), len = bin.length, bytes = new Uint8Array(len);
      for (var i = 0; i < len; i++) bytes[i] = bin.charCodeAt(i);
      var blob = new Blob([bytes], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = (store.short || '门店') + '-' + (report.month || '1月') + '人才盘点表.xlsx';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 3000);
    });
  }

  global.TalentExport = {
    loadTemplate: loadTemplate,
    buildStoreCells: buildStoreCells,
    patchSheetXml: patchSheetXml,
    buildStoreBase64: buildStoreBase64,
    downloadStore: downloadStore
  };
})(typeof window !== 'undefined' ? window : this);
