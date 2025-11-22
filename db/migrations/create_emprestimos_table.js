// EXERCÍCIO 5: Migration de empréstimos com relacionamentos
exports.up = function(knex) {
    return knex.schema.createTable('emprestimos', (table) => {
      table.increments('id').primary();
      table.integer('usuario_id').notNullable()
        .references('id').inTable('usuarios').onDelete('CASCADE');
      table.integer('livro_id').notNullable()
        .references('id').inTable('livros').onDelete('CASCADE');
      table.timestamp('data_emprestimo').notNullable();
      table.timestamp('data_devolucao').nullable();
    });
  };
  
  exports.down = function(knex) {
    return knex.schema.dropTable('emprestimos');
  };