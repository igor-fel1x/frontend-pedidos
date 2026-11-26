import { useEffect, useRef } from 'react';

const EVENTOS_INTERACAO = ['pointerdown', 'keydown', 'wheel', 'touchstart'];

export function useInatividade(tempoMs, aoExpirar, ativo = true) {
  const aoExpirarAtual = useRef(aoExpirar);

  useEffect(() => {
    aoExpirarAtual.current = aoExpirar;
  });

  useEffect(() => {
    if (!ativo) return;

    let temporizador = setTimeout(() => aoExpirarAtual.current(), tempoMs);

    function reiniciarContagem() {
      clearTimeout(temporizador);
      temporizador = setTimeout(() => aoExpirarAtual.current(), tempoMs);
    }

    EVENTOS_INTERACAO.forEach(evento => window.addEventListener(evento, reiniciarContagem));

    return () => {
      clearTimeout(temporizador);
      EVENTOS_INTERACAO.forEach(evento => window.removeEventListener(evento, reiniciarContagem));
    };
  }, [tempoMs, ativo]);
}
