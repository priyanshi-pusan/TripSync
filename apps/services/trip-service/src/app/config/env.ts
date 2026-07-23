import dotenv from 'dotenv';

dotenv.config();

function requireEnv(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }

  return value;
}

export const env = {
  NODE_ENV: process.env.NODE_ENV ?? 'development',

  PORT: Number(process.env.PORT ?? 3000),

  DATABASE_URL: requireEnv('DATABASE_URL'),

  REDIS_URL: requireEnv('REDIS_URL'),

  JWT_ACCESS_SECRET: requireEnv('JWT_ACCESS_SECRET'),

  JWT_REFRESH_SECRET: requireEnv('JWT_REFRESH_SECRET'),

  CLIENT_URL: requireEnv('CLIENT_URL'),
};
