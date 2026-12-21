const formTarea = document.getElementById('form-tarea');
const inputTitulo = document.getElementById('input-titulo');
const selectCategoria = document.getElementById('select-categoria');
const filtroCategoria = document.getElementById('filtro-categoria');
const listaTareas = document.getElementById('lista-tareas');

const formCategoria = document.getElementById('form-categoria');
const inputCategoria = document.getElementById('input-categoria');

async function cargarCategorias() {
  const res = await fetch('/api/categorias');
  const categorias = await res.json();
  selectCategoria.innerHTML = '<option value="">Sin categoría</option>';
  filtroCategoria.innerHTML = '<option value="">Todas</option>';

  categorias.forEach((cat) => {
    const option = document.createElement('option');
    option.value = cat.id;
    option.textContent = cat.nombre;
    selectCategoria.appendChild(option);

    const optionFiltro = document.createElement('option');
    optionFiltro.value = cat.id;
    optionFiltro.textContent = cat.nombre;
    filtroCategoria.appendChild(optionFiltro);
  });
}

async function cargarTareas() {
  const catId = filtroCategoria.value;
  const url = catId ? `/api/tareas?categoria_id=${catId}` : '/api/tareas';
  const res = await fetch(url);
  const tareas = await res.json();
  listaTareas.innerHTML = '';

  tareas.forEach((tarea) => {
    const li = document.createElement('li');

    const contenedorTexto = document.createElement('div');
    const span = document.createElement('span');
    span.textContent = tarea.titulo;
    if (tarea.completada) span.classList.add('completada');
    span.style.cursor = 'pointer';
    span.onclick = () => toggleTarea(tarea);
    contenedorTexto.appendChild(span);

    if (tarea.categoria_nombre) {
      const badge = document.createElement('span');
      badge.className = 'badge';
      badge.textContent = tarea.categoria_nombre;
      contenedorTexto.appendChild(badge);
    }

    const btnEliminar = document.createElement('button');
    btnEliminar.textContent = 'Eliminar';
    btnEliminar.onclick = () => eliminarTarea(tarea.id);

    li.append(contenedorTexto, btnEliminar);
    listaTareas.appendChild(li);
  });
}

formCategoria.onsubmit = async (e) => {
  e.preventDefault();
  const nombre = inputCategoria.value.trim();
  if (!nombre) return;

  await fetch('/api/categorias', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nombre }),
  });

  inputCategoria.value = '';
  cargarCategorias();
};

formTarea.onsubmit = async (e) => {
  e.preventDefault();
  const titulo = inputTitulo.value.trim();
  const categoria_id = selectCategoria.value || null;
  if (!titulo) return;

  await fetch('/api/tareas', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ titulo, categoria_id }),
  });

  inputTitulo.value = '';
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

filtroCategoria.onchange = () => cargarTareas();

cargarCategorias();
cargarTareas();
