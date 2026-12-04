const listaJogos = document.querySelector("#lista-jogos");
const mensagemLista = document.querySelector("#mensagem-lista");

async function carregarJogos() {
  mensagemLista.textContent = "Carregando jogos...";

  try {
    const resposta = await fetch("/api/jogos");

    if (!resposta.ok) {
      throw new Error(`A API respondeu com o status ${resposta.status}.`);
    }

    const jogos = await resposta.json();
    listaJogos.replaceChildren();

    for (const jogo of jogos) {
      const item = document.createElement("li");
      item.textContent = `${jogo.nome} — ${jogo.plataforma} — ${jogo.status}`;
      const botaoEditar = document.createElement("button");
      botaoEditar.type = "button";
      botaoEditar.textContent = "Editar";
      botaoEditar.setAttribute("aria-label", `Editar ${jogo.nome}`);
      botaoEditar.addEventListener("click", () => iniciarEdicao(jogo));

      const botaoExcluir = document.createElement("button");
      botaoExcluir.type = "button";
      botaoExcluir.textContent = "Excluir";
      botaoExcluir.setAttribute("aria-label", `Excluir ${jogo.nome}`);
      botaoExcluir.addEventListener("click", () =>
        excluirJogo(jogo, botaoExcluir),
      );

      item.append(" ", botaoEditar, " ", botaoExcluir);
      listaJogos.appendChild(item);
    }

    mensagemLista.textContent =
      jogos.length === 0 ? "Nenhum jogo cadastrado." : "";
  } catch (erro) {
    mensagemLista.textContent = "Não foi possível carregar os jogos.";
    console.error(erro);
  }
}

const formulario = document.querySelector("#form-jogo");
const mensagemFormulario = document.querySelector("#mensagem-formulario");
const tituloFormulario = document.querySelector("#titulo-cadastro");
const botaoSalvar = formulario.querySelector('button[type="submit"]');
const botaoCancelar = document.querySelector("#cancelar-edicao");

let idEmEdicao = null;

function iniciarEdicao(jogo) {
  if (botaoSalvar.disabled) return;

  idEmEdicao = jogo.id;
  formulario.elements.nome.value = jogo.nome;
  formulario.elements.plataforma.value = jogo.plataforma;
  formulario.elements.status.value = jogo.status;

  tituloFormulario.textContent = "Editar jogo";
  botaoSalvar.textContent = "Salvar alterações";
  botaoCancelar.hidden = false;
  mensagemFormulario.textContent = "";
  formulario.elements.nome.focus();
}

function voltarParaCadastro() {
  idEmEdicao = null;
  formulario.reset();
  tituloFormulario.textContent = "Cadastrar jogo";
  botaoSalvar.textContent = "Cadastrar";
  botaoCancelar.hidden = true;
}

botaoCancelar.addEventListener("click", () => {
  voltarParaCadastro();
  mensagemFormulario.textContent = "";
  formulario.elements.nome.focus();
});

formulario.addEventListener("submit", async (evento) => {
  evento.preventDefault();

  const dados = Object.fromEntries(new FormData(formulario));
  const editando = idEmEdicao !== null;
  const url = editando ? `/api/jogos/${idEmEdicao}` : "/api/jogos";

  botaoSalvar.disabled = true;
  botaoCancelar.disabled = true;
  mensagemFormulario.textContent = "Salvando jogo...";

  try {
    const resposta = await fetch(url, {
      method: editando ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dados),
    });

    if (!resposta.ok) {
      const erro = await resposta.json().catch(() => ({}));
      mensagemFormulario.textContent =
        erro.erro ?? "Não foi possível salvar o jogo.";
      return;
    }

    voltarParaCadastro();
    mensagemFormulario.textContent = editando
      ? "Alterações salvas."
      : "Jogo cadastrado com sucesso.";

    await carregarJogos();
  } catch {
    mensagemFormulario.textContent = "Não foi possível conectar à API.";
  } finally {
    botaoSalvar.disabled = false;
    botaoCancelar.disabled = false;
  }
});

const mensagemExclusao = document.querySelector("#mensagem-exclusao");

async function excluirJogo(jogo, botaoExcluir) {
  if (!window.confirm(`Excluir "${jogo.nome}" da sua fila?`)) {
    return;
  }

  botaoExcluir.disabled = true;
  mensagemExclusao.textContent = "Excluindo jogo...";

  try {
    const resposta = await fetch(`/api/jogos/${jogo.id}`, {
      method: "DELETE"
    });

    if (!resposta.ok) {
      const erro = await resposta.json().catch(() => ({}));
      mensagemExclusao.textContent = erro.erro ?? "Não foi possível excluir o jogo.";
      return;
    }

    if (idEmEdicao === jogo.id) {
      voltarParaCadastro();
    }

    await carregarJogos();
    mensagemExclusao.textContent = `Jogo "${jogo.nome}" excluído.`;
  } catch {
    mensagemExclusao.textContent = "Não foi possível conectar à API.";
  } finally {
    botaoExcluir.disabled = false;
  }
}

carregarJogos();
