import { useNavigate } from 'react-router-dom';
import { useCarrinho } from './contexts/CarrinhoContext.jsx';
import { useCheckout } from './contexts/CheckoutContext.jsx';

export function useTelaInicialViewModel() {
  const navigate = useNavigate();
  const { limpar } = useCarrinho();
  const { reiniciar } = useCheckout();

  function comecar() {
    reiniciar();
    limpar();
    navigate('/totem/identificacao');
  }

  return { comecar };
}
