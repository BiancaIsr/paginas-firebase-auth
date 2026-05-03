import { useState } from 'react';
import { auth } from '../firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, senha);
      navigate('/principal'); 
    } catch (error) {
      alert("Erro: Este usuário não está cadastrado ou as credenciais estão incorretas.");
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-container">
        <h2>Login do Sistema</h2>
        <form onSubmit={handleLogin} className="login-form">
          <input className="login-input" type="email" placeholder="E-mail" required value={email} onChange={(e) => setEmail(e.target.value)} />
          <input className="login-input" type="password" placeholder="Senha" required value={senha} onChange={(e) => setSenha(e.target.value)} />
          
          <button className="login-button" type="submit">Acessar</button>
          
          {/* 👇 Aqui está o botão novo que leva para o cadastro 👇 */}
          <button className="login-button login-button-secondary" type="button" onClick={() => navigate('/cadastro')}>
            Não tem uma conta? (Criar Conta)
          </button>
          
        </form>
      </div>
    </div>
  );
}