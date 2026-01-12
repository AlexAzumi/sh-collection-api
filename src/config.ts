import dotenv from 'dotenv'

dotenv.config()

const config = {
  SERVER_PORT: Number(process.env.PORT) || 3000,
}

export default config
