import { useNavigate } from 'react-router-dom';
import { MODALIDADES } from '../model/constants/pedidos.js';
import { useCheckout } from './contexts/CheckoutContext.jsx';

export function useOndeComerViewModel() {
  const navigate = useNavigate();
  const { definirModalidade } = useCheckout();

  function escolher(modalidade) {
    definirModalidade(modalidade);
    navigate('/totem/cardapio');
  }

  return {
    comerAqui: () => escolher(MODALIDADES.LOCAL),
    levarParaViagem: () => escolher(MODALIDADES.RETIRADA),
    voltar: () => navigate('/totem/identificacao'),
  };
}
