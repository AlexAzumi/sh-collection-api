import express, { type Response } from 'express'

import { sequelize } from '@sh/database.ts'

import routes from '@sh/routes/routes.ts'

const PORT = process.env.PORT || 3000

const app = express()

app.use(express.json())

app.use('/api', routes)
app.get('/api/health', (_, response: Response) => {
  response.json({
    status: 'Running',
    timestamp: new Date().toISOString(),
  })
})

async function assertDatabaseConnection() {
  console.log('Sequelize: Checking database connection...')

  try {
    await sequelize.authenticate()
    console.log('Sequelize: Connection has been established successfully')
  } catch (error) {
    console.error('Sequelize: Unable to connect to the database:', error)
    process.exit(1)
  }
}

async function init() {
  await assertDatabaseConnection()

  app.listen(PORT, () => console.log(`Server is running on port: ${PORT}`))
}

init()
