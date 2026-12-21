const form = document.getElementById('form-tarea');
const input = document.getElementById('input-titulo');
const lista = document.getElementById('lista-tareas');

async function cargarTareas() {
  const res = await fetch('/api/tareas');
  const tareas = await res.json();
  lista.innerHTML = '';

  tareas.forEach((tarea) => {
    const li = document.createElement('li');

    const span = document.createElement('span');
    span.textContent = tarea.titulo;
    if (tarea.completada) span.classList.add('completada');
    span.style.cursor = 'pointer';
    span.onclick = () => toggleTarea(tarea);

    const btnEliminar = document.createElement('button');
    btnEliminar.textContent = 'Eliminar';
    btnEliminar.onclick = () => eliminarTarea(tarea.id);

    li.append(span, btnEliminar);
    lista.appendChild(li);
  });
}

form.onsubmit = async (e) => {
  e.preventDefault();
  const titulo = input.value.trim();
  if (!titulo) return;

  await fetch('/api/tareas', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ titulo }),
  });

  input.value = '';
  cargarTareas();
};

async function toggleTarea(tarea) {
  await fetch(`/api/tareas/${tarea.id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      titulo: tarea.titulo,
      completada: !tarea.completada,
    }),
  });
  cargarTareas();
}

async function eliminarTarea(id) {
  await fetch(`/api/tareas/${id}`, { method: 'DELETE' });
  cargarTareas();
}

cargarTareas();
