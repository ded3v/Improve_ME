"""API didática sem dependências externas: python labs/backend/service.py."""
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json

TASKS = [{"id": 1, "titulo": "Conhecer a Improve_ME", "status": "a_fazer"}]

class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path == "/health":
            self.respond(200, {"status": "ok", "environment": "treinamento"})
        elif self.path == "/tasks":
            self.respond(200, {"items": TASKS})
        else:
            self.respond(404, {"error": "not_found"})
    def respond(self, code, payload):
        data = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

if __name__ == "__main__":
    print("API de treino em http://127.0.0.1:8765/health (Ctrl+C para encerrar)")
    ThreadingHTTPServer(("127.0.0.1", 8765), Handler).serve_forever()
