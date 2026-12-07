"""Gera base SQLite local fictícia. Não conecta com bancos reais."""
from pathlib import Path
import sqlite3

DIR = Path(__file__).resolve().parent
def seed(path=None):
    output = Path(path) if path else DIR / "demo.db"
    with sqlite3.connect(output) as db:
        db.execute("PRAGMA foreign_keys = ON")
        db.executescript((DIR / "schema.sql").read_text(encoding="utf-8"))
        db.executemany("INSERT OR IGNORE INTO equipes(id,nome) VALUES (?,?)",
                       [(1,"Front-end"),(2,"Back-end"),(3,"DevOps")])
        db.executemany("""INSERT OR IGNORE INTO tarefas(id,equipe_id,titulo,status,prioridade)
                          VALUES (?,?,?,?,?)""",
                       [(1,1,"Revisar interface","a_fazer",3),
                        (2,2,"Ajustar endpoint","em_andamento",2),
                        (3,3,"Conferir CI","concluido",2)])
        db.commit()
        n = db.execute("SELECT count(*) FROM tarefas").fetchone()[0]
    return output, n

if __name__ == "__main__":
    p,count = seed()
    print(f"SQLite fictício: {p} ({count} tarefas). O arquivo .db fica ignorado pelo Git.")
