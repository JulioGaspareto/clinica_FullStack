import { Navigate } from "react-router"
import { useAuth } from "../../contexts/AuthContext"

const PrivateRoute = ({ children }) => {
    const { user, loading } = useAuth()

    if (loading) {
        return <p className="p-6 text-gray-500">Carregando...</p>
    }

    if (!user) {
        return <Navigate to="/" replace />
    }

    return children
}

export default PrivateRoute