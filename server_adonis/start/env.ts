import { Env } from '@adonisjs/core/env'

export default await Env.create(new URL('../', import.meta.url), {
  NODE_ENV: Env.schema.enum(['development', 'production', 'test'] as const),
  PORT: Env.schema.number(),
  APP_KEY: Env.schema.string(),
  HOST: Env.schema.string({ format: 'host' }),
  LOG_LEVEL: Env.schema.string.optional(),
  MONGODB_URI: Env.schema.string.optional(),
  JWT_SECRET: Env.schema.string.optional(),
  WEATHER_API_KEY: Env.schema.string.optional(),
  NEWS_API_KEY: Env.schema.string.optional(),
})