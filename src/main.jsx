import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';
import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './auth/AuthContext.jsx';
import App from './App.jsx';
import AppRoutes from './routes.jsx';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AuthProvider>
      <App>
        <AppRoutes />
      </App>
    </AuthProvider>
  </BrowserRouter>
);
