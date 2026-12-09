/* Tradesbury counter: what the client's report and panel show. Paste once on every page of the site:
 *
 *   <script src="https://tradesbury.co.uk/k/t.js" data-client="CLIENT_ID" defer></script>
 *
 * (form.js loads it by itself, so pages with the enquiry form need nothing more.)
 * Counts: page views and where the visit came from (Google, Google Maps, AI assistants, social…), taps on phone,
 * WhatsApp and email links, clicks on main buttons, forms started and sent. A button counts when it has
 * data-track="label" (or the class btn-primary / btn-lime). No cookies, no local storage, nothing about the visitor.
 */
(function () {
  var me = document.currentScript;
  if (!me || window.__tbCounter) return;
  var id = me.getAttribute('data-client');
  var base = new URL(me.src).origin;
  if (!id || navigator.webdriver || /bot|crawl|spider|preview|lighthouse|headless/i.test(navigator.userAgent)) return;
  window.__tbCounter = true;
  var url = base + '/api/k/event';
  var path = location.pathname;

  function send(t, extra) {
    var o = { c: id, t: t, p: path };
    if (extra) for (var k in extra) o[k] = extra[k];
    var body = JSON.stringify(o);
    try {
      if (navigator.sendBeacon && navigator.sendBeacon(url, new Blob([body], { type: 'text/plain' }))) return;
    } catch (e) { /* fall back to fetch */ }
    try { fetch(url, { method: 'POST', body: body, keepalive: true, mode: 'no-cors', headers: { 'content-type': 'text/plain' } }); } catch (e) { /* never break the page */ }
  }

  var utm = '';
  try { utm = new URLSearchParams(location.search).get('utm_source') || ''; } catch (e) { /* old browser */ }
  function view() { send('view', { r: document.referrer || '', u: utm }); }
  // A page opened in a background tab counts when it is first shown, not when it loads unseen.
  if (document.visibilityState === 'hidden') {
    document.addEventListener('visibilitychange', function once() {
      if (document.visibilityState === 'visible') { document.removeEventListener('visibilitychange', once); view(); }
    });
  } else view();

  function label(el) {
    var l = el.getAttribute('data-track') || el.getAttribute('aria-label') || el.textContent || '';
    return l.replace(/\s+/g, ' ').trim().slice(0, 40);
  }

  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var a = t.closest('a[href]');
    if (a) {
      var h = a.getAttribute('href') || '';
      if (/^tel:/i.test(h)) return send('tel');
      if (/^mailto:/i.test(h)) return send('email');
      if (/wa\.me\/|api\.whatsapp\.com|whatsapp:/i.test(h)) return send('whatsapp');
    }
    var b = t.closest('[data-track], .btn-primary, .btn-lime');
    if (b && !b.closest('form')) send('cta', { l: label(b) });
  }, true);

  // A form "started" = the first time someone types or picks something in it on this page.
  var started = [];
  document.addEventListener('focusin', function (e) {
    var f = e.target && e.target.form;
    if (!f || started.indexOf(f) >= 0 || f.getAttribute('role') === 'search' || f.querySelector('input[type="search"]')) return;
    started.push(f);
    send('form_start');
  }, true);

  // Sent = the form's own success event: form.js fires siteownia:sent, tradesbury.co.uk fires tb:lead.
  var sent = 0;
  function submitted() { if (Date.now() - sent > 3000) { sent = Date.now(); send('form_submit'); } }
  document.addEventListener('siteownia:sent', submitted);
  document.addEventListener('tb:lead', submitted);
})();
