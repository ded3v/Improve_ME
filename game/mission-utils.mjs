// Funções puras, sem permissões de rede ou alterações externas.
export const AREAS = [
  {code:'FRONT', name:'Front-end', mentor:'Helena',icon:'▤',color:'#b5a0ff'},
  {code:'BACK', name:'Back-end', mentor:'Miguel',icon:'⌘',color:'#8ac4ff'},
  {code:'QA', name:'Testes / QA', mentor:'Carol',icon:'✓',color:'#9bdda5'},
  {code:'DEVOPS', name:'DevOps', mentor:'Bruno',icon:'⚙',color:'#ffd265'},
  {code:'DB', name:'Banco de Dados', mentor:'Lívia',icon:'▥',color:'#e4a8df'}
];
export const REPO = 'ded3v/Improve_ME';
export function isTask(task){return !!(task&&/^(FRONT|BACK|QA|DEVOPS|DB)-(0[1-9]|10)$/.test(task.id)&&task.titulo&&task.demanda&&task.criterio_aceite)}
export function validateCatalog(catalog){
  if (!catalog||!Array.isArray(catalog.tarefas)||catalog.tarefas.length!==50) return false;
  const ids=new Set(); for(const t of catalog.tarefas){if(!isTask(t)||ids.has(t.id)||t.area_codigo!==t.id.split('-')[0]||t.nivel!==Number(t.id.split('-')[1]))return false;ids.add(t.id)}
  return AREAS.every(a=>Array.from({length:10},(_,i)=>`${a.code}-${String(i+1).padStart(2,'0')}`).every(id=>ids.has(id)));
}
export function getTasks(catalog,area){return catalog.tarefas.filter(t=>t.area_codigo===area).sort((a,b)=>a.nivel-b.nivel)}
export function issueTitle(task){return `[TREINO ${task.id}] ${task.titulo}`.slice(0,180)}
export function issueBody(task){return `## Improve_ME — delegação de estágio\n\n**Ambiente:** empresa fictícia (uso educacional)\n**Código:** ${task.id}\n**Área:** ${task.area}\n**Nível:** ${task.nivel}/10\n\n### Demanda\n${task.demanda}\n\n### Critério de aceite\n${task.criterio_aceite}\n\n### Arquivos de prática\n${(task.arquivos_de_pratica||[]).map(f=>'- \u0060'+f+'\u0060').join('\n')}\n\n### Registro do estagiário\n- Hipótese inicial:\n- Perguntas ao mentor:\n- Testes / evidências:\n- Justificativa:\n\n> Esta Issue será publicada apenas após confirmação explícita na interface do GitHub. Não contém dados reais de empresa.`}
export function makeIssueUrl(task){if(!isTask(task)) throw Error('Missão inválida');return `https://github.com/${REPO}/issues/new?title=${encodeURIComponent(issueTitle(task))}&body=${encodeURIComponent(issueBody(task))}`}
export function makeEmailUrl(task,email){if(!isTask(task)) throw Error('Missão inválida');const e=String(email||'').trim();if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e))throw Error('Digite um e-mail válido');return `mailto:${encodeURIComponent(e)}?subject=${encodeURIComponent('Improve_ME • Delegação '+task.id)}&body=${encodeURIComponent('Você recebeu uma nova missão da empresa fictícia Improve_ME.\n\n'+issueBody(task)+'\n\nRepositório: https://github.com/'+REPO)}`}
export function calculateXP(accepted,completed){const a=Array.isArray(accepted)?new Set(accepted):new Set();const c=Array.isArray(completed)?new Set(completed):new Set();return [...a].filter(id=>typeof id==='string'&&/^(FRONT|BACK|QA|DEVOPS|DB)-(0[1-9]|10)$/.test(id)).length*5+[...c].filter(id=>typeof id==='string'&&/^(FRONT|BACK|QA|DEVOPS|DB)-(0[1-9]|10)$/.test(id)&&a.has(id)).length*25}
export const FALLBACK_TITLES = {
FRONT:['Mapear página','HTML semântico','Estilizar cartões','Layout responsivo','Validar formulário','Atualizar o DOM','Acessibilidade','Consumir uma API','Estados de interface','Revisão de interface'],
BACK:['Executar API','Investigar healthcheck','Criar rota de leitura','Tratar erro 404','Validar entrada','Criar POST','Paginação','Logging','Separar regras','Robustez da API'],
QA:['Executar testes','Teste positivo','Entrada inválida','Casos-limite','Criar fixtures','Usar mocks','Testar API','Reproduzir regressão','Analisar cobertura','Plano de qualidade'],
DEVOPS:['Mapear repositório','Verificar testes','Investigar CI-001','Examinar Dockerfile','Investigar INC-002','Adicionar healthcheck','Variáveis de ambiente','Analisar logs','Aprimorar pipeline','Plano de recuperação'],
DB:['Explorar SQLite','Consultar registros','Filtrar tarefas','Inserir com parâmetros','Validar integridade','Aplicar JOIN','Transações','Migração','Examinar índices','Fazer backup']};
export function fallbackCatalog(){return {tarefas:AREAS.flatMap(a=>FALLBACK_TITLES[a.code].map((titulo,i)=>({id:`${a.code}-${String(i+1).padStart(2,'0')}`,area:a.name,area_codigo:a.code,nivel:i+1,faixa:i<3?'Inicial':i<7?'Intermediário':'Avançado',titulo,demanda:`Executar uma tarefa de ${titulo.toLowerCase()} no ambiente de treino do setor ${a.name}.`,criterio_aceite:'Registrar hipótese, realizar a verificação técnica correspondente e submeter evidências para revisão.',arquivos_de_pratica:['README.md'],estado:'proposto_nao_executado'})))}}
