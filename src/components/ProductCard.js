/**
 * ============================================
 * PRODUCT CARD COMPONENT
 * ============================================
 * Tarjeta de producto para mostrar en catálogo
 */

import React, { memo, useCallback } from 'react';
import { Card, Button, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { formatCurrency, getImageUrl } from '../utils/helpers';

const ProductCard = memo(({ producto, onAddToCart, showActions = true }) => {
  const handleAddToCart = useCallback((e) => {
    e.preventDefault();
    if (onAddToCart) {
      onAddToCart(producto);
    }
  }, [producto, onAddToCart]);

  return (
    <Card className="h-100 shadow-sm">
      <Link to={`/producto/${producto.id}`} className="text-decoration-none">
        <Card.Img
          variant="top"
          src={getImageUrl(producto.imagen)}
          alt={producto.nombre}
          style={{ height: '200px', objectFit: 'cover' }}
        />
      </Link>
      
      <Card.Body className="d-flex flex-column">
        <Link to={`/producto/${producto.id}`} className="text-decoration-none text-dark">
          <Card.Title className="h6">{producto.nombre}</Card.Title>
        </Link>
        
        <Card.Text className="text-muted small flex-grow-1">
          {producto.descripcion?.substring(0, 80)}
          {producto.descripcion?.length > 80 && '...'}
        </Card.Text>
        
        <div className="d-flex justify-content-between align-items-center mb-2">
          <h5 className="text-primary mb-0">
            {formatCurrency(producto.precio)}
          </h5>
          {producto.stock > 0 ? (
            <Badge bg="success">Stock: {producto.stock}</Badge>
          ) : (
            <Badge bg="danger">Sin stock</Badge>
          )}
        </div>
        
        {showActions && producto.stock > 0 && (
          <Button
            variant="primary"
            className="w-100"
            onClick={handleAddToCart}
          >
            <i className="bi bi-cart-plus me-2"></i>
            Agregar al carrito
          </Button>
        )}
        
        {showActions && producto.stock === 0 && (
          <Button variant="secondary" className="w-100" disabled>
            No disponible
          </Button>
        )}
      </Card.Body>
    </Card>
  );
});

ProductCard.displayName = 'ProductCard';

export default ProductCard;
