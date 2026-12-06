/* Bouton « Accueil » : visible seulement dans l'app installée sur l'écran d'accueil (pas de bouton retour sur iPhone).
   On peut le faire glisser vers le haut ou le bas s'il gêne : sa position est mémorisée. */
(function(){
  var me=document.currentScript, home=new URL('./', me ? me.src : location.href).href;
  var app=window.navigator.standalone===true||(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||/[?&]app=1/.test(location.search);
  if(!app) return;
  function add(){
    var y=50; try{ y=+localStorage.getItem('home_btn_y')||50 }catch(e){}
    var a=document.createElement('a');
    a.href=home; a.setAttribute('aria-label','Accueil');
    a.innerHTML='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/></svg>';
    a.style.cssText='position:fixed;left:0;top:'+y+'%;transform:translateY(-50%);z-index:2147483647;width:22px;height:50px;display:flex;align-items:center;justify-content:center;padding-left:env(safe-area-inset-left);background:rgba(20,27,40,.92);border:1px solid #273247;border-left:0;border-radius:0 12px 12px 0;color:#ffd23f;text-decoration:none;box-shadow:0 4px 14px rgba(0,0,0,.35);touch-action:none;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none';
    var startY=0, moved=false;
    a.addEventListener('touchstart',function(e){ startY=e.touches[0].clientY; moved=false },{passive:true});
    a.addEventListener('touchmove',function(e){
      var cy=e.touches[0].clientY; if(Math.abs(cy-startY)>6) moved=true;
      if(moved){ e.preventDefault(); y=Math.min(92,Math.max(8,cy/innerHeight*100)); a.style.top=y+'%' }
    },{passive:false});
    a.addEventListener('touchend',function(){ if(moved){ try{localStorage.setItem('home_btn_y',String(Math.round(y)))}catch(e){} } });
    a.addEventListener('click',function(e){ if(moved){ e.preventDefault(); moved=false } });
    document.body.appendChild(a);
  }
  if(document.body) add(); else document.addEventListener('DOMContentLoaded',add);
})();
