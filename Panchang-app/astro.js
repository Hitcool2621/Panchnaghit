// Panchang calculations: Meeus low-precision Sun/Moon, Lahiri ayanamsha.
const R=Math.PI/180, norm=x=>((x%360)+360)%360, DAY=864e5;
const jd=ms=>ms/DAY+2440587.5;
const cent=ms=>(jd(ms)+70/86400-2451545)/36525;
function sunLon(ms){const T=cent(ms),L=280.46646+36000.76983*T+0.0003032*T*T,M=(357.52911+35999.05029*T-0.0001537*T*T)*R;
 const C=(1.914602-0.004817*T)*Math.sin(M)+(0.019993-0.000101*T)*Math.sin(2*M)+0.000289*Math.sin(3*M);
 return norm(L+C-0.00569-0.00478*Math.sin((125.04-1934.136*T)*R));}
const MT=[[0,0,1,0,6288774],[2,0,-1,0,1274027],[2,0,0,0,658314],[0,0,2,0,213618],[0,1,0,0,-185116],[0,0,0,2,-114332],[2,0,-2,0,58793],[2,-1,-1,0,57066],[2,0,1,0,53322],[2,-1,0,0,45758],[0,1,-1,0,-40923],[1,0,0,0,-34720],[0,1,1,0,-30383],[2,0,0,-2,15327],[0,0,1,2,-12528],[0,0,1,-2,10980],[4,0,-1,0,10675],[0,0,3,0,10034],[4,0,-2,0,8548],[2,1,-1,0,-7888],[2,1,0,0,-6766],[1,0,-1,0,-5163],[1,1,0,0,4987],[2,-1,1,0,4036],[2,0,2,0,3994],[4,0,0,0,3861],[2,0,-3,0,3665],[0,1,-2,0,-2689],[2,0,-1,2,-2602],[2,-1,-2,0,2390],[1,0,1,0,-2348],[2,-2,0,0,2236],[0,1,2,0,-2120],[0,2,0,0,-2069],[2,-2,-1,0,2048],[2,0,1,-2,-1773],[2,0,0,2,-1595],[4,-1,-1,0,1215],[0,0,2,2,-1110]];
function moonLon(ms){const T=cent(ms);
 const L=218.3164477+481267.88123421*T-0.0015786*T*T,D=297.8501921+445267.1114034*T-0.0018819*T*T,M=357.5291092+35999.0502909*T,
 Mp=134.9633964+477198.8675055*T+0.0087414*T*T,F=93.272095+483202.0175233*T-0.0036539*T*T,E=1-0.002516*T;
 let s=0;for(const[d,m,mp,f,c]of MT)s+=c*Math.pow(E,Math.abs(m))*Math.sin((d*D+m*M+mp*Mp+f*F)*R);
 s+=3958*Math.sin((119.75+131.849*T)*R)+1962*Math.sin((L-F)*R)+318*Math.sin((53.09+479264.29*T)*R);
 return norm(L+s/1e6-0.00478*Math.sin((125.04-1934.136*T)*R));}
const ayan=ms=>23.857+1.39697*cent(ms)-0.00478*Math.sin((125.04-1934.136*cent(ms))*R);
const sidSun=ms=>norm(sunLon(ms)-ayan(ms)), sidMoon=ms=>norm(moonLon(ms)-ayan(ms));
const elong=ms=>norm(moonLon(ms)-sunLon(ms));
const ANG={tithi:[elong,12],karana:[elong,6],nak:[sidMoon,360/27],yoga:[ms=>norm(sidMoon(ms)+sidSun(ms)),360/27]};
const idx=(k,ms)=>Math.floor(ANG[k][0](ms)/ANG[k][1]);
function endOf(k,ms){const i=idx(k,ms);let a=ms,b=ms;do{a=b;b+=3600e3*2}while(idx(k,b)===i);
 while(b-a>20e3){const m=(a+b)/2;idx(k,m)===i?a=m:b=m}return b;}
// Sunrise/sunset (NOAA). noonUTC = ms near local noon.
function sunTimes(noonUTC,lat,lon){const calc=(ms,sign)=>{const T=cent(ms),lam=sunLon(ms)*R,eps=(23.439291-0.0130042*T)*R;
  const dec=Math.asin(Math.sin(eps)*Math.sin(lam)),ra=norm(Math.atan2(Math.cos(eps)*Math.sin(lam),Math.cos(lam))/R);
  const L0=norm(280.46646+36000.76983*T);let eq=norm(L0-0.0057183-ra+180)-180;
  const cosH=(Math.sin(-0.833*R)-Math.sin(lat*R)*Math.sin(dec))/(Math.cos(lat*R)*Math.cos(dec));
  const H=Math.acos(Math.max(-1,Math.min(1,cosH)))/R;
  const day=Math.floor((noonUTC+lon/15*3600e3)/DAY)*DAY;
  return day+(720-4*lon-4*eq+sign*4*H)*60e3;};
 let r=calc(noonUTC-6*3600e3,-1),s=calc(noonUTC+6*3600e3,1);return{rise:calc(r,-1),set:calc(s,1)};}
// New moons and lunar month
function newMoon(ms,dir){let t=ms-dir*0+0; t=ms-elong(ms)/12.19*DAY; if(dir>0)t+=29.53*DAY;
 for(let i=0;i<6;i++){const e=norm(elong(t)+180)-180;t-=e/12.19*DAY}return t;}
const monthCache=new Map();
function lunarMonth(ms){const key=Math.floor(ms/DAY*4);if(monthCache.has(key))return monthCache.get(key);
 let p=newMoon(ms,-1),n=newMoon(ms,1);if(p>ms){n=p;p=newMoon(p-2*DAY,-1)}if(n<=ms){p=n;n=newMoon(n+2*DAY,1)}
 const a=Math.floor(sidSun(p)/30),b=Math.floor(sidSun(n)/30);const v={m:(a+1)%12,adhik:a===b};monthCache.set(key,v);return v;}
if(typeof module!=='undefined')module.exports={sunTimes,idx,endOf,lunarMonth,sidSun,DAY};
