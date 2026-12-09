(()=>{
 const base=new URL('.',document.currentScript.src);
 navigator.serviceWorker.addEventListener('message',event=>{
   if(event.data==='review-session' && event.source?.scriptURL===new URL('worker.js?v=v4-color-81f04438f6',base).href)
     event.ports[0]?.postMessage(sessionStorage.getItem('review-key:'+base.pathname));
 });
})();
