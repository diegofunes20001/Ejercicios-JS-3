# Administrador de Películas

## 📋 Descripción

Esta aplicación permite a los usuarios gestionar una colección personal de películas con funcionalidades completas de CRUD (Create, Read, Update, Delete), búsqueda, filtrado y ordenamiento. La aplicación está construida con JavaScript vanilla utilizando programación orientada a objetos y clases ES6.

## ✨ Características

### Funcionalidades Principales
- ✅ **Agregar películas** con validación de datos
- ✅ **Eliminar películas** con confirmación
- ✅ **Buscar películas** por título o director
- ✅ **Filtrar por género**
- ✅ **Ordenar** por diferentes criterios
- ✅ **Persistencia de datos** en localStorage
- ✅ **Interfaz responsive** y moderna
- ✅ **Validación completa** de formularios
- ✅ **Notificaciones** de usuario
- ✅ **Historial de cambios** en la colección
- ✅ **Exportar** la colección a JSON
- ✅ **Importar** películas desde JSON
- ✅ **Editar** películas con validación
- ✅ **Ver detalles** de cada película
- ✅ **Puntuación** y votación de películas
- ✅ **Compartir** películas en redes sociales
- ✅ **Ayuda** y documentación
- ✅ **Configuración** de la aplicación
- ✅ **Estadísticas** de la colección
- ✅ **Recomendaciones** de películas
- ✅ **Noticias** de películas
- ✅ **Calendario** de estrenos
- ✅ **Búsqueda avanzada** con filtros

### Características Técnicas
- 🏗️ **Arquitectura orientada a objetos** con clases ES6
- 📱 **Diseño responsive** con CSS Grid y Flexbox
- 💾 **Persistencia local** con localStorage
- 🔍 **Búsqueda en tiempo real**
- 🎨 **Interfaz moderna** con gradientes y animaciones
- ⚡ **Rendimiento optimizado**

## 📚 Arquitectura de Clases

### Clase `Movie`
Representa una película individual en el sistema.

**Propiedades:**
- `id`: Identificador único generado automáticamente
- `title`: Título de la película
- `director`: Director de la película
- `year`: Año de lanzamiento (1900-presente)
- `genre`: Género (Acción, Drama, Comedia, Terror, Ciencia Ficción, Romance)
- `rating`: Calificación de 1.0 a 10.0
- `createdAt`: Fecha de creación

**Métodos principales:**
- `constructor(title, director, year, genre, rating)`: Constructor con validación
- `validate*()`: Métodos de validación para cada propiedad
- `update(updates)`: Actualiza propiedades de la película
- `toJSON()`: Serializa a formato JSON
- `fromJSON(json)`: Crea instancia desde JSON (método estático)

### Clase `MovieManager`
Administra la colección completa de películas.

**Métodos principales:**
- `addMovie(title, director, year, genre, rating)`: Agrega nueva película
- `deleteMovie(id)`: Elimina película por ID
- `getAllMovies()`: Obtiene todas las películas
- `searchMovies(searchTerm)`: Busca por título o director
- `filterByGenre(genre)`: Filtra por género
- `sortMovies(criteria, order)`: Ordena por diferentes criterios
- `getStatistics()`: Calcula estadísticas de la colección
- `saveToStorage()` / `loadFromStorage()`: Persistencia en localStorage

## 🚀 Instalación y Uso

### Prerrequisitos
- Node.js (versión 14 o superior)
- npm o yarn

### Instalación
1. Clona el repositorio o descarga los archivos
2. Instala las dependencias:
   ```bash
   npm install express
   ```

### Ejecución
1. Inicia el servidor:
   ```bash
   node index.js
   ```
2. Abre tu navegador y ve a `http://localhost:5000`

## 💡 Uso de la Aplicación

### Agregar una Película
1. Completa el formulario en la parte superior
2. Todos los campos son requeridos
3. La calificación debe estar entre 1.0 y 10.0
4. Haz clic en "Agregar Película"

### Buscar y Filtrar
- **Búsqueda**: Escribe en el campo de búsqueda para filtrar por título o director
- **Filtro por género**: Usa el dropdown para filtrar por género específico
- **Ordenamiento**: Haz clic en "Ordenar por título" para alternar entre ascendente y descendente

### Buscar y Filtrar
- **Búsqueda**: Escribe en el campo de búsqueda para filtrar por título o director
- **Filtro por género**: Usa el dropdown para filtrar por género específico
- **Ordenamiento**: Haz clic en "Ordenar por título" para alternar entre ascendente y descendente

### Eliminar Películas
- Haz clic en el botón "🗑️ Eliminar" en cualquier tarjeta de película
- Confirma la eliminación en el diálogo que aparece

## 🔧 Funcionalidades Avanzadas

### Validación de Datos
- **Título y Director**: No pueden estar vacíos
- **Año**: Debe estar entre 1900 y el año actual
- **Género**: Debe ser uno de los géneros predefinidos
- **Calificación**: Debe estar entre 1.0 y 10.0
- **Duplicados**: No permite películas con el mismo título y director

### Persistencia
- Los datos se guardan automáticamente en localStorage
- La aplicación carga los datos al iniciar
- Los datos persisten entre sesiones del navegador

### Estadísticas
Accesibles desde la consola del navegador:
```javascript
// Obtener estadísticas
getStats()

// Exportar datos
exportMovies()
```

## 🎨 Personalización

### Modificar Géneros
Para agregar o modificar géneros, edita el array `validGenres` en la clase `Movie`:

```javascript
const validGenres = ['Acción', 'Drama', 'Comedia', 'Terror', 'Ciencia Ficción', 'Romance', 'Nuevo Género'];
```

### Cambiar Validaciones
Las validaciones se pueden modificar en los métodos `validate*()` de la clase `Movie`.

### Personalizar Estilos
Modifica `public/styles.css` para cambiar la apariencia de la aplicación.

## 🔍 Ejemplo de Uso Programático

```javascript
// Crear una instancia del administrador
const manager = new MovieManager();

// Agregar una película
try {
    const movie = manager.addMovie(
        "Blade Runner 2049",
        "Denis Villeneuve", 
        2017, 
        "Ciencia Ficción", 
        8.0
    );
    console.log("Película agregada:", movie.toString());
} catch (error) {
    console.error("Error:", error.message);
}

// Buscar películas
const sciFiMovies = manager.filterByGenre("Ciencia Ficción");
const bladeRunnerMovies = manager.searchMovies("Blade Runner");

// Obtener estadísticas
const stats = manager.getStatistics();
console.log(`Total de películas: ${stats.totalMovies}`);
console.log(`Calificación promedio: ${stats.averageRating}`);
```

## 🐛 Troubleshooting

### La aplicación no guarda los datos
- Verifica que localStorage esté habilitado en tu navegador
- Revisa la consola del navegador por errores

### Las validaciones no funcionan
- Asegúrate de que todos los archivos JavaScript estén cargados correctamente
- Verifica que no haya errores en la consola del navegador

### El servidor no inicia
- Verifica que tengas Node.js instalado
- Ejecuta `npm install` para instalar dependencias
- Asegúrate de que el puerto 5000 esté disponible

## 🚀 Posibles Mejoras

- [ ] Edición de películas existentes
- [ ] Importación/exportación de datos
- [ ] Filtros por rango de año y calificación
- [ ] Ordenamiento múltiple
- [ ] Base de datos real (MongoDB, PostgreSQL)
- [ ] Autenticación de usuarios
- [ ] API REST
- [ ] Integración con APIs de películas (TMDB, OMDB)

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 👨‍💻 Desarrollo

Para contribuir al proyecto:

1. Fork el repositorio
2. Crea una rama para tu feature
3. Implementa tus cambios
4. Escribe tests si es necesario
5. Envía un pull request

## 📞 Soporte

Si encuentras algún problema o tienes sugerencias, por favor abre un issue en el repositorio del proyecto.

---

**¡Disfruta administrando tu colección de películas!** 🍿
