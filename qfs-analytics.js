/* Quiz Fans Studio website analytics - GA4, basic Consent Mode v2. */
(() => {
  'use strict';
  const ID = 'G-V4TGTCJ49W';
  const KEY = 'qfs_analytics_consent_v1';
  const MAX_AGE = 180 * 24 * 60 * 60 * 1000;
  const DENIED = {analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'};
  const GRANTED = {...DENIED,analytics_storage:'granted'};
  const apps = {
    'com.quizfansstudio.seeu':'SeeU',
    'com.blockbustervortex':'Block Puzzle Vortex',
    'com.quizfans.directbeam':'DirectBeam',
    'com.mahjong.puzzlematch.math':'Mahjong',
    'com.loveflirtyquiz.app':'Flirty Vibes',
    'com.lauri.couplesdare':'Couples Dare',
    'com.ultimatum.flashshare':'Ultimatum'
  };
  let choice = null, started = false;
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    if(saved && ['accepted','rejected'].includes(saved.value) && Number.isFinite(saved.time) && Date.now()-saved.time >= 0 && Date.now()-saved.time < MAX_AGE) choice = saved.value;
  } catch (_) {}
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
  window.gtag('consent','default',DENIED);
  window['ga-disable-'+ID] = true;
  function enable(){
    if(started) return;
    started = true;
    window['ga-disable-'+ID] = false;
    window.gtag('consent','update',GRANTED);
    window.gtag('js',new Date());
    window.gtag('config',ID,{allow_google_signals:false,allow_ad_personalization_signals:false});
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id='+ID;
    document.head.appendChild(tag);
  }
  function clearAnalyticsCookies(){
    for(const entry of document.cookie.split(';')){
      const name = entry.split('=')[0].trim();
      if(!/^_ga(?:_|$)|^_gid$|^_gat(?:_|$)/.test(name)) continue;
      for(const domain of ['', '; domain='+location.hostname, '; domain=.'+location.hostname]){
        document.cookie = name+'=; Max-Age=0; path=/; SameSite=Lax; Secure'+domain;
      }
    }
  }
  function choose(value){
    const wasStarted = started;
    choice = value;
    try{localStorage.setItem(KEY,JSON.stringify({value,time:Date.now()}));}catch(_){}
    closePanel();
    if(value==='accepted'){enable();return;}
    window['ga-disable-'+ID] = true;
    clearAnalyticsCookies();
    if(wasStarted){window.gtag('consent','update',DENIED);location.reload();}
  }
  const styles = document.createElement('style');
  styles.textContent = `#qfs-consent:not([open]){display:none!important}
#qfs-consent{box-sizing:border-box;position:fixed;inset:0;z-index:2147483640;margin:auto;width:min(540px,calc(100% - 32px));max-width:540px;max-height:calc(100vh - 32px);max-height:calc(100dvh - 32px);overflow:auto;overscroll-behavior:contain;padding:clamp(20px,4vw,32px);border:1px solid rgba(164,210,239,.45);border-radius:24px;background:#142238;color:#f5f8ff;box-shadow:0 24px 80px rgba(0,0,0,.4),inset 0 1px 0 rgba(255,255,255,.10);font:15px/1.6 system-ui,sans-serif;text-align:left;color-scheme:dark}
#qfs-consent::backdrop{background:rgba(7,14,26,.42);backdrop-filter:blur(5px);-webkit-backdrop-filter:blur(5px)}
@supports ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){#qfs-consent{background:linear-gradient(145deg,rgba(26,44,66,.94),rgba(12,24,42,.86));backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px)}}
#qfs-consent h2{font-size:clamp(20px,4vw,25px);line-height:1.25;letter-spacing:-.025em;margin:0 0 12px;color:#fff}
#qfs-consent p{margin:0 0 12px;color:#e0e9f4}
#qfs-consent a{color:#b4edff;text-decoration:underline}
#qfs-consent details{border-top:1px solid rgba(164,210,239,.2);padding-top:12px}
#qfs-consent details p{font-size:14px;margin:10px 0 0}
#qfs-consent summary{cursor:pointer;color:#b4edff}
#qfs-consent .qfs-consent-actions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:22px}
#qfs-consent button,#qfs-analytics-settings{font:inherit;cursor:pointer;border:1px solid #8da7c3;border-radius:12px;background:#20354e;color:#fff;padding:11px 12px}
#qfs-consent button{min-width:0;min-height:48px;font-weight:600;background:#29445e;border-color:#94b6ce;transition:background .15s,border-color .15s;white-space:normal}
#qfs-consent button:hover{background:#365571;border-color:#c1e8fb}
#qfs-consent button:focus-visible,#qfs-consent summary:focus-visible,#qfs-consent a:focus-visible,#qfs-analytics-settings:focus-visible{outline:3px solid #ffd492;outline-offset:3px}
#qfs-analytics-settings{font-size:13px;margin:10px auto;display:block}
@media(max-width:360px){#qfs-consent .qfs-consent-actions{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){#qfs-consent button{transition:none}}`;
  document.head.appendChild(styles);
  const panel = document.createElement('dialog');
  panel.id = 'qfs-consent';
  panel.setAttribute('aria-labelledby','qfs-consent-title');
  panel.innerHTML = '<h2 id="qfs-consent-title">Welcome to Quiz Fans Studio!</h2><p>Thank you for visiting us. We appreciate your time and the trust you place in our studio.</p><p>With your permission, we use Google Analytics and cookies to understand how visitors discover our website, which apps interest them and which links they visit. These insights help us improve our apps and website and plan more relevant future campaigns.</p><p>Analytics is entirely optional and stays disabled unless you accept. Whatever you choose, you have full access to our website and downloads. Thank you for being here!</p><details><summary>Privacy and data information</summary><p>With your permission, Google Analytics uses cookies and collects website usage information, device/browser information, approximate location and campaign information. We use these insights to understand interest in our apps, evaluate campaign performance and guide future improvements to our apps, website and campaigns. We do not enable advertising personalization through this tag. Your preference is saved on this browser for up to 180 days; you can change it at any time using Analytics settings. Google processes analytics data and may process it internationally. Read <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a> and <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">how Google uses data from partner sites</a>. For privacy questions or requests contact <a href="mailto:quizfans.studio@gmail.com">Quiz Fans Studio</a>.</p></details><div class="qfs-consent-actions"><button type="button" data-choice="rejected">Reject analytics</button><button type="button" data-choice="accepted">Accept analytics</button></div>';
  const settings = document.createElement('button');
  settings.id='qfs-analytics-settings';settings.type='button';settings.textContent='Analytics settings';
  function openPanel(){
    if(panel.hasAttribute('open'))return;
    if(typeof panel.showModal==='function')panel.showModal();
    else panel.setAttribute('open','');
    panel.querySelector('button[data-choice="rejected"]').focus({preventScroll:true});
  }
  function closePanel(){
    if(typeof panel.close==='function'&&panel.open)panel.close();
    else panel.removeAttribute('open');
  }
  settings.addEventListener('click',openPanel);
  // Escape closes the dialog without changing an existing preference or granting consent.
  panel.addEventListener('cancel',e=>{e.preventDefault();closePanel();});
  panel.addEventListener('click',e=>{const b=e.target.closest('button[data-choice]');if(b)choose(b.dataset.choice);});
  (document.querySelector('footer')||document.body).appendChild(settings);
  document.body.appendChild(panel);
  if(choice==='accepted')enable();else if(choice===null)openPanel();
  function send(name,params){if(choice==='accepted'&&started)window.gtag('event',name,{...params,send_to:ID});}
  function trackLink(e){
    if(e.type==='auxclick'&&e.button!==1)return;
    const a=e.target.closest?.('a[href]');if(!a)return;
    let url;try{url=new URL(a.href,location.href);}catch(_){return;}
    if(url.protocol!=='https:'&&url.protocol!=='http:')return;
    if(url.hostname==='play.google.com'&&url.pathname==='/store/apps/details'){
      const pkg=url.searchParams.get('id');if(apps[pkg])send('play_store_click',{app_package:pkg,app_name:apps[pkg],link_url:'https://play.google.com/store/apps/details?id='+pkg});
      return;
    }
    const card=a.closest('article.app-card');
    const pkg=card?.querySelector('.package code')?.textContent.trim();
    if(pkg&&apps[pkg]&&url.origin===location.origin){
      if(a.classList.contains('action-main'))send('app_details_click',{app_package:pkg,app_name:apps[pkg],link_url:url.origin+url.pathname});
      else if(/\/windows\.html$/i.test(url.pathname))send('windows_companion_click',{app_package:pkg,app_name:apps[pkg],link_url:url.origin+url.pathname});
    }
    if(url.hostname==='github.com'&&/\/releases\/download\//i.test(url.pathname)&&/\.(exe|msi|zip)$/i.test(url.pathname)){
      const p=/^\/QuizFansStudio\/DirectBeam\//i.test(url.pathname)?'com.quizfans.directbeam':(/^\/QuizFansStudio\/ultimatum-flash\//i.test(url.pathname)?'com.ultimatum.flashshare':null);
      if(p)send('windows_download_click',{app_package:p,app_name:apps[p],link_url:url.origin+url.pathname});
    }
  }
  document.addEventListener('click',trackLink,true);
  document.addEventListener('auxclick',trackLink,true);
})();
