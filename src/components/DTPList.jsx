import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import api from '../services/api'

const fetchAllDTPs = async (filters) => {
	const params = new URLSearchParams(filters)
	const res = await api.get(`/dtps?${params}`)
	return res.data
}

const DTPList = () => {
	const [statusFilter, setStatusFilter] = useState('')
	const [severityFilter, setSeverityFilter] = useState('')
	const [categoryFilter, setCategoryFilter] = useState('')
	const {
		data: dtps,
		isLoading,
		error,
	} = useQuery({
		queryKey: ['allDtps', statusFilter, severityFilter, categoryFilter],
		queryFn: () =>
			fetchAllDTPs({
				status: statusFilter,
				severity: severityFilter,
				category: categoryFilter,
			}),
	})

	if (isLoading) return <p style={{ color: '#f1f1f1' }}>Loading...</p>
	if (error) return <p style={{ color: '#ff6b74' }}>Error: {error.message}</p>

	const filteredDtps = dtps.filter(
		(dtp) =>
			(!statusFilter || dtp.status === statusFilter) &&
			(!severityFilter || dtp.severity === Number(severityFilter)) &&
			(!categoryFilter ||
				dtp.category.toLowerCase().includes(categoryFilter.toLowerCase()))
	)

	return (
		<div className='container'>
			<h2>All Drug Therapy Problems</h2>
			<div
				style={{
					display: 'flex',
					flexWrap: 'wrap',
					gap: '0.5rem',
					marginBottom: '1rem',
				}}
			>
				<div style={{ flex: '1 1 200px' }}>
					<label
						htmlFor='statusFilter'
						style={{ display: 'block', marginBottom: '0.3rem' }}
					>
						Filter by Status
					</label>
					<select
						id='statusFilter'
						className='form-input'
						value={statusFilter}
						onChange={(e) => setStatusFilter(e.target.value)}
					>
						<option value=''>All</option>
						<option value='Open'>Open</option>
						<option value='Under review'>Under review</option>
						<option value='Resolved'>Resolved</option>
					</select>
				</div>
				<div style={{ flex: '1 1 200px' }}>
					<label
						htmlFor='severityFilter'
						style={{ display: 'block', marginBottom: '0.3rem' }}
					>
						Filter by Severity
					</label>
					<select
						id='severityFilter'
						className='form-input'
						value={severityFilter}
						onChange={(e) => setSeverityFilter(e.target.value)}
					>
						<option value=''>All</option>
						<option value='1'>1</option>
						<option value='2'>2</option>
						<option value='3'>3</option>
						<option value='4'>4</option>
					</select>
				</div>
				<div style={{ flex: '1 1 200px' }}>
					<label
						htmlFor='categoryFilter'
						style={{ display: 'block', marginBottom: '0.3rem' }}
					>
						Filter by Category
					</label>
					<input
						type='text'
						id='categoryFilter'
						className='form-input'
						value={categoryFilter}
						onChange={(e) => setCategoryFilter(e.target.value)}
						placeholder='Enter category'
					/>
				</div>
			</div>
			{filteredDtps.length === 0 ? (
				<p style={{ color: '#f1f1f1' }}>No DTPs found.</p>
			) : (
				<div style={{ maxHeight: 'calc(100vh - 200px)', overflowY: 'auto' }}>
					<table className='table-dark'>
						<thead>
							<tr>
								<th>Category</th>
								<th>Description</th>
								<th>Severity</th>
								<th>Status</th>
								<th>Action</th>
							</tr>
						</thead>
						<tbody>
							{filteredDtps.map((dtp) => (
								<tr key={dtp._id}>
									<td>{dtp.category}</td>
									<td>{dtp.description}</td>
									<td>{dtp.severity}</td>
									<td>
										<span
											className={
												dtp.status === 'Open'
													? 'badge-open'
													: dtp.status === 'Under review'
													? 'badge-under-review'
													: 'badge-resolved'
											}
										>
											{dtp.status}
										</span>
									</td>
									<td>
										<Link
											to={`/admin/dtps/${dtp._id}`}
											className='btn-gradient'
										>
											View
										</Link>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			)}
		</div>
	)
}

export default DTPList
