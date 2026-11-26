import Elysia from 'elysia'
import { authRoutes } from './routes/auth'
import { genreRoutes } from './routes/genres'
import { gameRoutes } from './routes/games'
import { pollRoutes } from './routes/polls'
import { suggestionRoutes } from './routes/suggestions'
import { rawgRoutes } from './routes/rawg'

const app = new Elysia()

app.use(authRoutes)
app.use(genreRoutes)
app.use(gameRoutes)
app.use(pollRoutes)
app.use(suggestionRoutes)
app.use(rawgRoutes)

const PORT = process.env.PORT || 4200

app.listen(PORT, () => {
	console.log(`Server is running on http://localhost:${PORT}`)
})
