$(document).ready(function () {
  // Função para carregar tarefas do localStorage
  function carregar() {
    let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];
    $("#lista").empty();

    tarefas.forEach((tarefa, i) => {
      $("#lista").append(`
        <li class="list-group-item d-flex justify-content-between align-items-center">
          <div>
            <strong>${tarefa.nome}</strong><br>
            <small>Data: ${tarefa.data}</small>
          </div>
          <div>
            <button class="btn btn-sm btn-warning editar" data-id="${i}">✏️</button>
            <button class="btn btn-sm btn-danger excluir" data-id="${i}">🗑️</button>
          </div>
        </li>
      `);
    });
  }

  // Adicionar nova tarefa
  $("#btnAdd").click(function () {
    let nome = $("#tarefa").val().trim();
    let data = $("#data").val();

    if (!nome || !data) {
      return alert("Digite a tarefa e selecione uma data!");
    }

    let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];
    tarefas.push({ nome, data });
    localStorage.setItem("tarefas", JSON.stringify(tarefas));

    $("#tarefa").val("");
    $("#data").val("");
    carregar();
  });

  // Excluir tarefa
  $(document).on("click", ".excluir", function () {
    let id = $(this).data("id");
    let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];
    tarefas.splice(id, 1);
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
    carregar();
  });

  // Editar tarefa
  $(document).on("click", ".editar", function () {
    let id = $(this).data("id");
    let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];
    let atual = tarefas[id];

    let novoNome = prompt("Editar tarefa:", atual.nome);
    let novaData = prompt("Editar data (AAAA-MM-DD):", atual.data);

    if (novoNome && novaData) {
      tarefas[id] = { nome: novoNome, data: novaData };
      localStorage.setItem("tarefas", JSON.stringify(tarefas));
      carregar();
    }
  });

  // Carregar ao iniciar
  carregar();
});
