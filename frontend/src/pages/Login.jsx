import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export function Login() {
    const [login, setLogin] = useState('');
    const [senha, setSenha] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:3000/login', { login, senha });
            localStorage.setItem('user', res.data.user.login);
            navigate('/admin');
        } catch (error) {
            alert(error.response?.data?.error || "Erro no login");
        }
    };

    return (
        <>
            <h2>Login</h2>
            <form onSubmit={handleLogin}>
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
                <button type="submit">Entrar</button>
            </form>
            
         
            <p>Não tem conta? 
                <button 
                    className="secondary-btn" 
                    onClick={() => navigate('/register')}
                >
                    Registre-se
                </button>
            </p>
        </>
    );
}