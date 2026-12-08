importScripts('./files.js?v=v4-color-30188d4e56');
const base=new URL('./',self.location.href);
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const keys=new Map();
self.addEventListener('message',event=>{
 if(event.data?.type!=='unlock'||!event.source?.url.startsWith(base.href)||!event.ports[0])return;
 const key=crypto.subtle.importKey('raw',event.data.raw,'AES-GCM',false,['decrypt']);
 keys.set(event.source.id,key);
 event.waitUntil(key.then(()=>event.ports[0].postMessage(true),()=>event.ports[0].postMessage(false)));
});

async function clientKey(id){
 if(keys.has(id))return keys.get(id);
 const pending=(async()=>{
  const client=await self.clients.get(id);if(!client)throw Error('locked');
  const channel=new MessageChannel();
  const raw=await new Promise((resolve,reject)=>{
   const timeout=setTimeout(()=>{channel.port1.close();reject(Error('locked'))},6000);
   channel.port1.onmessage=e=>{clearTimeout(timeout);channel.port1.close();resolve(e.data)};
   client.postMessage('review-session',[channel.port2]);
  });
  if(!raw)throw Error('locked');
  return crypto.subtle.importKey('raw',Uint8Array.from(atob(raw),s=>s.charCodeAt(0)),'AES-GCM',false,['decrypt']);
 })();
 keys.set(id,pending);
 try{return await pending}catch(err){keys.delete(id);throw err}
}
async function asset(event,meta){
 let key;try{key=await clientKey(event.clientId)}catch{return new Response('Locked',{status:403})}
 const encrypted=await fetch(new URL('locked/'+meta[0]+'.bin',base));
 if(!encrypted.ok)return new Response('Asset unavailable',{status:502});
 const bytes=new Uint8Array(await encrypted.arrayBuffer());
 const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.slice(0,12)},key,bytes.subarray(12));
 const size=plain.byteLength, headers={'Content-Type':meta[1],'Cache-Control':'no-store','Accept-Ranges':'bytes'};
 const range=event.request.headers.get('Range');
 if(range){
  const match=/^bytes=(\d*)-(\d*)$/.exec(range);
  if(!match||(!match[1]&&!match[2]))return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}});
  const start=match[1]?Number(match[1]):Math.max(0,size-Number(match[2]));
  const end=match[1]&&match[2]?Math.min(Number(match[2]),size-1):size-1;
  if(start>end||start>=size)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}});
  headers['Content-Range']='bytes '+start+'-'+end+'/'+size;headers['Content-Length']=String(end-start+1);
  return new Response(plain.slice(start,end+1),{status:206,headers});
 }
 headers['Content-Length']=String(size);return new Response(plain,{headers});
}
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);
 if(url.origin!==base.origin||!url.pathname.startsWith(base.pathname)||event.request.mode==='navigate')return;
 const meta=self.reviewFiles[decodeURIComponent(url.pathname.slice(base.pathname.length))];
 if(Array.isArray(meta)&&meta[1]!=='text/html')event.respondWith(asset(event,meta));
});
