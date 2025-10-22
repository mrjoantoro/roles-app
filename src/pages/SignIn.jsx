import { useState } from 'react';
import { Button, Form, Card } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext.jsx';

export default function SignIn() {
  const [name, setName] = useState('');
  const [role, setRole] = useState('user');
  const { login } = useAuth();
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    login({ name: name || 'Invitado', role });
    navigate('/', { replace: true });
  };

  return (
    <div className="container py-5">
      <Card className="bg-dark border-secondary mx-auto" style={{maxWidth: 420}}>
        <Card.Body>
          <Card.Title className="mb-3">Ingresar</Card.Title>
          <Form onSubmit={submit} className="vstack gap-3">
            <Form.Group>
              <Form.Label>Nombre</Form.Label>
              <Form.Control value={name} onChange={e=>setName(e.target.value)} placeholder="Tu nombre" />
            </Form.Group>
            <Form.Group>
              <Form.Label>Rol</Form.Label>
              <Form.Select value={role} onChange={e=>setRole(e.target.value)}>
                <option value="user">Usuario</option>
                <option value="admin">Administrador</option>
              </Form.Select>
            </Form.Group>
            <Button type="submit" variant="light">Entrar</Button>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
}
