import React from 'react';
import { Card, Button } from 'react-bootstrap';

export default function ProductCard({ item, onAdd }) {
  return (
    <Card style={{ width: '18rem' }}>
      <Card.Body>
        <Card.Title>{item.nombre}</Card.Title>
        <Card.Text>{item.precio ? `Precio: $${item.precio}` : item.categoria}</Card.Text>
        <Button onClick={() => onAdd(item)} aria-label="agregar">Agregar</Button>
      </Card.Body>
    </Card>
  );
}
