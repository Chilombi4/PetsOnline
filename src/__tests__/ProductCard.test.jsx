import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

// 👇 esta es la línea que mencionas
import ProductCard from '../components/ProductCard';

describe('ProductCard', () => {
  const item = { id: 1, nombre: 'Entidad A', precio: 123, categoria: 'X' };

  test('muestra el nombre del producto', () => {
    render(<ProductCard item={item} onAdd={() => {}} />);
    expect(screen.getByText(/Entidad A/i)).toBeInTheDocument();
  });

  test('muestra el precio o atributo clave', () => {
    render(<ProductCard item={item} onAdd={() => {}} />);
    expect(screen.getByText(/Precio: \$123/i)).toBeInTheDocument();
  });

  test('click en Agregar llama a onAdd una vez', async () => {
    const onAdd = jest.fn();
    render(<ProductCard item={item} onAdd={onAdd} />);
    await userEvent.click(screen.getByRole('button', { name: /agregar/i }));
    expect(onAdd).toHaveBeenCalledTimes(1);
    expect(onAdd).toHaveBeenCalledWith(item);
  });
});
