// EXERCÍCIO 3: Migration de usuários
exports.up = function(knex) {
    return knex.schema.createTable('usuarios', (table) => {
      table.increments('id').primary();
      table.string('email').notNullable().unique();
      table.string('senha').notNullable();
    });
  };
  
  exports.down = function(knex) {
    return knex.schema.dropTable('usuarios');
  };