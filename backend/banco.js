const { DatabaseSync } = require('node:sqlite');
const path = require('node:path');

const banco = new DatabaseSync(path.join(__dirname, 'jogos.db'));

banco.exec(`
  CREATE TABLE IF NOT EXISTS jogos (
    id INTEGER PRIMARY KEY,
    nome TEXT NOT NULL,
    plataforma TEXT NOT NULL,
    status TEXT NOT NULL
  )
`);

module.exports = banco;