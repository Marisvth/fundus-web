;(()=>{
const board=$('inbox'),status=$('ibStatus'),list=$('ibList'),picker=$('ibFiles'),send=$('ibSend'),auto=$('ibAuto')
const labels={'T-Shirt':'a t-shirt','Hemd':'a button down shirt','Bluse':'a blouse','Pullover':'a knitted sweater','Hoodie':'a hooded sweatshirt','Jacke':'a jacket','Mantel':'a long coat','Jeans':'a pair of denim jeans','Hose':'a pair of trousers','Shorts':'short pants','Kleid':'a dress','Rock':'a skirt','Schuhe':'a pair of shoes','Accessoire':'a bag or fashion accessory','Detail':'a close-up of a clothing label or fabric detail','Kleidung':'other clothes or an unknown object'}
const types=Object.keys(labels).filter(t=>t!=='Detail')
const endpoint='/rest/v1/fundus_items'
let pending=[],uploadId=null,processing=false,frame,reply,serial=0,epoch=0,failed=new Set(),dirty=new Set()
const jobs=()=>items.filter(x=>x.meta?.inbox)
const msg=t=>status.textContent=t
const meta=inbox=>marker+JSON.stringify({links:[],pants:false,inbox})
const patch=async (x,body)=>{
 const rows=await api(endpoint+'?id=eq.'+encodeURIComponent(x.id)+'&revision=eq.'+Number(x.revision),'PATCH',{...body,revision:x.revision+1})
 if(rows.length!==1)throw Error('Auf einem anderen Gerät geändert. Bitte neu laden.')
 return unpack(rows[0])
}
function exportPanel(q,rows){
 const line=node(q,'div','');line.className='row'
 const selected=new Set(rows)
 const toggles=[]
 btn(line,'Alle auswählen',()=>{toggles.forEach(c=>c.checked=true);rows.forEach(x=>selected.add(x));count()})
 btn(line,'Auswahl leeren',()=>{toggles.forEach(c=>c.checked=false);selected.clear();count()})
 const download=btn(line,'',run(async()=>{
 const take=rows.filter(x=>selected.has(x))
 if(!take.length)return
 try{
 const encoder=new TextEncoder(),parts=[],entries=[]
 const crcTable=Array.from({length:256},(_,i)=>{for(let k=0;k<8;k++)i=i&1?(i>>>1)^0xedb88320:i>>>1;return i>>>0})
 let offset=0,central=0
 const le=(n,size=2)=>Array.from({length:size},(_,i)=>(n>>>(8*i))&255)
 function add(path,data){
 if(offset+data.length>500000000||entries.length>=65000)throw Error('Bitte weniger Artikel auf einmal exportieren.')
 let crc=-1
 for(const value of data)crc=(crc>>>8)^crcTable[(crc^value)&255]
 const name=encoder.encode(path)
 const common=[...le(20),...le(2048),...le(0),...le(0),...le(33),...le(~crc,4),...le(data.length,4),...le(data.length,4),...le(name.length),0,0]
 const header=new Uint8Array([80,75,3,4,...common,...name])
 const record=new Uint8Array([80,75,1,2,...le(20),...common,...Array(10).fill(0),...le(offset,4),...name])
 parts.push(header,data);entries.push(record);central+=record.length;offset+=header.length+data.length
 }
 for(const [j,x] of take.entries()){
 download.textContent='Packe '+(j+1)+' / '+take.length
 const folder=String(j+1).padStart(3,'0')+'-'+x.meta.vintedDraft.type.replace(/[^a-zA-Z0-9-]/g,'')+'/'
 const {name,desc}=vText(x,x.meta.vintedDraft)
 add(folder+'Anzeige.txt',encoder.encode([name,desc,x.price>0?money(x.price):'Preis offen',x.meta.parcel||''].join('\r\n\r\n')))
 let number=0
 for(const [i,path] of x.photos.entries()){
 if(x.roles?.[i]==='Vorher')continue
 const r=await fetch(await source(path))
 if(!r.ok)throw Error('Foto nicht geladen. Bitte neu versuchen.')
 const blob=await r.blob()
 add(folder+String(++number).padStart(2,'0')+(blob.type==='image/avif'?'.avif':'.jpg'),new Uint8Array(await blob.arrayBuffer()))
 }
 }
 const end=new Uint8Array([80,75,5,6,0,0,0,0,...le(entries.length),...le(entries.length),...le(central,4),...le(offset,4),0,0])
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([...parts,...entries,end],{type:'application/zip'}));a.download='Fundus-Vinted.zip';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
 }finally{count()}
 }), 'primary')
 function count(){download.textContent='Als ZIP laden · '+selected.size;download.disabled=!selected.size}
 count()
 return (card,x)=>{
 const l=node(card,'label','Für ZIP auswählen '),c=node(l,'input','')
 c.type='checkbox';c.style.width='auto';c.checked=true;toggles.push(c)
 c.onchange=()=>{if(c.checked)selected.add(x);else selected.delete(x);count()}
 }
}

function updateUpload(){
 send.hidden=!pending.length
 send.textContent='Alle hochladen · '+pending.length
 $('ibCount').textContent=pending.length?pending.length+' Fotos ausgewählt':'Alle Bilder eines Stapels zusammen auswählen. Keine Texte nötig.'
 $('ibReset').hidden=!pending.length||pending.some(p=>p.path)
 picker.disabled=pending.some(p=>p.path);$('ibOpen').disabled=picker.disabled
}
picker.onchange=()=>{
 if(!picker.files.length)return
 pending=Array.from(picker.files,file=>({file}));picker.value='';uploadId=crypto.randomUUID();updateUpload()
}
$('ibReset').onclick=()=>{pending=[];updateUpload()}
send.onclick=run(async()=>{
 if(dirty.size)throw Error('Bitte zuerst die geänderte Zuordnung speichern.')
 if(!pending.length)return
 const uid=session.user.id
 try{
 for(const [i,p] of pending.entries()){
 if(p.path)continue
 msg('Lade Foto '+(i+1)+' von '+pending.length+' hoch …')
 const image=await jpeg(p.file)
 const path=uid+'/'+crypto.randomUUID()+'.jpg'
 await api('/storage/v1/object/fundus/'+path,'POST',image)
 p.path=path
 }
 const row={id:uploadId,title:'Fotostapel',category:'Kleidung',stage:'Entwurf',photos:pending.map(p=>p.path),note:meta({state:'waiting'})}
 try{await api(endpoint,'POST',row)}catch(e){
 const check=await api(endpoint+'?id=eq.'+uploadId+'&select=id')
 if(!check.some(r=>r.id===uploadId))throw e
 }
 pending=[];updateUpload();msg('In der Warteschlange gespeichert.');await reload()
 }catch(e){updateUpload();msg(pending.length?'Upload unterbrochen. Erneut hochladen setzt den Stapel fort.':'Gespeichert. Bitte neu laden.');throw e}
})
function stop(){
 frame?.remove();frame=null
 if(reply){clearTimeout(reply.timer);reply.no(Error('Analyse beendet'));reply=null}
}
function wait(id,timeout){
 return new Promise((ok,no)=>{
 const timer=setTimeout(()=>{reply=null;no(Error('Zeitüberschreitung'))},timeout)
 reply={ok,no,timer,id}
 })
}
window.addEventListener('message',e=>{
 if(!frame||e.source!==frame.contentWindow||!reply||e.origin!=='null')return
 const d=e.data
 if(!d||(reply.id===0?!d.ready:d.id!==reply.id))return
 const r=reply;reply=null;clearTimeout(r.timer)
 if(d.error)r.no(Error('Bildmodell nicht verfügbar'))
 else r.ok(d)
})
async function analyse(rgb,w,h){
 if(!frame){
 frame=document.createElement('iframe');frame.hidden=true;frame.setAttribute('sandbox','allow-scripts')
 frame.src='./sort411.html';const started=wait(0,20000);document.body.append(frame);await started
 }
 const id=++serial,result=wait(id,180000)
 frame.contentWindow.postMessage({id,labels:Object.values(labels),pixels:rgb.buffer,w,h},'*',[rgb.buffer])
 const {scores,vector}=await result
 if(!Array.isArray(scores)||scores.length!==Object.keys(labels).length||!Array.isArray(vector)||!vector.length||![...scores,...vector].every(Number.isFinite))throw Error('Ungültiges Analyseergebnis')
 const best=Math.max(...scores),type=Object.keys(labels)[scores.indexOf(best)]
 const prob=1/scores.reduce((s,n)=>s+Math.exp(n-best),0)
 return {vector,type:prob<.30?'Kleidung':type,uncertain:prob<.60}
}
async function pixels(path){
 const r=await fetch(await source(path))
 if(!r.ok)throw Error('Foto konnte nicht geladen werden.')
 const img=await createImageBitmap(await r.blob()),c=document.createElement('canvas'),s=320/Math.max(img.width,img.height)
 const w=c.width=Math.max(1,Math.round(img.width*s)),h=c.height=Math.max(1,Math.round(img.height*s))
 const ctx=c.getContext('2d');ctx.drawImage(img,0,0,w,h);img.close()
 const data=ctx.getImageData(0,0,w,h).data,rgb=new Uint8Array(w*h*3),hist=Array(64).fill(0)
 for(let i=0,j=0;i<data.length;i+=4){
 const a=rgb[j++]=data[i],b=rgb[j++]=data[i+1],d=rgb[j++]=data[i+2]
 if(i/4%w>w*.16&&i/4%w<w*.84&&i/4>w*h*.1&&i/4<w*h*.9)hist[(a>>6)*16+(b>>6)*4+(d>>6)]++
 }
 return {rgb,w,h,hist:hist.map(Math.sqrt)}
}
function sim(a,b){
 let xy=0,xx=0,yy=0
 for(let i=0;i<a.length;i++){xy+=a[i]*b[i];xx+=a[i]**2;yy+=b[i]**2}
 return xy/(Math.sqrt(xx*yy)||1)
}
function group(data){
 const out=[]
 data.forEach((v,i)=>{
 let best=null,high=-1
 for(const g of out){
 const near=i-g.ids.at(-1)===1,ref=data[g.ids[0]]
 if(v.type==='Detail'&&near&&g.type!=='Kleidung'){best=g;break}
 if(g.type!==v.type||v.type==='Kleidung')continue
 const color=sim(v.hist,ref.hist),score=.8*sim(v.vector,ref.vector)+.2*color
 if(color>.68&&score>(near?.84:.915)&&score>high){high=score;best=g}
 }
 if(best){best.ids.push(i);best.check=true}
 else out.push({type:v.type==='Detail'?'Kleidung':v.type,ids:[i],check:v.uncertain||v.type==='Detail'})
 })
 return out
}
async function processJob(x,light=false){
 if(processing||busy||!session||dirty.size)return
 processing=true
 const token=epoch
 try{
 const data=[]
 for(const [i,path] of x.photos.entries()){
 if(epoch!==token)return
 msg('PC sortiert · '+(i+1)+' / '+x.photos.length+(frame||light?'':' · Erstes Laden des Bildmodells kann einige Minuten dauern.'))
 const p=await pixels(path)
 if(epoch!==token)return
 const info=light?{type:'Kleidung',uncertain:true}:await analyse(p.rgb,p.w,p.h)
 data.push({...info,hist:p.hist})
 }
 if(epoch!==token)return
 let groups=group(data)
 if(light){
 groups=[]
 data.forEach((v,i)=>{
 const last=groups.at(-1)
 if(last&&sim(data[last.ids[0]].hist,v.hist)>.965)last.ids.push(i)
 else groups.push({ids:[i],type:'Kleidung',check:true})
 })
 }
 const updated=await patch(x,{note:meta({state:'review',groups})})
 msg(light?'Nach Farbähnlichkeit sortiert. Bitte Kategorien selbst wählen.':groups.length+' Vorschläge gespeichert. Bitte Bilder und Kategorien prüfen.')
 if(epoch===token){
 const saved=items.find(r=>r.id===x.id)
 if(saved?.revision===x.revision){Object.assign(saved,updated)}
 }
 }catch(e){
 if(epoch!==token)return
 failed.add(x.id);stop();msg('Analyse unterbrochen. Erneut versuchen oder Fotos selbst zuordnen. '+e.message)
 }finally{processing=false;if(epoch===token)draw()}
}
function draw(){
 board.hidden=demo||area!=='Bestand'
 if(!session||demo){list.replaceChildren();return}
 const rows=jobs(),count=rows.reduce((n,x)=>n+x.photos.length,0)
 $('ibTotal').textContent=count?count+' Fotos · '+rows.length+' Stapel':'Bereit für Fotos'
 if(!dirty.size){
 list.replaceChildren()
 for(const x of rows){
 const job=x.meta.inbox,card=node(list,'section','');card.className='ibCard'
 const label=job.state==='waiting'?(failed.has(x.id)?'Analyse offen':'Wartet auf PC'):job.state==='locked'?'Übernahme fortsetzen':'Zuordnung prüfen'
 node(card,'strong',label+' · '+x.photos.length+' Fotos')
 if(job.state==='waiting'){
 const strip=node(card,'div','');strip.className='ibStrip'
 for(const path of x.photos.slice(0,6))photo(strip,path)
 const row=node(card,'div','');row.className='row'
 btn(row,'Jetzt sortieren',()=>{failed.delete(x.id);processJob(x)}).disabled=processing
 if(failed.has(x.id))btn(row,'Nur nach Farbe gruppieren',()=>processJob(x,true))
 btn(row,'Selbst zuordnen',run(async()=>{
 if(processing)throw Error('Bitte die laufende Analyse abwarten.')
 await patch(x,{note:meta({state:'review',groups:x.photos.map((_,i)=>({ids:[i],type:'Kleidung',check:true}))})});await reload()
 }))
 }else if(job.state==='locked')btn(card,'Speichern fortsetzen',run(()=>finish(x)))
 else review(card,x,structuredClone(job.groups))
 }
 }
 if(!dirty.size&&!board.hidden&&auto.checked&&!processing&&!busy&&!document.hidden&&!$('dashboard').hidden){
 const x=rows.find(x=>x.meta.inbox.state==='waiting'&&!failed.has(x.id))
 if(x)processJob(x)
 }
}
function review(card,x,groups){
 const body=node(card,'div','')
 function paintReset(){groups=structuredClone(x.meta.inbox.groups);paint()}
 function mark(){
 dirty.add(x.id)
 for(const other of list.children)if(other!==card)other.inert=true
 }
 function change(){mark();paint()}
 function paint(){
 body.replaceChildren()
 const grid=node(body,'div','');grid.className='ibGrid'
 groups.forEach((g,k)=>{
 const box=node(grid,'div','');box.className='ibGroup'
 node(box,'small','Artikel '+(k+1)+(g.check?' · Bitte prüfen':' · Vorschlag'))
 const sel=node(box,'select','');options(sel,types);sel.value=g.type;sel.setAttribute('aria-label','Kategorie Artikel '+(k+1))
 sel.onchange=()=>{g.type=sel.value;mark()}
 for(const i of g.ids){
 const pair=node(box,'div','');pair.className='ibPair'
 const img=photo(pair,x.photos[i]);img.onclick=()=>{if(img.src){$('big').src=img.src;$('zoom').showModal()}}
 const move=node(pair,'select','');move.setAttribute('aria-label','Foto '+(i+1)+' zuordnen')
 groups.forEach((h,j)=>move.add(new Option('Artikel '+(j+1),j)))
 if(g.ids.length>1)move.add(new Option('+ Separat',groups.length))
 move.value=k
 move.onchange=()=>{
 const to=Number(move.value)
 if(to===groups.length)groups.push({type:g.type,ids:[],check:true})
 groups[to].ids.push(i);g.ids=g.ids.filter(j=>j!==i)
 if(!g.ids.length)groups.splice(k,1)
 change()
 }
 }
 })
 const row=node(body,'div','');row.className='row'
 const save=async state=>{
 if([...dirty].some(id=>id!==x.id))throw Error('Bitte nur einen Stapel ändern. Andere Änderungen vorher zurücksetzen.')
 const ids=groups.flatMap(g=>g.ids).sort((a,b)=>a-b)
 if(ids.length!==x.photos.length||ids.some((v,i)=>v!==i)||groups.some(g=>!types.includes(g.type)||!g.ids.length))throw Error('Bitte Zuordnung prüfen.')
 const next=await patch(x,{note:meta({state,groups:groups.map(g=>({...g,id:crypto.randomUUID()}))})})
 dirty.delete(x.id);return next
 }
 btn(row,'Zuordnung speichern',run(async()=>{await save('review');await reload()}))
 btn(row,'Alle '+groups.length+' für Vinted vorbereiten',run(async()=>{
 if(!confirm(groups.length+' Artikel in Fundus anlegen? Alle Fotos und Kategorien geprüft? Auf Vinted wird nichts veröffentlicht.'))return
 const next=await save('locked')
 try{await finish(next)}catch(e){await reload();throw e}
 }),'primary')
 btn(row,'Zurücksetzen',run(async()=>{dirty.delete(x.id);paintReset();await reload()}))
 }
 paint()
}
async function finish(x){
 const rows=x.meta.inbox.groups.map(g=>({
 id:g.id,category:'Kleidung',title:g.type,stage:'Entwurf',photos:g.ids.map(i=>x.photos[i]),
 note:marker+JSON.stringify({links:[],pants:false,originBatch:x.id,vintedDraft:{type:g.type,brand:'',color:'',condition:''}})
 }))
 const [first,...rest]=rows
 if(rest.length){
 try{await api(endpoint,'POST',rest)}catch(e){
 for(let i=0;i<rest.length;i+=35){
 const part=rest.slice(i,i+35)
 const done=await api(endpoint+'?select=id,note&id=in.('+part.map(r=>r.id).join(',')+')')
 if(!part.every(r=>done.some(d=>d.id===r.id&&unpack(d).meta.originBatch===x.id)))throw e
 }
 }
 }
 const {id,...body}=first
 await patch(x,body)
 await reload()
 $('vQueue').open=true;msg(rows.length+' Artikel vorbereitet. Auf Vinted einzeln übertragen.')
 $('vQueue').scrollIntoView({block:'start'})
}
let pref=null
try{pref=localStorage.getItem('fundus.pc411')}catch{}
auto.checked=pref==='on'||(pref===null&&matchMedia('(pointer:fine)').matches&&innerWidth>=900)
auto.onchange=()=>{try{localStorage.setItem('fundus.pc411',auto.checked?'on':'off')}catch{};draw()}
$('ibOpen').onclick=()=>{$('ibOptions').open=true;picker.click()}
$('ibJump').onclick=()=>{if((pendingPics.length||['title','note','detail','price','cost','material','place','vBrand','vColor'].some(k=>$(k).value))&&!confirm('Eingaben verwerfen und zur Warteschlange wechseln?'))return;back();area='Bestand';tab='Bestand';render();$('ibOptions').open=true;board.scrollIntoView()}
window.fotoBoard={draw,exportPanel,clear(){epoch++;stop();dirty.clear();failed.clear();pending=[];updateUpload();list.replaceChildren();msg('')},get dirty(){return dirty.size>0}}
window.addEventListener('beforeunload',e=>{if(dirty.size||pending.length){e.preventDefault();e.returnValue=''}})
setInterval(()=>{if(session&&!busy&&!processing&&!document.hidden&&!board.hidden&&!$('dashboard').hidden&&auto.checked&&jobs().some(x=>x.meta.inbox.state==='waiting'&&!failed.has(x.id)))draw()},3000)
updateUpload();draw()
})()
