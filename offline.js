import { readdirSync, writeFileSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
const files = readdirSync("dist", { recursive: true, withFileTypes: true })
  .filter((f) => f.isFile() && f.name !== "sw.js")
  .map((f) => f.parentPath.slice(4) + "/" + f.name);
const hash = createHash("sha256");
files.forEach((f) => hash.update(readFileSync("dist" + f)));
writeFileSync(
  "dist/sw.js",
  `
const name='semente-${hash.digest("hex")}'
self.oninstall=e=>e.waitUntil(caches.open(name).then(c=>c.addAll(${JSON.stringify(["/", ...files])})).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('semente-')&&k!==name).map(k=>caches.delete(k)))).then(()=>clients.claim()))
self.onfetch=e=>e.respondWith(caches.open(name).then(cache=>cache.match(e.request,{ignoreSearch:e.request.mode==="navigate"})).then(async r=>{
 if(!r)return fetch(e.request)
 const range=e.request.headers.get('range')?.match(/^bytes=([0-9]+)-([0-9]*)$/)
 if(!range||!e.request.url.endsWith('.mp3'))return r
 const data=await r.arrayBuffer(),start=Number(range[1]),end=Math.min(data.byteLength-1,Number(range[2]||Infinity))
 if(start>end)return new Response(null,{status:416})
 return new Response(data.slice(start,end+1),{status:206,headers:{'Content-Type':'audio/mpeg','Content-Range':'bytes '+start+'-'+end+'/'+data.byteLength,'Content-Length':String(end-start+1),'Accept-Ranges':'bytes'}})
}))
`,
);
