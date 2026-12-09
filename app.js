/* ============================================================
   Mail143 — static demo store (front-end replica)
   Brand name lives HERE only: change SITE_NAME to rename.
   All state is demo data in localStorage. No real money moves.
   ============================================================ */
const SITE_NAME = 'Mail143';
const SUPPORT_TG = 'https://t.me/H143CARE';
const LS_KEY = 'mail143_state_v1';

/* ---------------- catalogue ---------------- */
const CATEGORIES = [
  {slug:'hotmail-outlook', name:'Hotmail & Outlook'},
  {slug:'outlook-domain', name:'Outlook Domain'},
  {slug:'gmail', name:'Gmail'},
  {slug:'gmail-otp', name:'Gmail OTP'},
  {slug:'10-minute-edu', name:'10 Minute Edu'},
  {slug:'gmail-edu-short-live', name:'Gmail Edu Short Live'},
  {slug:'gmail-edu-1-3-day', name:'Gmail Edu 1-3 Day'},
  {slug:'gmail-edu-4-7-day', name:'Gmail Edu 4-7 Day'},
  {slug:'edu-gmail', name:'Gmail Edu 8-90 Day'},
  {slug:'facebook', name:'Facebook'},
  {slug:'icloud-facebook-20-min-otp-warranty', name:'iCloud: Facebook (20 Min OTP Warranty)'},
  {slug:'outlook-edu', name:'Outlook Edu'},
  {slug:'owl-proxy', name:'Proxy'},
  {slug:'vpn', name:'VPN'},
];
const catName = s => (CATEGORIES.find(c=>c.slug===s)||{}).name || s;
let _pid = 0;
function P(cat,name,price,stock,domain,opts={}){ return Object.assign({id:++_pid, slug:name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')+'-'+_pid, cat, name, price, stock, domain:domain||'', preorder:false, icon:'✉️'}, opts); }

const PRODUCTS = [
  /* Hotmail & Outlook — all 25 from the spec */
  P('hotmail-outlook','Trusted Hotmail/Outlook',0.60,9000,'hotmail.com'),
  P('hotmail-outlook','Long Live – Hotmail/Outlook',0.75,8500,'hotmail.com'),
  P('hotmail-outlook','Hotmail Live Forever (Fvia Recovery / Byom.de Recovery)',0.67,7200,'byom.de'),
  P('hotmail-outlook','10m-1h random can be Duplicate',0.36,9500,'hotmail.com'),
  P('hotmail-outlook','48h Plus – Code API',2.51,3000,'outlook.com'),
  P('hotmail-outlook','Outlook.com.fr 10 Minutes',0.36,5000,'outlook.com.fr'),
  P('hotmail-outlook','Outlook.fr 1 Day',0.47,4800,'outlook.fr'),
  P('hotmail-outlook','Outlook.it 1 Day',0.55,4200,'outlook.it'),
  P('hotmail-outlook','Hotmail 1 Day',0.47,6000,'hotmail.com'),
  P('hotmail-outlook','Hotmail 10 Minutes',0.36,8000,'hotmail.com'),
  P('hotmail-outlook','Hotmail.com.pl 1 Day',0.47,3900,'hotmail.com.pl'),
  P('hotmail-outlook','Hotmail.ca 1 Day',0.55,3100,'hotmail.ca'),
  P('hotmail-outlook','Hotmail.co.uk 1 Day',0.55,3300,'hotmail.co.uk'),
  P('hotmail-outlook','Hotmail.com.br 1 Day',0.47,3600,'hotmail.com.br'),
  P('hotmail-outlook','Outlook.com.tr 1 Day',0.55,4100,'outlook.com.tr'),
  P('hotmail-outlook','Outlook.co.id 10 Minutes',0.55,2900,'outlook.co.id'),
  P('hotmail-outlook','Outlook.com 1 Day',0.58,5500,'outlook.com'),
  P('hotmail-outlook','Hotmail.co.th 1 Day',0.60,2700,'hotmail.co.th'),
  P('hotmail-outlook','Hotmail.fr 10 Minutes',0.36,6100,'hotmail.fr'),
  P('hotmail-outlook','Hotmail.se 1 Day',0.36,2400,'hotmail.se'),
  P('hotmail-outlook','Hotmail.co.in 1 Day',0.47,2600,'hotmail.co.in'),
  P('hotmail-outlook','Hotmail.com.tr 10 Minutes',0.55,2300,'hotmail.com.tr'),
  P('hotmail-outlook','Hotmail.com.sg 1 Day',0.60,2100,'hotmail.com.sg'),
  P('hotmail-outlook','Hotmail.com.au 1 Day',0.55,2200,'hotmail.com.au'),
  P('hotmail-outlook','Outlook.com 10 Minutes',0.36,7000,'outlook.com'),
  /* Gmail */
  P('gmail','Gmail New Random Ip 24h',90.20,352,'gmail.com',{icon:'📧'}),
  /* Gmail OTP — representative services, mostly ৳4 */
  ...['Facebook','Google','WhatsApp','Telegram','TikTok','Instagram','YouTube','PayPal','LinkedIn','Yahoo','Binance','ChatGPT','X (Twitter)','Snapchat','Steam','Discord','Viber','Signal','Coinbase','Microsoft'].map(s=>P('gmail-otp','Gmail OTP – '+s,4.00,250000,'gmail.com',{icon:'🔢'})),
  P('gmail-otp','Gmail OTP – Any Website',20.00,100000,'gmail.com',{icon:'🔢'}),
  P('gmail-otp','Gmail OTP – Custom',7.50,100000,'gmail.com',{icon:'🔢'}),
  /* Edu ranges */
  P('10-minute-edu','Gmail Domain Live Random 10 minutes – 10 days SV7',0.55,10000,'edu mail',{icon:'🎓'}),
  P('10-minute-edu','Gmail Edu 10 Minutes (No box)',0.36,8000,'edu mail',{icon:'🎓'}),
  P('10-minute-edu','Gmail Edu 10 Minutes (SV4)',0.49,5650,'edu mail',{icon:'🎓'}),
  P('gmail-edu-short-live','Edu Gmail 10 Minutes (SV1)',0.55,9000,'edu mail',{icon:'🎓'}),
  P('gmail-edu-short-live','Edu Gmail 30 Minutes (SV2)',0.85,8000,'edu mail',{icon:'🎓'}),
  P('gmail-edu-short-live','Edu Gmail 1 Hour (SV4)',1.10,7500,'edu mail',{icon:'🎓'}),
  P('gmail-edu-short-live','Edu Gmail 3 Hours (SV5)',1.45,6000,'edu mail',{icon:'🎓'}),
  P('gmail-edu-short-live','Edu Gmail 6 Hours (SV6)',1.80,5000,'edu mail',{icon:'🎓'}),
  P('gmail-edu-short-live','Edu Gmail 12 Hours (SV7)',2.10,4000,'edu mail',{icon:'🎓'}),
  P('gmail-edu-short-live','Edu Gmail 10 Minutes (Box)',0.75,8500,'edu mail',{icon:'🎓'}),
  P('gmail-edu-short-live','Edu Gmail 1 Hour (No Box)',0.95,7000,'edu mail',{icon:'🎓'}),
  P('gmail-edu-short-live','Edu Gmail 3 Hours (Box)',1.60,4500,'edu mail',{icon:'🎓'}),
  P('gmail-edu-1-3-day','Edu Gmail 1 Day (.org)',0.85,10000,'edu mail',{icon:'🎓'}),
  P('gmail-edu-1-3-day','Edu Gmail 1 Day (SV1)',1.20,9000,'edu mail',{icon:'🎓'}),
  P('gmail-edu-1-3-day','Edu Gmail 2 Days (SV2)',2.40,6000,'edu mail',{icon:'🎓'}),
  P('gmail-edu-1-3-day','Edu Gmail 2 Days (.edu)',3.10,5000,'edu mail',{icon:'🎓'}),
  P('gmail-edu-1-3-day','Edu Gmail 3 Days (SV4)',4.20,3500,'edu mail',{icon:'🎓'}),
  P('gmail-edu-1-3-day','Edu Gmail 3 Days (.org)',5.20,2100,'edu mail',{icon:'🎓'}),
  P('gmail-edu-4-7-day','Edu Gmail 7 Days (.org)',6.10,400,'edu mail',{icon:'🎓'}),
  P('gmail-edu-4-7-day','Edu Gmail 7 Days (SV3)',9.99,20,'edu mail',{icon:'🎓'}),
  P('edu-gmail','Edu Gmail 14 Days (No Box)',18.20,2403,'en.azaleo.us',{icon:'🎓'}),
  P('edu-gmail','Edu Gmail 30 Days (No Box)',37.50,808,'en.azaleo.us',{icon:'🎓'}),
  /* Facebook */
  P('facebook','Facebook Clone 6159',60.00,852,'facebook.com',{icon:'📘'}),
  P('facebook','Facebook Clone 6159',65.00,4800,'facebook.com',{icon:'📘'}),
  P('facebook','Facebook Clone 6159 (New)',65.00,5772,'facebook.com',{icon:'📘'}),
  /* iCloud */
  P('icloud-facebook-20-min-otp-warranty','iCloud Email OTP',3.81,80607,'icloud.com',{icon:'☁️'}),
  /* Outlook Edu — representative */
  ...[['Mail Domain OTP Login 2h',2.11],['Mail Domain OTP Login 6h',3.40],['Mail Domain OTP Login 12h',5.25],['Mail Domain OTP Login 1 Day',8.90],['Mail Domain OTP Login 3 Days',18.50],['Mail Domain OTP Login 7 Days',39.00],['Mail Domain OTP Login 30 Days',140.00],['Mail Domain OTP Login 2h – Vietnamese Name',2.60],['Mail Domain OTP Login 1 Day – Foreign Name',9.40],['Mail Domain OTP Login 7 Days – Vietnamese Name',42.00]].map(([n,pr])=>P('outlook-edu',n,pr,230,'ontogeder.com',{icon:'🎓'})),
  /* Proxy tiers */
  ...[['100Mb',5],['500Mb',24],['1Gb',45],['2Gb',90],['5Gb',190],['10Gb',350],['20Gb',700],['50Gb',2500],['25Gb',875]].map(([t,pr])=>P('owl-proxy','Owl Proxy (Mobile Data Only) – '+t,pr,999,'owlproxy',{icon:'🌐'})),
  /* VPN — from the spec */
  P('vpn','NordVPN 7 Days',20.00,53,'nordvpn',{icon:'🛡️'}),
  P('vpn','NordVPN 30 Days',100.00,0,'nordvpn',{icon:'🛡️',preorder:true}),
  P('vpn','ExpressVPN 30 Days',110.00,0,'expressvpn',{icon:'🛡️',preorder:true}),
  P('vpn','ProtonVPN 30 Days',85.00,0,'protonvpn',{icon:'🛡️',preorder:true}),
  P('vpn','HMA VPN 30 Days',75.00,120,'hma',{icon:'🛡️'}),
  P('vpn','Surfshark 7 Days',20.00,210,'surfshark',{icon:'🛡️'}),
  P('vpn','Surfshark 30 Days',85.00,160,'surfshark',{icon:'🛡️'}),
  P('vpn','Turbo VPN 7 Days',20.00,300,'turbovpn',{icon:'🛡️'}),
  P('vpn','Turbo VPN 30 Days',75.00,190,'turbovpn',{icon:'🛡️'}),
  P('vpn','Windscribe 30 Days',45.00,140,'windscribe',{icon:'🛡️'}),
  P('vpn','FastVPN 30 Days',40.00,180,'fastvpn',{icon:'🛡️'}),
  P('vpn','StrongVPN 30 Days',55.00,95,'strongvpn',{icon:'🛡️'}),
  P('vpn','IPVanish 30 Days',60.00,110,'ipvanish',{icon:'🛡️'}),
  P('vpn','Private Internet Access 30 Days',65.00,105,'pia',{icon:'🛡️'}),
  P('vpn','CyberGhost 7 Days',20.00,240,'cyberghost',{icon:'🛡️'}),
  P('vpn','CyberGhost 30 Days',80.00,130,'cyberghost',{icon:'🛡️'}),
  P('vpn','VyprVPN 30 Days',58.00,88,'vyprvpn',{icon:'🛡️'}),
  P('vpn','Hotspot Shield 30 Days',50.00,150,'hotspotshield',{icon:'🛡️'}),
  P('vpn','TunnelBear 30 Days',42.00,170,'tunnelbear',{icon:'🛡️'}),
  P('vpn','PrivadoVPN 30 Days',48.00,92,'privadovpn',{icon:'🛡️'}),
  P('vpn','Atlas VPN 30 Days',38.00,200,'atlasvpn',{icon:'🛡️'}),
  P('vpn','Mullvad VPN 30 Days',70.00,75,'mullvad',{icon:'🛡️'}),
];
/* Outlook Domain — 28 country domains × ৳1.00, generated */
['outlook.com','outlook.co.id','outlook.co.th','outlook.com.tr','outlook.com.au','outlook.com.br','outlook.com.mx','outlook.com.sg','outlook.fr','outlook.it','outlook.de','outlook.es','outlook.com.pl','outlook.com.ar','outlook.co.uk','outlook.dk','outlook.se','outlook.pt','outlook.be','outlook.hu','outlook.nl','outlook.ch','outlook.sk','outlook.no','outlook.fi','outlook.at','outlook.gr','outlook.cz']
  .forEach(d=>PRODUCTS.push(P('outlook-domain','Outlook Domain – '+d,1.00,1500,d,{icon:'🌍'})));

const bySlug = s => PRODUCTS.find(p=>p.slug===s);
const byId = id => PRODUCTS.find(p=>p.id===Number(id));

/* ---------------- payment methods ---------------- */
const METHODS = [
  {key:'bkash-merchant', name:'bKash Merchant', min:25, err:'Bkash Merchant takes at least ৳25.', gwTitle:'bKash', gwNumber:'01736474971', gwAction:'Make Payment', ussd:'*247#'},
  {key:'bkash-personal', name:'bKash Personal', min:13, err:'Bkash Personal takes at least ৳13.', gwTitle:'bKash Personal', gwNumber:'01736474971', gwAction:'Send Money', ussd:'*247#'},
  {key:'nagad', name:'Nagad Merchant', min:23, err:'Nagad takes at least ৳23.', gwTitle:'Nagad Personal', gwNumber:'01324689996', gwAction:'Send Money', ussd:'*167#'},
  {key:'rocket', name:'Rocket Personal', min:13, err:'Rocket takes at least ৳13.', gwTitle:'Rocket Personal', gwNumber:'013246899968', gwAction:'Send Money', ussd:'*322#'},
  {key:'binance', name:'Binance Pay', min:13, err:'Binance Pay takes at least ৳13.', gwTitle:'Binance Pay', gwNumber:'binance-pay-id-143', gwAction:'Pay', ussd:'Binance app'},
  {key:'usdt', name:'USDT (TRC20)', min:13, err:'USDT takes at least ৳13.', gwTitle:'USDT (TRC20)', gwNumber:'TDEMO143xxxxxxxxxxxxxxxxxxxx', gwAction:'Transfer', ussd:'wallet app'},
];
const methodByKey = k => METHODS.find(m=>m.key===k) || METHODS[0];

/* ---------------- OTP data ---------------- */
const OTP_SERVICES = ['Facebook','Google','WhatsApp','Telegram','TikTok','Instagram','YouTube','PayPal','LinkedIn','Yahoo','Binance','ChatGPT','X (Twitter)','Snapchat','Steam','Viber','Discord','Messenger','OpenAI','Signal','Coinbase','Line','Crypto.com','Bigo Live','Microsoft'];
const OTP_COUNTRIES = [['Bangladesh','🇧🇩',2],['Vietnam','🇻🇳',2],['Afghanistan','🇦🇫',2],['Albania','🇦🇱',2],['Egypt','🇪🇬',2],['Indonesia','🇮🇩',2.5],['Philippines','🇵🇭',3],['Kazakhstan','🇰🇿',3],['India','🇮🇳',3.5],['Pakistan','🇵🇰',4],['United States','🇺🇸',8],['United Kingdom','🇬🇧',12],['Germany','🇩🇪',15],['Canada','🇨🇦',18],['Australia','🇦🇺',20]];

/* ---------------- demo state ---------------- */
function fmt(n){ return '৳' + Number(n).toFixed(2); }
function todayStr(d){ return (d||new Date()).toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'}); }
function fakeEmail(dom){ const n = Math.random().toString(36).slice(2,10); return 'demo.'+n+'@'+(dom||'hotmail.com'); }
function fakePass(){ return 'Demo@'+Math.random().toString(36).slice(2,8)+'1'; }
function fakeToken(){ return 'M.C5'+Math.floor(Math.random()*90+10)+'_DEMO_'+Math.random().toString(36).slice(2,14).toUpperCase(); }

function deliveredItem(product){
  const c = product.cat;
  if(c==='icloud-facebook-20-min-otp-warranty') return fakeEmail('icloud.com');
  if(c==='owl-proxy') return 'proxy.owl-demo.net:8080:demo_user-country-'+['BD','US','IN','SG'][Math.floor(Math.random()*4)]+':'+fakePass();
  if(c==='gmail-edu-short-live'||c==='10-minute-edu') return fakeEmail('edu.example.edu')+'|'+fakePass();
  if(c==='hotmail-outlook'||c==='outlook-domain'||c==='outlook-edu')
    return fakeEmail(product.domain && product.domain.includes('.') ? product.domain : 'hotmail.com')+'|'+fakePass()+'|'+fakeToken()+'|'+fakeEmail('gmail.com');
  if(c==='gmail-otp') return fakeEmail('gmail.com')+'|CODE-'+Math.floor(100000+Math.random()*899999);
  return fakeEmail(product.domain && product.domain.includes('.') ? product.domain : 'gmail.com')+'|'+fakePass();
}

function seedState(){
  const now = Date.now(), day = 86400000;
  const icloudP = bySlug(PRODUCTS.find(p=>p.cat==='icloud-facebook-20-min-otp-warranty').slug);
  const hotP = PRODUCTS.find(p=>p.name==='Outlook.com 1 Day');
  const proxyP = PRODUCTS.find(p=>p.cat==='owl-proxy');
  const orders = [
    {id:2190451, pid:icloudP.id, name:icloudP.name, cat:icloudP.cat, qty:1, unit:icloudP.price, total:3.81, status:'Completed', date:new Date(now-2*day).toISOString(), items:[fakeEmail('icloud.com')]},
    {id:2186372, pid:hotP.id, name:hotP.name, cat:hotP.cat, qty:5, unit:hotP.price, total:2.90, status:'Completed', date:new Date(now-3*day).toISOString(), items:Array.from({length:5},()=>deliveredItem(hotP))},
    {id:2185100, pid:proxyP.id, name:proxyP.name, cat:proxyP.cat, qty:1, unit:proxyP.price, total:proxyP.price, status:'Completed', date:new Date(now-5*day).toISOString(), items:[deliveredItem(proxyP)]},
  ];
  return {
    user:null, balance:15.27, coins:0, memberSince:'Sep 2025',
    orders, nextOrderId:2190452,
    deposits:[
      {id:126800, amount:30.00, method:'bKash Merchant', trx:'1723000111', status:'Approved', date:new Date(now-1*day).toISOString()},
      {id:126700, amount:50.00, method:'bKash Personal', trx:'1723000222', status:'Pending', date:new Date(now-30*day).toISOString()},
    ],
    nextDepositId:126877,
    transactions:[
      {id:214, type:'Purchase', desc:'iCloud Email OTP', method:'Wallet', amount:-3.81, status:'Completed', date:new Date(now-2*day).toISOString(), bal:15.27},
      {id:213, type:'Deposit', desc:'Deposit via bKash Merchant', method:'bKash Merchant', amount:30.00, status:'Completed', date:new Date(now-1*day).toISOString(), bal:19.08},
      {id:212, type:'Refund', desc:'OTP refund — WhatsApp BD', method:'Wallet', amount:2.00, status:'Completed', date:new Date(now-4*day).toISOString(), bal:16.00},
    ],
    nextTxId:215,
    otpHistory:[
      {service:'WhatsApp', country:'Bangladesh', number:'+88017•• •••210', code:'—', price:2.00, status:'Cancelled · refunded', date:new Date(now-1*day).toISOString()},
      {service:'Facebook', country:'Vietnam', number:'+84 90• ••• 881', code:'—', price:2.00, status:'Failed · refunded', date:new Date(now-2*day).toISOString()},
    ],
    codeHistory:[
      {id:551, email:'demo.student@edu.example.edu', code:'483920', status:'Already Read', time:new Date(now-5*3600000).toISOString()},
      {id:550, email:'demo.student@edu.example.edu', code:'771204', status:'Already Read', time:new Date(now-26*3600000).toISOString()},
    ],
    icloud:[{id:38835, address:fakeEmail('icloud.com'), code:'71411', status:'Closed', bought:new Date(now-2*day).toISOString(), emails:1}],
    referrals:[], refCode:'DEMO143',
    apiKey:'mk_live_DEMO••••••••••••4f2a',
  };
}
function loadState(){
  try{ const s = JSON.parse(localStorage.getItem(LS_KEY)); if(s && s.orders) return s; }catch(e){}
  const s = seedState(); localStorage.setItem(LS_KEY, JSON.stringify(s)); return s;
}
let S = loadState();
function save(){ localStorage.setItem(LS_KEY, JSON.stringify(S)); }
function requireAuth(){ if(!S.user){ location.href='login.html'; return false; } return true; }
function toast(msg){ let t=document.querySelector('.toast'); if(!t){ t=document.createElement('div'); t.className='toast'; document.body.appendChild(t);} t.textContent=msg; t.classList.add('show'); setTimeout(()=>t.classList.remove('show'),2200); }
function copyText(txt,msg){ if(navigator.clipboard) navigator.clipboard.writeText(txt).catch(()=>{}); toast(msg||'Copied'); }
function download(name, content, type){ const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([content],{type:type||'text/plain'})); a.download=name; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),2000); }

/* ---------------- shared chrome ---------------- */
function renderChrome(active){
  document.title = document.title.replace('Mail143', SITE_NAME);
  const hdr = document.getElementById('app-header');
  if(hdr){
    hdr.innerHTML = `
    <div class="topbar"><div class="topbar-inner">
      <a class="logo" href="dashboard.html">✉️ ${SITE_NAME}</a>
      <div class="spacer"></div>
      <button class="currency-btn" id="cur-btn" title="Display currency">BDT ৳</button>
      <button class="wallet-pill" onclick="location.href='deposit.html'">💰 ${fmt(S.balance)}</button>
      <div class="acct-wrap">
        <button class="acct-btn" id="acct-btn">${S.user ? S.user.email : ''} ▾</button>
        <div class="acct-menu" id="acct-menu">
          <a href="profile.html">👤 Profile</a>
          <a href="deposit-history.html">🧾 Deposit History</a>
          <a href="referrals.html">🤝 Referrals</a>
          <a href="transactions.html">🔁 Transactions</a>
          <a href="#" id="logout-link">🚪 Logout</a>
        </div>
      </div>
    </div></div>
    <nav class="iconnav"><div class="iconnav-inner">
      ${[['dashboard.html','🏠 Dashboard'],['deposit.html','💳 Deposit'],['orders.html','📦 Orders'],['otp.html','📱 OTP Numbers'],['gmail-codes.html','📨 Gmail Codes'],['icloud.html','☁️ iCloud Mail'],['transactions.html','🔁 Transactions'],['referrals.html','🤝 Referrals']].map(([h,l])=>`<a href="${h}" class="${active===h?'active':''}">${l}</a>`).join('')}
    </div></nav>`;
    document.getElementById('acct-btn').onclick = e=>{ e.stopPropagation(); document.getElementById('acct-menu').classList.toggle('open'); };
    document.addEventListener('click', ()=>{ const m=document.getElementById('acct-menu'); if(m) m.classList.remove('open'); });
    document.getElementById('logout-link').onclick = e=>{ e.preventDefault(); S.user=null; save(); location.href='index.html'; };
    document.getElementById('cur-btn').onclick = ()=>toast('Demo: prices are shown in BDT (৳) only');
  }
  const ftr = document.getElementById('app-footer');
  if(ftr){
    ftr.innerHTML = `<footer><div class="container">
      <span>© 2026 ${SITE_NAME}. All rights reserved.</span><div class="spacer" style="flex:1"></div>
      <a href="about.html">About</a><a href="terms.html">Terms</a><a href="privacy.html">Privacy</a><a href="${SUPPORT_TG}" target="_blank" rel="noopener">Support</a>
    </div></footer>
    <a class="tg-float" href="${SUPPORT_TG}" target="_blank" rel="noopener" title="Telegram Support">✈️</a>`;
  }
}

/* ---------------- product grid ---------------- */
function productCard(p){
  return `<div class="pcard">
    <div class="picon">${p.icon}</div>
    <h4>${p.name}</h4>
    <div class="price ${p.preorder?'g':''}">${fmt(p.price)}</div>
    <div class="checks">✔ High Quality<br>✔ Instant Delivery<br>✔ Secure Access</div>
    <div class="stock">Stock: ${p.stock.toLocaleString()}${p.domain?`<br>Maybe domain: ${p.domain}`:''}</div>
    ${p.preorder?'<span class="badge amber">Pre-order</span>':''}
    <div class="actions">
      <button class="btn-buy ${p.preorder?'pre':''}" onclick="location.href='product.html?slug=${p.slug}'">${p.preorder?'Pre-order':'Buy Now'}</button>
      <a href="product.html?slug=${p.slug}">View details →</a>
    </div></div>`;
}
function renderGrid(el, list){ el.innerHTML = list.length ? list.map(productCard).join('') : '<div class="card">No products found.</div>'; }
function renderPills(el, activeCat){
  el.innerHTML = `<button class="pill ${!activeCat?'active':''}" data-cat="">All</button>` +
    CATEGORIES.map(c=>`<button class="pill ${activeCat===c.slug?'active':''}" data-cat="${c.slug}">${c.name}</button>`).join('');
  el.querySelectorAll('.pill').forEach(b=>b.onclick=()=>{ location.search = b.dataset.cat ? '?cat='+b.dataset.cat : ''; });
}

/* ---------------- pages ---------------- */
const PAGE = document.body.dataset.page || '';

if(PAGE==='home'){
  document.querySelectorAll('.site-name').forEach(e=>e.textContent=SITE_NAME);
  const params = new URLSearchParams(location.search);
  let cat = params.get('cat')||'', q = params.get('q')||'';
  const grid = document.getElementById('home-grid');
  const list = PRODUCTS.filter(p=>(!cat||p.cat===cat)&&(!q||p.name.toLowerCase().includes(q.toLowerCase())));
  renderGrid(grid, list.slice(0,24));
  renderPills(document.getElementById('home-pills'), cat);
  const si = document.getElementById('home-search'); if(si){ si.value=q; si.addEventListener('input',()=>{ const u=new URLSearchParams(location.search); const v=si.value.trim(); v?u.set('q',v):u.delete('q'); history.replaceState(null,'','?'+u.toString()); const l=PRODUCTS.filter(p=>(!cat||p.cat===cat)&&(!v||p.name.toLowerCase().includes(v.toLowerCase()))); renderGrid(grid,l.slice(0,24)); }); }
  document.getElementById('live-deposits').innerHTML = [['a•••@gmail.com','bKash Merchant','৳500.00','2 min ago'],['r•••@yahoo.com','Nagad Personal','৳100.00','6 min ago'],['s•••@gmail.com','Binance Pay','৳1,000.00','11 min ago']].map(r=>`<div class="feed-item"><span>${r[0]} · ${r[1]}</span><b>${r[2]}</b><span class="badge green">Approved</span><span class="muted">${r[3]}</span></div>`).join('');
  document.getElementById('live-purchases').innerHTML = [['m•••@gmail.com','iCloud Email OTP','৳3.81'],['t•••@hotmail.com','Trusted Hotmail/Outlook ×50','৳30.00'],['k•••@gmail.com','Owl Proxy – 1Gb','৳45.00']].map(r=>`<div class="feed-item"><span>${r[0]} · ${r[1]}</span><b>${r[2]}</b><span class="badge blue">Completed</span></div>`).join('');
  document.getElementById('home-orders').innerHTML = S.orders.map(o=>`<tr><td>#${o.id}</td><td>${o.name}</td><td>${o.qty}</td><td>${fmt(o.total)}</td><td><span class="badge green">${o.status}</span></td><td>${todayStr(new Date(o.date))}</td></tr>`).join('');
}

if(PAGE==='login'){
  document.querySelectorAll('.site-name').forEach(e=>e.textContent=SITE_NAME);
  let mode='login';
  const sw=document.getElementById('auth-switch'), title=document.getElementById('auth-title'), sub=document.getElementById('auth-sub'), btn=document.getElementById('auth-btn');
  function setMode(m){ mode=m; title.textContent = m==='login' ? 'Sign In' : 'Create Account'; sub.textContent = m==='login' ? 'Welcome back. Enter your details to continue.' : 'Create your account to start shopping.'; btn.textContent = m==='login' ? 'Sign In' : 'Create Account'; sw.innerHTML = m==='login' ? `Don't have an account? <a href="#" id="sw-link">Create one</a>` : `Already have an account? <a href="#" id="sw-link">Sign in</a>`; document.getElementById('sw-link').onclick=e=>{e.preventDefault(); setMode(mode==='login'?'register':'login');}; }
  setMode(new URLSearchParams(location.search).get('mode')==='register' ? 'register' : 'login');
  document.getElementById('auth-form').addEventListener('submit', e=>{
    e.preventDefault();
    const email=document.getElementById('auth-email').value.trim()||'demo@example.com';
    S.user={email}; save(); location.href='dashboard.html?welcome=1';
  });
}

if(PAGE==='dashboard'){
  if(requireAuth()){
    renderChrome('dashboard.html');
    if(new URLSearchParams(location.search).get('welcome')) document.getElementById('welcome').innerHTML='<div class="alert green">Welcome back! 👋</div>';
    const params=new URLSearchParams(location.search);
    let cat=params.get('cat')||'', q=params.get('q')||'', sort='featured';
    const grid=document.getElementById('dash-grid');
    function apply(){
      let list=PRODUCTS.filter(p=>(!cat||p.cat===cat)&&(!q||p.name.toLowerCase().includes(q.toLowerCase())));
      if(sort==='low') list=[...list].sort((a,b)=>a.price-b.price);
      if(sort==='high') list=[...list].sort((a,b)=>b.price-a.price);
      if(sort==='popular'||sort==='stock') list=[...list].sort((a,b)=>b.stock-a.stock);
      document.getElementById('match-note').textContent = q ? `${list.length} products match “${q}”` : `${list.length} products`;
      renderGrid(grid,list);
    }
    renderPills(document.getElementById('dash-pills'), cat);
    const si=document.getElementById('dash-search'); si.value=q;
    si.addEventListener('input',()=>{ q=si.value.trim(); const u=new URLSearchParams(location.search); q?u.set('q',q):u.delete('q'); history.replaceState(null,'','?'+u.toString()); apply(); });
    document.getElementById('dash-sort').addEventListener('change',e=>{ sort=e.target.value; apply(); });
    document.getElementById('clear-search').onclick=()=>{ si.value=''; q=''; history.replaceState(null,'','dashboard.html'+(cat?'?cat='+cat:'')); apply(); };
    apply();
  }
}

if(PAGE==='product'){
  if(requireAuth()){
    renderChrome('dashboard.html');
    const p = bySlug(new URLSearchParams(location.search).get('slug')) || PRODUCTS[0];
    document.getElementById('p-crumb').innerHTML = `Store › <a href="dashboard.html?cat=${p.cat}">${catName(p.cat)}</a> › ${p.name}`;
    document.getElementById('p-left').innerHTML = `
      <div style="font-size:3rem">${p.icon}</div><h2 style="margin:.4rem 0">${p.name}</h2>
      <div class="muted">${catName(p.cat)}</div>
      <div style="margin:.6rem 0"><span class="badge green">Available</span> ${p.preorder?'<span class="badge amber">Pre-order</span>':''}</div>
      <div style="font-size:1.6rem;font-weight:800;color:var(--red)">${fmt(p.price)}</div>
      <div class="kv"><span>Stock</span><b>${p.stock.toLocaleString()}</b></div>
      <div class="kv"><span>Delivery</span><b>${p.preorder?'Manual (Pre-order)':'Instant'}</b></div>
      ${p.domain?`<div class="kv"><span>Domain</span><b>${p.domain}</b></div>`:''}
      <h4 style="margin-top:1rem">About This Product</h4>
      <p class="checks" style="color:var(--muted);line-height:1.7">✔ High Quality<br>✔ Instant Delivery<br>✔ Secure Access</p>
      <h4 style="margin-top:1rem">Share this product</h4>
      <div class="copyrow" style="justify-content:space-between"><span class="small" style="overflow:hidden;text-overflow:ellipsis">${location.href}</span><button id="share-copy">Copy</button></div>
      <div style="display:flex;gap:.5rem;margin-top:.4rem"><a class="btn green" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(p.name+' '+location.href)}">WhatsApp</a><a class="btn" target="_blank" rel="noopener" href="${SUPPORT_TG}">Telegram</a><a class="btn" target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(location.href)}">Facebook</a></div>`;
    document.getElementById('share-copy').onclick=()=>copyText(location.href,'Product link copied');
    const qty=document.getElementById('qty'), sub=document.getElementById('subtotal'), tot=document.getElementById('total');
    function recalc(){ const n=Math.max(1,parseInt(qty.value)||1); sub.textContent=fmt(p.price*n); tot.textContent=fmt(p.price*n); }
    qty.addEventListener('blur',recalc); /* original recalculates on blur, not while typing */
    document.getElementById('q-minus').onclick=()=>{ qty.value=Math.max(1,(parseInt(qty.value)||1)-1); recalc(); };
    document.getElementById('q-plus').onclick=()=>{ qty.value=(parseInt(qty.value)||1)+1; recalc(); };
    recalc();
    document.getElementById('p-balance').innerHTML = `Balance: <b>${fmt(S.balance)}</b> · <a href="deposit.html">Add funds</a>`;
    document.getElementById('more-cat').innerHTML = PRODUCTS.filter(x=>x.cat===p.cat&&x.id!==p.id).slice(0,4).map(productCard).join('') || '<p class="muted">No more products in this category.</p>';
    document.getElementById('buy-btn').onclick=()=>{
      const n=Math.max(1,parseInt(qty.value)||1), total=p.price*n;
      if(S.balance < total){ return; } /* original quirk: insufficient balance = silently nothing */
      S.balance = Math.round((S.balance-total)*100)/100;
      const order={id:S.nextOrderId++, pid:p.id, name:p.name, cat:p.cat, qty:n, unit:p.price, total:Math.round(total*100)/100, status:'Completed', date:new Date().toISOString(), items:Array.from({length:n},()=>deliveredItem(p))};
      S.orders.unshift(order);
      S.transactions.unshift({id:S.nextTxId++, type:'Purchase', desc:p.name, method:'Wallet', amount:-order.total, status:'Completed', date:order.date, bal:S.balance});
      if(p.cat==='icloud-facebook-20-min-otp-warranty'){ order.items.forEach(a=>S.icloud.unshift({id:38835+S.icloud.length+1, address:a, code:String(Math.floor(10000+Math.random()*89999)), status:'Open', bought:order.date, emails:0})); }
      save(); location.href='order.html?id='+order.id;
    };
  }
}

if(PAGE==='deposit'){
  if(requireAuth()){
    renderChrome('deposit.html');
    document.getElementById('dep-balance').textContent = fmt(S.balance);
    let method = METHODS[0], amount = 0;
    const amt=document.getElementById('dep-amount'), err=document.getElementById('dep-error'), pay=document.getElementById('dep-pay');
    const mwrap=document.getElementById('dep-methods');
    mwrap.innerHTML = METHODS.map(m=>`<div class="method ${m.key===method.key?'sel':''}" data-k="${m.key}">${m.name}<span class="min">Min ${fmt(m.min)} · via PipraPay</span></div>`).join('');
    mwrap.querySelectorAll('.method').forEach(el=>el.onclick=()=>{ method=methodByKey(el.dataset.k); mwrap.querySelectorAll('.method').forEach(x=>x.classList.toggle('sel',x.dataset.k===method.key)); validate(); });
    document.querySelectorAll('.chip').forEach(c=>c.onclick=()=>{ amt.value=c.dataset.v; validate(); });
    function validate(){
      amount = parseFloat(amt.value)||0;
      const bad = !amount || amount < method.min;
      err.style.display = amount && amount < method.min ? 'block' : 'none';
      if(amount && amount < method.min) err.textContent = method.err;
      document.getElementById('sum-amount').textContent = fmt(amount||0);
      document.getElementById('sum-method').textContent = method.name+' · PipraPay';
      document.getElementById('sum-after').textContent = fmt(S.balance + (amount||0));
      document.getElementById('sum-receive').textContent = fmt(amount||0);
      pay.disabled = bad; pay.textContent = bad ? 'Check the amount' : `Pay ${fmt(amount)} with ${method.name}`;
    }
    amt.addEventListener('input',validate); validate();
    pay.onclick=()=>{ sessionStorage.setItem('gw_attempt', JSON.stringify({method:method.key, amount})); location.href='gateway.html'; };
    document.getElementById('dep-recent').innerHTML = S.deposits.slice(0,5).map(d=>`<tr><td>#${d.id}</td><td>${d.method}</td><td>${fmt(d.amount)}</td><td><span class="badge ${d.status==='Approved'?'green':'amber'}">${d.status}</span></td><td>${todayStr(new Date(d.date))}</td></tr>`).join('') || '<tr><td colspan="5" class="muted">No deposits yet.</td></tr>';
  }
}

if(PAGE==='gateway'){
  const att = JSON.parse(sessionStorage.getItem('gw_attempt')||'null');
  if(!att){ location.href='deposit.html'; }
  else{
    const m = methodByKey(att.method), isBkash = m.key.startsWith('bkash');
    const gwId = String(Math.floor(100000000+Math.random()*899999999));
    document.getElementById('gw-title').textContent = m.gwTitle+' - '+SITE_NAME;
    document.getElementById('gw-amount').textContent = att.amount.toFixed(2)+' BDT';
    document.getElementById('gw-merchant').textContent = SITE_NAME;
    document.getElementById('gw-steps').innerHTML = `
      <div>1️⃣ Dial <b>${m.ussd}</b> or open the ${m.gwTitle.split(' ')[0]} app</div>
      <div>2️⃣ Choose <b>${m.gwAction}</b></div>
      <div>3️⃣ Send to this number:</div>
      <div class="copyrow"><span>${m.gwNumber}</span><button data-copy="${m.gwNumber}">Copy</button></div>
      <div>4️⃣ Amount:</div>
      <div class="copyrow"><span>${att.amount.toFixed(2)} BDT</span><button data-copy="${att.amount.toFixed(2)}">Copy</button></div>
      <div>5️⃣ Enter your PIN inside your own app to confirm</div>
      <div>6️⃣ Paste the <b>Transaction ID</b> in the box below and press Verify</div>`;
    document.querySelectorAll('[data-copy]').forEach(b=>b.onclick=()=>copyText(b.dataset.copy,'Copied'));
    let revealed=false;
    document.getElementById('gw-verify').onclick=()=>{
      const trx=(document.getElementById('gw-trx').value||'').trim();
      if(isBkash && !revealed){
        revealed=true;
        document.getElementById('gw-mobile-wrap').style.display='block';
        const rb=document.getElementById('gw-red'); rb.style.display='block'; rb.textContent='Enter mobile number';
        return;
      }
      const isWrongTest = trx.toUpperCase()==='WRONGTEST99'; /* spec: WRONGTEST99 or <8 chars = failed reference */
      if(!isBkash && !isWrongTest && trx.length>=8 && /^[a-z0-9]+$/i.test(trx)){
        /* success path (Nagad-style in the spec) */
        S.balance = Math.round((S.balance+att.amount)*100)/100;
        const dep={id:S.nextDepositId++, amount:att.amount, method:m.gwTitle, trx:gwId, status:'Approved', date:new Date().toISOString()};
        S.deposits.unshift(dep);
        S.transactions.unshift({id:S.nextTxId++, type:'Deposit', desc:'Deposit via '+m.name, method:m.gwTitle, amount:att.amount, status:'Completed', date:dep.date, bal:S.balance});
        save(); sessionStorage.removeItem('gw_attempt'); sessionStorage.setItem('dh_banner','credited');
        document.getElementById('gw-main').style.display='none';
        const done=document.getElementById('gw-done'); done.style.display='block';
        document.getElementById('gw-receipt').innerHTML=`<div class="receipt"><b>PAYMENT RECEIPT</b><br>Method: ${m.gwTitle}<br>Amount: ${att.amount.toFixed(2)} BDT<br>Status: Completed ✓</div>`;
        setTimeout(()=>location.href='deposit-history.html',1800);
        return;
      }
      /* wrong / too-short TrxID → Pending page → deposit-history red alert, NO record */
      sessionStorage.removeItem('gw_attempt'); sessionStorage.setItem('dh_banner','noref');
      document.getElementById('gw-main').style.display='none';
      const pend=document.getElementById('gw-pending'); pend.style.display='block';
      document.getElementById('gw-pend-sum').innerHTML=`Payment Method: ${m.name}<br>Amount Paid: ${att.amount.toFixed(2)}BDT`;
      let n=4; const cd=document.getElementById('gw-count');
      const iv=setInterval(()=>{ n--; if(cd) cd.textContent='Redirecting in '+n+' seconds...'; if(n<=0){ clearInterval(iv); location.href='deposit-history.html'; } },1000);
    };
  }
}

if(PAGE==='deposit-history'){
  if(requireAuth()){
    renderChrome('deposit.html');
    const b=sessionStorage.getItem('dh_banner');
    if(b==='credited'){ document.getElementById('dh-alert').innerHTML='<div class="alert green">This payment was already credited.</div>'; sessionStorage.removeItem('dh_banner'); }
    if(b==='noref'){ document.getElementById('dh-alert').innerHTML='<div class="alert red">No payment reference was returned.</div>'; sessionStorage.removeItem('dh_banner'); }
    const approved=S.deposits.filter(d=>d.status==='Approved').reduce((a,d)=>a+d.amount,0);
    const pending=S.deposits.filter(d=>d.status==='Pending').reduce((a,d)=>a+d.amount,0);
    document.getElementById('dh-stats').innerHTML=[['Total Deposits',fmt(approved+pending)],['Approved',fmt(approved)],['Pending',fmt(pending)],['Rejected',fmt(0)]].map(x=>`<div class="stat-card"><div class="num">${x[1]}</div><div class="lbl">${x[0]}</div></div>`).join('');
    let lastDay='';
    document.getElementById('dh-rows').innerHTML = S.deposits.map(d=>{
      const day=todayStr(new Date(d.date)); let head='';
      if(day!==lastDay){ lastDay=day; head=`<tr class="day-header"><td colspan="6">${day}</td></tr>`; }
      return head+`<tr><td>#${d.id}</td><td>${fmt(d.amount)}</td><td>${d.method}</td><td>${d.trx}</td><td><span class="badge ${d.status==='Approved'?'green':'amber'}">${d.status}</span></td><td>${day}</td></tr>`;
    }).join('') || '<tr><td colspan="6" class="muted">No deposits yet.</td></tr>';
    const q=document.getElementById('dh-search');
    q.addEventListener('input',()=>{ const v=q.value.toLowerCase(); document.querySelectorAll('#dh-rows tr:not(.day-header)').forEach(r=>r.style.display=r.textContent.toLowerCase().includes(v)?'':'none'); });
  }
}

if(PAGE==='orders'){
  if(requireAuth()){
    renderChrome('orders.html');
    const prods=[...new Set(S.orders.map(o=>o.name))];
    const sel=document.getElementById('ord-product'); sel.innerHTML='<option value="">All products</option>'+prods.map(n=>`<option>${n}</option>`).join('');
    function draw(){
      const q=document.getElementById('ord-search').value.toLowerCase(), st=document.getElementById('ord-status').value, pr=sel.value;
      const list=S.orders.filter(o=>(!q||('#'+o.id+' '+o.name).toLowerCase().includes(q))&&(!st||o.status===st)&&(!pr||o.name===pr));
      document.getElementById('ord-rows').innerHTML = list.map(o=>`<tr><td><a href="order.html?id=${o.id}">#${o.id}</a></td><td>${o.name}</td><td>${o.qty}</td><td>${fmt(o.unit)}</td><td>${fmt(o.total)}</td><td><span class="badge green">${o.status}</span></td><td>${todayStr(new Date(o.date))}</td><td><a href="order.html?id=${o.id}">👁 View</a> · <a href="#" data-dl="${o.id}">⬇ Download</a></td></tr>`).join('') || '<tr><td colspan="8" class="muted">No orders found.</td></tr>';
      document.querySelectorAll('[data-dl]').forEach(a=>a.onclick=e=>{ e.preventDefault(); const o=S.orders.find(x=>x.id==a.dataset.dl); download('order-'+o.id+'.txt', o.items.join('\n')); });
    }
    ['ord-search','ord-status','ord-product'].forEach(id=>document.getElementById(id).addEventListener('input',draw)); draw();
  }
}

if(PAGE==='order'){
  if(requireAuth()){
    renderChrome('orders.html');
    const o=S.orders.find(x=>x.id===Number(new URLSearchParams(location.search).get('id'))) || S.orders[0];
    if(o){
      document.getElementById('ord-title').innerHTML=`ORDER #${o.id} <button class="btn light" style="padding:.2rem .6rem" id="ord-copyid">Copy</button>`;
      document.getElementById('ord-copyid').onclick=()=>copyText(String(o.id),'Order ID copied');
      document.getElementById('ord-meta').innerHTML=`<h3 style="margin:0">${o.name}</h3><div class="muted">${todayStr(new Date(o.date))} • ${catName(o.cat)}</div><div style="margin-top:.4rem"><span class="badge green">${o.status}</span></div>`;
      document.getElementById('ord-stats').innerHTML=[['Quantity',o.qty],['Unit price',fmt(o.unit)],['Delivered',o.items.length],['Total paid',fmt(o.total)]].map(x=>`<div class="stat-card"><div class="num">${x[1]}</div><div class="lbl">${x[0]}</div></div>`).join('');
      document.getElementById('ord-items').value=o.items.join('\n');
      document.getElementById('ord-count').textContent=o.items.length;
      document.getElementById('ord-copyall').onclick=()=>copyText(o.items.join('\n'),'All items copied');
      document.getElementById('ord-txt').onclick=()=>download('order-'+o.id+'.txt', o.items.join('\n'));
      document.getElementById('ord-csv').onclick=()=>download('order-'+o.id+'.csv', 'Delivered Item\n'+o.items.map(i=>'"'+i.replace(/"/g,'""')+'"').join('\n'), 'text/csv');
      if(o.cat==='icloud-facebook-20-min-otp-warranty'){
        const ic=document.getElementById('ord-icloud'); ic.style.display='block';
        document.getElementById('ord-readcode').onclick=()=>location.href='icloud.html';
      }
    }
  }
}

if(PAGE==='accounts'){
  if(requireAuth()){
    renderChrome('orders.html');
    const groups={};
    S.orders.forEach(o=>{ (groups[o.name]=groups[o.name]||[]).push(...o.items); });
    const names=Object.keys(groups);
    document.getElementById('acc-chips').innerHTML='<button class="pill active" data-g="">All</button>'+names.map(n=>`<button class="pill" data-g="${n}">${n} (${groups[n].length})</button>`).join('');
    function draw(f){
      document.getElementById('acc-groups').innerHTML = names.filter(n=>!f||n===f).map(n=>`
        <div class="card"><div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:.5rem">
          <h3 style="margin:0">${n} — ${groups[n].length} items</h3>
          <span><button class="btn" data-exp="${n}">Export</button> <button class="btn light" style="border:1px solid var(--border)" data-cp="${n}">Copy</button></span></div>
          <textarea class="codebox" readonly style="margin-top:.7rem">${groups[n].slice(0,2000).join('\n')}</textarea>
          ${groups[n].length>2000?'<p class="muted small">Showing newest 2,000 — Export downloads them all.</p>':''}
        </div>`).join('') || '<div class="card">No purchased accounts yet.</div>';
      document.querySelectorAll('[data-exp]').forEach(b=>b.onclick=()=>download(b.dataset.exp.replace(/[^a-z0-9]+/gi,'-')+'.txt', groups[b.dataset.exp].join('\n')));
      document.querySelectorAll('[data-cp]').forEach(b=>b.onclick=()=>copyText(groups[b.dataset.cp].join('\n'),'Group copied'));
    }
    document.querySelectorAll('#acc-chips .pill').forEach(b=>b.onclick=()=>{ document.querySelectorAll('#acc-chips .pill').forEach(x=>x.classList.remove('active')); b.classList.add('active'); draw(b.dataset.g); });
    draw('');
  }
}

if(PAGE==='otp'){
  if(requireAuth()){
    renderChrome('otp.html');
    document.getElementById('otp-services').innerHTML = OTP_SERVICES.map(s=>`<div class="svc" data-s="${s}">📱<br>${s}<br><span class="muted small">from ৳2.00</span></div>`).join('');
    let chosen='';
    document.querySelectorAll('.svc').forEach(el=>el.onclick=()=>{
      chosen=el.dataset.s;
      document.getElementById('otp-country-title').textContent='Select Country (188 countries) — '+chosen;
      document.getElementById('otp-countries').innerHTML = OTP_COUNTRIES.map(c=>`<div class="country-row"><span>${c[1]} ${c[0]}</span><span><b>${fmt(c[2])}</b> · <a href="#" class="otp-more">More options</a></span></div>`).join('');
      document.querySelectorAll('.otp-more').forEach(a=>a.onclick=e=>{ e.preventDefault(); toast('Demo: more options for this country would open here'); });
      document.getElementById('otp-country-wrap').scrollIntoView({behavior:'smooth'});
    });
    document.getElementById('otp-hist').innerHTML = S.otpHistory.map(h=>`<tr><td>${h.service} (${h.country})</td><td>${h.number}</td><td>${h.code}</td><td>${fmt(h.price)}<br><span class="muted small">refunded</span></td><td>${h.status}</td><td>${todayStr(new Date(h.date))}</td></tr>`).join('');
    document.querySelectorAll('.tab').forEach(t=>t.onclick=()=>{
      document.querySelectorAll('.tab').forEach(x=>x.classList.remove('active')); t.classList.add('active');
      const email = t.dataset.tab==='email';
      document.getElementById('otp-email-note').style.display = email?'block':'none';
      toast(email?'Email inbox OTP — pick a service':'Phone number (SMS) OTP — pick a service');
    });
  }
}

if(PAGE==='gmail-codes'){
  if(requireAuth()){
    renderChrome('gmail-codes.html');
    document.getElementById('gc-hist').innerHTML = S.codeHistory.map(c=>`<tr><td>${c.id}</td><td>${c.email}</td><td><b>${c.code}</b></td><td><span class="badge blue">${c.status}</span></td><td>${new Date(c.time).toLocaleString('en-GB')}</td></tr>`).join('');
    document.getElementById('edu-btn').onclick=()=>{
      const v=document.getElementById('edu-email').value.trim();
      document.getElementById('edu-out').innerHTML = v ? `<div class="alert green">Demo result for <b>${v}</b>: latest code <b>483920</b> from facebook.com — “483920 is your Facebook confirmation code”. (Works for Edu Gmail only. Doesn't work for Normal Gmail.)</div>` : '<div class="alert red">Enter an email address first.</div>';
      if(v){ S.codeHistory.unshift({id:(S.codeHistory[0]?S.codeHistory[0].id+1:552), email:v, code:'483920', status:'Already Read', time:new Date().toISOString()}); save(); }
    };
    document.getElementById('tt-btn').onclick=()=>{
      const lines=document.getElementById('tt-input').value.split('\n').filter(x=>x.trim());
      document.getElementById('tt-out').innerHTML = lines.length ? '<div class="alert green">Demo check complete: '+lines.length+' account(s) checked — all Live ✓ (demo result).</div>' : '<div class="alert red">Paste at least one account (username|password per line).</div>';
    };
    document.getElementById('inbox-btn').onclick=()=>{
      const lines=document.getElementById('inbox-input').value.split('\n').filter(x=>x.trim());
      document.getElementById('inbox-out').innerHTML = lines.length ? '<div class="alert green">Demo: fetched latest message for '+lines.length+' account(s) — code <b>771204</b> from instagram.com (demo result).</div>' : '<div class="alert red">Paste at least one account line first.</div>';
    };
  }
}

if(PAGE==='icloud'){
  if(requireAuth()){
    renderChrome('icloud.html');
    const p = PRODUCTS.find(x=>x.cat==='icloud-facebook-20-min-otp-warranty');
    document.getElementById('ic-price').textContent = fmt(p.price);
    document.getElementById('ic-buy').onclick=()=>{
      if(S.balance < p.price){ toast('Insufficient balance — add funds first'); return; }
      S.balance=Math.round((S.balance-p.price)*100)/100;
      const addr=fakeEmail('icloud.com');
      const entry={id:38835+S.icloud.length+1, address:addr, code:String(Math.floor(10000+Math.random()*89999)), status:'Open', bought:new Date().toISOString(), emails:1};
      S.icloud.unshift(entry);
      const order={id:S.nextOrderId++, pid:p.id, name:p.name, cat:p.cat, qty:1, unit:p.price, total:p.price, status:'Completed', date:entry.bought, items:[addr]};
      S.orders.unshift(order);
      S.transactions.unshift({id:S.nextTxId++, type:'Purchase', desc:p.name, method:'Wallet', amount:-p.price, status:'Completed', date:entry.bought, bal:S.balance});
      save(); draw(); toast('iCloud address purchased (demo)');
    };
    function draw(){
      const sel = new URLSearchParams(location.search).get('id');
      document.getElementById('ic-list').innerHTML = S.icloud.map(a=>`<div class="feed-item"><span>☁️ <a href="icloud.html?id=${a.id}">${a.address}</a><br><span class="muted small">Purchased ${todayStr(new Date(a.bought))} · ${a.emails} email(s)</span></span><span class="badge ${a.status==='Open'?'green':'grey'}">${a.status}</span><span>Code: <b>${a.code}</b></span></div>`).join('') || '<p class="muted">No addresses yet.</p>';
      const a = S.icloud.find(x=>x.id===Number(sel)) || S.icloud[0];
      if(a){
        const open = a.status==='Open';
        document.getElementById('ic-detail').innerHTML = `
          <div class="green-head">iCloud code — ${a.address}</div>
          ${open?'<div class="alert green">Address is within its 20-minute window — Refresh inbox and Copy All are active.</div>':'<div class="alert red">This address is closed — its email inbox is read-only.</div>'}
          <div class="card" style="background:#f8fafc;text-align:center"><div class="muted">Code</div><div style="font-size:2rem;font-weight:800">${a.code}</div>
          <button class="btn" id="ic-copycode">Copy code</button> <button class="btn light" style="border:1px solid var(--border)" id="ic-copyaddr">Copy address</button></div>
          <div style="display:flex;gap:.5rem;flex-wrap:wrap;margin:.6rem 0">
            <button class="btn" id="ic-refresh" ${open?'':'disabled'}>🔄 Refresh inbox</button>
            <button class="btn light" style="border:1px solid var(--border)" id="ic-copyall" ${open?'':'disabled'}>Copy All</button>
          </div>
          <h4>📥 Inbox (${a.emails})</h4>
          <div class="feed-item"><span><b>Facebook</b> — “${a.code} is your Facebook confirmation code”<br><span class="muted small">${todayStr(new Date(a.bought))} · Unread</span></span>
          <button class="btn" id="ic-viewmail">View full email</button></div>
          <div id="ic-mailbox" style="display:none;margin-top:.7rem">
            <div style="display:flex;gap:.5rem;margin-bottom:.4rem"><button class="btn light" style="border:1px solid var(--border)" id="ic-hidemail">Hide email</button></div>
            <iframe class="emailframe" srcdoc="&lt;div style='font-family:Arial;padding:24px'&gt;&lt;h2 style='color:#1877f2'&gt;Facebook&lt;/h2&gt;&lt;p&gt;Hi, your confirmation code is:&lt;/p&gt;&lt;div style='font-size:32px;font-weight:bold'&gt;${a.code}&lt;/div&gt;&lt;p&gt;Enter this code to confirm your account.&lt;/p&gt;&lt;button style='background:#1877f2;color:#fff;border:none;padding:10px 18px;border-radius:6px'&gt;Confirm your account&lt;/button&gt;&lt;p style='color:#888;font-size:12px'&gt;If you didn't request this, you can unsubscribe from these emails.&lt;/p&gt;&lt;/div&gt;"></iframe>
          </div>`;
        document.getElementById('ic-copycode').onclick=()=>copyText(a.code,'Code copied');
        document.getElementById('ic-copyaddr').onclick=()=>copyText(a.address,'Address copied');
        const rf=document.getElementById('ic-refresh'); if(rf) rf.onclick=()=>toast('Inbox refreshed — no new mail (demo)');
        const ca=document.getElementById('ic-copyall'); if(ca) ca.onclick=()=>copyText(a.address+' — Code: '+a.code,'Copied all');
        document.getElementById('ic-viewmail').onclick=()=>{ document.getElementById('ic-mailbox').style.display='block'; };
        document.getElementById('ic-hidemail').onclick=()=>{ document.getElementById('ic-mailbox').style.display='none'; };
      }
    }
    draw();
  }
}

if(PAGE==='transactions'){
  if(requireAuth()){
    renderChrome('transactions.html');
    const dep=S.transactions.filter(t=>t.type==='Deposit').reduce((a,t)=>a+t.amount,0);
    const pur=S.transactions.filter(t=>t.type==='Purchase').reduce((a,t)=>a+Math.abs(t.amount),0);
    const ref=S.transactions.filter(t=>t.type==='Refund').reduce((a,t)=>a+t.amount,0);
    document.getElementById('tx-stats').innerHTML=[['Deposited',fmt(dep)],['Purchased',fmt(pur)],['Refunded',fmt(ref)]].map(x=>`<div class="stat-card"><div class="num">${x[1]}</div><div class="lbl">${x[0]}</div></div>`).join('');
    function draw(){
      const ty=document.getElementById('tx-type').value;
      const list=S.transactions.filter(t=>!ty||t.type===ty);
      document.getElementById('tx-rows').innerHTML=list.map(t=>`<tr><td>${t.id}</td><td>${t.type}</td><td>${t.desc}</td><td>${t.method}</td><td style="color:${t.amount<0?'var(--red)':'#059669'}"><b>${t.amount<0?'−':'+'}${fmt(Math.abs(t.amount))}</b></td><td>${t.status}</td><td>${todayStr(new Date(t.date))}</td><td>${fmt(t.bal)}</td></tr>`).join('') || '<tr><td colspan="8" class="muted">No transactions.</td></tr>';
    }
    document.getElementById('tx-type').addEventListener('input',draw); draw();
    document.getElementById('tx-export').onclick=()=>{
      const csv='#,TYPE,DESCRIPTION,METHOD,AMOUNT,STATUS,DATE\n'+S.transactions.map(t=>[t.id,t.type,'"'+t.desc+'"',t.method,t.amount.toFixed(2),t.status,todayStr(new Date(t.date))].join(',')).join('\n');
      download('transactions.csv', csv, 'text/csv'); toast('transactions.csv downloaded');
    };
  }
}

if(PAGE==='referrals'){
  if(requireAuth()){
    renderChrome('referrals.html');
    const link=location.origin+location.pathname.replace('referrals.html','login.html')+'?mode=register&ref='+S.refCode;
    document.getElementById('ref-link').value=link;
    document.getElementById('ref-copy').onclick=()=>copyText(link,'Referral link copied');
    document.getElementById('ref-stats').innerHTML=[['Total Referrals',S.referrals.length],['Total Earned',fmt(0)],['This Month',fmt(0)]].map(x=>`<div class="stat-card"><div class="num">${x[1]}</div><div class="lbl">${x[0]}</div></div>`).join('');
    document.getElementById('ref-rows').innerHTML = S.referrals.length ? S.referrals.map(r=>`<tr><td>${r.name}</td><td>${r.email}</td><td>${r.joined}</td><td>${fmt(r.earned)}</td></tr>`).join('') : '<tr><td colspan="4" class="muted">No referrals yet — share your link!</td></tr>';
  }
}

if(PAGE==='profile'){
  if(requireAuth()){
    renderChrome('');
    const totalSpent=S.orders.reduce((a,o)=>a+o.total,0), totalDep=S.deposits.filter(d=>d.status==='Approved').reduce((a,d)=>a+d.amount,0);
    const owned=S.orders.reduce((a,o)=>a+o.items.length,0);
    document.getElementById('pf-head').innerHTML=`<div style="display:flex;gap:1rem;align-items:center"><div style="width:64px;height:64px;border-radius:50%;background:var(--blue);color:#fff;display:flex;align-items:center;justify-content:center;font-size:1.8rem;font-weight:800">${(S.user.email[0]||'u').toUpperCase()}</div><div><h3 style="margin:0">${S.user.email}</h3><div class="muted">Member Since ${S.memberSince}</div><span class="badge green">Active Customer</span> <span class="badge amber">🪙 Coins: ${S.coins}</span></div></div>`;
    document.getElementById('pf-stats').innerHTML=[['Wallet Balance',fmt(S.balance)],['Total Orders',S.orders.length],['Total Spent',fmt(totalSpent)],['Coins',S.coins],['Total Deposited',fmt(totalDep)],['Total Referrals',S.referrals.length],['Accounts Owned',owned],['Transactions',S.transactions.length]].map(x=>`<div class="stat-card"><div class="num">${x[1]}</div><div class="lbl">${x[0]}</div></div>`).join('');
    document.getElementById('pf-info').innerHTML=`<div class="kv"><span>Name</span><b>${S.user.email.split('@')[0]}</b></div><div class="kv"><span>Email Address</span><b>${S.user.email}</b></div><div class="kv"><span>Phone Number</span><b>Not provided</b></div><div class="kv"><span>Member Since</span><b>${S.memberSince}</b></div><div class="kv"><span>Status</span><b>Active</b></div>`;
    document.getElementById('pf-pass-form').addEventListener('submit',e=>{ e.preventDefault(); toast('Password updated (demo)'); e.target.reset(); });
    document.getElementById('pf-apikey').value=S.apiKey;
    document.getElementById('pf-genkey').onclick=()=>{ S.apiKey='mk_live_DEMO••••••••••••'+Math.random().toString(16).slice(2,6); save(); document.getElementById('pf-apikey').value=S.apiKey; toast('New API key generated (demo)'); };
  }
}

if(PAGE==='static'){
  document.querySelectorAll('.site-name').forEach(e=>e.textContent=SITE_NAME);
  if(S.user){ renderChrome(''); }
  else{
    const hdr=document.getElementById('app-header');
    if(hdr) hdr.innerHTML=`<div class="topbar"><div class="topbar-inner"><a class="logo" href="index.html">✉️ ${SITE_NAME}</a><div class="spacer"></div><a class="btn light" href="login.html">Login</a><a class="btn" style="background:#059669" href="login.html?mode=register">Create Account</a></div></div>`;
    const ftr=document.getElementById('app-footer');
    if(ftr) ftr.innerHTML=`<footer><div class="container"><span>© 2026 ${SITE_NAME}. All rights reserved.</span><div style="flex:1"></div><a href="about.html">About</a><a href="terms.html">Terms</a><a href="privacy.html">Privacy</a><a href="${SUPPORT_TG}" target="_blank" rel="noopener">Support</a></div></footer>`;
  }
}
