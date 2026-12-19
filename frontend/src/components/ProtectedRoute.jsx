import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const ProtectedRoute = ({ children, adminOnly = false, farmerOnly = false }) => {
  const { user, loading } = useAuth()

  if (loading) return <div className="container" style={{ textAlign: 'center', padding: '60px' }}>Loading...</div>

  if (!user) return <Navigate to="/login" />

  if (adminOnly && user.role !== 'admin') return <Navigate to="/" />
  if (farmerOnly && user.role !== 'farmer') return <Navigate to="/" />

  return children
}

export default ProtectedRoute