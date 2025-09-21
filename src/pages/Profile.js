import { useState, useContext } from 'react'
import { AuthContext } from '../contexts/AuthContext'
import api from '../services/api'

const Profile = () => {
	const { user } = useContext(AuthContext)
	const [name, setName] = useState(user?.name || '')
	const [email, setEmail] = useState(user?.email || '')

	const handleSubmit = async (e) => {
		e.preventDefault()
		try {
			await api.put('/profile', { name, email })
			alert('Profile updated successfully')
		} catch (err) {
			console.error(
				'Profile update error:',
				err.response?.data?.msg || err.message
			)
			alert(err.response?.data?.msg || 'Failed to update profile')
		}
	}

	if (!user) return <p style={{ color: '#ff6b74' }}>Error: User not found</p>

	return (
		<div className='form-container'>
			<h2>Profile</h2>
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
				<button type='submit' className='btn-gradient'>
					Update Profile
				</button>
			</form>
		</div>
	)
}

export default Profile
