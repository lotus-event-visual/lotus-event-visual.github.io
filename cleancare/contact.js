(()=>{'use strict';const f=document.getElementById('ct-form');if(!f)return;
const LEAD_URL='https://script.google.com/macros/s/AKfycbyIwcLKFORf3M9rwjf-pfr3R4gt4gN6p6nrjN4m10eVHKCkB6t7oPF8Jgoi6tWGvyUP/exec',T0=Date.now();
const r=document.getElementById('result'),m=document.getElementById('message'),e=document.getElementById('email'),st=document.getElementById('status');const qs=new URLSearchParams(location.search).getAll('service'),q=qs[0];qs.forEach(v=>{const c=[...f.querySelectorAll('input[name=menu]')].find(i=>i.value===v);if(c)c.checked=true});
if(/\/cleancare\/aircon\.html/.test(document.referrer)&&(!q||q==='aircon')){const a=f.querySelector('input[value="aircon"]');if(a&&q==='aircon')a.checked=false;const b=f.querySelector('input[value="business-aircon"]');if(b)b.checked=true;const d=document.getElementById('detail');if(d)d.placeholder='例：オフィスの天井カセット形 3 台。メーカー・型式と、作業できる曜日や時間帯。'}
const P=new URLSearchParams(location.search);let pl=P.get('place');if(!pl&&/care-facility/.test(document.referrer))pl='care';if(pl){const o=[...document.getElementById('place').options].find(o=>o.dataset.k===pl);if(o)o.selected=true;if(pl==='care'){const c=f.querySelector('input[value="care"]');if(c&&!q)c.checked=true;const d=document.getElementById('detail');if(d)d.placeholder='例：特別養護老人ホーム 2 階の共用部(約40坪)と浴室・トイレ。月 2 回の定期清掃で検討しています。';}}
/* 料金表の水まわりセットの点数を、詳しい内容へ引き継ぐ(L-75) */
{const sets={3:'水まわり 3 点セット(キッチン・浴室・トイレ)',4:'水まわり 4 点セット(キッチン・浴室・トイレ・洗面所)',5:'水まわり 5 点セット(キッチン・浴室・トイレ・洗面所・レンジフード)'},k=P.get('set'),d=document.getElementById('detail');if(q==='water-set'&&Object.hasOwn(sets,k)&&d&&!d.value)d.value=sets[k]+'\n'}
/* 入口に合うメニューを先に、残りは「ほかの清掃も選ぶ」で開く(L-43) */
{const s1=f.querySelector('.ct-step'),more=s1&&s1.querySelector('.ct-more'),note=s1&&s1.querySelector('.ct-note');
if(more&&note){const all=[...s1.querySelectorAll('.ct-menu,.ct-detail-menu')],on=all.filter(l=>l.querySelector('input:checked'));
const keep=on.length?on:[...s1.querySelectorAll('.ct-menu')],hid=all.filter(l=>!keep.includes(l));
if(hid.length){const fs=document.createElement('style');fs.textContent='.ct-fold .ct-menu:not(.ct-keep),.ct-fold .ct-detail-menu:not(.ct-keep),.ct-fold .ct-more>h2,.ct-fold .ct-more>p,.ct-fold .ct-more h3{display:none!important}.ct-fold .ct-more{margin-top:14px}.ct-fold .ct-menus:not(:has(.ct-keep)){display:none}.ct-open-more{margin-top:18px;flex-direction:column;gap:4px}html body#top .ct .ct-btn.ct-sub.ct-open-more{line-height:1.4!important;padding:10px 20px!important}.ct-open-more small{font-size:13px;font-weight:700;color:#5b7079}';document.head.appendChild(fs);
keep.forEach(l=>l.classList.add('ct-keep'));s1.classList.add('ct-fold');
const ob=document.createElement('button');ob.type='button';ob.className='ct-btn ct-sub ct-open-more';ob.setAttribute('aria-expanded','false');ob.innerHTML='<span>ほかの清掃も選ぶ</span><small>あと '+hid.length+' 項目</small>';
ob.addEventListener('click',()=>{s1.classList.remove('ct-fold');ob.remove();const i=hid[0]&&hid[0].querySelector('input');if(i)i.focus({preventScroll:true})});
note.parentNode.insertBefore(ob,note)}}}
const additionalMenus=new Set(['mirror-polish','tar-removal','screen-replacement']);
const picked=()=>[...f.querySelectorAll('input[name=menu]:checked')].map(i=>i.dataset.name+(additionalMenus.has(i.value)?'（ほかのクリーニングと同時のみ）':''));
function link(){const p=picked();e.href='mailto:office@lotusgroupholdings.com?subject='+encodeURIComponent('【清掃の相談】'+(p.length?p.join('・'):'内容から相談'))+'&body='+encodeURIComponent(m.value)}
/* ご連絡先の欄(その場で送信) */
const go=f.querySelector('.ct-go'),btn=go&&go.querySelector('button');if(!go||!btn)return;
const step=document.createElement('fieldset');step.className='ct-step ct-contact';
step.innerHTML='<legend><span>3</span>ご連絡先<small>お返事に使います。メールか電話のどちらかをご記入ください。</small></legend><div class="ct-fields"><label>お名前・会社名<input id="ct-name" autocomplete="name" maxlength="100" placeholder="例：山田 太郎 / 株式会社〇〇"></label><label>メールアドレス<input id="ct-mail" type="email" autocomplete="email" inputmode="email" maxlength="200" placeholder="例：name@example.com"></label><label>電話番号<input id="ct-tel" type="tel" autocomplete="tel" inputmode="tel" maxlength="40" placeholder="例：090-1234-5678"></label></div><label class="ct-hp" aria-hidden="true">ホームページ<input id="ct-web" tabindex="-1" autocomplete="off"></label><p class="ct-small">いただいた内容は、ご相談へのお返事とお見積りのためだけに使います。</p>';
f.insertBefore(step,go);btn.textContent='この内容で相談を送る →';
{const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let x;while(x=w.nextNode()){if(x.nodeValue.trim()==='メールで送る'&&x.parentElement&&x.parentElement.tagName==='LI')x.nodeValue=x.nodeValue.replace('メールで送る','その場で送信')}}
const err=document.createElement('p');err.className='ct-small ct-err';err.setAttribute('role','alert');go.appendChild(err);
const ref=document.getElementById('detail');
const sty=document.createElement('style');sty.textContent='.ct-hp{position:absolute!important;left:-9999px!important;width:1px;height:1px;overflow:hidden}.ct-err{color:#b3261e;font-weight:700;margin-top:8px}.ct-err:empty{display:none}.ct-contact input{display:block;width:100%;box-sizing:border-box;margin-top:6px}.ct-done-no{font-size:22px;font-weight:800;letter-spacing:.04em}';document.head.appendChild(sty);
if(ref){const cs=getComputedStyle(ref);step.querySelectorAll('.ct-fields input').forEach(i=>{for(const k of['font','padding','border','borderRadius','background','color'])i.style[k]=cs[k];i.style.minHeight='48px'})}
const val=id=>document.getElementById(id).value;
function build(name,mail,tel){const p=picked();return['LOTUS クリーンケアサービス ご担当者様','','清掃の見積り・内容について相談します。','','■ 頼みたいこと：'+(p.length?p.join('、'):'まだ決まっていない(内容から相談)'),'■ 場所：'+val('place'),'■ 地域：'+val('area'),'■ 希望の時期：'+val('when'),'■ 詳しい内容：'+(val('detail').trim()||'内容から相談したいです。'),'','お名前・会社名：'+name,'メール：'+mail,'電話番号：'+tel].join('\n')}
async function send(p){const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),20000);try{const res=await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(p),signal:ac.signal});return await res.json()}catch(_){return{ok:false}}finally{clearTimeout(tm)}}
function showMail(msg){r.querySelector('h2').innerHTML='<span>4</span>メールで送る';const n=r.querySelector('.ct-small');if(n)n.textContent='宛先：office@lotusgroupholdings.com';r.hidden=false;st.textContent=msg;r.focus();r.scrollIntoView({behavior:'smooth',block:'start'})}
f.addEventListener('submit',async ev=>{ev.preventDefault();
 const name=val('ct-name').trim(),mail=val('ct-mail').trim(),tel=val('ct-tel').trim();
 m.value=build(name,mail,tel);link();
 const mailOk=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail),telOk=tel.replace(/\D/g,'').length>=9;
 if(!name||(!mailOk&&!telOk)){err.textContent=!name?'お名前・会社名をご記入ください。':'メールアドレスか電話番号のどちらかをご記入ください。';document.getElementById(!name?'ct-name':'ct-mail').focus();return}
 err.textContent='';const label=btn.textContent;btn.disabled=true;btn.textContent='送信しています…';
 const res=await send({biz:'clean',page:location.pathname,name,email:mail,tel,body:m.value,hp:val('ct-web'),t:Date.now()-T0});
 btn.disabled=false;btn.textContent=label;
 if(res&&res.ok){try{(window.dataLayer=window.dataLayer||[]).push({event:'lotus_lead',lead_biz:'clean'});if(typeof gtag==='function'){gtag('event','generate_lead',{lead_biz:'clean'});gtag('event','conversion',{send_to:'AW-18566441197/M5iZCMuRgMYdEO3RlZVF'})}}catch(_){}
  const no=res.no||'';f.hidden=true;
  r.innerHTML='<h2><span>✓</span>ご相談を受け付けました</h2>'+(no?'<p>受付番号<br><span class="ct-done-no"></span></p>':'')+'<p>内容を確かめて、担当からご連絡します。</p><p class="ct-small">写真があると見積りが早くなります。受付番号を件名に入れて、メールでお送りください。</p><div class="ct-actions"><a class="ct-btn" id="ct-photo">写真をメールで送る ↗</a></div>';
  if(no)r.querySelector('.ct-done-no').textContent=no;
  r.querySelector('#ct-photo').href='mailto:office@lotusgroupholdings.com?subject='+encodeURIComponent('【清掃の相談・写真】受付番号 '+no);
  r.hidden=false;r.focus();r.scrollIntoView({behavior:'smooth',block:'start'});return}
 showMail('送信できませんでした。お手数ですが、下のボタンからメールでお送りください。')});
m.addEventListener('input',link);
document.getElementById('copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(m.value);st.textContent='コピーしました。メールに貼り付けて送信してください。'}catch{m.focus();m.select();st.textContent='本文を選択しました。端末のコピー操作をご利用ください。'}})})();
