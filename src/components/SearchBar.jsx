import { useState } from "react";
import styles from "./SearchBar.module.css";

function SearchBar({ onBuscar }) {
  const [textoBusqueda, setTextoBusqueda] = useState("");
  const [tipoDeFiltro, setTipoDeFiltro] = useState("");

  const manejarEnvioFormulario = (evento) => {
    evento.preventDefault();
    if (textoBusqueda.trim() === "") return;
    onBuscar(textoBusqueda, tipoDeFiltro);
  };

  return (
    <form className={styles.formulario} onSubmit={manejarEnvioFormulario}>
      <input
        type="text"
        placeholder="Buscar película o serie..."
        value={textoBusqueda}
        onChange={(evento) => setTextoBusqueda(evento.target.value)}
        className={styles.campoBusqueda}
      />
      <select
        value={tipoDeFiltro}
        onChange={(evento) => setTipoDeFiltro(evento.target.value)}
        className={styles.selectorTipo}
      >
        <option value="">Todos</option>
        <option value="movie">Películas</option>
        <option value="series">Series</option>
        <option value="episode">Episodios</option>
      </select>
      <button type="submit" className={styles.botonBuscar}>
        Buscar
      </button>
    </form>
  );
}

export default SearchBar;