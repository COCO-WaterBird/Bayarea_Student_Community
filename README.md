# WEB103 Project 3 - Bay Area Student Community Space

Submitted by: **Ke Zhang**

About this web app: **A community platform connecting Bay Area students through local study groups, workshops, and social events. Users can browse community locations and view upcoming events with real-time countdowns.**

Time spent: **6** hours

## Required Features

The following **required** functionality is completed:

- [x] **The web app uses React to display data from the API**
- [x] **The web app is connected to a PostgreSQL database, with an appropriately structured Events table**
  - [x] **NOTE: Your walkthrough added to the README must include a view of your Render dashboard demonstrating that your Postgres database is available**
  - [x] **NOTE: Your walkthrough added to the README must include a demonstration of your table contents. Use the psql command 'SELECT * FROM tablename;' to display your table contents.**
- [x] **The web app displays a title.**
- [x] **Website includes a visual interface that allows users to select a location they would like to view.**
  - [x] *Note: A non-visual list of links to different locations is sufficient.*
- [x] **Each location has a detail page with its own unique URL.**
- [x] **Clicking on a location navigates to its corresponding detail page and displays list of all events from the `events` table associated with that location.**

The following **optional** features are implemented:

- [x] An additional page shows all possible events
  - [x] Users can sort *or* filter events by location.
- [x] Events display a countdown showing the time remaining before that event
  - [x] Events appear with different formatting when the event has passed (ex. negative time, indication the event has passed, crossed out, etc.).

The following **additional** features are implemented:

- [x] Beautiful purple gradient UI design
- [x] Responsive card-based layout
- [x] Smooth hover animations
- [x] Real-time countdown timer (updates every second)
- [x] Back navigation between pages

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/locations` | Get all locations |
| GET | `/api/locations/:id` | Get location by ID |
| GET | `/api/locations/:locationId/events` | Get events for a location |
| GET | `/api/events` | Get all events |

## Tech Stack

- **Frontend**: React, React Router, Vite
- **Backend**: Express.js, Node.js
- **Database**: PostgreSQL
- **Styling**: CSS3 with gradients and animations

## Video Walkthrough

Here's a walkthrough of implemented required features:

<img src='./gif-p3.gif' title='Video Walkthrough' width='' alt='Video Walkthrough' />

GIF created with Kap here

## Notes

The app features a clean, modern design with a purple gradient theme. The Events page includes real-time countdown timers that update every second, showing days, hours, minutes, and seconds until each event. When an event has passed, the countdown displays "Event has started!" in green.

## License

Copyright [Ke Zhang] [name of copyright owner]

Licensed under the Apache License, Version 2.0 (the "License"); you may not use this file except in compliance with the License. You may obtain a copy of the License at

> http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software distributed under the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the License for the specific language governing permissions and limitations under the License.
