// EXERCÍCIO 2: Configuração do Knex para SQLite3
module.exports = {
    development: {
      client: 'sqlite3',
      connection: {
        filename: './db/dev.sqlite3'
      },
      useNullAsDefault: true,
      migrations: {
        directory: './db/migrations'
      }
    }
  };