import { useState, useEffect, useRef } from 'react'
import './style.css'
import Trash from '../../assets/icone-lixo.svg'
import api from '../../services/api'

// Define o componente funcional principal.
function Home() {
  // ESTADO: 'users' armazena a lista de usuários recuperada da API. 
  // 'setUser' é a função para atualizar essa lista, o que irá re-renderizar o componente.
  const [users, setUser] = useState([]);

  // REFERÊNCIAS (useRef): São usadas para acessar diretamente os valores dos campos de input 
  // (Nome, Idade, E-mail) sem precisar de um estado React para cada um.
  const inputName = useRef();
  const inputAge = useRef();
  const inputEmail = useRef();

  // FUNÇÃO: Busca todos os usuários da API (Operação GET - Read)
  async function getUsers() {
    // Faz a requisição GET para o endpoint '/usuarios' usando a instância 'api'.
    let usersFromApi = await api.get('/usuarios');
    // Atualiza o estado 'users' com a lista de usuários recebida da API.
    setUser(usersFromApi.data)
  }

  // FUNÇÃO: Cria um novo usuário (Operação POST - Create)
  async function createUsers() {
    // Faz a requisição POST para o endpoint '/usuarios'.
    // O corpo da requisição é construído com os valores atuais dos campos de input,
    // acessados através dos objetos 'ref'.
    await api.post('/usuarios', {
      name: inputName.current.value,
      age: inputAge.current.value,
      email: inputEmail.current.value
    })
    // Após a criação, chama getUsers() para recarregar a lista e mostrar o novo usuário.
    getUsers()
  }
  // FUNÇÃO: Deleta um usuário (Operação DELETE)
  async function deleteUser(id) {
    // Faz a requisição DELETE para o endpoint '/usuarios/:id', usando o ID do usuário.
    await api.delete(`/usuarios/${id}`);
    // Após a exclusão, chama getUsers() para recarregar a lista e remover o usuário deletado.
    getUsers()
  }
  // EFEITO COLATERAL (useEffect): Responsável por carregar os usuários quando o componente é montado.
  useEffect(() => {
    // Chama a função de buscar usuários.
    getUsers()
    // O array de dependências está vazio ([]), garantindo que esta função seja executada APENAS uma vez, 
    // imediatamente após a montagem inicial do componente.
  }, [])

  // RENDERIZAÇÃO: O que será exibido na tela.
  return (
    <>
      <div className='container'>
        {/* FORMULÁRIO DE CADASTRO */}
        <form>
          <h1>Cadastro de Usuários</h1>
          {/* Os inputs usam a prop 'ref' para se conectar aos objetos useRef criados acima. */}
          <input placeholder="Nome" name='nome' type='text' ref={inputName} />
          <input placeholder="Idade" name='idade' type='number' ref={inputAge} />
          <input placeholder="E-mail" name='email' type='email' ref={inputEmail} />
          {/* O botão executa a função createUsers no evento de clique.
                O type='button' evita que o formulário tente recarregar a página (comportamento padrão). */}
          <button type='button' onClick={createUsers}>Cadastrar</button>
        </form>

        {/* LISTAGEM DE USUÁRIOS */}
        {/* Mapeia o array 'users' no estado para renderizar um 'card' para cada usuário. */}
        {users.map(user => (
          <div key={user.id} className="card">
            <div>
              <p>Nome: <span>{user.name}</span></p>
              <p>Idade: <span>{user.age}</span></p>
              <p>E-mail: <span>{user.email}</span></p>
            </div>
            {/* Botão de Deletar: Chama deleteUser, passando o ID do usuário como argumento. */}
            <button onClick={() => deleteUser(user.id)}>
              <img src={Trash} />
            </button>
          </div>
        ))}

      </div>


    </>
  )
}
// Exporta o componente para que possa ser usado em outras partes da aplicação (ex: App.js).
export default Home
