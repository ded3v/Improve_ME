// Uma peça por nível de dificuldade, mesmo quando o participante troca de setor.
export const ARMOR = [
  {name:'Botas Vector',desc:'Propulsores nos calcanhares: os primeiros passos de uma jornada que vai além do básico.',icon:'▥'},
  {name:'Grevas Titan',desc:'Placas articuladas e joelheiras reforçadas para sustentar a sua evolução.',icon:'Ⅱ'},
  {name:'Manoplas Pulse',desc:'Luvas mecânicas com células luminosas: domínio dos detalhes.',icon:'✦'},
  {name:'Braçadeiras Prism',desc:'Blindagens segmentadas e circuitos de energia: precisão técnica.',icon:'▣'},
  {name:'Couraça Aegis',desc:'Peitoral multicamadas dourado, violeta e metálico. Seu exoesqueleto começa a tomar forma.',icon:'◆'},
  {name:'Ombreiras Atlas',desc:'Ombros imponentes de liga dourada: capacidade de assumir novas responsabilidades.',icon:'◈'},
  {name:'Propulsores Aurora',desc:'Asas mecânicas articuladas com turbinas e trilhas de energia ciano.',icon:'▤'},
  {name:'Núcleo Nexus',desc:'Cristal de energia no centro da couraça: integra as peças conquistadas.',icon:'✧'},
  {name:'Elmo Sentinel',desc:'Capacete tecnológico com crista dourada e sensores de análise.',icon:'▰'},
  {name:'Visor Eclipse + Sabre Íon',desc:'O visor luminoso conecta a armadura e libera o sabre de energia. MECH-10 Eclipse completo!',icon:'⚡'}
];
export const validId=id=>typeof id==='string'&&/^(FRONT|BACK|QA|DEVOPS|DB)-(0[1-9]|10)$/.test(id);
export const levelOf=id=>Number(id.split('-')[1]);
export const earnedLevels=completed=>[...new Set(completed.filter(validId).map(levelOf))].sort((a,b)=>a-b);
export function nextLevel(completed){const earned=earnedLevels(completed);return Array.from({length:10},(_,i)=>i+1).find(n=>!earned.includes(n))??11}
import {journeyIndex} from './journey.mjs';
// Missões com verificação objetiva: abertas desde o início e só entregues com prova aprovada.
export const VERIFIED=Object.freeze(['DEVOPS-03','DEVOPS-05']);
export const needsProof=id=>VERIFIED.includes(id);
export function canAccept(id,completed){return validId(id)&&(needsProof(id)||journeyIndex(id)>=0||levelOf(id)<=nextLevel(completed))}
export const MIN_ANSWER=12;
// Barra texto repetido ou vazio; não avalia se a resposta está certa.
export function isMeaningful(text){
  if(typeof text!=='string')return false;const t=text.trim();
  if(t.length<MIN_ANSWER||t.length>1500)return false;if(/^https?:\/\/\S+\.\S+/.test(t))return true;
  const words=t.toLowerCase().match(/[\p{L}\p{N}]+/gu)||[];
  return new Set(words).size>=3&&new Set(t.toLowerCase().replace(/[^\p{L}]/gu,'')).size>=6;
}
export function validateDelivery(delivery){
  return !!delivery&&typeof delivery==='object'&&isMeaningful(delivery.answer);
}
export function submitDelivery(state,id,delivery,question,now=new Date().toISOString()){
  if(!validId(id)||!state.accepted.includes(id)||!canAccept(id,state.completed))throw Error('Aceite a missão e conclua os níveis anteriores primeiro.');
  if(state.completed.includes(id))throw Error('Esta missão já foi entregue.');
  if(typeof question!=='string'||!question.trim()||!validateDelivery(delivery))throw Error('Escreva uma resposta com suas palavras.');
  if(needsProof(id)&&!/^[0-9A-F]{8}$|^DEMO$/.test(delivery.proof||''))throw Error('Esta missão exige verificação técnica aprovada antes da entrega.');
  const level=levelOf(id),newPiece=!earnedLevels(state.completed).includes(level);
  const receipt={id,question,answer:delivery.answer.trim(),date:now,...(needsProof(id)?{proof:delivery.proof}:{})};
  state.completed.push(id);state.receipts[id]=receipt;delete state.drafts[id];
  return {newPiece,level,final:earnedLevels(state.completed).length===10};
}
export function reportMarkdown(task,receipt){
  return ['# Improve_ME — Entrega de missão', '',receipt.simulated?'**SIMULAÇÃO DIDÁTICA — NÃO É EVIDÊNCIA DE EXECUÇÃO.**':'**TREINAMENTO — entrega declarada pelo participante.**','',`**Missão:** ${task.id} — ${task.titulo}`,`**Critério de aceite:** ${task.criterio_aceite}`,`**Registro local:** ${receipt.date}`, '', '## Folha de entrega',`**${receipt.question}**`,'',receipt.answer,...(receipt.proof&&!receipt.simulated?['',`**Verificação automática aprovada:** código ${receipt.proof}`]:[]),'',receipt.simulated?'> Exemplo demonstrativo. Nenhuma atividade, teste, alteração ou publicação real foi executada.':'> Entrega declarada pelo participante. A validação técnica e a revisão humana permanecem necessárias. Nenhuma Issue foi encerrada automaticamente.'].join('\n');
}
