import { useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'
import { AuthContext } from '../contexts/AuthContext'

const Register = () => {
	const [name, setName] = useState('')
	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')
	const { login } = useContext(AuthContext)
	const navigate = useNavigate()

	const handleSubmit = async (e) => {
		e.preventDefault()
		try {
			const res = await api.post('/auth/register', { name, email, password })
			login(res.data.token, res.data.user)
			navigate(
				res.data.user.role === 'admin' ? '/admin/dashboard' : '/dtp/mine'
			)
		} catch (err) {
			console.error('Register error:', err.response?.data?.msg || err.message)
			alert(err.response?.data?.msg || 'Registration failed')
		}
	}

	return (
		<div className='form-container'>
			<h2>Register</h2>
			<form
				onSubmit={handleSubmit}
				style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}
			>
				<div>
					<label
						htmlFor='name'
						style={{ display: 'block', marginBottom: '0.3rem' }}
					>
						Name
					</label>
					<input
						type='text'
						id='name'
						className='form-input'
						value={name}
						onChange={(e) => setName(e.target.value)}
						placeholder='Enter your name'
						required
					/>
				</div>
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
					Register
				</button>
			</form>
		</div>
	)
}

export default Register
