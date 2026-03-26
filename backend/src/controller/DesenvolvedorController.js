
const service = require('../service/DesenvolvedorService');

class DesenvolvedorController {
    async register(req, res) {
        const { login, senha } = req.body;
        try {
            const id = await service.registrar(login, senha);
            res.status(201).json({ message: "Desenvolvedor cadastrado!", id });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    async login(req, res) {
        const { login, senha } = req.body;
        try {
            const usuario = await service.login(login, senha);
            res.status(200).json({ message: "Login realizado com sucesso!", user: { id: usuario.id, login: usuario.login } });
        } catch (error) {
            res.status(401).json({ error: error.message });
        }
    }
}

module.exports = new DesenvolvedorController();