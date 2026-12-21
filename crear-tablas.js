import db from './database.js';

async function crearTablas() {
  const existeTareas = await db.schema.hasTable('tareas');
  if (!existeTareas) {
    await db.schema.createTable('tareas', (table) => {
      table.increments('id').primary();
      table.string('titulo').notNullable();
      table.boolean('completada').defaultTo(false);
    });
    console.log('Tabla tareas creada');
  }

  const existeCategorias = await db.schema.hasTable('categorias');
  if (!existeCategorias) {
    await db.schema.createTable('categorias', (table) => {
      table.increments('id').primary();
      table.string('nombre').notNullable();
    });
    console.log('Tabla categorias creada');
  }

  await db.destroy();
}

crearTablas();
