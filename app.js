/* ===== DATA ===== */
const POSITIONS = {
  QB:{name:'Quarterback',key:['arm','accuracy','awareness','speed'],arch:['Pocket Passer','Dual Threat','Gunslinger','Field General']},
  RB:{name:'Running Back',key:['speed','agility','power','vision'],arch:['Power Back','Elusive','Receiving Back','Workhorse']},
  WR:{name:'Wide Receiver',key:['speed','hands','routes','agility'],arch:['Deep Threat','Slot','Possession','Route Technician']},
  TE:{name:'Tight End',key:['hands','strength','routes','power'],arch:['Blocking TE','Receiving TE','Hybrid']},
  OL:{name:'Offensive Line',key:['strength','power','awareness','agility'],arch:['Pass Protector','Run Mauler','Athletic']},
  DL:{name:'Defensive Line',key:['strength','power','pursuit','speed'],arch:['Edge Rusher','Run Stuffer','Interior Penetrator']},
  LB:{name:'Linebacker',key:['pursuit','tackle','awareness','speed'],arch:['Coverage LB','Thumper','Blitzer']},
  CB:{name:'Cornerback',key:['speed','coverage','agility','hands'],arch:['Man Lockdown','Zone Corner','Ball Hawk']},
  S:{name:'Safety',key:['coverage','tackle','awareness','speed'],arch:['Free Safety','Strong Safety','Hybrid']},
  K:{name:'Kicker',key:['legpower','accuracy','awareness'],arch:['Power Leg','Precision']}
};
const ATTRS = ['speed','agility','strength','power','hands','routes','arm','accuracy','awareness','coverage','tackle','pursuit','vision','legpower','durability'];
const COLLEGES = ['Alabama','Ohio State','Georgia','Michigan','Texas','LSU','Oregon','Clemson','Notre Dame','Penn State','Oklahoma','USC','Florida','Tennessee','Miami','Washington','Utah','Iowa','Wisconsin','Baylor','Small School'];
const TEAMS = ['Arizona','Atlanta','Baltimore','Buffalo','Carolina','Chicago','Cincinnati','Cleveland','Dallas','Denver','Detroit','Green Bay','Houston','Indianapolis','Jacksonville','Kansas City','Las Vegas','Los Angeles A','Los Angeles B','Miami','Minnesota','New England','New Orleans','New York A','New York B','Philadelphia','Pittsburgh','San Francisco','Seattle','Tampa Bay','Tennessee','Washington'];

/* ===== HELPERS ===== */
const rnd=(a,b)=>Math.floor(Math.random()*(b-a+1))+a;
const pick=a=>a[Math.floor(Math.random()*a.length)];
const clamp=(v,a=1,b=99)=>Math.max(a,Math.min(b,Math.round(v)));
const bell=(mid,sp)=>clamp(mid+(Math.random()+Math.random()+Math.random()-1.5)*sp);
let P=null;

/* ===== SETUP UI ===== */
const posSel=document.getElementById('pos'),colSel=document.getElementById('col'),archSel=document.getElementById('arch');
Object.keys(POSITIONS).forEach(k=>posSel.add(new Option(POSITIONS[k].name+' ('+k+')',k)));
COLLEGES.forEach(c=>colSel.add(new Option(c,c)));
function fillArch(){archSel.innerHTML='';POSITIONS[posSel.value].arch.forEach(a=>archSel.add(new Option(a,a)));}
posSel.onchange=fillArch;fillArch();

/* ===== CREATE ===== */
function create(){
  const pos=posSel.value, def=POSITIONS[pos];
  const a={};
  ATTRS.forEach(k=>a[k]=bell(def.key.includes(k)?62:48,9));
  a.durability=bell(70,10);
  const prestige = COLLEGES.indexOf(colSel.value)<10 ? 4 : (colSel.value==='Small School'?-5:0);
  def.key.forEach(k=>a[k]=clamp(a[k]+prestige));
  P={
    first:document.getElementById('fn').value||'Player',
    last:document.getElementById('ln').value||'One',
    pos:pos,arch:archSel.value,college:colSel.value,
    height:+document.getElementById('hgt').value,weight:+document.getElementById('wgt').value,
    age:21,attrs:a,potential:bell(78,10),
    phase:'combine',team:null,round:null,pickNo:null,
    year:1,salary:0,contractYears:0,
    morale:70,fatigue:0,
    trainPoints:3,seasons:[],honors:[],log:[],retired:false,hof:0
  };
  P.potential=clamp(Math.max(P.potential,ovr()+5));
  log('Entered the draft class out of <b>'+P.college+'</b> as a '+P.arch+' '+P.pos+'.');
  document.getElementById('createView').classList.add('hide');
  document.getElementById('gameView').classList.remove('hide');
  render();
}

/* ===== RATINGS ===== */
function ovr(){
  const k=POSITIONS[P.pos].key;
  const core=k.reduce((s,x)=>s+P.attrs[x],0)/k.length;
  const rest=ATTRS.filter(x=>!k.includes(x)).reduce((s,x)=>s+P.attrs[x],0)/(ATTRS.length-k.length);
  return clamp(core*0.78+rest*0.22);
}

/* ===== COMBINE + DRAFT ===== */
function combine(){
  const a=P.attrs;
  const forty=(4.25+(100-a.speed)*0.011).toFixed(2);
  const vert=Math.round(26+a.agility*0.22);
  const bench=Math.round(4+a.strength*0.26);
  log('<b>Combine:</b> '+forty+'s forty, '+vert+'" vertical, '+bench+' bench reps.');
  const score=ovr()+rnd(-6,6)+(P.college==='Small School'?-4:0);
  let round;
  if(score>=82){round=1}else if(score>=75){round=rnd(1,2)}else if(score>=68){round=rnd(2,4)}
  else if(score>=60){round=rnd(4,6)}else if(score>=53){round=rnd(6,7)}else{round=0}
  if(round===0){
    P.team=pick(TEAMS);P.round='UDFA';P.pickNo='-';
    P.salary=0.8;P.contractYears=3;
    log('Went <b>undrafted</b>. Signed by <b>'+P.team+'</b> on a camp deal.');
  }else{
    P.pickNo=(round-1)*32+rnd(1,32);
    P.team=pick(TEAMS);P.round=round;
    P.salary=+(Math.max(0.9,12/round+rnd(-1,1))).toFixed(1);
    P.contractYears=round<=2?5:4;
    log('Drafted <b>Round '+round+', pick '+P.pickNo+'</b> by <b>'+P.team+'</b> - $'+P.salary+'M/yr for '+P.contractYears+' years.');
    if(round===1)P.hof+=4;
  }
  P.phase='season';
}

/* ===== SEASON SIM ===== */
function roleShare(){
  const o=ovr();
  let base=(o-52)/36;
  base+=(P.year===1?-0.18:P.year===2?-0.05:0.04);
  base+=(P.round===1?0.14:P.round===2?0.07:P.round==='UDFA'?-0.12:0);
  base+=(P.morale-60)/400;
  return Math.max(0.05,Math.min(1,base));
}
function simSeason(){
  const o=ovr(), share=roleShare(), gp=Math.max(1,Math.round(17*Math.min(1,share+0.25)));
  const q=(o/70)*share;
  const s={year:P.year,age:P.age,team:P.team,ovr:o,gp:gp,gs:Math.round(gp*share)};

  if(Math.random() < (0.14+(100-P.attrs.durability)/420+P.fatigue/900)){
    const wk=rnd(1,10);s.missed=wk;s.gp=Math.max(1,gp-wk);
    P.attrs.durability=clamp(P.attrs.durability-rnd(1,4));
    log('Missed <b>'+wk+' games</b> with an injury.');
  }

  const g=s.gp;
  switch(P.pos){
    case 'QB':
      s.pass_yds=Math.round(g*(130+q*185)); s.td=Math.round(g*(0.5+q*1.3));
      s.int=Math.max(0,Math.round(g*(0.95-q*0.5))); s.rush_yds=Math.round(g*(5+(P.attrs.speed/14)*q));
      break;
    case 'RB':
      s.rush_yds=Math.round(g*(25+q*85)); s.rec_yds=Math.round(g*(5+q*22)); s.td=Math.round(g*(0.2+q*0.8)); break;
    case 'WR': case 'TE':
      s.rec=Math.round(g*(1.2+q*4.2)); s.rec_yds=Math.round(g*(14+q*62)); s.td=Math.round(g*(0.1+q*0.65)); break;
    case 'OL':
      s.pancakes=Math.round(g*(1+q*4)); s.sacks_allowed=Math.max(0,Math.round(g*(0.55-q*0.3))); break;
    case 'DL': case 'LB':
      s.tackles=Math.round(g*(2+q*5)); s.sacks=+(g*(0.15+q*0.7)).toFixed(1); s.ff=Math.round(g*(0.03+q*0.12)); break;
    case 'CB': case 'S':
      s.tackles=Math.round(g*(1.5+q*4)); s.int=Math.round(g*(0.05+q*0.3)); s.pd=Math.round(g*(0.3+q*0.9)); break;
    case 'K':
      s.fga=Math.round(g*2); s.fgm=Math.round(s.fga*Math.min(0.98,0.62+q*0.3)); break;
  }

  const w=clamp(rnd(3,13)+Math.round((o-70)/12),1,16);
  s.record=w+'-'+(17-w);
  const made = w>=10 && Math.random()<0.7;
  if(made){
    const r=Math.random();
    s.result = r>0.88?'Won championship': r>0.7?'Lost final': r>0.45?'Lost conf. final':'Lost early round';
    if(s.result==='Won championship'){P.honors.push('Champion ('+(2026+P.year)+')');P.hof+=6;P.morale=clamp(P.morale+12,1,100)}
  } else s.result='Missed playoffs';

  const rank=o+share*18+rnd(-6,6);
  if(P.year===1 && rank>88){P.honors.push('Rookie of the Year');P.hof+=6}
  if(rank>99){P.honors.push('MVP ('+(2026+P.year)+')');P.hof+=12}
  if(rank>92){P.honors.push('All-Pro ('+(2026+P.year)+')');P.hof+=5}
  else if(rank>86){P.honors.push('Pro Bowl ('+(2026+P.year)+')');P.hof+=2}

  P.seasons.push(s);
  log('<b>Season '+P.year+'</b> with '+P.team+': '+s.record+', '+s.result+'. OVR '+o+'.');

  const peak=P.age<=26, decline=P.age>=30, room=P.potential-o;
  POSITIONS[P.pos].key.concat(['awareness']).forEach(k=>{
    let d;
    if(peak) d=rnd(0,3)+(room>6?1:0);
    else if(!decline) d=rnd(-1,2);
    else d=-rnd(0,1+Math.floor((P.age-29)/2));
    d+=Math.round(share*1.2);
    P.attrs[k]=clamp(P.attrs[k]+d);
  });
  if(decline)P.attrs.speed=clamp(P.attrs.speed-rnd(1,3));
  P.fatigue=Math.min(100,P.fatigue+rnd(6,14));
  P.morale=clamp(P.morale+(made?5:-4)+(share>0.6?4:-3),1,100);
  P.trainPoints+=3;
  P.age++;P.year++;P.contractYears--;

  if(P.contractYears<=0) negotiate();
}

/* ===== CONTRACT ===== */
function negotiate(){
  const o=ovr();
  const market=+Math.max(1,(o-55)*1.1+(P.honors.length*0.8)).toFixed(1);
  if(o<60 && P.age>30){
    log('<b>No offers.</b> The phone never rang this offseason.');
    P.salary=0;P.contractYears=0;return;
  }
  const stay=Math.random()<0.55;
  if(!stay){const old=P.team;while(P.team===old)P.team=pick(TEAMS);}
  P.salary=market;P.contractYears=P.age>30?2:rnd(3,5);
  log((stay?'Signed an extension with <b>':'Signed with <b>')+P.team+'</b>: $'+P.salary+'M/yr x '+P.contractYears+' yrs.');
}

/* ===== ACTIONS ===== */
function train(){
  if(P.retired)return;
  if(P.trainPoints<=0){log('No training points left.');return render()}
  const t=pick(POSITIONS[P.pos].key.concat(['awareness','durability']));
  const gain=rnd(1,3)+(P.age<25?1:0);
  P.attrs[t]=clamp(P.attrs[t]+gain);
  P.trainPoints--;P.fatigue=Math.min(100,P.fatigue+4);
  log('Offseason work: <b>'+t+' +'+gain+'</b>.');
  render();
}
function advance(){
  if(P.retired)return;
  if(P.phase==='combine'){combine();}
  else if(P.contractYears<=0 && P.salary===0){log('Out of the league.');return retire()}
  else{simSeason();}
  render();
}
function retire(){
  if(P.retired)return;
  P.retired=true;
  const hof=P.hof+Math.round(P.seasons.length*0.8);
  log('<b>Retired</b> after '+P.seasons.length+' seasons at age '+P.age+'.');
  if(hof>=34){P.honors.push('HALL OF FAME');log('<b>Inducted into the Hall of Fame.</b>')}
  else log('Hall of Fame score: '+hof+'/34 - fell short.');
  render();
}

/* ===== RENDER ===== */
function log(t){P.log.unshift(t)}
function row(a,b){return '<div class="stat"><span>'+a+'</span><span>'+b+'</span></div>'}
function render(){
  const o=ovr();
  document.getElementById('hdr').textContent=P.first+' '+P.last+' / '+P.pos+' / OVR '+o;
  document.getElementById('bio').innerHTML=
    row('Name',P.first+' '+P.last)+row('Position',P.pos+' - '+P.arch)+row('Age',P.age)+
    row('Size',Math.floor(P.height/12)+"'"+(P.height%12)+'" / '+P.weight+' lb')+
    row('College',P.college)+row('Overall',o)+row('Potential',P.potential);

  document.getElementById('attrs').innerHTML=ATTRS.map(function(k){
    const v=P.attrs[k],hot=POSITIONS[P.pos].key.indexOf(k)>-1;
    return '<div class="stat"><span>'+(hot?'* ':'')+k+'</span><span class="'+(v>=80?'good':v>=60?'mid':'poor')+'">'+v+'</span></div><div class="bar"><i style="width:'+v+'%"></i></div>';
  }).join('');

  document.getElementById('status').innerHTML=
    row('Phase',P.retired?'Retired':P.phase==='combine'?'Pre-draft':'Season '+P.year)+
    row('Team',P.team||'-')+row('Draft',P.round?('Rd '+P.round+', pick '+P.pickNo):'-')+
    row('Contract',P.salary?('$'+P.salary+'M x '+P.contractYears+' yrs'):'-')+
    row('Morale',P.morale)+row('Fatigue',P.fatigue)+row('Training pts',P.trainPoints);
  const b=document.getElementById('actBtn');
  b.textContent=P.phase==='combine'?'Run combine & draft':'Play season '+P.year;
  b.disabled=P.retired;

  const T={};
  P.seasons.forEach(function(s){Object.keys(s).forEach(function(k){
    if(typeof s[k]==='number' && ['year','age','ovr'].indexOf(k)<0) T[k]=+((T[k]||0)+s[k]).toFixed(1);
  })});
  const tk=Object.keys(T);
  document.getElementById('totals').innerHTML=tk.length?tk.map(function(k){return row(k.replace(/_/g,' '),T[k])}).join(''):'<div style="color:var(--dim)">No games played yet.</div>';
  document.getElementById('honors').innerHTML=P.honors.length?P.honors.map(function(h){return '<div class="stat"><span>'+h+'</span></div>'}).join(''):'<div style="color:var(--dim)">None yet.</div>';

  const cols=['year','age','team','ovr','gp','gs','record','result'];
  const seen=[];
  P.seasons.forEach(function(s){Object.keys(s).forEach(function(k){if(cols.indexOf(k)<0&&seen.indexOf(k)<0)seen.push(k)})});
  const all=cols.concat(seen);
  document.getElementById('seasons').innerHTML=P.seasons.length
    ? '<tr>'+all.map(function(c){return '<th>'+c.replace(/_/g,' ')+'</th>'}).join('')+'</tr>'+
      P.seasons.map(function(s){return '<tr>'+all.map(function(c){return '<td>'+(s[c]===undefined?'-':s[c])+'</td>'}).join('')+'</tr>'}).join('')
    : '<tr><td style="color:var(--dim)">No seasons played.</td></tr>';

  document.getElementById('log').innerHTML=P.log.map(function(l){return '<div>'+l+'</div>'}).join('');
}
