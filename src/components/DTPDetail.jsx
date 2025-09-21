import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import api from '../services/api'

const fetchDTP = async (id) => {
	const res = await api.get(`/dtps/${id}`)
	return res.data
}

const DTPDetail = () => {
	const { id } = useParams()
	const navigate = useNavigate()
	const {
		data: dtp,
		isLoading,
		error,
	} = useQuery({
		queryKey: ['dtp', id],
		queryFn: () => fetchDTP(id),
	})
	const [status, setStatus] = useState(dtp?.status || 'Open')
	const [adminNotes, setAdminNotes] = useState(dtp?.adminNotes || '')

	const handleSubmit = async (e) => {
		e.preventDefault()
		try {
			await api.patch(`/dtps/${id}/status`, { status, adminNotes })
			alert('DTP updated successfully')
			navigate('/admin/dtps')
		} catch (err) {
			console.error('DTP update error:', err.response?.data?.msg || err.message)
			alert(err.response?.data?.msg || 'Failed to update DTP')
		}
	}

	if (isLoading) return <p style={{ color: '#f1f1f1' }}>Loading...</p>
	if (error) return <p style={{ color: '#ff6b74' }}>Error: {error.message}</p>

	return (
		<div className='container'>
			<h2>DTP Details</h2>
			<div style={{ marginBottom: '1rem' }}>
				<p style={{ color: '#f1f1f1', fontSize: '0.9rem' }}>
					<strong>Category:</strong> {dtp.category}
				</p>
				<p style={{ color: '#f1f1f1', fontSize: '0.9rem' }}>
					<strong>Description:</strong> {dtp.description}
				</p>
				<p style={{ color: '#f1f1f1', fontSize: '0.9rem' }}>
					<strong>Severity:</strong> {dtp.severity}
				</p>
				<p style={{ color: '#f1f1f1', fontSize: '0.9rem' }}>
					<strong>Status:</strong> {dtp.status}
				</p>
				{dtp.patientId && (
					<p style={{ color: '#f1f1f1', fontSize: '0.9rem' }}>
						<strong>Patient ID:</strong> {dtp.patientId}
					</p>
				)}
			</div>
			<form
				onSubmit={handleSubmit}
				style={{
					display: 'flex',
					flexDirection: 'column',
					gap: '0.8rem',
					maxWidth: '500px',
				}}
			>
				<div>
					<label
						htmlFor='status'
						style={{ display: 'block', marginBottom: '0.3rem' }}
					>
						Update Status
					</label>
					<select
						id='status'
						className='form-input'
						value={status}
						onChange={(e) => setStatus(e.target.value)}
					>
						<option value='Open'>Open</option>
						<option value='Under review'>Under review</option>
						<option value='Resolved'>Resolved</option>
					</select>
				</div>
				<div>
					<label
						htmlFor='adminNotes'
						style={{ display: 'block', marginBottom: '0.3rem' }}
					>
						Admin Notes
					</label>
					<textarea
						id='adminNotes'
						className='form-input'
						value={adminNotes}
						onChange={(e) => setAdminNotes(e.target.value)}
						placeholder='Enter admin notes'
						style={{ minHeight: '80px', resize: 'vertical' }}
					/>
				</div>
				<button type='submit' className='btn-gradient'>
					Update DTP
				</button>
			</form>
		</div>
	)
}

export default DTPDetail
