import { useQuery } from '@tanstack/react-query'
import api from '../services/api'

const fetchStats = async () => {
	const res = await api.get('/stats')
	return res.data
}

const Dashboard = () => {
	const { data, isLoading, error } = useQuery({
		queryKey: ['stats'],
		queryFn: fetchStats,
	})

	if (isLoading) return <p style={{ color: '#f1f1f1' }}>Loading...</p>
	if (error) return <p style={{ color: '#ff6b74' }}>Error: {error.message}</p>

	return (
		<div className='container'>
			<h2>Admin Dashboard</h2>
			<div className='dashboard-wrapper'>
				<div className='table-container'>
					<h3>DTPs by Category</h3>
					<table className='table-dark'>
						<thead>
							<tr>
								<th>Category</th>
								<th>Count</th>
							</tr>
						</thead>
						<tbody>
							{data.byCategory.map((item) => (
								<tr key={item._id}>
									<td>{item._id}</td>
									<td>{item.count}</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
				<div className='table-container'>
					<h3>DTPs by Severity</h3>
					<table className='table-dark'>
						<thead>
							<tr>
								<th>Severity</th>
								<th>Count</th>
							</tr>
						</thead>
						<tbody>
							{data.bySeverity.map((item) => (
								<tr key={item._id}>
									<td>{item._id}</td>
									<td>{item.count}</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
				<div className='table-container'>
					<h3>Avg Resolution Time</h3>
					<table className='table-dark'>
						<thead>
							<tr>
								<th>Date</th>
								<th>Avg Time (days)</th>
							</tr>
						</thead>
						<tbody>
							{data.resolutionTimes.map((item) => (
								<tr key={item._id}>
									<td>{item._id}</td>
									<td>{item.avgTime.toFixed(2)}</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</div>
		</div>
	)
}

export default Dashboard
