import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import PrivateRoute from './components/PrivateRoute'
import Login from './pages/Login'
import Register from './pages/Register'
import MyDTPs from './components/MyDTPs'
import DTPForm from './components/DTPForm'
import Dashboard from './components/Dashboard'
import DTPList from './components/DTPList'
import DTPDetail from './components/DTPDetail'
import NavBar from './components/NavBar'
import Profile from './pages/Profile'

function App() {
	return (
		<AuthProvider>
			<Router>
				<NavBar />
				<div className='container'>
					<Routes>
						<Route path='/login' element={<Login />} />
						<Route path='/register' element={<Register />} />
						<Route
							path='/profile'
							element={
								<PrivateRoute>
									<Profile />
								</PrivateRoute>
							}
						/>
						<Route
							path='/dtp/mine'
							element={
								<PrivateRoute roles={['user', 'admin']}>
									<MyDTPs />
								</PrivateRoute>
							}
						/>
						<Route
							path='/dtp/new'
							element={
								<PrivateRoute roles={['user', 'admin']}>
									<DTPForm />
								</PrivateRoute>
							}
						/>
						<Route
							path='/admin/dashboard'
							element={
								<PrivateRoute roles={['admin']}>
									<Dashboard />
								</PrivateRoute>
							}
						/>
						<Route
							path='/admin/dtps'
							element={
								<PrivateRoute roles={['admin']}>
									<DTPList />
								</PrivateRoute>
							}
						/>
						<Route
							path='/admin/dtps/:id'
							element={
								<PrivateRoute roles={['admin']}>
									<DTPDetail />
								</PrivateRoute>
							}
						/>
						<Route path='/' element={<Login />} />
						<Route
							path='*'
							element={
								<h1 style={{ color: '#f1f1f1' }}>404 - Page Not Found</h1>
							}
						/>
					</Routes>
				</div>
			</Router>
		</AuthProvider>
	)
}

export default App
