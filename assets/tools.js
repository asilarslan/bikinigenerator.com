// Swimwear size chart and swimsuit finder quiz (everything runs in the browser).
(function () {
  var s = document.querySelector('[data-sizes]');
  if (s) {
    var D = JSON.parse(s.querySelector('.sz-data').textContent);
    var cat = s.querySelector('[data-cat]'), sys = s.querySelector('[data-sys]'), size = s.querySelector('[data-size]'), so = s.querySelector('[data-out]');
    function fill(sel, items) { sel.innerHTML = ''; items.forEach(function (v, i) { var o = document.createElement('option'); o.value = i; o.textContent = v; sel.appendChild(o); }); }
    function setCat() {
      var d = D[cat.value]; fill(sys, d.cols); setSys();
      s.querySelectorAll('[data-tbl]').forEach(function (t) { t.hidden = t.dataset.tbl !== cat.value; });
    }
    function setSys() { var d = D[cat.value], c = +sys.value; fill(size, d.rows.map(function (r) { return r[c]; })); size.selectedIndex = Math.min(3, d.rows.length - 1); show(); }
    function show() {
      var d = D[cat.value], r = d.rows[+size.value], c = +sys.value;
      so.innerHTML = d.cols.map(function (h, i) { return '<div class="' + (i === c ? 'on' : '') + '"><span>' + h + '</span><b>' + r[i] + '</b></div>'; }).join('');
      s.querySelectorAll('[data-tbl="' + cat.value + '"] tbody tr').forEach(function (tr, i) { tr.classList.toggle('hl', i === +size.value); });
    }
    cat.addEventListener('change', setCat); sys.addEventListener('change', setSys); size.addEventListener('change', show);
    setCat();
  }
  var qz = document.querySelector('[data-quiz]');
  if (qz) {
    var QD = JSON.parse(qz.querySelector('.quiz-data').textContent), qo = qz.querySelector('[data-out]'), rs = qz.querySelector('[data-reset]');
    var qe = function (s) { var x = document.createElement('div'); x.textContent = s; return x.innerHTML; };
    qz.querySelector('[data-go]').addEventListener('click', function () {
      var tally = {}, order = [];
      qz.querySelectorAll('input[type=radio]:checked').forEach(function (r) {
        if (!(r.value in tally)) { tally[r.value] = 0; order.push(r.value); }
        tally[r.value]++;
      });
      if (!order.length) { var f = qz.querySelector('.chk-q'); if (f) f.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
      var best = order.reduce(function (a, b) { return tally[b] > tally[a] ? b : a; });
      var r = QD.res[best];
      qo.hidden = false;
      qo.innerHTML = '<div class="qres">' + (r.img ? '<img src="/assets/img/' + r.img + '.webp" alt="" width="120" height="120">' : '') +
        '<div><div>' + qe(QD.result) + '</div><div class="lvl">' + qe(r.h) + '</div><p>' + qe(r.p) + '</p>' +
        '<a class="btn btn-primary" href="' + r.u + '">' + qe(QD.read) + ' →</a></div></div>';
      if (rs) rs.hidden = false;
      qo.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
    if (rs) rs.addEventListener('click', function () {
      qz.querySelectorAll('input[type=radio]').forEach(function (r) { r.checked = false; });
      qo.hidden = true; rs.hidden = true; qz.scrollIntoView({ behavior: 'smooth' });
    });
  }
})();
