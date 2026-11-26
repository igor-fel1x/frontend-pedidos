import { Icone } from '../Icone/Icone.jsx';
import styles from './TecladoNumerico.module.css';

const DIGITOS = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

export function TecladoNumerico({ aoDigitar, aoApagar, aoLimpar, desabilitado = false }) {
  return (
    <div className={styles.teclado} role="group" aria-label="Teclado numérico">
      {DIGITOS.map(digito => (
        <button
          key={digito}
          type="button"
          className={styles.tecla}
          onClick={() => aoDigitar(digito)}
          disabled={desabilitado}
        >
          {digito}
        </button>
      ))}
      <button
        type="button"
        className={`${styles.tecla} ${styles.acao}`}
        onClick={aoLimpar}
        disabled={desabilitado}
      >
        <Icone nome="mop" />
        <span>Limpar</span>
      </button>
      <button
        type="button"
        className={styles.tecla}
        onClick={() => aoDigitar('0')}
        disabled={desabilitado}
      >
        0
      </button>
      <button
        type="button"
        className={`${styles.tecla} ${styles.acao}`}
        onClick={aoApagar}
        disabled={desabilitado}
      >
        <Icone nome="backspace" />
        <span>Apagar</span>
      </button>
    </div>
  );
}
