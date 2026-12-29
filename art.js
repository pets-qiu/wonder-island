const friends=['小熊','小猫','小鸡','小猪','小狗','熊猫','小狮子','小考拉'];
function friend(i){
 const [face,ear,edge]=[
 ['#ffba68','#f6984a','#a6612d'],['#fff4d6','#ffaf66','#b57840'],['#ffe16b','#f79933','#dc8d1f'],['#ffc5be','#ff9292','#d47770'],
 ['#fff4cc','#c27b3a','#955226'],['#fffefa','#354459','#384353'],['#ffda71','#ec872e','#ab5b26'],['#c6dbed','#94b0cb','#637f99']
 ][i];
 let ears='<circle cx="28" cy="32" r="18" fill="'+ear+'"/><circle cx="28" cy="32" r="10" fill="#ffcfb6" stroke="none"/>';
 if(i===1||i===3)ears='<path d="M17 48Q12 7 23 9Q43 12 50 29" fill="'+ear+'"/><path d="M22 40L22 16L44 31" stroke="none" fill="#ffb3ac"/>';
 if(i===4)ears='<path d="M42 26Q6 18 6 62Q9 90 29 66L47 35Z" fill="'+ear+'"/>';
 if(i===7)ears='<circle cx="23" cy="45" r="22" fill="'+ear+'"/><circle cx="23" cy="45" r="15" fill="#f5ddeb" stroke="none"/>';
 if(i===6)ears=Array.from({length:10},(_,k)=>'<circle transform="rotate('+k*36+' 60 60)" cx="60" cy="21" r="19" fill="'+ear+'" stroke="none"/>').join('');
 if(i===2)ears='<path d="M57 31Q33 5 56 8Q61 0 65 12Q87 3 64 31Z" fill="#ff884b"/>';
 const both=frag=>frag+'<g transform="translate(120 0) scale(-1 1)">'+frag+'</g>';
 const mouth=['<ellipse cx="60" cy="73" rx="19" ry="14" fill="#ffecd1"/>','', '<path d="M45 70Q60 52 75 70L60 82Z" fill="#ff8c22"/>','<ellipse cx="60" cy="72" rx="18" ry="12" fill="#ff9097"/><ellipse cx="53" cy="72" rx="3" ry="5"/><ellipse cx="67" cy="72" rx="3" ry="5"/>','<ellipse cx="60" cy="74" rx="18" ry="14" fill="white"/>','','<ellipse cx="60" cy="73" rx="18" ry="14" fill="#fff1be"/>','<rect x="51" y="55" width="18" height="22" rx="8" fill="#374052"/>'][i];
 return '<svg viewBox="0 0 120 113" aria-hidden="true"><g stroke="'+edge+'" stroke-width="3.3" stroke-linejoin="round">'+(i===2||i===6?ears:both(ears))+'<path d="M16 65Q16 20 60 20Q104 20 104 65Q104 101 60 101Q16 101 16 65Z" fill="'+face+'"/></g>'+
 (i===1?'<path d="M47 23L50 35L55 22L60 36L65 22L70 35L73 23" fill="#f6a04e"/>':'')+
 (i===5?both('<ellipse cx="39" cy="57" rx="13" ry="16" fill="#455069" transform="rotate(28 39 57)"/>'):'')+
 both('<ellipse cx="39" cy="56" rx="5.5" ry="6.8" fill="#442f32"/><circle cx="37" cy="54" r="2" fill="#fff"/><ellipse cx="32" cy="71" rx="8.5" ry="5.2" fill="#ff9388" opacity=".83"/>')+
 '<g fill="#56342d">'+mouth+([2,3,7].includes(i)?'':'<path d="M53 65Q53 60 60 61Q68 60 67 65L60 71Z"/>')+
 (i===2||i===3?'':'<path d="M53 76Q60 84 67 76" transform="translate(0 '+(i===7?5:0)+')" fill="none" stroke="#56342d" stroke-width="3.4" stroke-linecap="round"/>')+'</g></svg>';
}
const $=s=>document.querySelector(s), range=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const use=(id,x=0,y=0,w=100,h=w)=>'<use href="#'+id+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"/>'
const svg=(s,box="0 0 100 100",cls="")=>'<svg aria-hidden="true" class="'+cls+'" viewBox="'+box+'" stroke-linejoin="round" stroke-linecap="round">'+s+'</svg>'
const icon=(id,cls)=>svg(use(id),undefined,cls)
const fruits=['apple','berry','grape','orange'],fruit=(n,cls)=>icon(fruits[n],cls)
const path=(d,c,s='none',w=3)=>'<path d="'+d+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'"/>'
const circ=(x,y,r,c,s='none',w=3)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'"/>'
const rect=(x,y,w,h,r,c,s='none',sw=3)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+sw+'"/>'
const oval=(x,y,w,h,c)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="'+c+'"/>'
const sym=(name,body,box=100)=>'<symbol id="'+name+'" viewBox="0 0 '+box+' '+box+'" stroke-linejoin="round" stroke-linecap="round">'+body+'</symbol>'
const lake='#38c5da',cream='#fff8dd',wood='#95522f',leafy='#299854',ink='#265471'
const shadow=oval(50,87,46,10,'#33845644')
const house=(roof,wall,edge)=>shadow+rect(14,39,72,48,5,wall,edge)+rect(64,11,12,26,2,'#c97649',wood)+path('M5 47L41 12Q50 4 59 12L95 47Q98 54 89 54H11Q2 54 5 47',roof,edge,4)+path('M14 43L46 14Q50 11 55 15','none','#ffffff80',5)+rect(26,60,20,27,9,'#ad663e',edge)+circ(40,75,2,'#ffdd54')+rect(55,61,21,17,3,'#6ddcee','white',4)+path('M65 61V77','none','white')+circ(50,34,9,'#fff3a0',cream,4)
const blades=range(4,i=>'<g transform="rotate('+i*90+' 50 43)">'+path('M50 43V5H64L61 31H50','#fff9dc','#a26546',2.4)+'</g>')
const mill=shadow+path('M22 89L32 35H68L78 89Z',cream,wood)+rect(41,65,18,24,9,'#ae6943')+path('M21 38L50 6L79 38Z','#ff6850',wood)+'<g class="spin">'+blades+'</g>'+circ(50,43,8,'#ffbb21',wood)
const tree=shadow+rect(43,54,14,39,5,'#b57543',wood)+path('M50 6Q44 6 25 30Q20 38 31 38L17 54Q11 62 25 62L12 77Q8 85 50 84Q92 85 88 77L75 62Q89 62 83 54L69 38Q80 38 75 30Q56 6 50 6','url(#pinegreen)','#167f68')+path('M25 62Q50 68 75 62M32 38Q50 44 68 38','none','#97e790',4)
const oak=shadow+rect(43,56,14,39,5,'#c98445',wood)+path('M28 72C-1 70 4 37 19 32C20 -4 80 -6 82 32C101 39 99 77 68 73Q49 85 28 72','url(#green)',leafy)+path('M27 31Q32 15 51 15','none','#e1ff91',7)+circ(66,33,7,'#ff7351')+circ(34,55,7,'#ff624f')
const petal=range(6,i=>'<ellipse cx="50" cy="25" rx="15" ry="21" transform="rotate('+i*60+' 50 50)" fill="#fffdf0"/>')+circ(50,50,18,'#ffb32c')
const sun=range(8,i=>'<path d="M50 4V12" stroke="#ffb327" stroke-width="7" transform="rotate('+i*45+' 50 50)"/>')+circ(50,50,30,'url(#gold)','#ffac21',3)+circ(40,48,3,wood)+circ(60,48,3,wood)+path('M45 58Q50 63 55 58','none',wood)
const hatColors=['#fa5344','#368af4','#ffcd27']
function hat(color){return path('M17 64C11 4 89 4 83 64Z',color,'#91453a')+rect(7,55,86,20,10,color,'#91453a')+circ(50,18,7,color,'#91453a')+path('M28 45Q31 33 40 32','none','#ffffff9e',6)}
const magnify=path('M59 59L86 88','none','#633943',19)+path('M59 59L86 88','none','#e79549',12)+circ(41,40,32,'#9aecff','#345370',9)+path('M21 39Q22 22 40 21','none','white',7)
const castle=shadow+rect(32,16,36,65,5,'#ffb0ca',wood)+path('M26 29L50 2L74 29Z','#cf71cf',wood)+rect(10,51,80,39,3,'#ffdda0',wood)+rect(39,64,22,26,10,'#91544a')+range(2,i=>'<g transform="translate('+i*60+' 0)">'+rect(7,42,26,48,3,'#ff9fb1',wood)+path('M2 43L20 14L38 43Z','#9666e5',wood)+rect(16,55,8,17,4,'#864c7d')+'</g>')
const pond=shadow+path('M6 55C-3 25 36 7 56 23C69 32 94 17 96 54C100 91 42 94 19 82Q3 75 6 55','url(#aqua)','#e4f6a7',6)+oval(37,59,21,12,'#a8df43')+use('daisy',24,28,29)+path('M61 66L82 63M55 43L65 42','none','#c5ffff',4)
const drop=path('M50 5C42 20 16 44 16 61A34 34 0 0 0 84 61C84 44 58 20 50 5','url(#blue)','#ffffff',5)+path('M31 63Q30 53 40 44','none','#c3f5ff',9)
const hammer=path('M18 88L58 41','none',wood,21)+path('M18 88L58 41','none','#ffac3f',14)+path('M24 23Q43 1 65 18L92 40L75 62L49 39Q39 28 24 23','#94c5d6','#35516a',5)
const speaker=path('M15 38H30L51 20V80L30 62H15Z',ink,ink,6)+path('M65 36Q78 50 65 64M76 23Q101 50 76 77','none',ink,7)
const star=path('M45 10Q50 0 55 10L67 32L92 36Q101 38 94 46L76 64L80 89Q81 97 72 92L50 81L28 92Q19 97 20 89L24 64L6 46Q-1 38 8 36L33 32Z','url(#gold)','#e38a1a',5)+path('M17 43L37 40L48 19','none','#fff7ad',5)
const boat=path('M49 12V76','none',wood,6)+path('M42 18L9 64H42Z','white')+path('M55 15L91 63H55Z','#ffdc4c')+path('M4 71H96L80 90H21Z','#ff654d','#fff9d6',4)
const sprout=path('M48 90Q55 51 34 43','none','#29723b',8)+path('M48 63Q5 69 6 21Q52 16 48 63M51 46Q51 4 94 9Q93 52 51 46','url(#lime)','#2f9546')
const fence=range(2,i=>rect(3,36+i*27,94,12,3,'#ffd78c','#b1693a'))+range(3,i=>path('M'+(10+i*33)+' 85v-56l7-9 7 9v56Z','#ffebac','#bc7040'))
const cup=path('M55 46L67 13H87','none','#f14e70',8)+path('M19 31H81L72 91H28Z','#fff5cf','#9e573c',4)+path('M25 46H75L69 86H31Z','#fc8369')+rect(14,26,72,12,6,'#49c7af','#267f7a')+use('berry',31,46,37)
const eraser=path('M9 66L57 11Q62 6 69 12L93 33Q98 38 92 45L54 88H34Z','#fff1ce',wood,4)+path('M37 34L57 11Q62 6 69 12L93 33Q98 38 92 45L72 67Z','#ff7c89',wood,4)
const tiles=['cottage','oak','pond','mill','fence','pine','seaHouse','castle','flower','tent','tower','rocket']
const arts={cottage:house('#fc6551','#ffdc86',wood),seaHouse:house('#309fd4','#dbfff1',ink),pine:tree,oak,pond,mill,fence,castle,drop,sun,hammer,speaker,star,boat,sprout,cup,eraser,
 muted:speaker+path('M14 13L86 87','none','#ff644d',9),daisy:petal,lens:magnify,
 flower:shadow+use('sprout',14,30,74)+use('daisy',16,0,68),
 tent:shadow+path('M7 81L42 21L65 19L96 80L69 88Z','#ffa035',wood)+path('M7 81L42 21L69 88Z','#ffde75',wood)+path('M20 82L40 48L51 86Z','#af4950')+path('M41 21V2L70 8L41 14','#f05d4a',wood),
 tower:shadow+path('M24 89L36 30H64L76 89Z',cream,wood)+path('M29 66L32 50H68L71 66Z','#fc5a45')+rect(29,20,42,18,2,'#69deff',wood)+path('M18 21L50 3L82 21Z','#ff584f',wood)+rect(43,72,14,17,7,wood),
 rocket:shadow+path('M29 56Q11 64 13 90L40 74H60L87 90Q89 64 71 56','#f66748',wood)+path('M50 4Q20 23 32 79H68Q80 23 50 4',cream,ink)+path('M32 29Q39 13 50 4Q62 14 68 29Z','#f85849')+circ(50,49,12,'#50ddef',ink),
 back:path('M50 20L18 50L50 80M20 50H84','none',ink,12),check:path('M16 50L40 74L84 25','none','#fff',15),
 next:path('M37 20L67 50L37 80','none','white',14),ear: speaker,
 cloud:path('M15 70C-4 70 -3 40 21 42C24 12 65 8 70 38C101 27 111 70 85 70Z','url(#puff)'),
 shovel:path('M40 62L74 19M59 13Q91 3 81 34L59 13','none','#a56336',10)+path('M35 39L64 66Q37 98 9 91Q3 65 35 39','#8fc3d4',ink,4)}
$('#shapes').insertAdjacentHTML('beforeend',Object.entries(arts).map(([id,s])=>sym(id,s)).join(''))

function landmark(id,town){
 const trim='#914637'
 const barn=shadow+rect(10,43,80,42,3,'#e95538',trim)+path('M9 45L22 24L50 10L78 24L91 45Z','#fb6547',trim)+path('M4 46L20 21L50 7L80 21L96 46','none',trim,10)+path('M4 46L20 21L50 7L80 21L96 46','none','#ffd465',5)+rect(33,49,34,36,1,'#af4635',cream,4)+path('M33 49L67 84M67 49L33 84','none',cream,3)+rect(40,24,20,16,3,'#874231',cream)+path('M50 24V40M40 32H60','none',cream,2)+use('fence',-4,59,39)+use('fence',65,59,39)
 const cafe=shadow+rect(11,35,78,52,6,'#fff6cf',wood)+rect(18,55,34,24,4,'#72d8e8',wood)+path('M34 56V78M18 67H52','none',cream)+rect(59,54,22,33,10,'#bb7346',wood)+circ(65,73,2,cream)+path('M3 44L16 23H84L97 44Z','#ff6371',trim)+range(7,i=>'<g transform="translate('+(4+i*13)+' 0)">'+path('M0 44L'+(12-i*3.4)+' 24H'+(21.6-i*3.4)+'L13 44V47Q7 59 0 47Z',i%2?cream:'#ff6371')+'</g>')+use('berry',31,-7,38)+rect(15,74,40,9,3,'#43bc92')+use('daisy',21,66,12)+use('daisy',37,65,12)
 const den=house('#7872d8','#eddaff','#624075')+use('lens',20,1,58)
 if(id===2)return svg(use('pine',100,6,61)+use('mill',0,11,64)+use('fence',8,66,55)+use('fence',98,66,55)+use(tiles[town.filter(x=>x>=0).slice(-1)[0]??7],32,3,98)+use('hammer',104,63,47),'0 0 160 118')
 return svg(use(id===0?'mill':'oak',0,4,69)+use('pine',106,8,59)+'<g transform="translate(29 10) scale(1.05)">'+[barn,cafe,null,den][id]+'</g>'+use('oak',108,57,49)+use(id===0?'apple':id===1?'cup':'lens',9,58,49)+use('daisy',115,89,14),'0 0 160 118')
}
const names=['丰收农场','森林餐厅','积木小镇','侦探小屋']
function island(town){
 const land='M54 133Q52 84 114 82C141 21 231 24 260 66C339 38 392 101 364 162Q410 218 356 265C402 314 384 408 325 414Q292 485 211 458C160 498 80 458 81 420C16 408 -2 339 44 282Q-9 248 40 193Q21 157 54 133Z'
 const road='M103 148C109 252 275 200 289 353M301 171C276 274 107 241 101 351M104 355Q192 484 289 353'
 let terrain= '<g transform="translate(0 16)">'+path(land,'#f0b75e','#ffffff88',31)+path(land,'#ffe299','#ffedb1',18)+'</g>'+path(land,'url(#mead)','#6fc851',7)+path(road,'none','#edbc66',25)+path(road,'none','#ffe196',21)+'<path d="'+road+'" stroke="#fffbce" stroke-width="5" stroke-dasharray="5 11" fill="none"/>'
 terrain+=range(52,i=>use(i%4?'daisy':'sprout',58+(113*i)%273,105+(83*i)%303,6+i%7))
 terrain+=[[80,44,58],[113,12,78],[161,15,61],[212,5,79],[247,28,56],[281,25,64],[310,28,81],[17,189,63],[33,215,55],[314,202,55],[298,227,42],[40,346,47],[68,378,62],[105,402,51],[255,380,85],[234,413,48],[120,374,42]].map(([x,y,w],i)=>use(i%3?'pine':'oak',x,y,w)).join('')
 terrain+=use('tower',150,-6,87)+use('pond',149,358,103)+use('boat',180,379,42)+use('daisy',86,226,20)+use('daisy',290,246,18)
 return '<div class="arch">'+svg(terrain,'0 0 400 510','land')+'<div class="mascot">'+friend(0)+'</div>'+names.map((n,i)=>'<button class="building b'+i+'" data-go="'+(i+1)+'">'+landmark(i,town)+'<strong>'+n+'</strong></button>').join('')+'</div>'
}
const logo=svg([['#ffffff',14,0],['#964322',4,3],['',3,0]].map(([c,w,dy])=>Array.from('奇妙成长岛',(t,i)=>'<text transform="translate('+(39+i*63)+' '+(67+dy-[0,5,8,5,0][i])+') rotate('+[-9,-4,0,5,8][i]+')" text-anchor="middle" font-weight="1000" font-size="58" fill="'+(c||['#fa6342','#ffa417','#43be64','#0ebfb0','#2e9bf4'][i])+'" stroke="'+(c||['#fa6342','#ffa417','#43be64','#0ebfb0','#2e9bf4'][i])+'" stroke-width="'+w+'">'+t+'</text>').join('')).join('')+use('sprout',135,-11,36)+use('star',300,1,26),'0 -8 330 96','logo')
$('#view').innerHTML=svg(range(66,i=>'<g transform="translate('+((i*207)%1390)+' '+(256+i*73%530)+')">'+path('M0 4Q7 -2 14 4T28 4','none','#e3ffff66',4)+'</g>')+range(10,i=>use('cloud',i*165-90,i%3*47-32,150+i%4*46))+use('sun',965,64,110)+use('boat',201,456,94)+use('boat',1106,313,61)+use('cloud',1135,599,211)+use('cloud',31,628,235),'0 0 1400 800').replace('viewBox','preserveAspectRatio="xMidYMid slice" viewBox')

