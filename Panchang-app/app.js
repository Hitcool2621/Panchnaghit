const $=s=>document.querySelector(s);
const CITIES=[['New Delhi','नई दिल्ली',28.6139,77.209],['Mumbai','मुंबई',19.076,72.8777],['Ahmedabad','अहमदाबाद',23.0225,72.5714],['Surat','सूरत',21.1702,72.8311],['Pune','पुणे',18.5204,73.8567],['Jaipur','जयपुर',26.9124,75.7873],['Lucknow','लखनऊ',26.8467,80.9462],['Varanasi','वाराणसी',25.3176,82.9739],['Patna','पटना',25.5941,85.1376],['Kolkata','कोलकाता',22.5726,88.3639],['Bhopal','भोपाल',23.2599,77.4126],['Ujjain','उज्जैन',23.1765,75.7885],['Hyderabad','हैदराबाद',17.385,78.4867],['Bengaluru','बेंगलुरु',12.9716,77.5946],['Chennai','चेन्नई',13.0827,80.2707],['London','लंदन',51.5072,-0.1276,'Europe/London'],['New York','न्यूयॉर्क',40.7128,-74.006,'America/New_York'],['Dubai','दुबई',25.2048,55.2708,'Asia/Dubai'],['Singapore','सिंगापुर',1.3521,103.8198,'Asia/Singapore']];
const pair=s=>s.split(',').map(x=>x.split(':'));
const TITHI=pair('Pratipada:प्रतिपदा,Dwitiya:द्वितीया,Tritiya:तृतीया,Chaturthi:चतुर्थी,Panchami:पंचमी,Shashthi:षष्ठी,Saptami:सप्तमी,Ashtami:अष्टमी,Navami:नवमी,Dashami:दशमी,Ekadashi:एकादशी,Dwadashi:द्वादशी,Trayodashi:त्रयोदशी,Chaturdashi:चतुर्दशी,Purnima:पूर्णिमा,Amavasya:अमावस्या');
const NAK=pair('Ashwini:अश्विनी,Bharani:भरणी,Krittika:कृत्तिका,Rohini:रोहिणी,Mrigashira:मृगशिरा,Ardra:आर्द्रा,Punarvasu:पुनर्वसु,Pushya:पुष्य,Ashlesha:आश्लेषा,Magha:मघा,Purva Phalguni:पूर्वा फाल्गुनी,Uttara Phalguni:उत्तरा फाल्गुनी,Hasta:हस्त,Chitra:चित्रा,Swati:स्वाति,Vishakha:विशाखा,Anuradha:अनुराधा,Jyeshtha:ज्येष्ठा,Mula:मूल,Purva Ashadha:पूर्वाषाढ़ा,Uttara Ashadha:उत्तराषाढ़ा,Shravana:श्रवण,Dhanishta:धनिष्ठा,Shatabhisha:शतभिषा,Purva Bhadrapada:पूर्वा भाद्रपद,Uttara Bhadrapada:उत्तरा भाद्रपद,Revati:रेवती');
const YOGA=pair('Vishkambha:विष्कम्भ,Priti:प्रीति,Ayushman:आयुष्मान,Saubhagya:सौभाग्य,Shobhana:शोभन,Atiganda:अतिगण्ड,Sukarma:सुकर्मा,Dhriti:धृति,Shula:शूल,Ganda:गण्ड,Vriddhi:वृद्धि,Dhruva:ध्रुव,Vyaghata:व्याघात,Harshana:हर्षण,Vajra:वज्र,Siddhi:सिद्धि,Vyatipata:व्यतीपात,Variyan:वरीयान,Parigha:परिघ,Shiva:शिव,Siddha:सिद्ध,Sadhya:साध्य,Shubha:शुभ,Shukla:शुक्ल,Brahma:ब्रह्म,Indra:इन्द्र,Vaidhriti:वैधृति');
const KAR=pair('Bava:बव,Balava:बालव,Kaulava:कौलव,Taitila:तैतिल,Gara:गर,Vanija:वणिज,Vishti:विष्टि,Shakuni:शकुनि,Chatushpada:चतुष्पाद,Naga:नाग,Kimstughna:किंस्तुघ्न');
const MONTH=pair('Chaitra:चैत्र,Vaishakha:वैशाख,Jyeshtha:ज्येष्ठ,Ashadha:आषाढ़,Shravana:श्रावण,Bhadrapada:भाद्रपद,Ashwin:आश्विन,Kartika:कार्तिक,Margashirsha:मार्गशीर्ष,Pausha:पौष,Magha:माघ,Phalguna:फाल्गुन');
const VARA=pair('Ravivara:रविवार,Somavara:सोमवार,Mangalavara:मंगलवार,Budhavara:बुधवार,Guruvara:गुरुवार,Shukravara:शुक्रवार,Shanivara:शनिवार');
const CHOG=pair('Udveg:उद्वेग,Char:चर,Labh:लाभ,Amrit:अमृत,Kaal:काल,Shubh:शुभ,Rog:रोग'),CHOGQ=[2,1,0,0,2,0,2];
const UI={today:['Today','आज'],month:['Month','मास'],fest:['Festivals','त्योहार'],muh:['Muhurat','मुहूर्त'],set:['Settings','सेटिंग्स'],tithi:['Tithi','तिथि'],nak:['Nakshatra','नक्षत्र'],yoga:['Yoga','योग'],karana:['Karana','करण'],vara:['Vara','वार'],rise:['Sunrise','सूर्योदय'],setT:['Sunset','सूर्यास्त'],till:['till','तक'],then:['then','फिर'],shukla:['Shukla Paksha','शुक्ल पक्ष'],krishna:['Krishna Paksha','कृष्ण पक्ष'],vikram:['Vikram','विक्रम'],adhik:['Adhik ','अधिक '],rahu:['Rahu Kaal','राहु काल'],yama:['Yamaganda','यमगण्ड'],gulika:['Gulika Kaal','गुलिक काल'],abhijit:['Abhijit','अभिजित'],brahma:['Brahma Muhurta','ब्रह्म मुहूर्त'],avoid:['Avoid','त्याज्य'],good:['Good','शुभ'],neutral:['Neutral','सामान्य'],now:['now','अभी'],day:['Day Choghadiya','दिन का चौघड़िया'],night:['Night Choghadiya','रात का चौघड़िया'],all:['All','सभी'],festival:['Festival','त्योहार'],vrat:['Vrat','व्रत'],none:['No major festival or vrat','कोई प्रमुख त्योहार या व्रत नहीं'],add:['Add to calendar','कैलेंडर में जोड़ें'],addAll:['Add all listed to phone calendar','सभी को फ़ोन कैलेंडर में जोड़ें'],city:['City','शहर'],loc:['Use my location','मेरा स्थान लें'],mine:['My location','मेरा स्थान'],lang:['Language','भाषा'],sys:['Month system','मास पद्धति'],goToday:['Go to today','आज पर जाएँ'],in:['in {n} days','{n} दिन बाद'],tom:['Tomorrow','कल'],locFail:['Location is unavailable. Pick a city instead.','स्थान उपलब्ध नहीं है। शहर चुनें।'],note:['Timings are calculated on your phone. Confirm important muhurats with your family panchang or priest.','समय आपके फ़ोन पर गणना किए गए हैं। महत्वपूर्ण मुहूर्त अपने पंचांग या पुरोहित से पुष्टि करें।']};
let S={city:0,custom:null,lang:0,sys:'p'};
try{Object.assign(S,JSON.parse(localStorage.getItem('panchang')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('panchang',JSON.stringify(S))}catch(e){}};
const t=k=>UI[k][S.lang], L=p=>p[S.lang], loc=()=>S.lang?'hi-IN':'en-IN';
const place=()=>S.city<0&&S.custom?{name:t('mine'),lat:S.custom.lat,lon:S.custom.lon,tz:Intl.DateTimeFormat().resolvedOptions().timeZone}:(c=>({name:c[S.lang],lat:c[2],lon:c[3],tz:c[4]||'Asia/Kolkata'}))(CITIES[S.city]||CITIES[0]);
// A civil date is held as a UTC-midnight timestamp ("d").
const fmtCache={};
const tzOff=ms=>{const z=place().tz,f=fmtCache[z]||(fmtCache[z]=new Intl.DateTimeFormat('en-US',{timeZone:z,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',second:'numeric'}));
 const p={};for(const x of f.formatToParts(ms))p[x.type]=+x.value;return Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute,p.second)-Math.floor(ms/1000)*1000;};
const civil=ms=>Math.floor((ms+tzOff(ms))/DAY)*DAY;
const dfmt=(d,o)=>new Intl.DateTimeFormat(loc(),{timeZone:'UTC',...o}).format(d);
const time=(ms,d)=>{const x=ms+tzOff(ms)+30e3;let s=new Intl.DateTimeFormat('en-IN',{timeZone:'UTC',hour:'numeric',minute:'2-digit',hour12:true}).format(x).toUpperCase();
 if(d!==undefined&&Math.floor(x/DAY)*DAY!==d)s+=', '+dfmt(x,{day:'numeric',month:'short'});return s;};
const span=(a,b)=>time(a)+' – '+time(b);
const sunCache=new Map();
function sun(d){const p=place(),k=d+'|'+p.lat+'|'+p.lon;if(!sunCache.has(k))sunCache.set(k,sunTimes(d+12*3600e3-p.lon/15*3600e3,p.lat,p.lon));return sunCache.get(k);}
const karIdx=i=>i===0?10:i>=57?i-50:(i-1)%7;
const tName=i=>L(TITHI[i===29?15:i%15===14?14:i%15]);
function monthName(ms){const m=lunarMonth(ms),krishna=idx('tithi',ms)>=15;let n=m.m;if(S.sys==='p'&&krishna&&!m.adhik)n=(n+1)%12;return(m.adhik?t('adhik'):'')+L(MONTH[n]);}
function vikram(d){const y=new Date(d).getUTCFullYear(),gm=new Date(d).getUTCMonth(),m=lunarMonth(sun(d).rise).m;return y+(gm<=3&&m>=8?56:57);}
// Festivals: [amanta month, tithi index 0-29, time of day, English, Hindi]
const F=[[0,0,'r','Gudi Padwa · Chaitra Navratri','गुड़ी पड़वा · चैत्र नवरात्रि'],[0,8,'m','Rama Navami','राम नवमी'],[0,14,'r','Hanuman Jayanti','हनुमान जयंती'],[1,2,'m','Akshaya Tritiya','अक्षय तृतीया'],[3,1,'r','Jagannath Rath Yatra','जगन्नाथ रथ यात्रा'],[3,14,'r','Guru Purnima','गुरु पूर्णिमा'],[4,4,'r','Nag Panchami','नाग पंचमी'],[4,14,'r','Raksha Bandhan','रक्षा बंधन'],[4,22,'n','Krishna Janmashtami','कृष्ण जन्माष्टमी'],[5,3,'m','Ganesh Chaturthi','गणेश चतुर्थी'],[6,0,'r','Sharad Navratri begins','शारदीय नवरात्रि आरंभ'],[6,9,'a','Dussehra','दशहरा'],[6,18,'e','Karva Chauth','करवा चौथ'],[6,27,'p','Dhanteras','धनतेरस'],[6,29,'p','Diwali · Lakshmi Puja','दीपावली · लक्ष्मी पूजा'],[7,0,'r','Govardhan Puja','गोवर्धन पूजा'],[7,1,'m','Bhai Dooj','भाई दूज'],[7,5,'s','Chhath Puja','छठ पूजा'],[7,14,'p','Kartik Purnima · Dev Deepawali','कार्तिक पूर्णिमा · देव दीपावली'],[7,22,'n','Kalabhairav Jayanti','कालभैरव जयंती'],[8,4,'r','Vivah Panchami','विवाह पंचमी'],[8,10,'r','Gita Jayanti','गीता जयंती'],[8,14,'p','Dattatreya Jayanti','दत्तात्रेय जयंती'],[10,4,'r','Vasant Panchami','वसंत पंचमी'],[10,28,'n','Maha Shivaratri','महा शिवरात्रि'],[11,14,'p','Holika Dahan','होलिका दहन']];
function kala(d,k){const{rise,set}=sun(d),len=set-rise;return{r:rise,m:rise+len*.5,a:rise+len*.7,s:set,p:set+3600e3,e:set+2.5*3600e3,n:set+(DAY-len)/2}[k];}
// If civil day d is the day for tithi index n (judged at time-of-day k), return an instant inside that tithi, else 0.
function falls(d,n,k){const at=x=>idx('tithi',kala(x,k)),v=at(d);
 if(v===n)return at(d-DAY)!==n?kala(d,k):0;
 // Tithi missed the chosen time on both days: prefer the day that has it at sunrise.
 const skip=x=>at(x)===(n+29)%30&&at(x+DAY)===(n+1)%30,atRise=x=>idx('tithi',sun(x).rise)===n;
 if(skip(d)&&!atRise(d+DAY))return endOf('tithi',kala(d,k))+60e3;
 return skip(d-DAY)&&atRise(d)?sun(d).rise:0;}
const evCache=new Map();
function events(d){const key=d+'|'+place().lat+'|'+place().lon;if(evCache.has(key))return evCache.get(key);
 const out=[],add=(kind,en,hi)=>out.push({d,kind,name:[en,hi]});
 for(const[m,n,k,en,hi]of F){const at=falls(d,n,k);if(at){const lm=lunarMonth(at);if(lm.m===m&&!lm.adhik)add('festival',en,hi)}}
 for(const[m,n,k]of[[11,14,'p']])if(falls(d-DAY,n,k)&&lunarMonth(kala(d-DAY,k)).m===m)add('festival','Holi','होली');
 const a=Math.floor(sidSun(sun(d).set)/30),b=Math.floor(sidSun(sun(d-DAY).set)/30);
 if(a!==b&&a===9)add('festival','Makar Sankranti','मकर संक्रांति');if(a!==b&&a===8)add('festival','Dhanu Sankranti','धनु संक्रांति');
 for(const n of[10,25])if(falls(d,n,'r'))add('vrat','Ekadashi','एकादशी');
 for(const n of[12,27])if(falls(d,n,'p'))add('vrat','Pradosh Vrat','प्रदोष व्रत');
 if(falls(d,3,'m'))add('vrat','Vinayaka Chaturthi','विनायक चतुर्थी');
 if(falls(d,18,'e'))add('vrat','Sankashti Chaturthi','संकष्टी चतुर्थी');
 if(falls(d,28,'n'))add('vrat','Masik Shivaratri','मासिक शिवरात्रि');
 if(falls(d,14,'p'))add('vrat','Purnima','पूर्णिमा');
 if(falls(d,29,'r'))add('vrat','Amavasya','अमावस्या');
 evCache.set(key,out);return out;}
function choghadiya(d){const{rise,set}=sun(d),next=sun(d+DAY).rise,w=new Date(d).getUTCDay();
 const mk=(a,b,start,step)=>Array.from({length:8},(_,i)=>{const n=(start+i*step)%7,l=(b-a)/8;return{n,a:a+i*l,b:a+(i+1)*l}});
 return{day:mk(rise,set,[0,3,6,2,5,1,4][w],1),night:mk(set,next,[5,1,4,0,3,6,2][w],5)};}
function periods(d){const{rise,set}=sun(d),l=(set-rise)/8,w=new Date(d).getUTCDay(),seg=n=>[rise+(n-1)*l,rise+n*l],m=(set-rise)/15;
 return{rahu:seg([8,2,7,5,6,4,3][w]),yama:seg([5,4,3,2,1,7,6][w]),gulika:seg([7,6,5,4,3,2,1][w]),abhijit:[rise+7*m,rise+8*m],brahma:[rise-96*60e3,rise-48*60e3]};}
function moonSvg(ms){const e=elong(ms),r=34,c=Math.cos(e*R),wax=e<180;
 const outer=`A${r} ${r} 0 0 ${wax?1:0} 48 ${48+r}`,inner=`A${Math.abs(c)*r} ${r} 0 0 ${(wax?c<0:c>0)?1:0} 48 ${48-r}`;
 return`<svg width="96" height="96" viewBox="0 0 96 96" role="img" aria-label="Moon phase"><circle cx="48" cy="48" r="46" fill="none" stroke="#F2A93B" stroke-dasharray="2 5"/><circle cx="48" cy="48" r="${r}" fill="#3A0C16" stroke="#F2A93B" stroke-width="1.5"/><path d="M48 ${48-r}${outer}${inner}Z" fill="#FFF0CE"/></svg>`;}
const today=()=>civil(Date.now());
let sel=today(),view='today',filter='all';
const head=(title,sub,extra='')=>`<header><div class="bar"><div><h1>${title}</h1><div class="sub">${sub}</div></div>${extra}</div></header>`;
const stepper=()=>`<div class="stepper"><button data-act="day" data-v="-1" aria-label="Previous day">‹</button><label class="pick">${dfmt(sel,{weekday:'short',day:'numeric',month:'long',year:'numeric'})}<input type="date" id="date" value="${new Date(sel).toISOString().slice(0,10)}" aria-label="Choose date"></label><button data-act="day" data-v="1" aria-label="Next day">›</button></div>`;
const evList=d=>events(d).map(e=>`<li><b>${L(e.name)}</b><span>${t(e.kind)}</span></li>`).join('')||`<li>${t('none')}</li>`;
const V={
today(){const isNow=sel===today(),{rise,set}=sun(sel),at=isNow?Date.now():rise,p=periods(sel);
 const ti=idx('tithi',at),row=(label,k,list,map)=>{const i=idx(k,at),end=endOf(k,at),j=idx(k,end+60e3);return`<div class="row"><dt>${t(label)}</dt><dd><b>${L(list[map(i)])}</b><small>${S.lang?time(end,sel)+' '+t('till'):t('till')+' '+time(end,sel)}, ${t('then')} ${L(list[map(j)])}</small></dd></div>`};
 const inR=isNow&&at>=p.rahu[0]&&at<p.rahu[1],end=endOf('tithi',at);
 return`<header><div class="bar"><div class="sub">${place().name}</div><a class="gear" href="#settings" aria-label="${t('set')}">⚙</a></div>${stepper()}<div class="hero">${moonSvg(at)}<div><h1>${tName(ti)}</h1><div class="sub">${t('till')} ${time(end,sel)}</div></div></div><div class="meta"><span>${monthName(at)} · ${t(ti<15?'shukla':'krishna')}</span><span>${t('vikram')} ${vikram(sel)}</span></div></header>
 <main><div class="alert ${inR?'on':''}"><b>${t('rahu')}${inR?' · '+t('now'):''}</b><span>${span(...p.rahu)}</span></div>
 <dl class="card">${row('tithi','tithi',{...TITHI},i=>i===29?15:i%15===14?14:i%15)}${row('nak','nak',NAK,i=>i)}${row('yoga','yoga',YOGA,i=>i)}${row('karana','karana',KAR,karIdx)}<div class="row"><dt>${t('vara')}</dt><dd><b>${L(VARA[new Date(sel).getUTCDay()])}</b></dd></div></dl>
 <div class="two"><div class="tile warm"><small>${t('rise')}</small><b>${time(rise)}</b></div><div class="tile cool"><small>${t('setT')}</small><b>${time(set)}</b></div></div>
 <ul class="card ev">${evList(sel)}</ul>${isNow?'':`<button class="btn" data-act="now">${t('goToday')}</button>`}</main>`},
month(){const s=new Date(sel),y=s.getUTCFullYear(),m=s.getUTCMonth(),first=Date.UTC(y,m,1),n=new Date(Date.UTC(y,m+1,0)).getUTCDate();
 let cells='<span></span>'.repeat(new Date(first).getUTCDay());
 for(let i=0;i<n;i++){const d=first+i*DAY,ti=idx('tithi',sun(d).rise),ev=events(d);
  cells+=`<button class="cell${d===sel?' sel':''}${d===today()?' today':''}${i>=0&&new Date(d).getUTCDay()===0?' sunday':''}" data-act="pick" data-v="${d}" aria-label="${dfmt(d,{day:'numeric',month:'long'})}" aria-pressed="${d===sel}"><b>${i+1}</b><small>${ti===14?'○':ti===29?'●':ti%15+1}</small><i class="${ev.length?'dot':''}"></i></button>`}
 const r=sun(sel).rise,ti=idx('tithi',r);
 const wk=Array.from({length:7},(_,i)=>`<span>${dfmt(Date.UTC(2026,10,1+i),{weekday:'short'})}</span>`).join('');
 return head(dfmt(first,{month:'long',year:'numeric'}),`${monthName(sun(first).rise)} – ${monthName(sun(first+(n-1)*DAY).rise)}`,`<div class="nav2"><button data-act="mon" data-v="-1" aria-label="Previous month">‹</button><button data-act="mon" data-v="1" aria-label="Next month">›</button></div>`)+
 `<main><div class="grid wk">${wk}</div><div class="grid">${cells}</div><section class="card pad"><small>${dfmt(sel,{weekday:'long',day:'numeric',month:'long'})}</small><h2>${t(ti<15?'shukla':'krishna').split(' ')[0]} ${tName(ti)}</h2><div>${monthName(r)}</div><ul class="ev">${evList(sel)}</ul><a class="btn" href="#today">${t('tithi')} · ${t('nak')} →</a></section></main>`},
fest(){const start=today(),list=[];for(let i=0;i<120;i++)list.push(...events(start+i*DAY));
 const shown=list.filter(e=>filter==='all'||e.kind===filter);V.shown=shown;
 const chips=['all','festival','vrat'].map(k=>`<button class="chip" data-act="filter" data-v="${k}" aria-pressed="${filter===k}">${t(k)}</button>`).join('');
 const rows=shown.map((e,i)=>{const n=Math.round((e.d-start)/DAY);return`<article class="card fest"><div class="date"><b>${new Date(e.d).getUTCDate()}</b><small>${dfmt(e.d,{month:'short'})}</small></div><div class="grow"><b>${L(e.name)}</b><small>${t(e.kind)} · ${n===0?t('today'):n===1?t('tom'):t('in').replace('{n}',n)}</small></div><button class="icon" data-act="ics" data-v="${i}" aria-label="${t('add')}: ${L(e.name)}">＋</button></article>`}).join('');
 return head(t('fest'),place().name)+`<main><div class="chips">${chips}</div><button class="btn" data-act="icsall">${t('addAll')}</button>${rows}</main>`},
muh(){const p=periods(sel),c=choghadiya(sel),now=Date.now();
 const tile=(k,cls)=>`<div class="tile ${cls}"><small>${t(k)}</small><span>${span(...p[k])}</span></div>`;
 const q=[['good','g'],['neutral','n'],['avoid','b']];
 const list=a=>`<ol>${a.map(s=>{const on=now>=s.a&&now<s.b,[k,cl]=q[CHOGQ[s.n]];return`<li class="${on?'on':''}"><b>${L(CHOG[s.n])}</b><span>${span(s.a,s.b)}${on?' · '+t('now'):''}</span><em class="${cl}">${t(k)}</em></li>`}).join('')}</ol>`;
 return`<header><h1>${t('muh')}</h1><div class="sub">${place().name}</div>${stepper()}</header><main><div class="two">${new Date(sel).getUTCDay()===3?'':tile('abhijit','cool')}${tile('brahma','cool')}${tile('rahu','bad')}${tile('yama','bad')}${tile('gulika','plain')}</div><h2>${t('day')}</h2>${list(c.day)}<h2>${t('night')}</h2>${list(c.night)}<p class="note">${t('note')}</p></main>`},
settings(){const chips=(k,o)=>o.map(([v,n])=>`<button class="chip" data-act="opt" data-k="${k}" data-v="${v}" aria-pressed="${String(S[k])===String(v)}">${n}</button>`).join('');
 return head(t('set'),'')+`<main><label class="field">${t('city')}<select id="city">${S.city<0?`<option value="-1" selected>${t('mine')}</option>`:''}${CITIES.map((c,i)=>`<option value="${i}" ${S.city===i?'selected':''}>${c[S.lang]}</option>`).join('')}</select></label><button class="btn" data-act="geo">${t('loc')}</button><div id="msg" role="status"></div><div class="field">${t('lang')}<div class="chips">${chips('lang',[[0,'English'],[1,'हिन्दी']])}</div></div><div class="field">${t('sys')}<div class="chips">${chips('sys',[['p','Purnimanta'],['a','Amanta']])}</div></div><p class="note">${t('note')}</p></main>`}
};
function ics(list){const f=d=>new Date(d).toISOString().slice(0,10).replace(/-/g,'');
 const body=list.map(e=>`BEGIN:VEVENT\r\nUID:${f(e.d)}-${e.name[0].replace(/\W/g,'')}@panchang\r\nDTSTAMP:${f(Date.now())}T000000Z\r\nDTSTART;VALUE=DATE:${f(e.d)}\r\nDTEND;VALUE=DATE:${f(e.d+DAY)}\r\nSUMMARY:${L(e.name)}\r\nBEGIN:VALARM\r\nTRIGGER:-PT6H\r\nACTION:DISPLAY\r\nDESCRIPTION:${L(e.name)}\r\nEND:VALARM\r\nEND:VEVENT`).join('\r\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([`BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Panchang//EN\r\n${body}\r\nEND:VCALENDAR\r\n`],{type:'text/calendar'}));a.download='panchang.ics';document.body.append(a);a.click();a.remove();}
function render(keep){const y=keep?scrollY:0;document.documentElement.lang=S.lang?'hi':'en';$('#app').innerHTML=V[view]();
 $('#tabs').innerHTML=[['today','today','☀'],['month','month','▦'],['fest','fest','✦'],['muh','muh','◷']].map(([v,k,i])=>`<a href="#${v}" ${view===v?'aria-current="page"':''}><span aria-hidden="true">${i}</span>${t(k)}</a>`).join('');scrollTo(0,y);}
addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const{act,v,k}=b.dataset;
 if(act==='day')sel+=v*DAY;else if(act==='pick')sel=+v;else if(act==='now')sel=today();
 else if(act==='mon'){const s=new Date(sel);sel=Date.UTC(s.getUTCFullYear(),s.getUTCMonth()+ +v,1)}
 else if(act==='filter')filter=v;else if(act==='opt'){S[k]=k==='lang'?+v:v;save()}
 else if(act==='ics')return ics([V.shown[+v]]);else if(act==='icsall')return ics(V.shown);
 else if(act==='geo'){const fail=()=>{const m=$('#msg');if(m)m.textContent=t('locFail')};if(!navigator.geolocation)return fail();
  return navigator.geolocation.getCurrentPosition(p=>{S.city=-1;S.custom={lat:p.coords.latitude,lon:p.coords.longitude};save();sel=today();render()},fail)}
 render(true);});
addEventListener('change',e=>{if(e.target.id==='city'){S.city=+e.target.value;save();sel=today();render()}if(e.target.id==='date'&&e.target.value){sel=Date.parse(e.target.value);render()}});
function route(){const h=location.hash.slice(1);view=V[h]&&h!=='shown'?h:'today';render();}
addEventListener('hashchange',route);route();
let lastDay=today();setInterval(()=>{const d=today();if(sel===lastDay)sel=d;lastDay=d;if(view==='today'||view==='muh')if(!document.activeElement||document.activeElement===document.body)render(true)},60000);
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
