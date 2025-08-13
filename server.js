const express = require('express');
const bodyParser = require('body-parser');
const { v4: uuidv4 } = require('uuid');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// Clase modelo
class Pelicula {
    constructor(titulo, director, anio) {
        this.id = uuidv4();
        this.titulo = titulo;
        this.director = director;
        this.anio = anio;
        this.creado = new Date();
    }
}

// Datos en memoria
let peliculas = [
    new Pelicula("Inception", "Christopher Nolan", 2010),
    new Pelicula("Interstellar", "Christopher Nolan", 2014)
];

// Rutas API
app.get('/api/peliculas', (req, res) => {
    res.json(peliculas);
});

app.post('/api/peliculas', (req, res) => {
    const { titulo, director, anio } = req.body;
    const nueva = new Pelicula(titulo, director, anio);
    peliculas.push(nueva);
    res.status(201).json(nueva);
});

app.delete('/api/peliculas/:id', (req, res) => {
    peliculas = peliculas.filter(p => p.id !== req.params.id);
    res.json({ mensaje: "Película eliminada" });
});

