import { httpClient } from '../api/httpClient.js';
import { somenteDigitos } from '../entities/cliente.js';

export async function entrarPorCpf(cpf) {
  const resposta = await httpClient.post('/usuarios/login', { cpf: somenteDigitos(cpf) });
  return resposta.data;
}

export async function cadastrar({ nome, cpf, telefone }) {
  const resposta = await httpClient.post('/usuarios', {
    nome: nome.trim(),
    cpf: somenteDigitos(cpf),
    telefone: somenteDigitos(telefone),
  });
  return resposta.data;
}

export async function consultarPontos(idUsuario) {
  const resposta = await httpClient.get(`/usuarios/${idUsuario}/pontos`);
  return resposta.data.pontosAcumulados ?? 0;
}

// Quantidade de pedidos, total gasto e saldo de pontos.
export async function buscarResumo(idUsuario) {
  const resposta = await httpClient.get(`/usuarios/${idUsuario}/resumo`);
  return resposta.data;
}

// Pedidos do cliente, dos mais recentes para os mais antigos.
export async function listarPedidos(idUsuario) {
  const resposta = await httpClient.get(`/usuarios/${idUsuario}/pedidos`);
  return resposta.data;
}
