/* Zugangsdaten zu deinem Supabase-Projekt.
   Der "publishable" Key ist dafür gedacht, öffentlich in der Webseite zu stehen.
   Den "secret"/"service_role" Key darfst du hier NIEMALS eintragen. */
const SUPABASE_URL = 'https://hariirqmdcflogerwrhh.supabase.co';
const SUPABASE_KEY = 'sb_publishable_TVCzNjrMm_gmr100VhcHMQ_qEUkPDO-';

/* Interne Endung für die Login-Adressen: aus dem Benutzernamen "anna" wird "anna@ls25.app".
   Es werden nie E-Mails dorthin geschickt. */
const EMAIL_DOMAIN = 'ls25.app';

/* Kontingent deines Supabase-Tarifs (Free). Nur für die Anzeige auf der Status-Seite.
   Bei einem anderen Tarif hier die Werte anpassen. */
const PLAN = { name: 'Free', dbMB: 500, storageMB: 1024 };

/* Öffentlicher Schlüssel für Benachrichtigungen (erzeugt mit tools/vapid-keys.html, siehe supabase/README-benachrichtigungen.txt).
   Solange er leer ist, sind Benachrichtigungen ausgeschaltet. */
const VAPID_PUBLIC_KEY = 'BLuB4vJ651D0acOqHpTAdrbMrVpU_MQp5gdHhhzILrzKmtv4pg-7VjHIK6RNGhZI075l30OVdBmqPYLLz2elY98';
