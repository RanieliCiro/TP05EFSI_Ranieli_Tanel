import styles from "./Loader.module.css";

function Loader() {
  return (
    <div className={styles.contenedorLoader}>
      <div className={styles.circuloGiratorio}></div>
      <p>Cargando...</p>
    </div>
  );
}

export default Loader;