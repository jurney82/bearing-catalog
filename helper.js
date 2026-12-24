/* © 2026 태광베어링 · 검색 도우미: 시리즈·숫자·부품 이름으로 찾기 + 새 버전 알림 */
(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var nz = function (s) { return String(s || '').toUpperCase().replace(/[\s\-_.·\/×*]/g, ''); };
  var WORDS = [
    [/^(cam\s*follower|캠\s*(팔로워|플로워|팔로우|플로우|팔로우어))$/i, '캠팔로워 시리즈', ['CF', 'CFH', 'CFS', 'CFE', 'KR', 'KRV', 'NUKR', 'FCR', 'FCJ', 'CR']],
    [/^(roller\s*follower|롤러\s*(팔로워|플로워|팔로우))$/i, '롤러팔로워 시리즈', ['NAST', 'RNAST', 'NART', 'NURT', 'NATR', 'NATV', 'NUTR', 'FYCR']],
    [/^(니들|니들\s*(베어링|롤러)|needle)$/i, '니들베어링 시리즈', ['HK', 'BK', 'TLA', 'TA', 'NA', 'RNA', 'NK', 'NKI', 'TAF', 'TAFI', 'K', 'KT', 'AXK']],
    [/^(플러머|플러머\s*블록|하우징|plummer)$/i, '플러머 블록 시리즈', ['SN', 'SD', 'SG']],
    [/^(어댑터|아답터|아답타|슬리브|해체\s*슬리브|adapter)$/i, '어댑터·해체슬리브', ['H', 'AH', 'AHX']],
    [/^(원웨이|원웨이\s*(클러치|베어링)|일방향\s*클러치)$/i, '원웨이 클러치', ['HF', 'HFL', 'FC', 'FCL', 'RC']],
    [/^(테이퍼|테이퍼\s*(롤러)?\s*베어링|taper)$/i, '테이퍼롤러베어링', ['HR', 'LM', 'JLM']],
    [/^(앵귤러|앵귤러\s*(볼)?\s*베어링|angular)$/i, '앵귤러 볼베어링 형번 예', null, ['7000A', '7200A', '7300A', '7000C', '7200C', '7900C']],
    [/^(볼\s*스크류|볼\s*나사)?\s*(서포트|써포트|support)(\s*베어링)?$/i, '볼나사 서포트 베어링', null, ['15TAC47C', '17TAC47C', '20TAC47C', '25TAC62C', '30TAC62C', '35TAC72C', '40TAC90C']]
  ];
  var idx = null;
  function build() {
    if (idx) return idx;
    var S = window.BRG_SPECS; if (!S || !S.length) return null;
    var ser = {}, all = {}, list = [];
    S.forEach(function (r) {
      var k = nz(r.m); if (all[k]) return; all[k] = 1;
      var p = (/^[A-Z]+/.exec(k) || [''])[0]; list.push([p, r.m, k.slice(p.length)]);
      if (p) (ser[p] = ser[p] || []).push(r.m);
    });
    return idx = { ser: ser, list: list };
  }
  function chips(a) { return '<div class="chips" style="display:flex;flex-wrap:wrap;gap:6px">' + a.map(function (b) { return '<button type="button" class="chip mono" style="min-height:38px;padding:6px 12px" data-hq="' + esc(b) + '">' + esc(b) + '</button>'; }).join('') + '</div>'; }
  var num = function (x) { return +(/\d+/.exec(x) || [0])[0]; };
  function suggest(q) {
    var I = build(); if (!I) return ''; q = q.trim(); var k = nz(q), i;
    for (i = 0; i < WORDS.length; i++) if (WORDS[i][0].test(q)) return '<h2>' + WORDS[i][1] + '</h2>' + chips(WORDS[i][3] || WORDS[i][2].filter(function (p) { return I.ser[p]; }));
    if (/^[A-Z]{1,5}$/.test(k) && I.ser[k]) {
      var g = {}, a = I.ser[k].filter(function (b) { var m = /^[A-Z]+\s?-?\d+(\/\d+)?/.exec(b); m = m ? m[0] : b; if (g[m]) return 0; return g[m] = 1; });
      var sz = Object.keys(g).sort(function (x, y) { return num(x) - num(y); });
      return '<h2>' + esc(k) + ' 형번 바로 고르기 <span class="hint" style="font-weight:400">' + I.ser[k].length + '개' + (sz.length > 80 ? ' · 숫자를 더 넣으면 좁혀집니다' : '') + '</span></h2>' + chips(sz.slice(0, 80));
    }
    if (/^\d{2,4}$/.test(k)) {
      var h = I.list.filter(function (r) { return r[2].indexOf(k) === 0 && r[2] !== k; }); if (!h.length) return '';
      var own = h.filter(function (r) { return !r[0]; }).slice(0, 24), o = {}; h.forEach(function (r) { if (r[0]) (o[r[0]] = o[r[0]] || []).push(r[1]); });
      var ks = Object.keys(o).sort(function (x, y) { return o[y].length - o[x].length; }).slice(0, 8);
      return '<h2>「' + esc(q) + '」로 시작하는 형번</h2>' + (own.length ? chips(own.map(function (r) { return r[1]; })) : '') + ks.map(function (p) { return '<div style="height:6px"></div>' + chips(o[p].slice(0, 8)); }).join('');
    }
    return '';
  }
  function paint() {
    var R = $('#results'), q = $('#q'); if (!R || !q) return;
    var old = $('#hint-panel'), h = q.value.trim().length > 0 ? suggest(q.value) : '';
    if (!h) { if (old) old.remove(); return; }
    if (old && old.dataset.q === q.value && R.firstElementChild === old) return;
    if (old) old.remove();
    var d = document.createElement('div'); d.id = 'hint-panel'; d.className = 'panel'; d.dataset.q = q.value; d.innerHTML = h; R.insertBefore(d, R.firstChild);
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-hq]'); if (!b) return;
    var q = $('#q'); q.value = b.dataset.hq; q.dispatchEvent(new Event('input', { bubbles: true })); window.scrollTo({ top: 0 });
  });
  function start() {
    var R = $('#results'); if (!R) return; var w = 0;
    new MutationObserver(function () { if (!w) { w = 1; Promise.resolve().then(function () { w = 0; paint(); }); } }).observe(R, { childList: true });
    var q = $('#q'); if (q) q.addEventListener('input', function () { setTimeout(paint, 260); });
  }
  function bar() {
    if ($('#newver')) return;
    var d = document.createElement('div'); d.id = 'newver';
    d.style.cssText = 'position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:90;background:#0b5c8f;color:#fff;border-radius:10px;padding:10px 14px;display:flex;gap:12px;align-items:center;justify-content:space-between;font-size:14px;box-shadow:0 6px 24px rgba(0,0,0,.25);max-width:520px;margin:0 auto';
    d.innerHTML = '<span>앱이 새로 바뀌었습니다.</span><button type="button" style="border:0;border-radius:6px;padding:7px 14px;background:#fff;color:#0b5c8f;font-weight:700">새로 열기</button>';
    d.querySelector('button').onclick = function () { fetch(location.pathname, { cache: 'reload' }).catch(function () {}).then(function () { location.reload(); }); };
    document.body.appendChild(d);
  }
  var last = 0;
  function check() {
    if (!window.APP_VER || !/^https?:/.test(location.protocol) || Date.now() - last < 60000) return; last = Date.now();
    fetch('version.json', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (j) { if (j.v && j.v !== window.APP_VER) bar(); }).catch(function () {});
  }
  document.addEventListener('visibilitychange', function () { if (!document.hidden) check(); });
  if ('serviceWorker' in navigator && /^https?:/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(function () {});
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  setTimeout(check, 4000);
  /* 3. 업무 현황판에서 #q=형번 으로 열면 바로 검색 ------------------- */
  (function () {
    var m = /[#&]q=([^&]+)/.exec(location.hash); if (!m) return; var v = ''; try { v = decodeURIComponent(m[1]).slice(0, 60); } catch (e) { return; }
    history.replaceState(null, '', location.pathname + location.search);
    var n = 0, t = setInterval(function () {
      if (++n > 2400) return clearInterval(t);
      if ($('#gate') || !window.BRG_SPECS || !$('#t-search') || !$('#q')) return; clearInterval(t);
      $('#t-search').click(); setTimeout(function () { var q = $('#q'); q.value = v; q.dispatchEvent(new Event('input', { bubbles: true })); window.scrollTo({ top: 0 }); }, 120);
    }, 250);
  })();
})();
