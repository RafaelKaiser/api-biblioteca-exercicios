// EXERCÍCIO 4: Migration de livros
exports.up = function(knex) {
    return knex.schema.createTable('livros', (table) => {
      table.increments('id').primary();
      table.string('titulo').notNullable();
      table.string('autor').notNullable();
    });
  };
  
  exports.down = function(knex) {
    return knex.schema.dropTable('livros');
  };