
(function () {
  // mobile menu
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('menu');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
  }

  // footer year
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // filter buttons (freelancers and portfolio)
  var buttons = document.querySelectorAll('.filter');
  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var f = btn.getAttribute('data-filter');
      buttons.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('on', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      document.querySelectorAll('.filterable').forEach(function (el) {
        el.hidden = !(f === 'all' || el.getAttribute('data-cat') === f);
      });
    });
  });

  // contact form validation
  var form = document.getElementById('contact-form');
  if (form) {
    var rules = {
      name: function (v) { return v.trim().length >= 2 ? '' : 'Please enter your name.'; },
      email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Please enter a valid email address.'; },
      type: function (v) { return v ? '' : 'Please choose what you need.'; },
      message: function (v) { return v.trim().length >= 10 ? '' : 'Please write at least a short sentence about the project.'; }
    };
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      Object.keys(rules).forEach(function (k) {
        var field = form.elements[k];
        var msg = rules[k](field.value);
        document.getElementById('err-' + k).textContent = msg;
        field.classList.toggle('bad', !!msg);
        if (msg) ok = false;
      });
      var note = document.getElementById('form-ok');
      if (ok) {
        if (window.buildSend) window.buildSend(form);
        note.hidden = false;
      } else {
        note.hidden = true;
        var first = form.querySelector('.bad');
        if (first) first.focus();
      }
    });
  }
})();

(function () {
  var WA_NUMBER = '923000000000'; // your WhatsApp number with country code, no plus sign
  var NL = String.fromCharCode(10);
  document.querySelectorAll('[data-wa]').forEach(function (a) { a.href = 'https://wa.me/' + WA_NUMBER; });

  window.buildSend = function (form) {
    var v = function (n) { return form.elements[n].value.trim(); };
    var msg = 'New project brief' + NL + 'Name: ' + v('name') + NL + 'Email: ' + v('email') + NL + 'Need: ' + v('type') + NL + 'Budget: ' + (v('budget') || 'not sure yet') + NL + NL + v('message');
    document.getElementById('wa-send').href = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(msg);
    document.getElementById('mail-send').href = 'mailto:hello@workline.example?subject=' + encodeURIComponent('Project brief: ' + v('type')) + '&body=' + encodeURIComponent(msg);
  };

  var q = new URLSearchParams(location.search);
  var f = document.getElementById('contact-form');
  if (f) {
    if (q.get('type')) f.elements.type.value = q.get('type');
    if (q.get('budget')) f.elements.budget.value = q.get('budget');
    if (q.get('freelancer')) f.elements.message.value = 'I would like to work with ' + q.get('freelancer') + '. ';
  }

  var est = document.getElementById('estimator');
  if (est) {
    var base = { 'Website or app': [25000, 60000], 'Design': [6000, 20000], 'Writing': [5000, 15000], 'Marketing': [15000, 40000], 'Video editing': [4000, 15000], 'Virtual assistant': [10000, 30000] };
    var fmt = function (n) { return 'PKR ' + (Math.round(n / 500) * 500).toLocaleString('en-US'); };
    var update = function () {
      var svc = document.getElementById('e-svc').value;
      var m = parseFloat(document.getElementById('e-scope').value) * parseFloat(document.getElementById('e-rush').value);
      var lo = base[svc][0] * m, hi = base[svc][1] * m;
      document.getElementById('e-range').textContent = fmt(lo) + ' to ' + fmt(hi);
      document.getElementById('e-link').href = 'contact.html?type=' + encodeURIComponent(svc) + '&budget=' + Math.round(lo / 500) * 500;
    };
    est.addEventListener('change', update);
    est.addEventListener('submit', function (e) { e.preventDefault(); });
    update();
  }
})();
