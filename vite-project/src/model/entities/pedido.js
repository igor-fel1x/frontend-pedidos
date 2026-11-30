import {
  ROTULOS_MODALIDADE,
  ROTULOS_PAGAMENTO_TOTEM,
  ROTULOS_STATUS,
} from '../constants/pedidos.js';

export function rotuloStatus(codigo) {
  return ROTULOS_STATUS[codigo] ?? codigo ?? '';
}

// A API devolve a data local sem fuso (ex.: 2026-11-26T01:10:00).
export function formatarDataHora(dataHora) {
  const data = new Date(dataHora);
  if (Number.isNaN(data.getTime())) return '';
  const dia = data.toLocaleDateString('pt-BR');
  const hora = data.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  return `${dia} às ${hora}`;
}

export function formatarMoeda(valor) {
  const numero = Number(valor);
  return (Number.isFinite(numero) ? numero : 0).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export function formatarPontos(pontos) {
  return `+${pontos} pts`;
}

export function formatarItem(item) {
  return `${item.quantidade}× ${item.nome}`;
}

export function formatarItens(itens) {
  return (itens ?? []).map(formatarItem).join(', ');
}

export function rotuloPagamentoTotem(codigo) {
  return ROTULOS_PAGAMENTO_TOTEM[codigo] ?? codigo ?? '';
}

export function rotuloModalidade(codigo) {
  return ROTULOS_MODALIDADE[codigo] ?? codigo ?? '';
}
