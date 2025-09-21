import { useQuery } from '@tanstack/react-query'
import api from '../services/api'

const fetchMyDTPs = async () => {
	const res = await api.get('/dtps/mine')
	return res.data
}

const MyDTPs = () => {
	const {
		data: dtps,
		isLoading,
		error,
	} = useQuery({
		queryKey: ['myDtps'],
		queryFn: fetchMyDTPs,
	})

	if (isLoading) return <p style={{ color: '#f1f1f1' }}>Loading...</p>
	if (error) return <p style={{ color: '#ff6b74' }}>Error: {error.message}</p>

	return (
		<div className='container'>
			<h2>My Drug Therapy Problems</h2>
			{dtps.length === 0 ? (
				<p style={{ color: '#f1f1f1' }}>No DTPs submitted yet.</p>
			) : (
				<div style={{ maxHeight: 'calc(100vh - 200px)', overflowY: 'auto' }}>
					<table className='table-dark'>
						<thead>
							<tr>
								<th>Category</th>
								<th>Description</th>
								<th>Severity</th>
								<th>Status</th>
							</tr>
						</thead>
						<tbody>
							{dtps.map((dtp) => (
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
								</tr>
							))}
						</tbody>
					</table>
				</div>
			)}
		</div>
	)
}

export default MyDTPs
