// Como as áreas se conectam: papel de cada setor e um chamado que passa pelos cinco.
export const AREA_INFO={
 DB:{faz:'Guarda os dados e garante que eles sejam corretos e recuperáveis.',recebe:'Do Back-end: quais dados precisam ser guardados e consultados.',entrega:'Ao Back-end: tabelas, consultas e regras de integridade.',falha:'A API responde errado ou para, mesmo com o código certo.'},
 BACK:{faz:'Aplica as regras do negócio e responde aos pedidos da tela.',recebe:'Dos Dados: as informações guardadas. Do Front-end: o que a tela precisa.',entrega:'Ao Front-end: um contrato claro, com rota, formato e erros.',falha:'A tela abre, mas fica vazia ou mostra erro.'},
 FRONT:{faz:'Transforma dados em uma tela que a pessoa consegue usar.',recebe:'Do Back-end: os dados no formato combinado.',entrega:'À QA: uma tela pronta para ser testada, com estados de erro.',falha:'O usuário acha que o sistema inteiro caiu, mesmo com o servidor no ar.'},
 QA:{faz:'Procura falhas antes do usuário e descreve como repeti-las.',recebe:'Do Front-end e do Back-end: o que foi mudado e o resultado esperado.',entrega:'Ao DevOps: a liberação para publicar. Aos outros setores: defeitos bem descritos.',falha:'O defeito só é descoberto pelo cliente.'},
 DEVOPS:{faz:'Publica o sistema, automatiza conferências e mantém tudo acessível.',recebe:'Da QA: a versão aprovada. Do Back-end: portas e configurações.',entrega:'Ao usuário: o sistema no ar. À equipe: registros para investigar falhas.',falha:'O sistema funciona no computador de quem fez, mas ninguém consegue acessar.'}
};
export const CASE={titulo:'A lista de tarefas não aparece para o cliente',texto:'Um cliente abriu um chamado: “a tela está vazia”. Ninguém sabe em qual setor está o problema. Siga o caminho da informação, do banco até o usuário, e veja o que cada área confere e entrega à próxima.'};
export const JOURNEY=[
 {id:'DB-02',confere:'As tarefas existem no banco?',passa:'Ao Back-end: “os dados estão guardados, com id, título e status”.'},
 {id:'BACK-03',confere:'A API devolve essas tarefas?',passa:'Ao Front-end: “GET /tasks responde uma lista dentro de items”.'},
 {id:'FRONT-08',confere:'A tela lê a resposta e avisa quando falha?',passa:'À QA: “a tela mostra a lista e também a mensagem de erro”.'},
 {id:'QA-07',confere:'Um teste automático percebe se a API parar?',passa:'Ao DevOps: “rota certa dá 200 e rota errada dá 404: pode publicar”.'},
 {id:'DEVOPS-05',confere:'Depois de publicado, alguém de fora consegue acessar?',passa:'Ao cliente: “o acesso foi restabelecido, e esta era a causa”.'}
];
export const journeyIndex=id=>JOURNEY.findIndex(s=>s.id===id);
export const journeyDone=completed=>JOURNEY.filter(s=>completed.includes(s.id)).length;
