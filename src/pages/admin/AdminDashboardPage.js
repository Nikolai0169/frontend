/**
 * ============================================
 * ADMIN DASHBOARD PAGE
 * ============================================
 * Panel principal de administración
 */

import React, { useEffect, useState, useCallback } from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

const AdminDashboardPage = () => {
  const { isAdmin, isAuxiliar } = useAuth();
  const navigate = useNavigate();
  
  const [stats, setStats] = useState({
    categorias: 0,
    subcategorias: 0,
    productos: 0,
    usuarios: 0,
    pedidos: 0,
    pedidosPendientes: 0
  });

  const loadStats = useCallback(async () => {
    try {
      // Obtener estadísticas básicas
      const [categorias, subcategorias, productos, usuarios, pedidos] = await Promise.all([
        api.get('/admin/categorias'),
        api.get('/admin/subcategorias'),
        api.get('/admin/productos'),
        api.get('/admin/usuarios'),
        api.get('/admin/pedidos')
      ]);

      // Extraer los datos de cada respuesta
      const categoriasData = categorias.data?.data?.categorias || categorias.data?.categorias || categorias.data?.data || [];
      const subcategoriasData = subcategorias.data?.data?.subcategorias || subcategorias.data?.subcategorias || subcategorias.data?.data || [];
      const productosData = productos.data?.data?.productos || productos.data?.productos || productos.data?.data || [];
      const usuariosData = usuarios.data.data?.usuarios || usuarios.data.usuarios || [];
      const pedidosData = pedidos.data.data?.pedidos || pedidos.data.pedidos || [];
      
      const pedidosPendientes = Array.isArray(pedidosData) 
        ? pedidosData.filter(p => p.estado === 'pendiente').length 
        : 0;

      setStats({
        categorias: Array.isArray(categoriasData) ? categoriasData.length : 0,
        subcategorias: Array.isArray(subcategoriasData) ? subcategoriasData.length : 0,
        productos: Array.isArray(productosData) ? productosData.length : 0,
        usuarios: usuariosData.length || 0,
        pedidos: pedidosData.length || 0,
        pedidosPendientes: pedidosPendientes
      });
    } catch (error) {
      console.error('Error al cargar estadísticas:', error);
    }
  }, []);

  // Cargar estadísticas al montar el componente
  useEffect(() => {
    loadStats();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const dashboardCards = [
    {
      title: 'Categorías',
      value: stats.categorias,
      icon: 'bi-folder',
      color: 'primary',
      link: '/admin/categorias',
      show: true
    },
    {
      title: 'Subcategorías',
      value: stats.subcategorias,
      icon: 'bi-folder2',
      color: 'info',
      link: '/admin/subcategorias',
      show: true
    },
    {
      title: 'Productos',
      value: stats.productos,
      icon: 'bi-box-seam',
      color: 'success',
      link: '/admin/productos',
      show: true
    },
    {
      title: 'Usuarios',
      value: stats.usuarios,
      icon: 'bi-people',
      color: 'warning',
      link: '/admin/usuarios',
      show: isAdmin
    },
    {
      title: 'Pedidos',
      value: stats.pedidos,
      icon: 'bi-cart-check',
      color: 'secondary',
      link: '/admin/pedidos',
      show: true
    },
    {
      title: 'Pendientes',
      value: stats.pedidosPendientes,
      icon: 'bi-clock-history',
      color: 'danger',
      link: '/admin/pedidos?estado=pendiente',
      show: true
    }
  ];

  return (
    <Container className="py-4">
      <div className="mb-4">
        <h1>
          <i className="bi bi-speedometer2 me-2"></i>
          Panel de Administración
        </h1>
        <p className="text-muted">
          Bienvenido al sistema de gestión del e-commerce
        </p>
      </div>

      <Row>
        {dashboardCards.filter(card => card.show).map((card, index) => (
          <Col key={index} lg={4} md={6} className="mb-4">
            <Card 
              className="h-100 shadow-sm hover-shadow cursor-pointer"
              onClick={() => navigate(card.link)}
              style={{ cursor: 'pointer', transition: 'all 0.3s' }}
            >
              <Card.Body>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <div>
                    <h6 className="text-muted mb-1">{card.title}</h6>
                    <h2 className={`mb-0 text-${card.color}`}>{card.value}</h2>
                  </div>
                  <div className={`bg-${card.color} bg-opacity-10 p-3 rounded`}>
                    <i className={`${card.icon} text-${card.color} fs-1`}></i>
                  </div>
                </div>
                <Button 
                  variant={`outline-${card.color}`} 
                  size="sm"
                  className="w-100"
                >
                  Ver {card.title}
                  <i className="bi bi-arrow-right ms-2"></i>
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <Row className="mt-4">
        <Col lg={6}>
          <Card className="mb-4">
            <Card.Header className="bg-white">
              <h5 className="mb-0">
                <i className="bi bi-graph-up me-2"></i>
                Accesos Rápidos
              </h5>
            </Card.Header>
            <Card.Body>
              <div className="d-grid gap-2">
                <Button 
                  variant="outline-primary" 
                  onClick={() => navigate('/admin/productos')}
                >
                  <i className="bi bi-plus-circle me-2"></i>
                  Agregar Producto
                </Button>
                <Button 
                  variant="outline-success" 
                  onClick={() => navigate('/admin/categorias')}
                >
                  <i className="bi bi-plus-circle me-2"></i>
                  Agregar Categoría
                </Button>
                <Button 
                  variant="outline-info" 
                  onClick={() => navigate('/admin/pedidos')}
                >
                  <i className="bi bi-list-check me-2"></i>
                  Gestionar Pedidos
                </Button>
                <Button 
                  variant="outline-secondary" 
                  onClick={() => navigate('/catalogo')}
                >
                  <i className="bi bi-shop me-2"></i>
                  Visitar Tienda
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={6}>
          <Card className="mb-4">
            <Card.Header className="bg-white">
              <h5 className="mb-0">
                <i className="bi bi-info-circle me-2"></i>
                Información del Sistema
              </h5>
            </Card.Header>
            <Card.Body>
              <ul className="list-unstyled mb-0">
                <li className="mb-2">
                  <i className="bi bi-check-circle text-success me-2"></i>
                  Sistema operativo correctamente
                </li>
                <li className="mb-2">
                  <i className="bi bi-database text-primary me-2"></i>
                  Base de datos conectada
                </li>
                <li className="mb-2">
                  <i className="bi bi-shield-check text-info me-2"></i>
                  Sesión de administrador activa
                </li>
                <li>
                  <i className="bi bi-clock text-secondary me-2"></i>
                  Última actualización: {new Date().toLocaleDateString('es-CO')}
                </li>
              </ul>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default AdminDashboardPage;
