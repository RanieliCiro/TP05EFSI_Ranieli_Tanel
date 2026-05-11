import styles from "./ErrorMessage.module.css";

function ErrorMessage({ mensaje }) {
  return (
    <div className={styles.contenedorError}>
      <p>{mensaje}</p>
    </div>
  );
}

export default ErrorMessage;