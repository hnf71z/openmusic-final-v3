require('dotenv').config();

const host = process.env.HOST || '0.0.0.0';
const publicHost = process.env.PUBLIC_HOST || (host === '0.0.0.0' ? 'localhost' : host);

module.exports = {
  HOST: host,
  PORT: process.env.PORT || 5000,
  PUBLIC_HOST: publicHost,
  DB: {
    host: process.env.PGHOST,
    port: process.env.PGPORT,
    user: process.env.PGUSER,
    password: process.env.PGPASSWORD,
    database: process.env.PGDATABASE,
  },
  JWT: {
    ACCESS_TOKEN_KEY: process.env.ACCESS_TOKEN_KEY,
    REFRESH_TOKEN_KEY: process.env.REFRESH_TOKEN_KEY,
    ACCESS_TOKEN_AGE: process.env.ACCESS_TOKEN_AGE,
  },
  RABBITMQ: {
    SERVER: process.env.RABBITMQ_SERVER,
  },
  REDIS: {
    SERVER: process.env.REDIS_SERVER,
  },
  S3: {
    BUCKET_NAME: process.env.AWS_BUCKET_NAME,
    REGION: process.env.AWS_REGION,
    ACCESS_KEY_ID: process.env.AWS_ACCESS_KEY_ID,
    SECRET_ACCESS_KEY: process.env.AWS_SECRET_ACCESS_KEY,
  },
  SMTP: {
    HOST: process.env.SMTP_HOST,
    PORT: process.env.SMTP_PORT,
    USER: process.env.SMTP_USER,
    PASSWORD: process.env.SMTP_PASSWORD,
  },
};
