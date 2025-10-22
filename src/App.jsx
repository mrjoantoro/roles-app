import AppNavbar from './components/AppNavbar.jsx';

export default function App({ children }) {
  return (
    <div className="d-flex flex-column min-vh-100">
      <AppNavbar />
      <main className="container my-4 flex-fill">{children}</main>
      <footer className="border-top text-secondary py-3">
        <div className="container">© 2025 RolesApp</div>
      </footer>
    </div>
  );
}
