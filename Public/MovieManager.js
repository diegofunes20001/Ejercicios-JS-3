class MovieManager {
    /**
     * Constructor de la clase MovieManager
     */
    constructor() {
        this.movies = [];
        this.loadFromStorage();
    }

    /**
     * Agrega una nueva película a la colección
     * @param {string} title - Título de la película
     * @param {string} director - Director de la película
     * @param {number} year - Año de lanzamiento
     * @param {string} genre - Género de la película
     * @param {number} rating - Calificación de 1 a 10
     * @returns {Movie} La película creada
     * @throws {Error} Si hay errores de validación
     */
    addMovie(title, director, year, genre, rating) {
        try {
            const movie = new Movie(title, director, year, genre, rating);
            
            // Verificar si ya existe una película con el mismo título y director
            if (this.findMovieByTitleAndDirector(title, director)) {
                throw new Error('Ya existe una película con el mismo título y director');
            }
            
            this.movies.push(movie);
            this.saveToStorage();
            return movie;
        } catch (error) {
            throw error;
        }
    }

    /**
     * Elimina una película por su ID
     * @param {string} id - ID de la película a eliminar
     * @returns {boolean} true si se eliminó, false si no se encontró
     */
    deleteMovie(id) {
        const index = this.movies.findIndex(movie => movie.id === id);
        if (index !== -1) {
            this.movies.splice(index, 1);
            this.saveToStorage();
            return true;
        }
        return false;
    }

    /**
     * Encuentra una película por su ID
     * @param {string} id - ID de la película
     * @returns {Movie|null} La película encontrada o null
     */
    findMovieById(id) {
        return this.movies.find(movie => movie.id === id) || null;
    }

    /**
     * Encuentra una película por título y director
     * @param {string} title - Título de la película
     * @param {string} director - Director de la película
     * @returns {Movie|null} La película encontrada o null
     */
    findMovieByTitleAndDirector(title, director) {
        return this.movies.find(movie => 
            movie.title.toLowerCase() === title.toLowerCase() && 
            movie.director.toLowerCase() === director.toLowerCase()
        ) || null;
    }

    /**
     * Obtiene todas las películas
     * @returns {Movie[]} Array de todas las películas
     */
    getAllMovies() {
        return [...this.movies];
    }

    /**
     * Busca películas por título o director
     * @param {string} searchTerm - Término de búsqueda
     * @returns {Movie[]} Array de películas que coinciden con la búsqueda
     */
    searchMovies(searchTerm) {
        if (!searchTerm || searchTerm.trim() === '') {
            return this.getAllMovies();
        }

        const term = searchTerm.toLowerCase().trim();
        return this.movies.filter(movie => 
            movie.title.toLowerCase().includes(term) || 
            movie.director.toLowerCase().includes(term)
        );
    }

    /**
     * Filtra películas por género
     * @param {string} genre - Género a filtrar
     * @returns {Movie[]} Array de películas del género especificado
     */
    filterByGenre(genre) {
        if (!genre || genre.trim() === '') {
            return this.getAllMovies();
        }
        return this.movies.filter(movie => movie.genre === genre);
    }

    /**
     * Combina búsqueda y filtro por género
     * @param {string} searchTerm - Término de búsqueda
     * @param {string} genre - Género a filtrar
     * @returns {Movie[]} Array de películas filtradas
     */
    searchAndFilter(searchTerm, genre) {
        let results = this.getAllMovies();

        if (searchTerm && searchTerm.trim() !== '') {
            results = this.searchMovies(searchTerm);
        }

        if (genre && genre.trim() !== '') {
            results = results.filter(movie => movie.genre === genre);
        }

        return results;
    }

    /**
     * Ordena las películas por diferentes criterios
     * @param {string} criteria - Criterio de ordenamiento ('title', 'year', 'rating', 'director')
     * @param {string} order - Orden ('asc' o 'desc')
     * @returns {Movie[]} Array de películas ordenadas
     */
    sortMovies(criteria = 'title', order = 'asc') {
        const moviesCopy = [...this.movies];
        
        moviesCopy.sort((a, b) => {
            let valueA, valueB;
            
            switch (criteria) {
                case 'year':
                    valueA = a.year;
                    valueB = b.year;
                    break;
                case 'rating':
                    valueA = a.rating;
                    valueB = b.rating;
                    break;
                case 'director':
                    valueA = a.director.toLowerCase();
                    valueB = b.director.toLowerCase();
                    break;
                case 'title':
                default:
                    valueA = a.title.toLowerCase();
                    valueB = b.title.toLowerCase();
                    break;
            }
            
            if (valueA < valueB) {
                return order === 'asc' ? -1 : 1;
            }
            if (valueA > valueB) {
                return order === 'asc' ? 1 : -1;
            }
            return 0;
        });
        
        return moviesCopy;
    }

    /**
     * Obtiene estadísticas de la colección
     * @returns {Object} Objeto con estadísticas
     */
    getStatistics() {
        if (this.movies.length === 0) {
            return {
                totalMovies: 0,
                averageRating: 0,
                genreDistribution: {},
                yearRange: { min: 0, max: 0 },
                topRatedMovie: null
            };
        }

        const ratings = this.movies.map(movie => movie.rating);
        const years = this.movies.map(movie => movie.year);
        const averageRating = ratings.reduce((sum, rating) => sum + rating, 0) / ratings.length;
        
        const genreDistribution = {};
        this.movies.forEach(movie => {
            genreDistribution[movie.genre] = (genreDistribution[movie.genre] || 0) + 1;
        });

        const topRatedMovie = this.movies.reduce((top, current) => 
            current.rating > top.rating ? current : top
        );

        return {
            totalMovies: this.movies.length,
            averageRating: parseFloat(averageRating.toFixed(1)),
            genreDistribution,
            yearRange: {
                min: Math.min(...years),
                max: Math.max(...years)
            },
            topRatedMovie
        };
    }

    /**
     * Guarda las películas en localStorage
     */
    saveToStorage() {
        try {
            const moviesData = this.movies.map(movie => movie.toJSON());
            localStorage.setItem('moviesData', JSON.stringify(moviesData));
        } catch (error) {
            console.error('Error al guardar en localStorage:', error);
        }
    }

    /**
     * Carga las películas desde localStorage
     */
    loadFromStorage() {
        try {
            const moviesData = localStorage.getItem('moviesData');
            if (moviesData) {
                const parsedData = JSON.parse(moviesData);
                this.movies = parsedData.map(movieData => Movie.fromJSON(movieData));
            }
        } catch (error) {
            console.error('Error al cargar desde localStorage:', error);
            this.movies = [];
        }
    }

    /**
     * Limpia toda la colección de películas
     */
    clearAll() {
        this.movies = [];
        this.saveToStorage();
    }

    /**
     * Exporta las películas a formato JSON
     * @returns {string} JSON string con todas las películas
     */
    exportToJSON() {
        return JSON.stringify(this.movies.map(movie => movie.toJSON()), null, 2);
    }

    /**
     * Importa películas desde un JSON
     * @param {string} jsonString - String JSON con los datos de las películas
     * @returns {number} Número de películas importadas
     */
    importFromJSON(jsonString) {
        try {
            const moviesData = JSON.parse(jsonString);
            let importedCount = 0;
            
            moviesData.forEach(movieData => {
                try {
                    if (!this.findMovieByTitleAndDirector(movieData.title, movieData.director)) {
                        const movie = Movie.fromJSON(movieData);
                        this.movies.push(movie);
                        importedCount++;
                    }
                } catch (error) {
                    console.warn('Error al importar película:', movieData.title, error.message);
                }
            });
            
            this.saveToStorage();
            return importedCount;
        } catch (error) {
            throw new Error('Formato JSON inválido');
        }
    }
}
