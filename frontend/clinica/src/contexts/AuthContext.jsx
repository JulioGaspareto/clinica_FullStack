import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

// O accessToken do backend é um JWT (JSON Web Token).
// Um JWT tem 3 partes separadas por ponto: header.payload.assinatura
// A parte do meio (payload) é só um JSON codificado em base64url, e é ela
// que guarda os dados que o backend colocou no token (olha o "utils/jwt.ts":
// signTokenAcesso manda { email, nome, role }).
// Essa função decodifica só essa parte, SEM precisar de nenhuma lib extra,
// pra gente conseguir mostrar o nome/email do usuário sem fazer outra requisição.
function parseJwt(token) {
    try {
        const payloadBase64 = token.split('.')[1]
        // JWT usa "base64url": troca "+"/"/" por "-"/"_" e tira o "=" do final.
        // atob só entende base64 comum, então a gente desfaz essa troca antes.
        const base64 = payloadBase64.replace(/-/g, '+').replace(/_/g, '/')
        const jsonPayload = decodeURIComponent(
            atob(base64)
                .split('')
                .map((c) => '%' + c.charCodeAt(0).toString(16).padStart(2, '0'))
                .join('')
        )
        return JSON.parse(jsonPayload)
    } catch {
        return null
    }
}

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null)

    // Ao carregar a aplicação, verifica se já existe um accessToken salvo
    // do login anterior. Se existir, decodifica ele para recuperar os dados
    // do usuário (email, nome, role) e mantém o usuário logado.
    useEffect(() => {
        const accessToken = localStorage.getItem('accessToken')

        if (accessToken) {
            const payload = parseJwt(accessToken)
            if (payload) {
                setUser(payload)
            }
        }
    }, [])

    // login agora recebe os tokens que vieram do POST /login (ver AuthController.logar),
    // não mais só o email digitado no formulário.
    const login = ({ accessToken, refreshToken }) => {
        localStorage.setItem('accessToken', accessToken)
        localStorage.setItem('refreshToken', refreshToken)

        const payload = parseJwt(accessToken)
        setUser(payload)
    }

    const logout = () => {
        localStorage.removeItem('accessToken')
        localStorage.removeItem('refreshToken')
        setUser(null)
    }

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

// hook customizado para consumir o contexto
export const useAuth = () => useContext(AuthContext)