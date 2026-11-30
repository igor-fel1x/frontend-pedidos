import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FAIXAS_RECOMPENSA } from '../model/constants/recompensas.js';
import { primeiroNome } from '../model/entities/cliente.js';
import { listarCategoriasAtivas } from '../model/services/cardapioService.js';
import { consultarPontos } from '../model/services/clienteService.js';
import { useCarrinho } from './contexts/CarrinhoContext.jsx';
import { useCheckout } from './contexts/CheckoutContext.jsx';

export function useTrocaPontosViewModel() {
  const navigate = useNavigate();
  const carrinho = useCarrinho();
  const { cliente, identificar, modalidade } = useCheckout();

  const [categorias, setCategorias] = useState([]);
  const idUsuario = cliente?.idUsuario;

  useEffect(() => {
    let cancelado = false;
    listarCategoriasAtivas()
      .then(dados => !cancelado && setCategorias(dados))
      .catch(() => {});
    return () => {
      cancelado = true;
    };
  }, []);

  useEffect(() => {
    if (!idUsuario) return;
    let cancelado = false;
    consultarPontos(idUsuario)
      .then(pontos => !cancelado && identificar(atual => (atual ? { ...atual, pontos } : atual)))
      .catch(() => {});
    return () => {
      cancelado = true;
    };
  }, [idUsuario, identificar]);

  const saldo = cliente?.pontos ?? 0;

  return {
    identificado: Boolean(cliente),
    nomeCliente: primeiroNome(cliente?.nome),
    saldo,
    modalidade,
    categorias,
    faixas: FAIXAS_RECOMPENSA.map(faixa => ({
      ...faixa,
      bloqueada: !cliente || saldo < faixa.pontos,
    })),
    quantidadeNoCarrinho: carrinho.quantidadeTotal,
    valorTotalCarrinho: carrinho.valorTotal,
    irParaCardapio: () => navigate('/totem/cardapio'),
    irParaCarrinho: () => navigate('/totem/carrinho'),
    irParaIdentificacao: () => navigate('/totem/identificacao'),
    irParaConta: () => navigate(cliente ? '/totem/conta' : '/totem/identificacao'),
  };
}
