import express from 'express'
import cors from 'cors';
import pkg from '@prisma/client'
const { PrismaClient } = pkg

const prisma = new PrismaClient()



const app = express();
// Middleware: Configura o Express para analisar requisições JSON. Isso permite acesso a req.body.
app.use(express.json());
app.use(cors(''));

// Rota: Criação de Usuário (POST)
// Define um endpoint que responde a requisições HTTP POST na rota '/usuarios'.
app.post('/usuarios', async (req, res) => {
// Os dados do novo usuário são extraídos do corpo da requisição (req.body).
    await prisma.user.create({
        data: {
            name: req.body.name,
            email: req.body.email,
            age: req.body.age
        }
    })
// Envia uma resposta com status 201 (Created - Criado) e o objeto que foi criado.
    res.status(201).json(req.body);
    res.status(201).json(req.body);
})

// Rota: Listagem de Usuários (GET ALL)
// Define um endpoint que responde a requisições HTTP GET na rota '/usuarios'.
app.get('/usuarios', async (req, res) => {
// Usa o cliente Prisma para buscar todos os registros na tabela 'user'.
    const users = await prisma.user.findMany()
// Envia uma resposta com status 200 (OK) e a lista de usuários encontrados.
    res.status(200).json(users)
})

// Rota: Atualização de Usuário (PUT)
// Define um endpoint que responde a requisições HTTP PUT na rota '/usuarios/:id'.
// O ':id' é um parâmetro de rota que identifica qual usuário será atualizado.
app.put('/usuarios/:id', async (req, res) => {
// Usa o cliente Prisma para atualizar um registro na tabela 'user'.
    await prisma.user.update({
        where: {
            // O registro a ser atualizado é encontrado usando o 'id' passado como parâmetro na URL.
            id: req.params.id
        },
        data: {
            // Os campos do usuário são atualizados com os novos dados recebidos no corpo da requisição (req.body).
            name: req.body.name,
            email: req.body.email,
            age: req.body.age
        }
    })
// Envia uma resposta com status 200 (OK) e os dados que foram usados para a atualização.
    res.status(200).json(req.body)
})

// Rota: Exclusão de Usuário (DELETE)
// Define um endpoint que responde a requisições HTTP DELETE na rota '/usuarios/:id'.
app.delete('/usuarios/:id', async (req, res) => {
    // Usa o cliente Prisma para deletar um registro na tabela 'user'.
    await prisma.user.delete({
        where: {
            // O registro a ser deletado é identificado pelo 'id' do parâmetro da URL.
            id: req.params.id
        }
    })
    // Envia uma resposta com status 200 (OK) e uma mensagem de confirmação.
    res.status(200).json({ message: "Usuário deletado com sucesso!" })
})
// Inicia o servidor Express para escutar conexões na porta 3000.
// Esta é a linha que faz a aplicação rodar.
app.listen(3000)