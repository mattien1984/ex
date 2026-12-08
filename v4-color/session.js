(()=>{
 const base=new URL('.',document.currentScript.src);
 navigator.serviceWorker.addEventListener('message',event=>{
   if(event.data==='review-session' && event.source?.scriptURL===new URL('worker.js?v=v4-color-30188d4e56',base).href)
     event.ports[0]?.postMessage(sessionStorage.getItem('review-key:'+base.pathname));
 });
})();
