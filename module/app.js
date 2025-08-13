const apiUrl = '/api/peliculas';

async function obtenerPeliculas() {
    const res = await fetch(apiUrl);
    const data = await res.json();
    const lista = document.getElementById('lista');
    lista.innerHTML = '';
    data.forEach(p => {
        const li = document.createElement('li');
        li.textContent = `${p.titulo} - ${p.director} (${p.anio})`;
        const btn = document.createElement('button');
        btn.textContent = 'Eliminar';
        btn.onclick = () => eliminarPelicula(p.id);
        li.appendChild(btn);
        lista.appendChild(li);
    });
}

async function agregarPelicula() {
    const titulo = document.getElementById('titulo').value;
    const director = document.getElementById('director').value;
    const anio = document.getElementById('anio').value;
    await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ titulo, director, anio })
    });
    obtenerPeliculas();
}

async function eliminarPelicula(id) {
    await fetch(`${apiUrl}/${id}`, { method: 'DELETE' });
    obtenerPeliculas();
}

obtenerPeliculas();
