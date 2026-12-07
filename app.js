/* ===== POSITIONS (QB / RB / WR / TE only for now) ===== */
const POSITIONS={
  QB:{name:'Quarterback',key:['arm','accuracy','awareness','speed'],arch:['Pocket Passer','Dual Threat','Gunslinger','Field General']},
  RB:{name:'Running Back',key:['speed','agility','power','vision'],arch:['Power Back','Elusive','Receiving Back','Workhorse']},
  WR:{name:'Wide Receiver',key:['speed','hands','routes','agility'],arch:['Deep Threat','Slot','Possession','Route Technician']},
  TE:{name:'Tight End',key:['hands','strength','routes','power'],arch:['Blocking TE','Receiving TE','Hybrid']}
};
const ATTRS=['speed','agility','strength','power','hands','routes','arm','accuracy','awareness','vision','durability'];
const CLASSES=['Freshman','Sophomore','Junior','Senior'];
const PLAYOFF_NAMES=['1st Round','2nd Round','Regional Final','State Final'];

/* ===== STATES ===== */
const STATES={
  Texas:{pull:10,schools:['Texas','Texas A&M','Baylor','TCU','Houston','Texas Tech']},
  Florida:{pull:10,schools:['Florida','Florida State','Miami','UCF','South Florida']},
  California:{pull:9,schools:['USC','UCLA','Stanford','California','San Diego State']},
  Georgia:{pull:9,schools:['Georgia','Georgia Tech','Georgia State']},
  Alabama:{pull:8,schools:['Alabama','Auburn','UAB']},
  Ohio:{pull:8,schools:['Ohio State','Cincinnati','Toledo']},
  Louisiana:{pull:8,schools:['LSU','Tulane','Louisiana']},
  Pennsylvania:{pull:7,schools:['Penn State','Pittsburgh','Temple']},
  Michigan:{pull:7,schools:['Michigan','Michigan State','Western Michigan']},
  'North Carolina':{pull:7,schools:['North Carolina','NC State','Duke','Wake Forest']},
  Tennessee:{pull:7,schools:['Tennessee','Vanderbilt','Memphis']},
  'South Carolina':{pull:6,schools:['Clemson','South Carolina','Coastal Carolina']},
  Virginia:{pull:6,schools:['Virginia Tech','Virginia','James Madison']},
  Maryland:{pull:6,schools:['Maryland','Navy']},
  'New Jersey':{pull:6,schools:['Rutgers']},
  Illinois:{pull:6,schools:['Illinois','Northwestern','Northern Illinois']},
  Mississippi:{pull:6,schools:['Ole Miss','Mississippi State','Southern Miss']},
  Arizona:{pull:6,schools:['Arizona','Arizona State']},
  Washington:{pull:5,schools:['Washington','Washington State']},
  Oklahoma:{pull:5,schools:['Oklahoma','Oklahoma State','Tulsa']},
  Indiana:{pull:5,schools:['Notre Dame','Indiana','Purdue']},
  Missouri:{pull:5,schools:['Missouri']},
  Colorado:{pull:5,schools:['Colorado','Colorado State','Air Force']},
  Utah:{pull:5,schools:['Utah','BYU','Utah State']},
  Oregon:{pull:5,schools:['Oregon','Oregon State']},
  Minnesota:{pull:4,schools:['Minnesota']},
  Wisconsin:{pull:4,schools:['Wisconsin']},
  Iowa:{pull:4,schools:['Iowa','Iowa State']},
  Kentucky:{pull:4,schools:['Kentucky','Louisville','Western Kentucky']},
  Arkansas:{pull:4,schools:['Arkansas','Arkansas State']},
  Nevada:{pull:4,schools:['Nevada','UNLV']},
  Kansas:{pull:4,schools:['Kansas','Kansas State']},
  'New York':{pull:4,schools:['Syracuse','Buffalo','Army']},
  Massachusetts:{pull:3,schools:['Boston College','UMass']},
  Connecticut:{pull:3,schools:['UConn']},
  Nebraska:{pull:3,schools:['Nebraska']},
  'West Virginia':{pull:3,schools:['West Virginia','Marshall']},
  Hawaii:{pull:3,schools:['Hawaii']},
  Idaho:{pull:2,schools:['Boise State','Idaho']},
  Montana:{pull:2,schools:['Montana','Montana State']},
  'New Mexico':{pull:2,schools:['New Mexico','New Mexico State']},
  Wyoming:{pull:2,schools:['Wyoming']},
  Maine:{pull:2,schools:['Maine']},
  Delaware:{pull:2,schools:['Delaware']},
  'Rhode Island':{pull:2,schools:['Rhode Island']},
  'New Hampshire':{pull:2,schools:['New Hampshire']},
  Vermont:{pull:1,schools:[]},
  'South Dakota':{pull:2,schools:['South Dakota State']},
  'North Dakota':{pull:2,schools:['North Dakota State']},
  Alaska:{pull:1,schools:[]}
};
const BLUECHIP=['Alabama','Georgia','Ohio State','Texas','Michigan','LSU','Oregon','Notre Dame','Clemson','USC','Penn State','Oklahoma','Florida','Tennessee','Texas A&M','Miami','Florida State','Washington','Utah','Ole Miss'];
const POWER=['Wisconsin','Iowa','Missouri','Kentucky','Louisville','Arkansas','NC State','North Carolina','Pittsburgh','Baylor','TCU','Texas Tech','Arizona','Arizona State','Oklahoma State','Minnesota','Illinois','Indiana','Purdue','Nebraska','Kansas','Kansas State','Mississippi State','South Carolina','Virginia Tech','Virginia','Maryland','Rutgers','Syracuse','Boston College','Duke','Wake Forest','Georgia Tech','Stanford','California','UCLA','Washington State','Oregon State','Colorado','West Virginia','Cincinnati','BYU','Houston','UCF','Northwestern','Auburn','Vanderbilt'];
const MIDMAJOR=['Boise State','Memphis','Tulane','Appalachian State','Coastal Carolina','San Diego State','Fresno State','Toledo','Western Michigan','Northern Illinois','Marshall','Liberty','Army','Navy','Air Force','UNLV','Nevada','Utah State','Troy','Louisiana','South Florida','Temple','UAB','Southern Miss','James Madison','Georgia State','Buffalo','UConn','Hawaii','Tulsa','Western Kentucky','Arkansas State','New Mexico','Wyoming','Colorado State','Idaho','Louisiana Tech','UMass','Maine','Delaware','Rhode Island','New Hampshire','Montana','Montana State','South Dakota State','North Dakota State','New Mexico State'];
const SCHOOL_WORDS=['Westlake','Northside','St. Bernard','Ridgeview','Central','Mater Dei','Oak Hill','Lakewood','Southview','Bishop Dunne','Hillcrest','Greenfield','Riverside','Highland Park','East Valley','Pinecrest','Summit','Clearbrook','Fairmont','Northgate','Kingsport','Cedar Ridge','Brookfield','Mission Viejo','Red Oak'];
const SCHOOL_SUFFIX=['High','Prep','Academy','Catholic','Senior High'];

/* ===== HELPERS ===== */
const rnd=(a,b)=>Math.floor(Math.random()*(b-a+1))+a;
const pick=a=>a[Math.floor(Math.random()*a.length)];
const clamp=(v,a=1,b=99)=>Math.max(a,Math.min(b,Math.round(v)));
const bell=(mid,sp)=>clamp(mid+(Math.random()+Math.random()+Math.random()-1.5)*sp);
const el=id=>document.getElementById(id);
let P=null;

/* ===== CUSTOM DROPDOWN (no native OS picker) ===== */
function Dropdown(host,options,onChange){
  host.classList.add('sel');
  host.innerHTML='<button type="button" class="selBtn"></button><div class="selList hide"></div>';
  const btn=host.querySelector('.selBtn'),list=host.querySelector('.selList');
  let val=null;
  function paint(){
    list.innerHTML=options.map(o=>'<div class="selOpt'+(o===val?' on':'')+'" data-v="'+o+'">'+o+'</div>').join('');
  }
  function set(v,fire){val=v;btn.textContent=v===null?'—':v;paint();if(fire&&onChange)onChange(val)}
  btn.onclick=function(e){e.stopPropagation();const open=!list.classList.contains('hide');
    document.querySelectorAll('.selList').forEach(l=>l.classList.add('hide'));
    document.querySelectorAll('.sel').forEach(s=>s.classList.remove('open'));
    if(open)return;list.classList.remove('hide');host.classList.add('open')};
  list.onclick=function(e){const o=e.target.closest('.selOpt');if(!o)return;
    list.classList.add('hide');host.classList.remove('open');set(o.getAttribute('data-v'),true)};
  document.addEventListener('click',function(e){if(!host.contains(e.target)){list.classList.add('hide');host.classList.remove('open')}});
  set(options[0],false);
  return {get value(){return val},set:function(v){set(v,false)},
    reload:function(o){options=o;set(o[0]||null,false)}};
}

/* ===== SETUP SCREEN ===== */
const posDD=Dropdown(el('pos'),Object.keys(POSITIONS).map(k=>POSITIONS[k].name+' ('+k+')'),function(){archDD.reload(POSITIONS[curPos()].arch)});
const stDD=Dropdown(el('st'),Object.keys(STATES).sort());
const archDD=Dropdown(el('arch'),POSITIONS.QB.arch);
let commitDD=null;
stDD.set('Texas');
function curPos(){return posDD.value.match(/\(([A-Z]+)\)/)[1]}

/* ===== CREATE ===== */
function create(){
  const pos=curPos(),def=POSITIONS[pos],state=stDD.value,a={};
  ATTRS.forEach(k=>a[k]=bell(def.key.indexOf(k)>-1?46:36,7));
  a.durability=bell(70,9);
  P={first:el('fn').value||'Player',last:el('ln').value||'One',
    pos:pos,arch:archDD.value,state:state,
    school:pick(SCHOOL_WORDS)+' '+pick(SCHOOL_SUFFIX),schoolRank:rnd(1,50),
    height:+el('hgt').value,weight:+el('wgt').value,
    age:14,gradeIdx:0,phase:'hs',
    attrs:a,potential:bell(80,9),morale:70,trainPoints:4,
    week:0,schedule:[],games:[],w:0,l:0,out:0,
    seasons:[],honors:[],offers:[],log:[],
    stateTitles:0,stars:2,natRank:null,committedTo:null,done:false};
  P.potential=clamp(Math.max(P.potential,ovr()+14));
  makeSchedule();
  log('Made varsity as a freshman at <b>'+P.school+'</b> ('+state+'), the <b>#'+P.schoolRank+'</b> program in the country.');
  el('createView').classList.add('hide');el('gameView').classList.remove('hide');
  render();
}

/* ===== RATINGS ===== */
function ovr(){
  const k=POSITIONS[P.pos].key;
  const core=k.reduce((s,x)=>s+P.attrs[x],0)/k.length;
  const rest=ATTRS.filter(x=>k.indexOf(x)<0).reduce((s,x)=>s+P.attrs[x],0)/(ATTRS.length-k.length);
  return clamp(core*0.78+rest*0.22);
}
function roleShare(){
  let b=(ovr()-40)/40;
  b+=[-0.3,-0.1,0.06,0.15][Math.min(3,P.gradeIdx)];
  b+=(P.morale-60)/400;
  return Math.max(0.05,Math.min(1,b));
}
function makeSchedule(){
  P.schedule=[];P.week=0;P.games=[];P.w=0;P.l=0;
  const used=[];
  for(let i=0;i<10;i++){
    let o;do{o=pick(SCHOOL_WORDS)}while(used.indexOf(o)>-1);used.push(o);
    P.schedule.push({opp:o+' '+pick(SCHOOL_SUFFIX),str:rnd(14,38),type:'reg'});
  }
}

/* ===== GAME SIM ===== */
function playGame(){
  const gm=P.schedule[P.week],o=ovr(),share=roleShare(),q=(o/62)*share;
  const row={wk:gm.type==='reg'?'W'+(P.week+1):PLAYOFF_NAMES[gm.round],opp:gm.opp};

  if(P.out>0){
    P.out--;row.res='DNP';row.score='—';row.note='injured';
    P.games.push(row);P.week++;
    log(row.wk+' vs '+gm.opp+': sat out injured.');
    afterGame(gm,false,true);return;
  }

  const m=0.55+Math.random()*0.95; /* game-to-game variance */
  if(P.pos==='QB'){
    row.att=Math.max(8,Math.round((16+q*14)*m));
    row.cmp=Math.round(row.att*Math.min(0.82,0.38+P.attrs.accuracy/230+q*0.07));
    row.pass_yds=Math.round(row.cmp*(8+q*4.5));
    row.td=Math.max(0,Math.round((0.4+q*2.2)*m*0.8));
    row.int=Math.max(0,Math.round((1.3-q*0.8)*Math.random()*1.6));
    row.rush_yds=Math.round((4+(P.attrs.speed/11)*q)*m);
  } else if(P.pos==='RB'){
    row.car=Math.max(3,Math.round((9+q*14)*m));
    row.rush_yds=Math.round(row.car*(2.8+q*3.2+Math.random()*1.4));
    row.rec=Math.max(0,Math.round((0.4+q*2)*m*0.7));
    row.rec_yds=Math.round(row.rec*(6+q*5));
    row.td=Math.max(0,Math.round((0.2+q*1.5)*m*0.8));
  } else {
    row.tgt=Math.max(1,Math.round((3+q*7)*m));
    row.rec=Math.round(row.tgt*Math.min(0.85,0.4+P.attrs.hands/240+q*0.08));
    row.rec_yds=Math.round(row.rec*(7+q*7+Math.random()*4));
    row.td=Math.max(0,Math.round((0.15+q*1.2)*m*0.8));
  }

  /* score: your contribution + team quality vs opponent */
  const teamBase=12+Math.round((50-P.schoolRank)/4);
  const mine=(row.pass_yds||0)/18+(row.rush_yds||0)/14+(row.rec_yds||0)/14+(row.td||0)*4;
  let us=clamp(teamBase+Math.round(mine)+rnd(-7,7),0,70);
  let them=clamp(gm.str+rnd(-8,8)+(gm.type==='playoff'?gm.round*3:0),0,70);
  if(us===them)us+=rnd(1,3);
  const won=us>them;
  row.res=won?'W':'L';row.score=us+'-'+them;
  if(won)P.w++;else P.l++;

  /* in-game injury */
  if(Math.random()<0.035+(100-P.attrs.durability)/1600){
    P.out=rnd(1,3);row.note='hurt ('+P.out+' gm)';
    P.attrs.durability=clamp(P.attrs.durability-rnd(1,3));
    log('<b>Injured</b> vs '+gm.opp+' — out '+P.out+' game'+(P.out>1?'s':'')+'.');
  }

  P.games.push(row);P.week++;
  log(row.wk+' '+(won?'<span class="w">W</span>':'<span class="l">L</span>')+' '+row.score+' vs '+gm.opp+' — '+statLine(row)+'.');
  afterGame(gm,won,false);
}
function statLine(r){
  if(P.pos==='QB')return r.cmp+'/'+r.att+', '+r.pass_yds+' yds, '+r.td+' TD, '+r.int+' INT';
  if(P.pos==='RB')return r.car+' car, '+r.rush_yds+' yds, '+r.rec+' rec, '+r.td+' TD';
  return r.rec+'/'+r.tgt+', '+r.rec_yds+' yds, '+r.td+' TD';
}
function afterGame(gm,won){
  if(gm.type==='reg'&&P.week===10){
    if(P.w>=6){P.schedule.push({opp:pick(SCHOOL_WORDS)+' '+pick(SCHOOL_SUFFIX),str:rnd(22,40),type:'playoff',round:0});
      log('<b>Playoffs.</b> '+P.w+'-'+P.l+' is good enough — state bracket is in.');}
    else log('<b>Season over</b> at '+P.w+'-'+P.l+'. No playoffs.');
  } else if(gm.type==='playoff'){
    if(won&&gm.round===3){P.stateTitles++;P.honors.push('State Champion ('+CLASSES[P.gradeIdx]+' yr)');
      P.morale=clamp(P.morale+14,1,100);log('<b>STATE CHAMPIONS.</b>');}
    else if(won){P.schedule.push({opp:pick(SCHOOL_WORDS)+' '+pick(SCHOOL_SUFFIX),str:rnd(24+gm.round*3,44),type:'playoff',round:gm.round+1});
      log('Advance to the <b>'+PLAYOFF_NAMES[gm.round+1]+'</b>.');}
    else log('Knocked out in the <b>'+PLAYOFF_NAMES[gm.round]+'</b>.');
  }
}

/* ===== SEASON WRAP ===== */
function endSeason(){
  const o=ovr(),share=roleShare();
  const s={grade:CLASSES[P.gradeIdx],age:P.age,ovr:o,gp:P.games.filter(g=>g.res!=='DNP').length,record:P.w+'-'+P.l};
  const last=P.games[P.games.length-1];
  s.result=P.stateTitles&&last&&last.res==='W'&&last.wk==='State Final'?'STATE CHAMPIONS'
    :(P.schedule.some(g=>g.type==='playoff')?'Lost in playoffs':'Missed playoffs');
  P.games.forEach(function(g){Object.keys(g).forEach(function(k){
    if(typeof g[k]==='number')s[k]=(s[k]||0)+g[k];
  })});
  P.seasons.push(s);
  const impact=o+share*20+rnd(-6,6);
  if(impact>82){P.honors.push('All-State ('+CLASSES[P.gradeIdx]+' yr)')}
  else if(impact>74){P.honors.push('All-Region ('+CLASSES[P.gradeIdx]+' yr)')}
  if(impact>92&&P.gradeIdx>=2)P.honors.push('State Player of the Year');
  recruit(impact);

  const room=P.potential-o;
  POSITIONS[P.pos].key.concat(['awareness','strength']).forEach(function(k){
    P.attrs[k]=clamp(P.attrs[k]+rnd(2,5)+(room>12?2:0)+Math.round(share*1.5));
  });
  if(P.gradeIdx<3){P.height+=rnd(0,1);P.weight+=rnd(5,14)}
  P.morale=clamp(P.morale+(s.result==='STATE CHAMPIONS'?6:-2)+(share>0.6?4:-3),1,100);
  P.trainPoints+=4;P.age++;P.gradeIdx++;P.out=0;
  if(P.gradeIdx>3){P.phase='signing';log('<b>Senior season is over.</b> Time to pick a school.')}
  else{makeSchedule();log('<b>'+CLASSES[P.gradeIdx]+' year</b> begins. New 10-game schedule.')}
}

/* ===== RECRUITING ===== */
function recruit(impact){
  const sc=impact+(P.potential-ovr())*0.4+STATES[P.state].pull*1.1+(50-P.schoolRank)*0.12+P.stateTitles*4+P.gradeIdx*2;
  P.stars=sc>108?5:sc>98?4:sc>86?3:sc>74?2:1;
  P.natRank=P.stars>=4?rnd(1,P.stars===5?32:300):(P.stars===3?rnd(300,1200):null);
  const inState=STATES[P.state].schools;
  let pool=P.stars===5?BLUECHIP.concat(POWER):P.stars===4?BLUECHIP.slice(8).concat(POWER):
    P.stars===3?POWER.concat(MIDMAJOR):P.stars===2?MIDMAJOR:MIDMAJOR.slice(20);
  pool=pool.concat(inState);
  const n=[0,1,2,4,7][Math.min(4,P.stars)]+(P.stateTitles>0?2:0)+rnd(0,2);
  let added=0;
  for(let i=0;i<n*4&&added<n;i++){const sch=pick(pool);if(P.offers.indexOf(sch)<0){P.offers.push(sch);added++}}
  inState.forEach(function(sch){if(P.stateTitles>0&&P.offers.indexOf(sch)<0&&Math.random()<0.5)P.offers.push(sch)});
  log(added?'Picked up <b>'+added+' new offer'+(added>1?'s':'')+'</b> — now a <b>'+P.stars+'-star</b> ('+P.offers.length+' total).'
    :'No new offers this cycle. Still a '+P.stars+'-star.');
}
function commit(){
  if(!commitDD||!commitDD.value)return;
  const sch=commitDD.value;
  P.committedTo=sch;P.phase='college';P.done=true;
  const tier=BLUECHIP.indexOf(sch)>-1?'blue-chip':POWER.indexOf(sch)>-1?'power-conference':'mid-major';
  log('<b>COMMITTED to '+sch+'</b> ('+tier+') — '+P.stars+'-star, '+P.offers.length+' D1 offers, '+P.stateTitles+' state title'+(P.stateTitles===1?'':'s')+'.');
  log('High school career complete. College is next.');
  render();
}

/* ===== ACTIONS ===== */
function train(){
  if(P.done)return;
  if(P.trainPoints<=0){log('No training points left.');return render()}
  const t=pick(POSITIONS[P.pos].key.concat(['awareness','durability','strength']));
  const gain=rnd(2,4);P.attrs[t]=clamp(P.attrs[t]+gain);P.trainPoints--;
  log('Training: <b>'+t+' +'+gain+'</b>.');render();
}
function advance(){
  if(P.done||P.phase!=='hs')return;
  if(P.week<P.schedule.length)playGame();else endSeason();
  render();
}

/* ===== RENDER ===== */
function log(t){P.log.unshift(t)}
function row(a,b){return '<div class="stat"><span>'+a+'</span><span>'+b+'</span></div>'}
function render(){
  const o=ovr(),grade=P.gradeIdx>3?'Senior (done)':CLASSES[P.gradeIdx];
  el('hdr').textContent=P.first+' '+P.last+' / '+P.pos+' / '+P.stars+'-star / OVR '+o;
  el('bio').innerHTML=row('Name',P.first+' '+P.last)+row('Position',P.pos+' - '+P.arch)+row('Class',grade)+
    row('Age',P.age)+row('Size',Math.floor(P.height/12)+"'"+(P.height%12)+'" / '+P.weight+' lb')+
    row('High school',P.school)+row('State',P.state+' (#'+P.schoolRank+' nationally)')+
    row('Overall',o)+row('Potential',P.potential);

  el('attrs').innerHTML=ATTRS.map(function(k){
    const v=P.attrs[k],hot=POSITIONS[P.pos].key.indexOf(k)>-1;
    return '<div class="stat"><span>'+(hot?'* ':'')+k+'</span><span class="'+(v>=80?'good':v>=60?'mid':'poor')+'">'+v+'</span></div><div class="bar"><i style="width:'+v+'%"></i></div>';
  }).join('');

  const nxt=P.schedule[P.week];
  el('status').innerHTML=row('Phase',P.phase==='hs'?grade+' season':P.phase==='signing'?'Signing day':'Committed')+
    row('Record',P.w+'-'+P.l)+row('Next game',nxt?nxt.opp:'—')+
    row('State titles',P.stateTitles)+row('D1 offers',P.offers.length)+
    row('Morale',P.morale)+row('Training pts',P.trainPoints)+row('Committed to',P.committedTo||'—');

  const b=el('actBtn');
  b.textContent=P.phase!=='hs'?'High school over':(nxt?(nxt.type==='reg'?'Play Week '+(P.week+1):'Play '+PLAYOFF_NAMES[nxt.round]):'End '+grade+' season');
  b.disabled=P.phase!=='hs';

  const cb=el('commitBox');
  if(P.phase==='signing'&&P.offers.length){cb.classList.remove('hide');if(!commitDD)commitDD=Dropdown(el('commitSel'),P.offers.slice())}
  else cb.classList.add('hide');

  el('recruit').innerHTML=row('Stars',P.stars+'-star')+row('National rank',P.natRank?'#'+P.natRank:'unranked')+
    row('State pull',STATES[P.state].pull+'/10');
  el('offers').innerHTML=P.offers.length?P.offers.map(function(s){
    const t=BLUECHIP.indexOf(s)>-1?'good':POWER.indexOf(s)>-1?'mid':'poor';
    return '<div class="stat"><span>'+s+'</span><span class="'+t+'">'+(t==='good'?'blue chip':t==='mid'?'power':'mid-major')+'</span></div>';
  }).join(''):'<div class="dim">No offers yet.</div>';

  /* current-season game log */
  el('glTitle').textContent=grade+' game log';
  const gcols=P.pos==='QB'?['wk','opp','res','score','cmp','att','pass_yds','td','int','rush_yds','note']
    :P.pos==='RB'?['wk','opp','res','score','car','rush_yds','rec','rec_yds','td','note']
    :['wk','opp','res','score','tgt','rec','rec_yds','td','note'];
  el('games').innerHTML=P.games.length
    ?'<tr>'+gcols.map(function(c){return '<th>'+c.replace(/_/g,' ')+'</th>'}).join('')+'</tr>'+
     P.games.map(function(g){return '<tr>'+gcols.map(function(c){
       let v=g[c]===undefined?'—':g[c];
       if(c==='res')v='<span class="'+(g.res==='W'?'w':g.res==='L'?'l':'dim')+'">'+v+'</span>';
       return '<td>'+v+'</td>'}).join('')+'</tr>'}).join('')
    :'<tr><td class="dim">No games played yet.</td></tr>';

  const T={};
  P.seasons.forEach(function(s){Object.keys(s).forEach(function(k){
    if(typeof s[k]==='number'&&['age','ovr'].indexOf(k)<0)T[k]=(T[k]||0)+s[k];
  })});
  const tk=Object.keys(T);
  el('totals').innerHTML=tk.length?tk.map(function(k){return row(k.replace(/_/g,' '),T[k])}).join(''):'<div class="dim">Nothing yet — finish a season.</div>';
  el('honors').innerHTML=P.honors.length?P.honors.map(function(h){return '<div class="stat"><span>'+h+'</span></div>'}).join(''):'<div class="dim">None yet.</div>';

  const cols=['grade','age','ovr','gp','record','result'],seen=[];
  P.seasons.forEach(function(s){Object.keys(s).forEach(function(k){if(cols.indexOf(k)<0&&seen.indexOf(k)<0)seen.push(k)})});
  const all=cols.concat(seen);
  el('seasons').innerHTML=P.seasons.length
    ?'<tr>'+all.map(function(c){return '<th>'+c.replace(/_/g,' ')+'</th>'}).join('')+'</tr>'+
     P.seasons.map(function(s){return '<tr>'+all.map(function(c){return '<td>'+(s[c]===undefined?'—':s[c])+'</td>'}).join('')+'</tr>'}).join('')
    :'<tr><td class="dim">No seasons played.</td></tr>';

  el('log').innerHTML=P.log.map(function(l){return '<div>'+l+'</div>'}).join('');
}
