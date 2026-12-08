/* Tradesbury enquiry form for client websites. Paste on the client's site:
 *
 *   <form data-siteownia="CLIENT_ID" method="post" action="https://tradesbury.co.uk/api/k/lead">
 *     <input name="name" autocomplete="name">
 *     <input name="contact" required placeholder="Phone or email">
 *     <textarea name="message"></textarea>
 *     <button type="submit">Send</button>
 *     <p data-siteownia-status role="status"></p>
 *   </form>
 *   <script src="https://tradesbury.co.uk/k/form.js" defer></script>
 *
 * Optional fields: service, town or postcode, and up to 8 of your own (any name): they all reach the enquiry.
 * Optional attributes on the form: data-thanks="..." (message after sending), data-error="...".
 * Without JavaScript the form still posts and shows a plain thank-you page.
 *
 * The script also counts page views and taps on tel:, mailto: and WhatsApp links for the monthly report.
 * On pages without the form, add it with the client id:  <script src="https://tradesbury.co.uk/k/form.js" data-client="CLIENT_ID" defer></script>
 */
(function () {
  var me = document.currentScript;
  var base = me && me.src ? new URL(me.src).origin : 'https://tradesbury.co.uk';
  function setup(form) {
    if (form.__so) return;
    form.__so = true;
    var id = form.getAttribute('data-siteownia');
    if (!form.getAttribute('action')) form.setAttribute('action', base + '/api/k/lead');
    form.setAttribute('method', 'post');
    function hidden(name, value) {
      var i = form.querySelector('input[name="' + name + '"]') || document.createElement('input');
      i.type = 'hidden'; i.name = name; i.value = value;
      if (!i.parentNode) form.appendChild(i);
      return i;
    }
    hidden('client', id);
    hidden('page', location.pathname);
    var ts = hidden('ts', String(Date.now()));
    // Honeypot: invisible to people, filled by bots.
    var trap = document.createElement('input');
    trap.name = 'website_url'; trap.tabIndex = -1; trap.autocomplete = 'off'; trap.setAttribute('aria-hidden', 'true');
    trap.style.cssText = 'position:absolute;left:-9999px;width:1px;height:1px;opacity:0';
    form.appendChild(trap);
    var status = form.querySelector('[data-siteownia-status]');
    if (!status) { status = document.createElement('p'); status.setAttribute('role', 'status'); form.appendChild(status); }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = form.querySelector('[type="submit"]');
      var data = {};
      new FormData(form).forEach(function (v, k) { if (typeof v === 'string') data[k] = v; });
      if (btn) btn.disabled = true;
      status.textContent = 'Sending...';
      fetch(form.action, { method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json' }, body: JSON.stringify(data) })
        .then(function (r) { return r.json().catch(function () { return { ok: false }; }); })
        .then(function (a) {
          if (a && a.ok) {
            form.reset();
            ts.value = String(Date.now());
            status.textContent = form.getAttribute('data-thanks') || ('Thank you, your enquiry has arrived. We\u2019ll get back to you soon.' + (a.confirm ? ' A confirmation is on its way to your inbox.' : ''));
            form.dispatchEvent(new CustomEvent('siteownia:sent', { bubbles: true }));
          } else {
            status.textContent = a && a.error === 'contact'
              ? 'Please add a phone number or an email address so we can reply.'
              : (form.getAttribute('data-error') || 'Sorry, that didn\u2019t send. Please try again in a minute.');
          }
        })
        .catch(function () { status.textContent = form.getAttribute('data-error') || 'Sorry, that didn\u2019t send. Please check your connection and try again.'; })
        .then(function () { if (btn) btn.disabled = false; });
    });
  }
  function all() { document.querySelectorAll('form[data-siteownia]').forEach(setup); count(); }

  // Counts for the client's monthly report: page views and taps on phone, WhatsApp and email links.
  // No cookies and nothing about the visitor is stored: only "+1 for this client today".
  var counted = false;
  function count() {
    if (counted) return;
    var f = document.querySelector('form[data-siteownia]');
    var id = (me && me.getAttribute('data-client')) || (f && f.getAttribute('data-siteownia'));
    if (!id || navigator.webdriver || /bot|crawl|spider|preview|lighthouse/i.test(navigator.userAgent)) return;
    counted = true;
    function send(type) {
      var body = JSON.stringify({ client: id, type: type });
      if (navigator.sendBeacon) navigator.sendBeacon(base + '/api/k/event', new Blob([body], { type: 'text/plain' }));
      else fetch(base + '/api/k/event', { method: 'POST', body: body, keepalive: true, headers: { 'content-type': 'text/plain' } });
    }
    send('view');
    document.addEventListener('click', function (e) {
      var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!a) return;
      var h = a.getAttribute('href') || '';
      if (/^tel:/i.test(h)) send('tel');
      else if (/^mailto:/i.test(h)) send('email');
      else if (/wa\.me\/|api\.whatsapp\.com|whatsapp:/i.test(h)) send('whatsapp');
    }, true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', all); else all();
})();
