import type { PropsWithChildren } from 'react'

import { Header } from './header/Header'
import { useParallax } from './useParallax'

export default function Layout({ children }: PropsWithChildren<unknown>) {
	const bgRef = useParallax()

	return (
		<div className='relative min-h-screen overflow-hidden'>
			<div ref={bgRef} className='absolute inset-0 will-change-transform'>
				<img
					src='/images/bg-forest.jpg'
					alt=''
					className='absolute inset-0 w-full h-full object-cover contrast-115 saturate-105'
					draggable={false}
				/>
			</div>

			<div className='absolute inset-0 bg-linear-to-r from-dark/90 via-dark/60 to-transparent'></div>
			<div className='absolute inset-0 bg-linear-to-l from-accent/25 via-transparent to-transparent'></div>
			<div className='absolute inset-0 bg-[radial-gradient(circle_at_80%_50%, rgba(254, 186,135,0.1),transparent_30%)]'></div>
			<div className='absolute inset-0 bg-[radial-gradient(circle,transparent_60%, rgba(0,0,0,0.4)_100%)]'></div>
			<div className='relative z-10'>
				<div className='container max-w-6xl mx-auto'>
					<Header />
					<div>{children}</div>
				</div>
			</div>
		</div>
	)
}
