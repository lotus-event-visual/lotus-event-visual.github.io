(() => {
  const LEAD_URL = 'https://script.google.com/macros/s/AKfycbyIwcLKFORf3M9rwjf-pfr3R4gt4gN6p6nrjN4m10eVHKCkB6t7oPF8Jgoi6tWGvyUP/exec';
  const T0 = Date.now();
  const form = document.getElementById('ir-inquiry');
  const notes = document.getElementById('ir-notes');
  const send = document.getElementById('ir-send');
  const base = send.getAttribute('href');
  const choices = Array.from(form.querySelectorAll('input[name="work"]'));
  const selectedLine = document.getElementById('ir-selected');
  const stickyLine = document.getElementById('ir-sticky-label');

  function bodyLines() {
    const names = choices.filter(choice => choice.checked).map(choice => choice.value);
    const lines = ['内装工事について相談したいです。'];
    if (names.length === choices.length && names.length) {
      lines.push('希望メニュー：掲載中の全メニュー');
    } else if (names.length) {
      lines.push('希望メニュー：' + names.join('、'));
    }
    if (notes.value.trim()) lines.push('備考：' + notes.value.trim());
    return lines;
  }

  function update() {
    const selected = choices.filter(choice => choice.checked);
    const names = selected.map(choice => choice.value);
    selectedLine.textContent = names.length ? '選んだメニュー（' + names.length + '件）：' + names.join('、') : 'メニューが決まっていなくてもご相談いただけます。';
    stickyLine.textContent = names.length ? names.length + '件のメニューを選択中' : '内装工事のお問い合わせ';
    send.href = base + '&body=' + encodeURIComponent(bodyLines().join('\r\n\r\n'));
    for (const group of form.querySelectorAll('.ir-group')) {
      const count = group.querySelectorAll('input:checked').length;
      group.querySelector('summary small').textContent = count ? count + '件選択中' : group.dataset.size + '件';
    }
  }
  form.addEventListener('input', update);
  window.addEventListener('pageshow', update);
  send.addEventListener('click', update);
  update();

  /* ご連絡先の欄と「その場で送信」 */
  const box = notes.closest('.ir-contact');
  if (!box) return;
  const wrap = document.createElement('div');
  wrap.className = 'ir-lead';
  wrap.innerHTML =
    '<label for="ir-name">お名前・会社名</label><input id="ir-name" autocomplete="name" maxlength="100" placeholder="例：山田 太郎 / 株式会社〇〇">' +
    '<label for="ir-mail">メールアドレス</label><input id="ir-mail" type="email" autocomplete="email" inputmode="email" maxlength="200" placeholder="例：name@example.com">' +
    '<label for="ir-tel">電話番号</label><input id="ir-tel" type="tel" autocomplete="tel" inputmode="tel" maxlength="40" placeholder="例：090-1234-5678">' +
    '<p class="ir-lead-note">メールか電話のどちらかをご記入ください。いただいた内容は、ご相談へのお返事とお見積りのためだけに使います。</p>' +
    '<label class="ir-hp" aria-hidden="true">ホームページ<input id="ir-web" tabindex="-1" autocomplete="off"></label>' +
    '<button type="button" id="ir-submit" class="ir-action">この内容で相談を送る</button>' +
    '<p id="ir-status" class="ir-lead-status" role="alert"></p>';
  notes.insertAdjacentElement('afterend', wrap);
  const button = wrap.querySelector('#ir-submit');
  const status = wrap.querySelector('#ir-status');
  send.className = 'ir-tertiary ir-mail-link';
  send.textContent = 'メールアプリで送る場合はこちら';
  for (const s of box.querySelectorAll('small')) {
    if (/開いたメールから送信/.test(s.textContent)) s.textContent = '選んだメニューと備考も一緒に届きます。写真は、送信後に出る受付番号を件名に入れてメールでお送りください。';
  }
  const style = document.createElement('style');
  style.textContent = '.ir-lead input{display:block;width:100%;box-sizing:border-box}.ir-lead label{display:block;margin-top:12px}.ir-hp{position:absolute!important;left:-9999px!important;width:1px;height:1px;overflow:hidden}.ir-lead-note{font-size:13px;margin:10px 0 0}.ir-lead button{cursor:pointer;width:100%;margin-top:14px}.ir-lead button[disabled]{opacity:.6}.ir-lead-status{color:#b3261e;font-weight:700;margin:8px 0 0}.ir-lead-status:empty{display:none}.ir-mail-link{display:inline-block;margin-top:10px}.ir-done-no{font-size:22px;font-weight:800;letter-spacing:.04em}';
  document.head.appendChild(style);
  const cs = getComputedStyle(notes);
  wrap.querySelectorAll('input:not(#ir-web)').forEach(i => { for (const k of ['font', 'padding', 'border', 'borderRadius', 'background', 'color']) i.style[k] = cs[k]; i.style.minHeight = '48px'; });
  const lab = box.querySelector('label[for="ir-notes"]');
  if (lab) { const ls = getComputedStyle(lab); wrap.querySelectorAll('label:not(.ir-hp)').forEach(l => { l.style.font = ls.font; l.style.color = ls.color; }); }
  const ref = document.createElement('a'); ref.className = 'ir-action'; ref.style.visibility = 'hidden'; ref.style.position = 'absolute'; box.appendChild(ref);
  const rs = getComputedStyle(ref);
  for (const k of ['background', 'color', 'font', 'padding', 'borderRadius', 'border', 'textAlign', 'boxShadow']) button.style[k] = rs[k];
  button.style.minHeight = '52px';
  ref.remove();

  const v = id => document.getElementById(id).value.trim();
  button.addEventListener('click', async () => {
    const name = v('ir-name'), mail = v('ir-mail'), tel = v('ir-tel');
    const mailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail), telOk = tel.replace(/\D/g, '').length >= 9;
    if (!name || (!mailOk && !telOk)) {
      status.textContent = !name ? 'お名前・会社名をご記入ください。' : 'メールアドレスか電話番号のどちらかをご記入ください。';
      document.getElementById(!name ? 'ir-name' : 'ir-mail').focus();
      return;
    }
    status.textContent = '';
    button.disabled = true; const label = button.textContent; button.textContent = '送信しています…';
    const body = bodyLines().concat(['お名前・会社名：' + name, 'メール：' + mail, '電話番号：' + tel]).join('\n');
    let res = { ok: false };
    const ac = new AbortController(), tm = setTimeout(() => ac.abort(), 20000);
    try {
      const r = await fetch(LEAD_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ biz: 'interior', page: location.pathname, name, email: mail, tel, body, hp: v('ir-web'), t: Date.now() - T0 }), signal: ac.signal });
      res = await r.json();
    } catch (_) { } finally { clearTimeout(tm); }
    button.disabled = false; button.textContent = label;
    if (res && res.ok) {
      try { (window.dataLayer = window.dataLayer || []).push({ event: 'lotus_lead', lead_biz: 'interior' }); if (typeof gtag === 'function') { gtag('event', 'generate_lead', { lead_biz: 'interior' }); gtag('event', 'conversion', { send_to: 'AW-18566441197/M5iZCMuRgMYdEO3RlZVF' }); } } catch (_) { }
      const no = res.no || '';
      wrap.innerHTML = '<h3>ご相談を受け付けました</h3>' + (no ? '<p>受付番号<br><span class="ir-done-no"></span></p>' : '') + '<p>内容を確かめて、担当からご連絡します。</p><p class="ir-lead-note">写真があると見積りが早くなります。受付番号を件名に入れて、メールでお送りください。</p><a class="ir-action" id="ir-photo">写真をメールで送る</a>';
      if (no) wrap.querySelector('.ir-done-no').textContent = no;
      wrap.querySelector('#ir-photo').href = 'mailto:office@lotusgroupholdings.com?subject=' + encodeURIComponent('【内装の相談・写真】受付番号 ' + no);
      notes.hidden = true; if (lab) lab.hidden = true; send.hidden = true;
      wrap.setAttribute('tabindex', '-1'); wrap.focus(); wrap.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    status.textContent = '送信できませんでした。お手数ですが、下の「メールアプリで送る場合はこちら」からお送りください。';
  });
})();
