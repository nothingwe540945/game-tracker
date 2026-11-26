import { useQueryState } from 'nuqs'
import cn from 'clsx'
import { useGenres } from '@client/hooks/useGenres'
import { SkeletonLoader } from '@client/components/ui/SkeletonLoader'
import { useEffect, useRef, useState } from 'react'

export function TopMenuFilters() {
	const [genreSlug, setGenreSlug] = useQueryState('genre')
	const { data: genres = [], isLoading: isGenresLoading } = useGenres()
	const [isOpen, setIsOpen] = useState(false)

	const menuRef = useRef<HTMLElement>(null)

	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
				setIsOpen(false)
			}
		}

		document.addEventListener('mousedown', handleClickOutside)

		return () => {
			document.removeEventListener('mousedown', handleClickOutside)
		}
	}, [])

	const popularGenres = genres.slice(0, 5)
	const otherGenres = genres.slice(5)

	const isOtherGenreSelected = otherGenres.some(
		genre => genre.slug.toString() === genreSlug
	)

	const handleGenreSelect = (slug: string | null) => {
		if (slug === genreSlug) {
			setGenreSlug(null)
		} else {
			setGenreSlug(slug)
		}

		setIsOpen(false)
	}

	const buttonStyles = (active: boolean) =>
		cn(
			'shrink-0 whitespace-nowrap rounded-xl border px-4 py-2.5',
			'font-serif text-sm font-semibold',
			'transition-all duration-200',
			'hover:-translate-y-0.5 hover:border-accent hover:bg-accent/10 hover:text-accent',
			active
				? 'border-accent bg-accent/20 text-accent shadow-[0_0_12px_rgba(212,175,55,0.12)]'
				: 'border-white/20 bg-white/[0.07] text-white/90'
		)
	return (
		<nav ref={menuRef} className='relative mx-auto max-w-5xl'>
			<div className='overflow-x-auto [scrollbar-none] [&::-webkit-scrollbar]:hidden'>
				<ul className='flex w-max min-w-full items-center justify-start gap-2 px-1 py-2 sm:justify-center'>
					{isGenresLoading ? (
						<SkeletonLoader count={5} />
					) : (
						<>
							<li>
								<button
									type='button'
									className={buttonStyles(genreSlug === null)}
									onClick={() => handleGenreSelect(null)}
								>
									Все игры
								</button>
							</li>

							{popularGenres.map(genre => (
								<li key={genre.slug}>
									<button
										type='button'
										className={buttonStyles(
											genre.slug.toString() === genreSlug
										)}
										onClick={() => handleGenreSelect(genre.slug.toString())}
									>
										{genre.name}
									</button>
								</li>
							))}

							{otherGenres.length > 0 && (
								<li>
									<button
										type='button'
										className={cn(
											'flex w-full items-center justify-between rounded-lg px-4 py-3',
											'font-serif text-sm font-medium transition-all duration-200',
											'hover:bg-white/10 hover:text-accent',
											isOtherGenreSelected || isOpen
												? 'bg-accent/15 text-accent'
												: 'text-white/85'
										)}
										onClick={() => setIsOpen(prev => !prev)}
										aria-expanded={isOpen}
										aria-haspopup='true'
									>
										Ещё
										<span
											className={cn(
												'transition-transform duration-200 mx-2',
												isOpen && 'rotate-180'
											)}
										>
											⌄
										</span>
									</button>
								</li>
							)}
						</>
					)}
				</ul>
			</div>

			{isOpen && (
				<ul
					className='absolute right-0 top-full z-50 mt-3
    max-h-70 min-w-64 overflow-y-auto overscroll-contain
    rounded-xl border border-white/15 bg-dark p-2
    shadow-2xl shadow-black/40
    scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent'
				>
					{otherGenres.map(genre => {
						const isActive = genre.slug.toString() === genreSlug

						return (
							<li key={genre.slug}>
								<button
									type='button'
									onClick={() => handleGenreSelect(genre.slug.toString())}
									className={cn(
										'flex w-full items-center justify-between rounded-lg px-3 py-2.5',
										'font-serif text-sm transition-colors',
										'hover:bg-white/5 hover:text-accent',
										isActive ? 'bg-accent/10 text-accent' : 'text-gray-300'
									)}
								>
									{genre.name}

									{isActive && <span className='text-accent'>✓</span>}
								</button>
							</li>
						)
					})}
				</ul>
			)}
		</nav>
	)
}
