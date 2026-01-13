import { DataTypes } from 'sequelize'
import { sequelize } from '../database.ts'

export const User = sequelize.define('User', {
  id: {
    allowNull: false,
    autoIncrement: true,
    primaryKey: true,
    type: DataTypes.NUMBER,
    unique: true,
  },
  username: {
    allowNull: false,
    type: DataTypes.STRING,
    set() {
      const value: string = this.getDataValue('username')
      return value.toLowerCase()
    },
  },
  password: {
    allowNull: false,
    type: DataTypes.STRING,
  },
  isAdmin: {
    allowNull: false,
    defaultValue: false,
    type: DataTypes.BOOLEAN,
  },
})
;(async () => {
  await sequelize.sync
})()
