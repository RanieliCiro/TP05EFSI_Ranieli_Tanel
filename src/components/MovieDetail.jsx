import styles from "./MovieDetail.module.css";

function MovieDetail({ pelicula, onVolver }) {
  const mostrarDatoOReemplazo = (dato) =>
    dato && dato !== "N/A" ? dato : "No disponible";

  const urlPoster =
    pelicula.Poster && pelicula.Poster !== "N/A"
      ? pelicula.Poster
      : "https://placehold.co/300x450?text=Sin+imagen";

  return (
    <div className={styles.contenedorDetalle}>
      <button className={styles.botonVolver} onClick={onVolver}>
        ← Volver a los resultados
      </button>

      <div className={styles.contenidoDetalle}>
        <img src={urlPoster} alt={pelicula.Title} className={styles.posterDetalle} />

        <div className={styles.infoDetalle}>
          <h2 className={styles.tituloDetalle}>
            {mostrarDatoOReemplazo(pelicula.Title)}
          </h2>

          {pelicula.imdbRating && pelicula.imdbRating !== "N/A" && (
            <span className={styles.puntajeImdb}>
              IMDb {pelicula.imdbRating} / 10
            </span>
          )}

          <div className={styles.filaDato}>
            <span className={styles.etiquetaDato}>Año</span>
            <span className={styles.valorDato}>{mostrarDatoOReemplazo(pelicula.Year)}</span>
          </div>
          <div className={styles.filaDato}>
            <span className={styles.etiquetaDato}>Género</span>
            <span className={styles.valorDato}>{mostrarDatoOReemplazo(pelicula.Genre)}</span>
          </div>
          <div className={styles.filaDato}>
            <span className={styles.etiquetaDato}>Director</span>
            <span className={styles.valorDato}>{mostrarDatoOReemplazo(pelicula.Director)}</span>
          </div>
          <div className={styles.filaDato}>
            <span className={styles.etiquetaDato}>Actores</span>
            <span className={styles.valorDato}>{mostrarDatoOReemplazo(pelicula.Actors)}</span>
          </div>
          <div className={styles.filaDato}>
            <span className={styles.etiquetaDato}>Duración</span>
            <span className={styles.valorDato}>{mostrarDatoOReemplazo(pelicula.Runtime)}</span>
          </div>
          <div className={styles.filaDato}>
            <span className={styles.etiquetaDato}>Idioma</span>
            <span className={styles.valorDato}>{mostrarDatoOReemplazo(pelicula.Language)}</span>
          </div>
          <div className={styles.filaDato}>
            <span className={styles.etiquetaDato}>País</span>
            <span className={styles.valorDato}>{mostrarDatoOReemplazo(pelicula.Country)}</span>
          </div>

          <hr className={styles.separador} />

          <div className={styles.filaDato}>
            <span className={styles.etiquetaDato}>Sinopsis</span>
            <p className={styles.sinopsis}>{mostrarDatoOReemplazo(pelicula.Plot)}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieDetail;