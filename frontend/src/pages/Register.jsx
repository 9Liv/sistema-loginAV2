import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export function Register() {
    const [login, setLogin] = useState('');
    const [senha, setSenha] = useState('');
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:3000/register', { login, senha });
            alert("Usuário cadastrado com sucesso!");
            navigate('/');
        } catch (error) {
            
            alert(error.response?.data?.error || "Erro ao cadastrar");
        }
    };

   return (
    <>
        <h2>Criar Conta</h2>
        <form onSubmit={handleRegister}>
            <input 
                placeholder="Login" 
                onChange={e => setLogin(e.target.value)} 
                required 
            />
            <input 
                type="password" 
                placeholder="Senha" 
                onChange={e => setSenha(e.target.value)} 
                required 
            />
            <button type="submit">Cadastrar</button>
        </form>
        
        <button 
  className="secondary-btn btn-center" 
  onClick={() => navigate('/')}
>
  Já tenho conta
</button>
    </>
);
}