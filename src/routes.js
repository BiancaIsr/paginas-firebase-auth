// src/routes.js
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

// Importando as páginas
import Cadastro from './pages/pag_cadastro'; 
import Login from './pages/pag_login';
import Principal from './pages/pag_principal';

function Rotas() {
  return (
    <BrowserRouter>
      {/* O menu de navegação que criamos */}
      <nav style={{ padding: '10px', background: '#eee', marginBottom: '20px' }}>
        <Link to="/" style={{ marginRight: '15px', textDecoration: 'none', color: 'blue' }}>Fazer Login</Link>
        <Link to="/cadastro" style={{ textDecoration: 'none', color: 'blue' }}>Criar Conta</Link>
      </nav>

      {/* As rotas separadinhas */}
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/cadastro" element={<Cadastro />} />
        <Route path="/principal" element={<Principal />} /> 
      </Routes>
    </BrowserRouter>
  );
}

export default Rotas;