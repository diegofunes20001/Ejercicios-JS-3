
// Instancia global del administrador de películas
const movieManager = new MovieManager();

// Estado de la aplicación
let currentSortCriteria = 'title';
let currentSortOrder = 'asc';

/**
 * Inicializa la aplicación cuando el DOM está cargado
 */
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

/**
 * Inicializa todos los componentes de la aplicación
 */
function initializeApp() {
    setupEventListeners();
    renderMovies();
    loadSampleData();
}

/**
 * Configura todos los event listeners de la aplicación
 */
function setupEventListeners() {
    // Formulario de agregar película
    const movieForm = document.getElementById('movieForm');
    movieForm.addEventListener('submit', handleAddMovie);

    // Búsqueda en tiempo real
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', handleSearchAndFilter);

    // Filtro por género
    const genreFilter = document.getElementById('genreFilter');
    genreFilter.addEventListener('change', handleSearchAndFilter);

    // Botón de ordenamiento
    const sortButton = document.getElementById('sortButton');
    sortButton.addEventListener('click', handleSort);
}

/**
 * Maneja el envío del formulario para agregar una nueva película
 * @param {Event} event - Evento del formulario
 */
function handleAddMovie(event) {
    event.preventDefault();
    
    const formData = {
        title: document.getElementById('title').value.trim(),
        director: document.getElementById('director').value.trim(),
        year: parseInt(document.getElementById('year').value),
        genre: document.getElementById('genre').value,
        rating: parseFloat(document.getElementById('rating').value)
    };

    try {
        movieManager.addMovie(
            formData.title,
            formData.director,
            formData.year,
            formData.genre,
            formData.rating
        );

        // Limpiar formulario
        event.target.reset();
        
        // Mostrar mensaje de éxito
        showNotification('Película agregada exitosamente', 'success');
        
        // Actualizar la vista
        renderMovies();
        
    } catch (error) {
        showNotification(error.message, 'error');
    }
}

/**
 * Maneja la búsqueda y filtrado de películas
 */
function handleSearchAndFilter() {
    const searchTerm = document.getElementById('searchInput').value;
    const genreFilter = document.getElementById('genreFilter').value;
    
    const filteredMovies = movieManager.searchAndFilter(searchTerm, genreFilter);
    renderMovies(filteredMovies);
}

/**
 * Maneja el ordenamiento de películas
 */
function handleSort() {
    // Cambiar orden si es el mismo criterio
    if (currentSortCriteria === 'title') {
        currentSortOrder = currentSortOrder === 'asc' ? 'desc' : 'asc';
    } else {
        currentSortCriteria = 'title';
        currentSortOrder = 'asc';
    }

    const sortedMovies = movieManager.sortMovies(currentSortCriteria, currentSortOrder);
    renderMovies(sortedMovies);
    
    // Actualizar texto del botón
    const sortButton = document.getElementById('sortButton');
    sortButton.textContent = `Ordenar por título ${currentSortOrder === 'asc' ? '↑' : '↓'}`;
}

/**
 * Maneja la eliminación de una película
 * @param {string} movieId - ID de la película a eliminar
 */
function handleDeleteMovie(movieId) {
    if (confirm('¿Estás seguro de que quieres eliminar esta película?')) {
        if (movieManager.deleteMovie(movieId)) {
            showNotification('Película eliminada exitosamente', 'success');
            renderMovies();
        } else {
            showNotification('Error al eliminar la película', 'error');
        }
    }
}

/**
 * Renderiza la lista de películas en el DOM
 * @param {Movie[]} movies - Array de películas a renderizar (opcional)
 */
function renderMovies(movies = null) {
    const moviesContainer = document.getElementById('moviesContainer');
    const moviesToRender = movies || movieManager.getAllMovies();

    if (moviesToRender.length === 0) {
        moviesContainer.innerHTML = `
            <div class="no-movies">
                <p>No se encontraron películas.</p>
                ${movies === null ? '<p>¡Agrega tu primera película usando el formulario de arriba!</p>' : ''}
            </div>
        `;
        return;
    }

    const moviesHTML = moviesToRender.map(movie => createMovieCardHTML(movie)).join('');
    moviesContainer.innerHTML = moviesHTML;

    // Agregar event listeners a los botones de eliminar
    moviesToRender.forEach(movie => {
        const deleteButton = document.getElementById(`delete-${movie.id}`);
        if (deleteButton) {
            deleteButton.addEventListener('click', () => handleDeleteMovie(movie.id));
        }
    });
}

/**
 * Crea el HTML para una tarjeta de película
 * @param {Movie} movie - Objeto Movie
 * @returns {string} HTML string de la tarjeta
 */
function createMovieCardHTML(movie) {
    return `
        <div class="movie-card">
            <div class="movie-header">
                <div class="movie-title">${escapeHtml(movie.title)}</div>
                <div class="movie-rating">${movie.rating}/10</div>
            </div>
            <div class="movie-info">
                <strong>Director:</strong> ${escapeHtml(movie.director)} | 
                <strong>Año:</strong> ${movie.year}
            </div>
            <div class="movie-genre">${escapeHtml(movie.genre)}</div>
            <div class="movie-actions">
                <button id="delete-${movie.id}" class="delete-btn">
                    🗑️ Eliminar
                </button>
            </div>
        </div>
    `;
}

/**
 * Escapa caracteres HTML para prevenir XSS
 * @param {string} text - Texto a escapar
 * @returns {string} Texto escapado
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

/**
 * Muestra notificaciones al usuario
 * @param {string} message - Mensaje a mostrar
 * @param {string} type - Tipo de notificación ('success', 'error', 'info')
 */
function showNotification(message, type = 'info') {
    // Remover notificación existente si la hay
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    // Crear nueva notificación
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Estilos inline para la notificación
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '15px 20px',
        borderRadius: '5px',
        color: 'white',
        fontWeight: 'bold',
        zIndex: '1000',
        maxWidth: '300px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
        backgroundColor: type === 'success' ? '#4CAF50' : 
                        type === 'error' ? '#f44336' : '#2196F3'
    });

    document.body.appendChild(notification);

    // Remover automáticamente después de 3 segundos
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 3000);
}

/**
 * Carga datos de ejemplo si no hay películas
 */
function loadSampleData() {
    if (movieManager.getAllMovies().length === 0) {
        const sampleMovies = [
            {
                title: "El Padrino",
                director: "Francis Ford Coppola",
                year: 1972,
                genre: "Drama",
                rating: 9.2
            },
            {
                title: "Pulp Fiction",
                director: "Quentin Tarantino",
                year: 1994,
                genre: "Acción",
                rating: 8.9
            },
            {
                title: "El Resplandor",
                director: "Stanley Kubrick",
                year: 1980,
                genre: "Terror",
                rating: 8.4
            }
        ];

        sampleMovies.forEach(movie => {
            try {
                movieManager.addMovie(
                    movie.title,
                    movie.director,
                    movie.year,
                    movie.genre,
                    movie.rating
                );
            } catch (error) {
                console.warn('Error al cargar película de ejemplo:', error.message);
            }
        });

        renderMovies();
        showNotification('Se han cargado algunas películas de ejemplo', 'info');
    }
}

/**
 * Función para exportar datos (útil para debugging)
 */
window.exportMovies = function() {
    const data = movieManager.exportToJSON();
    console.log('Datos de películas:', data);
    return data;
};

/**
 * Función para obtener estadísticas (útil para debugging)
 */
window.getStats = function() {
    const stats = movieManager.getStatistics();
    console.log('Estadísticas:', stats);
    return stats;
};
