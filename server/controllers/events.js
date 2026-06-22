import { pool } from '../config/database.js'

export const getAllEvents = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT events.*, locations.name AS location_name
      FROM events
      JOIN locations ON events.location_id = locations.id
      ORDER BY event_date ASC
    `)

    res.json(result.rows)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const getEventsByLocationId = async (req, res) => {
  const { locationId } = req.params

  try {
    const result = await pool.query(
      'SELECT * FROM events WHERE location_id = $1 ORDER BY event_date ASC',
      [locationId]
    )

    res.json(result.rows)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}