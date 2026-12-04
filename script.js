/* VriddhiFilms Studio — interactivity (multi-page site).
   Every feature runs only on the pages that have its elements:
   nav + reveal on all pages, lightbox on gallery, estimator on
   estimator, booking form on booking. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var fmt = function (n) { return '₹' + n.toLocaleString('en-IN'); };

  /* navbar scroll + back-to-top (every page; the active nav link is
     set in each page's HTML, not by scroll position) */
  var nav = document.querySelector('.nav'), topBtn = $('topBtn');
  function onScroll() {
    var y = window.scrollY;
    if (nav) nav.classList.toggle('scrolled', y > 60);
    if (topBtn) topBtn.classList.toggle('show', y > 400);
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  if (topBtn) topBtn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  /* hamburger */
  var burger = $('burger'), links = $('navLinks');
  if (burger && links) {
    burger.addEventListener('click', function () { links.classList.toggle('open'); });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { links.classList.remove('open'); });
    });
  }

  /* scroll reveal (guarded: older browsers without IO still show content) */
  var revealEls = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* gallery lightbox (gallery page only) */
  var lb = $('lightbox'), lbImg = $('lbImg');
  if (lb && lbImg) {
    document.querySelectorAll('.gal img').forEach(function (im) {
      im.addEventListener('click', function () {
        lbImg.src = im.src; lbImg.alt = im.alt; lb.hidden = false;
      });
    });
    $('lbClose').addEventListener('click', function () { lb.hidden = true; });
    lb.addEventListener('click', function (e) { if (e.target === lb) lb.hidden = true; });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') lb.hidden = true; });
  }

  /* ---- price estimator (estimator page only) ----
     total = package base x event multiplier + add-ons, then +18% GST */
  var GST = 0.18, HOUR = 3000;
  if ($('evType') && $('evPack')) {
    function estimate() {
      var mult = parseFloat($('evType').value), base = parseFloat($('evPack').value);
      var out = $('estOut');
      if (isNaN(mult) || isNaN(base)) {
        out.innerHTML = '<p class="muted">Select an event and a package to see your estimate.</p>';
        return null;
      }
      var add = 0, lines = [];
      if ($('adDrone').checked) { add += 8000; lines.push('4K Drone Coverage — ₹8,000'); }
      if ($('adPre').checked) { add += 12000; lines.push('Pre-Wedding Shoot — ₹12,000'); }
      if ($('adTeaser').checked) { add += 5000; lines.push('Same-Day Teaser — ₹5,000'); }
      var hrs = parseInt($('evHours').value, 10) || 0;
      if (hrs > 0) { add += hrs * HOUR; lines.push('Extra ' + hrs + ' hour(s) — ' + fmt(hrs * HOUR)); }
      var pkg = Math.round(base * mult), sub = pkg + add, tax = Math.round(sub * GST);
      out.innerHTML =
        '<p>Package (' + $('evPack').selectedOptions[0].text.split(' — ')[0] + ' × ' + mult + ') — <b>' + fmt(pkg) + '</b></p>' +
        (lines.length ? lines.map(function (l) { return '<p>' + l + '</p>'; }).join('') : '<p>No add-ons selected.</p>') +
        '<p>Subtotal — <b>' + fmt(sub) + '</b></p>' +
        '<p>GST (18%) — <b>' + fmt(tax) + '</b></p>' +
        '<p class="tot">Estimated Total — ' + fmt(sub + tax) + '</p>' +
        '<p class="muted">Final quote confirmed on WhatsApp after checking your date.</p>' +
        '<p><a class="btn" href="booking.html">Book This Package →</a></p>';
      return sub + tax;
    }
    ['evType', 'evPack', 'adDrone', 'adPre', 'adTeaser', 'evHours'].forEach(function (id) {
      $(id).addEventListener('change', estimate);
    });
    $('estBtn').addEventListener('click', estimate);
  }

  /* ---- booking form (booking page only) ----
     When Supabase is wired up (auth.js loaded + configured), booking
     needs an account: guests are sent to login.html and their filled
     form is restored afterwards; bookings are saved to the bookings
     table. Without auth (or before setup) the form confirms locally. */
  var form = $('bookForm');
  if (form) {
    var dateInput = form.elements['date'];
    var tomorrow = new Date(Date.now() + 86400000);
    dateInput.min = tomorrow.toISOString().slice(0, 10);
    var auth = window.VF_AUTH || null;
    /* pre-fill the event from ?plan= (Select Plan / Get Quote buttons) */
    var plan = new URLSearchParams(location.search).get('plan');
    if (plan) { form.elements['event'].value = plan; }
    /* restore a booking the guest filled in before being sent to log in */
    try {
      var pending = JSON.parse(sessionStorage.getItem('vf_pending_booking') || 'null');
      if (pending) {
        sessionStorage.removeItem('vf_pending_booking');
        ['name', 'phone', 'email', 'event', 'date', 'slot', 'place', 'guests', 'notes'].forEach(function (k) {
          if (pending[k] !== undefined && form.elements[k]) form.elements[k].value = pending[k];
        });
        $('formErr').textContent = 'Welcome back — your booking details are restored. Press Confirm Booking to finish.';
        $('formErr').hidden = false;
      }
    } catch (e) { /* sessionStorage unavailable — ignore */ }
    function showConfirmation(ref, saved) {
      $('okText').textContent = 'Thanks ' + form.elements['name'].value.trim() + '! Your ' +
        form.elements['event'].value + ' on ' + dateInput.value + ' (' +
        form.elements['slot'].value + ') is noted. We will confirm availability shortly.' +
        (saved ? ' Saved to your account — see it on the login page.' : '');
      $('okRef').textContent = ref;
      /* WhatsApp: the booking details go to the owner's number (+91 97432 74513)
         as a pre-filled message — the customer taps the button and sends it
         from their own WhatsApp. Works for every booking, including pre-wedding shoots. */
      var wa = $('waBtn');
      if (wa) {
        var lines = ['New booking — VriddhiFilms Studio', 'Ref: ' + ref,
          'Name: ' + form.elements['name'].value.trim(),
          'Phone: ' + form.elements['phone'].value.trim(),
          'Event: ' + form.elements['event'].value,
          'Date: ' + dateInput.value,
          'Slot: ' + form.elements['slot'].value];
        if (form.elements['place'].value) lines.push('Place: ' + form.elements['place'].value);
        if (form.elements['guests'].value) lines.push('Guests: ' + form.elements['guests'].value);
        if (form.elements['notes'].value.trim()) lines.push('Notes: ' + form.elements['notes'].value.trim());
        wa.href = 'https://wa.me/919743274513?text=' + encodeURIComponent(lines.join('\n'));
      }
      form.hidden = true; $('bookOk').hidden = false;
      $('bookOk').scrollIntoView({ behavior: 'smooth' });
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var err = $('formErr');
      if (!form.checkValidity() || !$('terms').checked) { err.hidden = false; form.reportValidity(); return; }
      err.hidden = true;
      var ref = 'VF-' + String(Date.now()).slice(-6);
      if (!auth || !auth.configured) { showConfirmation(ref, false); return; }
      auth.getSession().then(function (session) {
        if (!session) {
          var data = {};
          ['name', 'phone', 'email', 'event', 'date', 'slot', 'place', 'guests', 'notes'].forEach(function (k) {
            data[k] = form.elements[k] ? form.elements[k].value : '';
          });
          try { sessionStorage.setItem('vf_pending_booking', JSON.stringify(data)); } catch (e) {}
          location.href = 'login.html?next=' + encodeURIComponent('booking.html');
          return;
        }
        auth.saveBooking({
          ref: ref, name: form.elements['name'].value.trim(), phone: form.elements['phone'].value.trim(),
          email: form.elements['email'].value.trim(), event: form.elements['event'].value,
          date: dateInput.value, slot: form.elements['slot'].value,
          place: form.elements['place'].value, guests: form.elements['guests'].value,
          notes: form.elements['notes'].value
        }).then(function (r) {
          if (r.error) {
            err.textContent = 'Booking could not be saved: ' + r.error;
            err.hidden = false; return;
          }
          showConfirmation(ref, true);
        });
      });
    });
    $('againBtn').addEventListener('click', function () {
      form.reset(); form.hidden = false; $('bookOk').hidden = true;
      form.scrollIntoView({ behavior: 'smooth' });
    });
  }
})();
