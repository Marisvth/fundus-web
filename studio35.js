;(()=>{
if(['auto','druck'].includes(mode))return
const launch=document.createElement('section')
launch.id='denimLaunch'
$('hint').after(launch)
launch.innerHTML='<div><small>FUNDUS / STUDIO</small><h2>Zwei Hosen, ein Entwurf</h2><p></p></div><div class="row"><button id="openStudio" class="primary">Designstudio öffnen</button><button id="stockUpload">+ Rohhosen</button></div>'
const ui=node(document.body,'dialog','')
ui.id='denim'
ui.setAttribute('aria-label','Designstudio')
ui.innerHTML=`
<div class="studioHead row spread"><h2>Designstudio</h2><button id="leaveLab">Schließen</button></div>
<div class="labBody">
<div class="row" id="labNav"><button id="suggestPair">Vorschläge</button><button id="choosePair">Selbst wählen</button><button id="savedPair">Gemerkt</button><button id="addJeans">+ Rohhosen</button></div>
<p id="labNotice" role="status"></p>
<div id="lookbook"></div>
<section id="customize" hidden>
<div class="row spread"><h3>Dein Hosenpaar</h3><button id="reverse">⇄ Rollen tauschen</button></div>
<div class="pair" id="duo"></div>
<small>Für genauere Farben tippe auf den Stoff im Foto oder ändere das Farbfeld.</small>
<div class="labColumns">
<div id="paperDoll"></div>
<div>
<label>Design<select id="theme35"></select></label>
<label>Mehrweite<select id="wedge35"><option value="2">Innen und außen · 4 Keile</option><option value="1">Nur außen · 2 Keile</option><option value="3">Nur innen · 2 Keile</option><option value="0">Nur Motiv · keine Keile</option></select></label>
<label>Motiv auf der Vorderseite<select id="side35"><option value="1">Im Bild rechts</option><option value="0">Im Bild links</option><option value="2">Beidseitig</option></select></label>
<label>Position<select id="level35"><option value="0">Oberschenkel</option><option value="1">Knie</option><option value="2">Über dem Saum</option></select></label>
<div id="sketch35" hidden><p>Tippe die Eckpunkte deiner eigenen Aufnähform der Reihe nach an. Die letzte Kante schließt automatisch.</p><svg viewBox="0 0 200 200" id="pad35" aria-label="Eigene Kontur zeichnen"></svg><div class="row"><button id="undo35">Zurück</button><button id="erase35">Neu zeichnen</button></div></div>
<label>Eigene Idee<textarea id="idea35" maxlength="400" rows="3" placeholder="Z. B. Kanten ausfransen, rote Nähte, Tasche bemalen …"></textarea></label>
<small>Die Notiz bleibt privat. Form und Platzierung bestimmst du mit den Reglern oder deiner eigenen Kontur.</small>
</div></div>
<div class="row" id="labActions"><button class="primary" id="accept35">Gefällt mir · Schnitt erstellen</button><button id="keep35">Entwurf merken</button></div>
<p id="labFeedback" role="status"></p>
<section id="measures35" hidden>
<h2>Schnittmuster</h2>
<p>Maße in cm. Die Beispielwerte für Zugaben kannst du ändern. Miss die nutzbaren Stoffstücke der Spenderhose ohne Taschen, Nähte und Schäden.</p>
<div id="wedgeFields" class="pair"></div><div id="patchFields" class="pair"></div>
<div id="pieces35"></div>
<small>Vor dem Schneiden auf Papier testen. Import bei 100 % kontrollieren. Die Vorschau ist schematisch. Die Stoffhose bleibt als Artikel unverändert.</small>
</section>
</section></div>`
const style=node(document.head,'style','')
style.textContent=`
#denimLaunch{margin-top:16px;background:linear-gradient(112deg,#183644,#224c5f);border-radius:18px;color:white;padding:19px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:14px}
#denimLaunch small{letter-spacing:2px;color:var(--lime);font-weight:750;font-size:11px}
#denimLaunch p{font-size:13px;color:#d4e4e6}#stockUpload{color:white;background:transparent;border-color:#789497}
#denim{width:min(980px,98vw);max-width:98vw;max-height:94dvh;border:0;border-radius:20px;padding:0;color:var(--ink);background:#f5f6f1;overscroll-behavior:contain}
#denim::backdrop{background:#0b211ec9}body:has(#denim[open]){overflow:hidden}
.studioHead{position:sticky;top:0;z-index:2;background:#102e29;color:white;padding:10px 18px}
#leaveLab{color:white;background:transparent;border-color:#58736c}
.labBody{padding:18px}#denim button{font-size:14px;padding:11px 14px}
#labNav button.on{background:#173e35;color:white}
#labNotice,#labFeedback{margin:12px 0;font-size:14px;color:#445951;overflow-wrap:anywhere}
#lookbook{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(245px,100%),1fr));gap:14px}
.look35,#measures35{padding:14px;border:1px solid #dfe5dc;background:white;border-radius:18px;min-width:0;overflow-wrap:anywhere}
.look35 h3{margin:12px 0 4px}.look35 .row{margin-top:12px}
.look35 figure{margin:0;display:grid;grid-template-columns:56px 1fr;gap:10px;align-items:center;font-size:13px}
.look35 img{width:56px;height:60px;border-radius:8px;object-fit:contain;background:#efefeb}
.look35 b,.look35 small{display:block}
.denimArt{display:block;width:100%;height:315px;background:radial-gradient(ellipse,#fffef7,#e6e3d9);border-radius:12px}
#duo{margin:10px 0}#duo label{margin:0}#duo canvas{display:block;width:100%;height:165px;object-fit:fill;cursor:crosshair;border-radius:10px;background:#e6e8df;margin:8px 0;touch-action:manipulation}
#duo input{padding:2px;height:36px}#duo select{padding:9px}
.labColumns{display:grid;grid-template-columns:1fr 1fr;gap:18px;align-items:start;margin:16px 0}
#paperDoll{position:sticky;top:76px}#paperDoll svg{height:460px}#paperDoll p{margin:8px 0;font-size:14px}
#denim p{line-height:1.45}#denim small{overflow-wrap:anywhere}#denim input,#denim select{min-width:0;width:100%}
#pad35{display:block;background:radial-gradient(#9fb4a6 1px,transparent 1px) 0 0/14px 14px white;width:100%;max-width:320px;aspect-ratio:1; height:auto;margin:10px 0;border:1px solid #92ac9b;touch-action:manipulation}
#pieces35 section{border-top:1px solid #d6dfd8;padding:12px 0;display:grid;gap:8px}
#pieces35 p{font-size:14px}.cutWarn{background:#fff0d6;padding:10px;border-radius:8px}
#denim .row{gap:7px}#measures35{scroll-margin-top:70px}#pieces35{overflow-wrap:anywhere}#denim label{font-size:14px}
@media(max-width:620px){.labBody{padding:12px}.labColumns{display:block}#paperDoll{position:static}#paperDoll svg{height:320px}#denim button,#denimLaunch button{padding:10px;font-size:13px}#denimLaunch{padding:14px}.studioHead{padding:10px 12px}.studioHead h2{font-size:20px}#denim .pair{gap:8px}#denim label{font-size:13px}#duo canvas{height:144px}#denim input{padding:9px}#duo input{padding:1px}}
`
const motifs=[
 ['Rautenfeld','Drei versetzte Rauten mit offener Kante. Mit hellem Garn kreuzweise absteppen.',[[50,0],[100,80],[50,160],[0,80]],3],
 ['Stern','Ein großer Stern aus der Stoffhose. Die Kanten nach dem Aufnähen leicht ausfransen.',Array.from({length:10},(_,i)=>[50+Math.sin(i*Math.PI/5)*(i%2?21:50),50-Math.cos(i*Math.PI/5)*(i%2?21:50)])],
 ['Rennstreifen','Zwei parallele Streifen. Setze zwischen beiden einen schmalen Kontraststich.',[[0,0],[22,0],[22,190],[0,190]],2],
 ['Flügel','Eine Federkontur pro gewähltem Bein. Die Federkiele mit Textilfarbe ergänzen.',[[2,0],[37,8],[66,28],[90,59],[100,96],[88,84],[97,127],[76,108],[81,154],[57,124],[54,167],[31,129],[18,87],[31,56],[17,28]]],
 ['Koi','Fischsilhouette aus dem zweiten Denim. Auge, Flossen und Schuppen aufmalen.',[[65,0],[82,3],[92,19],[85,39],[99,53],[88,66],[74,57],[49,85],[35,116],[47,143],[78,157],[90,187],[62,177],[44,162],[37,189],[19,204],[23,167],[32,148],[12,123],[9,96],[19,72],[0,74],[7,53],[31,45],[44,14]]],
 ['Blitz','Eine gezackte Kontrastfläche. Steppe die Kante mit einer zweiten Naht nach.',[[49,0],[100,0],[55,69],[90,69],[4,184],[35,92],[0,92]]],
 ['Blüte','Blütenform aufsetzen und die Blattadern mit feinen Linien bemalen.',Array.from({length:60},(_,i)=>{let a=i*Math.PI/30,r=32+16*Math.cos(5*a);return [50+r*Math.sin(a),50-r*Math.cos(a)]})],
 ['Nur Keile','Kontraststreifen aus der zweiten Hose in die geöffneten Nähte einsetzen.',[]],
 ['Eigene Kontur','Dein eigener Aufnäher aus dem Stoff der zweiten Hose.',[]]
]
const own=motifs.length-1,plain=own-1
const lab={list:[],cache:new Map(),epoch:0,page:0,form:null,dirty:false}
const ident=x=>String(x.id),find=id=>items.find(x=>ident(x)===String(id))
const label35=x=>[x.title,x.detail,x.place,'#'+ident(x).slice(-5)].filter(Boolean).join(' · ')
const original=x=>x.photos[x.roles?.indexOf('Vorher')]||x.photos[0]
const raw=x=>openWork(x)&&!sold(x)&&!online(x)&&!x.work?.steps?.includes(2)&&!!original(x)
const rgb=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16))
const hex=c=>'#'+c.map(v=>Math.round(v).toString(16).padStart(2,'0')).join('')
const safe=c=>/^#[\da-f]{6}$/i.test(c)?c:'#577188'
const contrast=(a,b)=>Math.hypot(...rgb(a).map((v,i)=>v-rgb(b)[i]))
function patch(d){
 let shape=d.theme===own?d.points:motifs[d.theme][2]
 if(!shape?.length)return null
 let xs=shape.map(p=>p[0]),ys=shape.map(p=>p[1]),x=Math.min(...xs),y=Math.min(...ys),w=Math.max(...xs)-x,h=Math.max(...ys)-y
 if(!w||!h)return null
 return {ratio:h/w,points:shape.map(([a,b])=>[(a-x)/w,(b-y)/w]),n:motifs[d.theme][3]||1}
}
const coords=pts=>pts.map(([x,y])=>x.toFixed(4)+','+y.toFixed(4)).join(' ')
function art(root,d){
 const a=safe(d.a),b=safe(d.b),id='j'+(++lab.serial),p=patch(d)
 const leg='M87 26 Q150 35 213 26 L229 108 L245 391 L158 391 L150 133 L142 391 L55 391 L71 108 Z'
 let shapes=''
 for(let side of [0,1]){
 let flip=side?'translate(300 0) scale(-1 1)':''
 shapes+='<g transform="'+flip+'">'
 if(d.wedges){
 if(d.wedges!==3)shapes+='<path d="M75 132 L55 391 H83 Z" fill="'+b+'"/><path d="M75 132 L83 391" stroke-dasharray="3 2" stroke="#f4d197" fill="none"/>'
 if(d.wedges===2||d.wedges===3)shapes+='<path d="M149 158 L128 391 H142 Z" fill="'+b+'"/>'
 }
 shapes+='<path d="M88 43 Q111 48 150 48 M81 85 Q120 84 120 46 M59 382 H143 M61 386 H143 M104 30 L102 52 H109 L111 30" stroke="#e1be87" stroke-width="1.2" fill="none"/><circle cx="87" cy="82" r="2" fill="#c5986a"/>'
 shapes+='</g>'
 if(!p||![side,2].includes(d.side))continue
 let w=Math.min(d.theme===2?11:p.n===3?23:43,(p.n===3?42:100)/p.ratio),h=w*p.ratio
 for(let j=0;j<p.n;j++){
 let cx=(side?198:102)+(p.n===3?(j%2?10:-7):p.n===2?(j-.5)*16:0),cy=[130,229,321][d.level]+(p.n===3?(j-1)*35:0)
 const pts=p.points.map(([x,y])=>[cx+(x-.5)*w*(side?1:-1),cy+(y-.5)*h])
 shapes+='<polygon points="'+coords(pts)+'" stroke="#efe2c4" stroke-width="1.3" stroke-dasharray="2 1" fill="'+b+'"/>'
 if(d.theme===4)shapes+='<circle cx="'+(cx+(side?1:-1)*10)+'" cy="'+(cy-h*.4)+'" r="2" fill="#fff4cc"/>'
 }
 }
 root.innerHTML=`<svg class="denimArt" viewBox="0 0 300 420" role="img" aria-label="Entwurf von vorne"><defs>
 <clipPath id="${id}"><path d="${leg}"/></clipPath>
 <pattern id="${id}t" patternUnits="userSpaceOnUse" width="3" height="3"><path d="M0 3L3 0" stroke="#fff" opacity=".14" stroke-width=".7"/></pattern>
 <linearGradient id="${id}g"><stop stop-color="#000" stop-opacity=".42"/><stop offset=".26" stop-color="#fff" stop-opacity=".13"/><stop offset=".5" stop-color="#000" stop-opacity=".28"/><stop offset=".74" stop-color="#fff" stop-opacity=".13"/><stop offset="1" stop-color="#000" stop-opacity=".42"/></linearGradient></defs>
 <path d="${leg}" transform="translate(2 5)" fill="#000" opacity=".1"/><path d="${leg}" fill="${a}"/>
 <g clip-path="url(#${id})">${shapes}<rect width="300" height="420" fill="url(#${id}g)"/><rect width="300" height="420" fill="url(#${id}t)"/>
 <path d="M148 32V128 M156 48 V94 Q156 112 148 113 M88 31 Q150 40 212 31" fill="none" stroke="#d7b884" stroke-width="1.1"/><circle cx="149" cy="40" r="3.2" fill="#c39968" stroke="#463326"/></g></svg>`
}
lab.serial=0
function sample(img,x=.36,y=.57){
 let canvas=document.createElement('canvas');canvas.width=canvas.height=14
 let ctx=canvas.getContext('2d')
 ctx.drawImage(img,(x-.045)*img.width,(y-.045)*img.height,.09*img.width,.09*img.height,0,0,14,14)
 let arr=ctx.getImageData(0,0,14,14).data
 return hex([0,1,2].map(i=>Array.from(arr.filter((_,k)=>k%4===i)).sort((a,b)=>a-b)[98]))
}
async function inspect(x){
 let path=original(x)
 if(lab.cache.has(path))return lab.cache.get(path)
 let pending=(async()=>{
 try{
 let full=new Image();full.crossOrigin='anonymous';full.src=await source(path);await full.decode()
 let img=document.createElement('canvas'),scale=Math.min(1,600/Math.max(full.naturalWidth,full.naturalHeight))
 img.width=Math.max(1,Math.round(full.naturalWidth*scale));img.height=Math.max(1,Math.round(full.naturalHeight*scale))
 img.getContext('2d').drawImage(full,0,0,img.width,img.height)
 return {img,color:sample(img)}
 }catch{return null}
 })()
 lab.cache.set(path,pending)
 if(lab.cache.size>12)lab.cache.delete(lab.cache.keys().next().value)
 let result=await pending
 if(!result)lab.cache.delete(path)
 return result
}
function proposal(x,y,a,b,theme){
 return {main:ident(x),donor:ident(y),a,b,theme,wedges:1,side:[3,4,5].includes(theme)?2:1,level:theme%3,points:[],note:'',fields:{}}
}
function thumbnail(el,x,role){
 let fig=node(el,'figure','')
 photo(fig,original(x))
 let caption=node(fig,'figcaption','');node(caption,'b',role);node(caption,'small',label35(x))
}
function card(d,saved=false){
 const x=find(d.main),y=find(d.donor)
 let el=node($('lookbook'),'div','');el.className='look35'
 if(x&&y&&original(x)&&original(y)){
 art(node(el,'div',''),d)
 node(el,'h3',motifs[d.theme][0])
 node(el,'small',saved?d.note||'Gespeicherte Idee':(contrast(d.a,d.b)>85?'Kontrast':'Ton in Ton')+' · Farbskizze')
 node(el,'p',d.wedges===3?'Innen an beiden Beinen':d.wedges===1?'Außen an beiden Beinen':d.wedges===2?'Innen und außen':'Nur Motiv');thumbnail(el,x,'Basishose');thumbnail(el,y,'Einsatzhose')
 let row=node(el,'div','');row.className='row'
 btn(row,'Paar auswählen',()=>design(d),'primary')
 btn(row,'Schnitt',()=>{design(d);accept()})
 }else node(el,'small','Eine Hose oder ein Foto fehlt.')
 if(saved)btn(el,'Aus Merkliste entfernen',()=>{if(confirm('Diesen Entwurf aus der Merkliste entfernen?'))write(d,true)})
}
const notice=t=>$('labNotice').textContent=t
const leave=()=>!lab.writing&&(!lab.dirty||confirm('Ungespeicherten Entwurf verwerfen?'))
function page35(k){
 lab.epoch++;lab.dirty=false;lab.form=null
 $('lookbook').replaceChildren();$('customize').hidden=true;$('measures35').hidden=true
 for(let b of $('labNav').children)b.classList.toggle('on',b.id===k)
 ui.scrollTop=0;notice('')
 return lab.epoch
}
async function suggest(){
 let epoch=page35('suggestPair')
 let pool=lab.list.filter(raw)
 if(pool.length<2){notice('Für Vorschläge brauchst du zwei offene Hosen mit Foto, ohne aktive Anzeige und ohne erledigte Schritte. Lade je Hose ein Foto hoch oder nutze „Selbst wählen“.');return}
 let batch=Array.from({length:Math.min(10,pool.length)},(_,i)=>pool[(i+lab.page*7)%pool.length])
 notice('Stofffarben werden auf deinem Gerät verglichen …')
 let entries=await Promise.all(batch.map(inspect))
 if(epoch!==lab.epoch)return
 let pairs=[]
 for(let i=0;i<batch.length;i++)for(let j=i+1;j<batch.length;j++){
 if(!entries[i]||!entries[j])continue
 let a=entries[i].color,b=entries[j].color,x=batch[i],y=batch[j]
 let diff=contrast(a,b)
 let lengthBonus=x.work?.leg&&y.work?.leg?Math.max(0,40-Math.abs(x.work.leg-y.work.leg)*3):0
 pairs.push({x,y,a,b,diff,lengthBonus})
 }
 if(!pairs.length){notice('Fotos konnten nicht geladen werden. Bitte erneut versuchen oder selbst wählen.');return}
 notice('Vorschläge aus '+entries.filter(Boolean).length+' von '+pool.length+' Rohhosen nach Farbkontrast und vorhandenen Beinlängen. Stoffmenge separat prüfen.')
 const choices=pairs.slice()
 for(let i=0;i<3;i++){
 if(!pairs.length)pairs.push(...choices)
 let tone=i===1
 pairs.sort((l,r)=>r.lengthBonus-l.lengthBonus+(tone?-1:1)*(r.diff-l.diff))
 const last=pairs.shift()
 let {x,y,a,b}=last
 if((lab.page+i)%2){[x,y]=[y,x];[a,b]=[b,a]}
 let theme=(lab.page*3+i+(contrast(a,b)>85?0:4))%8
 let idea=proposal(x,y,a,b,theme);idea.wedges=[1,3,2][i];card(idea)
 }
 btn($('lookbook'),'Weitere Kombinationen',()=>{lab.page++;suggest()})
}
function library(){
 page35('savedPair')
 let count=0
 for(let x of items)for(let d of x.work?.ideas||[]){card({...d,main:ident(x)},true);count++}
 notice(count?'Deine Entwürfe liegen bei der jeweiligen Haupthose.':'Noch keine Entwürfe gemerkt.')
}
async function write(d,remove=false){
 if(lab.writing)return
 let x=find(d.main)
 if(!x||!pants(x)){notice('Haupthose fehlt.');return}
 const ideas=[...(x.work?.ideas||[])]
 if(remove)ideas.splice(0,ideas.length,...ideas.filter(y=>y.key!==d.key))
 else ideas.push({...d,key:crypto.randomUUID()})
 if(ideas.length>12){$('labFeedback').textContent='12 Entwürfe für diese Hose. Entferne zuerst einen alten Entwurf.';return}
 const work={...x.work,ideas},meta={...x.meta,links:x.meta?.links||x.links,work}
 lab.writing=true;ui.inert=true
 try{
 const result=await api('/rest/v1/fundus_items?id=eq.'+encodeURIComponent(x.id)+'&revision=eq.'+x.revision,'PATCH',{note:(x.note||'')+marker+JSON.stringify(meta),revision:x.revision+1})
 if(!result.length)throw Error('Artikel wurde geändert. Bitte Bestand neu laden.')
 if(!session)return
 let idx=items.findIndex(row=>ident(row)===ident(x))
 if(idx<0)throw Error('Bestand neu laden.')
 items[idx]=unpack(result[0]);lab.dirty=false;render()
 if(remove)library()
 else{$('labFeedback').textContent='Bei der Haupthose gemerkt. Du findest die Variante unter „Gemerkt“. Neue Änderungen werden als weitere Variante gespeichert.';$('keep35').disabled=true}
 }catch(e){let out=$(remove?'labNotice':'labFeedback');out.textContent=e.message;out.scrollIntoView({block:'center'})}
 finally{ui.inert=false;lab.writing=false}
}
function selectBox(key,title){
 let box=node($('duo'),'div',''),field=node(box,'label',title),s=node(field,'select','')
 s.id='pick'+key
 let canvas=node(box,'canvas','');canvas.id='fabric'+key
 let color=node(box,'input','');color.type='color';color.id='tone'+key;color.setAttribute('aria-label',title+' Farbe')
 let hint=node(box,'small','')
 s.onchange=()=>{
 let other=key==='a'?'b':'a',id=key==='a'?'main':'donor',second=key==='a'?'donor':'main',d=lab.form
 if(d[second]===s.value){reverse();return}
 d[id]=s.value;d.fields={pw:num('dimpw')};fillFields();changed();paint(key,true)
 }
 color.oninput=()=>{canvas.overridden=true;lab.form[key]=color.value;changed()}
 canvas.onclick=e=>{
 let m=canvas.mapping;if(!m)return
 let rect=canvas.getBoundingClientRect(),x=((e.clientX-rect.left)*canvas.width/rect.width-m.left)/m.w,y=((e.clientY-rect.top)*canvas.height/rect.height-m.top)/m.h
 if(x<0||x>1||y<0||y>1)return
 color.value=sample(m.img,Math.max(.05,Math.min(.95,x)),Math.max(.05,Math.min(.95,y)));color.oninput()
 }
 async function load(d,x,auto){
 canvas.mapping=null;canvas.overridden=false;canvas.width=0;hint.textContent='Foto lädt …'
 let ticket=canvas.ticket=Symbol();let data=await inspect(x)
 if(ticket!==canvas.ticket||d!==lab.form||s.value!==ident(x))return
 if(!data){hint.textContent='Foto nicht verfügbar. Erneut öffnen oder Farbe manuell setzen.';return}
 let img=data.img;canvas.width=Math.max(200,2*canvas.clientWidth);canvas.height=2*canvas.clientHeight
 let scale=Math.min(canvas.width/img.width,canvas.height/img.height)
 let w=img.width*scale,h=img.height*scale,left=(canvas.width-w)/2,top=(canvas.height-h)/2
 canvas.getContext('2d').drawImage(img,left,top,w,h)
 canvas.mapping={img,w,h,left,top};hint.textContent=raw(x)?'Rohhose':'Status vor Zuschnitt prüfen'
 if(auto&&!canvas.overridden){color.value=d[key]=data.color;redraw()}
 }
 return load
}
const loaders={a:selectBox('a','Haupthose'),b:selectBox('b','Stoffhose')}
function paint(key,auto=false){
 let d=lab.form,x=find(key==='a'?d.main:d.donor),sel=$('pick'+key)
 sel.replaceChildren()
 let list=[...new Set([...lab.list,find(d.main),find(d.donor)])]
 for(let y of list)sel.add(new Option(label35(y),ident(y)))
 sel.value=ident(x);$('tone'+key).value=safe(d[key])
 loaders[key](d,x,auto)
}
function reverse(){
 let d=lab.form
 ;[d.main,d.donor]=[d.donor,d.main];[d.a,d.b]=[d.b,d.a]
 d.fields={pw:num('dimpw')};fillFields();paint('a');paint('b');changed()
}
function redraw(){
 let d=lab.form,p=$('paperDoll')
 art(p,d);node(p,'p',motifs[d.theme][1]);node(p,'small','Farbskizze · Position und Größe schematisch')
 $('sketch35').hidden=d.theme!==own
 $('side35').disabled=$('level35').disabled=d.theme===plain
 $('pad35').innerHTML='<polygon points="'+coords(d.points)+'" fill="'+safe(d.b)+'" fill-opacity=".72" stroke="#173b32" stroke-width="1"/>'+d.points.map(([x,y])=>'<circle cx="'+Number(x)+'" cy="'+Number(y)+'" r="3" fill="#104536" stroke="#fff"/>').join('')
}
function changed(){
 lab.dirty=true;$('keep35').disabled=false;$('measures35').hidden=true;$('labFeedback').textContent='';redraw()
}
function design(data,auto=false){
 page35('choosePair')
 let d=lab.form=JSON.parse(JSON.stringify(data))
 $('customize').hidden=false
 $('idea35').value=d.note
 for(let [k,id] of [['theme','theme35'],['wedges','wedge35'],['side','side35'],['level','level35']])$(id).value=d[k]
 $('keep35').disabled=false;$('labFeedback').textContent=''
 paint('a',auto);paint('b',auto);fillFields();redraw()
}
options($('theme35'),[])
motifs.forEach(([n],i)=>$('theme35').add(new Option(n,i)))
for(let [k,id] of [['theme','theme35'],['wedges','wedge35'],['side','side35'],['level','level35']])$(id).onchange=()=>{
 let d=lab.form;d[k]=Number($(id).value)
 if(d.theme===plain&&!d.wedges){d.wedges=2;$('wedge35').value=2}
 changed()
}
$('idea35').oninput=()=>{lab.form.note=$('idea35').value;lab.dirty=true;$('keep35').disabled=false}
$('pad35').onclick=e=>{
 let r=$('pad35').getBoundingClientRect()
 if(lab.form.points.length>=60)return
 lab.form.points.push([Math.round(200*(e.clientX-r.left)/r.width),Math.round(200*(e.clientY-r.top)/r.height)])
 changed()
}
$('undo35').onclick=()=>{lab.form.points.pop();changed()}
$('erase35').onclick=()=>{lab.form.points=[];changed()}
const fields35={extra:'Mehrweite je Bein',rise:'Einsatzhöhe',seam:'Nahtzugabe',hem:'Saumzugabe',pw:'Breite je Aufnäher',wide:'Freie Stoffbreite',high:'Freie Stoffhöhe'}
for(let [k,t] of Object.entries(fields35)){
 let box=node($(['extra','rise','seam','hem'].includes(k)?'wedgeFields':'patchFields'),'label',t)
 let el=node(box,'input','');el.type='number';el.step='.1';el.min=['seam','hem'].includes(k)?0:0.1;el.max=300;el.inputMode='decimal';el.id='dim'+k
 el.oninput=()=>{lab.form.fields[k]=num(el.id);lab.dirty=true;$('keep35').disabled=false;pieces()}
}
function fillFields(){
 const d=lab.form,w=find(d.main)?.work||{},defaults={extra:w.extra,rise:w.cut?.rise,seam:w.cut?.seam??1,hem:w.cut?.hem??3}
 for(let k in fields35)$('dim'+k).value=Object.hasOwn(d.fields,k)?d.fields[k]??'':defaults[k]??''
}
function download35(text,name){
 let url=URL.createObjectURL(new Blob([text],{type:'image/svg+xml'})),a=node(ui,'a','')
 a.href=url;a.download='Fundus-'+name+'.svg';a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000)
}
function validPatch(d){
 if(d.theme!==own)return true
 let pts=d.points,n=pts.length
 if(n<3||!patch(d))return false
 let cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
 let area=0
 for(let i=0;i<n;i++){
 let a=pts[i],b=pts[(i+1)%n]
 area+=a[0]*b[1]-b[0]*a[1]
 if(a[0]===b[0]&&a[1]===b[1])return false
 for(let j=i+2;j<n;j++){
 if(!i&&j===n-1)continue
 let c=pts[j],e=pts[(j+1)%n]
 if(cross(a,b,c)*cross(a,b,e)<=0&&cross(c,e,a)*cross(c,e,b)<=0&&[0,1].every(k=>Math.max(Math.min(a[k],b[k]),Math.min(c[k],e[k]))<=Math.min(Math.max(a[k],b[k]),Math.max(c[k],e[k]))))return false
 }
 }
 return Math.abs(area)>5
}
function ready35(){
 if(!validPatch(lab.form)){
 $('labFeedback').textContent='Setze mindestens drei Eckpunkte ohne sich kreuzende Kanten.';return false
 }
 return true
}
function accept(){
 if(!ready35())return
 let d=lab.form
 $('wedgeFields').hidden=!d.wedges
 $('dimpw').parentNode.hidden=d.theme===plain
 $('measures35').hidden=false
 pieces();$('measures35').scrollIntoView({block:'start'})
}
function pieces(){
 const d=lab.form,root=$('pieces35'),p=patch(d)
 root.replaceChildren()
 const dims={}
 for(let k in fields35){
 let el=$('dim'+k)
 if(!el.closest('[hidden]')&&!el.validity.valid){node(root,'p','Maße bis 300 cm in Schritten von 0,1 cm eingeben.');return}
 dims[k]=num(el.id)
 }
 const {extra,rise,seam,hem,pw,wide,high}=dims
 if(!raw(find(d.main))||!raw(find(d.donor)))node(root,'p','Mindestens eine Hose ist bereits bearbeitet, inseriert oder nicht mehr frei. Verfügbarkeit prüfen.').className='cutWarn'
 const fits=(box,w,h)=>{
 if(w>30)node(box,'p','Breiter als 30 cm. Plotterbreite beachten.').className='cutWarn'
 if(wide&&wide<w-1e-6||high&&high<h-1e-6)node(box,'p','Zu groß für die angegebene Stofffläche.').className='cutWarn'
 else if(wide&&high)node(box,'small','Ein Einzelteil passt. Anzahl und Fadenlauf vor dem Schnitt prüfen.')
 }
 if(d.wedges){
 let box=node(root,'section','')
 node(box,'h3',(d.wedges===2?4:2)+' Einsätze · '+(d.wedges===2?'innen und außen':d.wedges===3?'innen':'außen'))
 let w={extra,cut:{rise,seam,hem,inserts:d.wedges===3?1:d.wedges,roll:10000,reserve:0,rate:null}},v=estimate(w)
 if(!v||v.error)node(box,'p','Mehrweite, Höhe und Zugaben angeben.')
 else{
 node(box,'p','Je Keil '+cm(v.base)+' cm fertige Saumbreite. Zuschnitt '+cm(v.wide*10)+' × '+cm(v.high*10)+' mm inklusive Zugaben.')
 fits(box,v.wide,v.high)
 btn(box,'Keil · Plotterkontur',()=>download35(patternFile(w,false),'Keil-'+v.count+'x'))
 btn(box,'Keil · Kontrollblatt mit 50 mm',()=>download35(patternFile(w,true),'Keil-Kontrolle'))
 }
 }
 if(p){
 let box=node(root,'section','')
 node(box,'h3',p.n*(d.side===2?2:1)+' × '+motifs[d.theme][0])
 node(box,'p',motifs[d.theme][1]+' '+['Im Bild links','Im Bild rechts','Auf beiden Beinen'][d.side]+' · '+$('level35').selectedOptions[0].text)
 if(!pw)node(box,'p','Breite des einzelnen Aufnähers angeben.')
 else{
 let W=Number((pw*10).toFixed(3)),H=Number((W*p.ratio).toFixed(3))
 node(box,'p',cm(W)+' × '+cm(H)+' mm · offene Kante ohne Zugabe. Vor dem Aufnähen am Bein auflegen.')
 fits(box,pw,H/10)
 for(let left of d.side===2?[true,false]:[d.side===0]){
 let side=left?'links':'rechts'
 let shape=coords(p.points.map(([x,y])=>[(left?1-x:x)*W,y*H]))
 let svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'mm" height="'+H+'mm" viewBox="0 0 '+W+' '+H+'"><polygon points="'+shape+'" fill="none" stroke="black" stroke-width=".2"/></svg>'
 btn(box,'SVG · '+side+' · '+p.n+'×',()=>download35(svg,'Motiv-'+side+'-'+p.n+'x'))
 }
 }
 }
 if(d.note)node(root,'p',d.note)
}
function upload(){if(!leave())return;ui.close();go('Werkstatt');$('snap').click();$('batchType').value='Hose';window.denim.batch=true}
function open(){
 lab.list=items.filter(x=>openWork(x)&&original(x))
 ui.showModal();suggest()
}
$('choosePair').onclick=()=>{
 if(!leave())return
 if(lab.list.length<2){page35('choosePair');notice('Mindestens zwei offene Hosen mit Foto nötig.');return}
 design(proposal(lab.list[0],lab.list[1],'#334052','#99b1c8',0),true)
}
$('suggestPair').onclick=()=>{if(leave()){lab.page++;suggest()}}
$('savedPair').onclick=()=>{if(leave())library()}
$('stockUpload').onclick=$('addJeans').onclick=upload
$('openStudio').onclick=open
$('reverse').onclick=reverse
$('accept35').onclick=accept
$('keep35').onclick=()=>{
 if(!ready35())return
 let d=lab.form
 for(let k in fields35)d.fields[k]=num('dim'+k)
 write(d)
}
$('leaveLab').onclick=()=>{if(leave())ui.close()}
ui.oncancel=e=>{if(!leave())e.preventDefault()}
function clean(){
 lab.epoch++;lab.cache.clear();lab.list=[];lab.form=null;lab.dirty=false
 for(let k of ['lookbook','paperDoll','pieces35','picka','pickb','pad35'])$(k).replaceChildren()
 for(let el of ui.querySelectorAll('canvas')){el.mapping=null;el.width=0}
 $('idea35').value='';$('labFeedback').textContent='';notice('')
 for(let k in fields35)$('dim'+k).value=''
}
ui.onclose=()=>{if(!ui.open)clean()}
window.denim={open,clear(){ui.close();clean();launch.hidden=true},sync(){
 launch.hidden=area!=='Werkstatt'||!session
 if(!launch.hidden)launch.querySelector('p').textContent=items.filter(raw).length+' Rohhosen mit Bild · '+items.reduce((n,x)=>n+(x.work?.ideas?.length||0),0)+' gemerkte Ideen'
}}
window.denim.sync()
})()
