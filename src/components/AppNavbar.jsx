import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext.jsx';

export default function AppNavbar() {
  const { user, isAdmin, isUser, logout } = useAuth();

  return (
    <Navbar expand="lg" bg="dark" data-bs-theme="dark">
      <Container>
        <Navbar.Brand as={Link} to="/">🔐 RolesApp</Navbar.Brand>
        <Navbar.Toggle />
        <Navbar.Collapse>
          <Nav className="me-auto">
            {/* Rutas visibles para TODOS los logueados */}
            {isUser && <Nav.Link as={Link} to="/">Dashboard</Nav.Link>}
            {isUser && <Nav.Link as={Link} to="/user">Área Usuario</Nav.Link>}

            {/* Solo ADMIN */}
            {isAdmin && <Nav.Link as={Link} to="/admin">Panel Admin</Nav.Link>}
          </Nav>

          <Nav className="ms-auto">
            {!user ? (
              <Nav.Link as={Link} to="/signin">Ingresar</Nav.Link>
            ) : (
              <>
                <Navbar.Text className="me-3">Hola, {user.name} · {user.role}</Navbar.Text>
                <Button size="sm" variant="outline-light" onClick={logout}>Salir</Button>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
