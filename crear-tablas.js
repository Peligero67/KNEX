import db from './database.js';

async function crearTablas() {
  const existeCategorias = await db.schema.hasTable('categorias');
  if (!existeCategorias) {
    await db.schema.createTable('categorias', (table) => {
      table.increments('id').primary();
      table.string('nombre').notNullable();
    });
    console.log('Tabla categorias creada');
  }

  const existeTareas = await db.schema.hasTable('tareas');
  if (!existeTareas) {
    await db.schema.createTable('tareas', (table) => {
      table.increments('id').primary();
      table.string('titulo').notNullable();
      table.boolean('completada').defaultTo(false);
      table
        .integer('categoria_id')
        .unsigned()
        .references('id')
        .inTable('categorias');
    });
    console.log('Tabla tareas creada');
  } else {
    const tieneColumna = await db.schema.hasColumn('tareas', 'categoria_id');
    if (!tieneColumna) {
      await db.schema.table('tareas', (table) => {
        table
          .integer('categoria_id')
          .unsigned()
          .references('id')
          .inTable('categorias');
      });
      console.log('Columna categoria_id añadida a tareas');
    }
  }

  await db.destroy();
}

crearTablas();
