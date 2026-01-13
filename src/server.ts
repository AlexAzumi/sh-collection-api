import express from 'express'

import './database.ts'

const app = express()

app.use(express.json())

app.get('/api', (req, res) => {
  res.json({
    status: 'Running',
    timestamp: new Date().toISOString(),
  })
})

const PORT = process.env.PORT || 3000

app.listen(PORT, () => console.log(`Server is running on port ${PORT}`))
