import { useEffect, useRef } from 'react'

export function useParallax() {
	const ref = useRef<HTMLDivElement>(null)

	useEffect(() => {
		const el = ref.current
		if (!el) return

		let mouseX = 0
		let mouseY = 0
		let currentX = 0
		let currentY = 0

		const handleMove = (e: MouseEvent) => {
			// чтобы в центре не двигалось
			// 35 - амплитуда, если больше сильнее эффект если меньше слабее
			mouseX = (e.clientX / window.innerWidth - 0.5) * 35
			mouseY = (e.clientY / window.innerHeight - 0.5) * 35
		}

		const animate = () => {
			// Плавность, чем меньше значение второго множителя тем плавнее
			currentX += (mouseX - currentX) * 0.06
			currentY += (mouseY - currentY) * 0.06

			el.style.transform = `
            translate3d(${currentX}px, ${currentY}px, 0)
            scale(1.1)
            rotateX(${currentX * -0.05}deg)
            rotateY(${currentY * 0.05}deg)
            `

			requestAnimationFrame(animate)
		}

		window.addEventListener('mousemove', handleMove)
		requestAnimationFrame(animate)

		return () => window.removeEventListener('mousemove', handleMove)
	}, [])

	return ref
}
