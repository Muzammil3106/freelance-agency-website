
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
        note.hidden = false;
        form.reset();
      } else {
        note.hidden = true;
        var first = form.querySelector('.bad');
        if (first) first.focus();
      }
    });
  }
})();
