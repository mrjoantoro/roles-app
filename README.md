# RolesApp

Demo de **control de acceso basado en roles** (`admin` / `user`) en una SPA con React.

## Funcionalidades

- Contexto de autenticación con sesión persistida en `localStorage`
- Rutas protegidas (`ProtectedRoute`) y rutas por rol (`RoleRoute`)
- Vistas: Inicio de sesión, Dashboard, Área de usuario, Panel de administración y 404

## Stack

- [React 19](https://react.dev/) + [Vite](https://vite.dev/)
- [React Router 7](https://reactrouter.com/)
- [React Bootstrap](https://react-bootstrap.netlify.app/)

## Cómo ejecutarlo

```bash
npm install
npm run dev
```

> Es una demo del lado del cliente: el rol se guarda en el navegador, sin backend real de autenticación.
