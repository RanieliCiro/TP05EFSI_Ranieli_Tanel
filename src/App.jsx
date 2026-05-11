import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import MovieList from "./components/MovieList";
import MovieDetail from "./components/MovieDetail";
import Loader from "./components/Loader";
import ErrorMessage from "./components/ErrorMessage";
import { buscarPorTitulo, traerDetallePorId } from "./services/api";
import styles from "./App.module.css";

function App() {
  const [resultados, setResultados] = useState([]);
  const [peliculaSeleccionada, setPeliculaSeleccionada] = useState(null);
  const [estaCargando, setEstaCargando] = useState(false);
  const [mensajeError, setMensajeError] = useState("");
  const [yaBusco, setYaBusco] = useState(false);

  useEffect(() => {
    if (peliculaSeleccionada) {
      document.title = `${peliculaSeleccionada.Title} | Buscador`;
    } else {
      document.title = "Buscador de Películas y Series";
    }
  }, [peliculaSeleccionada]);

  const manejarBusqueda = async (titulo, tipo) => {
    setEstaCargando(true);
    setMensajeError("");
    setPeliculaSeleccionada(null);
    setYaBusco(true);

    try {
      const data = await buscarPorTitulo(titulo, tipo);
      if (data.Response === "True") {
        setResultados(data.Search);
      } else {
        setResultados([]);
      }
    } catch (_error) {
      setMensajeError("Hubo un problema al conectarse con la API.");
      setResultados([]);
    } finally {
      setEstaCargando(false);
    }
  };

  const manejarSeleccion = async (idImdb) => {
    setEstaCargando(true);
    setMensajeError("");

    try {
      const data = await traerDetallePorId(idImdb);
      if (data.Response === "True") {
        setPeliculaSeleccionada(data);
      } else {
        setMensajeError("No se pudo obtener el detalle.");
      }
    } catch (_error) {
      setMensajeError("Hubo un problema al obtener el detalle.");
    } finally {
      setEstaCargando(false);
    }
  };

  const manejarVolver = () => {
    setPeliculaSeleccionada(null);
  };

  return (
    <div className={styles.contenedorPrincipal}>
      <h1 className={styles.tituloPrincipal}>Buscador de Películas y Series</h1>

      {!peliculaSeleccionada && (
        <SearchBar onBuscar={manejarBusqueda} />
      )}

      {estaCargando && <Loader />}

      {mensajeError && <ErrorMessage mensaje={mensajeError} />}

      {!estaCargando && !mensajeError && peliculaSeleccionada && (
        <MovieDetail pelicula={peliculaSeleccionada} onVolver={manejarVolver} />
      )}

      {!estaCargando && !mensajeError && !peliculaSeleccionada && (
        <>
          {resultados.length > 0 && (
            <MovieList resultados={resultados} onSeleccionar={manejarSeleccion} />
          )}
          {yaBusco && resultados.length === 0 && (
            <p className={styles.mensajeSinResultados}>
              No se encontraron resultados para esa búsqueda.
            </p>
          )}
        </>
      )}
    </div>
  );
}

export default App;