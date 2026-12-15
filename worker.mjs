export default {async fetch(req,env){
 const u=new URL(req.url),path=u.pathname==='/'?'/index.html':u.pathname;
 const reply=(v,status=200)=>Response.json(v,{status,headers:{'Cache-Control':'private, no-store'}});
 if(path==='/portfolio.json'){
  const email=req.headers.get('oai-authenticated-user-email')?.toLowerCase()||'';
  const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(email))),x=>x.toString(16).padStart(2,'0')).join('');
  const owner=!!req.headers.get('oai-authenticated-user-id')&&digest==='10783dc5b79926f33f36e5ba17f4a50500e29b3539256be23c871b7c20679aed';
  const key='portfolio/content-v1.json';
  if(req.method==='GET'){
   const file=await env.BUCKET.get(key);
   return reply({owner,version:file?.etag||'',values:file?await file.json():{}});
  }
  if(!owner||req.method!=='PUT'||req.headers.get('origin')!==u.origin||req.headers.get('content-type')!=='application/json')return reply({},403);
  const body=await req.text();if(body.length>120000)return reply({},413);
  let obj;try{obj=JSON.parse(body)}catch{return reply({},400)}
  const {values,version}=obj||{};
  if(typeof version!=='string'||!values||typeof values!=='object'||Array.isArray(values)||Object.entries(values).some(([k,v])=>!/^f\d+$/.test(k)||typeof v!=='string'||v.length>3500))return reply({},400);
  const old=await env.BUCKET.head(key);
  if((old?.etag||'')!==version)return reply({},409);
  const stored=await env.BUCKET.put(key,JSON.stringify(values),{onlyIf:old?{etagMatches:version}:new Headers({'If-None-Match':'*'})});
  return stored?reply({version:stored.etag}):reply({},409)
 }
 if(!Object.hasOwn(files,path))return new Response('Missing',{status:404});
 const ext=path.split('.').pop();
 return new Response(ext==='pdf'?Uint8Array.from(atob(files[path]),x=>x.charCodeAt(0)):files[path],{headers:{'Content-Type':({pdf:'application/pdf',html:'text/html; charset=utf-8',css:'text/css',js:'text/javascript'})[ext],'Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'}})
}}
