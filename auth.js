/* VriddhiFilms Studio — Supabase Auth (login / signup / bookings).
   Loaded on index.html and login.html. Exposes window.VF_AUTH.
   Works even when Supabase is not configured yet: every call then
   resolves to a clear "not configured" result instead of crashing,
   and the booking form falls back to its local confirmation. */
(function () {
  'use strict';

  var configured = typeof SUPABASE_URL === 'string' &&
    SUPABASE_URL.indexOf('YOUR-PROJECT-REF') === -1 &&
    typeof SUPABASE_ANON_KEY === 'string' &&
    SUPABASE_ANON_KEY.indexOf('YOUR-ANON-KEY') === -1;

  var client = null;
  function getClient() {
    if (!configured) return null;
    if (typeof supabase === 'undefined' || !supabase.createClient) return null;
    if (!client) client = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    return client;
  }

  function getSession() {
    var c = getClient();
    if (!c) return Promise.resolve(null);
    return c.auth.getSession().then(function (r) {
      return (r.data && r.data.session) ? r.data.session : null;
    }).catch(function () { return null; });
  }

  function signUp(email, password, name) {
    var c = getClient();
    if (!c) return Promise.resolve({ error: 'Supabase is not configured yet.' });
    return c.auth.signUp({
      email: email, password: password,
      options: { data: { full_name: name || '' } }
    }).then(function (r) {
      if (r.error) return { error: friendlyError(r.error.message) };
      updateAuthLink();
      /* No session back = email confirmation is switched on in Supabase. */
      if (!r.data.session) return { needsConfirm: true, user: r.data.user };
      return { user: r.data.user };
    });
  }

  function signIn(email, password) {
    var c = getClient();
    if (!c) return Promise.resolve({ error: 'Supabase is not configured yet.' });
    return c.auth.signInWithPassword({ email: email, password: password }).then(function (r) {
      if (r.error) return { error: friendlyError(r.error.message) };
      updateAuthLink();
      return { user: r.data.user };
    });
  }

  function signOut() {
    var c = getClient();
    if (!c) return Promise.resolve();
    return c.auth.signOut().then(function () { updateAuthLink(); });
  }

  function saveBooking(b) {
    return getSession().then(function (session) {
      if (!session) return { error: 'Please log in first.' };
      var c = getClient();
      if (!c) return { error: 'Supabase is not configured yet.' };
      var row = {
        user_id: session.user.id, ref: b.ref, name: b.name, phone: b.phone,
        email: b.email, event: b.event, event_date: b.date, slot: b.slot,
        place: b.place || null, guests: b.guests || null, notes: b.notes || null
      };
      return c.from('bookings').insert(row).then(function (r) {
        if (r.error) return { error: friendlyError(r.error.message) };
        return { ok: true };
      });
    });
  }

  function getMyBookings() {
    return getSession().then(function (session) {
      if (!session) return [];
      var c = getClient();
      if (!c) return [];
      return c.from('bookings').select('*').order('created_at', { ascending: false })
        .then(function (r) { return r.error ? [] : (r.data || []); });
    });
  }

  /* owner check — the Bookings page and its nav link are owner-only.
     This is only the page's own gate; the "Owner can view all bookings"
     RLS policy in supabase-schema.sql is what actually protects the data. */
  function isAdmin(user) {
    return !!(user && user.email && typeof ADMIN_EMAILS !== 'undefined' &&
      ADMIN_EMAILS.indexOf(user.email) !== -1);
  }

  /* every booking in the table (the RLS policy returns all rows only
     for the owner account; anyone else gets just their own) */
  function getAllBookings() {
    return getSession().then(function (session) {
      if (!session || !isAdmin(session.user)) return [];
      var c = getClient();
      if (!c) return [];
      return c.from('bookings').select('*').order('created_at', { ascending: false })
        .then(function (r) { return r.error ? [] : (r.data || []); });
    });
  }

  /* where Supabase sends the user back to (reset + Google sign-in) —
     this page's own address; it must be in the project's redirect
     allowlist (Authentication → URL Configuration in the dashboard) */
  function pageUrl() { return location.origin + location.pathname; }

  /* forgot password: Supabase emails a reset link; the link brings the
     user back here with a recovery session to set a new password */
  function sendPasswordReset(email) {
    var c = getClient();
    if (!c) return Promise.resolve({ error: 'Supabase is not configured yet.' });
    return c.auth.resetPasswordForEmail(email, { redirectTo: pageUrl() })
      .then(function (r) { return r.error ? { error: friendlyError(r.error.message) } : {}; });
  }

  function updatePassword(newPassword) {
    var c = getClient();
    if (!c) return Promise.resolve({ error: 'Supabase is not configured yet.' });
    return c.auth.updateUser({ password: newPassword })
      .then(function (r) { return r.error ? { error: friendlyError(r.error.message) } : {}; });
  }

  /* save the display name on the account profile */
  function updateName(name) {
    var c = getClient();
    if (!c) return Promise.resolve({ error: 'Supabase is not configured yet.' });
    return c.auth.updateUser({ data: { full_name: name } })
      .then(function (r) { return r.error ? { error: friendlyError(r.error.message) } : {}; });
  }

  /* Continue with Google — needs the Google provider switched on in the
     Supabase dashboard (with Google Cloud OAuth credentials); until then
     Supabase returns an error and the page explains it */
  function signInWithGoogle() {
    var c = getClient();
    if (!c) return Promise.resolve({ error: 'Supabase is not configured yet.' });
    return c.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: pageUrl() } })
      .then(function (r) { return r.error ? { error: friendlyError(r.error.message) } : {}; });
  }

  function friendlyError(msg) {
    if (/invalid login credentials/i.test(msg)) return 'Wrong email or password. Please try again.';
    if (/email not confirmed/i.test(msg)) return 'Please confirm your email first — check your inbox for the Supabase confirmation link.';
    if (/user already registered/i.test(msg)) return 'An account with this email already exists. Please sign in instead.';
    if (/password/i.test(msg) && /6 characters/i.test(msg)) return 'Password must be at least 6 characters.';
    if (/relation .* does not exist/i.test(msg)) return 'The bookings table is missing — run supabase-schema.sql in the Supabase SQL Editor.';
    if (/row-level security/i.test(msg)) return 'Supabase blocked the save — check the RLS policies in supabase-schema.sql.';
    if (/provider is not enabled|unsupported provider/i.test(msg)) return 'Google sign-in is not switched on yet — please use email and password for now.';
    if (/rate limit|too many/i.test(msg)) return 'Too many attempts — please wait a few minutes and try again.';
    return msg;
  }

  /* nav: "Login" becomes the signed-in user's first name (or email prefix) */
  function displayName(user) {
    var meta = user && user.user_metadata;
    if (meta && meta.full_name) return meta.full_name.split(' ')[0];
    if (user && user.email) return user.email.split('@')[0];
    return 'Login';
  }

  function updateAuthLink() {
    var link = document.getElementById('authLink');
    var bookingsLink = document.getElementById('bookingsLink');
    getSession().then(function (session) {
      /* the Bookings nav link only appears for the signed-in owner */
      if (bookingsLink) bookingsLink.hidden = !(session && isAdmin(session.user));
      if (!link) return;
      if (session && session.user && session.user.email) {
        link.textContent = displayName(session.user);
        link.href = 'login.html';
        link.title = session.user.email + ' — My Account';
      } else {
        link.textContent = 'Login';
        link.href = 'login.html';
        link.title = '';
      }
    });
  }

  /* keep the nav in sync when the session changes (e.g. another tab) */
  function watchAuth() {
    var c = getClient();
    if (c && c.auth && c.auth.onAuthStateChange) {
      c.auth.onAuthStateChange(function () { updateAuthLink(); });
    }
  }

  /* login page wiring — no-ops on pages without the login form */
  function initLoginPage() {
    var form = document.getElementById('authForm');
    if (!form) return;
    var email = document.getElementById('authEmail'),
        pass = document.getElementById('authPass'),
        nameWrap = document.getElementById('nameWrap'),
        nameInput = document.getElementById('authName'),
        err = document.getElementById('authErr'),
        ok = document.getElementById('authOk'),
        mode = 'signin',
        cfgWarn = document.getElementById('cfgWarn'),
        signedOut = document.getElementById('signedOut'),
        signedIn = document.getElementById('signedIn'),
        who = document.getElementById('whoEmail'),
        list = document.getElementById('myBookings');

    if (cfgWarn) cfgWarn.hidden = configured;
    function showErr(m) { err.textContent = m; err.hidden = false; ok.hidden = true; }
    function showOk(m) { ok.textContent = m; ok.hidden = false; err.hidden = true; }

    var tabs = document.querySelectorAll('[data-mode]');
    function setMode(m) {
      mode = m;
      tabs.forEach(function (x) { x.classList.toggle('on', x.getAttribute('data-mode') === m); });
      document.getElementById('authSubmit').textContent =
        m === 'signup' ? 'Create Account →' : 'Sign In →';
      /* name is asked on both tabs: required to create an account,
         optional on sign-in (typing one updates your profile name) */
      if (nameWrap) nameWrap.hidden = false;
      if (nameInput) { nameInput.disabled = false; nameInput.required = m === 'signup'; }
      var nameLabel = document.getElementById('nameLabel');
      if (nameLabel) nameLabel.textContent = m === 'signup' ? 'Full Name *' : 'Full Name (optional)';
      /* "Forgot password?" belongs to sign-in only */
      var fw = document.getElementById('forgotWrap');
      if (fw) fw.hidden = m !== 'signin';
      err.hidden = true; ok.hidden = true;
    }
    tabs.forEach(function (t) {
      t.addEventListener('click', function () { setMode(t.getAttribute('data-mode')); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var em = email.value.trim(), pw = pass.value;
      var nm = nameInput ? nameInput.value.trim() : '';
      var done = mode === 'signup' ? signUp(em, pw, nm) : signIn(em, pw);
      done.then(function (r) {
        if (r.error) { showErr(r.error); return; }
        if (r.needsConfirm) {
          showOk('Account created! Please check ' + em + ' for the confirmation email, then sign in.');
          return;
        }
        if (mode === 'signup') {
          /* creating an account does NOT log you straight in — come back to
             the sign-in form and log in with just email + password */
          signOut().then(function () {
            setMode('signin');
            pass.value = '';
            showOk('Account created! Please sign in with your email and password.');
            getSession().then(renderAuthState);
          });
          return;
        }
        /* sign-in: a name typed here becomes the account's profile name */
        if (nm) {
          getSession().then(function (s) {
            var cur = s && s.user.user_metadata && s.user.user_metadata.full_name;
            if (cur !== nm) updateName(nm).then(afterLogin);
            else afterLogin();
          });
          return;
        }
        afterLogin();
      });
    });

    document.getElementById('logoutBtn').addEventListener('click', function () {
      signOut().then(function () { renderAuthState(null); });
    });

    /* Continue with Google */
    var googleBtn = document.getElementById('googleBtn');
    if (googleBtn) googleBtn.addEventListener('click', function () {
      signInWithGoogle().then(function (r) { if (r.error) showErr(r.error); });
    });

    /* forgot password: swap the sign-in form for the reset form */
    var resetView = document.getElementById('resetView'),
        newPassView = document.getElementById('newPassView');
    function showOnly(view) {
      signedOut.hidden = view !== signedOut;
      if (resetView) resetView.hidden = view !== resetView;
      if (newPassView) newPassView.hidden = view !== newPassView;
      signedIn.hidden = view !== signedIn;
    }
    var forgotLink = document.getElementById('forgotLink');
    if (forgotLink) forgotLink.addEventListener('click', function (e) {
      e.preventDefault();
      var re = document.getElementById('resetEmail');
      if (re && email.value) re.value = email.value;
      showOnly(resetView);
    });
    var backLink = document.getElementById('backToSignin');
    if (backLink) backLink.addEventListener('click', function (e) {
      e.preventDefault(); showOnly(signedOut);
    });
    var resetForm = document.getElementById('resetForm');
    if (resetForm) resetForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!resetForm.checkValidity()) { resetForm.reportValidity(); return; }
      var em = document.getElementById('resetEmail').value.trim();
      var rErr = document.getElementById('resetErr'), rOk = document.getElementById('resetOk');
      sendPasswordReset(em).then(function (r) {
        if (r.error) { rErr.textContent = r.error; rErr.hidden = false; rOk.hidden = true; return; }
        rOk.textContent = 'Reset link sent to ' + em + ' — open it from your inbox to set a new password.';
        rOk.hidden = false; rErr.hidden = true;
      });
    });

    /* returning from the reset email: a recovery session is in the URL */
    var isRecovery = /type=recovery/.test(location.hash || '');
    var authClient = getClient();
    if (authClient && authClient.auth.onAuthStateChange) {
      authClient.auth.onAuthStateChange(function (event) {
        if (event === 'PASSWORD_RECOVERY') { isRecovery = true; showOnly(newPassView); }
      });
    }
    var newPassForm = document.getElementById('newPassForm');
    if (newPassForm) newPassForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!newPassForm.checkValidity()) { newPassForm.reportValidity(); return; }
      var npErr = document.getElementById('newPassErr'), npOk = document.getElementById('newPassOk');
      updatePassword(document.getElementById('newPass').value).then(function (r) {
        if (r.error) { npErr.textContent = r.error; npErr.hidden = false; npOk.hidden = true; return; }
        npOk.textContent = 'Password updated! You are signed in.';
        npOk.hidden = false; npErr.hidden = true;
        if (history.replaceState) history.replaceState(null, '', location.pathname);
        getSession().then(function (s) { setTimeout(function () { renderAuthState(s); }, 900); });
      });
    });

    function renderAuthState(session) {
      /* came back from the reset email: set the new password first */
      if (isRecovery && session) { showOnly(newPassView); return; }
      if (!session) {
        showOnly(signedOut);
        if (list) list.innerHTML = '';
        return;
      }
      showOnly(signedIn);
      var meta = session.user.user_metadata;
      who.textContent = (meta && meta.full_name) ? meta.full_name : session.user.email;
      getMyBookings().then(function (rows) {
        if (!rows.length) {
          list.innerHTML = '<p class="muted">No bookings yet — book a date and it will show up here.</p>';
          return;
        }
        list.innerHTML = rows.map(function (r) {
          return '<li><b>' + r.event + '</b> — ' + r.event_date + ' (' + r.slot + ')<br>' +
            '<span class="muted">Ref ' + r.ref + ' · ' + (r.place || '') + '</span></li>';
        }).join('');
      });
    }

    function afterLogin() {
      var next = new URLSearchParams(location.search).get('next');
      if (next && next.indexOf('://') === -1 && next.indexOf('//') !== 0) {
        location.href = next; return;
      }
      getSession().then(renderAuthState);
    }

    getSession().then(renderAuthState);
  }

  /* bookings page wiring — the owner's view of every booking.
     Signed-out visitors and regular customers only see the gate
     message; the owner sees the full table from Supabase. */
  function initBookingsPage() {
    var gate = document.getElementById('bookingsGate');
    var wrap = document.getElementById('bookingsWrap');
    if (!gate || !wrap) return;
    var count = document.getElementById('bookingsCount');
    var body = document.getElementById('allBookingsBody');
    getSession().then(function (session) {
      if (!session || !isAdmin(session.user)) {
        gate.hidden = false; wrap.hidden = true;
        return;
      }
      gate.hidden = true; wrap.hidden = false;
      getAllBookings().then(function (rows) {
        if (count) count.textContent = rows.length + (rows.length === 1 ? ' booking' : ' bookings') + ' in total';
        if (!rows.length) {
          body.innerHTML = '<tr><td colspan="11" class="muted">No bookings yet — they will appear here as customers book.</td></tr>';
          return;
        }
        var esc = function (v) {
          return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
          });
        };
        body.innerHTML = rows.map(function (r) {
          return '<tr><td>' + esc(r.ref) + '</td><td>' + esc(r.name) + '</td><td>' + esc(r.phone) +
            '</td><td>' + esc(r.email) + '</td><td>' + esc(r.event) + '</td><td>' + esc(r.event_date) +
            '</td><td>' + esc(r.slot) + '</td><td>' + esc(r.place) + '</td><td>' + esc(r.guests) +
            '</td><td>' + esc(r.notes) + '</td><td>' + esc(String(r.created_at || '').slice(0, 10)) + '</td></tr>';
        }).join('');
      });
    });
  }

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
      return getAllBookings().then(function (rows) {
        allRows = rows;
        renderStats();
        renderRows();
      });
    }

    function render(session) {
      if (!session) { show('login'); return; }
      if (!isAdmin(session.user)) { show('denied'); return; }
      document.getElementById('adminWho').textContent =
        (session.user.user_metadata && session.user.user_metadata.full_name) || session.user.email;
      show('dash');
      load();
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
      signIn(email, pass).then(function (res) {
        if (res.error) {
          err.textContent = res.error;
          err.hidden = false;
          return;
        }
        getSession().then(function (session) {
          if (!session || !isAdmin(session.user)) {
            signOut().then(function () {
              err.textContent = 'This account is not an admin account.';
              err.hidden = false;
              show('login');
            });
            return;
          }
          var typedName = document.getElementById('adminName').value.trim();
          var profileName = session.user.user_metadata && session.user.user_metadata.full_name;
          if (typedName && typedName !== profileName) {
            updateName(typedName).then(function () {
              getSession().then(render);
            });
          } else {
            render(session);
          }
        });
      });
    });

    search.addEventListener('input', renderRows);
    document.getElementById('adminRefresh').addEventListener('click', load);
    document.getElementById('adminLogout').addEventListener('click', function () {
      signOut().then(function () { allRows = []; show('login'); });
    });
    document.getElementById('adminDeniedOut').addEventListener('click', function () {
      signOut().then(function () { show('login'); });
    });

    getSession().then(render);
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
        return '<article class="card rv"><div class="pad"><p class="stars">' + stars(r.rating) + '</p><p>“' +
          esc(r.review) + '”</p><p class="who">— ' + esc(r.name) +
          (r.meta ? ' · ' + esc(r.meta) : '') + '</p></div></article>';
      }).join('');
    }
    function load() {
      var c = getClient();
      if (!c) { render(localReviews()); return; }
      c.from('reviews').select('*').order('created_at', { ascending: false }).then(function (res) {
        if (res.error) { render(localReviews()); return; }
        render(res.data || []);
      }, function () { render(localReviews()); });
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
      var c = getClient();
      if (!c) { saveLocal(); return; }
      c.from('reviews').insert(row).then(function (res) {
        if (res.error) saveLocal(); else done(true);
      }, saveLocal);
    });

    paintStars();
    load();
  }

  window.VF_AUTH = {
    configured: configured,
    getSession: getSession,
    signUp: signUp,
    signIn: signIn,
    signOut: signOut,
    saveBooking: saveBooking,
    getMyBookings: getMyBookings,
    getAllBookings: getAllBookings,
    isAdmin: isAdmin,
    sendPasswordReset: sendPasswordReset,
    updatePassword: updatePassword,
    updateName: updateName,
    signInWithGoogle: signInWithGoogle
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { updateAuthLink(); watchAuth(); initLoginPage(); initBookingsPage(); initAdminPage(); initReviewsPage(); });
  } else { updateAuthLink(); watchAuth(); initLoginPage(); initBookingsPage(); initAdminPage(); initReviewsPage(); }
})();
