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

  function friendlyError(msg) {
    if (/invalid login credentials/i.test(msg)) return 'Wrong email or password. Please try again.';
    if (/email not confirmed/i.test(msg)) return 'Please confirm your email first — check your inbox for the Supabase confirmation link.';
    if (/user already registered/i.test(msg)) return 'An account with this email already exists. Please sign in instead.';
    if (/password/i.test(msg) && /6 characters/i.test(msg)) return 'Password must be at least 6 characters.';
    if (/relation .* does not exist/i.test(msg)) return 'The bookings table is missing — run supabase-schema.sql in the Supabase SQL Editor.';
    if (/row-level security/i.test(msg)) return 'Supabase blocked the save — check the RLS policies in supabase-schema.sql.';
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
      /* name is asked only when creating an account */
      if (nameWrap) nameWrap.hidden = m !== 'signup';
      if (nameInput) { nameInput.disabled = m !== 'signup'; nameInput.required = m === 'signup'; }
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
        afterLogin();
      });
    });

    document.getElementById('logoutBtn').addEventListener('click', function () {
      signOut().then(function () { renderAuthState(null); });
    });

    function renderAuthState(session) {
      if (!session) {
        signedOut.hidden = false; signedIn.hidden = true;
        if (list) list.innerHTML = '';
        return;
      }
      signedOut.hidden = true; signedIn.hidden = false;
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

  window.VF_AUTH = {
    configured: configured,
    getSession: getSession,
    signUp: signUp,
    signIn: signIn,
    signOut: signOut,
    saveBooking: saveBooking,
    getMyBookings: getMyBookings,
    getAllBookings: getAllBookings,
    isAdmin: isAdmin
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { updateAuthLink(); watchAuth(); initLoginPage(); initBookingsPage(); });
  } else { updateAuthLink(); watchAuth(); initLoginPage(); initBookingsPage(); }
})();
