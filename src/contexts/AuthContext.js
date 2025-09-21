import { createContext, useState, useEffect } from 'react'
import { jwtDecode } from 'jwt-decode'

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
	const [user, setUser] = useState(null)
	const [token, setToken] = useState(localStorage.getItem('token'))
	const [role, setRole] = useState(null)

	useEffect(() => {
		if (token) {
			try {
				const decoded = jwtDecode(token)
				setUser(decoded.id)
				setRole(decoded.role)
			} catch (err) {
				localStorage.removeItem('token')
			}
		} else {
			localStorage.removeItem('token')
		}
	}, [token])

	const login = (newToken, userData) => {
		setToken(newToken)
		setUser(userData.id)
		setRole(userData.role)
	}

	const logout = () => {
		setToken(null)
		setUser(null)
		setRole(null)
	}

	return (
		<AuthContext.Provider value={{ user, token, role, login, logout }}>
			{children}
		</AuthContext.Provider>
	)
}
