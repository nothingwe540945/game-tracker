import ReactDom from 'react-dom/client'
import { App } from './pages/home/App'

import { BrowserRouter, Route, Routes } from 'react-router-dom'

import './global.css'
import Layout from './components/layout/Layout'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { NuqsAdapter } from 'nuqs/adapters/react'
import { Toaster } from 'sonner'

import { Admin } from './pages/admin/Admin'
import { AdminLoginForm } from './pages/admin/login-form/AdminLoginForm'

const queryClient = new QueryClient({
	defaultOptions: {
		queries: {
			refetchOnWindowFocus: false,
			staleTime: 1000 * 60 * 5 // 5 минут
		}
	}
})

ReactDom.createRoot(document.getElementById('root')!).render(
	<NuqsAdapter>
		<QueryClientProvider client={queryClient}>
			<BrowserRouter>
				<Layout>
					<Routes>
						<Route path='/' element={<App />} />
						<Route path='/admin-login' element={<AdminLoginForm />} />
						<Route path='/admin' element={<Admin />} />
					</Routes>

					<Toaster />
				</Layout>
			</BrowserRouter>
		</QueryClientProvider>
	</NuqsAdapter>
)
