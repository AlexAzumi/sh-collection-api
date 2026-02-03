import { Sequelize } from 'sequelize-typescript'

const sequelize = new Sequelize({
  dialect: 'mariadb',
  host: process.env.DB_HOST ?? 'locahost',
  username: process.env.DB_USER ?? 'root',
  password: process.env.DB_PASSWORD ?? '',
  database: process.env.DB_NAME ?? 'sh-collection',
  models: [__dirname + '/models/**/*.model.ts'],
})

sequelize.sync({ force: true })

export { sequelize }
