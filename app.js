import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

/* إعداد Supabase:
   انسخ Project URL و anon/publishable key من إعدادات مشروعك وضعهما أدناه.
   لا تضع service_role key هنا مطلقاً.
*/
const SUPABASE_URL = 'PASTE_SUPABASE_PROJECT_URL_HERE';
const SUPABASE_ANON_KEY = 'PASTE_SUPABASE_ANON_KEY_HERE';
const supabaseReady = SUPABASE_URL.startsWith('https://') && !SUPABASE_URL.includes('PASTE_') && !SUPABASE_ANON_KEY.includes('PASTE_');
const supabase = supabaseReady ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;

const games = [
 ['draw','🎨','ارسم وخمّن','جماعية وسوالف','ارسم كلمة وخلي أصدقاءك يخمّنون.','2-8'],
 ['outside','🕵️','برا السالفة','جماعية وسوالف','اكتشف الشخص اللي ما يعرف السالفة.','3-10'],
 ['mahebes','💍','محيبس','جماعية وسوالف','لعبة التخمين العراقية المشهورة.','4-12'],
 ['mafia','🌙','مافيا بالليل','جماعية وسوالف','أدوار سرية ونقاش حتى تكشف المافيا.','5-12'],
 ['silent','🤐','ممنوع تحچي','جماعية وسوالف','تحدّى أصدقاءك بدون ما تحچي الكلمة الممنوعة.','2-8'],
 ['mind','🧠','اقرا تفكيري','جماعية وسوالف','شوف إذا تفكيرك نفس تفكير أصدقائك.','2-8'],
 ['spy','🕶️','الجاسوس','جماعية وسوالف','اسألوا بعض واكتشفوا الجاسوس.','3-10'],
 ['impostor','🖌️','اكشف الرسام الدخيل','جماعية وسوالف','منو الرسام اللي ما يعرف الموضوع؟','3-8'],
 ['ships','🚢','معركة السفن','ألعاب لوح','خطط وحدد مكان سفن خصمك.','2'],
 ['dots','🔲','المربعات','ألعاب لوح','وصل النقاط وسيطر على أكبر عدد مربعات.','2'],
 ['ttt','❌','إكس أو','ألعاب لوح','ثلاث علامات على خط واحد تفوز.','2'],
 ['domino','🁣','دومنة','ألعاب لوح','طابق القطع وتخلّص من أحجارك.','2-4'],
 ['backgammon','🎲','طاولي','ألعاب لوح','حرّك أحجارك وخليها توصل للنهاية.','2'],
 ['chess','♟️','شطرنج','ألعاب لوح','خطط كش ملك على خصمك.','2'],
 ['baghdad','🏙️','بغداد بلوك','ألعاب لوح','تحدّي بناء وتخطيط على اللوح.','2-4'],
 ['connect4','🔴','أربعة على التوالي','ألعاب لوح','صف أربعة أقراص قبل منافسك.','2'],
 ['snakes','🐍','حية ودرج','ألعاب لوح','ارمِ النرد ووصل للنهاية.','2-4'],
 ['jakaro','🟣','جاكارو','ألعاب لوح','لعبة جماعية بالورق والقطع.','2-4'],
 ['ludo','🎯','لودو','ألعاب لوح','وصل أحجارك للبيت قبل البقية.','2-4'],
 ['tennis','🎾','تنس','رياضة','مباراة تنس سريعة.','2'],
 ['hockey','🏒','هوكي الطاولة','رياضة','سجّل أهداف أكثر من منافسك.','2'],
 ['penalty','🥅','ضربات الترجيح','رياضة','سدّد وصدّ ركلات الترجيح.','2'],
 ['soccer','⚽','كرة القدم المصغرة','رياضة','مباراة كرة قدم مصغّرة.','2'],
 ['buttons','🔘','كرة الأزرار','رياضة','حرّك الأزرار وسجّل.','2'],
 ['billiards','🎱','بلياردو','رياضة','رتّب ضرباتك حتى تفوز.','2'],
 ['deals','🃏','صفقات بغداد','ورق','تفاوض واجمع المجموعات.','2-5'],
 ['khalast','🂡','خلّصت','ورق','تخلّص من أوراقك قبل البقية.','2-6'],
 ['character','❓','احزر الشخصية','ذكاء وأسئلة','اسأل أسئلة حتى تعرف الشخصية.','1-8'],
 ['namegame','📝','اسم، حيوان، نبات','ذكاء وأسئلة','اختار حرف وجاوب بأسرع وقت.','2-8'],
 ['letters','🔠','خلية الحروف','ذكاء وأسئلة','كوّن كلمات من الحروف المتاحة.','1-4'],
 ['time','⏱️','الوقت','ذكاء وأسئلة','اختبر إحساسك بالوقت.','1'],
 ['code','🔐','فك الشفرة','ذكاء وأسئلة','اكتشف الرمز السري بالمحاولات.','1-4']
];
const categories=['الكل','جماعية وسوالف','ألعاب لوح','رياضة','ورق','ذكاء وأسئلة'];
const $=s=>document.querySelector(s);
let player=localStorage.getItem('wt_name')||'ضيف';
let activeCategory='الكل', currentRoom=null, channel=null, isHost=false, roomPlayers=[], currentGame='ttt', gameState=null;
let toastTimer;
function toast(msg){const el=$('#toast');el.textContent=msg;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2500)}
function setName(n){player=(n||'ضيف').trim().slice(0,18)||'ضيف';localStorage.setItem('wt_name',player);$('#headerName').textContent=player}
setName(player);
function showPage(name){document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));$('#page-'+name)?.classList.add('active');document.querySelectorAll('.nav-link').forEach(b=>b.classList.toggle('active',b.dataset.page===name));window.scrollTo({top:0,behavior:'smooth'})}
document.querySelectorAll('[data-page]').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.page)));
document.querySelectorAll('[data-goto]').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.goto)));
$('#homeLink').onclick=e=>{e.preventDefault();showPage('home')};
function gameCard(g){return `<article class="game-card"><div class="game-emoji">${g[1]}</div><h3>${g[2]}</h3><p>${g[4]}</p><div class="card-bottom"><span>${g[5]} لاعبين</span><button class="play-mini" data-play="${g[0]}">العب ←</button></div></article>`}
function renderGames(){const list=games.filter(g=>(activeCategory==='الكل'||g[3]===activeCategory)&&(`${g[2]} ${g[4]}`).includes($('#gameSearch').value.trim()));$('#gamesGrid').innerHTML=list.map(gameCard).join('')||'<p>ما لكيت لعبة بهذا الاسم.</p>';document.querySelectorAll('[data-play]').forEach(b=>b.onclick=()=>chooseGame(b.dataset.play))}
function renderFilters(){$('#filters').innerHTML=categories.map(c=>`<button class="filter-btn ${c===activeCategory?'active':''}" data-filter="${c}">${c}</button>`).join('');document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{activeCategory=b.dataset.filter;renderFilters();renderGames()})}
function renderFeatured(){$('#featuredGames').innerHTML=[games[2],games[10],games[13],games[18]].map(gameCard).join('');document.querySelectorAll('#featuredGames [data-play]').forEach(b=>b.onclick=()=>chooseGame(b.dataset.play))}
function renderLeaderboard(){const data=JSON.parse(localStorage.getItem('wt_scores')||'[]');$('#leaderRows').innerHTML=`<div class="leader-row"><span>🥇</span><b>${escapeHtml(player)} (أنت)</b><b>${data.reduce((a,x)=>a+x,0)} نقطة</b></div><div class="leader-row"><span>—</span><span>الترتيب العام يظهر بعد ربط الحسابات</span><span>—</span></div>`}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function chooseGame(id){const g=games.find(x=>x[0]===id);if(!g)return;currentGame=id;$('#roomGameSelect').value=id;$('#roomGameIcon').textContent=g[1];$('#roomGameName').textContent=g[2];$('#roomGameDesc').textContent=g[4];if(currentRoom){startGame(id)}else{toast('سوّي غرفة أولاً حتى تلعب ويا أصدقائك.');openCreate()}}
function openCreate(){$('#createName').value=player==='ضيف'?'':player;$('#createModal').classList.remove('hidden')}
function makeCode(){return Math.random().toString(36).slice(2,8).toUpperCase()}
async function enterRoom(code,host){if(!supabase){toast('حتى تفعّل اللعب أونلاين، أضف إعدادات Supabase داخل app.js');return}if(channel){await supabase.removeChannel(channel);channel=null}currentRoom=code.toUpperCase();isHost=host;roomPlayers=[];$('#roomCode').textContent=currentRoom;$('#roomStatus').textContent='جاري الاتصال بالغرفة...';showPage('room');channel=supabase.channel('room:'+currentRoom,{config:{presence:{key:crypto.randomUUID()},broadcast:{self:true}}});channel.on('presence',{event:'sync'},()=>{const state=channel.presenceState();roomPlayers=Object.values(state).flat().map(p=>p);renderPlayers()});channel.on('broadcast',{event:'game-state'},({payload})=>{gameState=payload;renderRoomGame()});channel.on('broadcast',{event:'game-start'},({payload})=>{currentGame=payload.game;$('#roomGameSelect').value=currentGame;const g=games.find(x=>x[0]===currentGame);$('#roomGameIcon').textContent=g[1];$('#roomGameName').textContent=g[2];$('#roomGameDesc').textContent=g[4];gameState=payload.state;renderRoomGame()});channel.subscribe(async status=>{if(status==='SUBSCRIBED'){await channel.track({name:player,avatar:'😎',host:isHost,joinedAt:Date.now()});$('#roomStatus').textContent=supabaseReady?'متصلين بالغرفة — شاركوا الكود ويا الربع':'غير متصل';renderPlayers();if(host)toast('الغرفة جاهزة! شارك الكود.')}})}
function renderPlayers(){const unique=[...new Map(roomPlayers.map(p=>[p.name,p])).values()];$('#playerCount').textContent=unique.length;$('#playersList').innerHTML=unique.map(p=>`<div class="player-item"><span class="avatar">${p.avatar||'😎'}</span><span>${escapeHtml(p.name||'لاعب')}</span>${p.host?'<span class="live-pill">صاحب الغرفة</span>':''}</div>`).join('')||'<p>بانتظار اللاعبين...</p>'}
async function broadcast(event,payload){if(channel)await channel.send({type:'broadcast',event,payload})}
function startGame(id){currentGame=id;const g=games.find(x=>x[0]===id);$('#roomGameIcon').textContent=g[1];$('#roomGameName').textContent=g[2];$('#roomGameDesc').textContent=g[4];gameState=initialState(id);broadcast('game-start',{game:id,state:gameState});renderRoomGame()}
function initialState(id){if(id==='ttt')return {board:Array(9).fill(''),turn:'X',winner:null};if(id==='connect4')return {board:Array(42).fill(''),turn:'🔴',winner:null};if(id==='code')return {secret:String(Math.floor(1000+Math.random()*9000)),tries:0,history:[],over:false};return {round:1,score:0,started:true,message:'اللعبة المختارة: '+(games.find(g=>g[0]===id)?.[2]||'')+' — هذه اللعبة تحتاج تنفيذ قواعدها الخاصة في إصدار لاحق.'}}
function renderRoomGame(){const area=$('#roomGameArea');if(!area)return;if(currentGame==='ttt'){const b=gameState?.board||Array(9).fill('');area.innerHTML=`<p class="game-message">${gameState?.winner?`الفائز: ${gameState.winner}`:`الدور على: ${gameState?.turn||'X'}`}</p><div class="ttt-board">${b.map((v,i)=>`<button class="ttt-cell" data-cell="${i}">${v}</button>`).join('')}</div><p class="game-message">X و O — كل لاعب يضغط بمكانه بالتناوب.</p><button class="btn ghost" id="resetTtt">جولة جديدة</button>`;area.querySelectorAll('[data-cell]').forEach(btn=>btn.onclick=()=>tttMove(+btn.dataset.cell));$('#resetTtt').onclick=()=>{gameState=initialState('ttt');broadcast('game-state',gameState);renderRoomGame()};return}
if(currentGame==='code'){area.innerHTML=`<p class="game-message">فك الشفرة: خمن رمزاً من 4 أرقام. (اللعبة فردية على جهاز صاحب التخمين)</p><input id="codeGuess" maxlength="4" inputmode="numeric" placeholder="أدخل 4 أرقام"><button class="btn primary" id="guessCode">تحقق</button><div>${(gameState?.history||[]).map(x=>`<p>${x.guess}: ${x.hint}</p>`).join('')}</div>`;$('#guessCode').onclick=()=>{const guess=$('#codeGuess').value;if(!/^\d{4}$/.test(guess)){toast('اكتب أربعة أرقام');return}const secret=gameState.secret;let exact=0,near=0;for(let i=0;i<4;i++){if(guess[i]===secret[i])exact++;else if(secret.includes(guess[i]))near++}gameState.history.push({guess,hint:`${exact} صحيح بمكانه، ${near} صحيح بمكان ثاني`});gameState.tries++;if(guess===secret){gameState.over=true;toast('عاشت إيدك! فكّيت الشفرة')}broadcast('game-state',gameState);renderRoomGame()};return}
area.innerHTML=`<p class="game-message">${escapeHtml(gameState?.message||'اللعبة جاهزة.')}</p><p class="game-message">هذه اللعبة موجودة في المكتبة، وسيتم إضافة قواعدها التفصيلية في تحديث مستقل.</p>`}
function tttMove(i){if(!gameState||gameState.winner||gameState.board[i])return;gameState.board[i]=gameState.turn;const lines=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];if(lines.some(l=>l.every(k=>gameState.board[k]===gameState.turn)))gameState.winner=gameState.turn;else if(gameState.board.every(Boolean))gameState.winner='تعادل';else gameState.turn=gameState.turn==='X'?'O':'X';broadcast('game-state',gameState);renderRoomGame()}
async function leaveRoom(){if(channel&&supabase)await supabase.removeChannel(channel);channel=null;currentRoom=null;showPage('home');toast('غادرت الغرفة')}
$('#createRoomHero').onclick=openCreate;$('#createRoomCard').onclick=openCreate;$('#closeCreate').onclick=()=>$('#createModal').classList.add('hidden');$('#closeName').onclick=()=>$('#nameModal').classList.add('hidden');
$('#confirmCreate').onclick=async()=>{setName($('#createName').value);$('#createModal').classList.add('hidden');await enterRoom(makeCode(),true)};
$('#quickJoin').onclick=()=>{const code=$('#quickCode').value.trim();if(code.length<4){toast('تأكد من كود الغرفة');return}setName(player);enterRoom(code,false)};
$('#copyCode').onclick=()=>{navigator.clipboard?.writeText(currentRoom||'').then(()=>toast('تم نسخ الكود')).catch(()=>toast('انسخ الكود يدوياً'))};
$('#leaveRoom').onclick=leaveRoom;
$('#startRoomGame').onclick=()=>{if(!isHost){toast('بس صاحب الغرفة يگدر يبدأ اللعبة');return}startGame($('#roomGameSelect').value)};
$('#roomGameSelect').innerHTML=games.map(g=>`<option value="${g[0]}">${g[1]} ${g[2]}</option>`).join('');
$('#gameSearch').addEventListener('input',renderGames);
$('#saveName').onclick=()=>{setName($('#playerNameInput').value);$('#nameModal').classList.add('hidden')};
if(!localStorage.getItem('wt_name'))$('#nameModal').classList.remove('hidden');
renderFilters();renderGames();renderFeatured();renderLeaderboard();

/* تحدي كلمة اليوم */
const words=['قمر','كتاب','نهر','باب','ورد','شمس','بحر'];let target=words[Math.floor(new Date().getDate()/1)%words.length],attempts=0;
$('#wordStart').onclick=()=>{$('#wordGame').classList.remove('hidden');$('#wordGame').innerHTML='<input id="wordGuess" maxlength="4" placeholder="اكتب تخمينك"><button class="btn primary" id="submitWord">خمّن</button><div id="wordHistory"></div>';attempts=0;$('#submitWord').onclick=()=>{const v=$('#wordGuess').value.trim();if(!v){toast('اكتب كلمة أولاً');return}attempts++;const ok=v===target;$('#wordHistory').innerHTML+=`<p>${escapeHtml(v)} ${ok?'✅ صحيح!':'❌ حاول مرة ثانية'}</p>`;if(ok||attempts>=6){toast(ok?'فزت بالتحدي!':'خلصت المحاولات');$('#submitWord').disabled=true}}};
/* ساعة الوقت */
let timerStart=0,timerRunning=false,timerInterval=null;
$('#timerBtn').onclick=()=>{if(!timerRunning){timerStart=performance.now();timerRunning=true;$('#timerBtn').textContent='وقف';$('#timerResult').textContent='';timerInterval=setInterval(()=>$('#timerDisplay').textContent=((performance.now()-timerStart)/1000).toFixed(2),30)}else{clearInterval(timerInterval);timerRunning=false;const t=(performance.now()-timerStart)/1000;$('#timerDisplay').textContent=t.toFixed(2);$('#timerBtn').textContent='ابدأ من جديد';$('#timerResult').textContent=`الفرق عن 5 ثواني: ${Math.abs(t-5).toFixed(2)} ثانية`;if(Math.abs(t-5)<.15)toast('دقة ممتازة!')}}; 
/* 2048 */
let grid,score2048=0;function reset2048(){grid=Array.from({length:4},()=>Array(4).fill(0));score2048=0;spawn();spawn();draw2048()}function spawn(){const empty=[];grid.forEach((r,y)=>r.forEach((v,x)=>{if(!v)empty.push([y,x])}));if(empty.length){const [y,x]=empty[Math.floor(Math.random()*empty.length)];grid[y][x]=Math.random()<.9?2:4}}
function draw2048(){$('#board2048').innerHTML=grid.flat().map(v=>`<div class="cell-2048 ${v?'filled':''}">${v||''}</div>`).join('')}
function move2048(dir){let moved=false;for(let i=0;i<4;i++){let vals=[];for(let j=0;j<4;j++){let y=dir==='up'?j:dir==='down'?3-j:i,x=dir==='left'?j:dir==='right'?3-j:i;vals.push(grid[y][x])}let arr=vals.filter(Boolean);for(let k=0;k<arr.length-1;k++)if(arr[k]===arr[k+1]){arr[k]*=2;score2048+=arr[k];arr.splice(k+1,1)}while(arr.length<4)arr.push(0);for(let j=0;j<4;j++){let y=dir==='up'?j:dir==='down'?3-j:i,x=dir==='left'?j:dir==='right'?3-j:i;if(grid[y][x]!==arr[j])moved=true;grid[y][x]=arr[j]}}if(moved){spawn();draw2048();if(grid.flat().includes(2048))toast('وصلت 2048!')}} 
document.querySelectorAll('[data-move]').forEach(b=>b.onclick=()=>move2048(b.dataset.move));document.addEventListener('keydown',e=>{if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)&&$('#page-challenge').classList.contains('active')){e.preventDefault();move2048(({ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right'})[e.key])}});$('#reset2048').onclick=reset2048;reset2048();
