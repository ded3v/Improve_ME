"""Mostra o resumo das sessões de teste gravadas neste computador."""
import json
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'integrations'))
import practice

if __name__ == '__main__':
    folders = sorted(p.name for p in practice.DATA.glob('P*') if (p / 'registro.json').exists())
    if not folders:
        print('Nenhuma sessão registrada em pratica_local/.')
    print(json.dumps([practice.summary(name) for name in folders], ensure_ascii=False, indent=1))
