(async()=>{
 const base=new URL('.',document.currentScript.src);
 const embedded=document.getElementById('review-page');
 const slot='review-key:'+base.pathname;
 const form=document.querySelector('form'), status=form.querySelector('[role=status]'),button=form.querySelector('button');
 const report=(msg)=>{status.textContent=msg;button.disabled=false};
 const init=(async()=>{
   if(embedded)return;
   const list=document.createElement('script');list.src=new URL('files.js?v=v3-6a04f52b84',base);
   await new Promise((ok,fail)=>{list.onload=ok;list.onerror=fail;document.head.append(list)});
   await navigator.serviceWorker.register(new URL('worker.js?v=v3-6a04f52b84',base),{scope:base.pathname});
   await navigator.serviceWorker.ready;
   while(navigator.serviceWorker.controller?.scriptURL!==new URL('worker.js?v=v3-6a04f52b84',base).href)await new Promise(ok=>navigator.serviceWorker.addEventListener('controllerchange',ok,{once:true}));
 })();
 init.catch(()=>report('Could not load the review. Refresh to retry.'));
 async function openPage(raw){
   await init;
   let bytes;
   if(embedded){
     bytes=Uint8Array.from(atob(embedded.textContent.trim()),c=>c.charCodeAt(0));
   }else{
     let page=decodeURIComponent(location.pathname.slice(base.pathname.length));
     if(!page||page.endsWith('/'))page+='index.html';
     const meta=self.reviewFiles[page];
     const response=await fetch(new URL('locked/'+meta[0]+'.bin',base));
     if(!response.ok)throw Error('load');
     bytes=new Uint8Array(await response.arrayBuffer());
   }
   const key=await crypto.subtle.importKey('raw',raw,'AES-GCM',false,['decrypt']);
   const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.slice(0,12)},key,bytes.slice(12));
   sessionStorage.setItem(slot,btoa(String.fromCharCode(...raw)));
   if(embedded){
     document.open();document.write(new TextDecoder().decode(plain));document.close();
     return;
   }
   const channel=new MessageChannel();
   const linked=new Promise((ok,fail)=>{
     const timeout=setTimeout(()=>{channel.port1.close();fail(Error('session'))},8000);
     channel.port1.onmessage=e=>{clearTimeout(timeout);channel.port1.close();e.data===true?ok():fail(Error('session'))};
   });
   navigator.serviceWorker.controller.postMessage({type:'unlock',raw},[channel.port2]);
   await linked;
   const script=document.createElement('script');script.src=new URL('session.js?v=v3-6a04f52b84',base);
   const html=new TextDecoder().decode(plain).replace(/<head\b[^>]*>/i,match=>match+script.outerHTML);
   document.open();document.write(html);document.close();
 }
 form.addEventListener('submit',async e=>{
   e.preventDefault();button.disabled=true;status.textContent='Opening review…';
   try{
    const source=await crypto.subtle.importKey('raw',new TextEncoder().encode(form.querySelector('input').value),'PBKDF2',false,['deriveBits']);
    const raw=await crypto.subtle.deriveBits({name:'PBKDF2',salt:Uint8Array.from(atob('PWcHBX3FB2X2uK0iZmX9kA=='),s=>s.charCodeAt(0)),iterations:600000,hash:'SHA-256'},source,256);
    await openPage(new Uint8Array(raw));
   }catch(err){report(err.name==='OperationError'?'Incorrect password. Try again.':'Could not open the review. Refresh to retry.')}
 });
 const remembered=sessionStorage.getItem(slot);
 if(remembered){form.hidden=true;try{await openPage(Uint8Array.from(atob(remembered),s=>s.charCodeAt(0)))}catch{form.hidden=false;sessionStorage.removeItem(slot);report('Please enter the review password.')}}
})();
