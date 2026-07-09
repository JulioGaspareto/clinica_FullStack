import React, { useState } from 'react'
import { toast } from 'react-toastify'

// Antes: import axios from 'axios'
import api from '../../services/api'

// onSuccess é opcional: o LoginForm passa uma função pra fechar o modal
// assim que o cadastro der certo, mas o componente continua funcionando
// mesmo se for usado sem essa prop.
const RegisterUser = ({ onSuccess }) => {

    // estados de controle dos campos
    const [nome, setNome] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')

    // funções que alteram o valor dos estados
    const handleNomeChange = (e) => setNome(e.target.value)
    const handleEmailChange = (e) => setEmail(e.target.value)
    const handlePasswordChange = (e) => setPassword(e.target.value)
    const handleConfirmPasswordChange = (e) => setConfirmPassword(e.target.value)

    // estados (match password e validação do botão de salvar)
    const [isPasswordMatch, setIsPasswordMatch] = useState(true)

    const [isSaving, setIsSaving] = useState(false)

    // validação do match
    const isPasswordValid = () => password.length >= 8 && password === confirmPassword

    const resetForm = () => {
        setNome('')
        setEmail('')
        setPassword('')
        setConfirmPassword('')
        setIsPasswordMatch(true)
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!isPasswordValid()) {
            setIsPasswordMatch(false)
            return
        }

        setIsSaving(true)

        try {
            // O backend real (AuthController.cadastrar / routes/auth.ts) espera
            // POST em /cadastro, com o corpo { email, senha, nome }.
            // "nome" é opcional pro backend (o AuthService aceita null),
            // mas já mandamos certo aqui pra aproveitar o campo do model Usuario.
            await api.post('/cadastro', {
                email,
                senha: password,
                nome: nome || undefined
            })

            setIsSaving(false)
            resetForm()
            toast.success('Usuário Criado com Sucesso!', {
                autoClose: 2000,
                hideProgressBar: true
            })

            onSuccess?.()
        } catch (error) {
            console.error('Erro ao criar usuário', error)

            const mensagem = error.response?.data?.error || 'Erro ao criar o usuário!'
            toast.error(mensagem, {
                autoClose: 2000,
                hideProgressBar: true
            })
            setIsSaving(false)
        }
    }

    return (
        <div className='w-full max-w-md p-6 bg-white rounded-xl'>
            <h2 className='text-2xl font-bold mb-6 text-center'>Criar Usuário</h2>
            <form onSubmit={handleSubmit}>
                <fieldset>
                    <label htmlFor='nome' className='block text-sm font-medium mb-1'>Nome:</label>
                    <input
                        type='text'
                        id='nome'
                        value={nome}
                        onChange={handleNomeChange}
                        className='w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
                    />
                </fieldset>

                <fieldset>
                    <label htmlFor='email' className='block text-sm font-medium mb-1'>Email:</label>
                    <input
                        type='email'
                        id='email'
                        value={email}
                        onChange={handleEmailChange}
                        required
                        className='w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
                    />
                </fieldset>

                <fieldset>
                    <label htmlFor='password' className='block text-sm font-medium mb-1'>Senha:</label>
                    <input
                        type='password'
                        id='password'
                        value={password}
                        onChange={handlePasswordChange}
                        required
                        minLength={8}
                        className='w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
                    />
                </fieldset>

                <fieldset>
                    <label htmlFor='confirmPassword' className='block text-sm font-medium mb-1'>Confirmar Senha:</label>
                    <input
                        type='password'
                        id='confirmPassword'
                        value={confirmPassword}
                        onChange={handleConfirmPasswordChange}
                        required
                        minLength={8}
                        className='w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
                    />

                    {!isPasswordMatch && (
                        <p className='text-red-500 text-sm mt-1'>As senhas não correspondem</p>
                    )}
                </fieldset>

                <div>
                    <button
                        type='submit'
                        disabled={isSaving}
                        className={`w-full p-2 rounded-lg text-white mt-4 ${isSaving ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 cursor-pointer'
                            } transition-colors`}
                    >
                        {isSaving ? "Salvando ..." : "Criar Usuário"}
                    </button>
                </div>

            </form>
        </div>
    )
}

export default RegisterUser