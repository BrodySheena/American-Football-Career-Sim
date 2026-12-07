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
    stateTitles:0,stars:1,natRank:null,committedTo:null,done:false};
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

/* ===== LIVE GAME ENGINE (play by play) ===== */
let G=null;
const QTR_LEN=720;
function startGame(){
  const gm=P.schedule[P.week];
  G={gm:gm,us:0,them:0,qtr:1,clock:QTR_LEN,pos:'us',ball:25,down:1,togo:10,
     st:{},plays:[],over:false,fin:false,sat:P.out>0,
     snaps:Math.min(1,0.25+roleShare()*0.85)};
  if(G.sat){P.out--;pb('You are inactive today (injury). Watching from the sideline.','bad')}
  pb('<b>Kickoff.</b> '+P.school+' vs '+gm.opp+'.');
  el('gameday').classList.remove('hide');
  renderGame();
}
function pb(t,c){G.plays.unshift({t:t,c:c||''})}
function clockStr(){const m=Math.floor(G.clock/60),x=G.clock%60;return 'Q'+G.qtr+' '+m+':'+(x<10?'0':'')+x}
function spotStr(){
  const d=G.pos==='us'?G.ball:100-G.ball;
  return d===50?'midfield':(d<50?'own '+d:'opp '+(100-d));
}
function downStr(){
  if(G.over)return 'FINAL';
  const o=['1st','2nd','3rd','4th'][G.down-1];
  const gl=G.ball+G.togo>=100;
  return (G.pos==='us'?'':'DEF ')+o+' & '+(gl?'goal':G.togo)+' — '+spotStr();
}
function tick(n){G.clock-=n;if(G.clock<=0){
  if(G.qtr>=4){G.clock=0;endGame();return}
  G.qtr++;G.clock=QTR_LEN;pb('<b>End of quarter.</b>');
  if(G.qtr===3){G.pos='us';G.ball=25;G.down=1;G.togo=10;pb('Second-half kickoff — '+P.school+' ball.')}
}}
function add(k,v){G.st[k]=(G.st[k]||0)+v}
function flip(newOwnYards,msg,cls){
  G.pos=G.pos==='us'?'them':'us';G.ball=clamp(newOwnYards,1,99);G.down=1;G.togo=10;
  if(msg)pb(msg,cls);
}
function score(who,pts,how){
  if(who==='us')G.us+=pts;else G.them+=pts;
  pb('<b>'+(who==='us'?P.school:G.gm.opp)+' '+how+'</b> — '+G.us+'-'+G.them,who==='us'?'big':'bad');
  G.pos=who==='us'?'them':'us';G.ball=25;G.down=1;G.togo=10;
}
function advanceBall(y,desc,cls){
  G.ball+=y;
  if(G.ball>=100){score(G.pos,7,'TOUCHDOWN'+(G.pos==='us'?'':''));if(G.pos==='us'||true){}
    return}
  G.togo-=y;
  if(G.togo<=0){G.down=1;G.togo=Math.min(10,100-G.ball);pb(desc+' <b>First down.</b>',cls)}
  else{G.down++;
    if(G.down>4){flip(100-G.ball,desc+' <b>Turnover on downs.</b>',G.pos==='us'?'bad':'big')}
    else pb(desc,cls)}
}
function fourthDown(){
  const toGoal=100-G.ball;
  if(toGoal<=38){
    const dist=toGoal+17,p=Math.max(0.25,0.97-dist*0.013);
    tick(rnd(6,12));
    if(Math.random()<p){score(G.pos,3,'FIELD GOAL ('+dist+' yds)')}
    else{flip(100-G.ball,'Missed '+dist+'-yard field goal.',G.pos==='us'?'bad':'')}
    return true;
  }
  if(G.togo<=2&&G.ball>55)return false;
  const punt=rnd(33,52);tick(rnd(8,14));
  let spot=100-(G.ball+punt);
  if(spot<=0)spot=20;
  flip(spot,'Punt '+punt+' yards.',''); return true;
}
function ourPlay(){
  const share=roleShare(),a=P.attrs;
  let pass = P.pos==='QB'?Math.random()<0.55 : P.pos==='RB'?Math.random()<0.42 : Math.random()<0.68;
  if(G.togo>=8&&Math.random()<0.25)pass=true;
  if(G.togo<=2&&Math.random()<0.5)pass=false;
  const mine=!G.sat&&Math.random()<G.snaps;
  if(pass){
    const iAmQB=mine&&P.pos==='QB';
    const targeted=mine&&(P.pos==='WR'||P.pos==='TE')&&Math.random()<0.22+share*0.55;
    const rbTarget=mine&&P.pos==='RB'&&Math.random()<0.12+share*0.2;
    if(iAmQB&&Math.random()<0.055){tick(rnd(20,30));add('sacks_taken',1);
      const loss=rnd(4,9);G.ball=Math.max(1,G.ball-loss);G.togo+=loss;G.down++;
      if(G.down>4){flip(100-G.ball,'Sacked for '+loss+'. <b>Turnover on downs.</b>','bad');return}
      pb('Sacked for a loss of '+loss+'.','bad');return}
    if(iAmQB&&Math.random()<Math.max(0.012,0.05-a.accuracy/2200)){
      tick(rnd(15,25));add('att',1);add('int',1);
      flip(rnd(25,70),'<b>INTERCEPTED.</b> Picked off by '+G.gm.opp+'.','bad');return}
    const recHands=targeted||rbTarget?a.hands:60;
    const comp=Math.min(0.84,0.33+a.accuracy/250+recHands/420+share*0.05);
    const good=Math.random()<comp;
    if(iAmQB)add('att',1);
    if(targeted||rbTarget)add('tgt',1);
    if(good){
      let y=rnd(3,13)+Math.round(a.routes/26)+Math.round(a.speed/30);
      if(Math.random()<0.1)y+=rnd(12,45);
      if(iAmQB){add('cmp',1);add('pass_yds',y)}
      if(targeted){add('rec',1);add('rec_yds',y)}
      if(rbTarget){add('rec',1);add('rec_yds',y)}
      tick(rnd(28,44));
      const who=targeted||rbTarget?'<b>'+P.last+'</b>':'a receiver';
      const td=G.ball+y>=100;
      if(td&&(iAmQB||targeted||rbTarget))add('td',1);
      advanceBall(y,'Pass complete to '+who+' for '+y+' yards.',y>=20?'big':'');
    }else{
      tick(rnd(19,27));
      tick(0);pb('Pass incomplete'+(targeted?' intended for <b>'+P.last+'</b>':'')+'.','');
      G.togo=G.togo;G.down++;
      if(G.down>4){flip(100-G.ball,'<b>Turnover on downs.</b>','bad')}
    }
  }else{
    const carry=mine&&(P.pos==='RB'?Math.random()<0.5+share*0.42:P.pos==='QB'?Math.random()<0.1+a.speed/400:false);
    let y=rnd(-3,7)+Math.round((a.speed+a.agility+a.power)/70);
    if(!carry)y=rnd(-2,8);
    if(Math.random()<0.07)y+=rnd(10,40);
    if(carry){
      if(P.pos==='RB'){add('car',1);add('rush_yds',y)}else{add('rush_yds',y)}
      if(Math.random()<0.012){tick(rnd(20,30));add('fum',1);
        flip(100-(G.ball+y),'<b>FUMBLE.</b> '+G.gm.opp+' recovers.','bad');return}
    }
    tick(rnd(33,47));
    if((G.ball+y>=100)&&carry)add('td',1);
    advanceBall(y,(carry?'<b>'+P.last+'</b>':'Run')+' for '+y+' yards.',y>=20?'big':'');
  }
}
function theirPlay(){
  const s=G.gm.str;
  if(Math.random()<0.04){tick(rnd(18,28));
    flip(100-G.ball,'<b>TURNOVER.</b> '+P.school+' takes it away.','big');return}
  let y=rnd(-3,9)+Math.round(s/11);
  if(Math.random()<0.07)y+=rnd(10,35);
  tick(rnd(30,45));
  advanceBall(y,G.gm.opp+' gains '+y+' yards.',y>=25?'bad':'');
}
function nextPlay(){
  if(!G||G.over)return;
  if(G.down===4){if(fourthDown()){renderGame();return}}
  if(G.pos==='us')ourPlay();else theirPlay();
  if(!G.over&&G.clock<=0&&G.qtr>=4)endGame();
  renderGame();
}
function simDrive(){
  if(!G||G.over)return;
  const who=G.pos;let guard=0;
  while(!G.over&&G.pos===who&&guard++<60){
    if(G.down===4){if(fourthDown())break}
    if(G.pos==='us')ourPlay();else theirPlay();
    if(!G.over&&G.clock<=0&&G.qtr>=4){endGame();break}
  }
  renderGame();
}
function simGame(){
  if(!G||G.over)return;
  let guard=0;
  while(!G.over&&guard++<600){
    if(G.down===4){if(fourthDown())continue}
    if(G.pos==='us')ourPlay();else theirPlay();
    if(!G.over&&G.clock<=0&&G.qtr>=4)endGame();
  }
  renderGame();
}
let autoTimer=null,autoSpeed=0;
function setSpeed(n){
  autoSpeed=n;
  if(autoTimer){clearInterval(autoTimer);autoTimer=null}
  if(n>0&&G&&!G.over){autoTimer=setInterval(function(){
    if(!G||G.over){setSpeed(0);return}
    nextPlay();
  },Math.round(1200/n))}
  paintSpeeds();
}
function paintSpeeds(){
  [[1,'spd1'],[2,'spd2'],[4,'spd4'],[0,'spd0']].forEach(function(p){
    const b=el(p[1]);if(!b)return;
    b.classList.toggle('on',autoSpeed===p[0]);
    b.disabled=!G||G.over;
  });
}
function endGame(){
  G.over=true;
  if(autoTimer){clearInterval(autoTimer);autoTimer=null;autoSpeed=0}
  pb('<b>FINAL:</b> '+P.school+' '+G.us+', '+G.gm.opp+' '+G.them,G.us>G.them?'big':'bad');
}
function finalizeGame(){
  const gm=G.gm,won=G.us>G.them;
  const row=Object.assign({wk:gm.type==='reg'?'W'+(P.week+1):PLAYOFF_NAMES[gm.round],opp:gm.opp,
    res:G.sat?'DNP':(won?'W':'L'),score:G.us+'-'+G.them},G.st);
  if(G.sat)row.note='injured';
  if(won)P.w++;else P.l++;
  P.games.push(row);P.week++;
  log(row.wk+' '+(won?'<span class="w">W</span>':'<span class="l">L</span>')+' '+G.us+'-'+G.them+' vs '+gm.opp+(G.sat?' (did not play)':' — '+statLine(row))+'.');
  if(!G.sat&&Math.random()<0.035+(100-P.attrs.durability)/1600){
    P.out=rnd(1,3);P.attrs.durability=clamp(P.attrs.durability-rnd(1,3));
    log('<b>Banged up</b> after the game — out '+P.out+' game'+(P.out>1?'s':'')+'.');
  }
  G=null;setSpeed(0);
  el('gameday').classList.add('hide');
  afterGame(gm,won);
  render();
}
function statLine(r){
  if(P.pos==='QB')return (r.cmp||0)+'/'+(r.att||0)+', '+(r.pass_yds||0)+' yds, '+(r.td||0)+' TD, '+(r.int||0)+' INT';
  if(P.pos==='RB')return (r.car||0)+' car, '+(r.rush_yds||0)+' yds, '+(r.rec||0)+' rec, '+(r.td||0)+' TD';
  return (r.rec||0)+'/'+(r.tgt||0)+', '+(r.rec_yds||0)+' yds, '+(r.td||0)+' TD';
}
function afterGame(gm,won){
  if(gm.type==='reg'&&P.week===10){
    if(P.w>=6){P.schedule.push({opp:pick(SCHOOL_WORDS)+' '+pick(SCHOOL_SUFFIX),str:rnd(22,40),type:'playoff',round:0});
      log('<b>Playoffs.</b> '+P.w+'-'+P.l+' is good enough — state bracket is in.')}
    else log('<b>Season over</b> at '+P.w+'-'+P.l+'. No playoffs.');
  } else if(gm.type==='playoff'){
    if(won&&gm.round===3){P.stateTitles++;P.honors.push('State Champion ('+CLASSES[P.gradeIdx]+' yr)');
      P.morale=clamp(P.morale+14,1,100);log('<b>STATE CHAMPIONS.</b>')}
    else if(won){P.schedule.push({opp:pick(SCHOOL_WORDS)+' '+pick(SCHOOL_SUFFIX),str:rnd(24+gm.round*3,44),type:'playoff',round:gm.round+1});
      log('Advance to the <b>'+PLAYOFF_NAMES[gm.round+1]+'</b>.')}
    else log('Knocked out in the <b>'+PLAYOFF_NAMES[gm.round]+'</b>.');
  }
}
function renderGame(){
  if(!G)return;
  el('sbUs').textContent=P.school;el('sbThem').textContent=G.gm.opp;
  el('sbUsScore').textContent=G.us;el('sbThemScore').textContent=G.them;
  el('sbClock').textContent=G.over?'FINAL':clockStr();
  el('sbDown').textContent=downStr();
  el('ezL').textContent=P.school;el('ezR').textContent=G.gm.opp;
  const x=G.pos==='us'?G.ball:100-G.ball;
  const bm=el('ballMark');
  bm.style.left=x+'%';
  bm.setAttribute('data-lbl',(G.pos==='us'?'US ':'OPP ')+spotStr().toUpperCase());
  const keys=P.pos==='QB'?['cmp','att','pass_yds','td','int','rush_yds','sacks_taken']
    :P.pos==='RB'?['car','rush_yds','rec','rec_yds','td','fum']
    :['tgt','rec','rec_yds','td'];
  el('liveStats').innerHTML=G.sat?'<div class="dim">Inactive — injured.</div>'
    :keys.map(function(k){return row(k.replace(/_/g,' '),G.st[k]||0)}).join('')
      +row('snap share',Math.round(G.snaps*100)+'%');
  el('pbp').innerHTML=G.plays.map(function(p){return '<div class="'+p.c+'">'+p.t+'</div>'}).join('');
  ['pbPlay','pbDrive','pbGame'].forEach(function(id){el(id).disabled=G.over});
  paintSpeeds();
  renderSide();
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
  if(P.gradeIdx<2){
    log('Graded out as a <b>'+P.stars+'-star</b>. Programs can\'t offer underclassmen yet — camps and film only.');
    return;
  }
  if(P.stars<3){
    log('Still a <b>'+P.stars+'-star</b>. No D1 program is offering at that grade — keep producing.');
    return;
  }
  const inState=STATES[P.state].schools;
  let pool=P.stars===5?BLUECHIP.concat(POWER):P.stars===4?BLUECHIP.slice(10).concat(POWER):POWER.slice(20).concat(MIDMAJOR);
  pool=pool.concat(P.stars>=3?inState:[]);
  const n=[0,0,0,2,4,7][Math.min(5,P.stars)]+(P.stateTitles>0?2:0)+rnd(0,2);
  let added=0;
  for(let i=0;i<n*4&&added<n;i++){const sch=pick(pool);if(P.offers.indexOf(sch)<0){P.offers.push(sch);added++}}
  inState.forEach(function(sch){if(P.stars>=4&&P.stateTitles>0&&P.offers.indexOf(sch)<0&&Math.random()<0.5)P.offers.push(sch)});
  log(added?'Picked up <b>'+added+' new offer'+(added>1?'s':'')+'</b> as a <b>'+P.stars+'-star</b> ('+P.offers.length+' total).'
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
  log('Put in offseason work — you came back sharper.');render();
}
function advance(){
  if(P.done||P.phase!=='hs')return;
  if(G){if(G.over)finalizeGame();return}
  if(P.week<P.schedule.length)startGame();else{endSeason();render()}
}

/* ===== RENDER ===== */
function log(t){P.log.unshift(t)}
function row(a,b){return '<div class="stat"><span>'+a+'</span><span>'+b+'</span></div>'}
function starIcons(n){let s='';for(let i=1;i<=5;i++)s+=i<=n?'\u2605':'<span class="off">\u2605</span>';return '<span class="stars">'+s+'</span>'}
function renderSide(){renderStatic()}
function render(){renderStatic();if(G)renderGame2()}
function renderGame2(){}
function renderStatic(){
  const o=ovr(),grade=P.gradeIdx>3?'Senior (done)':CLASSES[P.gradeIdx];
  el('hdr').innerHTML=P.first+' '+P.last+' / '+P.pos+' / '+starIcons(P.stars)+' / OVR '+o;
  el('bio').innerHTML=row('Name',P.first+' '+P.last)+row('Position',P.pos+' - '+P.arch)+row('Class',grade)+
    row('Age',P.age)+row('Size',Math.floor(P.height/12)+"'"+(P.height%12)+'" / '+P.weight+' lb')+
    row('High school',P.school)+row('State',P.state+' (#'+P.schoolRank+' nationally)')+
    row('Overall',o)+row('Potential',P.potential);

  const nxt=P.schedule[P.week];
  el('status').innerHTML=row('Phase',P.phase==='hs'?grade+' season':P.phase==='signing'?'Signing day':'Committed')+
    row('Record',P.w+'-'+P.l)+row('Next game',nxt?nxt.opp:'—')+
    row('State titles',P.stateTitles)+row('D1 offers',P.offers.length)+
    row('Morale',P.morale)+row('Training pts',P.trainPoints)+row('Committed to',P.committedTo||'—');

  const b=el('actBtn');
  if(G){b.textContent=G.over?'Finish game':'Game in progress';b.disabled=!G.over}
  else{b.textContent=P.phase!=='hs'?'High school over':(nxt?(nxt.type==='reg'?'Start Week '+(P.week+1)+' vs '+nxt.opp:'Start '+PLAYOFF_NAMES[nxt.round]):'End '+grade+' season');
    b.disabled=P.phase!=='hs'}

  const cb=el('commitBox');
  if(P.phase==='signing'&&P.offers.length){cb.classList.remove('hide');if(!commitDD)commitDD=Dropdown(el('commitSel'),P.offers.slice())}
  else cb.classList.add('hide');

  el('recruit').innerHTML=row('Stars',starIcons(P.stars))+row('National rank',P.natRank?'#'+P.natRank:'unranked')+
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
