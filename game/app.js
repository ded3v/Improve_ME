import {AREAS, validateCatalog, getTasks, makeIssueUrl, makeEmailUrl, calculateXP, fallbackCatalog, isTask} from './mission-utils.mjs';
import {ARMOR, validId, earnedLevels, nextLevel, canAccept, validateDelivery, submitDelivery, reportMarkdown, needsProof} from './progression.mjs';
import {SESSION,inStudy,sendEvent,benchHTML,mountBench} from './practice-ui.mjs';
import {questionFor} from './reflections.mjs';
import {lessonFor,referenceFor} from './lesson-guides.mjs';
import {AREA_INFO,CASE,JOURNEY,journeyIndex,journeyDone} from './journey.mjs';
import {solutionFor} from './solutions.mjs';
import {readState,writeState,simulatedDelivery,freshState} from './modes.mjs';
import {drawCharacter,renderPortrait,isMechComplete} from './armor-art.mjs';
const $=s=>document.querySelector(s); const canvas=$('#world'),ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=false;
const apontiLogo=new Image();apontiLogo.src='assets/aponti-academy.png';
let catalog=fallbackCatalog(), activeArea=null,activeTask=null,focusTarget=null,dialogHistory=[];
let mode='training';try{if(!inStudy&&localStorage.getItem('improve_me_game_mode')==='demo')mode='demo'}catch{}
const storage={getItem:key=>{try{return localStorage.getItem(inStudy?key+'_'+SESSION:key)}catch{return null}},setItem:(key,value)=>{try{localStorage.setItem(inStudy?key+'_'+SESSION:key,value)}catch{}}};
let state=readState(storage,mode);
const isDemo=()=>mode==='demo';
let officialCatalog=false,rewardStart=0,rewardLevel=0,rewardNew=false,rewardFinal=false;
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const sectorXs=[105,171,236,301,367];const player={x:240,y:230,dx:0,dy:0,facing:1};let phase=0, walk=0;
let saberOn=true,saberStarted=Date.now()-1000,hangarStart=0,hangarReplay=false;
const palette={sky:'#89d0ce',roof:'#554b83',brick:'#e5d5a7',brickShade:'#c6b68d',door:'#312951',grass:'#6fa766',path:'#c8b28f',road:'#788a8b'};
const rect=(x,y,w,h,col)=>{ctx.fillStyle=col;ctx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
function pine(x,y,k=1){rect(x+5*k,y+15*k,6*k,20*k,'#654b4b');for(let t=0;t<3;t++){rect(x+(2+t)*k,y+t*8*k,20*k-4*t*k,11*k,t%2?'#34795d':'#398d69');rect(x+(5+t)*k,y+(3+t*8)*k,4*k,3*k,'#71b482')}}
function building(){
 // céu, colinas e céu pontilhado
 rect(0,0,480,288,palette.sky);rect(0,145,480,143,'#8ac8a4');
 rect(0,159,480,56,'#9db76e');for(let x=0;x<480;x+=20){rect(x,166+(x%40?2:0),16,3,'#80a762')}
 // nuvens e letreiros animados, sem alterar a geometria do campus
 const cloudX=reduceMotion?20:(phase*.16)%540-40;for(const [cx,cy] of [[cloudX,16],[((cloudX+250)%540)-40,35]]){rect(cx,cy+4,35,7,'#bde5dc');rect(cx+8,cy,19,5,'#d4ece0')}
 const stars=[[30,22],[102,17],[401,29],[442,58],[35,78],[423,114]];for(let [x,y] of stars)rect(x,y,5,5,'#d4ece0');
 rect(0,198,480,90,'#88a66c');rect(0,254,480,34,palette.road);for(let i=0;i<8;i++)rect(i*68+12,270,32,3,'#c9c0a7');
 // calçada
 rect(61,200,356,14,'#bcb397');for(let x=61;x<420;x+=23)rect(x,211,1,3,'#7a8b7c');
 // caminho central e canteiros
 rect(219,180,42,75,palette.path);rect(226,180,2,75,'#a88b76');rect(250,180,2,75,'#a88b76');
 for(let x of [18,47,435,460])pine(x,157,.8);
 for(let x of [71,89,389,409]){rect(x,202,4,4,'#ffca6f');rect(x+5,205,3,4,'#e89daf')}
 // sombra
 rect(87,51,308,148,'#57615e');rect(93,46,300,142,palette.roof);rect(92,54,298,132,palette.brick);rect(94,70,294,16,palette.brickShade);
 // telhado/retrato do logo original (sem marca registrada)
 rect(83,34,314,11,'#413763');rect(93,23,294,12,'#66558d');rect(113,27,254,3,'#917bad');
 rect(91,75,298,10,'#6e5b8c');rect(94,82,294,5,'#40365d');
 for(let x=101;x<381;x+=17)for(let y of [98,116,136,155,175])rect(x,y,3,1,'#c6ac81');
 // segundo andar e janelas
 for(let x of [117,169,266,318]){
  rect(x-5,89,35,35,'#4b3c66');rect(x,92,25,25,'#568eab');rect(x+2,93,8,8,'#a8d8ca');rect(x+13,93,8,8,'#7fbcb9');rect(x,103,25,2,'#b7add9');rect(x+12,92,2,25,'#c9bcef');rect(x-3,118,31,4,'#e3bc68');
 }
 // placa do campus
 rect(150,43,179,47,'#504176');rect(154,47,171,39,'#322d5b');
 ctx.fillStyle='#ffe49a';ctx.font='bold 14px monospace';ctx.textAlign='center';ctx.fillText('IMPROVE_ME',239,59);
 ctx.textAlign='start';rect(203,62,72,21,'#fffaf0');if(apontiLogo.complete&&apontiLogo.naturalWidth){ctx.imageSmoothingEnabled=true;ctx.drawImage(apontiLogo,209,63.5,59.5,18);ctx.imageSmoothingEnabled=false}
 rect(93,125,294,7,'#6b5d79');
 // porta dos cinco setores
 for(let i=0;i<5;i++){let x=sectorXs[i]-16;rect(x-4,135,40,52,'#4d3c62');rect(x,139,32,47,'#382e57');rect(x+3,142,26,36,['#8276d1','#6ba9ca','#77ad89','#dcb765','#b786c8'][i]);rect(x+3,155,26,2,'#2c2548');rect(x+13,142,2,36,'#2c2548');rect(x+23,167,3,3,'#ffecb0');rect(x-2,183,36,4,'#524363');
  const hasOpen=state.accepted.some(id=>id.startsWith(AREAS[i].code+'-')&&!state.completed.includes(id));
  if(hasOpen){rect(x+12,119-(reduceMotion?0:Math.round(Math.sin(phase*.09)*2)),8,5,'#ffe49a');rect(x+14,124,4,2,'#ffe49a')}
 
  rect(x+4,128,24,8,'#e8d4a3');ctx.fillStyle='#362957';ctx.font='bold 6px monospace';ctx.textAlign='center';ctx.fillText(AREAS[i].code==='DEVOPS'?'OPS':AREAS[i].code,x+16,134);ctx.textAlign='start';
 }
 // relógio e recepção
 rect(224,86,30,35,'#b2a478');rect(228,89,22,24,'#fff1b8');rect(239,91,2,9,'#5f4b6d');rect(239,99,8,2,'#5f4b6d');
 for(let x of [108,370]){rect(x,189,3,13,'#655b59');rect(x-3,186,10,5,'#ffcc79')}
}
function syncSaberUI(){
 const ready=isMechComplete(earnedLevels(state.completed)),button=$('#saberBtn');
 button.classList.toggle('hidden',!ready);button.disabled=!ready;
 button.textContent=saberOn?'DESATIVAR SABRE ÍON · E':'ATIVAR SABRE ÍON · E';
 button.setAttribute('aria-pressed',String(ready&&saberOn));
}
function toggleSaber(){if(!isMechComplete(earnedLevels(state.completed)))return;saberOn=!saberOn;saberStarted=Date.now();syncSaberUI()}
function render(){
 building();phase++;
 if(player.dx||player.dy){if(player.dx)player.facing=Math.sign(player.dx);player.x=Math.max(42,Math.min(438,player.x+player.dx));player.y=Math.max(186,Math.min(232,player.y+player.dy));walk++}
 const levels=earnedLevels(state.completed),now=Date.now(),ignition=reduceMotion?1:Math.min(1,(now-saberStarted)/450);
 const opts={saber:saberOn,ignition,motion:!reduceMotion};
 drawCharacter(ctx,player.x,player.y,levels,player.dx||player.dy?walk:0,1,Math.sin(phase*.1),{...opts,facing:player.facing});
 if(rewardNew&&now-rewardStart<2600&&!reduceMotion){for(let i=0;i<16;i++){const a=i*Math.PI/8+phase*.05,r=18+(phase+i*5)%25;rect(player.x+Math.cos(a)*r,player.y+Math.sin(a)*r,2,2,i%2?'#ffe49a':'#7af2d4')}}
 renderPortrait($('#armorPreview'),levels,reduceMotion?0:phase*.6,false,opts);
 const reward=$('#rewardCanvas');if(reward){const time=now-rewardStart,reveal=reduceMotion||!rewardNew||time>650;
  renderPortrait(reward,reveal?levels:levels.filter(n=>n!==rewardLevel),reduceMotion?0:phase,reveal&&rewardNew&&!reduceMotion&&time<3200,{...opts,saber:rewardFinal?true:saberOn,ignition:reduceMotion||!rewardNew?1:Math.max(0,Math.min(1,(time-1250)/600))});
  const status=$('#assemblyStatus');if(status)status.textContent=reduceMotion||time>=2050?'MONTAGEM CONCLUÍDA':time<650?'ESCANEANDO ARMADURA':time<1250?'ACOPLANDO NOVO MÓDULO':rewardFinal?'ATIVANDO SABRE ÍON':'SINCRONIZANDO SISTEMAS';
 }
 const hangar=$('#hangarCanvas');if(hangar){const count=hangarReplay&&!reduceMotion?Math.min(levels.length,Math.floor((now-hangarStart)/700)):levels.length;
  const shown=levels.slice(0,count);renderPortrait(hangar,shown,reduceMotion?0:phase,hangarReplay&&!reduceMotion,{...opts,saber:true,ignition:1});
  const status=$('#hangarStatus');if(status)status.textContent=count===levels.length?(count===10?'MECH-10 ECLIPSE · SISTEMAS ONLINE':count+' / 10 PEÇAS ACOPLADAS'):'MONTAGEM · '+count+' / '+levels.length;
  if(count===levels.length)hangarReplay=false;
 }
 requestAnimationFrame(render)
}
function speak(name,role,message,letter='M'){$('#npcName').textContent=name;$('.npc-heading span').textContent=role;$('#npcSpeech').textContent=message;$('#avatarIcon').textContent=letter}
function openModal(title,kicker,html=''){if($('#modalBackdrop').classList.contains('hidden'))focusTarget=document.activeElement;hangarReplay=false;player.dx=player.dy=0;$('#modalTitle').textContent=title;$('#modalKicker').textContent=(isDemo()?'DEMO OFFLINE · ':'')+kicker;$('#modalContent').innerHTML=html;$('#modalBackdrop').classList.remove('hidden');$('#closeModal').focus();$('.modal').scrollTop=0}
function closeModal(){$('#modalBackdrop').classList.add('hidden');$('#modalContent').innerHTML='';activeTask=null;hangarReplay=false;const target=focusTarget;focusTarget=null;if(target?.isConnected&&target.offsetParent!==null)target.focus();else canvas.focus()}
function save(){writeState(storage,mode,state);updateStats()}
function applyMode(){
 const demo=isDemo();
 document.body.classList.toggle('demo-active',demo);
 $('#trainingMode').setAttribute('aria-pressed',String(!demo));$('#demoMode').setAttribute('aria-pressed',String(demo));
 $('#modeLabel').textContent=demo?'DEMONSTRAÇÃO · SEM EXECUÇÃO TÉCNICA':'TREINAMENTO · PRÁTICA NO GITHUB';
 $('#modeDescription').textContent=demo?'Avance com respostas-modelo. Nenhuma tarefa ou Issue real é executada; progresso separado.':'Execute as tarefas no repositório e registre suas evidências no jogo. O Copilot exige autorização.';
 $('#demoRouteBtn').classList.toggle('hidden',!demo);
 $('#footerRepo').classList.toggle('hidden',demo);
 updateStats();drawSectors();
}
function switchMode(next){
 if(next===mode)return;
 save();closeModal();mode=next;storage.setItem('improve_me_game_mode',mode);state=readState(storage,mode);rewardNew=false;activeArea=null;saberOn=true;saberStarted=Date.now()-1000;
 applyMode();speak('MARIANA','GESTORA · NPC',isDemo()?'Modo de demonstração ligado! Explore as instruções e simule as entregas para montar a armadura.':'Modo treinamento ligado. Seu progresso real de prática foi preservado.','M');
}
function nextDemoTask(preferred){
 const level=nextLevel(state.completed);
 const first=preferred||'DEVOPS';
 const available=catalog.tarefas.filter(t=>!state.completed.includes(t.id)&&canAccept(t.id,state.completed));
 return available.find(t=>t.area_codigo===first&&t.nivel===level)||available.find(t=>t.nivel===level)||available.find(t=>t.area_codigo===first)||available[0];
}
function quickDemo(preferred){if(!isDemo())return;if(!officialCatalog){alert('Catálogo indisponível. Inicie o servidor local a partir do pacote completo.');return;}const t=nextDemoTask(preferred);if(t)openTask(t.id);else openReviews()}

function updateStats(){
 const count=state.completed.length,levels=earnedLevels(state.completed),next=nextLevel(state.completed);
 $('#progressCounter').textContent=isDemo()?`${count} / 50 SIMULADAS`:`${count} / 50 ENTREGUES`;
 const xp=calculateXP(state.accepted,state.completed);$('#xpLabel').textContent=`${xp} XP`;
 $('#xpTrack').style.width=(levels.length*10)+'%';$('#levelLabel').textContent=next===11?'MECH COMPLETO · 10 NÍVEIS':`PRÓXIMO NÍVEL ${next} / 10`;
 $('#armorCount').textContent=`${levels.length}/10 PEÇAS`;
 $('#armorTitle').textContent=levels.length===10?'MECH-10 · Eclipse':levels.length?`Evolução ${levels.length}/10`:'Estagiário';
 $('#armorNext').textContent=next===11?'Sabre Íon desbloqueado! Use E ou o botão no campus.':`Próxima peça: ${ARMOR[next-1].name}`;
 const slots=$('#armorSlots');slots.innerHTML=ARMOR.map((piece,i)=>`<span class="armor-slot ${levels.includes(i+1)?'unlocked':''}" title="${piece.name} — ${levels.includes(i+1)?'adquirida':'bloqueada'}" aria-label="Nível ${i+1}: ${piece.name}, ${levels.includes(i+1)?'adquirida':'bloqueada'}">${i+1}</span>`).join('');
 syncSaberUI();
 const active=state.accepted.filter(id=>!state.completed.includes(id)).length;
 $('#demoRouteBtn').textContent=count===50?'VER REVISÕES →':count?'PRÓXIMA DEMONSTRAÇÃO →':'INICIAR DEMONSTRAÇÃO RÁPIDA →';
 $('#statusText').textContent=state.accepted.length?`${count} ${isDemo()?'entrega(s) simulada(s)':'entrega(s) local(is)'} · ${active} em andamento. ${levels.length} de 10 níveis concluídos.`:'Nenhuma missão aceita. Escolha um setor para começar.';
}
function drawSectors(){const container=$('#sectorGrid');container.innerHTML='';AREAS.forEach(a=>{const done=state.completed.filter(t=>t.startsWith(a.code+'-')).length;const b=document.createElement('button');b.className='sector';b.innerHTML=`<span class="sector-icon" style="color:${a.color}">${a.icon}</span><span><strong>${a.name}</strong><small>${done}/10 ${isDemo()?'simuladas':'concluídas'}</small></span><span class="sector-arrow">→</span>`;b.onclick=()=>openArea(a.code);container.appendChild(b)})}
function openArea(code){const a=AREAS.find(a=>a.code===code);if(!a)return;activeArea=a;const tasks=getTasks(catalog,code),next=nextLevel(state.completed);speak(a.mentor.toUpperCase(),a.name.toUpperCase(),`Olá! Sou ${a.mentor}, mentor(a) de ${a.name}. ${next<=10?'Seu próximo nível é '+next+'.':'Você completou o projeto MECH!'} ${isDemo()?'Escolha uma missão e simule a entrega para visualizar a evolução.':'Escolha uma missão, pratique e entregue sua folha de reflexão.'}`,a.mentor[0]);let html=`<p>Você está em <b>${a.name}</b>. ${next<=10?'Nível '+next+' disponível em todos os setores.':'Todos os níveis estão disponíveis.'} Pode revisar desafios anteriores sem repetir a recompensa.</p><div class="tasklist">`;
for(const t of tasks){const done=state.completed.includes(t.id),accepted=state.accepted.includes(t.id),locked=!canAccept(t.id,state.completed);html+=`<button class="task ${done?'done':''} ${locked?'locked':''}" data-task="${t.id}"><span class="nr">${t.id.split('-')[1]}</span><div><strong>${escapeHTML(t.titulo)}</strong><small>${escapeHTML(t.faixa||'Treinamento')} · nível ${t.nivel}</small></div><span class="task-status">${done?(isDemo()?'✓ SIMULADA':'✓ ENTREGUE'):locked?'BLOQUEADA':accepted?'EM ANDAMENTO':'DISPONÍVEL ›'}</span></button>`}html+='</div><p class="test-footer">Clique em qualquer missão para consultar sua demanda. Para aceitar ou entregar níveis futuros, conclua os anteriores em qualquer setor.</p><div class="modal-actions"><button type="button" class="pixel-btn ghost" id="backReception">← ESCOLHER OUTRO SETOR</button></div>';openModal(a.name.toUpperCase(),`SETOR · MENTOR(A) ${a.mentor.toUpperCase()}`,html);$('#modalContent').querySelectorAll('[data-task]').forEach(el=>el.onclick=()=>openTask(el.dataset.task));$('#backReception').onclick=openBuildingMenu}
function escapeHTML(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function fullPaths(t){
 const bases={FRONT:'labs/frontend/',BACK:'labs/backend/',QA:'labs/qa/',DB:'labs/database/'};
 return (t.arquivos_de_pratica||[]).map(f=>bases[t.area_codigo]&&!f.includes('/')?bases[t.area_codigo]+f:f);
}
function hintBox(t){const l=lessonFor(t.id);if(!l)return '';return `<section class="hintbox"><button type="button" class="hint-toggle" id="hintBtn" aria-expanded="false"><span class="hint-bulb" aria-hidden="true">💡</span><span>DICA DO MENTOR <small>Mostre só se precisar de ajuda</small></span><span>+</span></button><div id="hintText" class="hidden hint-text" aria-live="polite"></div><button id="hintMore" class="hidden mini-link">MOSTRAR MAIS UMA DICA →</button></section>`}
function wireHints(t){const l=lessonFor(t.id),b=$('#hintBtn');if(!l||!b)return;let shown=0;const box=$('#hintText'),more=$('#hintMore');
 const update=()=>{if(shown&&needsProof(t.id)&&!isDemo())sendEvent('hint',t.id,{n:shown});box.innerHTML=l.hints.slice(0,shown).map((h,i)=>`<p><b>Dica ${i+1}</b> · ${escapeHTML(h)}</p>`).join('');box.classList.toggle('hidden',shown===0);more.classList.toggle('hidden',shown===0||shown===l.hints.length);b.setAttribute('aria-expanded',String(shown>0))};
 b.onclick=()=>{shown=shown?0:1;update()};more.onclick=()=>{shown=Math.min(l.hints.length,shown+1);update()};
}
function areaPrep(t){
 const prep={
 FRONT:['Abrir a interface local','Abra labs/frontend/index.html no navegador. Para testar fetch local, na raiz do clone execute python -m http.server 8001 e abra http://127.0.0.1:8001/labs/frontend/. Use F12 para Inspecionar, Console e modo responsivo.'],
 BACK:['Iniciar a API','Na raiz do clone: python labs/backend/service.py. Em outro terminal: curl -i http://127.0.0.1:8765/health (no PowerShell use curl.exe -i). Ctrl+C encerra a API.'],
 QA:['Executar os testes','Na raiz do clone: python -m unittest discover -s labs/qa -p "test_*.py" -v. Confira a saída de cada caso. Para o código de retorno: $LASTEXITCODE no PowerShell ou echo $? no Bash.'],
 DEVOPS:['Verificar ambiente DevOps','Na raiz do clone: python -m unittest discover -s tests -v e python -m unittest discover -s training/tests -v. Nos desafios Docker, confirme docker version e docker compose version. Use somente a homologação local fictícia.'],
 DB:['Abrir a base SQLite pelo Python','Na raiz do clone, execute python labs/database/seed.py. Depois execute python para abrir o interpretador e use os comandos abaixo. Crie cópia descartável para modificações: não altere dados reais.']
 };
 const [title,description]=prep[t.area_codigo]||['Preparação','Consulte o README.'];
 const db=t.area_codigo==='DB'?`<pre class="command">import sqlite3
from pathlib import Path
from shutil import copy2
work = Path("labs/database/demo_treino.db")
if not work.exists():
    copy2("labs/database/demo.db", work)

db = sqlite3.connect(work)
db.execute("PRAGMA foreign_keys = ON")
print(db.execute("SELECT * FROM tarefas").fetchall())
# Ao terminar: db.close(); exit()</pre>`:'';
 return `<details class="area-prep"><summary>PREPARAÇÃO DO LABORATÓRIO · ${escapeHTML(title)}</summary><p>${escapeHTML(description)}</p>${db}</details>`;
}
function lessonHTML(t){const l=lessonFor(t.id);if(!l)return '';return `<div class="lesson-card"><h3>Roteiro da atividade</h3><p>${isDemo()?'Leia os passos para entender a prática. A demonstração não executa os comandos.':needsProof(t.id)?'Tudo é feito aqui na tela, na bancada de prática que aparece depois do aceite.':'Abra o clone do repositório no VS Code e realize o roteiro em seu próprio ambiente de treino.'}</p>${needsProof(t.id)&&!isDemo()?'':areaPrep(t)}<ol class="lesson-steps">${l.steps.map((step,i)=>`<li><span class="step-number">${i+1}</span><div>${escapeHTML(step)}</div></li>`).join('')}</ol><div class="lesson-check"><strong>O QUE ENTREGAR</strong><p>${escapeHTML(l.evidence)}</p></div></div>${hintBox(t)}`}
function showSetup(){const task=activeTask;openModal('PREPARAR AMBIENTE','TREINAMENTO REAL',`<div class="detail-box"><strong>1 · CLONE O REPOSITÓRIO</strong><p>Abra o terminal no diretório onde deseja praticar. Execute os comandos:</p><pre class="command">git clone https://github.com/ded3v/Improve_ME.git
cd Improve_ME
code .</pre><p>Se já possui o repositório, use a pasta existente. Para registrar seu trabalho sem alterar a principal, use uma branch própria; se não tiver acesso de escrita, faça fork antes.</p><pre class="command">git switch -c treino/minha-missao</pre></div><div class="detail-box"><strong>2 · EXECUTE E VERIFIQUE</strong><p>Use o roteiro da atividade e os arquivos indicados. Python é necessário nos laboratórios Back-end, QA e banco; Git e VS Code são recomendados. Docker só quando o desafio pedir. SQLite é acessível pelo módulo sqlite3 do Python.</p></div><div class="detail-box"><strong>3 · MENTORIA E EVIDÊNCIAS</strong><p>Autorize o Copilot no seu IDE, se desejar o percurso mediado por IA. Compare resultados reais com o critério de aceite, registre comandos e saídas, commits ou PRs. Não publique dados pessoais ou segredos.</p></div><div class="modal-actions"><button class="pixel-btn primary" id="setupBack">VOLTAR À MISSÃO</button></div>`);$('#setupBack').onclick=()=>task?openTask(task.id):closeModal()}
function openTask(id){const t=catalog.tarefas.find(t=>t.id===id);if(!t||!isTask(t))return;activeTask=t;const a=AREAS.find(a=>a.code===t.area_codigo),accepted=state.accepted.includes(id),done=state.completed.includes(id),allowed=canAccept(id,state.completed);let html=`${isDemo()&&!done&&allowed&&officialCatalog?'<div class="fast-action"><button id="quickSimulate" class="pixel-btn primary">SIMULAR ENTREGA →</button><small>O passo a passo completo está logo abaixo.</small></div>':''}<div class="chipline"><span class="tag">${a.name.toUpperCase()}</span><span class="tag">NÍVEL ${t.nivel}/10</span><span class="tag">${escapeHTML(t.faixa||'TREINO')}</span>${t.natureza?`<span class="tag">${escapeHTML(t.natureza.toUpperCase())}</span>`:''}</div><div class="detail-box"><strong>DEMANDA DA EMPRESA</strong><p>${escapeHTML(t.demanda)}</p></div><div class="detail-box"><strong>O QUE COMPROVA A ENTREGA</strong><p>${escapeHTML(t.criterio_aceite)}</p></div>${connectionHTML(t)}<div class="detail-box"><strong>ARQUIVOS DE PRÁTICA</strong><p class="inline-code">${escapeHTML(fullPaths(t).join(' · '))}</p><p>${escapeHTML(t.comando_apoio||'')}</p>${isDemo()||needsProof(t.id)?'':`<a href="https://github.com/ded3v/Improve_ME" target="_blank" rel="noopener">Abrir repositório de treinamento ↗</a><button class="mini-link setup-link" id="setupBtn">PREPARAR AMBIENTE NO VS CODE</button>`}</div>${isDemo()?solutionHTML(t,true):needsProof(t.id)?`<div class="detail-box"><strong>EM PALAVRAS SIMPLES</strong><p>${escapeHTML(solutionFor(t.id).ideia)}</p></div>${lessonHTML(t)}`:lessonHTML(t)}${!isDemo()&&done&&t.id==='DEVOPS-03'?'<div class="detail-box"><strong>EVIDÊNCIAS HISTÓRICAS</strong><p><a target="_blank" rel="noopener" href="https://github.com/ded3v/Improve_ME/issues/1">Issue #1</a> · <a target="_blank" rel="noopener" href="https://github.com/ded3v/Improve_ME/pull/2">PR #2</a></p></div>':!isDemo()&&done&&t.id==='DEVOPS-05'?'<div class="detail-box"><strong>EVIDÊNCIAS HISTÓRICAS</strong><p><a target="_blank" rel="noopener" href="https://github.com/ded3v/Improve_ME/issues/3">Issue #3</a> · <a target="_blank" rel="noopener" href="https://github.com/ded3v/Improve_ME/pull/4">PR #4</a></p></div>':''}`;
if(!officialCatalog)html+='<p class="notice">Catálogo oficial indisponível. As missões de exemplo podem ser consultadas, mas não aceitas ou entregues até que o catálogo seja carregado.</p>';
if(done){html+=`<div class="res-box">${isDemo()?'✓ Entrega simulada. Nenhuma prática real foi executada.':'✓ Folha entregue localmente. A revisão técnica é separada.'}</div><div class="modal-actions"><button id="viewReceipt" class="pixel-btn primary">VER FOLHA ENTREGUE</button><button id="viewFeedback" class="pixel-btn secondary">DEVOLUTIVA</button><button id="backToArea" class="pixel-btn ghost">VOLTAR</button></div>`}
else if(!allowed||!officialCatalog){html+=`<p class="notice">${officialCatalog?'Para liberar este nível, conclua os níveis anteriores em qualquer setor.':'Inicie o servidor com training/catalog.json na raiz.'}</p><div class="modal-actions"><button id="backToArea" class="pixel-btn ghost">VOLTAR</button></div>`}
else if(isDemo()){html+=`<div class="demo-callout"><b>DEMONSTRAÇÃO OFFLINE</b><p>Veja a folha, as respostas-modelo e a recompensa sem executar o laboratório. Este registro é isolado do treino real.</p></div><div class="modal-actions"><button id="simulateBtn" class="pixel-btn primary">SIMULAR ENTREGA E EVOLUIR →</button><button id="backToArea" class="pixel-btn ghost">VOLTAR</button></div>`}
else if(!accepted){html+=`<div class="detail-box"><strong>RECOMPENSA DO NÍVEL</strong><p>${earnedLevels(state.completed).includes(t.nivel)?'Peça já adquirida neste nível.':'◈ '+ARMOR[t.nivel-1].name}</p></div><label class="checkline"><input type="checkbox" id="acceptConsent"><span>Autorizo o registro do aceite neste navegador. Nenhuma ação externa será feita automaticamente.</span></label><div class="modal-actions"><button id="acceptTask" class="pixel-btn primary">ACEITAR MISSÃO +5 XP</button><button id="backToArea" class="pixel-btn ghost">VOLTAR</button></div>`}
else if(needsProof(id)){html+=`<div class="res-box">✓ Missão aceita. A peça só é liberada depois que a verificação técnica aprovar sua solução.</div>${benchHTML}<div id="stuck"><button class="pixel-btn ghost" id="stuckBtn">TRAVEI: MOSTRAR O PASSO A PASSO</button></div>${inStudy?'':`<div class="detail-box"><strong>MENTORIA COM COPILOT · AUTORIZAÇÃO</strong><label class="checkline"><input id="copilotConsent" type="checkbox"><span>Autorizo o uso do Copilot para simular o mentor neste exercício. Eu continuo responsável pela execução e revisão.</span></label><button id="promptBtn" class="pixel-btn secondary" disabled>COPIAR PROMPT DO MENTOR</button><p id="promptStatus" class="test-footer">No percurso mediado por IA, use o Copilot após autorizar. Sem autorização, a prática permanece manual.</p></div>`}<div class="modal-actions"><button id="deliveryBtn" class="pixel-btn primary" ${state.proofs[id]?'':'disabled'}>ABRIR FOLHA DE ENTREGA →</button><button id="backToArea" class="pixel-btn ghost">VOLTAR</button></div>`}
else{html+=`<div class="res-box">✓ Missão aceita. Pratique no repositório, consulte seu mentor e, quando terminar, preencha a folha de entrega.</div><div class="detail-box"><strong>MENTORIA COM COPILOT · AUTORIZAÇÃO</strong><label class="checkline"><input id="copilotConsent" type="checkbox"><span>Autorizo o uso do Copilot para simular o mentor neste exercício. Eu continuo responsável pela execução e revisão.</span></label><button id="promptBtn" class="pixel-btn secondary" disabled>COPIAR PROMPT DO MENTOR</button><p id="promptStatus" class="test-footer">No percurso mediado por IA, use o Copilot após autorizar. Sem autorização, a prática permanece manual.</p></div>
<div class="modal-actions"><button id="deliveryBtn" class="pixel-btn primary">ABRIR FOLHA DE ENTREGA →</button><button id="issueBtn" class="pixel-btn secondary">CRIAR ISSUE NO GITHUB ↗</button><button id="automaticBtn" class="pixel-btn ghost">AUTOMAÇÃO LOCAL ⚙</button></div><div class="mail-field"><label for="studentEmail">Seu e-mail para delegação (opcional)</label><input id="studentEmail" type="email" autocomplete="email" placeholder="voce@exemplo.com"></div><div class="modal-actions"><button id="mailBtn" class="pixel-btn ghost">PREPARAR E-MAIL ↗</button><button id="backToArea" class="pixel-btn ghost">VOLTAR</button></div><p class="test-footer">GitHub: revise e publique a Issue. E-mail: abra o rascunho. A automação direta requer credenciais autorizadas no servidor.</p>`}
openModal(t.titulo.toUpperCase(),`MISSÃO ${id} · ${a.mentor.toUpperCase()}`,html);$('#backToArea').onclick=()=>openArea(t.area_codigo);wireHints(t);const setup=$('#setupBtn');if(setup)setup.onclick=showSetup;const simulate=$('#simulateBtn');if(simulate)simulate.onclick=()=>openSimulation(t);const fast=$('#quickSimulate');if(fast)fast.onclick=()=>openSimulation(t);const feedback=$('#viewFeedback');if(feedback)feedback.onclick=()=>showFeedback(t);
const accept=$('#acceptTask');if(accept)accept.onclick=()=>{if(!$('#acceptConsent').checked){alert('Confirme o aceite local da missão para continuar.');return}if(!state.accepted.includes(id)){state.accepted.push(id);save()}drawSectors();openTask(id)};
const issue=$('#issueBtn');if(issue)issue.onclick=()=>{if(confirm(`Abrir o GitHub para revisar e publicar a Issue ${id}? Nenhuma alteração foi feita ainda.`)){window.open(makeIssueUrl(t),'_blank','noopener')}};
const mail=$('#mailBtn');if(mail)mail.onclick=()=>{try{window.location.href=makeEmailUrl(t,$('#studentEmail').value)}catch(e){alert(e.message)}};
const auto=$('#automaticBtn');if(auto)auto.onclick=()=>openIntegration(t);
const stuck=$('#stuckBtn');if(stuck)stuck.onclick=()=>{sendEvent('hint',t.id,{n:3});$('#stuck').innerHTML=solutionHTML(t,true)};
const bench=$('#bench');if(bench)mountBench(bench,t,{proof:state.proofs[id],onPass:p=>{state.proofs[id]={codigo:p.codigo,tentativas:p.tentativas};save();const b=$('#deliveryBtn');if(b)b.disabled=false}});
const d=$('#deliveryBtn');if(d)d.onclick=()=>openPaper(t);
const r=$('#viewReceipt');if(r)r.onclick=()=>showReceipt(t);
const consent=$('#copilotConsent');if(consent){consent.onchange=()=>$('#promptBtn').disabled=!consent.checked;$('#promptBtn').onclick=()=>copyText(`Você é ${a.mentor}, mentor(a) fictício(a) de ${a.name} na empresa fictícia Improve_ME. Eu sou estagiário(a) e estou começando.

Minha missão é ${t.id}: ${t.demanda}
Critério de aceite: ${t.criterio_aceite}${needsProof(t.id)?'\n\nMaterial do caso:\n'+[...document.querySelectorAll('.bench-doc')].map(d=>d.querySelector('b').firstChild.textContent.trim()+':\n'+d.querySelector('pre').textContent).join('\n\n')+'\n\nArquivo que posso editar:\n'+($('#benchFile')?.value||''):''}

Regras da conversa:
1. Faça uma pergunta ou dê uma pista por vez. Não entregue a solução, mesmo se eu pedir.
2. Se minha hipótese estiver errada, aponte onde devo olhar de novo.
3. Explique também como esta área depende das outras (${JOURNEY.map(s=>s.id.split('-')[0]).join(', ')}).
4. Não execute nada, não altere arquivos e não diga que testou algo.
5. Não consulte arquivos do repositório que contenham a resposta.

Comece perguntando o que eu já observei.`,$('#promptStatus'))}
}
async function copyText(text,status){try{await navigator.clipboard.writeText(text);status.textContent='Copiado. Cole no destino de sua escolha.'}catch{status.textContent='Não foi possível copiar automaticamente; selecione e copie o texto abaixo.';const field=document.createElement('textarea');field.className='copy-fallback';field.readOnly=true;field.value=text;status.after(field);field.select()}}
function connectionHTML(t){
 if(inStudy)return '';const i=AREA_INFO[t.area_codigo],n=journeyIndex(t.id),step=JOURNEY[n];
 return `<details class="connect" ${step?'open':''}><summary>COMO ESTA ÁREA SE CONECTA COM AS OUTRAS</summary><ul><li><b>O que faz:</b> ${escapeHTML(i.faz)}</li><li><b>Recebe:</b> ${escapeHTML(i.recebe)}</li><li><b>Entrega:</b> ${escapeHTML(i.entrega)}</li><li><b>Se falhar:</b> ${escapeHTML(i.falha)}</li></ul>${step?`<p class="handoff"><b>Jornada do chamado · etapa ${n+1} de 5</b><br>Pergunta desta etapa: ${escapeHTML(step.confere)}<br>Você passa adiante: ${escapeHTML(step.passa)}</p>`:''}</details>`;
}
function openJourney(){
 openModal('JORNADA DO CHAMADO',CASE.titulo.toUpperCase(),`<p>${escapeHTML(CASE.texto)}</p><div class="journey">${JOURNEY.map((s,i)=>{const t=catalog.tarefas.find(t=>t.id===s.id),a=AREAS.find(a=>a.code===t.area_codigo),done=state.completed.includes(s.id);return `<div class="journey-step ${done?'done':''}"><span class="journey-n" style="background:${a.color}">${done?'✓':i+1}</span><div><b>${escapeHTML(a.name)} · ${escapeHTML(a.mentor)}</b><p>${escapeHTML(s.confere)}</p><p class="handoff">Passa adiante → ${escapeHTML(s.passa)}</p><button class="mini-link" data-journey="${s.id}">${done?'REVER':'ABRIR'} MISSÃO ${s.id} →</button></div></div>`}).join('')}</div><p class="notice">${journeyDone(state.completed)===5?'Jornada completa! O mesmo sintoma poderia nascer em qualquer uma das cinco áreas. Por isso elas precisam trocar informações claras.':'Faça na ordem. As cinco missões estão abertas desde o início.'}</p>`);
 for(const b of $('#modalContent').querySelectorAll('[data-journey]'))b.onclick=()=>openTask(b.dataset.journey);
}
function openPaper(t){
 if(isDemo()||!officialCatalog||!state.accepted.includes(t.id)||state.completed.includes(t.id)||!canAccept(t.id,state.completed))return;
 const question=questionFor(t),a=AREAS.find(a=>a.code===t.area_codigo),proof=state.proofs[t.id];if(needsProof(t.id)&&!proof)return;
 speak(a.mentor.toUpperCase(),a.name.toUpperCase(),'Quase lá! Me conte em uma ou duas frases o que você fez.',a.mentor[0]);
 openModal('ENTREGAR MISSÃO',`RESPONSÁVEL · ${a.mentor.toUpperCase()}`,`<div class="paper"><div class="paper-heading"><h3>Folha de entrega</h3><span class="paper-stamp">PARA<br>${a.mentor.toUpperCase()}</span></div><p class="paper-meta">${t.id} · ${escapeHTML(t.titulo)}</p>${proof?`<p><b>✓ Verificação aprovada</b> · código ${escapeHTML(proof.codigo)}</p>`:''}<label class="paper-question" for="answer">${escapeHTML(question)}</label><textarea id="answer" rows="4" maxlength="1500" placeholder="${proof?'Uma ou duas frases bastam.':'Uma ou duas frases. Inclua o que comprova: comando, link ou resultado.'}">${escapeHTML(typeof state.drafts[t.id]==='string'?state.drafts[t.id]:'')}</textarea></div><div class="modal-actions"><button id="submitPaper" class="pixel-btn primary" disabled>ENTREGAR E GANHAR A PEÇA →</button><button id="returnDetail" class="pixel-btn ghost">VOLTAR</button></div><p id="deliveryStatus" class="test-footer" role="status"></p>`);
 const read=()=>({answer:$('#answer').value,...(proof?{proof:proof.codigo}:{})});
 const refresh=()=>{state.drafts[t.id]=$('#answer').value;save();const can=validateDelivery(read());$('#submitPaper').disabled=!can;$('#deliveryStatus').textContent=can?'Pronto para entregar.':'Escreva pelo menos três palavras.'};
 $('#answer').addEventListener('input',refresh);$('#returnDetail').onclick=()=>openTask(t.id);
 $('#submitPaper').onclick=()=>{try{const result=submitDelivery(state,t.id,read(),question);save();if(needsProof(t.id))sendEvent('delivery',t.id,{resposta:state.receipts[t.id].answer});drawSectors();showReward(t,result)}catch(e){$('#deliveryStatus').textContent=e.message}};
 refresh();$('#answer').focus();
}
function openSimulation(t){
 if(!isDemo()||!officialCatalog||!canAccept(t.id,state.completed)||state.completed.includes(t.id))return;
 openModal('FOLHA DEMONSTRATIVA',t.id,`<div class="paper receipt"><div class="paper-heading"><h3>Folha de entrega</h3><span class="paper-stamp">EXEMPLO<br>DEMO</span></div><b>${escapeHTML(questionFor(t))}</b><p>${escapeHTML(referenceFor(t)[0])}</p></div><p class="notice">Resposta de exemplo. Nada foi executado de verdade.</p><div class="modal-actions"><button id="confirmSimulatedTop" class="pixel-btn primary">ENTREGAR EXEMPLO E MONTAR PEÇA →</button><button id="backSimulation" class="pixel-btn ghost">VOLTAR</button></div>`);
 $('#backSimulation').onclick=()=>openTask(t.id);const deliver=()=>{try{const result=simulatedDelivery(state,t,mode);save();drawSectors();showReward(t,result)}catch(e){alert(e.message)}};$('#confirmSimulatedTop').onclick=deliver;
}
function feedbackHTML(t){
 const r=state.receipts[t.id],ref=referenceFor(t);
 return `<section class="feedback-card"><div class="feedback-title"><span>✓</span><div><h3>Devolutiva do mentor</h3><p>Compare com a referência. Há outras respostas válidas.</p></div></div><div class="feedback-item"><b>${escapeHTML(questionFor(t))}</b>${r&&!isDemo()?`<div class="your-answer"><small>SUA RESPOSTA</small><p>${escapeHTML(r.answer)}</p></div>`:''}<div class="reference-answer"><small>REFERÊNCIA</small><p>${escapeHTML(ref[0])} ${escapeHTML(ref[1])}</p></div></div></section>${solutionHTML(t,false)}`;
}
// Passo a passo para iniciantes: aberto na demonstração; no treino, só quando pedido.
function solutionHTML(t,open){const g=solutionFor(t.id);if(!g)return '';return `<details class="solution" ${open?'open':''}><summary>PASSO A PASSO DA SOLUÇÃO</summary><p class="idea"><b>Em palavras simples:</b> ${escapeHTML(g.ideia)}</p><ol>${g.passos.map(x=>`<li>${escapeHTML(x)}</li>`).join('')}</ol>${g.codigo?`<pre class="command">${escapeHTML(g.codigo)}</pre>`:''}<p class="idea"><b>Como saber que deu certo:</b> ${escapeHTML(g.confere)}</p></details>`}
function showFeedback(t){if(!state.completed.includes(t.id))return;openModal('DEVOLUTIVA · '+t.id,'REVISÃO',feedbackHTML(t)+`<div class="modal-actions"><button id="showReviewReceipt" class="pixel-btn primary">VER FOLHA</button><button id="feedbackBack" class="pixel-btn ghost">VOLTAR À BIBLIOTECA</button></div>`);$('#showReviewReceipt').onclick=()=>showReceipt(t);$('#feedbackBack').onclick=openReviews}
function downloadText(content,name){const url=URL.createObjectURL(new Blob([content],{type:'text/markdown;charset=utf-8'}));const link=document.createElement('a');link.href=url;link.download=name;link.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
function openReviews(){
 const complete=state.completed.length;
 openModal('BIBLIOTECA DE REVISÃO',isDemo()?'RESPOSTAS DE DEMONSTRAÇÃO':'RESPOSTAS APÓS ENTREGA',`<p>Consulte as referências das atividades entregues neste modo. ${complete}/50 disponíveis. Ao concluir todas as áreas, baixe o caderno completo. As referências não são gabaritos únicos.</p>${complete===50?`<button id="downloadAll" class="pixel-btn primary">BAIXAR CADERNO COMPLETO (.MD)</button>`:''}<div class="review-grid">${AREAS.map(a=>`<section class="review-area"><h3>${a.name} <small>${state.completed.filter(id=>id.startsWith(a.code+'-')).length}/10</small></h3>${getTasks(catalog,a.code).map(t=>`<button class="review-entry" data-review="${t.id}" ${state.completed.includes(t.id)?'':'disabled'}><span>${t.nivel.toString().padStart(2,'0')} · ${escapeHTML(t.titulo)}</span><span>${state.completed.includes(t.id)?'✓':'🔒'}</span></button>`).join('')}</section>`).join('')}</div>`);
 for(const b of document.querySelectorAll('[data-review]'))b.onclick=()=>{const t=catalog.tarefas.find(x=>x.id===b.dataset.review);if(t)showFeedback(t)};
 const d=$('#downloadAll');if(d)d.onclick=()=>{if(state.completed.length!==50)return;const md=['# Improve_ME — Caderno de referências',isDemo()?'**Modo demonstração: nenhum trabalho real foi comprovado.**':'**Referências de estudo após as entregas declaradas.**','As respostas são exemplos, não gabaritos únicos.'];for(const t of catalog.tarefas){md.push('',`## ${t.id} — ${t.titulo}`,'',`Critério: ${t.criterio_aceite}`);md.push('',`**${questionFor(t)}**`,referenceFor(t)[0],referenceFor(t)[1])}downloadText(md.join('\n'),`Improve_ME_referencias_${mode}.md`)};
}
function showReward(t,result){
 rewardStart=Date.now();rewardLevel=result.level;rewardNew=result.newPiece;rewardFinal=result.final&&result.newPiece;if(rewardFinal){saberOn=true;saberStarted=Date.now();syncSaberUI()}
 const title=result.newPiece?(result.final?'MECH-10 ECLIPSE!':'NOVA PEÇA ADQUIRIDA!'):'MISSÃO ENTREGUE!';
 const text=result.newPiece?ARMOR[result.level-1].desc:'Você concluiu mais uma atividade, sem duplicar a peça deste nível.';
 const a=AREAS.find(a=>a.code===t.area_codigo);
 speak(a.mentor.toUpperCase(),a.name.toUpperCase(),isDemo()?'Entrega de exemplo registrada! O modo de demonstração não executa a atividade.':result.final?'Você montou o MECH completo! Continue explorando e praticando nos outros setores.':`Recebi sua folha de reflexão. ${result.newPiece?'Sua nova peça está pronta!':'Mais um registro de aprendizagem.'} ${needsProof(t.id)?'A verificação técnica aprovou sua solução.':'A revisão técnica continua no repositório.'}`,a.mentor[0]);
 openModal(title,isDemo()?'PROJETO MECH · SIMULAÇÃO':'PROJETO MECH · ENTREGA REGISTRADA',`<div class="reward-panel ${rewardFinal?'final-reward':''}"><div class="assembly-stage"><canvas id="rewardCanvas" width="320" height="250" aria-label="Animação da nova peça de armadura"></canvas><span class="assembly-status" id="assemblyStatus">MONTAGEM</span></div><div class="reward-info"><span class="eyebrow">${earnedLevels(state.completed).length}/10 PEÇAS · +25 XP</span><h3>${result.newPiece?ARMOR[result.level-1].name:'Registro adicional'}</h3><p>${text}</p><p>${result.final?'O MECH-10 já é seu personagem jogável. Ative ou desative o Sabre Íon com E ou pelo botão no campus.':'A próxima peça pode ser obtida em qualquer área no nível '+nextLevel(state.completed)+'.'}</p></div></div>${rewardFinal?'<div class="final-unlock"><b>⚡ SISTEMA ECLIPSE ONLINE</b><p>Dez níveis conquistados. Sabre Íon liberado! A transformação é sua; as demais missões continuam disponíveis para praticar todas as áreas.</p></div>':''}<div class="modal-actions"><button id="continueGame" class="pixel-btn primary">${rewardFinal?'CONTROLAR MECH-10':'CONTINUAR EXPLORANDO'} →</button><button id="receiptBtn" class="pixel-btn ghost">VER FOLHA</button><button id="jumpFeedback" class="pixel-btn secondary">VER DEVOLUTIVA ↓</button>${journeyIndex(t.id)>=0&&!inStudy?'<button id="journeyBack" class="pixel-btn secondary">CONTINUAR A JORNADA →</button>':''}${isDemo()&&state.completed.length<50?`<button id="demoNext" class="pixel-btn secondary">PRÓXIMA MISSÃO →</button>`:''}</div>${feedbackHTML(t)}`);
 $('#continueGame').onclick=closeModal;if($('#journeyBack'))$('#journeyBack').onclick=openJourney;$('#receiptBtn').onclick=()=>showReceipt(t);$('#jumpFeedback').onclick=()=>$('.feedback-card').scrollIntoView({behavior:reduceMotion?'auto':'smooth',block:'start'});const n=$('#demoNext');if(n)n.onclick=()=>quickDemo(t.area_codigo);
}
function showReceipt(t){
 const r=state.receipts[t.id];if(!r)return;
 const markdown=reportMarkdown(t,r);
 openModal('FOLHA ENTREGUE',`MISSÃO · ${t.id}`,`<div class="paper receipt"><div class="paper-heading"><h3>Registro de reflexão</h3><span class="paper-stamp">${r.simulated?'SIMULADA<br>DEMO':'ENTREGUE<br>LOCALMENTE'}</span></div><section class="paper-item"><b>${escapeHTML(r.question)}</b><p>${escapeHTML(r.answer)}</p></section>${r.proof&&!r.simulated?`<p><b>Verificação aprovada</b> · código ${escapeHTML(r.proof)}</p>`:''}</div><p class="notice">${r.simulated?'Esta folha é somente um exemplo. Não deve ser anexada como evidência real.':'Você pode copiar ou baixar a folha e anexá-la manualmente ao Issue/PR para revisão. Não encerramos Issues automaticamente.'}</p><div class="modal-actions"><button id="copyReport" class="pixel-btn primary">COPIAR MARKDOWN</button><button id="downloadReport" class="pixel-btn secondary">BAIXAR FOLHA (.MD)</button><button id="receiptFeedback" class="pixel-btn secondary">DEVOLUTIVA</button><button id="backReceipt" class="pixel-btn ghost">VOLTAR</button></div><p id="reportStatus" class="test-footer" role="status"></p>`);
 $('#copyReport').onclick=()=>copyText(markdown,$('#reportStatus'));
 $('#downloadReport').onclick=()=>{const url=URL.createObjectURL(new Blob([markdown],{type:'text/markdown;charset=utf-8'}));const link=document.createElement('a');link.href=url;link.download=`Improve_ME_${t.id}_${r.simulated?'SIMULACAO':'entrega'}.md`;link.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
 $('#backReceipt').onclick=()=>openTask(t.id);$('#receiptFeedback').onclick=()=>showFeedback(t);
}
function openArmor(){
 const levels=earnedLevels(state.completed);
 openModal('HANGAR MECH','CÂMARA DE MONTAGEM',`<div class="hangar-card"><div class="assembly-stage"><canvas id="hangarCanvas" width="384" height="300" aria-label="Visualização ampliada da evolução do robô"></canvas><span id="hangarStatus" class="assembly-status"></span></div><div><h3>${levels.length===10?'MECH-10 ECLIPSE':levels.length?'EXOARMADURA EM MONTAGEM':'ESTAGIÁRIO · BASE'}</h3><p>Uma peça por nível, independentemente do setor. Reveja somente as peças conquistadas neste modo.</p><button class="pixel-btn secondary" id="replayMech" ${levels.length?'':'disabled'}>↻ REVER MONTAGEM</button>${levels.length===10?'<p>Sabre Íon disponível no campus. A lâmina é apenas cosmética.</p>':''}</div></div><div class="inventory">${ARMOR.map((a,i)=>`<div class="inventory-piece ${levels.includes(i+1)?'owned':''}"><span class="inventory-icon">${a.icon}</span><div><b>${i+1}. ${a.name}</b><small>${a.desc}</small></div><span>${levels.includes(i+1)?'✓ ADQUIRIDA':'BLOQUEADA'}</span></div>`).join('')}</div>`);
 $('#replayMech').onclick=()=>{hangarStart=Date.now();hangarReplay=true};
}
function openLog(){const ids=[...state.accepted].sort();openModal('MINHAS FOLHAS','REGISTROS DE APRENDIZAGEM',ids.length?`<p>Volte às atividades em andamento ou consulte suas entregas. Os registros são somente deste navegador.</p><div class="tasklist">${ids.map(id=>{const t=catalog.tarefas.find(x=>x.id===id);return `<button class="task" data-log="${id}"><span class="nr">${id}</span><div><strong>${escapeHTML(t?.titulo||id)}</strong><small>${state.completed.includes(id)?(isDemo()?'Simulada localmente':'Entregue localmente'):state.drafts[id]?'Rascunho salvo':'Aceita'}</small></div><span class="task-status">›</span></button>`}).join('')}</div>`:'<p>Você ainda não aceitou nenhuma missão. Escolha um setor no campus para começar.</p>');for(const b of document.querySelectorAll('[data-log]'))b.onclick=()=>{const t=catalog.tarefas.find(x=>x.id===b.dataset.log);if(t){if(state.completed.includes(t.id))showReceipt(t);else openTask(t.id)}}}
function openIntegration(t){if(isDemo())return;openModal(`AUTOMAÇÃO DA MISSÃO ${t.id}`,'MODO LOCAL AUTORIZADO',`<p>Se você iniciou <code>integrations/server.py</code> localmente e configurou credenciais, pode solicitar criação da Issue e envio SMTP. O servidor permanece em <b>127.0.0.1</b>; não coloque tokens no GitHub nem em hospedagem pública.</p><div class="mail-field"><label for="privateCode">Chave temporária do servidor (não será salva)</label><input id="privateCode" type="password" autocomplete="off" placeholder="Chave definida no servidor"></div><div class="mail-field"><label for="privateEmail">E-mail do participante (opcional)</label><input id="privateEmail" type="email" placeholder="voce@exemplo.com"></div><label class="checkline"><input id="allowRemote" type="checkbox"><span>Confirmo que autorizo especificamente a criação da Issue ${t.id} e, caso SMTP esteja configurado, o envio da notificação para o endereço informado.</span></label><div class="modal-actions"><button class="pixel-btn primary" id="sendReal">CONFIRMAR DELEGAÇÃO</button><button class="pixel-btn ghost" id="returnTask">VOLTAR</button></div><p class="test-footer" id="apiResult">Esta opção é destinada apenas à demonstração local em ambiente sob seu controle.</p>`);
$('#returnTask').onclick=()=>openTask(t.id);$('#sendReal').onclick=async()=>{if(!$('#allowRemote').checked){$('#apiResult').textContent='É necessário autorizar a ação remota.';return}const key=$('#privateCode').value, recipient=$('#privateEmail').value.trim();const button=$('#sendReal'),status=$('#apiResult');button.disabled=true;status.textContent='Solicitando ao servidor local...';try{const r=await fetch('/api/delegations',{method:'POST',headers:{'Content-Type':'application/json','X-Improve-Demo-Key':key},body:JSON.stringify({task_id:t.id,recipient,confirm:true})});const j=await r.json();status.textContent=j.message||'Resposta recebida.';if(j.issue_url){const link=document.createElement('a');link.href=j.issue_url;link.target='_blank';link.rel='noopener';link.textContent=' Abrir Issue criada ↗';status.appendChild(link)}}catch{ status.textContent='Servidor local não disponível. Use a criação manual de Issue na missão.' }finally{button.disabled=false}}}
function guide(){if(isDemo()){openModal('COMO FUNCIONA?','GUIA OFFLINE',`<div class="demo-callout"><b>MODO DEMONSTRAÇÃO</b><p>Escolha uma missão ou use o botão de demonstração rápida. Leia o roteiro e as dicas, simule a folha, confirme a entrega de exemplo e veja a nova peça. Use Próxima missão até o MECH-10; o progresso não conta como treinamento. A biblioteca armazena as referências vistas neste modo.</p></div><div class="modal-actions"><button class="pixel-btn primary" id="playBtn">VOLTAR AO CAMPUS</button></div>`);$('#playBtn').onclick=closeModal;return}openModal('COMO FUNCIONA?','GUIA RÁPIDO',`<p>Você é um estagiário recém-contratado. A missão é explorar uma empresa fictícia, pedir ajuda e praticar sem arriscar sistemas reais.</p><div class="detail-box"><strong>01 · EXPLORE</strong><p>Clique em ENTRAR NO PRÉDIO para escolher um dos cinco setores na recepção. Você também pode usar setas/WASD, clicar nas portas ou escolher um setor no painel. Pressione Enter próximo à porta para entrar diretamente.</p></div><div class="detail-box"><strong>02 · ACEITE</strong><p>Escolha o nível disponível em qualquer setor e autorize seu aceite local. Ganhe 5 XP de exploração; isso <b>não</b> certifica conclusão técnica.</p></div><div class="detail-box"><strong>03 · DELEGUE</strong><p>Envie a demanda para uma Issue do GitHub ou prepare o e-mail. Em ambos os casos, você controla a confirmação final.</p></div><div class="detail-box"><strong>04 · APRENDA</strong><p>Abra o repositório no VS Code e utilize os perfis do Copilot após sua autorização. Registre hipótese, código e evidências; o GitHub Actions confere verificações técnicas.</p></div><div class="detail-box"><strong>05 · REFLITA E EVOLUA</strong><p>Conte em uma ou duas frases o que você fez e entregue ao mentor fictício. Se for iniciante, veja antes o passo a passo no modo Demonstração. A primeira entrega em cada nível libera uma peça visual. Complete os dez níveis para controlar o MECH-10 Eclipse e desbloquear o Sabre Íon (tecla E). No hangar você pode rever a montagem das peças conquistadas.</p></div><p class="notice">O modo demonstração offline usa exemplos e progresso separado; o treinamento exige suas respostas e evidências. O jogo não é uma avaliação educacional validada. Os pontos são demonstrativos; a competência depende de evidências e revisão humanas.</p><div class="modal-actions"><button class="pixel-btn primary" id="playBtn">ENTENDI · JOGAR</button></div>`);$('#playBtn').onclick=closeModal}
function openBuildingMenu(){
 player.dx=player.dy=0;
 speak('MARIANA','GESTORA · NPC','Bem-vindo à recepção! Escolha um dos cinco setores para consultar suas missões. Você pode mudar de área quando quiser.','M');
 const options=AREAS.map(a=>{
  const done=state.completed.filter(id=>id.startsWith(a.code+'-')).length;
  return `<button type="button" class="sector reception-sector" data-building-area="${a.code}"><span class="sector-icon" style="color:${a.color}" aria-hidden="true">${a.icon}</span><span class="reception-sector-text"><strong>${a.name}</strong><small>Mentor(a): ${a.mentor} · ${done}/10 ${isDemo()?'simuladas':'concluídas'}</small><span class="reception-sector-progress" aria-hidden="true"><span style="width:${done*10}%"></span></span></span><span class="sector-arrow" aria-hidden="true">→</span></button>`;
 }).join('');
 openModal('ESCOLHA SEU SETOR','RECEPÇÃO · CAMPUS IMPROVE_ME',`<p>Selecione uma área para consultar suas dez missões.</p><div class="reception-grid" role="group" aria-label="Setores do prédio">${options}</div>`);
 $('#modalContent').querySelectorAll('[data-building-area]').forEach(button=>button.onclick=()=>{
  const code=button.dataset.buildingArea,index=AREAS.findIndex(a=>a.code===code);
  if(index<0)return;
  player.x=sectorXs[index];player.y=190;openArea(code);
 });
}
function enterBuilding(){const nearest=sectorXs.reduce((a,b)=>Math.abs(player.x-a)<Math.abs(player.x-b)?a:b);const index=sectorXs.indexOf(nearest);openArea(AREAS[index].code)}
$('#trainingMode').onclick=()=>switchMode('training');$('#demoMode').onclick=()=>switchMode('demo');$('#demoRouteBtn').onclick=()=>quickDemo(activeArea?.code);$('#reviewBtn').onclick=openReviews;$('#armorBtn').onclick=openArmor;$('#saberBtn').onclick=toggleSaber;$('#logBtn').onclick=openLog;$('#journeyBtn').onclick=openJourney;$('#enterBtn').onclick=openBuildingMenu;$('#guideBtn').onclick=guide;$('#closeModal').onclick=closeModal;$('#modalBackdrop').onclick=e=>{if(e.target.id==='modalBackdrop')closeModal};$('#resetBtn').onclick=()=>{if(confirm('Apagar somente os aceites, folhas, pontos e armaduras do modo selecionado? O outro modo permanece intacto.')){state=freshState();rewardNew=false;saberOn=true;saberStarted=Date.now()-1000;save();drawSectors();speak('MARIANA','GESTORA · NPC','Tudo pronto para começar de novo. Escolha um setor e inicie sua experiência.','M')}};
const keys={ArrowLeft:[-3,0],a:[-3,0],A:[-3,0],ArrowRight:[3,0],d:[3,0],D:[3,0],ArrowUp:[0,-3],w:[0,-3],W:[0,-3],ArrowDown:[0,3],s:[0,3],S:[0,3]};
document.addEventListener('keydown',e=>{
 const modalOpen=!$('#modalBackdrop').classList.contains('hidden');
 if(modalOpen){if(e.key==='Escape'){e.preventDefault();closeModal();return}
 if(e.key==='Tab'){const list=[...$('.modal').querySelectorAll('button:not(:disabled),a[href],input:not(:disabled),textarea:not(:disabled),summary,[tabindex="0"]')].filter(el=>el.offsetParent!==null);
 if(list.length){const first=list[0],last=list[list.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}}return}
 if(['INPUT','TEXTAREA'].includes(e.target.tagName))return;
 if(keys[e.key]){e.preventDefault();[player.dx,player.dy]=keys[e.key]}
 if(e.key.toLowerCase()==='e'&&!e.repeat){e.preventDefault();toggleSaber()}
 if(e.key==='Enter'&&document.activeElement===canvas)enterBuilding()
});document.addEventListener('keyup',e=>{if(keys[e.key])player.dx=player.dy=0});
for(const btn of document.querySelectorAll('[data-move]')){const map={left:[-4,0],right:[4,0],up:[0,-4],down:[0,4]};const go=()=>{[player.dx,player.dy]=map[btn.dataset.move]};btn.addEventListener('pointerdown',go);['pointerup','pointercancel','pointerleave'].forEach(ev=>btn.addEventListener(ev,()=>player.dx=player.dy=0))}
window.addEventListener('blur',()=>player.dx=player.dy=0);
canvas.addEventListener('click',e=>{const rc=canvas.getBoundingClientRect();const x=(e.clientX-rc.left)/rc.width*480, y=(e.clientY-rc.top)/rc.height*288;if(y>116&&y<207&&x>=85&&x<397){const nearest=sectorXs.reduce((a,b)=>Math.abs(x-a)<Math.abs(x-b)?a:b);player.x=nearest;player.y=190;openArea(AREAS[sectorXs.indexOf(nearest)].code)}else{speak('MARIANA','GESTORA · NPC','Clique em uma das cinco portas coloridas ou use o painel de setores para escolher sua área.','M')}});
(async()=>{try{const r=await fetch('../training/catalog.json',{cache:'no-store'});if(!r.ok)throw Error();const data=await r.json();if(validateCatalog(data)){catalog=data;officialCatalog=true}else throw Error()}catch{console.warn('Catálogo remoto indisponível: usando conjunto demonstrativo local de 50 missões.')}applyMode();if(!officialCatalog)$('#statusText').textContent='Catálogo oficial indisponível. Abra o jogo pelo servidor na raiz do pacote.';render()})();

if(inStudy){
 document.body.classList.add('study');const bar=document.createElement('section');bar.className='study-bar';
 bar.innerHTML=`<b>SESSÃO DE TESTE ${SESSION}</b><span>Faça as duas missões, na ordem:</span><button class="pixel-btn primary" data-study="DEVOPS-03">1 · PIPELINE QUEBRADA</button><button class="pixel-btn primary" data-study="DEVOPS-05">2 · API FORA DO AR</button><a class="pixel-btn secondary" href="pesquisa.html?sessao=${SESSION}&etapa=final">TERMINEI → PERGUNTAS FINAIS</a>`;
 document.querySelector('.topbar').after(bar);for(const b of bar.querySelectorAll('[data-study]'))b.onclick=()=>openTask(b.dataset.study);
}
