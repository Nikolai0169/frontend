/**
 * ============================================
 * HOME PAGE
 * ============================================
 * Página principal del sitio
 */

import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import catalogoService from '../services/catalogoService';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { useAuth } from '../context/AuthContext';

const HomePage = () => {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const { isAuthenticated, isAdmin, isAuxiliar } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    // Eliminar redirección automática - permite que admins vean la página de inicio si quieren
    loadProductosDestacados();
  }, []);

  const loadProductosDestacados = async () => {
    try {
      const response = await catalogoService.getProductosDestacados();
      setProductos(response.data.productos.slice(0, 4)); // Solo 4 productos
    } catch (error) {
      console.error('Error al cargar productos:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Hero Section */}
      <div className="bg-primary text-white py-5">
        <Container>
          <Row className="align-items-center">
            <Col md={6}>
              <h1 className="display-4 fw-bold mb-4">
                Bienvenido a E-Commerce
              </h1>
              <p className="lead mb-4">
                Encuentra los mejores productos al mejor precio. Compra de forma segura y recibe en tu hogar.
              </p>
              <Link to="/catalogo" className="btn btn-light btn-lg me-3">
                <i className="bi bi-grid me-2"></i>
                Ver Catálogo
              </Link>
              {!isAuthenticated && (
                <Link to="/register" className="btn btn-outline-light btn-lg">
                  <i className="bi bi-person-plus me-2"></i>
                  Registrarse
                </Link>
              )}
            </Col>
            <Col md={6} className="text-center">
              <i className="bi bi-shop display-1" style={{ fontSize: '10rem' }}></i>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Features Section */}
      <Container className="py-5">
        <Row className="g-4 mb-5">
          <Col md={4}>
            <Card className="text-center h-100 border-0 shadow-sm">
              <Card.Body>
                <i className="bi bi-truck display-4 text-primary mb-3"></i>
                <h5>Envío Rápido</h5>
                <p className="text-muted">
                  Recibe tus productos en la puerta de tu casa en tiempo récord
                </p>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="text-center h-100 border-0 shadow-sm">
              <Card.Body>
                <i className="bi bi-shield-check display-4 text-success mb-3"></i>
                <h5>Compra Segura</h5>
                <p className="text-muted">
                  Tus datos están protegidos con la mejor tecnología
                </p>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="text-center h-100 border-0 shadow-sm">
              <Card.Body>
                <i className="bi bi-headset display-4 text-info mb-3"></i>
                <h5>Atención 24/7</h5>
                <p className="text-muted">
                  Estamos disponibles para ayudarte en todo momento
                </p>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Productos Destacados */}
        <div className="mb-5">
          <h2 className="text-center mb-4">Productos Destacados</h2>
          {loading ? (
            <LoadingSpinner />
          ) : (
            <Row className="g-4">
              {productos.length > 0 ? (
                productos.map((producto) => (
                  <Col key={producto.id} md={6} lg={3}>
                    <ProductCard producto={producto} showActions={false} />
                  </Col>
                ))
              ) : (
                <Col>
                  <p className="text-center text-muted">No hay productos disponibles</p>
                </Col>
              )}
            </Row>
          )}
          
          <div className="text-center mt-4">
            <Link to="/catalogo" className="btn btn-primary btn-lg">
              Ver Todos los Productos
              <i className="bi bi-arrow-right ms-2"></i>
            </Link>
          </div>
        </div>

        {/* CTA Section */}
        {!isAuthenticated && (
          <Card className="bg-light">
            <Card.Body className="text-center py-5">
              <h3 className="mb-3">¿Listo para comenzar?</h3>
              <p className="text-muted mb-4">
                Crea tu cuenta gratis y empieza a comprar hoy mismo
              </p>
              <Link to="/register" className="btn btn-primary btn-lg">
                <i className="bi bi-person-plus me-2"></i>
                Crear Cuenta Gratis
              </Link>
            </Card.Body>
          </Card>
        )}
      </Container>
    </>
  );
};

export default HomePage;
