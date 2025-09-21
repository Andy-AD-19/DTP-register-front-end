import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'

const DTPForm = () => {
	const [patientId, setPatientId] = useState('')
	const [category, setCategory] = useState('')
	const [description, setDescription] = useState('')
	const [severity, setSeverity] = useState(1)
	const navigate = useNavigate()

	const handleSubmit = async (e) => {
		e.preventDefault()
		try {
			await api.post('/dtps', { patientId, category, description, severity })
			navigate('/dtp/mine')
		} catch (err) {
			console.error(
				'DTP submission error:',
				err.response?.data?.msg || err.message
			)
			alert(err.response?.data?.msg || 'Failed to submit DTP')
		}
	}

	return (
		<div className='form-container'>
			<h2>Submit Drug Therapy Problem</h2>
			<form
				onSubmit={handleSubmit}
				style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}
			>
				<div>
					<label
						htmlFor='patientId'
						style={{ display: 'block', marginBottom: '0.3rem' }}
					>
						Patient ID (Optional)
					</label>
					<input
						type='text'
						id='patientId'
						className='form-input'
						value={patientId}
						onChange={(e) => setPatientId(e.target.value)}
						placeholder='Enter patient ID'
					/>
				</div>
				<div>
					<label
						htmlFor='category'
						style={{ display: 'block', marginBottom: '0.3rem' }}
					>
						Category
					</label>
					<input
						type='text'
						id='category'
						className='form-input'
						value={category}
						onChange={(e) => setCategory(e.target.value)}
						placeholder='e.g., Adverse Reaction'
						required
					/>
				</div>
				<div>
					<label
						htmlFor='description'
						style={{ display: 'block', marginBottom: '0.3rem' }}
					>
						Description
					</label>
					<textarea
						id='description'
						className='form-input'
						value={description}
						onChange={(e) => setDescription(e.target.value)}
						placeholder='Describe the issue'
						required
						style={{ minHeight: '80px', resize: 'vertical' }}
					/>
				</div>
				<div>
					<label
						htmlFor='severity'
						style={{ display: 'block', marginBottom: '0.3rem' }}
					>
						Severity
					</label>
					<select
						id='severity'
						className='form-input'
						value={severity}
						onChange={(e) => setSeverity(Number(e.target.value))}
					>
						<option value={1}>1 (Low)</option>
						<option value={2}>2</option>
						<option value={3}>3</option>
						<option value={4}>4 (High)</option>
					</select>
				</div>
				<button type='submit' className='btn-gradient'>
					Submit
				</button>
			</form>
		</div>
	)
}

export default DTPForm
