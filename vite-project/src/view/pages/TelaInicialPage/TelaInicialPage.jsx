import { useTelaInicialViewModel } from '../../../viewmodel/useTelaInicialViewModel.js';
import { Icone } from '../../components/Icone/Icone.jsx';
import styles from './TelaInicialPage.module.css';

export function TelaInicialPage() {
  const vm = useTelaInicialViewModel();

  function aoTeclar(evento) {
    if (evento.key === 'Enter' || evento.key === ' ') {
      evento.preventDefault();
      vm.comecar();
    }
  }

  return (
    <main
      className={styles.tela}
      onClick={vm.comecar}
      onKeyDown={aoTeclar}
      role="button"
      tabIndex={0}
      aria-label="Toque na tela para começar seu pedido"
    >
      <span className={styles.bandeira} aria-hidden="true">
        <span className={styles.losango} />
        <span className={styles.idioma}>PT</span>
      </span>

      <Icone nome="eco" className={`${styles.folha} ${styles.folhaTopo}`} />
      <Icone nome="eco" className={`${styles.folha} ${styles.folhaBase}`} />

      <div className={styles.conteudo}>
        <div className={styles.marca}>
          <span className={styles.selo}>
            <span />
            <span />
            <span />
            <span className={styles.seloDestaque} />
          </span>
          <span className={styles.nomeMarca}>
            <strong>KL Club</strong>
            <small>Pedidos &amp; Autoatendimento</small>
          </span>
        </div>

        <h1 className={styles.titulo}>
          Bem-vindo ao <span>KL Club</span>
        </h1>
        <p className={styles.subtitulo}>Toque na tela para iniciar seu pedido</p>

        <span className={styles.comecar} aria-hidden="true">
          <Icone nome="touch_app" className={styles.mao} />
          TOQUE PARA COMEÇAR
          <Icone nome="arrow_forward" />
        </span>
      </div>
    </main>
  );
}
