# OpenMusic Consumer

Consumer service untuk memproses export playlist dan mengirim email.

## Fitur

- Consume messages dari RabbitMQ queue `export:playlist`
- Mengambil data playlist dari database
- Mengirim email dengan attachment JSON playlist

## Tech Stack

- RabbitMQ (amqplib)
- PostgreSQL
- Nodemailer

## Installation

```bash
npm install
```

## Environment Variables

Copy `.env.example` ke `.env` dan sesuaikan:

```env
# Database (sama dengan producer)
PGHOST=localhost
PGPORT=5432
PGDATABASE=openmusic
PGUSER=postgres
PGPASSWORD=your_password

# RabbitMQ (sama dengan producer)
RABBITMQ_SERVER=amqp://localhost

# SMTP Email
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password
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

- PostgreSQL (harus sama dengan producer)
- RabbitMQ Server running
- SMTP credentials (Gmail App Password recommended)

## Note

Consumer ini harus berjalan bersamaan dengan Producer API untuk memproses export playlist.
