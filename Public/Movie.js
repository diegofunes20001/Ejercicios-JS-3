class Movie {
    /**
     * Constructor de la clase Movie
     * @param {string} title - Título de la película
     * @param {string} director - Director de la película
     * @param {number} year - Año de lanzamiento
     * @param {string} genre - Género de la película
     * @param {number} rating - Calificación de 1 a 10
     */
    constructor(title, director, year, genre, rating) {
        this.id = this.generateId();
        this.title = this.validateTitle(title);
        this.director = this.validateDirector(director);
        this.year = this.validateYear(year);
        this.genre = this.validateGenre(genre);
        this.rating = this.validateRating(rating);
        this.createdAt = new Date();
    }

    /**
     * Genera un ID único para la película
     * @returns {string} ID único
     */
    generateId() {
        return 'movie_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    /**
     * Valida el título de la película
     * @param {string} title - Título a validar
     * @returns {string} Título validado
     * @throws {Error} Si el título no es válido
     */
    validateTitle(title) {
        if (!title || typeof title !== 'string' || title.trim().length === 0) {
            throw new Error('El título es requerido y debe ser una cadena de texto válida');
        }
        return title.trim();
    }

    /**
     * Valida el director de la película
     * @param {string} director - Director a validar
     * @returns {string} Director validado
     * @throws {Error} Si el director no es válido
     */
    validateDirector(director) {
        if (!director || typeof director !== 'string' || director.trim().length === 0) {
            throw new Error('El director es requerido y debe ser una cadena de texto válida');
        }
        return director.trim();
    }

    /**
     * Valida el año de la película
     * @param {number} year - Año a validar
     * @returns {number} Año validado
     * @throws {Error} Si el año no es válido
     */
    validateYear(year) {
        const currentYear = new Date().getFullYear();
        const numYear = Number(year);
        
        if (!year || isNaN(numYear) || numYear < 1900 || numYear > currentYear) {
            throw new Error(`El año debe ser un número entre 1900 y ${currentYear}`);
        }
        return numYear;
    }

    /**
     * Valida el género de la película
     * @param {string} genre - Género a validar
     * @returns {string} Género validado
     * @throws {Error} Si el género no es válido
     */
    validateGenre(genre) {
        const validGenres = ['Acción', 'Drama', 'Comedia', 'Terror', 'Ciencia Ficción', 'Romance'];
        
        if (!genre || !validGenres.includes(genre)) {
            throw new Error('Debe seleccionar un género válido');
        }
        return genre;
    }

    /**
     * Valida la calificación de la película
     * @param {number} rating - Calificación a validar
     * @returns {number} Calificación validada
     * @throws {Error} Si la calificación no es válida
     */
    validateRating(rating) {
        const numRating = Number(rating);
        
        if (!rating || isNaN(numRating) || numRating < 1 || numRating > 10) {
            throw new Error('La calificación debe ser un número entre 1 y 10');
        }
        return parseFloat(numRating.toFixed(1));
    }

    /**
     * Actualiza los datos de la película
     * @param {Object} updates - Objeto con los campos a actualizar
     */
    update(updates) {
        if (updates.title !== undefined) {
            this.title = this.validateTitle(updates.title);
        }
        if (updates.director !== undefined) {
            this.director = this.validateDirector(updates.director);
        }
        if (updates.year !== undefined) {
            this.year = this.validateYear(updates.year);
        }
        if (updates.genre !== undefined) {
            this.genre = this.validateGenre(updates.genre);
        }
        if (updates.rating !== undefined) {
            this.rating = this.validateRating(updates.rating);
        }
    }

    /**
     * Convierte la película a un objeto JSON
     * @returns {Object} Representación JSON de la película
     */
    toJSON() {
        return {
            id: this.id,
            title: this.title,
            director: this.director,
            year: this.year,
            genre: this.genre,
            rating: this.rating,
            createdAt: this.createdAt
        };
    }

    /**
     * Crea una instancia de Movie desde un objeto JSON
     * @param {Object} json - Objeto JSON con los datos de la película
     * @returns {Movie} Nueva instancia de Movie
     */
    static fromJSON(json) {
        const movie = new Movie(json.title, json.director, json.year, json.genre, json.rating);
        movie.id = json.id;
        movie.createdAt = new Date(json.createdAt);
        return movie;
    }

    /**
     * Retorna una representación string de la película
     * @returns {string} Información de la película en formato string
     */
    toString() {
        return `${this.title} (${this.year}) - Dirigida por ${this.director} - ${this.genre} - ${this.rating}/10`;
    }
}