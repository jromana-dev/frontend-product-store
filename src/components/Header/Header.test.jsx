import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Header from './Header';

// Mock de react-router-dom
vi.mock('react-router-dom', () => ({
  Link: ({ to, children }) => <a href={to}>{children}</a>,
  useLocation: () => ({ pathname: '/' }),
}));

// Mock del contexto con valor por defecto
vi.mock('../../context/CartContext', () => ({
  CartContext: {
    Provider: ({ children }) => children,
    Consumer: ({ children }) => children({ cartCount: 0 }),
  },
}));

// Mock del hook useContext para retornar un valor válido
vi.mock('react', async () => {
  const actual = await vi.importActual('react');
  return {
    ...actual,
    useContext: vi.fn(() => ({
      cartCount: 0,
      toggleMiniCart: () => {},
      showMiniCart: false,
    })),
  };
});

// Mock del MiniCart
vi.mock('../MiniCart/MiniCart', () => ({
  default: () => <div>MiniCart</div>,
}));

describe('Header Component', () => {
  it('debería renderizar el logo con "Product Store"', () => {
    render(<Header />);
    expect(screen.getByText('Product Store')).toBeInTheDocument();
  });

  it('debería renderizar el elemento breadcrumb', () => {
    render(<Header />);
    const breadcrumbs = screen.getAllByText('Productos');
    expect(breadcrumbs.length).toBeGreaterThan(0);
  });

  it('debería mostrar "Productos" en el breadcrumb cuando no estamos en detalle', () => {
    render(<Header />);
    expect(screen.getByText('Productos')).toBeInTheDocument();
  });

  it('debería renderizar el botón del carrito', () => {
    render(<Header />);
    const cartButton = screen.getByRole('button');
    expect(cartButton).toBeInTheDocument();
  });
});
