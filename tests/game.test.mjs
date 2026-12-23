import test from 'node:test';import assert from 'node:assert/strict';
import {AREAS,validateCatalog, fallbackCatalog,makeIssueUrl,makeEmailUrl,calculateXP,getTasks} from '../game/mission-utils.mjs';
const c=fallbackCatalog();
test('cinco setores e dez níveis com IDs únicos',()=>{assert.equal(AREAS.length,5);assert.equal(validateCatalog(c),true);for(const a of AREAS){const ts=getTasks(c,a.code);assert.equal(ts.length,10);assert.deepEqual(ts.map(x=>x.nivel),[1,2,3,4,5,6,7,8,9,10]);}});
test('Issue abre página de rascunho e não realiza chamada de publicação',()=>{const u=makeIssueUrl(c.tarefas[0]);assert.match(u,/github\.com\/ded3v\/Improve_ME\/issues\/new\?title=/);assert.ok(decodeURIComponent(u).includes('Critério de aceite'))});
test('e-mail exige destinatário válido',()=>{assert.throws(()=>makeEmailUrl(c.tarefas[0],'invalido'));assert.match(makeEmailUrl(c.tarefas[0],'aluno@example.org'),/^mailto:/)});
test('XP ilustrativo só contabiliza ids aceitos',()=>{assert.equal(calculateXP(['FRONT-01','QA-01'],['FRONT-01']),35);assert.equal(calculateXP([],['QA-01']),0)});
test('catálogo rejeita tarefa duplicada ou campos vazios',()=>{const bad=structuredClone(c);bad.tarefas[1].id=bad.tarefas[0].id;assert.equal(validateCatalog(bad),false)});

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
test('marca aparece com aviso de que o projeto não é oficial', () => {
  const html=fs.readFileSync(path.join(root,'game','index.html'),'utf8');
  assert.match(html,/aponti-academy\.png/);assert.match(html,/NÃO OFICIAL/);
});

import {ARMOR, earnedLevels, nextLevel, canAccept, validateDelivery, submitDelivery, reportMarkdown} from '../game/progression.mjs';
import {questionFor,reflectionIds} from '../game/reflections.mjs';
const official=JSON.parse(fs.readFileSync(path.join(root,'training','catalog.json'),'utf-8'));
const fresh=()=>({accepted:[],completed:[],receipts:{},drafts:{}});
const delivery={answer:'Li o log, corrigi a causa e conferi o resultado.'};
test('catálogo oficial contém dez missões de cada área e as reflexões têm cobertura exata',()=>{
 assert.equal(validateCatalog(official),true);
 assert.deepEqual([...reflectionIds].sort(),official.tarefas.map(t=>t.id).sort());
 for(const task of official.tarefas){assert.ok(questionFor(task).trim().endsWith('?'))}
 assert.equal(ARMOR.length,10);
 assert.match(official.tarefas.find(t=>t.id==='DEVOPS-03').titulo,/CI-001/);
 assert.match(official.tarefas.find(t=>t.id==='DEVOPS-05').titulo,/INC-002/);
});
test('a folha pede uma única resposta com conteúdo',()=>{
 assert.equal(validateDelivery({answer:''}),false);assert.equal(validateDelivery({}),false);assert.equal(validateDelivery(delivery),true);
});
test('só uma peça por nível mesmo alternando áreas; níveis futuros bloqueados',()=>{
 const s=fresh();
 assert.equal(canAccept('BACK-02',s.completed),false);
 s.accepted.push('FRONT-01','QA-01');
 assert.equal(submitDelivery(s,'FRONT-01',delivery,questionFor({id:'FRONT-01'})).newPiece,true);
 assert.equal(submitDelivery(s,'QA-01',delivery,questionFor({id:'QA-01'})).newPiece,false);
 assert.deepEqual(earnedLevels(s.completed),[1]);
 assert.equal(nextLevel(s.completed),2);
 assert.equal(canAccept('DEVOPS-02',s.completed),true);
 assert.throws(()=>submitDelivery(s,'FRONT-01',delivery,questionFor({id:'FRONT-01'})),/já foi entregue/);
});
test('robô final só após dez níveis progressivos, com setores variados',()=>{
 const s=fresh();
 for(let n=1;n<=10;n++){
  const task=official.tarefas.find(t=>t.nivel===n&&t.area_codigo===AREAS[(n-1)%5].code);
  s.accepted.push(task.id);const result=submitDelivery(s,task.id,delivery,questionFor(task));
  assert.equal(result.newPiece,true);assert.equal(result.final,n===10);
 }
 assert.equal(earnedLevels(s.completed).length,10);assert.equal(nextLevel(s.completed),11);
 assert.equal(s.completed.length,10);
});
test('não é possível entregar uma missão não aceita ou de nível futuro',()=>{
 const s=fresh();assert.throws(()=>submitDelivery(s,'QA-01',delivery,questionFor({id:'QA-01'})));
 s.accepted.push('QA-02');assert.throws(()=>submitDelivery(s,'QA-02',delivery,questionFor({id:'QA-02'})));
});
test('recibo reproduz respostas, evidência e ressalva de revisão técnica',()=>{
 const s=fresh(),t=official.tarefas[0];s.accepted.push(t.id);
 submitDelivery(s,t.id,delivery,questionFor(t),'2026-12-21T00:00:00.000Z');
 const md=reportMarkdown(t,s.receipts[t.id]);assert.ok(md.includes(delivery.answer));assert.match(md,/validação técnica/);
});

import {lessonFor,lessonIds,referenceFor} from '../game/lesson-guides.mjs';
import {modeKey,freshState,readState,writeState,simulatedDelivery} from '../game/modes.mjs';
test('todos os 50 desafios têm roteiro específico, duas dicas e três referências',()=>{
 assert.deepEqual([...lessonIds].sort(),official.tarefas.map(t=>t.id).sort());
 for(const t of official.tarefas){const l=lessonFor(t.id);assert.equal(l.steps.length,3);assert.equal(l.hints.length,2);assert.equal(l.answers.length,3);assert.ok([...l.steps,...l.hints,...l.answers,l.evidence].every(x=>typeof x==='string'&&x.trim().length>=12));assert.equal(referenceFor(t).length,3)}
 assert.equal(new Set(lessonIds.map(id=>lessonFor(id).steps.join(' '))).size,50);
});
test('progresso de demonstração e de treinamento é persistido em chaves distintas',()=>{
 const data=new Map(),storage={getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)};
 const s=freshState(),task=official.tarefas[0];simulatedDelivery(s,task,'demo');writeState(storage,'demo',s);
 assert.equal(readState(storage,'training').completed.length,0);
 assert.equal(readState(storage,'demo').completed.length,1);
 const train=freshState();train.accepted.push(task.id);submitDelivery(train,task.id,delivery,questionFor(task));writeState(storage,'training',train);
 assert.equal(readState(storage,'training').receipts[task.id].simulated,undefined);
 assert.equal(readState(storage,'demo').receipts[task.id].simulated,true);
 assert.notEqual(modeKey('training'),modeKey('demo'));writeState(storage,'demo',freshState());
 assert.equal(readState(storage,'demo').completed.length,0);assert.equal(readState(storage,'training').completed.length,1);
});
test('a demonstração é bloqueada no modo real e não aceita nível futuro',()=>{
 const s=freshState(),t=official.tarefas.find(x=>x.id==='DEVOPS-01'),t2=official.tarefas.find(x=>x.id==='DEVOPS-02');
 assert.throws(()=>simulatedDelivery(s,t,'training'));assert.throws(()=>simulatedDelivery(s,t2,'demo'));assert.equal(s.accepted.length,0);
});
test('demonstração rápida completa os dez níveis, alterna setores, permite 50 entregas e não duplica peças',()=>{
 const s=freshState();
 for(let n=1;n<=10;n++){const t=official.tarefas.find(t=>t.nivel===n&&t.area_codigo===AREAS[(n-1)%5].code);const r=simulatedDelivery(s,t,'demo');assert.equal(r.newPiece,true);assert.equal(r.final,n===10)}
 assert.equal(earnedLevels(s.completed).length,10);
 for(const t of official.tarefas.filter(t=>!s.completed.includes(t.id))){assert.equal(simulatedDelivery(s,t,'demo').newPiece,false)}
 assert.equal(s.completed.length,50);assert.equal(earnedLevels(s.completed).length,10);
 assert.ok(Object.values(s.receipts).every(r=>r.simulated===true&&r.answer.includes('nenhuma execução')));
 const t=official.tarefas[0];assert.throws(()=>simulatedDelivery(s,t,'demo'));assert.match(reportMarkdown(t,s.receipts[t.id]),/SIMULAÇÃO DIDÁTICA — NÃO É EVIDÊNCIA DE EXECUÇÃO/);
});
test('progresso anterior do modo real é migrado, nunca copiado para demonstração',()=>{
 const s=freshState(),task=official.tarefas[0];s.accepted.push(task.id);submitDelivery(s,task.id,delivery,questionFor(task));
 const data=new Map([['improve_me_game_v2',JSON.stringify(s)]]),storage={getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)};
 assert.equal(readState(storage,'training').completed.length,1);assert.equal(readState(storage,'demo').completed.length,0);
});
test('interface contém modos, roteiro, lâmpada, devolutiva, biblioteca e não importa fontes remotas',()=>{
 const html=fs.readFileSync(path.join(root,'game','index.html'),'utf8'),js=fs.readFileSync(path.join(root,'game','app.js'),'utf8'),css=fs.readFileSync(path.join(root,'game','styles.css'),'utf8');
 for(const id of ['trainingMode','demoMode','demoRouteBtn','reviewBtn'])assert.ok(html.includes('id="'+id+'"'));
 for(const id of ['hintBtn','hintMore','quickSimulate','confirmSimulatedTop','jumpFeedback','downloadAll'])assert.ok(js.includes('id="'+id+'"'));
 assert.doesNotMatch(css,/@import\s+url\(\s*['"]?https?:/i);
 assert.match(js,/if\(isDemo\(\)\)return;openModal/);
});

import {drawCharacter,renderPortrait,isMechComplete,characterBounds} from '../game/armor-art.mjs';
const allLevels=Array.from({length:10},(_,i)=>i+1);
function recordingCanvas(w=384,h=300){
 const ops=[],ctx={fillStyle:'',save(){ops.push(['save'])},restore(){ops.push(['restore'])},translate(...a){ops.push(['translate',...a])},scale(...a){ops.push(['scale',...a])},fillRect(...a){ops.push(['pixel',this.fillStyle,...a])}};
 return {ops,ctx,canvas:{width:w,height:h,getContext:()=>ctx}};
}
test('sabre é exclusivo dos dez níveis válidos, sem recompensa duplicada',()=>{
 assert.equal(isMechComplete(allLevels.slice(0,9)),false);
 assert.equal(isMechComplete([1,1,2,3,4,5,6,7,8,9]),false);
 assert.equal(isMechComplete(allLevels),true);
 const a=recordingCanvas(),b=recordingCanvas();
 drawCharacter(a.ctx,40,40,allLevels.slice(0,9),0,1,0,{saber:true});drawCharacter(b.ctx,40,40,allLevels.slice(0,9),0,1,0,{saber:false});
 assert.deepEqual(a.ops,b.ops);
 const ready=recordingCanvas(),off=recordingCanvas(),igniting=recordingCanvas();
 drawCharacter(ready.ctx,40,40,allLevels,0,1,0,{saber:true});drawCharacter(off.ctx,40,40,allLevels,0,1,0,{saber:false});drawCharacter(igniting.ctx,40,40,allLevels,0,1,0,{saber:true,ignition:.25});
 assert.ok(ready.ops.length>igniting.ops.length&&igniting.ops.length>off.ops.length);
 assert.ok(characterBounds(allLevels,true).right>characterBounds(allLevels,false).right);
});
test('todos os estágios produzem desenhos distintos e a montagem não altera níveis',()=>{
 const snapshots=[];
 for(let n=0;n<=10;n++){const r=recordingCanvas(),levels=allLevels.slice(0,n);renderPortrait(r.canvas,levels,0,false,{motion:false});assert.deepEqual(levels,allLevels.slice(0,n));snapshots.push(JSON.stringify(r.ops));assert.ok(r.ops.filter(x=>x[0]==='save').length===r.ops.filter(x=>x[0]==='restore').length)}
 assert.equal(new Set(snapshots).size,11);
});
test('entregas corrompidas não passam e IDs inexistentes não geram XP',()=>{
 assert.equal(validateDelivery(null),false);
 const s=freshState();s.accepted.push('QA-01');
 assert.throws(()=>submitDelivery(s,'QA-01',delivery,''));
 assert.equal(s.completed.length,0);
 assert.equal(calculateXP(['QA-99','QA-'],['QA-99']),0);
});
test('interface disponibiliza hangar, reativação cosmética do sabre e navegação por teclado',()=>{
 const html=fs.readFileSync(path.join(root,'game','index.html'),'utf8'),js=fs.readFileSync(path.join(root,'game','app.js'),'utf8');
 assert.match(html,/id="saberBtn"[^>]*disabled/);assert.match(js,/id="hangarCanvas"/);assert.match(js,/id="replayMech"/);
 assert.match(js,/e\.key\.toLowerCase\(\)==='e'/);
 assert.match(js,/if\(!isMechComplete\(earnedLevels\(state\.completed\)\)\)return/);
});

test('recepção apresenta cinco opções e cada uma abre sua própria lista de missões',()=>{
 const js=fs.readFileSync(path.join(root,'game','app.js'),'utf8');
 const source=js.slice(js.indexOf('function openBuildingMenu(){'),js.indexOf('function enterBuilding(){'));
 assert.match(js,/\$\('#enterBtn'\)\.onclick=openBuildingMenu/);
 assert.match(js,/\$\('#backReception'\)\.onclick=openBuildingMenu/);
 const buttons=AREAS.map(a=>({dataset:{buildingArea:a.code}}));
 let modal,selected;
 const player={dx:1,dy:1,x:0,y:0},state={completed:['FRONT-01']},sectorXs=[105,171,236,301,367];
 const el={querySelectorAll:selector=>{assert.equal(selector,'[data-building-area]');return buttons}};
 const invoke=new Function('AREAS','player','state','sectorXs','speak','isDemo','openModal','$','openArea',source+'\nopenBuildingMenu();');
 invoke(AREAS,player,state,sectorXs,()=>{},()=>true,(title,kicker,html)=>modal={title,kicker,html},()=>el,code=>selected=code);
 assert.equal(modal.title,'ESCOLHA SEU SETOR');
 assert.equal((modal.html.match(/data-building-area=/g)||[]).length,5);
 assert.match(modal.html,/1\/10 simuladas/);
 for(let i=0;i<AREAS.length;i++){assert.ok(modal.html.includes(AREAS[i].name));buttons[i].onclick();assert.equal(selected,AREAS[i].code);assert.equal(player.x,sectorXs[i]);assert.equal(getTasks(official,selected).length,10)}
 assert.equal(player.dx,0);assert.equal(player.dy,0);
});

import {VERIFIED,needsProof,isMeaningful} from '../game/progression.mjs';
test('texto repetido ou vazio não libera peça',()=>{
 for(const bad of ['aaaaaaaaaaaa','abc abc abc abc','            ','1234567890123'])assert.equal(isMeaningful(bad),false);
 assert.equal(isMeaningful('https://github.com/ded3v/Improve_ME/pull/2'),true);
 assert.equal(validateDelivery({answer:'aaaaaaaaaaaa'}),false);
});
test('missões verificadas abrem sem pré-requisito, mas só são entregues com prova',()=>{
 assert.deepEqual([...VERIFIED],official.tarefas.filter(t=>t.natureza==='verificada').map(t=>t.id));
 for(const id of VERIFIED){
  const s=freshState(),q=questionFor({id});assert.equal(needsProof(id),true);assert.equal(canAccept(id,[]),true);s.accepted.push(id);
  assert.throws(()=>submitDelivery(s,id,delivery,q),/verificação técnica/);assert.equal(s.completed.length,0);
  assert.equal(submitDelivery(s,id,{...delivery,proof:'0123ABCD'},q).newPiece,true);
  assert.match(reportMarkdown(official.tarefas.find(t=>t.id===id),s.receipts[id]),/código 0123ABCD/);
 }
});
test('roteiros e dicas das missões verificadas não entregam a resposta',()=>{
 for(const id of VERIFIED){const l=lessonFor(id);assert.doesNotMatch([...l.steps,...l.hints].join(' '),/8000:8080|-s tests/)}
});

import {solutionFor,solutionIds} from '../game/solutions.mjs';
test('cada missão tem passo a passo completo para iniciantes',()=>{
 assert.deepEqual([...solutionIds()].sort(),official.tarefas.map(t=>t.id).sort());
 for(const id of solutionIds()){const g=solutionFor(id);assert.ok(g.passos.length>=3&&g.ideia.length>20&&g.confere.length>15,id)}
});
test('recibo antigo de três respostas é convertido sem perder progresso',()=>{
 const old={accepted:['QA-01'],completed:['QA-01'],receipts:{'QA-01':{id:'QA-01',questions:['Como rodou?','b','c'],answers:['Rodei o comando de testes.','Li a saída.','Conferi.'],date:'x'}}};
 const s=readState({getItem:k=>k===modeKey('training')?JSON.stringify(old):null},'training');
 assert.deepEqual(s.completed,['QA-01']);assert.match(s.receipts['QA-01'].answer,/Rodei o comando/);
});

import {AREA_INFO,JOURNEY,journeyDone} from '../game/journey.mjs';
test('jornada passa uma vez por cada área e fica aberta desde o início',()=>{
 assert.deepEqual(JOURNEY.map(s=>s.id.split('-')[0]).sort(),AREAS.map(a=>a.code).sort());
 for(const s of JOURNEY){assert.equal(canAccept(s.id,[]),true);assert.ok(s.confere.endsWith('?')&&s.passa.length>20)}
 for(const a of AREAS)for(const k of ['faz','recebe','entrega','falha'])assert.ok(AREA_INFO[a.code][k].length>20);
 assert.equal(journeyDone(JOURNEY.map(s=>s.id)),5);
});
