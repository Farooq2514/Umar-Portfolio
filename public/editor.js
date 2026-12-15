(async function(){
 const online=location.protocol.startsWith('http');
 let state;
 try{
  if(online){
   const result=await fetch('/portfolio.json',{cache:'no-store'});
   if(!result.ok)throw Error();
   state=await result.json();
  }else state={owner:true,values:JSON.parse(localStorage.getItem('umar.draft')||'{}')};
 }catch{console.warn('Saved portfolio unavailable');return}
 const items=[];
 function register(section,label,get,set,link=false){
  const key='f'+items.length;
  if(Object.hasOwn(state.values,key))set(state.values[key]);
  items.push({section,label,key,get,set,link})
 }
 const groups={'header':'Header','.hero':'Introduction','.stats':'Achievements','#work article:first-of-type':'Codrax Academy','#work article:last-of-type':'Coaching Centre','#skills':'Skills','#about':'Journey & education','#teaching':'Teaching','#contact':'Contact'};
 for(const [selector,section] of Object.entries(groups)){
  const root=document.querySelector(selector);
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  let n;
  while(n=walker.nextNode()){
   const node=n,el=n.parentElement,value=n.data.trim();
   if(!value||!/[a-z0-9]/i.test(value)||el.closest('svg,#roles,#title,#desc,#route,#menu,nav .links,pre'))continue;
   const label=value.length>53?value.slice(0,50)+'…':value;
   const match=n.data.match(/^(\s*)[\s\S]*?(\s*)$/);
   register(section,label,()=>node.data.trim(),v=>node.data=match[1]+v+match[2]);
  }
 }
 data.forEach((values,i)=>values.forEach((v,j)=>register('Dashboard examples',buttons[i].textContent+' · '+['Heading','Explanation','API route'][j],()=>values[j],x=>values[j]=x)));
 buttons[0].click();
 const urls=new Map();
 document.querySelectorAll('a[href^="https:"],a[href^="mailto:"]').forEach(a=>{
  const url=a.getAttribute('href');
  if(!urls.has(url))urls.set(url,[]);
  urls.get(url).push(a);
 });
 for(const [url,links] of urls){
  const valid=v=>{try{return new URL(v).protocol===(url.startsWith('mailto:')?'mailto:':'https:')}catch{return false}};
  register('Website & profile links',links[0].textContent.trim(),()=>links[0].href,x=>{if(valid(x))links.forEach(a=>a.href=x)},valid);
 }
 document.title=document.querySelector('h1').innerText.replace(/\s+/g,' ')+' | '+document.querySelector('.role').firstChild.textContent;
 if(!state.owner)return;
 const edit=document.createElement('button');edit.id='editProfile';edit.textContent='✎  Edit portfolio';
 const modal=document.createElement('dialog');
 modal.innerHTML='<form><div><h3>Edit portfolio</h3><select aria-label="Choose section"></select></div><div class="editFields"></div><div class="actions"><output aria-live="polite"></output><button type="button">Cancel</button><button class="primary">Save changes</button></div></form>';
 document.body.append(edit,modal);
 const form=modal.querySelector('form'), select=form.querySelector('select'), box=form.querySelector('.editFields'), status=form.querySelector('output'), save=form.querySelector('.primary');
 for(const section of new Set(items.map(i=>i.section)))select.add(new Option(section,section));
 let draft;
 function show(){
  box.replaceChildren();
  for(const i of items.filter(x=>x.section===select.value)){
   const line=document.createElement('label'),value=draft[i.key];
   const input=document.createElement(value.length>60&&!i.link?'textarea':'input');
   input.rows=Math.min(8,Math.ceil(value.length/50)+1);input.value=value;input.maxLength=3500;
   line.textContent=i.label;
   input.oninput=()=>{draft[i.key]=input.value;status.textContent='Unsaved edits'};
   line.append(input);box.append(line)
  }
  box.scrollTop=0;
 }
 edit.onclick=()=>{
  draft=Object.fromEntries(items.map(i=>[i.key,i.get()]));
  status.textContent=online?'Owner editing':'On this device only';
  show();modal.showModal()
 };
 select.onchange=show;
 form.querySelector('button').onclick=()=>modal.close();
 form.onsubmit=async e=>{
  e.preventDefault();
  const values={};
  for(const i of items){
   const v=draft[i.key].trim();
   if(!v||i.link&&!i.link(v)){
    select.value=i.section;show();status.textContent='Check '+i.label;return
   }
   values[i.key]=v
  }
  save.disabled=true;status.textContent='Saving…';
  try{
   if(online){
    const r=await fetch('/portfolio.json',{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({version:state.version,values})});
    if(!r.ok)throw Error(r.status===409?'A newer edit exists. Reload first.':'Save failed. Please retry.');
    state.version=(await r.json()).version;
   }else localStorage.setItem('umar.draft',JSON.stringify(values));
   items.forEach(i=>i.set(values[i.key]));
   buttons[0].click();modal.close();edit.textContent='✓ Changes saved';
   setTimeout(()=>edit.textContent='✎  Edit portfolio',2000);
  }catch(err){status.textContent=err.message}finally{save.disabled=false}
 };
})();
