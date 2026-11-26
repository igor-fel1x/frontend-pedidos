import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ehSemConexao, MENSAGEM_SEM_CONEXAO } from '../model/api/httpClient.js';
import {
  cpfValido,
  formatarCpf,
  formatarTelefone,
  somenteDigitos,
  TAMANHO_CPF,
  TAMANHO_TELEFONE,
} from '../model/entities/cliente.js';
import { cadastrar } from '../model/services/clienteService.js';
import { useCheckout } from './contexts/CheckoutContext.jsx';

const TAMANHO_NOME = 100;
const CAMPOS_NUMERICOS = ['cpf', 'telefone'];

const ERROS_DA_API = {
  USUARIO_CPF_EXISTENTE: { campo: 'cpf', mensagem: 'Este CPF já está cadastrado. Volte e entre com ele.' },
  USUARIO_TELEFONE_EXISTENTE: { campo: 'telefone', mensagem: 'Este WhatsApp já está cadastrado.' },
};

function normalizar(campo, valor) {
  if (campo === 'nome') return valor.replace(/\s{2,}/g, ' ').slice(0, TAMANHO_NOME);
  const limite = campo === 'cpf' ? TAMANHO_CPF : TAMANHO_TELEFONE;
  return somenteDigitos(valor).slice(0, limite);
}

function validar({ nome, cpf, telefone }) {
  const erros = {};
  if (!nome.trim()) erros.nome = 'Informe seu nome.';
  if (!cpfValido(cpf)) erros.cpf = 'CPF inválido.';
  if (telefone.length !== TAMANHO_TELEFONE) erros.telefone = 'Informe o DDD e os 9 dígitos.';
  return erros;
}

export function useCadastroClienteViewModel() {
  const navigate = useNavigate();
  const location = useLocation();
  const { identificar } = useCheckout();

  const [dados, setDados] = useState({
    nome: '',
    cpf: normalizar('cpf', location.state?.cpf ?? ''),
    telefone: '',
  });
  const [campoAtivo, setCampoAtivo] = useState('nome');
  const [modoTeclado, setModoTeclado] = useState('letras');
  const [erros, setErros] = useState({});
  const [erroGeral, setErroGeral] = useState(null);
  const [enviando, setEnviando] = useState(false);

  function alterar(campo, valor) {
    setDados(anterior => {
      const novoValor = typeof valor === 'function' ? valor(anterior[campo]) : valor;
      return { ...anterior, [campo]: normalizar(campo, novoValor) };
    });
    setErros(anterior => ({ ...anterior, [campo]: undefined }));
    setErroGeral(null);
  }

  function focar(campo) {
    setCampoAtivo(campo);
    setModoTeclado(CAMPOS_NUMERICOS.includes(campo) ? 'numeros' : 'letras');
  }

  async function confirmar() {
    if (enviando) return;
    const errosEncontrados = validar(dados);
    if (Object.keys(errosEncontrados).length > 0) {
      setErros(errosEncontrados);
      focar(Object.keys(errosEncontrados)[0]);
      return;
    }

    setEnviando(true);
    try {
      const usuario = await cadastrar(dados);
      identificar({ ...usuario, pontos: 0 });
      navigate('/totem/onde-comer');
    } catch (falha) {
      const erroDoCampo = ERROS_DA_API[falha?.codigo];
      if (erroDoCampo) {
        setErros({ [erroDoCampo.campo]: erroDoCampo.mensagem });
        focar(erroDoCampo.campo);
      } else if (ehSemConexao(falha)) {
        setErroGeral(MENSAGEM_SEM_CONEXAO);
      } else {
        setErroGeral('Não foi possível concluir o cadastro. Confira os dados e tente novamente.');
      }
      setEnviando(false);
    }
  }

  return {
    campos: {
      nome: dados.nome,
      cpf: formatarCpf(dados.cpf),
      telefone: formatarTelefone(dados.telefone),
    },
    campoAtivo,
    modoTeclado,
    erros,
    erroGeral,
    enviando,
    focar,
    alterar,
    alternarTeclado: () => setModoTeclado(modo => (modo === 'letras' ? 'numeros' : 'letras')),
    teclar: tecla =>
      alterar(campoAtivo, atual => {
        const inicioDePalavra = campoAtivo === 'nome' && (atual === '' || atual.endsWith(' '));
        return atual + (inicioDePalavra ? tecla.toUpperCase() : tecla);
      }),
    apagar: () => alterar(campoAtivo, atual => atual.slice(0, -1)),
    confirmar,
    voltar: () => navigate('/totem/identificacao'),
    pular: () => {
      identificar(null);
      navigate('/totem/onde-comer');
    },
  };
}
