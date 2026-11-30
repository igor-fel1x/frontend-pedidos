import { Icone } from '../Icone/Icone.jsx';
import styles from './BotaoConta.module.css';

export function BotaoConta({ identificado, aoClicar }) {
  return (
    <button
      type="button"
      className={styles.botao}
      onClick={aoClicar}
      aria-label={identificado ? 'Minha conta' : 'Entrar com CPF'}
      title={identificado ? 'Minha conta' : 'Entrar com CPF'}
    >
      <Icone nome="account_circle" preenchido={identificado} />
    </button>
  );
}
