import { createBrowserRouter, Navigate } from 'react-router-dom';
import { TotemLayout } from './TotemLayout.jsx';
import { TelaInicialPage } from '../view/pages/TelaInicialPage/TelaInicialPage.jsx';
import { IdentificacaoPage } from '../view/pages/IdentificacaoPage/IdentificacaoPage.jsx';
import { CadastroClientePage } from '../view/pages/CadastroClientePage/CadastroClientePage.jsx';
import { OndeComerPage } from '../view/pages/OndeComerPage/OndeComerPage.jsx';
import { CardapioPage } from '../view/pages/CardapioPage/CardapioPage.jsx';
import { TrocaPontosPage } from '../view/pages/TrocaPontosPage/TrocaPontosPage.jsx';
import { MinhaContaPage } from '../view/pages/MinhaContaPage/MinhaContaPage.jsx';
import { CarrinhoPage } from '../view/pages/CarrinhoPage/CarrinhoPage.jsx';
import { FormaPagamentoPage } from '../view/pages/FormaPagamentoPage/FormaPagamentoPage.jsx';
import { MaquininhaPage } from '../view/pages/MaquininhaPage/MaquininhaPage.jsx';
import { PedidoConfirmadoPage } from '../view/pages/PedidoConfirmadoPage/PedidoConfirmadoPage.jsx';

export const router = createBrowserRouter([
  { path: '/', element: <Navigate to="/totem/inicio" replace /> },
  {
    path: '/totem',
    element: <TotemLayout />,
    children: [
      { index: true, element: <Navigate to="/totem/inicio" replace /> },
      { path: 'inicio', element: <TelaInicialPage /> },
      { path: 'identificacao', element: <IdentificacaoPage /> },
      { path: 'cadastro', element: <CadastroClientePage /> },
      { path: 'onde-comer', element: <OndeComerPage /> },
      { path: 'cardapio', element: <CardapioPage /> },
      { path: 'recompensas', element: <TrocaPontosPage /> },
      { path: 'conta', element: <MinhaContaPage /> },
      { path: 'carrinho', element: <CarrinhoPage /> },
      { path: 'pagamento', element: <FormaPagamentoPage /> },
      { path: 'maquininha', element: <MaquininhaPage /> },
      { path: 'confirmado', element: <PedidoConfirmadoPage /> },
      { path: '*', element: <Navigate to="/totem/inicio" replace /> },
    ],
  },
]);
