import { pool } from './database.js'

console.log('Starting database reset...')

const createTables = async () => {
  const query = `
    DROP TABLE IF EXISTS events;
    DROP TABLE IF EXISTS locations;

    CREATE TABLE locations (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      description TEXT,
      image TEXT
    );

    CREATE TABLE events (
      id SERIAL PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT,
      event_date DATE,
      location_id INTEGER REFERENCES locations(id)
    );

    INSERT INTO locations (name, description, image)
    VALUES
      ('San Jose Library', 'A quiet place for students and readers.', '/library.jpg'),
      ('Hayward Downtown', 'A local community area with food and events.', '/hayward.jpg'),
      ('UC Berkeley Campus', 'A campus community with academic and social events.', '/berkeley.jpg'),
      ('San Francisco Chinatown', 'A cultural neighborhood with food and festivals.', '/chinatown.jpg');

    INSERT INTO events (title, description, event_date, location_id)
    VALUES
      ('React Study Night', 'Students meet to study React together.', '2026-06-25', 1),
      ('Book Club Meetup', 'A casual discussion about popular books.', '2026-06-27', 1),
      ('Weekend Food Festival', 'Try local Asian food and meet new friends.', '2026-06-28', 2),
      ('Coding Study Group', 'Practice frontend and backend development.', '2026-06-30', 2),
      ('Startup Talk', 'Learn from student founders.', '2026-07-02', 3),
      ('AI Workshop', 'Introductory AI workshop for students.', '2026-07-05', 3),
      ('Night Market', 'Food, music, and cultural activities.', '2026-07-08', 4),
      ('Cultural Walking Tour', 'Explore history and local stories.', '2026-07-10', 4);
  `

  try {
    await pool.query(query)
    console.log('Tables created and seeded successfully.')
  } catch (error) {
    console.error(error)
  } finally {
    await pool.end()
  }
}

createTables()