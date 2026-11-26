import { createContext, useContext, useState } from 'react';
import { MODALIDADE_TOTEM } from '../../model/constants/pedidos.js';

const CheckoutContext = createContext(null);

export function CheckoutProvider({ children }) {
  const [cliente, setCliente] = useState(null);
  const [modalidade, setModalidade] = useState(MODALIDADE_TOTEM);
  const [formaPagamento, setFormaPagamento] = useState(null);
  const [pedido, setPedido] = useState(null);
  const [pontosDoPedido, setPontosDoPedido] = useState(0);

  function concluir(pedidoCriado, pontos) {
    setPedido(pedidoCriado);
    setPontosDoPedido(pontos);
  }

  function reiniciar() {
    setCliente(null);
    setModalidade(MODALIDADE_TOTEM);
    setFormaPagamento(null);
    setPedido(null);
    setPontosDoPedido(0);
  }

  return (
    <CheckoutContext.Provider
      value={{
        cliente,
        identificar: setCliente,
        modalidade,
        definirModalidade: setModalidade,
        formaPagamento,
        definirFormaPagamento: setFormaPagamento,
        pedido,
        pontosDoPedido,
        concluir,
        reiniciar,
      }}
    >
      {children}
    </CheckoutContext.Provider>
  );
}

export function useCheckout() {
  const contexto = useContext(CheckoutContext);
  if (!contexto) throw new Error('useCheckout deve ser usado dentro do CheckoutProvider');
  return contexto;
}
