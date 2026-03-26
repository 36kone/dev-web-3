import 'dotenv/config'
import app from './app'
import database from './config/database'

const PORT = process.env.PORT || 3000

async function startServer(): Promise<void> {
    await database.connect()

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`)
    })
}

startServer()
