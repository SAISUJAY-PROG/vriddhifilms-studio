/* VriddhiFilms Studio — owner tools wiring (admin.html + reviews.html).
   Split out of auth.js so every submitted file stays under 25 KB.
   Uses the window.VF_AUTH surface from auth.js. */
(function () {
  'use strict';
  var VF_AUTH = window.VF_AUTH;
  if (!VF_AUTH) return;

  /* admin page wiring — dedicated owner login + dashboard.
     Only an ADMIN_EMAILS account gets in: a customer account that
     signs in here is signed straight back out with an error. The
     dashboard shows booking stats, a search box and the full
     bookings table (RLS still decides what rows come back). */
  function initAdminPage() {
    var form = document.getElementById('adminForm');
    if (!form) return;
    var loginBox = document.getElementById('adminLogin');
    var denied = document.getElementById('adminDenied');
    var dash = document.getElementById('adminDash');
    var heading = document.getElementById('adminHeading');
    var err = document.getElementById('adminErr');
    var body = document.getElementById('adminBody');
    var count = document.getElementById('adminCount');
    var search = document.getElementById('adminSearch');
    var allRows = [];

    var esc = function (v) {
      return String(v == null ? '' : v).replace(/[&<>\"']/g, function (c) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '\"': '&quot;', "'": '&#39;' }[c];
      });
    };

    function show(which) {
      loginBox.hidden = which !== 'login';
      denied.hidden = which !== 'denied';
      dash.hidden = which !== 'dash';
      if (heading) heading.innerHTML = which === 'dash' ? 'Admin <i>Dashboard</i>' : 'Admin <i>Login</i>';
    }

    function renderRows() {
      var q = (search.value || '').trim().toLowerCase();
      var rows = allRows.filter(function (r) {
        if (!q) return true;
        return [r.ref, r.name, r.phone, r.email, r.event, r.place].join(' ').toLowerCase().indexOf(q) !== -1;
      });
      count.textContent = rows.length + (rows.length === 1 ? ' booking' : ' bookings') +
        (q ? ' matching "' + search.value.trim() + '"' : ' in total');
      if (!rows.length) {
        body.innerHTML = '<tr><td colspan="11" class="muted">' +
          (allRows.length ? 'No bookings match your search.' : 'No bookings yet — they will appear here as customers book.') + '</td></tr>';
        return;
      }
      body.innerHTML = rows.map(function (r) {
        return '<tr><td>' + esc(r.ref) + '</td><td>' + esc(r.name) + '</td><td>' + esc(r.phone) +
          '</td><td>' + esc(r.email) + '</td><td>' + esc(r.event) + '</td><td>' + esc(r.event_date) +
          '</td><td>' + esc(r.slot) + '</td><td>' + esc(r.place) + '</td><td>' + esc(r.guests) +
          '</td><td>' + esc(r.notes) + '</td><td>' + esc(String(r.created_at || '').slice(0, 10)) + '</td></tr>';
      }).join('');
    }

    function renderStats() {
      var today = new Date().toISOString().slice(0, 10);
      var month = today.slice(0, 7);
      document.getElementById('statTotal').textContent = allRows.length;
      document.getElementById('statUpcoming').textContent =
        allRows.filter(function (r) { return String(r.event_date || '') >= today; }).length;
      document.getElementById('statMonth').textContent =
        allRows.filter(function (r) { return String(r.created_at || '').slice(0, 7) === month; }).length;
    }

    function load() {
      count.textContent = 'Loading bookings…';
      return VF_AUTH.getAllBookings().then(function (rows) {
        allRows = rows;
        renderStats();
        renderRows();
      });
    }

    function loadReviews() {
      var grid = document.getElementById('adminReviews');
      var rcount = document.getElementById('adminReviewsCount');
      function paint(rows) {
        rcount.textContent = rows.length + (rows.length === 1 ? ' review' : ' reviews') + ' posted by visitors';
        grid.innerHTML = rows.length ? rows.map(function (r) {
          var n = Math.max(1, Math.min(5, parseInt(r.rating, 10) || 5));
          return '<article class="card rv in"><div class="pad"><p class="stars">' +
            '★★★★★'.slice(0, n) + '☆☆☆☆☆'.slice(0, 5 - n) + '</p><p>“' + esc(r.review) +
            '”</p><p class="who">— ' + esc(r.name) + (r.meta ? ' · ' + esc(r.meta) : '') + '</p></div></article>';
        }).join('') : '<p class="muted">No reviews posted yet.</p>';
      }
      VF_AUTH.getReviews().then(function (rows) {
        if (rows !== null) { paint(rows); return; }
        var local = [];
        try { local = JSON.parse(localStorage.getItem('vf_reviews') || '[]'); } catch (e) { local = []; }
        paint(local);
      });
    }

    function render(session) {
      if (!session) { show('login'); return; }
      if (!VF_AUTH.isAdmin(session.user)) { show('denied'); return; }
      document.getElementById('adminWho').textContent =
        (session.user.user_metadata && session.user.user_metadata.full_name) || session.user.email;
      show('dash');
      load();
      loadReviews();
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      err.hidden = true;
      var email = document.getElementById('adminEmail').value.trim();
      var pass = document.getElementById('adminPass').value;
      if (!email || !pass) {
        err.textContent = 'Enter the admin email and password.';
        err.hidden = false;
        return;
      }
      VF_AUTH.signIn(email, pass).then(function (res) {
        if (res.error) {
          err.textContent = res.error;
          err.hidden = false;
          return;
        }
        VF_AUTH.getSession().then(function (session) {
          if (!session || !VF_AUTH.isAdmin(session.user)) {
            VF_AUTH.signOut().then(function () {
              err.textContent = 'This account is not an admin account.';
              err.hidden = false;
              show('login');
            });
            return;
          }
          var typedName = document.getElementById('adminName').value.trim();
          var profileName = session.user.user_metadata && session.user.user_metadata.full_name;
          if (typedName && typedName !== profileName) {
            VF_AUTH.updateName(typedName).then(function () {
              VF_AUTH.getSession().then(render);
            });
          } else {
            render(session);
          }
        });
      });
    });

    search.addEventListener('input', renderRows);
    document.getElementById('adminRefresh').addEventListener('click', function () { load(); loadReviews(); });
    document.getElementById('adminLogout').addEventListener('click', function () {
      VF_AUTH.signOut().then(function () { allRows = []; show('login'); });
    });
    document.getElementById('adminDeniedOut').addEventListener('click', function () {
      VF_AUTH.signOut().then(function () { show('login'); });
    });

    VF_AUTH.getSession().then(render);
  }

  /* reviews page wiring — visitors can add their own review.
     Reviews go to the Supabase `reviews` table when it exists (see
     supabase-schema.sql) so everyone sees them; until then they are
     kept in the visitor's browser (localStorage) and still show. */
  function initReviewsPage() {
    var form = document.getElementById('reviewForm');
    if (!form) return;
    var grid = document.getElementById('userReviews');
    var err = document.getElementById('rvErr');
    var ok = document.getElementById('rvOk');
    var rating = 5;
    var starBtns = Array.prototype.slice.call(document.querySelectorAll('#rvStars .starbtn'));

    var esc = function (v) {
      return String(v == null ? '' : v).replace(/[&<>\"']/g, function (c) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '\"': '&quot;', "'": '&#39;' }[c];
      });
    };
    function stars(n) {
      n = Math.max(1, Math.min(5, parseInt(n, 10) || 5));
      return '★★★★★'.slice(0, n) + '☆☆☆☆☆'.slice(0, 5 - n);
    }
    function paintStars() {
      starBtns.forEach(function (b) { b.classList.toggle('on', parseInt(b.getAttribute('data-v'), 10) <= rating); });
    }
    starBtns.forEach(function (b) {
      b.addEventListener('click', function () { rating = parseInt(b.getAttribute('data-v'), 10); paintStars(); });
    });

    function localReviews() {
      try { return JSON.parse(localStorage.getItem('vf_reviews') || '[]'); } catch (e) { return []; }
    }
    function render(rows) {
      if (!rows.length) { grid.hidden = true; grid.innerHTML = ''; return; }
      grid.hidden = false;
      grid.innerHTML = rows.map(function (r) {
        return '<article class="card rv in"><div class="pad"><p class="stars">' + stars(r.rating) + '</p><p>“' +
          esc(r.review) + '”</p><p class="who">— ' + esc(r.name) +
          (r.meta ? ' · ' + esc(r.meta) : '') + '</p></div></article>';
      }).join('');
    }
    function load() {
      VF_AUTH.getReviews().then(function (rows) {
        render(rows === null ? localReviews() : rows);
      });
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      err.hidden = true; ok.hidden = true;
      var row = {
        name: document.getElementById('rvName').value.trim(),
        meta: document.getElementById('rvMeta').value.trim(),
        rating: rating,
        review: document.getElementById('rvText').value.trim()
      };
      if (!row.name || !row.review) {
        err.textContent = 'Please add your name and your review.';
        err.hidden = false;
        return;
      }
      function done(shared) {
        ok.textContent = shared
          ? 'Thank you! Your review is now live for everyone. 🎉'
          : 'Thank you! Your review is posted below. 🎉';
        ok.hidden = false;
        form.reset();
        rating = 5; paintStars();
        load();
      }
      function saveLocal() {
        var rows = localReviews();
        rows.unshift(row);
        try { localStorage.setItem('vf_reviews', JSON.stringify(rows)); } catch (e2) { /* private mode */ }
        done(false);
      }
      VF_AUTH.addReview(row).then(function (res) {
        if (res.shared) done(true); else saveLocal();
      });
    });

    paintStars();
    load();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { initAdminPage(); initReviewsPage(); });
  } else { initAdminPage(); initReviewsPage(); }
})();
