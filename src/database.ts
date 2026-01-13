import { Sequelize } from 'sequelize'

const sequelize = new Sequelize({
  dialect: 'mariadb',
  host: process.env.DB_HOST ?? 'locahost',
  username: process.env.DB_USER ?? 'root',
  password: process.env.DB_PASSWORD ?? '',
  database: process.env.DB_NAME ?? 'sh-collection',
})

try {
  await sequelize.authenticate()
  console.log('Sequelize: Connection has been established successfully')
} catch (error) {
  console.error('Sequelize: Unable to connect to the database:', error)
}

export { sequelize }
