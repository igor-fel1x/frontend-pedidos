export const TAMANHO_CPF = 11;
export const TAMANHO_TELEFONE = 11;

export function somenteDigitos(texto) {
  return (texto ?? '').replace(/\D/g, '');
}

export function cpfValido(cpf) {
  const digitos = somenteDigitos(cpf);
  if (digitos.length !== TAMANHO_CPF || /^(\d)\1{10}$/.test(digitos)) return false;

  const digitoVerificador = quantidade => {
    const soma = [...digitos.slice(0, quantidade)].reduce(
      (total, digito, indice) => total + Number(digito) * (quantidade + 1 - indice),
      0
    );
    const resto = (soma * 10) % 11;
    return resto === 10 ? 0 : resto;
  };

  return digitoVerificador(9) === Number(digitos[9]) && digitoVerificador(10) === Number(digitos[10]);
}

function aplicarMascara(digitos, mascara) {
  let posicao = 0;
  return mascara.replace(/_/g, () => digitos[posicao++] ?? '_');
}

export function mascararCpf(cpf) {
  return aplicarMascara(somenteDigitos(cpf), '___.___.___-__');
}

export function formatarCpf(cpf) {
  const digitos = somenteDigitos(cpf);
  if (!digitos) return '';
  return mascararCpf(digitos).replace(/[_.-]+$/, '').replace(/_/g, '');
}

export function formatarTelefone(telefone) {
  const digitos = somenteDigitos(telefone);
  if (!digitos) return '';
  return aplicarMascara(digitos, '(__) _____-____').replace(/[_\s()-]+$/, '').replace(/_/g, '');
}

export function primeiroNome(nome) {
  return (nome ?? '').trim().split(/\s+/)[0] ?? '';
}
