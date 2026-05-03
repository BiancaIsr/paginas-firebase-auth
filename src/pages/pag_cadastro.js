import { useState } from 'react';
import { auth, db } from '../firebase'; 
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';

export default function Cadastro() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [nome, setNome] = useState('');
  const [sobrenome, setSobrenome] = useState('');
  const [dataNascimento, setDataNascimento] = useState('');
  
  const navigate = useNavigate();

  const handleCadastro = async (e) => {
    e.preventDefault();
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, senha);
      const user = userCredential.user;

      await setDoc(doc(db, "usuarios", user.uid), {
        uid: user.uid,
        nome: nome,
        sobrenome: sobrenome,
        dataNascimento: dataNascimento
      });

      alert("Cadastro salvo no Firebase com sucesso!");
      navigate('/');
    } catch (error) {
      alert("Erro ao cadastrar: " + error.message);
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-container">
        <h2>Cadastro de Usuário</h2>
        <form onSubmit={handleCadastro} className="login-form">
          <input className="login-input" type="text" placeholder="Nome" required value={nome} onChange={(e) => setNome(e.target.value)} />
          <input className="login-input" type="text" placeholder="Sobrenome" required value={sobrenome} onChange={(e) => setSobrenome(e.target.value)} />
          <input className="login-input" type="date" required value={dataNascimento} onChange={(e) => setDataNascimento(e.target.value)} />
          <input className="login-input" type="email" placeholder="E-mail" required value={email} onChange={(e) => setEmail(e.target.value)} />
          <input className="login-input" type="password" placeholder="Senha" required value={senha} onChange={(e) => setSenha(e.target.value)} />
          
          <button className="login-button" type="submit">Cadastrar</button>
          
          {/* Botão secundário para voltar ao login */}
          <button className="login-button login-button-secondary" type="button" onClick={() => navigate('/')}>
            Já tenho uma conta (Entrar)
          </button>
        </form>
      </div>
    </div>
  );
}