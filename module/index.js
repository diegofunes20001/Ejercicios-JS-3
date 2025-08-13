import app from './app.js';

export default function Index() {
    return (
        <div className="container">
            <h1>Administrar Películas</h1>
            <input type="text" id="titulo" placeholder="Título" />
            <input type="text" id="director" placeholder="Director" />
            <input type="number" id="anio" placeholder="Año" />
            <button onclick="agregarPelicula()">Agregar Película</button>
            <ul id="lista"></ul>

        </div>
    );
}