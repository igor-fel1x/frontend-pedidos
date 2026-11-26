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
