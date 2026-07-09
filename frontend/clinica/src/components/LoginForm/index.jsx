import React, { useEffect, useState } from 'react'

import { toast } from 'react-toastify'

import { useNavigate } from 'react-router'

// Antes: import axios from 'axios'
// Agora usamos a instância central "api", que já manda o token automaticamente
// (não que o login precise de token, mas é bom manter o padrão em todo lugar).
import api from '../../services/api'

// Contexto
import { useAuth } from '../../contexts/AuthContext'

// Modal
import Modal from '../Modal'
import RegisterUser from '../RegisterUser'

const LoginForm = () => {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const navigate = useNavigate()

    const { login, user } = useAuth()

    // controle do modal
    const [isModalOpen, setIsModalOpen] = useState(false)

    // autenticação do usuário (verificação)
    useEffect(() => {
        if (user) {
            navigate('/dashboard')
        }
    }, [user, navigate])

    // validação de login
    const handleLogin = async (e) => {
        e.preventDefault()

        try {
            // O backend real (AuthController.logar / routes/auth.ts) espera
            // um POST em /login com o corpo { email, senha }.
            // Repare que o campo se chama "senha" (em português), não "password" -
            // é assim que o AuthService e o Prisma (model Usuario) esperam receber.
            const response = await api.post('/login', {
                email,
                senha: password
            })

            console.log("response", response)

            // Se deu certo, o backend responde com:
            // { message, accessToken, refreshToken }
            // Guardamos os dois tokens através do AuthContext.
            login({
                accessToken: response.data.accessToken,
                refreshToken: response.data.refreshToken
            })

            toast.success('Login realizado com sucesso!', {
                autoClose: 2000
            })

            navigate('/dashboard')

        } catch (error) {
            console.error('Erro ao verificar usuário', error)

            // Quando as credenciais estão erradas, o backend lança um erro
            // ("Credenciais inválidas") que o AuthController devolve com status 404
            // no formato { error: "Credenciais inválidas" }.
            // Se o servidor estiver fora do ar, error.response nem existe -
            // por isso o "?." e o texto genérico de fallback.
            const mensagem = error.response?.data?.error || 'Erro ao conectar com o servidor'

            toast.error(mensagem, {
                autoClose: 3000
            })
        }
    }

    return (
        <div className='max-w-md mx-auto mt-10 bg-white p-8 rounded-xl shadow-lg'>
            <h2 className='text-2xl font-bold text-center mb-6'>Login</h2>

            <form onSubmit={handleLogin} className='space-y-4'>
                <fieldset>
                    <label htmlFor='email' className='block text-sm font-medium mb-1'>Email</label>
                    <input
                        type='email'
                        id='email'
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className='w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
                    />
                </fieldset>

                <fieldset>
                    <label htmlFor='password' className='block text-sm font-medium mb-1'>Senha:</label>
                    <input
                        type='password'
                        id='password'
                        minLength={8}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className='w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
                    />
                </fieldset>

                <button
                    type='submit'
                    className='w-full bg-cyan-700 text-white p-2 rounded-lg hover:bg-cyan-800 transition-colors'>
                    Entrar
                </button>

            </form>

            <div className='flex justify-between mt-4 text-sm'>
                <button onClick={() => toast.info('Funcionalidade em desenvolvimento')} className='text-blue-600 hover:underline cursor-pointer'>
                    Esqueceu sua senha?
                </button>

                <button onClick={() => setIsModalOpen(true)} className='text-blue-600 hover:underline cursor-pointer'>
                    Criar Conta
                </button>
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
                <RegisterUser onSuccess={() => setIsModalOpen(false)} />
            </Modal>

        </div>
    )
}

export default LoginForm