import { db } from './client'
import { admins, genres, polls } from './schema'

const GENRES = [
	{ name: 'Экшен', slug: 'action' },
	{ name: 'Приключения', slug: 'adventure' },
	{ name: 'Ролевые игры', slug: 'rpg' },
	{ name: 'Экшен-RPG', slug: 'action-rpg' },
	{ name: 'Массовые многопользовательские RPG', slug: 'mmorpg' },
	{ name: 'Стратегии', slug: 'strategy' },
	{ name: 'Стратегии в реальном времени', slug: 'rts' },
	{ name: 'Пошаговые стратегии', slug: 'turn-based-strategy' },
	{ name: 'Тактические игры', slug: 'tactical' },
	{ name: 'Шутеры', slug: 'shooter' },
	{ name: 'Шутеры от первого лица', slug: 'fps' },
	{ name: 'Шутеры от третьего лица', slug: 'tps' },
	{ name: 'Файтинги', slug: 'fighting' },
	{ name: 'Платформеры', slug: 'platformer' },
	{ name: 'Головоломки', slug: 'puzzle' },
	{ name: 'Хорроры', slug: 'horror' },
	{ name: 'Игры на выживание', slug: 'survival' },
	{ name: 'Стелс-игры', slug: 'stealth' },
	{ name: 'Симуляторы', slug: 'simulation' },
	{ name: 'Гонки', slug: 'racing' },
	{ name: 'Спортивные игры', slug: 'sports' },
	{ name: 'Песочницы', slug: 'sandbox' },
	{ name: 'Игры с открытым миром', slug: 'open-world' },
	{ name: 'Рогалики', slug: 'roguelike' },
	{ name: 'Роглайты', slug: 'roguelite' },
	{ name: 'Метроидвании', slug: 'metroidvania' },
	{ name: 'Визуальные новеллы', slug: 'visual-novel' },
	{ name: 'Карточные игры', slug: 'card-game' },
	{ name: 'Настольные игры', slug: 'board-game' },
	{ name: 'Музыкальные и ритм-игры', slug: 'music-rhythm' },
	{ name: 'Защита башен', slug: 'tower-defense' },
	{ name: 'Королевская битва', slug: 'battle-royale' },
	{ name: 'Многопользовательские боевые арены', slug: 'moba' },
	{ name: 'Слэшеры', slug: 'hack-and-slash' },
	{ name: 'Исследование подземелий', slug: 'dungeon-crawler' },
	{ name: 'Симуляторы жизни', slug: 'life-simulation' },
	{ name: 'Градостроительные симуляторы', slug: 'city-builder' },
	{ name: 'Фермерские симуляторы', slug: 'farming-simulation' }
]

async function seed() {
	//Создаём жанры
	await db.insert(genres).values(GENRES).onConflictDoNothing()

	//Создаём админа
	await db.insert(admins).values({
		username: 'admin',
		passwordHash: await Bun.password.hash('1234')
	})

	await db.insert(polls).values({
		title: 'Game price and language bot',
		description:
			'Голосование за бота, который будет рассчитывать стоимость игры и искать язык в игре по ссылке в разных регионах (а также расчет стоимости с учетом подарочных карт)',
		isActive: true
	})

	console.log('Сгенерировано')
	process.exit(0)
}

seed()
