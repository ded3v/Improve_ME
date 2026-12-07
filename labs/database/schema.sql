PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS equipes (
  id INTEGER PRIMARY KEY,
  nome TEXT NOT NULL UNIQUE
);
CREATE TABLE IF NOT EXISTS tarefas (
  id INTEGER PRIMARY KEY,
  equipe_id INTEGER NOT NULL REFERENCES equipes(id),
  titulo TEXT NOT NULL CHECK(length(trim(titulo)) > 0),
  status TEXT NOT NULL DEFAULT 'a_fazer' CHECK(status IN ('a_fazer','em_andamento','concluido')),
  prioridade INTEGER NOT NULL DEFAULT 3 CHECK(prioridade BETWEEN 1 AND 5)
);
CREATE INDEX IF NOT EXISTS idx_tarefas_equipe_status ON tarefas(equipe_id, status);
