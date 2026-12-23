import {validId,canAccept,validateDelivery,submitDelivery} from './progression.mjs';
import {questionFor} from './reflections.mjs';
import {referenceFor} from './lesson-guides.mjs';
// Históricos separados. A demonstração não prova execução.
export const modeKey=mode=>mode==='demo'?'improve_me_game_v3_demo':'improve_me_game_v3_training';
export const freshState=()=>({accepted:[],completed:[],receipts:{},drafts:{},proofs:{}});
const uniqueIds=xs=>Array.isArray(xs)?[...new Set(xs.filter(validId))]:[];
export function readState(storage,mode){
 let saved={};
 try{saved=JSON.parse(storage.getItem(modeKey(mode))||(mode==='training'?(storage.getItem('improve_me_game_v2')||storage.getItem('improve_me_game_v1')):null)||'{}')||{}}catch{}
 const state=freshState();state.accepted=uniqueIds(saved.accepted);
 state.drafts=saved.drafts&&typeof saved.drafts==='object'&&!Array.isArray(saved.drafts)?saved.drafts:{};
 state.proofs=saved.proofs&&typeof saved.proofs==='object'&&!Array.isArray(saved.proofs)?saved.proofs:{};
 for(const id of uniqueIds(saved.completed)){
  let r=saved.receipts?.[id];
  if(r&&!r.answer&&Array.isArray(r.answers))r={id,question:r.questions?.[0]||'Registro anterior',answer:r.answers.join(' '),date:r.date,...(r.proof?{proof:r.proof}:{}),...(r.simulated?{simulated:true}:{})};
  if(!r||!state.accepted.includes(id)||!validateDelivery(r)||typeof r.question!=='string')continue;
  if(mode==='demo'&&r.simulated!==true)continue;if(mode==='training'&&r.simulated===true)continue;
  state.completed.push(id);state.receipts[id]=r;
 }
 return state;
}
export function writeState(storage,mode,state){storage.setItem(modeKey(mode),JSON.stringify(state))}
export function simulatedDelivery(state,task,mode){
 if(mode!=='demo')throw Error('A entrega demonstrativa só é permitida no modo banca.');
 if(!canAccept(task.id,state.completed)||state.completed.includes(task.id))throw Error('Missão já concluída ou nível bloqueado.');
 const delivery={answer:'Exemplo de resposta (nenhuma execução real): '+referenceFor(task)[0],proof:'DEMO'};
 if(!state.accepted.includes(task.id))state.accepted.push(task.id);
 const result=submitDelivery(state,task.id,delivery,questionFor(task));
 state.receipts[task.id].simulated=true;
 return result;
}
