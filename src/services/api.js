import axios from 'axios'

const api = axios.create({
        // Define a URL base para todas as requisições feitas com esta instância.
        // Isso significa que, ao fazer uma chamada como api.get('/usuarios'),
        // o Axios automaticamente a transforma em uma requisição para 'http://localhost:3000/usuarios'.
        baseURL: 'http://localhost:3000'
})
// Exporta a instância configurada do Axios para que ela possa ser importada e usada
// em qualquer outro arquivo do seu frontend (como no componente Home.jsx).
export default api