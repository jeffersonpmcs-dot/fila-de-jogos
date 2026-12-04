const express = require("express");
const banco = require("./banco");
const path = require("node:path");

const app = express();
const porta = 3000;

app.use(express.json());

app.use(express.static(path.join(__dirname, "..", "frontend")));

function validarJogo({ nome, plataforma, status }) {
  if (
    typeof nome !== "string" ||
    !nome.trim() ||
    typeof plataforma !== "string" ||
    !plataforma.trim()
  ) {
    return "Informe o nome e a plataforma do jogo.";
  }

  if (!["Quero jogar", "Jogando", "Concluído"].includes(status)) {
    return "Escolha um status válido.";
  }

  return null;
}

app.get("/api/jogos", (req, res) => {
  const jogos = banco.prepare("SELECT * FROM jogos ORDER BY id").all();
  res.json(jogos);
});

app.post("/api/jogos", (req, res) => {
  const dados = req.body ?? {};
  const erro = validarJogo(dados);

  if (erro) {
    return res.status(400).json({ erro });
  }

  const { nome, plataforma, status } = dados;
  const novoJogo = {
    nome: nome.trim(),
    plataforma: plataforma.trim(),
    status
  };

  const resultado = banco.prepare(`
    INSERT INTO jogos (nome, plataforma, status)
    VALUES (?, ?, ?)
  `).run(novoJogo.nome, novoJogo.plataforma, novoJogo.status);

  res.status(201).json({ id: resultado.lastInsertRowid, ...novoJogo });
});

app.put("/api/jogos/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isSafeInteger(id) || id < 1) {
    return res.status(400).json({ erro: "Informe um ID válido." });
  }

  const dados = req.body ?? {};
  const erro = validarJogo(dados);

  if (erro) {
    return res.status(400).json({ erro });
  }

  const { nome, plataforma, status } = dados;
  const jogoAtualizado = {
    id,
    nome: nome.trim(),
    plataforma: plataforma.trim(),
    status
  };

  const resultado = banco.prepare(`
    UPDATE jogos
    SET nome = ?, plataforma = ?, status = ?
    WHERE id = ?
  `).run(jogoAtualizado.nome, jogoAtualizado.plataforma, status, id);

  if (resultado.changes === 0) {
    return res.status(404).json({ erro: "Jogo não encontrado." });
  }

  res.json(jogoAtualizado);
});

app.delete("/api/jogos/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isSafeInteger(id) || id < 1) {
    return res.status(400).json({ erro: "Informe um ID válido." });
  }

  const resultado = banco
    .prepare("DELETE FROM jogos WHERE id = ?")
    .run(id);

  if (resultado.changes === 0) {
    return res.status(404).json({ erro: "Jogo não encontrado." });
  }

  res.status(204).end();
});

app.listen(porta, () => {
  console.log(`Servidor rodando em http://localhost:${porta}`);
});