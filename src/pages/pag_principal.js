import { useState, useEffect } from 'react';
import { auth, db } from '../firebase';
import { doc, getDoc } from 'firebase/firestore';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';

export default function Principal() {
  const [dadosUsuario, setDadosUsuario] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          const docRef = doc(db, "usuarios", user.uid);
          const docSnap = await getDoc(docRef);

          if (docSnap.exists()) {
            // 1. Juntamos os dados do banco com o e-mail da autenticação!
            setDadosUsuario({
              ...docSnap.data(),
              email: user.email 
            });
          }
        } catch (error) {
          console.error("Erro ao buscar dados:", error);
        }
      } else {
        navigate('/');
      }
      setCarregando(false);
    });

    return () => unsubscribe();
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/');
    } catch (error) {
      alert("Erro ao sair da conta!");
    }
  };

  if (carregando) {
    return (
      <div className="login-wrapper">
        <div className="login-container">
          <h2>Carregando seus dados...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="login-wrapper">
      <div className="login-container">
        <h2>Página Principal</h2>
        <p>Login realizado com sucesso! 🎉</p>
        
        {dadosUsuario ? (
          <div className="dados-usuario">
            <p><strong>Nome:</strong> {dadosUsuario.nome}</p>
            <p><strong>Sobrenome:</strong> {dadosUsuario.sobrenome}</p>
            <p><strong>Data de Nascimento:</strong> {dadosUsuario.dataNascimento}</p>
            
            {/* 2. Aqui nós exibimos o e-mail na tela */}
            <p><strong>E-mail:</strong> {dadosUsuario.email}</p> 
          </div>
        ) : (
          <p>Não foi possível carregar as informações do usuário.</p>
        )}

        <button className="login-button login-button-danger" onClick={handleLogout}>
          Sair da Conta
        </button>
      </div>
    </div>
  );
}