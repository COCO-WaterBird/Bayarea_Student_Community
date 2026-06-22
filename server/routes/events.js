import express from 'express'
import {
  getAllEvents,
  getEventsByLocationId
} from '../controllers/events.js'

const router = express.Router()

router.get('/events', getAllEvents)
router.get('/locations/:locationId/events', getEventsByLocationId)

export default router