/* Accès protégé par mot de passe (verrou côté navigateur : suffit à écarter les visiteurs, ce n'est pas un vrai chiffrement). */
(function(){
  var H='8f5a91bbc3f768a227d4c67022197bd173084d6af578729e283ea8b7b51e5169', K='osc26_gate';
  try{ if(localStorage.getItem(K)===H) return }catch(e){}
  var st=document.createElement('style');
  st.textContent='html{visibility:hidden!important;background:#0b0f17}#osc26gate,#osc26gate *{visibility:visible!important}';
  document.head.appendChild(st);
  function sha(t){ return crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)).then(function(b){ return Array.from(new Uint8Array(b)).map(function(x){return x.toString(16).padStart(2,'0')}).join('') }) }
  function show(){
    var d=document.createElement('div'); d.id='osc26gate';
    d.style.cssText='position:fixed;inset:0;z-index:2147483647;background:#0b0f17;color:#eef2f8;display:flex;align-items:center;justify-content:center;padding:24px;font:16px/1.4 -apple-system,BlinkMacSystemFont,system-ui,sans-serif';
    d.innerHTML='<form style="width:100%;max-width:340px;text-align:center">'+
      '<div style="font-size:46px;font-weight:900;color:#ffd23f;line-height:1">OSC 26</div>'+
      '<div style="color:#8b97ab;margin:10px 0 22px">Accès réservé · entre le mot de passe</div>'+
      '<input type="password" autocomplete="current-password" autocapitalize="characters" placeholder="Mot de passe" style="width:100%;padding:15px;border-radius:13px;border:1px solid #273247;background:#141b28;color:#eef2f8;font-size:18px;text-align:center;outline:none">'+
      '<button style="width:100%;margin-top:12px;padding:15px;border-radius:13px;border:0;background:#ffd23f;color:#111;font-weight:800;font-size:17px">Entrer</button>'+
      '<div class="e" style="color:#ff5c72;font-weight:650;margin-top:12px;min-height:22px"></div></form>';
    document.body.appendChild(d);
    var f=d.querySelector('form'), i=d.querySelector('input'), e=d.querySelector('.e');
    setTimeout(function(){ i.focus() },60);
    f.addEventListener('submit',function(ev){
      ev.preventDefault();
      sha(i.value.trim().toUpperCase()).then(function(h){
        if(h===H){ try{localStorage.setItem(K,H)}catch(x){} d.remove(); st.remove() }
        else { e.textContent='Mot de passe incorrect'; i.value=''; i.focus() }
      });
    });
  }
  if(document.body) show(); else document.addEventListener('DOMContentLoaded',show);
})();
