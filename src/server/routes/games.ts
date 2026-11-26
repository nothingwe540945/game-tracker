import Elysia, { t } from 'elysia'
import { db } from './../db/client'
import { games, genres } from './../db/schema'
import { and, desc, eq, ilike } from 'drizzle-orm'
import jwt from '@elysiajs/jwt'
import { authGuard } from '@server/middleware/auth'

export const gameRoutes = new Elysia({ prefix: '/api/games' })
	.get(
		'/',
		async ({ query }) => {
			const conditions = []

			if (query.genreSlug) {
				const genre = await db.query.genres.findFirst({
					where: eq(genres.slug, query.genreSlug)
				})
				if (genre?.id) {
					conditions.push(eq(games.genreId, genre.id))
				}
			}

			if (query.search) {
				conditions.push(ilike(games.title, `%${query.search}%`))
			}

			return db.query.games.findMany({
				with: { genre: true },
				where: conditions.length ? and(...conditions) : undefined,
				orderBy: desc(games.completedAt)
			})
		},
		{
			query: t.Object({
				genreSlug: t.Optional(t.String()),
				search: t.Optional(t.String())
			})
		}
	)
	.get('/:slug', async ({ params, set }) => {
		const game = await db.query.games.findFirst({
			with: { genre: true },
			where: eq(games.slug, params.slug)
		})

		if (!game) {
			set.status = 404
			return { message: 'Game not found' }
		}

		return game
	})
	.use(
		jwt({
			name: 'jwt',
			secret: process.env.JWT_SECRET!
		})
	)
	.guard(authGuard, app =>
		app.post(
			'/',
			async ({ body }) => {
				const [created] = await db
					.insert(games)
					.values({ ...body, completedAt: new Date(body.completedAt) })
					.returning()

				return created
			},
			{
				body: t.Object({
					externalId: t.String(),
					title: t.String(),
					slug: t.String(),
					posterUrl: t.Optional(t.String()),
					metaScore: t.Optional(t.Number()),
					myScore: t.Number(),
					review: t.Optional(t.String()),
					platform: t.String(),
					genreId: t.String(),
					completedAt: t.String({ format: 'date-time' })
				})
			}
		)
	)
	.delete('/:id', async ({ params, set }) => {
		const id = params.id

		if (id) {
			set.status = 400
			return { message: 'Invalid Id' }
		}

		await db.delete(games).where(eq(games.id, id))

		return { success: true }
	})
