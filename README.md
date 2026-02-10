📅 Event-Driven Calendar Backend

A timezone-safe, event-driven calendar backend built with NestJS and MongoDB, designed to handle real-world calendar complexities like overlapping events and multi-timezone users.

🚀 Features

🔐 JWT-based authentication

📆 Create, update, delete calendar events

🌍 Timezone-safe event handling (UTC storage)

🗓️ Day / Week / Month calendar views

⚠️ Overlap detection to prevent conflicting events

🧩 Event-driven architecture (NestJS EventEmitter)

⚡ Optimized MongoDB queries with indexes

🧱 Scalable, production-ready structure

🛠️ Tech Stack

Backend: NestJS (TypeScript)

Database: MongoDB + Mongoose

Auth: JWT

Date Handling: Day.js (UTC + Timezone plugins)

Architecture: Modular, event-driven design

🧠 Timezone Strategy (Important)

This project follows the industry-standard calendar rule:

✅ All dates are stored in UTC in the database

✅ User timezone is stored separately

🔁 Conversion happens:

On write: Local time → UTC

On read: UTC → User timezone

This avoids:

DST bugs

Cross-timezone inconsistencies

Incorrect day/week views

📂 Project Structure (Simplified)
src/
 ├── auth/
 ├── events/
 │    ├── dto/
 │    ├── schemas/
 │    ├── events.controller.ts
 │    ├── events.service.ts
 │    └── events.module.ts
 ├── common/
 │    └── config/dayjs.config.ts
 └── app.module.ts

⚙️ Installation & Setup
1️⃣ Clone the repository
git clone https://github.com/<your-username>/event-driven-calendar-backend.git
cd event-driven-calendar-backend

2️⃣ Install dependencies
npm install

3️⃣ Environment variables

Create a .env file:

PORT=3000
MONGO_URI=mongodb://localhost:27017/calendar
JWT_SECRET=your_secret_key

4️⃣ Run the server
npm run start:dev

📡 API Endpoints (Core)
Create Event
POST /events

Get Events
GET /events/day?date=YYYY-MM-DD&timezone=Asia/Kolkata
GET /events/week?date=YYYY-MM-DD&timezone=Asia/Kolkata
GET /events/month?date=YYYY-MM-DD&timezone=Asia/Kolkata

Update Event
PATCH /events/:id

Delete Event
DELETE /events/:id


(All routes are JWT-protected)

⚠️ Overlap Handling

The backend prevents overlapping events using this rule:

existing.start < new.end AND existing.end > new.start


This ensures:

No double-booking

Accurate calendar views

📈 Status

✅ Core backend complete
🟡 Recurring events & reminders planned (future enhancements)

👨‍💻 Author

Built by Piyush Prasad
Focused on correctness, scalability, and real-world backend design.

📜 License

MIT License
