import { Sequelize } from 'sequelize'

import userModel from '@sh/models/user.model.ts'

const sequelize = new Sequelize({
  dialect: 'mariadb',
  host: process.env.DB_HOST ?? 'locahost',
  username: process.env.DB_USER ?? 'root',
  password: process.env.DB_PASSWORD ?? '',
  database: process.env.DB_NAME ?? 'sh-collection',
})

const modelDefiners = [userModel]

console.log('Sequelize: Defining models...')

for (const modelDefiner of modelDefiners) {
  modelDefiner(sequelize)
}

console.log('Sequelize: Synchronizing models with database...')

sequelize.sync()

export { sequelize }
