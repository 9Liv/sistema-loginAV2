export function Admin() {
    const user = localStorage.getItem('user');
    return (
        <div>
            <h1>Bem-vindo, {user}!</h1>
            <p>Você acessou a área restrita do sistema_dev.</p>
            <button onClick={() => { localStorage.clear(); window.location.href = '/'; }}>Sair</button>
        </div>
    );
}