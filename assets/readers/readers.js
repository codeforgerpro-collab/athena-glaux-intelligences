/* READERS-2: filters and the five kinds of exercise. Nothing is sent, stored or counted. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  if (!$('.rdp')) return;
  var holder = $('.rdp[lang]'), el = (holder ? holder.getAttribute('lang') : document.documentElement.lang || 'en').slice(0, 2) === 'el';
  var T = el ? { b1: ' βιβλίο', b: ' βιβλία', of: ' από ', yes: 'Ναι. ', no: 'Το βιβλίο θα έλεγε: ', all: '. Το βλέπετε όπως το βιβλίο.', some: '. Εκεί που διαφωνείτε αξίζει η συζήτηση.', c: 'Αντιγράφηκε.', cn: 'Ο φυλλομετρητής δεν το επέτρεψε. Τυπώστε τη σελίδα.',
    A: 'Επιλογή Α', B: 'Επιλογή Β', s1: '. Το κρίνει ο λόγος ', sr: 'ο λόγος σας', tie: 'Κανένας λόγος σας δεν τις ξεχωρίζει. Ο κανόνας λέει: στρίψτε ένα νόμισμα.' }
    : { b1: ' book', b: ' books', of: ' of ', yes: 'Yes. ', no: 'The book would say: ', all: '. You see it as the book does.', some: '. The ones you\'d argue about are the ones to talk over.', c: 'Copied.', cn: 'Your browser didn\'t allow it. Print instead.',
      A: 'Option A', B: 'Option B', s1: '. This settles it: reason ', sr: 'your reason', tie: 'None of your reasons tells them apart. The rule says: toss a coin.' };
  var num = function (x) { var s = x.toFixed(2); return el ? s.replace('.', ',') : s; };
  var flat = function (s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ς/g, 'σ'); };
  $$('.rd-print').forEach(function (b) { b.addEventListener('click', function () { window.print(); }); });

  var q = $('#rd-q');
  if (q) {
    var f = 'all', books = $$('.rd-book').map(function (e) { return { e: e, w: flat(e.dataset.w) }; });
    var draw = function () {
      var t = flat(q.value.trim()).split(/\s+/).filter(Boolean), n = 0;
      books.forEach(function (b) {
        var s = b.e.dataset.s, ok = (f === 'all' || (f === 'read' && s === 'read') || (f === 'guide' && b.e.dataset.g === '1') || (f === 'soon' && s !== 'read')) && t.every(function (x) { return b.w.indexOf(x) >= 0; });
        b.e.hidden = !ok; if (ok) n++;
      });
      $$('.rd-cat').forEach(function (c) { c.hidden = !$('.rd-book:not([hidden])', c); });
      $('#rd-none').hidden = n > 0; $('#rd-cnt').textContent = (f === 'all' && !t.length) ? '' : n + (n === 1 ? T.b1 : T.b);
    };
    var pick = function (v) { f = v; $$('.rd-seg button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.f === v)); }); draw(); };
    $$('.rd-seg button').forEach(function (b) { b.addEventListener('click', function () { pick(b.dataset.f); }); });
    q.addEventListener('input', draw);
    $('#rd-reset').addEventListener('click', function () { q.value = ''; pick('all'); q.focus(); });
    $$('.rd-doors a').forEach(function (a) { a.addEventListener('click', function () { q.value = ''; pick('all'); }); });
  }

  var t = $('#rd-try'); if (!t) return;
  var k = t.dataset.k, d = JSON.parse(t.dataset.d), res = $('.rd-res', t);
  if (k === 'note') {
    $('.rd-copy', t).addEventListener('click', function () {
      var out = $('.rd-tt', t).textContent + '\n' + $('h1').textContent + '\n\n' + $$('.rd-f', t).map(function (l) { return $('b', l).textContent + ': ' + $('span', l).textContent + '\n' + ($('textarea', l).value.trim() || '-'); }).join('\n\n');
      var say = function (m) { $('.rd-said', t).textContent = m; };
      if (navigator.clipboard) navigator.clipboard.writeText(out).then(function () { say(T.c); }, function () { say(T.cn); }); else say(T.cn);
    });
  }
  if (k === 'checks') {
    t.addEventListener('change', function () {
      var n = $$('input:checked', t).length, m = '';
      d.levels.forEach(function (l) { if (n >= l[0]) m = l[1]; });
      res.textContent = n + T.of + d.items.length + '. ' + m;
    });
  }
  if (k === 'sort') {
    t.addEventListener('click', function (ev) {
      var b = ev.target.closest('.rd-bins button'); if (!b) return;
      var li = b.closest('li'), bs = $$('button', li), a = +li.dataset.a, i = bs.indexOf(b);
      if (li.dataset.done) return;
      li.dataset.done = '1'; if (i === a) li.dataset.ok = '1';
      b.setAttribute('aria-pressed', 'true'); b.classList.add(i === a ? 'right' : 'wrong'); bs[a].classList.add('right');
      bs.forEach(function (x) { x.setAttribute('aria-disabled', 'true'); });
      var w = $('.rd-why', li); w.textContent = (i === a ? T.yes : T.no + bs[a].textContent + '. ') + w.textContent; w.hidden = false;
      var all = $$('.rd-sort li', t), done = all.filter(function (x) { return x.dataset.done; }).length, ok = all.filter(function (x) { return x.dataset.ok; }).length;
      if (done === all.length) res.textContent = ok + T.of + all.length + (ok === all.length ? T.all : T.some);
    });
  }
  if (k === 'brier') {
    var p = $('#rd-pr'), up = function () { var x = +p.value / 100; $('#rd-po').textContent = p.value + '%'; $('#rd-by').textContent = num((1 - x) * (1 - x)); $('#rd-bn').textContent = num(x * x); };
    p.addEventListener('input', up); up();
  }
  if (k === 'ttb') {
    var go = function () {
      var nm = { a: $('#rd-oa').value.trim() || T.A, b: $('#rd-ob').value.trim() || T.B }, m = '';
      $$('.rd-cue', t).some(function (c, i) {
        var on = $('button[aria-pressed=true]', c); if (!on) return true;
        if (on.dataset.v !== '0') { m = nm[on.dataset.v] + T.s1 + (i + 1) + ', ' + ($('input', c).value.trim() || T.sr) + '.'; return true; }
        if (i === 2) m = T.tie;
        return false;
      });
      res.textContent = m;
    };
    t.addEventListener('click', function (ev) { var b = ev.target.closest('.rd-cue button'); if (!b) return; $$('button', b.parentNode).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); go(); });
    t.addEventListener('input', go);
  }
})();
