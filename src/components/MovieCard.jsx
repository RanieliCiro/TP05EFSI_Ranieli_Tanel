import styles from "./MovieCard.module.css";

function MovieCard({ pelicula, onSeleccionar }) {
  const urlPoster =
    pelicula.Poster && pelicula.Poster !== "N/A"
      ? pelicula.Poster
      : "https://placehold.co/300x450?text=Sin+imagen";

  const titulo = pelicula.Title || "Título no disponible";
  const anio = pelicula.Year || "Año no disponible";
  const tipo = pelicula.Type || "otro";

  return (
    <div className={styles.tarjeta} onClick={() => onSeleccionar(pelicula.imdbID)}>
      <img src={urlPoster} alt={titulo} className={styles.posterTarjeta} />
      <div className={styles.infoTarjeta}>
        <h3 className={styles.tituloTarjeta}>{titulo}</h3>
        <p className={styles.anioTarjeta}>{anio}</p>
        <span className={styles.tipoBadge}>{tipo}</span>
      </div>
    </div>
  );
}

export default MovieCard;