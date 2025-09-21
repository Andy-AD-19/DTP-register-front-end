import { useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'
import { AuthContext } from '../contexts/AuthContext'

const Login = () => {
	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')
	const { login } = useContext(AuthContext)
	const navigate = useNavigate()

	const handleSubmit = async (e) => {
		e.preventDefault()
		try {
			const res = await api.post('/auth/login', { email, password })
			login(res.data.token, res.data.user)
			navigate(
				res.data.user.role === 'admin' ? '/admin/dashboard' : '/dtp/mine'
			)
		} catch (err) {
			console.error('Login error:', err.response?.data?.msg || err.message)
			alert(err.response?.data?.msg || 'Login failed')
		}
	}

	return (
		<div className='form-container'>
			<h2>Login</h2>
			<form
				onSubmit={handleSubmit}
				style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}
			>
				<div>
					<label
						htmlFor='email'
						style={{ display: 'block', marginBottom: '0.3rem' }}
					>
						Email
					</label>
					<input
						type='email'
						id='email'
						className='form-input'
						value={email}
						onChange={(e) => setEmail(e.target.value)}
						placeholder='Enter your email'
						required
					/>
				</div>
				<div>
					<label
						htmlFor='password'
						style={{ display: 'block', marginBottom: '0.3rem' }}
					>
						Password
					</label>
					<input
						type='password'
						id='password'
						className='form-input'
						value={password}
						onChange={(e) => setPassword(e.target.value)}
						placeholder='Enter your password'
						required
					/>
				</div>
				<button type='submit' className='btn-gradient'>
					Login
				</button>
			</form>
		</div>
	)
}

export default Login
