// COVER CLICK - confetti + hearts + reveal
document.getElementById('cover').addEventListener('click',function(){
  launchConfetti();
  this.style.display='none';
  document.getElementById('scene').classList.add('on');
  window.scrollTo(0,0);
  // Start music immediately within user gesture (no delay to avoid autoplay policy block)
  try{buildMusic().then(function(){
    playing=true;document.getElementById('mu').classList.add('on');document.getElementById('mu').textContent='🎵';
  }).catch(function(){})}catch(e){}
  initParticles();
  setTimeout(function(){document.getElementById('paperPlane').classList.add('visible')},2000);
});

// MUSIC
let playing=false,ac=null,mg=null,allOsc=[];
async function getAC(){if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)()}if(ac.state==='suspended')await ac.resume();return ac}
function pianoNote(c,freq,start,dur,vol){const o=c.createOscillator();o.type='sine';o.frequency.value=freq;const o2=c.createOscillator();o2.type='triangle';o2.frequency.value=freq*1.001;const g=c.createGain();const g2=c.createGain();g.gain.setValueAtTime(0,start);g.gain.linearRampToValueAtTime(vol,start+.02);g.gain.setValueAtTime(vol,start+dur*.7);g.gain.exponentialRampToValueAtTime(.001,start+dur);g2.gain.setValueAtTime(0,start);g2.gain.linearRampToValueAtTime(vol*.35,start+.01);g2.gain.setValueAtTime(vol*.35,start+dur*.5);g2.gain.exponentialRampToValueAtTime(.001,start+dur);o.connect(g);g.connect(mg);o2.connect(g2);g2.connect(mg);o.start(start);o.stop(start+dur+.02);o2.start(start);o2.stop(start+dur+.02);allOsc.push({o,o2,g,g2})}
async function buildMusic(){const c=await getAC();mg=c.createGain();mg.gain.value=0;mg.connect(c.destination);allOsc=[];const ch=[[146.83,220,293.66,369.99],[110,164.81,220,293.66],[123.47,185,246.94,369.99],[92.5,185,246.94,369.99],[98,196,293.66,392],[146.83,220,293.66,369.99],[98,196,293.66,392],[110,164.81,220,293.66]];const melody=[293.66,329.63,369.99,392,369.99,329.63,293.66,246.94,293.66,369.99,440,392,369.99,329.63,293.66,329.63,369.99,392,369.99,329.63,293.66,246.94,293.66,369.99,392,440,369.99,329.63,293.66,246.94,261.63,293.66,246.94,293.66,329.63,293.66,246.94,220];let ci=0,mi=0;function playBar(){if(!ac||ac.state==='closed')return;const t=c.currentTime;const bar=ch[ci%8];pianoNote(c,bar[0],t,2.0,.022);bar.forEach((f,i)=>{if(i>0)pianoNote(c,f,t+i*0.12,1.8-i*0.15,.01-i*.0015)});const melFreq=melody[mi%melody.length];pianoNote(c,melFreq,t+.2,1.6,.028);if(ci%2===0)pianoNote(c,melFreq*2,t+.3,1.2,.006);ci++;mi++}playBar();const mainLoop=setInterval(playBar,2000);const bo=c.createOscillator();bo.type='sine';bo.frequency.value=73.42;const bg=c.createGain();bg.gain.value=.006;bo.connect(bg);bg.connect(mg);bo.start();allOsc.push({o:bo,g:bg});const sparkleInt=setInterval(function(){if(!playing||!ac||ac.state==='closed')return;const f=[440,493.88,554.37,587.33,659.25][Math.floor(Math.random()*5)];pianoNote(c,f,ac.currentTime,.5,.004)},4000);mg.gain.setTargetAtTime(.04,c.currentTime,5);allOsc.push({loop:mainLoop,sparkle:sparkleInt})}
function stopMusic(){allOsc.forEach(function(x){try{x.o.stop()}catch(e){};try{x.o2.stop()}catch(e){};try{x.g.disconnect()}catch(e){};try{x.g2.disconnect()}catch(e){};if(x.loop)clearInterval(x.loop);if(x.sparkle)clearInterval(x.sparkle)});allOsc=[];if(mg&&ac&&ac.state!=='closed'){mg.gain.setTargetAtTime(0,ac.currentTime,.4);setTimeout(function(){if(ac&&ac.state!=='closed')ac.close();ac=null;mg=null},600)}else{ac=null;mg=null}}
async function toggleMusic(){const mu=document.getElementById('mu');if(playing){stopMusic();playing=false;mu.classList.add('off');mu.classList.remove('on');mu.textContent='🎵'}else{await buildMusic();playing=true;mu.classList.remove('off');mu.classList.add('on');mu.textContent='🎵'}}

// SOUNDS
let sfxCtx=null;async function sfx(){if(!sfxCtx){sfxCtx=new(window.AudioContext||window.webkitAudioContext)()}if(sfxCtx.state==='suspended')await sfxCtx.resume();return sfxCtx}
function playS(type){sfx().then(function(c){const t=c.currentTime,o=c.createOscillator(),g=c.createGain();g.connect(c.destination);o.connect(g);if(type==='bell'){o.type='sine';o.frequency.setValueAtTime(800,t);o.frequency.setValueAtTime(1200,t+.04);o.frequency.setValueAtTime(800,t+.12);o.frequency.setValueAtTime(1000,t+.18);g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+.5);o.start(t);o.stop(t+.55)}else if(type==='game'){o.type='square';o.frequency.setValueAtTime(300,t);o.frequency.setValueAtTime(200,t+.12);o.frequency.setValueAtTime(150,t+.24);o.frequency.setValueAtTime(100,t+.36);g.gain.setValueAtTime(.06,t);g.gain.exponentialRampToValueAtTime(.001,t+.5);o.start(t);o.stop(t+.55)}else if(type==='tv'){o.type='sawtooth';for(let i=0;i<12;i++)o.frequency.setValueAtTime(200+Math.random()*500,t+i*.02);g.gain.setValueAtTime(.02,t);g.gain.exponentialRampToValueAtTime(.001,t+.35);o.start(t);o.stop(t+.4)}else if(type==='bubble'){o.type='sine';o.frequency.setValueAtTime(500,t);o.frequency.exponentialRampToValueAtTime(1000,t+.08);g.gain.setValueAtTime(.08,t);g.gain.exponentialRampToValueAtTime(.001,t+.16);o.start(t);o.stop(t+.18)}else if(type==='boing'){o.type='sine';o.frequency.setValueAtTime(200,t);o.frequency.exponentialRampToValueAtTime(550,t+.12);o.frequency.exponentialRampToValueAtTime(180,t+.25);g.gain.setValueAtTime(.08,t);g.gain.exponentialRampToValueAtTime(.001,t+.35);o.start(t);o.stop(t+.4)}}).catch(function(e){console.warn('音效播放失败:',e)})}

// ====== HUGE STAR WISH POOL (60+ varieties, fully random) ======
const starWishPool=[
  '天天开心','暴富暴美','健康平安','遇到真爱','升职加薪','环游世界',
  '养只猫咪','吃遍天下','考试全过','睡到自然醒','被宠爱','永远可爱',
  '心想事成','万事如意','梦想成真','前程似锦','好运连连','笑口常开',
  '无忧无虑','自由自在','万事胜意','星河长明','光芒万丈','所向披靡',
  '乘风破浪','春暖花开','金玉满堂','马到成功','顺心顺意','大吉大利',
  '喜从天降','岁岁平安','福气满满','遇见美好','温柔以待','爱与被爱',
  '不负韶华','未来可期','平安喜乐','得偿所愿','诸事顺遂','喜乐无忧',
  '一往无前','岁月静好','天生好运','元气满满','事事顺心','吉祥如意',
  '如意吉祥','财源广进','步步高升','花开富贵','风生水起','蒸蒸日上',
  '鹏程万里','福星高照','紫气东来','美梦成真','锦鲤附体','欧气满满',
  '好運爆棚','锦上添花','十全十美','红红火火','如鱼得水','心想事成',
  '光吃不胖','一夜暴富','躺着赚钱','抽卡必中','开箱必欧','永不加班'
];

// ====== DANDE BACKUP POOL (for padding when not enough star wishes) ======
const dandeBackupPool=[
  '天天开心','万事如意','心想事成','美梦成真','平安喜乐','无忧无虑',
  '自由自在','好运连连','健康幸福','未来可期','前程似锦','岁岁平安',
  '笑口常开','福气满满','马到成功','顺心顺意','大吉大利','喜从天降',
  '遇见美好','温柔以待','星河长明','光芒万丈','所向披靡','乘风破浪',
  '爱与被爱','春暖花开','金玉满堂','梦想成真','暴富暴美','被宠爱',
  '永远可爱','环游世界','吃遍天下','睡到自然醒','升职加薪','考试全过',
  '得偿所愿','诸事顺遂','喜乐无忧','元气满满','不负韶华','岁月静好',
  '天生好运','花开富贵','紫气东来','锦鲤附体','好運爆棚','红红火火',
  '光吃不胖','一夜暴富','十全十美','躺着赚钱','永不加班','如鱼得水'
];

function shuffle(arr){var b=[...arr];for(var i=b.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
function randomPick(pool,n){var s=shuffle(pool);return s.slice(0,Math.min(n,s.length))}

// TIMELINE
const mem={2000:{c:'#e8b4b8',e:'📺',t:'世纪之交',d:'千禧年钟声敲响。《数码宝贝》开播，太一和阿古兽陪我们冒险。那年我们都是被选召的孩子。'},2001:{c:'#b8c8e8',e:'🎬',t:'千与千寻',d:'《千与千寻》上映。无脸男和小千的故事温暖了全世界。中国加入WTO，世界开始变小。'},2002:{c:'#e8d4b0',e:'🎵',t:'八度空间',d:'周杰伦《八度空间》发布。姚明NBA状元秀。韩日世界杯中国首次出线，举国沸腾。'},2003:{c:'#a8d4d8',e:'📡',t:'非典那年',d:'学校停课、每天量体温。火影海贼柯南陪我们熬过漫长夏天。张国荣离开了。'},2004:{c:'#e8c0a0',e:'🪓',t:'功夫',d:'《功夫》上映，全班模仿斧头帮舞步。刘翔雅典110米栏夺金，亚洲飞人诞生。'},2005:{c:'#d8b8e8',e:'📺',t:'超级女声',d:'全民短信投票！李宇春、周笔畅、张靓颖。那是选秀的黄金年代，玉米凉粉笔迷三足鼎立。'},2006:{c:'#b0d8c0',e:'💻',t:'QQ时代',d:'QQ空间上线。偷菜、抢车位、花藤。德国世界杯齐达内那一头，至今让人唏嘘。'},2007:{c:'#e8d0e0',e:'🎹',t:'不能说的秘密',d:'每个琴房都有人在弹《Secret》。iPhone初代发布，谁也没想到它会改变一切。快乐男声陈楚生夺冠。'},2008:{c:'#e0c0a0',e:'🏅',t:'北京奥运',d:'汶川地震举国同悲。北京奥运会惊艳世界。《北京欢迎你》让所有人团结在一起。金融危机袭来。'},2009:{c:'#c0e0b0',e:'🌾',t:'偷菜元年',d:'微博诞生，全民偷菜到达巅峰。迈克尔·杰克逊猝然离世，震惊世界。魔兽世界巫妖王之怒上线。'},2010:{c:'#b0c8e8',e:'📱',t:'触屏革命',d:'iPhone4改变一切。爱情公寓热播。南非世界杯西班牙夺冠，章鱼保罗封神。人人网还是校内。'},2011:{c:'#e8c8d0',e:'🎤',t:'那些年',d:'《那些年》上映，每个人心里都有一个沈佳宜。微信诞生于广州。乔布斯离开了我们。'},2012:{c:'#d0b8e8',e:'👑',t:'甄嬛元年',d:'《甄嬛传》霸屏，「臣妾做不到啊」。世界末日谣言。微信朋友圈上线。江南style全球洗脑。'},2013:{c:'#a8c8e8',e:'🎮',t:'电竞崛起',d:'LOL S3总决赛，Uzi薇恩一战封神。《爸爸去哪儿》爆火。斯诺登事件震动全球。'},2014:{c:'#b8e0f0',e:'❄️',t:'Let It Go',d:'《冰雪奇缘》Let It Go洗脑全世界。巴西世界杯德国7:1巴西。马航MH370失踪至今成谜。'},2015:{c:'#e8c0a0',e:'🐵',t:'大圣归来',d:'《大圣归来》国漫燃起来了。北京申冬奥成功。巴黎恐袭震动世界。屠呦呦获诺贝尔奖。'},2016:{c:'#e8b8c8',e:'📱',t:'短视频元年',d:'Pokémon GO风靡全球，街上全是抓精灵的人。抖音上线。科比退役战60分。AlphaGo战胜李世石。'},2017:{c:'#c8e8c0',e:'🐔',t:'吃鸡时代',d:'《绝地求生》全民吃鸡。《中国有嘻哈》炸翻夏天。战狼2票房神话。PG One和GAI双冠军。'},2018:{c:'#e8d8e8',e:'🌟',t:'偶像元年',d:'创造101杨超越出圈。IG拿下LPL首个S赛冠军，全国高校宿舍沸腾。金庸先生去世，江湖落幕。'},2019:{c:'#e8b8b0',e:'🔥',t:'哪吒',d:'《哪吒》我命由我不由天，国漫奇迹50亿票房。巴黎圣母院大火。新中国成立70周年大阅兵。'},2020:{c:'#b8e8d0',e:'🏠',t:'居家那年',d:'疫情席卷全球。居家隔离的日子，动物森友会成为避难所。科比去世，无数男孩的青春结束了。'},2021:{c:'#d0c0e8',e:'⚡',t:'原神',d:'原神全球爆火。《双城之战》封神。EDG夺冠！元宇宙元年。教科书级塌房元年。'},2022:{c:'#e8d4b0',e:'⚽',t:'梅西圆梦',d:'世界杯决赛史诗级对决，梅西捧杯圆梦。北京冬奥会冰墩墩出圈。上海那个春天。AI绘画元年。'},2023:{c:'#b8d0e8',e:'🤖',t:'AI元年',d:'ChatGPT横空出世，AI元年真正到来。日本排核污水引发全球争议。淄博烧烤爆火出圈。'},2024:{c:'#e0b898',e:'🐵',t:'黑神话',d:'《黑神话：悟空》发售，国产3A崛起。巴黎奥运会。AI全面融入生活每个角落。'},2025:{c:'#c8c8e8',e:'🌟',t:'AI时代',d:'DeepSeek震动全球科技界。低空经济起飞，无人机物流成为日常。天王星探测计划启动。'},2026:{c:'#e8b8c8',e:'💌',t:'今天',d:'你打开了这封信。六一儿童节快乐。这26年所有回忆都是最好的礼物。欢迎来到今天。'}};
const td=document.getElementById('timeDial');
td.innerHTML='<div class="cosmos-bg"><div class="cb"></div><div class="cb"></div><div class="cb"></div></div><div class="track" id="tlTrack"></div><div class="timeline-progress"><div class="fill" id="tlFill" style="width:0%"></div><div class="dot" id="tlDot" style="left:0%"></div></div><div class="info-panel" id="tlInfo"><span class="ip-year">2000</span><span class="ip-tag">世纪之交</span><div class="ip-desc">《数码宝贝》开播</div></div><div class="hint-line">← 横向滑动 · 穿越星河 →</div>';
const track=document.getElementById('tlTrack'),inner=document.createElement('div');inner.className='track-inner';
const years=Object.keys(mem).map(Number).sort((a,b)=>a-b);let activeYear=2000;
years.forEach(y=>{const m=mem[y];const d=document.createElement('div');d.className='yp';d.dataset.year=y;d.innerHTML='<div class="orb" style="background:radial-gradient(circle at 40% 35%,'+m.c+',rgba(255,255,255,.3));box-shadow:0 0 45px '+m.c+'55"><div class="ripple"></div><span class="spark" style="top:50%;left:50%">✦</span><span class="spark" style="top:50%;left:50%;animation-delay:-1s">✧</span><span class="spark" style="top:50%;left:50%;animation-delay:-2s">·</span><span class="em">'+m.e+'</span><span class="y">'+y+'</span></div><div class="tagline">'+m.t+'</div><div class="evt">'+m.d+'</div>';d.addEventListener('click',function(e){selectYear(y,this,e)});inner.appendChild(d)});track.appendChild(inner);
for(let i=0;i<20;i++){const st=document.createElement('span');st.className='st';st.textContent=['✦','✧','·','★','☆'][i%5];st.style.cssText='left:'+(Math.random()*95)+'%;top:'+(Math.random()*90)+'%;animation-delay:'+(Math.random()*3)+'s';td.querySelector('.cosmos-bg').appendChild(st)}
function selectYear(y,el,ev){activeYear=y;const m=mem[y];const yrs=[...Object.keys(mem).map(Number).sort((a,b)=>a-b)];const pct=((yrs.indexOf(y))/(yrs.length-1))*100;document.getElementById('tlFill').style.width=pct+'%';document.getElementById('tlDot').style.left=pct+'%';document.querySelector('#tlInfo .ip-year').textContent=y;document.querySelector('#tlInfo .ip-tag').textContent=m.t;document.querySelector('#tlInfo .ip-desc').textContent=m.d;document.querySelectorAll('#timeDial .yp').forEach(p=>p.classList.remove('active'));if(el)el.classList.add('active');if(ev){const r=track.getBoundingClientRect();for(let i=0;i<14;i++){const p=document.createElement('span');p.className='tp';p.textContent=['✨','💫','🌟','⭐'][i%4];p.style.cssText='left:'+(ev.clientX-r.left)+'px;top:'+(ev.clientY-r.top)+'px;--tx:'+((Math.random()-.5)*140)+'px;--ty:'+((Math.random()-.5)*140)+'px';td.appendChild(p);setTimeout(()=>p.remove(),900)}}}
var tlDebounce=null;
var tlObserver=new IntersectionObserver(function(es){
  es.forEach(function(e){
    if(e.isIntersecting&&e.intersectionRatio>.4){
      var y=parseInt(e.target.dataset.year);
      if(y&&y!==activeYear){
        clearTimeout(tlDebounce);
        tlDebounce=setTimeout(function(){
          if(y===parseInt(e.target.dataset.year)){
            activeYear=y;var m=mem[y];
            var yrs=Object.keys(mem).map(Number).sort(function(a,b){return a-b});
            var pct=((yrs.indexOf(y))/(yrs.length-1))*100;
            document.getElementById('tlFill').style.width=pct+'%';
            document.getElementById('tlDot').style.left=pct+'%';
            document.querySelector('#tlInfo .ip-year').textContent=y;
            document.querySelector('#tlInfo .ip-tag').textContent=m.t;
            document.querySelector('#tlInfo .ip-desc').textContent=m.d;
            document.querySelectorAll('#timeDial .yp').forEach(function(pp){pp.classList.remove('active')});
            e.target.classList.add('active');
          }
        },100);
      }
    }
  });
},{threshold:[.4],root:track});
document.querySelectorAll('#timeDial .yp').forEach(function(p){tlObserver.observe(p)});
setTimeout(()=>{const first=track.querySelector('[data-year="2000"]');if(first){first.classList.add('active');track.scrollLeft=0}},600);
var tlShootingInt=setInterval(function(){var star=document.createElement('span');star.className='shooting';star.textContent='💫';star.style.cssText='left:'+(Math.random()*80)+'%;top:'+(10+Math.random()*60)+'%;animation-delay:'+(Math.random()*6)+'s';td.appendChild(star);setTimeout(function(){star.remove()},5000)},8000);

// ====== SHOOTING STARS GAME (fully random, huge pool) ======
let starScore=0,starCollected=[],starActive=true,starRound=1;
let collectedAllTime=[];
let starRoundWishes=[]; // current round's 12 wishes (randomly picked)
const sz=document.getElementById('starZone'),ssEl=document.getElementById('starScore'),scEl=document.getElementById('starCollected'),shBtm=document.getElementById('starHintBtm');
sz.addEventListener('contextmenu',e=>e.preventDefault());

function pickRoundWishes(){
  // Pick 12 random unique wishes for this round
  starRoundWishes=randomPick(starWishPool,12);
}

function spawnStar(){
  if(!starActive||starCollected.length>=12)return;
  const star=document.createElement('div');
  star.className='star';
  const wish=starRoundWishes[starCollected.length];
  star.textContent='⭐';
  star.dataset.wish=wish;
  star.style.left=(5+Math.random()*85)+'%';
  const dur=2+Math.random()*3;
  star.style.animationDuration=dur+'s';

  function catchStar(e){
    e.preventDefault();e.stopPropagation();
    if(this.classList.contains('caught'))return;
    this.classList.add('caught');
    const r=sz.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
    const pop=document.createElement('span');pop.className='star-pop';pop.textContent='💫';pop.style.left=x+'px';pop.style.top=y+'px';sz.appendChild(pop);setTimeout(()=>pop.remove(),800);
    const msg=document.createElement('span');msg.className='star-msg';msg.textContent='✨ '+wish;msg.style.left=x+'px';msg.style.top=(y-20)+'px';sz.appendChild(msg);setTimeout(()=>msg.remove(),2000);
    starScore++;ssEl.textContent=starScore;
    starCollected.push(wish);
    if(!collectedAllTime.includes(wish))collectedAllTime.push(wish);
    const tag=document.createElement('span');tag.textContent=wish;scEl.appendChild(tag);
    shBtm.textContent='第'+starRound+'轮 · '+starScore+'/12 · '+collectedAllTime.length+'种星愿已集';
    this.remove();
    updateDandeBadge();
    if(starCollected.length>=12){
      starActive=false;
      shBtm.textContent='🎉 第'+starRound+'轮完成！共集'+collectedAllTime.length+'种星愿';
      updateDandeBadge();
      setTimeout(showReward,800);
    }
  }
  star.addEventListener('mousedown',catchStar);
  star.addEventListener('touchstart',catchStar,{passive:false});
  sz.appendChild(star);
  setTimeout(()=>{if(!star.classList.contains('caught'))star.remove()},(dur+1)*1000);
}

pickRoundWishes();
var starSpawnInterval=setInterval(spawnStar,1200);
spawnStar();

function resetStarGame(){
  clearInterval(starSpawnInterval);
  starScore=0;starCollected=[];starActive=true;starRound++;
  ssEl.textContent='0';scEl.innerHTML='';
  shBtm.textContent='第'+starRound+'轮 · 点击流星收集愿望';
  sz.querySelectorAll('.star').forEach(function(s){s.remove()});
  pickRoundWishes();
  starSpawnInterval=setInterval(spawnStar,1200);
  spawnStar();
}

function updateDandeBadge(){
  const sub=document.getElementById('dandeSub');
  const hint=document.querySelector('.dande-hint');
  clearTimeout(dandeHintTimer); // prevent race with showDande timeout
  if(collectedAllTime.length>0){
    hint.textContent='✨ '+collectedAllTime.length+'颗星愿待实现 · 吹散它们吧';
    sub.innerHTML='你亲手抓住的星愿就藏在这朵蒲公英里——<br>吹一口气，让宇宙<strong style="color:var(--r)">帮你实现</strong>吧';
  }else{
    sub.textContent='抓到星愿后点这里，把祝福吹进风里';
    hint.textContent='先去抓流星再来这里哦';
  }
}

// ====== REWARD OVERLAY ======
const fortunePool=['其实你比自己以为的厉害得多。只是你忘了回头看。','今年会有一个夏天，你坐在某个地方，突然觉得一切都值了。','别着急。好事情都喜欢迟到，但从不缺席。','最近可能有点累了。但你看——你走到了这里。已经很厉害了。','会有一个人出现，让你觉得之前所有的等待都说得通。','你的善良不是软弱。它是一座别人看不见的堡垒。','下半年会有一次说走就走的冲动。听从它。','你偷偷努力的那些事，快要被人看到了。','别太焦虑了。你看去年担心的那些事，后来不都过去了？','今年秋天你会学到一样东西，然后发现自己其实挺有天赋的。','会有个老朋友突然联系你。接电话。','你现在走的路是对的。虽然看起来绕了一点。','给自己放个假吧。你已经连续努力很久了。','你笑起来的时候最好看了。多笑笑。','今年你会做一件以前不敢做的事。然后发现也就那样。','家人比你以为的更以你为荣。','有个答案你找很久了。今年会找到的。','大胆一点。最坏的结果不过是回到现在——而现在也不差。','你值得那些正在向你走来的好事。别躲。','明年今日回头看，你会发现今天担心的事根本不算什么。'];
const blessPool=['希望你今天吃到好吃的东西，遇到让你笑出声的人。','做一个快乐的大人吧。不用太完美的那种。','愿你永远有闲心看夕阳，有胃口吃火锅，有勇气说真话。','你不必成为谁的太阳。做一颗星星，自己发光就好。','愿你累了就歇，困了就睡，想哭就哭。这不叫脆弱。','希望有人懂你的欲言又止，也有人接住你的词不达意。','愿你拥有很多「今天真好啊」的时刻。','别怕变老。你只是从可爱变成了更可爱。','希望你赚的钱够花，爱的人够好，做的事够喜欢。','愿你像小时候一样——摔倒了就爬起来，拍拍土继续跑。','最好的祝福给你：吃嘛嘛香，倒头就睡，心里不装事。','愿你永远保留说「不」的底气，和说「好」的勇气。'];
const titlePool=['你 的 星 愿','所 念 皆 如 愿','今 天 是 好 日 子','美 好 即 将 发 生','这 是 真 的'];

function showReward(){
  document.getElementById('rwBless').textContent=shuffle(blessPool)[0];
  document.getElementById('rwFortune').innerHTML=shuffle(fortunePool).slice(0,3).map(f=>'<span>✨ '+f+'</span>').join('');
  document.getElementById('rewardCard').querySelector('.rw-title').textContent=shuffle(titlePool)[0];
  document.getElementById('rewardOverlay').classList.add('show');
}

function closeReward(e){
  if(e&&e.target!==document.getElementById('rewardOverlay')&&!e.target.classList.contains('rw-link'))return;
  document.getElementById('rewardOverlay').classList.remove('show');
  resetStarGame();
}

// ====== DANDELION (16-18 blessings, synced with star wishes) ======
let dandeActive=false;
let dandeHintTimer=null;
const DANDE_COUNT=18; // fixed 18 blessings

function showDande(){
  if(dandeActive)return;
  if(collectedAllTime.length===0){
    const h=document.querySelector('.dande-hint');
    clearTimeout(dandeHintTimer);
    h.textContent='先去🌠抓流星收集星愿再来吧✨';h.style.color='var(--r)';h.style.fontWeight='600';
    dandeHintTimer=setTimeout(function(){h.textContent='收集星愿后来这里让它们实现';h.style.color='';h.style.fontWeight=''},3000);
    document.getElementById('starZone').scrollIntoView({behavior:'smooth',block:'center'});
    return;
  }
  dandeActive=true;
  var overlay=document.getElementById('dandeOverlay');
  overlay.classList.add('show');
  var cx=innerWidth/2,cy=innerHeight/2;

  // Build pool: ALL star wishes MUST appear, pad with backup to 18
  var starSet=[...collectedAllTime];
  var backupSet=dandeBackupPool.filter(function(w){return !collectedAllTime.includes(w)});
  // If more than 18 star wishes, randomly pick 18. Otherwise include all + pad.
  if(starSet.length>=DANDE_COUNT){
    var picked=shuffle(starSet).slice(0,DANDE_COUNT);
  }else{
    var need=DANDE_COUNT-starSet.length;
    var extra=shuffle(backupSet).slice(0,need);
    var picked=shuffle(starSet.concat(extra));
  }

  // Layout grid - bigger spread for dramatic convergence
  var count=picked.length;
  var cols=6,rows=Math.ceil(count/cols);
  var cellW=innerWidth*.7/cols,cellH=innerHeight*.4/rows;
  var startX=cx-(cols-1)*cellW/2,startY=cy-(rows-1)*cellH/2;

  picked.forEach(function(w,i){
    setTimeout(function(){
      var el=document.createElement('div');
      el.className='dande-wish';el.textContent=w;
      var ri=Math.floor(i/cols),ci=i%cols;
      var tx=startX+ci*cellW,ty=startY+ri*cellH;
      el.style.cssText='left:'+tx+'px;top:'+ty+'px;transform:translate(-50%,-50%)scale(0.6);opacity:0';
      document.body.appendChild(el);
      setTimeout(function(){el.style.transition='all .5s cubic-bezier(.34,1.56,.64,1)';el.style.opacity='1';el.style.transform='translate(-50%,-50%)scale(1)'},20);
    },i*60);
  });

  var weaveTime=count*60+900;

  setTimeout(function(){
    var allWishes=document.querySelectorAll('.dande-wish');
    // Phase 1: Converge to center with glow
    allWishes.forEach(function(el){
      el.style.transition='all 1s cubic-bezier(.25,.1,.25,1)';
      el.style.left=cx+'px';el.style.top=cy+'px';
      el.style.transform='translate(-50%,-50%)scale(1.1)';el.style.opacity='1';
      el.style.textShadow='0 0 30px rgba(201,123,132,.5),0 0 60px rgba(201,123,132,.25)';
    });

    // Glow ring during converge
    for(var i=0;i<60;i++){
      var s=document.createElement('div');s.className='dande-burst';
      var a=Math.random()*Math.PI*2,d=50+Math.random()*250;
      s.style.cssText='left:'+cx+'px;top:'+cy+'px;--bx:'+(Math.cos(a)*d)+'px;--by:'+(Math.sin(a)*d)+'px;font-size:'+(8+Math.random()*16)+'px';
      s.textContent=['✨','💫','🌟','⭐','🩷','💖'][i%6];
      document.body.appendChild(s);
      setTimeout(function(){s.remove()},1200);
    }

    // Phase 2: Explode apart with color trails
    setTimeout(function(){
      allWishes.forEach(function(el,i){
        el.classList.add('blown');
        el.style.textShadow='none';
        var baseAngle=(i/count)*Math.PI*2;
        var driftAngle=baseAngle+(Math.random()-.5)*.55;
        var distance=280+Math.random()*500;
        var wobbleX=Math.cos(driftAngle)*distance+Math.sin(i*1.5)*110;
        var wobbleY=Math.sin(driftAngle)*distance-140+Math.cos(i*.85)*85;
        el.style.setProperty('--dx',wobbleX+'px');
        el.style.setProperty('--dy',wobbleY+'px');
        el.style.setProperty('--dr',((Math.random()-.5)*700)+'deg');
        el.style.animationDuration=(3.5+Math.random()*3)+'s';
        setTimeout(function(){el.remove()},4500);
      });

      // Spark explosion with colors
      for(var i=0;i<180;i++){
        var sp=document.createElement('div');sp.className='dande-spark';
        var a=Math.random()*Math.PI*2,d=50+Math.random()*500;
        var colors=['#c4a060','#c97b84','#8baf95','#b09cc0','#e8d8c0'][Math.floor(Math.random()*5)];
        sp.style.cssText='left:'+cx+'px;top:'+cy+'px;--sx:'+(Math.cos(a)*d)+'px;--sy:'+(Math.sin(a)*d)+'px;animation-delay:'+(Math.random()*.5)+'s;background:'+colors+';box-shadow:0 0 10px '+colors+';width:'+(2+Math.random()*4)+'px;height:'+(2+Math.random()*4)+'px';
        document.body.appendChild(sp);
        setTimeout(function(){sp.remove()},3200);
      }

      // Colorful fluff
      for(var i=0;i<100;i++){
        var fl=document.createElement('span');fl.className='dande-fluff';
        fl.textContent=['✦','·','✧','˚','❀','⁕','✿','⋅'][i%8];
        var colors=['#c97b84','#c4a060','#8baf95','#b09cc0'][Math.floor(Math.random()*4)];
        fl.style.fontSize=(5+Math.random()*16)+'px';
        var a=Math.random()*Math.PI*2,d=120+Math.random()*innerWidth*.55;
        fl.style.cssText='left:'+cx+'px;top:'+cy+'px;--fx:'+(Math.cos(a)*d)+'px;--fy:'+(Math.sin(a)*d-80)+'px;--fr:'+(Math.random()*1000)+'deg;color:'+colors;
        document.body.appendChild(fl);
        setTimeout(function(){fl.remove()},5000);
      }

      // Close overlay after animation
      setTimeout(function(){
        closeDande();
      },5000);
    },350);
  },weaveTime);
}

function closeDande(){
  document.getElementById('dandeOverlay').classList.remove('show');
  dandeActive=false;
  document.querySelectorAll('.dande-wish,.dande-fluff,.dande-burst,.dande-spark').forEach(function(el){el.remove()});
}

// ====== SNACK SHELF INTERACTIVE ======
function snackPop(el,name){
  if(el.classList.contains('popped'))return;
  el.classList.add('popped');
  var badge=document.createElement('span');
  badge.className='snack-badge';
  badge.textContent='✨ '+name+' ✨';
  badge.style.cssText='position:absolute;top:-28px;left:50%;transform:translateX(-50%);font-size:11px;color:var(--r);white-space:nowrap;animation:sPop .5s cubic-bezier(.34,1.56,.64,1) forwards;pointer-events:none';
  el.appendChild(badge);
  setTimeout(function(){badge.remove();el.classList.remove('popped')},1200);
}
var snackStyle=document.createElement('style');
snackStyle.textContent='@keyframes sPop{0%{opacity:0;transform:translateX(-50%)scale(0)translateY(10px)}100%{opacity:1;transform:translateX(-50%)scale(1)translateY(0)}}';
document.head.appendChild(snackStyle);

// SCROLL REVEAL
document.querySelectorAll('[rv]').forEach(function(el){
  new IntersectionObserver(function(es){
    es.forEach(function(e){if(e.isIntersecting)e.target.classList.add('in')});
  },{threshold:.04}).observe(el);
});

// ====== CONFETTI ON COVER OPEN ======
function launchConfetti(){
  var colors=['#c97b84','#c4a060','#8baf95','#b09cc0','#e8b4b8','#b8c8e8','#e8d4b0','#d8b8e8','#a8d4d8'];
  for(var i=0;i<90;i++){
    var cf=document.createElement('div');cf.className='confetti-piece';
    var w=5+Math.random()*10,h=5+Math.random()*14;
    cf.style.cssText='width:'+w+'px;height:'+h+'px;background:'+colors[Math.floor(Math.random()*colors.length)]+';left:'+(Math.random()*100)+'%;top:-30px;animation-duration:'+(2.5+Math.random()*3.5)+'s;animation-delay:'+(Math.random()*.6)+'s;border-radius:'+(Math.random()>.5?'50%':'2px')+';';
    document.body.appendChild(cf);
    setTimeout(function(){cf.remove()},4000);
  }
  // Floating hearts
  for(var i=0;i<20;i++){
    var h=document.createElement('span');h.className='heart-float';
    h.textContent=['❤️','💕','💖','💗','🩷'][i%5];
    h.style.cssText='left:'+(10+Math.random()*80)+'%;bottom:'+(10+Math.random()*30)+'px;animation-delay:'+(Math.random()*1.2)+'s;animation-duration:'+(2.5+Math.random()*2)+'s;font-size:'+(18+Math.random()*16)+'px';
    document.body.appendChild(h);
    setTimeout(function(){h.remove()},4000);
  }
}

// ====== FLOATING PARTICLES ======
function initParticles(){
  var bg=document.getElementById('particleBg');
  if(!bg||bg.children.length>0)return;
  for(var i=0;i<30;i++){
    var p=document.createElement('div');p.className='particle';
    var size=2+Math.random()*4;
    p.style.cssText='width:'+size+'px;height:'+size+'px;background:rgba(196,160,96,'+(.08+Math.random()*.12)+');left:'+(Math.random()*100)+'%;top:'+(Math.random()*100)+'%;animation-delay:'+(Math.random()*10)+'s;animation-duration:'+(12+Math.random()*10)+'s';
    bg.appendChild(p);
    setTimeout(function(){p.classList.add('on')},200+Math.random()*800);
  }
}

// ====== PAPER PLANE EASTER EGG ======
document.getElementById('paperPlane').addEventListener('click',function(){
  if(this.classList.contains('fly'))return;
  this.classList.add('fly');
  // Trail messages
  var msgs=['谢谢你来','六一快乐','永远的小朋友','要开心呀','你是最棒的','被爱包围'];
  var plane=this,planeRect=plane.getBoundingClientRect();
  for(var i=0;i<6;i++){
    (function(idx){
      setTimeout(function(){
        var t=document.createElement('span');t.className='plane-trail';
        t.textContent=msgs[idx];
        t.style.cssText='left:'+(planeRect.right-60-idx*110)+'px;top:'+(planeRect.top-40-Math.random()*30)+'px;animation-delay:0s';
        document.body.appendChild(t);
        setTimeout(function(){t.remove()},3200);
      },idx*450);
    })(i);
  }
  setTimeout(function(){
    plane.classList.remove('fly');
    plane.classList.remove('visible');
    // Reappear after a while
    setTimeout(function(){plane.classList.add('visible')},8000);
  },3500);
});

// ====== RECEIPT INTERACTIVE ======
// 1. Typewriter print on scroll
var receiptPrinted=false;
var receiptObserver=new IntersectionObserver(function(es){
  es.forEach(function(e){
    if(e.isIntersecting&&!receiptPrinted){
      receiptPrinted=true;
      var items=document.querySelectorAll('#receipt .r-hidden');
      items.forEach(function(item,i){
        setTimeout(function(){item.classList.add('r-print')},i*280);
      });
    }
  });
},{threshold:.3});
var wrap=document.getElementById('receiptWrap');
if(wrap)receiptObserver.observe(wrap);

// 2. Red Stamp interaction
var stampPool=['童 心 未 泯','永 远 可 爱','快 乐 认 证','友 情 永 久','合 格 ✓','限 量 版','绝 版 珍 藏','一 生 好 友'];
document.getElementById('stampArea').addEventListener('click',function(){
  if(this.classList.contains('stamped'))return;
  this.classList.add('stamped');
  this.textContent='已盖章 ✓';
  var stamp=document.getElementById('stampImg');
  stamp.textContent=stampPool[Math.floor(Math.random()*stampPool.length)];
  stamp.classList.add('show');
  // Ding sound
  try{var c=new(window.AudioContext||window.webkitAudioContext)();var o=c.createOscillator(),g=c.createGain();g.connect(c.destination);o.connect(g);o.type='sine';o.frequency.setValueAtTime(800,c.currentTime);o.frequency.setValueAtTime(600,c.currentTime+.08);g.gain.setValueAtTime(.1,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+.2);o.start();o.stop(c.currentTime+.25)}catch(e){}
});

// 3. Scratch card
function initScratchCard(){
  var scratchCanvas=document.getElementById('scratchCanvas');
  if(!scratchCanvas)return;
  var parent=scratchCanvas.parentElement;
  var w=Math.max(parent.offsetWidth+24,120);
  var h=Math.max(parent.offsetHeight+12,36);
  scratchCanvas.width=w;scratchCanvas.height=h;
  scratchCanvas.style.width=w+'px';scratchCanvas.style.height=h+'px';
  scratchCanvas.style.left='-12px';scratchCanvas.style.top='-6px';
  var ctx=scratchCanvas.getContext('2d');
  ctx.fillStyle='#c4a060';
  ctx.fillRect(0,0,w,h);
  for(var i=0;i<80;i++){
    ctx.fillStyle='rgba(196,160,96,'+(.3+Math.random()*.4)+')';
    ctx.fillRect(Math.random()*w,Math.random()*h,8+Math.random()*6,4+Math.random()*4);
  }
  ctx.font='10px "Noto Serif SC"';
  ctx.fillStyle='rgba(255,255,255,.6)';
  ctx.textAlign='center';
  ctx.fillText('刮开这里 →',w/2,h/2+4);

  var scratching=false;
  scratchCanvas.addEventListener('mousedown',function(e){scratching=true;scratch(e)});
  scratchCanvas.addEventListener('mouseup',function(){scratching=false;checkScratch()});
  scratchCanvas.addEventListener('mouseleave',function(){scratching=false});
  scratchCanvas.addEventListener('mousemove',function(e){if(scratching)scratch(e)});
  scratchCanvas.addEventListener('touchstart',function(e){e.preventDefault();scratching=true;scratch(e.touches[0])});
  scratchCanvas.addEventListener('touchend',function(e){e.preventDefault();scratching=false;checkScratch()});
  scratchCanvas.addEventListener('touchmove',function(e){e.preventDefault();if(scratching)scratch(e.touches[0])});

  function scratch(e){
    var rect=scratchCanvas.getBoundingClientRect();
    var x=e.clientX-rect.left,y=e.clientY-rect.top;
    ctx.globalCompositeOperation='destination-out';
    ctx.beginPath();ctx.arc(x,y,24,0,Math.PI*2);ctx.fill();
  }

  function checkScratch(){
    var imageData=ctx.getImageData(0,0,w,h);
    var pixels=imageData.data,cleared=0;
    for(var i=3;i<pixels.length;i+=4){if(pixels[i]===0)cleared++}
    if(cleared/pixels.length*4>.4){
      var hint=document.querySelector('.r-scratch-hint');
      if(hint)hint.style.display='none';
      scratchCanvas.style.display='none';
    }
  }
}
setTimeout(initScratchCard,600);
