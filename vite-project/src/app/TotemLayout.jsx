import { useEffect } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { CarrinhoProvider } from '../viewmodel/contexts/CarrinhoContext.jsx';
import { CheckoutProvider } from '../viewmodel/contexts/CheckoutContext.jsx';

const ROTA_INICIAL = '/totem/inicio';

export function TotemLayout() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // Recarregar a página apaga carrinho e cliente: o totem sempre recomeça na Tela Inicial.
  useEffect(() => {
    if (pathname !== ROTA_INICIAL) navigate(ROTA_INICIAL, { replace: true });
  }, []);

  return (
    <CarrinhoProvider>
      <CheckoutProvider>
        <Outlet />
      </CheckoutProvider>
    </CarrinhoProvider>
  );
}
