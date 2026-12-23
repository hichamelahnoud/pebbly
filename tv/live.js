'use strict';
(()=>{
 const ticks=document.querySelector('.fm-ticks'),labels=document.querySelector('.fm-labels');
 labels.replaceChildren();
 for(let v=875;v<=1080;v++){
  const mark=document.createElement('i');
  mark.style.left=fmPosition(v/10);
  mark.className=v%10===0?'major':v%5===0?'half':'minor';
  ticks.append(mark);
  if(v===875||v%20===0&&v>=900){
   const label=document.createElement('span');
   label.textContent=v/10;label.style.left=mark.style.left;labels.append(label);
  }
 }
 const records={radio:radios,tnt:builtin},defaults=structuredClone(records);
 const dataKey='pebbly.station.edits.v1';
 let edits={radio:[],tnt:[]};
 try{
  const saved=JSON.parse(localStorage.getItem(dataKey));
  for(const type of Object.keys(records)){
   if(!Array.isArray(saved?.[type]))continue;
   for(const item of saved[type]){
    if(!item||typeof item.id!=='string'||typeof item.name!=='string'||!Array.isArray(item.sources)||!item.sources.every(validURL))continue;
    const rows=records[type],old=rows.find(c=>c.id===item.id);
    if(item.logo&&!validURL(item.logo)&&item.logo!==old?.logo)continue;
    const change={id:item.id,name:item.name,group:item.group,logo:item.logo,sources:item.sources};
    edits[type].push(change);
    if(old)Object.assign(old,change);
    else rows.push({...change,kind:type==='radio'?'radio':'tv',rgb:'70,118,190'});
   }
  }
 }catch{}
 render();
 const family=$('family'),entry=$('entry'),dialog=$('library');
 const rows=()=>family.value==='iptv'?custom:records[family.value];
 function populate(index){
  entry.replaceChildren(...rows().map((ch,i)=>new Option(ch.name,i)),new Option('New…',-1));
  entry.value=String(index??(rows().length?0:-1));fill();
 }
 function fill(){
  const ch=rows()[+entry.value],radio=family.value==='radio';
  const fm=radio&&ch?.name.match(/^(.*?)\s+-\s+([0-9.]+)\s*FM$/i);
  $('editName').value=fm?fm[1]:ch?.name||'';
  $('fmField').hidden=!radio;$('editFM').value=fm?fm[2]:'';
  $('editGroup').value=ch?.group||'';
  $('editLogo').value=ch?.logo||'';
  $('editLinks').value=ch?.sources.join('\n')||'';
  const original=defaults[family.value]?.find(x=>x.id===ch?.id);
  $('restore').hidden=!original;$('deleteEntry').hidden=!ch||!!original;
  $('feedback').textContent='';
 }
 $('manage').onclick=()=>{
  family.value=mode==='sleep'?'radio':mode;
  populate(active&&rows().includes(active)?rows().indexOf(active):undefined);dialog.showModal();
 };
 $('exitLib').onclick=()=>dialog.close();
 family.onchange=()=>populate();entry.onchange=fill;
 $('createEntry').onclick=()=>{populate(-1);$('editName').focus()};
 function commit(item,reset=false){
  const type=family.value,index=+entry.value,all=rows(),old=all[index];
  const id=old?.id||'user-'+crypto.randomUUID();
  if(item)item={...item,id};
  try{
   if(type==='iptv'){
    const next=all.slice();
    if(index<0)next.push(item);else if(item)next[index]=item;else next.splice(index,1);
    if(next.length>500)throw Error();
    localStorage.setItem(key,JSON.stringify(next));
   }else{
    const next={...edits,[type]:edits[type].filter(c=>c.id!==id)};
    if(item&&!reset)next[type].push(item);
    localStorage.setItem(dataKey,JSON.stringify(next));edits=next;
   }
  }catch{$('feedback').textContent='Storage full or unavailable';return}
  if(!old)all.push({...item,kind:type==='radio'?'radio':'tv',rgb:'70,118,190'});
  else if(!item){all.splice(index,1);if(old===active)$('stop').click()}
  else{
   const reconnect=active===old&&JSON.stringify(old.sources)!==JSON.stringify(item.sources);
   Object.assign(old,{group:'',logo:''},item);
   if(reconnect)play(old);
   else if(active===old&&type==='radio')radioStation(old,old.sources[sourceIndex]);
   else if(active===old)say(old.name);
  }
  render();populate(item?all.findIndex(c=>c.id===id):undefined);
  $('feedback').textContent=reset?'Original restored':item?'Saved':'Removed';
 }
 $('restore').onclick=()=>commit(defaults[family.value].find(c=>c.id===rows()[+entry.value].id),true);
 $('deleteEntry').onclick=()=>{if(confirm('Remove this station?'))commit(null)};
 $('editEntry').onsubmit=e=>{
  e.preventDefault();
  const name=$('editName').value.trim(),fm=$('editFM').value,logo=$('editLogo').value.trim();
  const sources=[...new Set($('editLinks').value.split(/\r?\n/).map(s=>s.trim()).filter(Boolean))];
  const original=defaults[family.value]?.find(c=>c.id===rows()[+entry.value]?.id);
  if(!name||!sources.length||sources.length>5||!sources.every(validURL)||logo&&logo!==original?.logo&&!validURL(logo)){
   $('feedback').textContent='Check the name and HTTP(S) links.';return;
  }
  commit({name:name+(fm?' - '+Number(fm).toFixed(1)+' FM':''),group:$('editGroup').value.trim(),logo,sources});
 };
})();

// Each palette also holds its own initial mix, in slider order.
(()=>{
 const scenes=[
  ['Night','Moonlit lake','#171c47','#8975ac','#ffe5bd',[0,23,16,0,0,27]],
  ['Rain','Rain at dusk','#26324c','#85a7bb','#d1edff',[64,0,27,0,0,14]],
  ['Ocean','Quiet tides','#2b557e','#f4aea5','#ffe4ac',[0,73,18,0,0,17]],
  ['Spring','Cherry valley','#5499ba','#f9ccc2','#fff6c4',[0,10,27,0,45,22]],
  ['Fire','Hearth glow','#381e36','#cf6846','#ffcb71',[0,0,12,75,0,14]],
  ['Sunset','Golden hour','#785487','#ffae68','#fff0af',[0,16,29,0,22,20]],
  ['Snow','First snow','#384563','#bbccdd','#f1f4ff',[0,0,41,23,0,23]],
  ['Forest','Pine refuge','#1b444f','#96bf99','#ffe6bb',[17,0,33,0,33,0]],
  ['Stars','Shooting stars','#091937','#625aa6','#d8eaff',[0,9,10,0,0,52]],
  ['Cabin','Window lights','#222643','#986682','#ffcc80',[40,0,0,56,0,10]]
 ];
 const names=['Rain','Sea','Wind','Fire','Birds','Music'];
 let scene=0;
 const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('');
 function landscape(){
  const [id,title,sky,horizon,sun]=scenes[scene];
  $('sceneName').textContent=title;
  const night=['Night','Stars','Cabin','Fire'].includes(id),sea=id==='Ocean',snow=id==='Snow',spring=id==='Spring',fire=id==='Fire';
  const tree=(x,y,s,color)=>'<g transform="translate('+x+' '+y+') scale('+s+')" fill="'+color+'"><path d="M-3 0v-18h-31l17-25h-11l17-24h-9L0-110 20-67H11l17 24H17l17 25H3V0Z"/>'+(snow?'<path fill="#dce7ff" d="M0-110l20 43-19-10-21 10Z"/>':'')+'</g>';
  const ridge=(y,a,fill,step)=>'<path fill="'+fill+'" d="M0 600'+repeat(46,i=>' L'+i*20+' '+(y+a*Math.sin(i*.27+step)+a*.45*Math.cos(i*.51)+6*Math.sin(i*43)))+' V600Z"/>';
  const cabin='<g transform="translate(557 338)"><path fill="#382a3c" d="M-56 2v-56L0-93l55 39V2Z"/><path d="M25-68v-29h13v37M-69-49L0-104l70 55-9 5L0-89l-61 45Z" fill="#231e32"/><path d="M-63-54L0-104l63 50" fill="none" stroke="'+(snow?'#e4eafa':'#d29270')+'" stroke-width="4"/><rect width="22" height="42" y="-41" x="-12" fill="#211d30"/><path stroke="#ffc27b" stroke-width="9" d="M-42-40v21m11-21v21m58-21v21m11-21v21"/><circle class="firelight" r="90" cy="-30" fill="url(#glow)"/></g>';
  const drops=['Rain','Cabin','Snow'].includes(id)?'<g class="'+(snow?'flakes':'shower')+'" opacity=".52" fill="#e2edff" stroke="#d7ecff">'+repeat(6,r=>'<g transform="translate('+(24-r*24)+' '+(160*r-160)+')">'+repeat(snow?45:110,i=>snow?'<circle cx="'+(i*317%990)+'" cy="'+(i*71%160)+'" r="'+(i%3+.5)+'"/>':'<path d="M'+(i*317%990)+' '+(i*71%160)+'l-2 13"/>')+'</g>')+'</g>':'';
  const glow=fire?'<g transform="translate(406 427)"><circle r="179" cy="-32" fill="url(#glow)"/><path stroke="#492337" stroke-width="17" stroke-linecap="round" d="M-50 7L46-13M-42-14L52 6"/><path fill="#ff8543" class="firelight" d="M-32-12Q-57-41-26-70Q-32-41-18-49Q7-74-3-117Q24-98 23-51L39-64Q62-19 28-11Z"/><path fill="#ffe38c" d="M-16-9Q-28-23 0-64Q39-4 8-7Z"/></g>':'';
  $('landscape').innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
   <defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="${sky}"/><stop offset=".61" stop-color="${horizon}"/></linearGradient>
   <linearGradient id="water" x2="0" y2="1"><stop stop-color="${horizon}"/><stop offset=".8" stop-color="${sky}"/></linearGradient>
   <radialGradient id="glow"><stop stop-color="#ffbb65" stop-opacity=".8"/><stop offset="1" stop-color="#ffae54" stop-opacity="0"/></radialGradient></defs>
   <rect width="800" height="600" fill="url(#sky)"/>
   ${night?'<g class="shimmer">'+repeat(100,i=>'<circle fill="white" opacity=".77" r="'+(i%4*.4+.45)+'" cx="'+(i*127%800)+'" cy="'+(i*i*29%286)+'"/>')+'</g>':''}
   <circle cx="524" cy="${night?145:218}" r="130" fill="url(#glow)" opacity=".5"/>
   <circle cx="524" cy="${night?145:218}" r="${sea?66:42}" fill="${sun}"/>
   <g class="drift" fill="#feeaff" opacity=".2">${repeat(10,i=>'<ellipse cx="'+(i*223%800)+'" cy="'+(134+i*31%111)+'" rx="'+(50+i*6)+'" ry="3"/>')}</g>
   ${sea?'':'<g opacity=".4">'+ridge(278,36,sky,1)+'</g><g opacity=".74">'+ridge(317,35,sky,2)+'</g>'}
   <rect y="345" width="800" height="255" fill="url(#water)"/>
   <g class="drift" stroke="${sun}" stroke-linecap="round" opacity=".52">${repeat(55,i=>'<path stroke-width="'+(1+i%3)+'" d="M'+(515+(i%2?1:-1)*i*Math.sin(i)*1.7-i*.6)+' '+(349+i*3)+'h'+(8+i*13%40)+'"/>')}</g>
   <g class="shimmer" stroke="#fff" opacity=".26">${repeat(80,i=>'<path d="M'+(i*151%800)+' '+(347+i*43%182)+'h'+(i%31+4)+'"/>')}</g>
   ${sea?'<path fill="#fff3dc" opacity=".42" d="M0 446Q199 500 444 465T800 488V500Q644 463 387 484T0 457Z"/>':
    '<path fill="#21273b" d="M402 349Q550 317 800 307V370Z"/>'+repeat(24,i=>tree(455+i*16,342-i, .22+i%7*.09,'#232b40'))+cabin}
   ${ridge(fire?442:536,39,snow?'#a6bcd8':spring?'#42676a':'#1a2137',1)}
   ${sea?'':repeat(12,i=>tree(i<6?i*29:800-(i-6)*31,550,1.2+i*17%6*.42,'#141e31'))}
   ${spring?'<g fill="#f2a9bd">'+repeat(58,i=>'<circle cx="'+(i*29%205)+'" cy="'+(198+i*47%149)+'" r="'+(12+i%25)+'"/>')+'</g>':''}
   ${glow}${drops}
   </svg>`;
 }
 // Generate seamless loops once. Native audio nodes keep playing without an animation timer.
 let context,master,tracks=[],playing=false;
 function loop(type){
  const rate=22050,length=rate*(type===5?48:16),buffer=context.createBuffer(1,length,rate),out=buffer.getChannelData(0);
  const tau=Math.PI*2,rnd=Math.random;
  let low=0,brown=0;
  if(type<4)for(let i=0;i<length;i++){
   const white=2*rnd()-1;
   low+=.14*(white-low);brown+=.008*(white-brown);
   const phase=tau*i/length;
   if(type===0)out[i]=.34*low+.09*white;
   if(type===1)out[i]=(.65*low+1.1*brown)*(.51+.29*Math.sin(2*phase)+.17*Math.sin(3*phase));
   if(type===2)out[i]=brown*(1.15+.5*Math.cos(phase)+.22*Math.sin(3*phase));
   if(type===3)out[i]=.8*brown+.07*low;
  }
  function note(start,hz,seconds,volume,kind){
   const offset=Math.round(start*rate);
   for(let n=0;n<rate*seconds;n++){
    const t=n/rate,u=t/seconds,p=tau*hz*t;
    let sample;
    if(kind==='spark')sample=(rnd()*2-1)*Math.exp(-u*9);
    else if(kind==='bird')sample=Math.sin(p+16*Math.sin(29*t)+240*t*t)*Math.sin(Math.PI*u)**2;
    else if(kind==='drop')sample=Math.sin(p*(1+.12*u))*Math.exp(-u*8);
    else{
     const bell=kind===1,soft=kind===2;
     sample=(Math.sin(p)+.24*Math.sin(p*(bell?2.71:2.002))+.09*Math.sin(p*3.01))*
      (1-Math.exp(-t*(soft?3:bell?60:24)))*Math.exp(-u*(soft?3:5))*(1-u);
    }
    out[(offset+n)%length]+=sample*volume;
   }
  }
  if(type===0)for(let i=0;i<510;i++)note(rnd()*16,430+rnd()*1400,.07,.02+rnd()*.055,'drop');
  if(type===3)for(let i=0;i<230;i++)note(rnd()*16,0,.008+rnd()*.06,.05+rnd()**3*.36,'spark');
  if(type===4)for(const t of [1,5.5,10,14])for(let i=0;i<3;i++)note(t+i*.24,1200+220*i+240*Math.cos(t),.18,.09,'bird');
  if(type===5){
   const voice=$('melody').selectedIndex;
   const chords=[[48,55,64,67,74,67],[45,52,60,64,67,64],[41,48,60,64,69,67],[43,50,59,62,69,62]];
   for(let bar=0;bar<8;bar++)chords[bar%4].forEach((m,i)=>{
    const midi=m+(voice===1?12:0)+(bar>=4&&i===4? -12:0);
    note(bar*6+[0,.86,1.65,2.5,3.8,4.65][i],440*2**((midi-69)/12),voice===2?6:4,i<2?.12:.18,voice);
   });
  }
  if(type<4)for(let i=0;i<320;i++){out[i]*=i/320;out[length-1-i]*=i/320}
  return buffer;
 }
 function source(i){
  const node=context.createBufferSource();node.buffer=loop(i);node.loop=true;
  node.connect(tracks[i].gain);node.start();tracks[i].node=node;
 }
 function adjust(){
  if(!context)return;
  master.gain.setTargetAtTime(playing?+$('master').value/100:0,context.currentTime,.09);
  tracks.forEach(({gain,node},i)=>{
   const value=+$('layer'+i).value/100;
   if(value&&!node)source(i);
   gain.gain.setTargetAtTime(value,context.currentTime,.22);
  });
 }
 let pending;
 function playback(on){
  clearTimeout(pending);
  if(on&&!context){
   context=new AudioContext();master=context.createGain();master.gain.value=0;
   master.connect(context.createDynamicsCompressor()).connect(context.destination);
   tracks=names.map(()=>{const gain=context.createGain();gain.gain.value=0;gain.connect(master);return {gain}});
  }
  if(on)context.resume();
  playing=on;adjust();
  if(!on&&context)pending=setTimeout(()=>context.suspend(),520);
  $('dreamPlay').textContent=on?'Ⅱ':'▶';
  $('dreamPlay').setAttribute('aria-label',on?'Pause soundscape':'Play soundscape');
 }
 function choose(i){
  scene=i;landscape();
  [...$('choices').children].forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
  scenes[i][5].forEach((v,j)=>$('layer'+j).value=v);adjust();
 }
 scenes.forEach(([label,,sky,horizon],i)=>{
  const b=document.createElement('button');b.textContent=label;b.style.setProperty('--chip','linear-gradient(135deg,'+sky+','+horizon+')');
  b.onclick=()=>choose(i);$('choices').append(b);
 });
 names.forEach((name,i)=>{
  const label=document.createElement('label');label.textContent=name;
  const input=document.createElement('input');input.type='range';input.id='layer'+i;input.oninput=adjust;
  label.append(input);$('mix').append(label);
 });
 $('melody').onchange=()=>{if(tracks[5]?.node){tracks[5].node.stop();source(5)}};
 $('master').oninput=adjust;
 $('dreamPlay').onclick=()=>playback(!playing);
 $('dreamTimer').innerHTML=$('sleepTime').innerHTML;
 $('dreamTimer').options[0].text='Timer off';
 $('dreamTimer').onchange=()=>{$('sleepTime').value=$('dreamTimer').value;$('sleepTime').onchange()};
 $('sleepTime').addEventListener('change',()=>$('dreamTimer').value=$('sleepTime').value);
 window.stopDream=()=>playback(false);
 $('stop').addEventListener('click',()=>{if(mode==='sleep'){playback(false);$('dreamTimer').value='0'}});
 $('sleep').onclick=()=>{$('dream').hidden=false;setMode('sleep');$('dreamTimer').value=$('sleepTime').value};
 choose(0);
})();

// Tuning arrows follow MHz. Track buttons and preset numbers keep guide order.
(()=>{
 const frequency=c=>Number(c?.name.match(/ - (\d+(?:\.\d+)?) FM$/i)?.[1]);
 const band=()=>radios.filter(c=>frequency(c)>=87.5&&frequency(c)<=108).sort((a,b)=>frequency(a)-frequency(b));
 function select(c){
  if(!c)return;
  play(c);$('channels').querySelector('.selected')?.scrollIntoView({block:'nearest'});
 }
 for(const [id,delta] of [['radioPrev',-1],['radioNext',1]]){
  $(id).onclick=()=>{
   if(active&&!Number.isFinite(frequency(active)))return tuneRadio(delta);
   const stations=band(),ordered=delta<0?stations.reverse():stations;
   select(ordered.find(c=>delta*(frequency(c)-frequency(active))>0)||ordered[0]);
  };
 }
 const scale=document.querySelector('.fm-scale');
 scale.title='Tune to nearest FM station';
 scale.style.cursor='pointer';
 scale.onclick=e=>{
  const box=scale.getBoundingClientRect(),target=87.5+20.5*(e.clientX-box.left)/box.width;
  select(band().sort((a,b)=>Math.abs(frequency(a)-target)-Math.abs(frequency(b)-target))[0]);
 };
})();
