import { Router } from 'express' // Importa o Router do Express
import { createUser, findAllUsers, updateUser, deleteUser } from '../controllers/user.controller' // Importa os métodos do controlador
import { validate } from '../middlewares/validate.middleware' // Importa o middleware de validação
import { CreateUserDto } from '../dtos/user.dto' // Importa o DTO de usuário

const router = Router() // Cria uma instância do Router
router.post('/', validate(CreateUserDto), createUser) // Define a rota para criar um usuário
router.patch('/:id', validate(CreateUserDto), updateUser) // Define a rota para atualizar um usuário
router.get('/', findAllUsers) // Define a rota para buscar todos os usuários
router.delete('/:id', deleteUser) // Define a rota para deletar um usuário

export default router // Exporta o router