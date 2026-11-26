import { Icone } from '../Icone/Icone.jsx';
import styles from './TecladoVirtual.module.css';

const LINHAS_LETRAS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', 'Ç'],
  ['Z', 'X', 'C', 'V', 'B', 'N', 'M', 'Á', 'É', 'Ã'],
];

const LINHAS_NUMEROS = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
  ['0'],
];

export function TecladoVirtual({ modo, aoTeclar, aoApagar, aoAlternar, desabilitado = false }) {
  const letras = modo === 'letras';
  const linhas = letras ? LINHAS_LETRAS : LINHAS_NUMEROS;

  function tecla(valor, rotulo = valor) {
    return (
      <button
        key={valor}
        type="button"
        className={styles.tecla}
        onClick={() => aoTeclar(letras ? valor.toLowerCase() : valor)}
        disabled={desabilitado}
      >
        {rotulo}
      </button>
    );
  }

  return (
    <div className={styles.teclado} role="group" aria-label="Teclado virtual">
      <div className={styles.topo}>
        <span>Teclado Virtual de Autoatendimento</span>
        <div className={styles.modos}>
          <button
            type="button"
            className={letras ? styles.modoAtivo : styles.modo}
            onClick={letras ? undefined : aoAlternar}
            aria-pressed={letras}
          >
            ABC
          </button>
          <button
            type="button"
            className={letras ? styles.modo : styles.modoAtivo}
            onClick={letras ? aoAlternar : undefined}
            aria-pressed={!letras}
          >
            123
          </button>
        </div>
      </div>

      {linhas.map((linha, indice) => (
        <div key={indice} className={letras ? styles.linha : styles.linhaNumeros}>
          {linha.map(valor => tecla(valor))}
          {indice === linhas.length - 1 && (
            <button
              type="button"
              className={`${styles.tecla} ${styles.apagar}`}
              onClick={aoApagar}
              disabled={desabilitado}
              aria-label="Apagar"
            >
              <Icone nome="backspace" />
            </button>
          )}
        </div>
      ))}

      {letras && (
        <div className={styles.linha}>
          <button
            type="button"
            className={`${styles.tecla} ${styles.espaco}`}
            onClick={() => aoTeclar(' ')}
            disabled={desabilitado}
          >
            Espaço
          </button>
        </div>
      )}
    </div>
  );
}
