import { useState, useEffect, useRef } from 'react'
import './style.css'
import Trash from '../../assets/icone-lixo.svg'
import api from '../../services/api'

function Home() {
  const [users, setUser] = useState([]);


  const inputName = useRef();
  const inputAge = useRef();
  const inputEmail = useRef();

  async function getUsers(){

    let usersFromApi = await api.get('/usuarios');
    
    setUser(usersFromApi.data)
  }

  async function createUsers(){

    await api.post('/usuarios', {
      name: inputName.current.value,
      age: inputAge.current.value,
      email: inputEmail.current.value
    })
    getUsers()
  }

async function deleteUser(id) {
    await api.delete(`/usuarios/${id}`);

    getUsers()
}

  useEffect(() => {
    getUsers()
  }, [])

  return (
    <>
      <div className='container'>
        <form>
          <h1>Cadastro de Usuários</h1>
          <input placeholder="Nome" name='nome' type='text' ref={inputName}/>
          <input placeholder="Idade" name='idade' type='number' ref={inputAge}/>
          <input placeholder="E-mail" name='email' type='email' ref={inputEmail}/>
          <button type='button' onClick={createUsers}>Cadastrar</button>
        </form>

        {users.map(user => (
          <div key={user.id} className="card">
            <div>
              <p>Nome: <span>{user.name}</span></p>
              <p>Idade: <span>{user.age}</span></p>
              <p>E-mail: <span>{user.email}</span></p>
            </div>
            <button onClick={() => deleteUser(user.id)}>
              <img src={Trash} />
            </button>
          </div>
        ))}

      </div>


    </>
  )
}

export default Home
