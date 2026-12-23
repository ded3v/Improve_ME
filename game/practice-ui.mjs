// Bancada de prática verificada: conversa somente com o servidor local.
const params=new URLSearchParams(typeof location==='undefined'?'':location.search);
const asked=(params.get('sessao')||'').toUpperCase();
export const SESSION=/^P[0-9]{1,2}$/.test(asked)?asked:'LOCAL';
export const inStudy=SESSION!=='LOCAL';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function call(url,body){
 const r=await fetch(url,body?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{});
 const data=await r.json();if(!r.ok)throw Error(data.message||'Falha no servidor local.');return data;
}
export const sendEvent=(kind,task,data)=>call('/api/session',{session:SESSION,kind,task,data}).catch(()=>null);
export const benchHTML='<section class="bench" id="bench"><p>Carregando os arquivos de treino…</p></section>';
export async function mountBench(root,task,{proof,onPass}){
 let kit;
 try{kit=await call(`/api/practice?session=${SESSION}&task=${task.id}`)}
 catch{root.innerHTML='<p class="notice">A bancada precisa do servidor local. Execute <b>python integrations/server.py</b> e recarregue a página.</p>';return}
 root.innerHTML=`<h3>Bancada de prática</h3><p>Leia os documentos, mude o arquivo e clique em verificar. Pode tentar quantas vezes quiser: nada aqui afeta um sistema real.</p>
 ${kit.consulta.map(d=>`<div class="bench-doc"><b>${esc(d.nome)} <small>só leitura</small></b><pre class="command">${esc(d.texto)}</pre></div>`).join('')}
 <label class="paper-label" for="benchFile">Arquivo que você pode editar: ${esc(kit.arquivo)}</label>
 <textarea id="benchFile" spellcheck="false" autocapitalize="off" rows="${Math.min(20,kit.conteudo.split('\n').length+1)}" maxlength="6000">${esc(kit.conteudo)}</textarea>
 <div class="modal-actions"><button id="benchRun" class="pixel-btn primary">VERIFICAR SOLUÇÃO</button></div>
 <pre id="benchOut" class="command bench-out ${proof?'ok':''}" role="status" aria-live="polite">${proof?`APROVADA · código ${esc(proof.codigo)} · ${proof.tentativas} tentativa(s)`:'A verificação ainda não foi executada.'}</pre>`;
 const run=root.querySelector('#benchRun'),out=root.querySelector('#benchOut'),file=root.querySelector('#benchFile');
 run.onclick=async()=>{
  run.disabled=true;run.textContent='VERIFICANDO…';
  try{
   const r=await call('/api/practice',{session:SESSION,task:task.id,content:file.value});
   out.className='command bench-out '+(r.aprovado?'ok':'fail');
   out.textContent=(r.aprovado?`APROVADA na tentativa ${r.tentativas} · código ${r.codigo}\n\n`:`AINDA NÃO · tentativa ${r.tentativas}\n\n`)+r.saida;
   if(r.aprovado)onPass(r);
  }catch(e){out.className='command bench-out fail';out.textContent=e.message}
  run.disabled=false;run.textContent='VERIFICAR SOLUÇÃO';
 };
}
