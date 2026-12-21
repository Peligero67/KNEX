# Gestor de Tareas (To-Do List)

Aplicación web full-stack desarrollada con **Node.js**, **Express**, **Knex.js** y **SQLite**, siguiendo el flujo de trabajo **Trunk-Based Development**.

## Funcionalidades
- Crear, listar, marcar como completadas y eliminar tareas.
- Crear categorías y asignarlas a cada tarea.
- Filtrar tareas por categoría.

## Instalación y ejecución

1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Crear las tablas en SQLite:
   ```bash
   node crear-tablas.js
   ```
3. Arrancar el servidor:
   ```bash
   node server.js
   ```
4. Abrir `http://localhost:3000` en el navegador.
