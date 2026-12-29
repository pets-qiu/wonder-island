const key='wonder-island.v1',rand=n=>Math.floor(Math.random()*n),pick=a=>a[rand(a.length)]
function shuffled(a){let b=a.slice();for(let i=b.length-1;i;i--){let j=rand(i+1);[b[i],b[j]]=[b[j],b[i]]}return b}
const seq=n=>Array.from({length:n},(_,i)=>i)
const initial={page:0,stars:0,mute:false,bag:[2,2,2,2],land:[{f:1,ready:1},null,null,null,null,null],seed:0,
 town:Array(25).fill(-1),plan:false,material:0,level:[0,0,0,0],wins:[0,0,0,0],clock:0}
let saved=false,state
try{state=JSON.parse(localStorage.getItem(key))}catch{saved=false}
const g=state||initial
if(state)saved=true
const rank=i=>Math.min(4,Math.floor(g.level[i]/2))
function newBasket(){g.basket=seq(2+rank(0)).map(()=>rand(4));g.rain=g.wins[0]%3===1}
function newOrder(){
 const r=rank(1),f=rand(4)
 g.order={guest:rand(8),need:seq([1,2,3,3,4][r]).map((_,i)=>i?rand(4):f),placed:0,press:0,memory:r>=3,mistakes:0}
}
function newPuzzle(){
 const r=rank(2),n=[3,3,4,4,5][r],a=Array(n*n).fill(-1)
 for(let k of shuffled(seq(a.length)).slice(0,[2,4,5,7,10][r]))a[k]=rand(Math.min(3+r,6))
 g.puzzle={n,model:a,grid:Array(n*n).fill(-1),mistakes:0}
}
function newCase(){
 const r=rank(3),n=[3,4,6,6,9][r],count=[1,2,2,3,3][r]
 const goal=[rand(8),rand(3),rand(4)],which=r===0?[0]:r===1?[0,1]:shuffled([0,1,2]).slice(0,count).sort()
 let cards=[goal]
 while(cards.length<n){
  let c=[rand(8),rand(3),rand(4)]
  if(count>1&&cards.length<=count){c=goal.slice();const j=which[cards.length-1];c[j]=(c[j]+1)%[8,3,4][j]}
  if(which.some(k=>c[k]!==goal[k])&&!cards.some(a=>a.join()==c.join()))cards.push(c)
 }
 g.case={cards:shuffled(cards),which,goal,miss:[],mistakes:0}
}
if(!state){newBasket();newOrder();newPuzzle();newCase()}
let lastSave=JSON.stringify(state)
function save(){
 try{
  const data=JSON.stringify(g)
  if(data!==lastSave||!saved){
   localStorage.setItem(key,data)
   lastSave=data
  }
  saved=true
 }catch{saved=false}
}
const rewards=[0,0,0,0,0,0,3,6,10,15,21,28]
let audio,voiceId=0,source,toastTimer,prizeTimer,hiddenTimer,showAll=false
function silence(){voiceId++;window.speechSynthesis?.cancel();if(source)try{source.stop()}catch{}}
async function speak(...keys){
 silence()
 if(g.mute||typeof clips==='undefined')return
 const id=voiceId
 try{
  for(const label of keys){
   const raw=Uint8Array.from(atob(clips[label]),c=>c.charCodeAt(0))
   const buffer=await audio.decodeAudioData(raw.buffer)
   if(id!==voiceId)return
   source=audio.createBufferSource();source.buffer=buffer;source.connect(audio.destination)
   await new Promise(done=>{source.onended=done;source.start()})
  }
 }catch{
  if(id===voiceId&&'speechSynthesis' in window){let u=new SpeechSynthesisUtterance(keys.map(k=>words[k]).join('，'));u.lang='zh-CN';speechSynthesis.speak(u)}
 }
}
const btn=(act,body,cls='',label='')=>'<button class="'+cls+'" data-do="'+act+'" '+(label?'aria-label="'+label+'"':'')+'>'+body+'</button>'
const go=(i,body,cls='')=>'<button class="'+cls+'" data-go="'+i+'">'+body+'</button>'
const row=(text,action='help')=>btn(action,icon('speaker')+'<span>'+text+'</span>','guide')
const card=(i)=>'<span class="token">'+fruit(i)+'</span>'
function info(text){clearTimeout(toastTimer);$('#toast').textContent=text;$('#toast').className='up';toastTimer=setTimeout(()=>$('#toast').className='',1900)}
function header(){
 $('header').innerHTML=(g.page?go(0,icon('back')+'<span>小岛</span>','round back'):'')+
 btn('stars',icon('star')+'<b>'+g.stars+'</b>','round stars','我的星星')+
 '<span class="saved">'+(saved?'✓ 已存档':'无法存档')+'</span>'+btn('sound',icon(g.mute?'muted':'speaker'),'round','切换声音')
}
function home(){
 const i=g.wins.indexOf(Math.min(...g.wins))
 const objective=['种一篮水果','给小动物榨果汁','照图搭一座小镇','寻找神秘小伙伴'][i]
 return '<h1 aria-label="奇妙成长岛">'+logo+'</h1>'+island(g.town)+go(i+1,icon(['sprout','cup','hammer','lens'][i])+'<span><small>小岛任务</small>'+objective+'</span>'+icon('next'),'mission')
}
function title(i,extra=''){return '<div class="heading"><h2>'+names[i]+'</h2>'+(extra||'<div class="difficulty">'+range(5,k=>'<i class="'+(k<=rank(i)?'lit':'')+'"></i>')+'</div>')+'</div>'}
function award(i,voice,txt,mistakes=0){
 const prev=g.stars
 g.stars+=i===2?2:1;g.wins[i]++
 g.level[i]=Math.min(8,Math.max(0,g.level[i]+(mistakes>=2?-2:1)))
 if(i===3)newCase()
 if(i===1)newOrder()
 const bonus=rewards.findIndex(n=>n>prev&&n<=g.stars)
 speak(voice,...(bonus>=0?['gift']:[]),...(i===3?caseSpeech():i===1?orderSpeech():[]))
 info(txt+'  ★ +'+(g.stars-prev)+(bonus>=0?' · 新装饰！':''))
 clearTimeout(prizeTimer)
 $('#game').querySelectorAll('.spark').forEach(e=>e.remove())
 $('#game').insertAdjacentHTML('beforeend',range(9,k=>'<span class="spark" style="left:'+(5+10*k)+'%;animation-delay:'+(k%3*.06)+'s">'+icon('star')+'</span>'))
 prizeTimer=setTimeout(()=>$('#game').querySelectorAll('.spark').forEach(e=>e.remove()),1450)
}
function orderSpeech(){
 let o=g.order
 if(o.placed===o.need.length)return [o.press===3?'give':'blend']
 if(!g.bag[o.need[o.placed]])return ['empty','f'+o.need[o.placed]]
 return [o.memory?'hear':'kitchen','want',...o.need.map(n=>'f'+n)]
}
function caseSpeech(){
 const {goal:[a,h,f],which}=g.case
 return ['find',...(which.includes(0)?['a'+a]:[]),...(which.includes(1)?[['red','blue','yellow'][h]]:[]),...(which.includes(2)?['has','f'+f]:[])]
}
function help(){
 if(!g.page)speak('home')
 if(g.page===1)speak('farm',...(g.rain?['rain']:[]),'farmQuest',...g.basket.map(n=>'f'+n))
 if(g.page===2){reveal();speak(...orderSpeech())}
 if(g.page===3)speak(g.plan?'blueprint':'build')
 if(g.page===4)speak(...caseSpeech())
}
function stocks(action,selected){
 return '<div class="stocks">'+range(4,i=>btn(action+i,fruit(i)+'<b>×'+g.bag[i]+'</b>',selected===i?'picked':'', ['苹果','草莓','葡萄','橘子'][i]+g.bag[i]+'个'))+'</div>'
}
function plot(p,i){
 let item,cls='',label
 if(!p){item='<span>+</span>';label='播种'}
 else if(!p.ready){item=icon('sprout')+icon('drop','tag')+fruit(p.f,'mini');label='浇水'}
 else if(Date.now()<p.ready){item=icon('sprout')+icon('sun','tag')+fruit(p.f,'mini');label='晒太阳';cls='grow'}
 else{item=fruit(p.f,'ripe');label='摘水果';cls='ripePlot'}
 return btn('plot'+i,item,'plot '+cls,label)
}
function farm(){
 return title(0)+row('收集一篮水果')+
 '<div class="basket">'+g.basket.map(card).join('')+icon(g.rain?'cloud':'sun','weather')+'</div>'+
 '<div class="fields">'+g.land.map(plot).join('')+'</div>'+
 '<div class="tray"><h3>选种子，点空地</h3>'+stocks('seed',g.seed)+'</div>'+
 go(2,icon('cup')+'去餐厅 '+g.order.need.slice(g.order.placed).map(card).join('')+icon('next'),'primary')
}
function workPlot(i){
 let p=g.land[i]
 if(!p){g.land[i]={f:g.seed,ready:g.rain?Date.now()+4200:0};speak(g.rain?'rain':'water')}
 else if(!p.ready){p.ready=Date.now()+4200;speak('sun')}
 else if(p.ready>Date.now()){p.ready=Date.now();speak('harvest')}
 else{
  g.bag[p.f]+=2;g.land[i]=null
  const idx=g.basket.indexOf(p.f)
  if(idx>=0)g.basket.splice(idx,1)
  if(!g.basket.length){award(0,'basket','篮子装满啦');newBasket()}
  else{speak('got');info(['苹果','草莓','葡萄','橘子'][p.f]+' +2')}
 }
}
function reveal(){
 clearTimeout(hiddenTimer);showAll=true
 if(g.order.memory&&g.page===2){
  hiddenTimer=setTimeout(()=>{showAll=false;if(g.page===2)render()},5200)
 }
}
function kitchen(){
 const o=g.order,done=o.placed===o.need.length,ready=o.press===3,low=!done&&!g.bag[o.need[o.placed]]
 const prompt=done?(ready?'送给小客人':'点果汁机，还差 '+(3-o.press)+' 下'):low?'缺水果啦，去农场吧':o.memory?'记住顺序，点我再听一次':'从左到右，放入水果'
 const recipe=o.need.map((f,i)=>'<div class="slot '+(i<o.placed?'done':i===o.placed?'now':'')+'">'+(o.memory&&!showAll&&i>=o.placed&&!low?'？':fruit(f))+'</div>').join('')
 const contents=o.need.slice(0,o.placed).map((f,i)=>'<g transform="translate('+(i%2*32+12)+' '+(48-Math.floor(i/2)*30)+')">'+use(fruits[f],0,0,39)+'</g>').join('')
 const juice=['#ff774f','#ff7795','#ae72e5','#ffbf38'][o.need[0]]
 let blender=svg(path('M13 14H87L77 85H23Z','#ddfcff',ink,4)+rect(9,7,82,10,4,'#63c4c1',ink)+rect(23,79,54,19,5,'#ef715c',ink)+circ(50,89,5,'#ffeb88')+
 (o.press?path('M20 44Q34 34 52 45T80 42L75 76H25Z',juice)+circ(62,55,6,'#ffffffaa')+circ(50,63,3,'white'):contents))
 return title(1)+row(prompt)+'<div class="customer">'+friend(o.guest)+'<div class="order">'+recipe+'</div></div>'+
 '<div class="counter">'+btn('blend',ready?icon('cup'):blender,'machine '+(done?'pulse':'')+(o.press?' shake'+o.press:''),ready?'送果汁':'榨果汁')+'</div>'+
 '<div class="tray"><h3>'+(done?ready?'果汁做好啦！':'再点几下果汁机':'我的果篮')+'</h3>'+stocks('add',!done&&(low||o.mistakes)?o.need[o.placed]:-1)+'</div>'+
 btn('fetch',icon('shovel')+'去农场'+(low?fruit(o.need[o.placed]):'')+icon('next'),'primary'+(low?' pulse':''))
}
function cook(i){
 const o=g.order
 if(o.placed===o.need.length){speak(o.press===3?'give':'blend');return}
 if(!g.bag[o.need[o.placed]]){speak('empty');return}
 if(o.need[o.placed]!==i){o.mistakes++;reveal();speak('again');return}
 g.bag[i]--;o.placed++
 if(o.placed===o.need.length)speak('blend')
 else if(!g.bag[o.need[o.placed]])speak('empty')
 else speak('f'+i)
}
function blend(){
 let o=g.order
 if(o.placed<o.need.length){help();return}
 if(o.press<3){o.press++;if(o.press===3)speak('give');return}
 award(1,'yum','好喝！',o.mistakes);reveal()
}

const tileNames=['红屋','果树','池塘','风车','篱笆','松树','蓝屋','城堡','花朵','帐篷','灯塔','火箭']
const board=(cells,n,mini=false)=>'<div class="grid '+(mini?'miniGrid':'')+'" style="--n:'+n+'">'+cells.map((v,i)=>{
 const graphic=v>=0?icon(tiles[v]):''
 if(mini)return '<div>'+graphic+'</div>'
 const p=g.puzzle
 return btn('cell'+i,graphic,g.plan&&p.mistakes&&p.model[i]>=0&&v<0&&p.model[i]===g.material?'suggest':'','第'+(Math.floor(i/n)+1)+'行第'+(i%n+1)+'格'+(v>=0?tileNames[v]:'空地'))
}).join('')+'</div>'
function build(){
 const p=g.puzzle
 return title(2,btn('plan',g.plan?'自由建造':'看图挑战','toggle'))+
 (g.plan?'<div class="model">'+board(p.model,p.n,true)+row('照着图，摆一摆')+'</div>':row('选积木，点草地，自由建造'))+
 board(g.plan?p.grid:g.town,g.plan?p.n:5)+
 '<div class="tools">'+range(g.plan?6:12,i=>btn('tile'+i,icon(tiles[i])+(rewards[i]>g.stars?'<small>★ '+rewards[i]+'</small>':''),(g.material===i?'picked ':'')+(rewards[i]>g.stars?'locked':''),tileNames[i]))+'</div>'+
 '<div class="operations">'+btn('tile12',icon('eraser')+'收回',g.material===-1?'picked':'')+(g.plan?btn('tip',icon('sun')+'提示'):btn('undo',icon('back')+'撤销'))+'</div>'
}
function place(i){
 const p=g.puzzle,m=g.material
 if(!g.plan){
  if(g.town[i]===m)return
  g.undo=[i,g.town[i]];g.town[i]=m
 }else{
  if(m===-1){p.grid[i]=-1;return}
  if(p.model[i]!==m){p.mistakes++;tip();return}
  p.grid[i]=m
  if(p.grid.every((v,k)=>p.model[k]===v)){award(2,'win','搭好啦！',p.mistakes);newPuzzle();g.material=0}
 }
}
function tip(){
 const p=g.puzzle
 p.mistakes=Math.max(1,p.mistakes)
 g.material=p.model.find((v,i)=>v!==p.grid[i]);speak('hint')
}
function detective(){
 const {cards,which,goal,miss}=g.case
 const clue=which.map(i=>[friend(goal[0]),svg(hat(hatColors[goal[1]])),fruit(goal[2])][i]).join('')
 return title(3)+row('谁符合所有线索？')+'<div class="clue">'+icon('lens')+clue+'</div><div class="suspects count'+cards.length+'">'+cards.map(([a,h,f],i)=>{
 const ruled=miss.includes(i)
 return btn('suspect'+i,friend(a)+svg(hat(hatColors[h]),undefined,'hat')+fruit(f,'held'),ruled?'ruled':'',friends[a]+['红','蓝','黄'][h]+'帽'+['苹果','草莓','葡萄','橘子'][f])
 }).join('')+'</div>'+btn('listen',icon('speaker')+'再听一次','primary')
}
function detect(i){
 const c=g.case
 if(c.miss.includes(i))return
 if(c.which.every(k=>c.cards[i][k]===c.goal[k])){
  award(3,'found','找到啦！',c.mistakes)
 }else{
  c.mistakes++;c.miss.push(i)
  speak('miss',...caseSpeech())
 }
}
function render(){
 save();header()
 $('#game').className=['home','farm','kitchen','build','detective'][g.page]+(g.page===3&&g.plan?' plan':'')
 $('section').innerHTML=[home,farm,kitchen,build,detective][g.page]()
}
function navigate(n){
 g.page=n;clearTimeout(hiddenTimer);showAll=false
 if(n===2)reveal()
 help()
}
function rest(){
 g.clock=0;save()
 $('#overlay').innerHTML='<div>'+icon('sun')+'<h2>休息一会儿吧</h2><p>伸伸懒腰，看看远处的小树。</p>'+btn('continue','休息好啦','primary')+'</div>'
 speak('rest')
}
function act(action){
 let k=Number(action.match(/\d+$/)?.[0]),o=g.order
 switch(action.replace(/\d+$/,'')){
 case 'stars':{
  let next=rewards.findIndex(r=>r>g.stars)
  info(next<0?'所有积木都解锁啦！':'再得 '+(rewards[next]-g.stars)+' 颗星，解锁'+tileNames[next])
  speak(next<0?'ok':'unlock');return
 }
 case 'sound':g.mute=!g.mute;help();break
 case 'help':case 'listen':help();break
 case 'seed':g.seed=k;speak('f'+k,g.land.every(Boolean)?'full':'seed');break
 case 'plot':workPlot(k);break
 case 'fetch':g.seed=o.need[o.placed]??g.seed;navigate(1);break
 case 'add':cook(k);break
 case 'blend':blend();break
 case 'plan':g.plan=!g.plan;g.material=0;help();break
 case 'tile':
  if(k===12){g.material=-1;speak('erase')}
  else if(rewards[k]>g.stars){info('还差 '+(rewards[k]-g.stars)+' 颗星解锁'+tileNames[k]);speak('unlock')}
  else g.material=k
  break
 case 'undo':if(g.undo){g.town[g.undo[0]]=g.undo[1];g.undo=null}break
 case 'tip':tip();break
 case 'cell':place(k);break
 case 'suspect':detect(k);break
 case 'continue':$('#overlay').innerHTML='';help();break
 }
}
$('#game').addEventListener('click',event=>{
 const b=event.target.closest('button')
 if(!b)return
 if(!audio&&window.AudioContext)audio=new AudioContext()
 if(audio?.state!=='running')audio?.resume()
 if(b.dataset.go!==undefined){
  const next=Number(b.dataset.go)
  if(next===3){
   g.plan=b.classList.contains('mission')
   if(g.plan&&g.material>5)g.material=0
  }
  navigate(next)
 }
 else act(b.dataset.do)
 render()
})
render()
setInterval(()=>{
 if(document.hidden||$('#overlay').childElementCount)return
 if(++g.clock>=900)rest()
 if(g.page===1)document.querySelectorAll('.grow').forEach(el=>{
  const i=+el.dataset.do.slice(4)
  if(g.land[i].ready<=Date.now())el.outerHTML=plot(g.land[i],i)
 })
},1000)
document.addEventListener('visibilitychange',()=>{if(document.hidden){silence();save()}else render()})
window.addEventListener('storage',event=>{
 if(event.key===key&&event.newValue&&event.newValue!==lastSave){
  Object.assign(g,JSON.parse(event.newValue))
  lastSave=event.newValue
  render()
 }
})
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{})

