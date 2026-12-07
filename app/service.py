"""Serviço fictício para o laboratório de integração contínua."""

def health_status(name: str = "virtual-company") -> dict[str, object]:
    if not name.strip():
        raise ValueError("O nome do serviço não pode ser vazio")
    return {"service": name, "status": "ok", "healthy": True}
