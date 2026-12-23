'use strict';
const $=id=>document.getElementById(id);
const snrt=id=>'https://snrt.player.easybroadcast.io/events/'+id;
const logoSvg=(text,bg,fg='#fff',accent='#fff')=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><text x="60" y="69" text-anchor="middle" dominant-baseline="middle" font-family="Segoe UI,Tahoma,sans-serif" font-size="'+(text.length>8?18:text.length>4?25:38)+'" font-weight="750" fill="'+fg+'">'+text+'</text></svg>'
);
const logoPath=(kind,id)=>'logos/'+kind+'/'+id+'.png';
const builtin=[
 {id:'aoula',name:'Al Aoula',logo:logoPath('tv','aoula'),rgb:'242,138,34',sources:[snrt('73_aloula_w1dqfwm'),'https://streaming.snrtlive.ma/live/slaalaoula/slaalaoula.m3u8','https://cdnamd-hls-globecast.akamaized.net/live/ramdisk/al_aoula_inter/hls_snrt/index.m3u8']},
 {id:'2m',name:'2M Maroc',logo:logoPath('tv','2m'),rgb:'194,72,133',sources:["https://viamotionhsi.netplus.ch/live/eds/2mmaroc/browser-HLS8/2mmaroc.m3u8"]},
 {id:'arryadia',name:'Arryadia',logo:logoPath('tv','arryadia'),rgb:'22,155,98',sources:[snrt('73_arryadia_k2tgcj0'),'https://streaming.snrtlive.ma/live/slaarryadia/slaarryadia.m3u8','https://cdn-globecast.akamaized.net/live/eds/arriadia/hls_snrt/index.m3u8']},
 {id:'athaqafia',name:'Athaqafia',logo:logoPath('tv','athaqafia'),logoBackup:'https://i.imgur.com/mrwFI2L.png',rgb:'117,82,168',sources:[snrt('73_arrabia_hthcj4p'),'https://cdn-globecast.akamaized.net/live/eds/arrabiaa/hls_snrt/index.m3u8']},
 {id:'maghribia',name:'Al Maghribia',logo:logoPath('tv','maghribia'),logoBackup:'https://i.imgur.com/7GaahYh.png',rgb:'7,140,136',sources:[snrt('73_almaghribia_83tz85q'),'https://cdn-globecast.akamaized.net/live/eds/al_maghribia_snrt/hls_snrt/index.m3u8']},
 {id:'assadissa',name:'Assadissa',logo:logoPath('tv','assadissa'),logoBackup:'https://i.imgur.com/un6qTGO.png',rgb:'50,160,90',sources:["https://snrt.player.easybroadcast.io/events/73_assadissa_7b7u5n1","https://cdn.live.easybroadcast.io/ts_corp/73_assadissa_7b7u5n1/playlist_dvr.m3u8"]},
 {id:'aflam',name:'Aflam TV (7)',logo:logoPath('tv','aflam'),logoBackup:'https://stream.moroccohelp.com/logos/tv/aflam-tv.png',rgb:'221,56,61',sources:[]},
 {id:'tamazight',name:'Tamazight',logo:logoPath('tv','tamazight'),logoBackup:'https://i.imgur.com/fm6S7we.png',rgb:'184,148,66',sources:[snrt('73_tamazight_tccybxt'),'https://cdnamd-hls-globecast.akamaized.net/live/ramdisk/tamazight_tv8_snrt/hls_snrt/index.m3u8']},
 {id:'laayoune',name:'Laayoune',logo:logoPath('tv','laayoune'),logoBackup:'https://i.ibb.co/GQmw3nx/laayoune.png',rgb:'217,108,37',sources:[snrt('73_laayoune_pgagr52'),'https://cdnamd-hls-globecast.akamaized.net/live/ramdisk/al_aoula_laayoune/hls_snrt/index.m3u8']},
 {id:'medi1',name:'Medi 1 TV Maghreb',logo:logoPath('tv','medi1tv'),rgb:'215,25,49',sources:["https://medi1tv.player.easybroadcast.io/events/83_medi1tv-maghreb_jnbspmg","https://cdn.live.easybroadcast.io/abr_corp/83_medi1tv-maghreb_jnbspmg/playlist.m3u8"]},
 {id:'2mmonde',name:'2M Monde',logo:logoPath('tv','2mmonde'),logoBackup:'https://raw.githubusercontent.com/t4r1k2-dev/minitv-logos/main/2mmonde.png',rgb:'194,72,133',sources:["https://d2qh3gh0k5vp3v.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-n6pess5lwbghr/2M_ES.m3u8","https://cdn-globecast.akamaized.net/live/eds/2m_monde/hls_video_ts_tuhawxpiemz257adfc/2m_monde.m3u8"]},
 {id:'medi1arabic',name:'Medi 1 TV Arabic',logo:logoPath('tv','medi1tv'),rgb:'215,25,49',sources:["https://medi1tv.player.easybroadcast.io/events/83_medi1tv-arabic_g90v4ec","https://streaming1.medi1tv.com/live/smil:medi1ar.smil/playlist.m3u8"]},
 {id:'medi1afrique',name:'Medi 1 TV Afrique',logo:logoPath('tv','medi1afrique'),logoBackup:'https://i.imgur.com/gHwCFb0.png',rgb:'215,25,49',sources:["https://medi1tv.player.easybroadcast.io/events/83_medi1tv-afrique_tm7tu45","https://streaming1.medi1tv.com/live/smil:medi1fr.smil/playlist.m3u8"]},
 {id:'chadatv',name:'Chada TV',logo:logoPath('tv','chadatv'),logoBackup:'https://i.imgur.com/inJyJBN.png',rgb:'192,45,60',sources:["https://chadatv.vedge.infomaniak.com/livecast/chadatv/playlist.m3u8"]},
 {id:'m24',name:'M24 TV',logo:logoPath('tv','m24'),logoBackup:'https://i.imgur.com/7uv5Feu.png',rgb:'76,131,190',sources:["https://www.m24tv.ma/live/smil:OutStream1.smil/chunklist.m3u8","https://63df3191463ce.streamlock.net/live/ngrp:Live2.stream_all/index.m3u8"]},
 {id:'telemaroc',name:'Tele Maroc',logo:logoPath('tv','telemaroc'),logoBackup:'https://upload.wikimedia.org/wikipedia/commons/8/8f/Logotelemaroc.jpeg',rgb:'181,54,72',sources:[]}
];
const radios=[
 {id:"mohammed-6",kind:'radio',name:"Radio Mohammed VI du Saint Coran - 98.6 FM",group:"Holy Quran",logo:logoPath('radio',"mohammed-6"),rgb:"176,131,38",sources:["https://cdn.live.easybroadcast.io/live/radio_med_VI/chunks.m3u8"]},
 {id:"medi1-radio-876",kind:'radio',name:"Medi 1 Radio - 87.6 FM",group:"Medi 1",logo:logoPath('radio',"medi1-radio-876"),rgb:"210,37,53",sources:["https://streaming1.medi1tv.com/radio/radio_mag.stream_aac/chunklist_w1614112007.m3u8"]},
 {id:"med-radio",kind:'radio',name:"Med Radio - 88.2 FM",group:"Moroccan FM",logo:logoPath('radio',"med-radio"),rgb:"70,118,190",sources:["https://medradio.ice.infomaniak.ch/medradio-128.mp3"]},
 {id:"u-radio",kind:'radio',name:"U Radio - 88.7 FM",group:"Moroccan FM",logo:logoPath('radio',"u-radio"),rgb:"31,145,112",sources:["https://uradio-aac.ice.infomaniak.ch/uradio.aac"]},
 {id:"snrt-chaine-inter",kind:'radio',name:"SNRT Chaîne Inter - 89.0 FM",group:"Moroccan FM",logo:logoPath('radio',"snrt-chaine-inter"),rgb:"184,70,112",sources:["https://cdn.live.easybroadcast.io/live/radio_inter/chunks.m3u8"]},
 {id:"radio-mars",kind:'radio',name:"Radio Mars - 91.2 FM",group:"Moroccan FM",logo:logoPath('radio',"radio-mars"),rgb:"70,118,190",sources:["https://radiomars.ice.infomaniak.ch/radiomars-128.mp3"]},
 {id:"atlantic-925",kind:'radio',name:"Atlantic Radio - 92.5 FM",group:"Moroccan FM",logo:logoPath('radio',"atlantic-925"),rgb:"31,145,112",sources:["https://atlantic-sonic.nindohost.net:9300/stream/1/"]},
 {id:"radio-2m",kind:'radio',name:"Radio 2M - 93.1 FM",group:"Moroccan FM",logo:logoPath('radio',"radio-2m"),rgb:"184,70,112",sources:["https://stream-175.zeno.fm/nefhp3q9fc9uv"]},
 {id:"radio-plus",kind:'radio',name:"Radio Plus - 94.0 FM",group:"Moroccan FM",logo:logoPath('radio',"radio-plus"),rgb:"70,118,190",sources:["https://stream.radio.co/s8cc7a5da4/listen"]},
 {id:"radio-amazighe",kind:'radio',name:"Radio Amazighe - 95.3 FM",group:"Moroccan FM",logo:logoPath('radio',"radio-amazighe"),rgb:"31,145,112",sources:["https://cdn.live.easybroadcast.io/live/radio_amazigh/chunks.m3u8"]},
 {id:"rim-radio",kind:'radio',name:"RIM RADIO - 102.4 FM",group:"Moroccan FM",logo:logoPath('radio',"rim-radio"),rgb:"184,70,112",sources:["https://streaming.rimradio.ma/live"]},
 {id:"mc-doualiya",kind:'radio',name:"MC Doualiya - 98.9 FM",group:"International radio",logo:logoPath('radio',"mc-doualiya"),rgb:"70,120,185",sources:["https://montecarlodoualiya128k.ice.infomaniak.ch/mc-doualiya.mp3"]},
 {id:"radio-tanger-med",kind:'radio',name:"Radio Tanger Med - 99.2 FM",group:"Moroccan FM",logo:logoPath('radio',"radio-tanger-med"),rgb:"31,145,112",sources:["https://radiotangermed-22.ice.infomaniak.ch/radiotangermed-22-128.mp3"]},
 {id:"medi1-radio-996",kind:'radio',name:"Medi 1 Radio - 99.6 FM",group:"Medi 1",logo:logoPath('radio',"medi1-radio-996"),rgb:"210,37,53",sources:["https://live.medi1.com/medi1#.mp3"]},
 {id:"medi1-classique",kind:'radio',name:"Medi 1 Classique - 99.6 FM",group:"Medi 1",logo:logoPath('radio',"medi1-classique"),rgb:"210,37,53",sources:["https://live.medi1.com/Classique"]},
 {id:"medi1-acoustic",kind:'radio',name:"Medi 1 Acoustic - 99.6 FM",group:"Medi 1",logo:logoPath('radio',"medi1-acoustic"),rgb:"210,37,53",sources:["https://live.medi1.com/Acoustic"]},
 {id:"medi1-nayda",kind:'radio',name:"Medi 1 Nayda - 99.6 FM",group:"Medi 1",logo:logoPath('radio',"medi1-nayda"),rgb:"210,37,53",sources:["https://live.medi1.com/Nayda"]},
 {id:"medi1-tarab",kind:'radio',name:"Medi 1 Tarab - 99.6 FM",group:"Medi 1",logo:logoPath('radio',"medi1-tarab"),rgb:"210,37,53",sources:["https://live.medi1.com/Tarab"]},
 {id:"medi1-andalouse",kind:'radio',name:"Medi 1 Andalouse - 99.6 FM",group:"Medi 1",logo:logoPath('radio',"medi1-andalouse"),rgb:"210,37,53",sources:["https://live.medi1.com/Andalouse"]},
 {id:"medi1-soufi",kind:'radio',name:"Medi 1 Soufi - 99.6 FM",group:"Medi 1",logo:logoPath('radio',"medi1-soufi"),rgb:"210,37,53",sources:["https://live.medi1.com/Soufi"]},
 {id:"medi1-francaise",kind:'radio',name:"Medi 1 Francaise - 99.6 FM",group:"Medi 1",logo:logoPath('radio',"medi1-francaise"),rgb:"210,37,53",sources:["https://live.medi1.com/Francaise"]},
 {id:"medi1-dj",kind:'radio',name:"Medi 1 Dj - 99.6 FM",group:"Medi 1",logo:logoPath('radio',"medi1-dj"),rgb:"210,37,53",sources:["https://live.medi1.com/Dj"]},
 {id:"medi1-hits",kind:'radio',name:"Medi 1 Hits - 99.6 FM",group:"Medi 1",logo:logoPath('radio',"medi1-hits"),rgb:"210,37,53",sources:["https://live.medi1.com/Hits"]},
 {id:"medi1-jazz",kind:'radio',name:"Medi 1 Jazz - 99.6 FM",group:"Medi 1",logo:logoPath('radio',"medi1-jazz"),rgb:"210,37,53",sources:["https://live.medi1.com/Jazz"]},
 {id:"medi1-latino",kind:'radio',name:"Medi 1 Latino - 99.6 FM",group:"Medi 1",logo:logoPath('radio',"medi1-latino"),rgb:"210,37,53",sources:["https://live.medi1.com/Latino"]},
 {id:"medi1-lounge",kind:'radio',name:"Medi 1 Lounge - 99.6 FM",group:"Medi 1",logo:logoPath('radio',"medi1-lounge"),rgb:"210,37,53",sources:["https://live.medi1.com/Lounge"]},
 {id:"hit-radio",kind:'radio',name:"Hit Radio - 100.3 FM",group:"Moroccan FM",logo:logoPath('radio',"hit-radio"),rgb:"70,118,190",sources:["https://hitradio-maroc.ice.infomaniak.ch/hitradio-maroc-128.mp3"]},
 {id:"chada-fm",kind:'radio',name:"Chada FM - 100.8 FM",group:"Moroccan FM",logo:logoPath('radio',"chada-fm"),rgb:"31,145,112",sources:["https://stream.bodkas.com/playlist?id=chadafmradio"]},
 {id:"bbc-arabic",kind:'radio',name:"BBC/ Sawa Radio - 101.5 FM",group:"International radio",logo:logoPath('radio',"bbc-arabic"),rgb:"70,120,185",sources:["https://stream.live.vc.bbcmedia.co.uk/bbc_arabic_radio"]},
 {id:"radio-medina-fm",kind:'radio',name:"Radio Medina FM - 102.1 FM",group:"Moroccan FM",logo:logoPath('radio',"radio-medina-fm"),rgb:"70,118,190",sources:["https://medinafm.ice.infomaniak.ch/medinafm-64.mp3"]},
 {id:"mfm-1029",kind:'radio',name:"MFM Radio - 102.9 FM",group:"Moroccan FM",logo:logoPath('radio',"mfm-1029"),rgb:"31,145,112",sources:["https://a5.asurahosting.com:7980/radio.mp3"]},
 {id:"snrt-casablanca",kind:'radio',name:"SNRT Casablanca Régionale - 103.1 FM",group:"Moroccan FM",logo:logoPath('radio',"snrt-casablanca"),rgb:"184,70,112",sources:["https://cdn.live.easybroadcast.io/live/radio_casablanca/chunks.m3u8"]},
 {id:"radio-aswat",kind:'radio',name:"Radio Aswat - 104.3 FM",group:"Moroccan FM",logo:logoPath('radio',"radio-aswat"),rgb:"70,118,190",sources:["https://aswat.ice.infomaniak.ch/aswat-high.mp3"]},
 {id:"mfm-1049",kind:'radio',name:"MFM Radio - 104.9 FM",group:"Moroccan FM",logo:logoPath('radio',"mfm-1049"),rgb:"31,145,112",sources:["https://a5.asurahosting.com:7980/radio.mp3"]},
 {id:"cap-radio",kind:'radio',name:"Cap Radio - 105.7 FM",group:"Moroccan FM",logo:logoPath('radio',"cap-radio"),rgb:"184,70,112",sources:["https://listen.radioking.com/radio/710810/stream/776360"]},
 {id:"atlantic-1064",kind:'radio',name:"Atlantic Radio - 106.4 FM",group:"Moroccan FM",logo:logoPath('radio',"atlantic-1064"),rgb:"70,118,190",sources:["https://atlantic-sonic.nindohost.net:9300/stream"]},
 {id:"adwaa-fm",kind:'radio',name:"Adwaa FM - 106.7 FM",group:"Moroccan FM",logo:logoPath('radio',"adwaa-fm"),rgb:"31,145,112",sources:["https://stream-156.zeno.fm/5bxh2nh0x1zuv"]},
 {id:"rap-lbeldi-maroc",kind:'radio',name:"Rap Lbeldi Maroc",group:"Music and variety",logo:logoPath('radio',"rap-lbeldi-maroc"),rgb:"184,70,112",sources:["https://stream.zeno.fm/ivdufrl7q0quv.m3u"]},
 {id:"yabiladi-chaabi",kind:'radio',name:"Yabiladi Chaabi Maroc",group:"Music and variety",logo:logoPath('radio',"yabiladi-chaabi"),rgb:"70,118,190",sources:["https://radio.yabiladi.com:8102/;stream.mp3"]},
 {id:"fayroz",kind:'radio',name:"Fayroz",group:"Music and variety",logo:logoPath('radio',"fayroz"),rgb:"31,145,112",sources:["https://stream.zeno.fm/zv3e5wykprhvv.mp3"]},
 {id:"radio-coran",kind:'radio',name:"Radio Coran",group:"Holy Quran",logo:logoPath('radio',"radio-coran"),rgb:"176,131,38",sources:["https://virmach1.hajjam.net:8005/stream/1/"]},
 {id:"saad-al-ghamdi",kind:'radio',name:"Saad Al-Ghamdi",group:"Holy Quran",logo:logoPath('radio',"saad-al-ghamdi"),rgb:"176,131,38",sources:["https://backup.qurango.net/radio/saad_alghamdi"]}
];
const key='pebbly-tv-channels-v1';
const {validURL,normalize,parseM3U}=TVData;
let custom=[];try{custom=normalize(JSON.parse(localStorage.getItem(key)||'[]'))}catch{}
let mode='tnt',active=null,hls=null,timeout=null,generation=0,sourceIndex=0,streamState='idle',osdTimer=null,streamRate=0;
const video=$('video'),plainAudio=$('audio'),analysisAudio=$('audioAnalysis'),iframe=$('frame'),screen=$('screen');
let audio=plainAudio,radioContext=null,radioAnalyser=null,radioBins=null,radioRAF=0,radioLast=0,radioMuted=false,radioVol=1;
video.autoplay=true;plainAudio.autoplay=true;analysisAudio.autoplay=true;
const radioThemes=['cyan','vfd','green','white'];
let currentRadioTheme='cyan',spectrumColor='#10383e',spectrumGrid='#17485115',radioWeather=null,lastWeatherRequest=0,listeningId=null,listeningMs=0,listeningSince=null;
function updateListening(){
 const elapsed=Math.floor((listeningMs+(listeningSince===null?0:performance.now()-listeningSince))/1000);
 readout('lcdElapsed',[Math.floor(elapsed/3600),Math.floor(elapsed/60)%60,elapsed%60].map(n=>String(n).padStart(2,'0')).join(':'));
}
function listeningState(playing){
 if(playing&&listeningSince===null)listeningSince=performance.now();
 if(!playing&&listeningSince!==null){listeningMs+=performance.now()-listeningSince;listeningSince=null}
 updateListening();
}
function applyRadioTheme(theme,save=true){
 currentRadioTheme=radioThemes.includes(theme)?theme:'cyan';
 $('radioDisplay').dataset.theme=currentRadioTheme;$('radioTheme').value=currentRadioTheme;
 const style=getComputedStyle($('radioDisplay'));spectrumColor=style.getPropertyValue('--lcd-spectrum').trim()||'#10383e';spectrumGrid=style.getPropertyValue('--lcd-grid').trim()||'#17485115';
 if(save)try{localStorage.setItem('pebbly-radio-theme-v7',currentRadioTheme)}catch{}
 if(!radioRAF)paintSpectrum(false);
}
function showRadioWeather(){
 const w=radioWeather,valid=w&&Number.isFinite(w.temp)&&Number.isFinite(w.fetched)&&Date.now()/1000-w.fetched<3600&&Date.now()/1000-w.fetched>=-60;
 const code=valid?w.code:-1,clear=code===0,partly=code===1||code===2,rain=code>=51&&code<=67||code>=80&&code<=82,snow=code>=71&&code<=77||code>=85&&code<=86,storm=code>=95,fog=code===45||code===48;
 const sunny='M12 8a4 4 0 1 0 0 8 4 4 0 1 0 0-8M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2',moon='M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z',cloud='M5 16h14a4 4 0 0 0 0-8h-1a6 6 0 0 0-11-1A4.7 4.7 0 0 0 5 16Z';
 const condition=!valid?'Weather unavailable':clear?(w.day?'Clear':'Clear night'):partly?'Partly cloudy':storm?'Thunderstorm':rain?'Rain':snow?'Snow':fog?'Fog':'Cloudy';
 readout('lcdTemp',valid?Math.round(w.temp)+'°C':'—°');$('lcdWeatherText').textContent=condition;
 $('lcdWeather').title=valid?(w.city?String(w.city)+' · ':'')+condition:'Weather unavailable in Pebbly';
 $('lcdWeatherIcon').setAttribute('d',!valid?cloud:clear?(w.day?sunny:moon):partly?cloud+'M14 2v3m5-1-2 2m5 3h-3':rain?cloud+'M8 19l-1 2m6-2-1 2m6-2-1 2':storm?cloud+'M13 16l-4 4h4l-2 3':snow?cloud+'M8 20h.1m4 0h.1m4 0h.1':fog?cloud+'M4 19h16M7 22h10':cloud);
}
function requestRadioWeather(){if(Date.now()-lastWeatherRequest<60000)return;lastWeatherRequest=Date.now();window.chrome?.webview?.postMessage('radio-weather')}
const digitMap={'0':'abcdef','1':'bc','2':'abdeg','3':'abcdg','4':'bcfg','5':'acdfg','6':'acdefg','7':'abc','8':'abcdefg','9':'abcdfg','-':'g'};
// Upright 52 × 96 LCD cells. Adjacent bevels leave a continuous insulating gap.
const digitShapes={
 a:'3,2 49,2 41,10 11,10',
 b:'50,3 50,42 46,47 42,43 42,11',
 c:'46,49 50,54 50,93 42,85 42,53',
 d:'3,94 11,86 41,86 49,94',
 e:'2,54 6,49 10,53 10,85 2,93',
 f:'2,3 10,11 10,43 6,47 2,42',
 g:'7,48 11,44 41,44 45,48 41,52 11,52'
};
const lcdNS='http://www.w3.org/2000/svg';
function lcdNode(tag,attrs){
 const el=document.createElementNS(lcdNS,tag);
 for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);
 return el;
}
function glyph(cell,c){
 if(c==='.'||c===':'){
  for(const y of c==='.'?[84]:[26,60])
   cell.append(lcdNode('rect',{x:2,y,width:10,height:10,rx:1.6,class:'seg-on'}));
 }else if(c==='°'){
  cell.append(lcdNode('path',{d:'M2 2H30V30H2Z M9 9V23H23V9Z','fill-rule':'evenodd',class:'seg-on'}));
 }else{
  for(const [key,points] of Object.entries(digitShapes)){
   const on=(c==='C'?'adef':digitMap[c]||'').includes(key);
   cell.append(lcdNode('polygon',{points,class:on?'seg-on':'seg-ghost'}));
  }
 }
}
function showDigits(value,stationName=false){
 const root=$('radioDigits');root.replaceChildren();root.setAttribute('aria-label',value);
 if(stationName){const t=document.createElement('span');t.className='lcd-name-display';t.textContent=value;t.dir='auto';root.append(t);return}
 for(const c of value){
  const svg=lcdNode('svg',{viewBox:c==='.'?'0 0 14 96':'0 0 52 96','aria-hidden':'true',preserveAspectRatio:'xMidYMid meet'});
  if(c==='.')svg.classList.add('digit-dot');
  glyph(svg,c);root.append(svg);
 }
}
// Keep the underlying string for accessibility, the desk clock and other skins.
function readout(id,value){
 const root=$(id);
 if(root.dataset.readout===value)return;
 root.dataset.readout=value;
 const label=document.createElement('span');label.textContent=value;
 const svg=lcdNode('svg',{'aria-hidden':'true',class:'mini-lcd'});
 let x=0;
 for(const c of value.replace('—','-')){
  const cell=lcdNode('g',{transform:'translate('+x+' 0)'});
  glyph(cell,c);svg.append(cell);x+=c===':'?22:c==='°'?40:60;
 }
 svg.setAttribute('viewBox','0 0 '+(x-8)+' 96');
 root.replaceChildren(label,svg);
}
const fmPosition=mhz=>(Math.round(mhz*10)-875)/205*100+'%';
function radioStation(ch,url){
 const frequency=ch?.name.match(/^(.*?)\s+-\s+([0-9.]+\s*FM)$/i), f=frequency?parseFloat(frequency[2]):NaN;
 const name=frequency?frequency[1]:(ch?.name||'Choose a station'),logo=$('radioLogo');
 const id=ch?.id||null;if(id!==listeningId){listeningState(false);listeningId=id;listeningMs=0;updateListening()}
 $('radioDisplay').dataset.stationType=ch&&!frequency?'online':'fm';
 logo.hidden=!ch;
 if(ch){logo.onerror=()=>{logo.onerror=null;logo.src=fallbackLogo(ch.name)};logo.src=ch.logo||fallbackLogo(ch.name);logo.alt=ch.name}
 $('radioName').textContent=name;$('radioGroup').textContent=ch?.group||'Internet radio';
 $('radioFrequency').textContent=frequency?frequency[2]:'—';
 $('radioBand').textContent=ch&&!frequency?'NET':'FM';$('radioUnit').textContent=ch&&!frequency?'':'MHz';
 showDigits(frequency?f.toFixed(1):ch?name:'--.-',!!ch&&!frequency);
 readout('radioPreset',ch?String(radios.indexOf(ch)+1).padStart(2,'0'):'--');$('lcdMode').textContent=ch&&!frequency?'NET':'FM';
 $('fmNeedle').style.display=f>=87.5&&f<=108?'block':'none';$('fmNeedle').style.left=Number.isFinite(f)?fmPosition(f):'0';
 $('radioNow').textContent=ch?name:'Select a station to listen';
 $('radioDetail').textContent=ch?'Internet radio · '+(ch.group||'Live audio'):'Live internet broadcast';
 $('radioFormat').textContent=url?(/\.m3u8(?:[?#]|$)/i.test(url)?'HLS':/\.aac(?:[?#]|$)/i.test(url)?'AAC':/\.mp3(?:[?#]|$)/i.test(url)?'MP3':'Internet audio'):'—';
 $('radioBitrate').textContent='—';updateRadioMetadata();
}
function updateRadioMetadata(){
 if(mode!=='radio')return;
 const now=new Date(),clock=now.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});
 $('radioClock').textContent=clock;readout('lcdTime',clock);$('lcdDate').textContent=now.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'});updateListening();showRadioWeather();requestRadioWeather();
 let buffer=null;
 if(active&&audio.readyState>=2){for(let i=0;i<audio.buffered.length;i++)if(audio.buffered.start(i)<=audio.currentTime&&audio.buffered.end(i)>=audio.currentTime){buffer=Math.max(0,audio.buffered.end(i)-audio.currentTime);break}}
 $('radioBuffer').textContent=buffer===null?'—':buffer.toFixed(1)+' s';
 const n=buffer===null?0:Math.min(6,Math.ceil(buffer/10*6));
 [...$('radioSignal').children].forEach((bar,i)=>bar.classList.toggle('lit',i<n));
 const level=hls&&hls.currentLevel>=0?hls.levels?.[hls.currentLevel]:null;
 const rate=level?.bitrate||0;$('radioBitrate').textContent=rate>0?Math.round(rate/1000)+' kbps':'—';
}
function enableRadioAnalysis(){
 if(!radioContext){
  try{
   const C=window.AudioContext||window.webkitAudioContext;if(!C)return false;
   radioContext=new C();radioAnalyser=radioContext.createAnalyser();radioAnalyser.fftSize=4096;radioAnalyser.smoothingTimeConstant=.55;radioAnalyser.minDecibels=-88;radioAnalyser.maxDecibels=-12;
   radioContext.createMediaElementSource(analysisAudio).connect(radioAnalyser);radioAnalyser.connect(radioContext.destination);
   radioBins=new Float32Array(radioAnalyser.frequencyBinCount);
  }catch{if(radioContext)radioContext.close().catch(()=>{});radioContext=null;radioAnalyser=null;return false}
 }
 if(radioContext.state==='suspended')radioContext.resume().catch(()=>{});
 return !!radioAnalyser;
}
const spectrumPeaks=new Float32Array(96),levels=new Float32Array(96),holds=new Float64Array(96);
let spectrumTime=0;
function paintSpectrum(live=false){
 const c=$('radioWave'),ctx=c.getContext('2d'),w=c.width,h=c.height;
 const d=Math.min(3,devicePixelRatio||1),cols=Math.min(96,Math.max(24,Math.floor(w/(7*d))));
 const t=performance.now(),dt=Math.min(.1,(t-spectrumTime)/1000);spectrumTime=t;
 ctx.clearRect(0,0,w,h);
 if(live)radioAnalyser.getFloatFrequencyData(radioBins);
 else {levels.fill(0);spectrumPeaks.fill(0);holds.fill(0)}
 const bin=live?radioContext.sampleRate/radioAnalyser.fftSize:1;
 const high=live?Math.min(14000,radioContext.sampleRate/2):14000;
 // Reserve the top for floating peak caps and align every LED to device pixels.
 const gap=Math.max(1,Math.round(d)),top=3*gap;
 const rows=Math.max(1,Math.min(36,Math.floor((h-top)/Math.max(gap+1,4*d))));
 const pitch=(h-top)/rows;
 ctx.fillStyle=spectrumGrid;
 for(let i=1;i<4;i++)ctx.fillRect(0,Math.round(h*i/4),w,gap);
 // Fractional bin overlap keeps narrow bass bands from sharing identical peaks.
 for(let i=0;i<cols;i++){
  const x=Math.round(i*(w+gap)/cols),width=Math.max(1,Math.round((i+1)*(w+gap)/cols)-x-gap);
  if(live){
   const lo=55*(high/55)**(i/cols)/bin,hi=55*(high/55)**((i+1)/cols)/bin;
   let energy=0;
   for(let j=Math.floor(lo);j<Math.ceil(hi)&&j<radioBins.length;j++){
    const weight=Math.min(j+1,hi)-Math.max(j,lo);
    energy+=weight*10**(radioBins[j]/10);
   }
   const db=10*Math.log10(energy/(hi-lo)+1e-12);
   const target=Math.max(0,Math.min(1,(db+86+9*i/cols)/72));
   levels[i]+=(target-levels[i])*(1-Math.exp(-dt*(target>levels[i]?36:8)));
   if(levels[i]>=spectrumPeaks[i]){spectrumPeaks[i]=levels[i];holds[i]=t+180}
   else if(t>holds[i])spectrumPeaks[i]=Math.max(levels[i],spectrumPeaks[i]-dt*.62);
  }
  const n=Math.round(levels[i]*rows);
  ctx.fillStyle=spectrumColor;
  for(let j=0;j<rows;j++){
   ctx.globalAlpha=j<n?.95-j/rows*.18:.055;
   const y=h-Math.round((j+1)*pitch);
   ctx.fillRect(x,y,width,Math.max(1,h-Math.round(j*pitch)-y-gap));
  }
  if(spectrumPeaks[i]>.035){
   ctx.globalAlpha=.94;ctx.fillRect(x,h-Math.round(Math.ceil(spectrumPeaks[i]*rows)*pitch)-gap*2,width,gap);
  }
 }
 ctx.globalAlpha=1;
}
function stopSpectrum(){if(radioRAF)cancelAnimationFrame(radioRAF);radioRAF=0;paintSpectrum(false)}
function startSpectrum(){
 stopSpectrum();if(audio!==analysisAudio||!radioAnalyser){$('radioSpectrumState').textContent='Analysis unavailable';return}
 $('radioSpectrumState').textContent='Live FFT';
 function tick(ts){if(mode!=='radio'||audio.paused||audio!==analysisAudio||document.hidden){radioRAF=0;return}radioRAF=requestAnimationFrame(tick);if(ts-radioLast<33)return;radioLast=ts;paintSpectrum(radioContext.state==='running')}
 radioRAF=requestAnimationFrame(tick)
}
function applyRadioVolume(){for(const el of [plainAudio,analysisAudio]){el.volume=radioVol;el.muted=radioMuted} $('radioVolume').value=radioVol;$('radioVolume').style.setProperty('--volume',Math.round(radioVol*100)+'%');$('radioVolumeText').textContent=radioMuted?'Muted':Math.round(radioVol*100)+'%';$('radioMute').setAttribute('aria-pressed',String(radioMuted));$('radioMute').title=radioMuted?'Unmute':'Mute'}

function radioUI(state){
 const playing=state==='playing';listeningState(playing);
 $('radioStage').classList.toggle('is-playing',playing);
 if(playing)startSpectrum();else{stopSpectrum();$('radioSpectrumState').textContent=state==='loading'?'Connecting':state==='paused'?'Paused':state==='error'?'Unavailable':'Standby'}
 $('radioState').textContent=({playing:'ON AIR',paused:'Paused',loading:'Connecting…',error:'Stream unavailable',idle:'Standby'})[state];
 $('radioPlayIcon').setAttribute('d',playing?'M7 5h4v14H7zM13 5h4v14h-4z':'M8 5v14l11-7z');
 $('radioPlay').setAttribute('aria-label',playing?'Pause':'Play');
}
function channelNumber(ch){return ch?String(list().indexOf(ch)+1).padStart(4,'0'):'—'}
function updateReceiver(){
 const name=active?.name||(mode==='radio'?'Live Radio':'Live TV');
 const source=mode.toUpperCase(),number=active?channelNumber(active):'----';
 const now=new Date(),clock=now.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',hour12:false});
 const date=now.toLocaleDateString('en-GB',{day:'2-digit',month:'2-digit',year:'numeric'});
 const day=now.toLocaleDateString('en-GB',{weekday:'long'});
 const state={idle:'Standby',loading:'Connecting',playing:'On air',paused:'Paused',error:'Unavailable',embedded:'Official player'}[streamState]||'Standby';
 const visibleVideo=mode!=='radio'&&['playing','paused'].includes(streamState)&&video.videoWidth>0;
 const dims=visibleVideo?video.videoWidth+' × '+video.videoHeight:'—';
 const rate=streamState==='playing'&&streamRate>0?(streamRate/1e6).toFixed(1)+' Mbps':'—';
 const level=hls&&hls.currentLevel>=0?hls.levels?.[hls.currentLevel]:null;
 const vc=visibleVideo?(level?.videoCodec||''):'';const ac=active&&streamState==='playing'?(level?.audioCodec||''):'';
 const codec=vc.startsWith('avc')?'H.264':/^(hev|hvc)/.test(vc)?'HEVC':vc.startsWith('av01')?'AV1':vc?'VIDEO':'VIDEO';
 const audioCodec=ac.startsWith('mp4a')?'AAC':ac.startsWith('ac-3')?'AC3':ac.startsWith('ec-3')?'EAC3':'AUDIO';
 let percent=null;
 if(visibleVideo&&typeof video.getVideoPlaybackQuality==='function'){
  const q=video.getVideoPlaybackQuality();
  if(q.totalVideoFrames>0)percent=Math.max(0,Math.min(100,Math.round(100*(q.totalVideoFrames-q.droppedVideoFrames)/q.totalVideoFrames)));
 }
 let buffer=null;
 if(visibleVideo&&video.buffered.length){for(let i=0;i<video.buffered.length;i++){if(video.buffered.start(i)<=video.currentTime&&video.buffered.end(i)>=video.currentTime){buffer=Math.max(0,video.buffered.end(i)-video.currentTime);break}}}
 const signal=buffer===null?null:Math.round(Math.min(1,buffer/10)*100);
 const detail=active?(streamState==='error'?($('status').textContent||'Stream unavailable'):streamState==='embedded'?'Official player · EPG unavailable':mode==='radio'?'Live radio · '+state:'Live broadcast · '+state):'Select a channel';
 for(const p of ['info','osd']){
  const fields={Number:number,Name:name,Source:source,Clock:clock,Date:date,Day:day,Detail:detail,State:state,Quality:visibleVideo?'Digital video':'—',Res:dims,Rate:rate,NowTime:'--:--',Hd:visibleVideo&&video.videoHeight>=1080?'FHD':'HD',Codec:codec,Audio:audioCodec,Signal:signal===null?(streamState==='embedded'?'IP':'—'):signal+'%',Percent:percent===null?'—':percent+'%'};
  for(const [suffix,value] of Object.entries(fields))$(p+suffix).textContent=value;
  $(p+'Hd').classList.toggle('available',visibleVideo&&video.videoHeight>=720);
  $(p+'Codec').classList.toggle('available',!!vc);$(p+'Audio').classList.toggle('available',!!ac);
  $(p+'SignalBar').style.width=signal===null?'0%':signal+'%';$(p+'SignalBar').parentElement.title='Internet playback buffer: 100% means at least 10 seconds buffered. RF signal is unavailable.';
  $(p+'QualityBar').style.width=(percent??0)+'%';$(p+'QualityBar').parentElement.title='Percentage of decoded video frames not dropped; not RF signal quality';
 }
 $('receiverInfo').dataset.state=streamState;$('topOsd').dataset.state=streamState;
}
function showOsd(){screen.classList.add('osd-visible');clearTimeout(osdTimer);osdTimer=setTimeout(()=>screen.classList.remove('osd-visible'),4000)}
function setStreamState(state){streamState=state;updateReceiver();if(document.body.classList.contains('is-fullscreen')||document.fullscreenElement)showOsd()}
function say(value){$('status').textContent=value||'';updateReceiver()}
function save(){try{localStorage.setItem(key,JSON.stringify(custom));return true}catch{say('Could not save channel list');return false}}
function setAccent(ch){
 document.documentElement.style.setProperty('--accent',ch?.rgb||'110,155,255');
 if(ch?.logo)document.documentElement.style.setProperty('--ambient','url("'+ch.logo.replace(/"/g,'%22')+'")');
 else document.documentElement.style.removeProperty('--ambient')
}
function clear(){
 generation++;clearTimeout(timeout);streamRate=0;streamState='idle';iframe.onload=null;iframe.onerror=null;$('retry').textContent='Retry';$('emptyTitle').textContent=mode==='radio'?'Live radio':'Live TV';$('emptyHint').textContent=mode==='radio'?'Choose a station on the right':'Choose a channel on the right';for(const el of [plainAudio,analysisAudio]){el.onplaying=null;el.onerror=null;el.onpause=null;el.onwaiting=null;}video.onplaying=null;video.onerror=null;radioUI('idle');if(hls){hls.destroy();hls=null}
 for(const media of [video,plainAudio,analysisAudio]){media.pause();media.removeAttribute('src');media.load()}
 video.style.display='none';iframe.removeAttribute('src');iframe.style.display='none';$('radioStage').hidden=true;
 $('empty').hidden=false;$('noise').hidden=false;$('retry').hidden=true;$('stop').hidden=true;screen.classList.remove('playing');setAccent(null)
}
function ready(ch,token){
 if(token!==generation)return;if(ch.kind==='radio')radioUI('playing');clearTimeout(timeout);$('empty').hidden=true;$('noise').hidden=true;
 screen.classList.add('playing');setAccent(ch);say(ch.name);setStreamState('playing');$('retry').hidden=true
}
function play(ch,index=0,plainFallback=false){
 clear();active=ch;sourceIndex=index;render();setStreamState('loading');const token=generation,ordered=ch.sources.slice().sort((a,b)=>Number(/\/events\//.test(a))-Number(/\/events\//.test(b))),url=ordered[index];
 if(ch.kind==='radio'){radioStation(ch,url);$('radioStage').hidden=false;$('empty').hidden=true;$('noise').hidden=true;}
 if(!url){const message=ch.id==='aflam'?'TNT only — no verified online stream':ch.id==='telemaroc'?'No verified online stream':'Stream unavailable — all sources failed';say(ch.name+' — '+message);setStreamState('error');$('emptyTitle').textContent=ch.name;$('emptyHint').textContent=message;$('retry').hidden=!ch.sources.length;$('stop').hidden=false;if(ch.kind==='radio'){$('radioStage').hidden=false;$('empty').hidden=true;setAccent(ch);radioUI('error')}return}
 $('stop').hidden=false;say(ch.name+(index?' — Trying alternate stream '+(index+1):''));setAccent(ch);
 let failed=false;
 const fail=()=>{if(token!==generation||failed)return;failed=true;play(ch,index+1)};
 const u=new URL(url);
 if(ch.kind==='radio'){
  // Never attach Web Audio to the ordinary player: a CORS-restricted source could become silent.
  // The separate anonymous-CORS player can fail back to the untouched ordinary element.
  const analyse=!plainFallback&&enableRadioAnalysis();
  audio=analyse?analysisAudio:plainAudio;applyRadioVolume();radioUI('loading');
  const radioFail=()=>{if(token!==generation||failed)return;failed=true;if(analyse)play(ch,index,true);else play(ch,index+1)};
  audio.onplaying=()=>ready(ch,token);audio.onerror=radioFail;
  audio.onpause=()=>{if(token===generation)radioUI('paused')};
  audio.onwaiting=()=>{if(token===generation&&!audio.paused)radioUI('loading')};
  const start=()=>audio.play().catch(err=>{if(token!==generation)return;if(err.name==='NotAllowedError'){clearTimeout(timeout);radioUI('paused');setStreamState('paused')}else radioFail()});
  timeout=setTimeout(radioFail,analyse?12000:20000);
  if(/\.m3u8(?:[?#]|$)/i.test(url)&&window.Hls&&Hls.isSupported()){hls=new Hls({enableWorker:true,maxBufferLength:20});hls.on(Hls.Events.MANIFEST_PARSED,start);hls.on(Hls.Events.LEVEL_SWITCHED,updateRadioMetadata);hls.on(Hls.Events.ERROR,(_,data)=>{if(data.fatal)radioFail()});hls.loadSource(url);hls.attachMedia(audio)}
  else{audio.src=url;start()}
  return
 }
 if(['snrt.player.easybroadcast.io','medi1tv.player.easybroadcast.io'].includes(u.hostname)&&u.pathname.startsWith('/events/')){
  $('empty').hidden=true;iframe.style.display='block';
  say(ch.name+' — Official player');
  iframe.onerror=fail;
  iframe.onload=()=>{if(token===generation){clearTimeout(timeout);screen.classList.add('playing');say(ch.name+' — Official player');setStreamState('embedded')}};
  timeout=setTimeout(fail,18000);
  const embed=new URL(url);embed.searchParams.set('autoplay','1');iframe.src=embed.href;
  if(ch.sources.length>1){$('retry').textContent='Next source';$('retry').hidden=false}
  return
 }
 video.style.display='block';video.onplaying=()=>ready(ch,token);video.onerror=fail;
 const start=()=>video.play().catch(err=>{if(token!==generation)return;if(err.name==='NotAllowedError'){say(ch.name+' — Autoplay restricted');setStreamState('paused');return}fail()});
 timeout=setTimeout(fail,20000);
 if(/\.m3u8(?:[?#]|$)/i.test(url)&&window.Hls&&Hls.isSupported()){hls=new Hls({enableWorker:true,maxBufferLength:20});hls.on(Hls.Events.MANIFEST_PARSED,start);hls.on(Hls.Events.LEVEL_SWITCHED,(_,data)=>{if(token===generation){streamRate=hls?.levels?.[data.level]?.bitrate||0;updateReceiver()}});hls.on(Hls.Events.ERROR,(_,data)=>{if(data.fatal)fail()});hls.loadSource(url);hls.attachMedia(video)}
 else{video.src=url;start()}
}
function list(){return mode==='tnt'?builtin:mode==='radio'?radios:custom}
function fallbackLogo(name){return logoSvg((name||'TV').slice(0,5),'#30343d','#fff','#8bb8ff')}
function render(){
 const root=$('channels'),scroll=root.scrollTop;root.replaceChildren();
 const query=$('search').value.trim().toLocaleLowerCase();
 for(const ch of list().filter(item=>!query||item.name.toLocaleLowerCase().includes(query)||String(item.group||'').toLocaleLowerCase().includes(query))){
  const wrap=document.createElement('div');wrap.className='channel-wrap'+(mode==='iptv'?' removable':'');
  const row=document.createElement('button');row.className='channel'+(active===ch?' selected':'');row.type='button';row.title=ch.name;row.setAttribute('aria-label',ch.name);row.setAttribute('aria-pressed',String(active===ch));
  const logo=document.createElement('img');logo.className='logo';logo.src=ch.logo||fallbackLogo(ch.name);logo.alt='';logo.loading='lazy';logo.onerror=()=>{if(ch.logoBackup&&logo.src!==ch.logoBackup){logo.src=ch.logoBackup;return}logo.onerror=null;logo.src=fallbackLogo(ch.name)};
  const copy=document.createElement('span');copy.className='channel-copy';
  const name=document.createElement('span');name.className='name';
  const meta=document.createElement('span');meta.className='meta';
  const frequency=ch.name.match(/^(.*?)\s+-\s+([0-9.]+\s*FM)$/i);
  name.textContent=frequency?frequency[1]:ch.name;
  meta.textContent=frequency?frequency[2]:(ch.group||(mode==='iptv'?'IPTV':'TNT'));
  const number=document.createElement('span');number.className='channel-num';number.textContent=String(list().indexOf(ch)+1).padStart(2,'0');copy.append(name,meta);row.append(number,logo,copy);row.onclick=()=>play(ch);wrap.append(row);
  if(mode==='iptv'){
   const remove=document.createElement('button');remove.className='remove';remove.type='button';remove.textContent='×';remove.title='Remove';remove.setAttribute('aria-label','Remove '+ch.name);
   remove.onclick=()=>{if(active===ch){clear();active=null}custom=custom.filter(c=>c!==ch);save();render()};wrap.append(remove)
  }
  root.append(wrap)
 }
 root.scrollTop=scroll;$('channelCount').textContent=root.children.length;updateReceiver();
}
function setMode(value){
 if(value===mode)return;if(mode==='sleep')window.stopDream();clear();active=null;mode=value;document.body.dataset.mode=value;
 for(const id of ['tnt','radio','iptv','sleep']){$(id).classList.toggle('active',id===value);$(id).setAttribute('aria-pressed',String(id===value))}
 $('editor').hidden=value!=='iptv';$('search').value='';$('emptyTitle').textContent=value==='radio'?'Live radio':'Live TV';$('emptyHint').textContent=value==='radio'?'Choose a station on the right':'Choose a channel on the right';say('');render();$('channels').scrollTop=0;
 if(value==='sleep'){$('noise').hidden=true;return}
 if(value==='radio'){applyRadioTheme(currentRadioTheme,false);radioStation(null);$('radioStage').hidden=false;$('empty').hidden=true;$('noise').hidden=true;radioUI('idle')}
}
$('search').addEventListener('input',()=>{render();$('channels').scrollTop=0});

function tuneRadio(delta){
 if(mode!=='radio')return;const i=radios.indexOf(active),next=radios[(i<0?(delta>0?0:radios.length-1):(i+delta+radios.length)%radios.length)];
 play(next);$('channels').querySelector('.selected')?.scrollIntoView({block:'nearest'});
}
for(const id of ['radioPrev','radioPrevious'])$(id).onclick=()=>tuneRadio(-1);
for(const id of ['radioNext','radioForward'])$(id).onclick=()=>tuneRadio(1);
$('radioPlay').onclick=()=>{if(!active||active.kind!=='radio'){tuneRadio(1);return}if($('radioState').textContent==='Stream unavailable'){play(active);return}if(audio.paused){if(audio===analysisAudio)enableRadioAnalysis();audio.play().catch(()=>{radioUI('error');$('retry').hidden=false})}else{clearTimeout(timeout);audio.pause();radioUI('paused')}};
$('radioVolume').addEventListener('input',()=>{radioVol=Number($('radioVolume').value);radioMuted=false;applyRadioVolume()});
$('radioMute').onclick=()=>{radioMuted=!radioMuted;applyRadioVolume()};
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopSpectrum();else if(mode==='radio'&&!audio.paused)startSpectrum()});

$('tnt').onclick=()=>setMode('tnt');$('radio').onclick=()=>setMode('radio');$('iptv').onclick=()=>setMode('iptv');
$('stop').onclick=()=>{clear();active=null;say('');render()};$('retry').onclick=()=>{if(active)play(active,$('retry').textContent==='Next source'?(sourceIndex+1)%active.sources.length:0)};
const hostCommand=command=>window.chrome?.webview?.postMessage(command);
$('closeWindow').onclick=()=>hostCommand('close');
$('sizeWindow').onclick=()=>hostCommand('toggle-size');
$('windowDrag').addEventListener('mousedown',e=>{if(e.button===0&&!e.target.closest('button'))hostCommand('drag')});
$('resizeGrip').addEventListener('mousedown',e=>{if(e.button===0){e.preventDefault();hostCommand('resize-bottom-right')}});
$('osdHotspot').addEventListener('pointerenter',showOsd);
function applyFullscreen(value){
 document.body.classList.toggle('is-fullscreen',value);
 $('screenFull').title=value?'Exit full screen':'Full screen';
 $('screenFull').setAttribute('aria-label',$('screenFull').title);
 $('fullIcon').setAttribute('d',value?'M3 9h6V3m12 6h-6V3M9 21v-6H3m12 6v-6h6':'M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6');
 if(value)showOsd();
}
$('screenFull').onclick=async()=>{
 if(window.chrome?.webview){hostCommand('toggle-fullscreen');return}
 try{if(document.fullscreenElement)await document.exitFullscreen();else await screen.requestFullscreen()}catch{}
};
window.chrome?.webview?.addEventListener?.('message',e=>{if(e.data==='fullscreen-on')applyFullscreen(true);if(e.data==='fullscreen-off')applyFullscreen(false);if(e.data&&typeof e.data==='object'&&e.data.kind==='radio-weather'){radioWeather=e.data.weather;showRadioWeather()}});
document.addEventListener('fullscreenchange',()=>{if(!window.chrome?.webview)applyFullscreen(!!document.fullscreenElement)});
screen.addEventListener('pointermove',()=>{if(document.body.classList.contains('is-fullscreen')||document.fullscreenElement)showOsd()});
screen.addEventListener('pointerdown',()=>{if(document.body.classList.contains('is-fullscreen')||document.fullscreenElement)showOsd()});
video.addEventListener('resize',updateReceiver);
video.addEventListener('loadedmetadata',updateReceiver);
video.addEventListener('pause',()=>{if(active&&mode!=='radio'&&streamState==='playing')setStreamState('paused')});
for(const el of [plainAudio,analysisAudio])el.addEventListener('pause',()=>{if(el===audio&&active&&mode==='radio'&&streamState==='playing')setStreamState('paused')});
setInterval(()=>{if(!document.hidden){updateReceiver();updateRadioMetadata()}},2000);
$('editor').onsubmit=e=>{e.preventDefault();const name=e.target.elements.name.value.trim(),url=e.target.elements.url.value.trim();if(!name||!validURL(url)){say('Invalid stream URL');return}custom.push({id:'custom-'+Date.now(),name,sources:[url]});custom=normalize(custom.slice(-500));save();e.target.reset();render()};
$('importButton').onclick=()=>$('import').click();
$('import').onchange=async e=>{
 const file=e.target.files[0];if(!file)return;if(file.size>2*1024*1024){say('File is too large');return}
 try{const text=await file.text();let incoming=[];
  if(file.name.toLowerCase().endsWith('.json')){const json=JSON.parse(text);incoming=normalize(Array.isArray(json)?json:json.channels)}
  else incoming=parseM3U(text);
  const existing=new Set(custom.map(c=>c.sources[0]));const added=incoming.filter(c=>!existing.has(c.sources[0]));custom=normalize(custom.concat(added));save();render();say(added.length+' new channels')
 }catch{say('Could not read file')}finally{e.target.value=''}
};
let wheel=0,last=0;
$('tabs').addEventListener('wheel',e=>{e.preventDefault();const now=Date.now();if(now-last<180)return;wheel+=e.deltaY;if(Math.abs(wheel)<35)return;window.chrome?.webview?.postMessage(wheel>0?'next':'previous');wheel=0;last=now},{passive:false});
document.addEventListener('keydown',e=>{if(document.querySelector('dialog[open]'))return;if(e.key==='Escape'){if(document.fullscreenElement)document.exitFullscreen();else if(document.body.classList.contains('is-fullscreen'))hostCommand('exit-fullscreen');else hostCommand('close')}else if(e.key==='F11'&&mode!=='sleep'){e.preventDefault();$('screenFull').click()}else if(e.key==='i'&&!e.target.matches('input,textarea'))showOsd()});
const canvas=$('noise'),ctx=canvas.getContext('2d');
function noise(){if(document.hidden||mode==='sleep'||$('noise').hidden)return;const img=ctx.createImageData(canvas.width,canvas.height);for(let i=0;i<img.data.length;i+=4){const n=24+Math.random()*72;img.data[i]=n;img.data[i+1]=n+2;img.data[i+2]=n+6;img.data[i+3]=255}ctx.putImageData(img,0,0)}
render();
function resizeRadioSpectrum(){
 const c=$('radioWave'),r=c.getBoundingClientRect();if(!r.width||!r.height)return;
 const d=Math.min(3,window.devicePixelRatio||1),w=Math.max(1,Math.round(r.width*d)),h=Math.max(1,Math.round(r.height*d));
 if(c.width!==w||c.height!==h){c.width=w;c.height=h;paintSpectrum(!!radioRAF&&!!radioAnalyser&&radioContext?.state==='running')}
}
const radioResizeObserver=new ResizeObserver(resizeRadioSpectrum);radioResizeObserver.observe($('radioWave'));
window.addEventListener('resize',resizeRadioSpectrum);
$('radioTheme').addEventListener('change',e=>applyRadioTheme(e.target.value));
try{applyRadioTheme(localStorage.getItem('pebbly-radio-theme-v7')||'cyan',false)}catch{applyRadioTheme('cyan',false)}
