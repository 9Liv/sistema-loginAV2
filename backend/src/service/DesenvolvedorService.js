
const repository = require('../repository/DesenvolvedorRepository');
const bcrypt = require('bcryptjs');

class DesenvolvedorService {
    async registrar(login, senha) {
        
        const salt = await bcrypt.genSalt(10);
        const senhaCripto = await bcrypt.hash(senha, salt);
        
        
        return await repository.salvar({ login, senha: senhaCripto });
    }

    async login(login, senhaDigitada) {
       
        const usuario = await repository.buscarPorLogin(login);
        if (!usuario) {
            throw new Error('Usuário não encontrado');
        }

      
        const senhaValida = await bcrypt.compare(senhaDigitada, usuario.senha);
        if (!senhaValida) {
            throw new Error('Senha inválida');
        }

        return usuario;
    }
}

module.exports = new DesenvolvedorService();