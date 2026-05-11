import MovieCard from "./MovieCard";
import styles from "./MovieList.module.css";

function MovieList({ resultados, onSeleccionar }) {
  return (
    <div className={styles.grilla}>
      {resultados.map((pelicula) => (
        <MovieCard
          key={pelicula.imdbID}
          pelicula={pelicula}
          onSeleccionar={onSeleccionar}
        />
      ))}
    </div>
  );
}

export default MovieList;