# OpenMusic API V3 - Producer

Producer API untuk OpenMusic V3 yang menangani semua endpoint REST API.

## Fitur

- CRUD Albums & Songs
- User Authentication (JWT)
- Playlists Management
- Collaborations
- Upload Cover Album
- Like/Unlike Album dengan Redis Cache
- Export Playlist ke Email via RabbitMQ

## Tech Stack

- Hapi.js
- PostgreSQL
- Redis (Cache)
- RabbitMQ (Message Queue)
- JWT Authentication
- Nodemailer

## Installation

```bash
npm install
```

## Setup Database

```bash
# Buat database
createdb openmusic

# Jalankan migrations
npm run migrate
```

## Environment Variables

Copy `.env.example` ke `.env` dan sesuaikan:

```env
HOST=0.0.0.0
PORT=5000

# Database
PGHOST=localhost
PGPORT=5432
PGDATABASE=openmusic
PGUSER=postgres
PGPASSWORD=your_password

# JWT
ACCESS_TOKEN_KEY=your-secret-key-min-32-chars
REFRESH_TOKEN_KEY=your-secret-key-min-32-chars
ACCESS_TOKEN_AGE=1800

# RabbitMQ
RABBITMQ_SERVER=amqp://localhost

# Redis
REDIS_SERVER=localhost
```

## Running

### Development
```bash
npm run dev
```

### Production
```bash
npm start
```

## Prerequisites

Pastikan sudah running:
- PostgreSQL
- Redis Server: `redis-server`
- RabbitMQ: `rabbitmq-server`

## Testing

Import file `OpenMusic-API-Postman-Collection.json` ke Postman.
