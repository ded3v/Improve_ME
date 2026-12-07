-- Exemplos iniciais; as demais consultas são desafios a desenvolver pelo estagiário.
SELECT id, titulo, status, prioridade FROM tarefas ORDER BY id;
SELECT e.nome, t.titulo FROM tarefas t JOIN equipes e ON e.id = t.equipe_id ORDER BY e.nome, t.titulo;
