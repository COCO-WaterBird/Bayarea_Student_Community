console.log('server.js started')

import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

import locationsRoutes from './routes/locations.js'
import eventsRoutes from './routes/events.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors())
app.use(express.json())

app.use('/api', locationsRoutes)
app.use('/api', eventsRoutes)

app.get('/', (req, res) => {
  res.send('Virtual Community Space API is running.')
})

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})