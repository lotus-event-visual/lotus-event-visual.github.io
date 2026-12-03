(()=>{
'use strict';
const recipient='office@lotusgroupholdings.com';
const LEAD_URL='https://script.google.com/macros/s/AKfycbyIwcLKFORf3M9rwjf-pfr3R4gt4gN6p6nrjN4m10eVHKCkB6t7oPF8Jgoi6tWGvyUP/exec';
function draftFor(text){
 const base='mailto:'+recipient+'?subject='+encodeURIComponent('イベント映像・技術協力の相談');
 const full=base+'&body='+encodeURIComponent(text);
 return full.length<=1800?{href:full,bodyIncluded:true}:{href:base,bodyIncluded:false};
}
if(typeof module!=='undefined'&&module.exports)module.exports={draftFor};
if(typeof document==='undefined')return;
const T0=Date.now();
const message=document.getElementById('message');
if(message&&new URLSearchParams(window.location.search).get('brief')==='technical')message.placeholder='例：技術提供スタッフをお願いしたい。設営・本番操作・撤去など、必要な工程や日程から相談したい。';
const root=document.querySelector('.intake-email-delivery'),button=document.getElementById('compose-lotus-email'),output=document.getElementById('memo-output'),status=document.getElementById('intake-email-status'),result=document.getElementById('memo-result');
if(!root||!button||!output||!status||!result)return;
button.addEventListener('click',()=>{
 if(result.hidden||!output.value.trim()){status.textContent='先に相談内容を確認してください。';return;}
 const draft=draftFor(output.value);
 window.location.href=draft.href;
 status.textContent=draft.bodyIncluded
 ? 'メールアプリを開きました。アプリで宛先・内容・ご連絡先を確かめて、送信してください。'
 : '内容が長いため、宛先と件名だけをメールアプリへ渡します。「メモをコピー」で本文を貼り付けて送信してください。';
});
for(const id of ['review-memo','confirm-clear'])document.getElementById(id)?.addEventListener('click',()=>{status.textContent='';});

/* ご連絡先の欄と「その場で送信」 */
const lead=document.createElement('div');lead.className='intake-lead';
lead.innerHTML='<h3 class="intake-lead-title">ご連絡先</h3><p class="form-note">お返事に使います。メールか電話のどちらかをご記入ください。</p><div class="form-grid"><div class="field"><label for="lead-name">お名前・会社名 <span>必須</span></label><input id="lead-name" autocomplete="organization" maxlength="100" placeholder="例：株式会社〇〇 山田"></div><div class="field"><label for="lead-mail">メールアドレス</label><input id="lead-mail" type="email" autocomplete="email" inputmode="email" maxlength="200" placeholder="例：name@example.com"></div></div><div class="field"><label for="lead-tel">電話番号 <span>任意</span></label><input id="lead-tel" type="tel" autocomplete="tel" inputmode="tel" maxlength="40" placeholder="例：日中につながる番号"></div><label class="intake-hp" aria-hidden="true">ホームページ<input id="lead-web" tabindex="-1" autocomplete="off"></label><p class="form-note">いただいた内容は、ご相談へのお返事とお見積りのためだけに使います。</p><button class="button button-dark lotus-control lotus-control--primary" id="lead-submit" type="button">この内容で送信する <span aria-hidden="true">→</span></button><p class="form-note intake-lead-status" id="lead-status" role="alert"></p>';
root.insertBefore(lead,root.firstChild);
const note=root.querySelector('.intake-send-note');if(note)note.textContent='メールアプリから送る場合は、下のボタンで相談内容をメールに渡せます(送信先：LOTUS VISUAL office@lotusgroupholdings.com)。';
button.classList.remove('lotus-control--primary');button.classList.add('lotus-control--secondary');
const ds=document.querySelector('.intake-delivery-state');if(ds)ds.textContent='入力内容を確認したあと、そのまま送信できます。メールアプリから送ることもできます。';
const pn=document.querySelector('.privacy-note');if(pn)pn.textContent='ご連絡先はこのブラウザーに保存しません。相談メモに機密情報は入れないでください。';
const sty=document.createElement('style');sty.textContent='.intake-lead{margin:8px 0 20px;padding:18px 0;border-top:1px solid var(--line,#ccc);border-bottom:1px solid var(--line,#ccc)}.intake-lead-title{font-size:18px;margin:0 0 6px}.intake-lead input{width:100%;box-sizing:border-box}.intake-hp{position:absolute!important;left:-9999px!important;width:1px;height:1px;overflow:hidden}.intake-lead-status{color:#b3261e;font-weight:700}.intake-lead-status:empty{display:none}#lead-submit{margin-top:12px;max-width:100%;white-space:normal;min-height:48px}#lead-submit[disabled]{opacity:.6}.intake-done-no{font-size:22px;font-weight:800;letter-spacing:.04em}';document.head.appendChild(sty);
const refInput=document.getElementById('venue')||document.getElementById('event-date');
if(refInput){const cs=getComputedStyle(refInput);lead.querySelectorAll('input:not(#lead-web)').forEach(i=>{for(const k of['font','padding','border','borderRadius','background','color','minHeight'])i.style[k]=cs[k]})}
const v=id=>document.getElementById(id).value.trim();
const go=lead.querySelector('#lead-submit'),ls=lead.querySelector('#lead-status');
go.addEventListener('click',async()=>{
 if(result.hidden||!output.value.trim()){ls.textContent='先に相談内容を確認してください。';return}
 const name=v('lead-name'),mail=v('lead-mail'),tel=v('lead-tel');
 const mailOk=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail),telOk=tel.replace(/\D/g,'').length>=9;
 if(!name||(!mailOk&&!telOk)){ls.textContent=!name?'お名前・会社名をご記入ください。':'メールアドレスか電話番号のどちらかをご記入ください。';document.getElementById(!name?'lead-name':'lead-mail').focus();return}
 ls.textContent='';go.disabled=true;const label=go.innerHTML;go.textContent='送信しています…';
 let res={ok:false};const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),20000);
 try{const r=await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({biz:'video',page:location.pathname,name,email:mail,tel,body:output.value+'\n\nお名前・会社名：'+name+'\nメール：'+mail+'\n電話番号：'+tel,hp:v('lead-web'),t:Date.now()-T0}),signal:ac.signal});res=await r.json()}catch(_){}finally{clearTimeout(tm)}
 go.disabled=false;go.innerHTML=label;
 if(res&&res.ok){try{(window.dataLayer=window.dataLayer||[]).push({event:'lotus_lead',lead_biz:'video'});if(typeof gtag==='function')gtag('event','generate_lead',{lead_biz:'video'})}catch(_){}
  const no=res.no||'';
  root.innerHTML='<h3 class="intake-lead-title">ご相談を受け付けました</h3>'+(no?'<p>受付番号<br><span class="intake-done-no"></span></p>':'')+'<p>内容を確かめて、担当からご連絡します。図面や資料がある場合は、受付番号を件名に入れてメールでお送りください。</p><a class="button button-dark lotus-control lotus-control--secondary" id="lead-files">資料をメールで送る ↗</a>';
  if(no)root.querySelector('.intake-done-no').textContent=no;
  root.querySelector('#lead-files').href='mailto:'+recipient+'?subject='+encodeURIComponent('【映像の相談・資料】受付番号 '+no);
  root.setAttribute('tabindex','-1');root.focus();root.scrollIntoView({behavior:'smooth',block:'center'});return}
 ls.textContent='送信できませんでした。お手数ですが、下の「メールアプリで送信を準備する」からお送りください。';
});
})();
