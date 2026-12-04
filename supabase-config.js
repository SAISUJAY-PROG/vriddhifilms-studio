/* VriddhiFilms Studio — Supabase connection settings.
   Live project "vriddhifilms-studio" (Mumbai, ap-south-1), created 4 Dec 2026.
   Project dashboard: https://supabase.com/dashboard/project/mjowokclnueymdgfucae
   The anon key is safe to ship in a website — it is public by design.
   NEVER paste the "service_role" key here; it bypasses all security rules. */
var SUPABASE_URL = 'https://mjowokclnueymdgfucae.supabase.co';
var SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1qb3dva2NsbnVleW1kZ2Z1Y2FlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYzNTY3OTUsImV4cCI6MjExMTkzMjc5NX0.6m19PI9xN9Qf3QKU5hoj4Bk40ST8Eoq4HOb0ZB4vyVA';
/* Owner accounts that can see ALL bookings on the website's Bookings page.
   This list only controls what the page shows — the real lock is the
   "Owner can view all bookings" Row Level Security policy in
   supabase-schema.sql, which must list the same email(s). */
var ADMIN_EMAILS = ['psaisujay0420@gmail.com'];
