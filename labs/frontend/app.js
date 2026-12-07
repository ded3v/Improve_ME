"use strict";
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#nova-tarefa");
  const input = document.querySelector("#titulo");
  const list = document.querySelector("#tarefas");
  const message = document.querySelector("#mensagem");
  form.addEventListener("submit", event => {
    event.preventDefault();
    const title = input.value.trim();
    if (!title) {
      message.textContent = "Informe um título antes de adicionar.";
      input.focus();
      return;
    }
    const li = document.createElement("li");
    li.textContent = title;
    list.appendChild(li);
    input.value = "";
    message.textContent = "Tarefa registrada neste navegador.";
  });
});
