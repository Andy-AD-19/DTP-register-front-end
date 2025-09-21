import { useContext } from 'react'
import { Navigate } from 'react-router-dom'
import { AuthContext } from '../contexts/AuthContext'

const PrivateRoute = ({ children, roles = ['user', 'admin'] }) => {
	const { token, role } = useContext(AuthContext)

	if (!token) return <Navigate to='/login' />
	if (!roles.includes(role)) return <Navigate to='/' />

	return children
}

export default PrivateRoute
