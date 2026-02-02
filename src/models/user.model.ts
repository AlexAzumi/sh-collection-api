import { DataTypes, Sequelize } from 'sequelize'

export default (sequelize: Sequelize) => {
  console.log('Sequalize: Defining User model...')

  sequelize.define('user', {
    id: {
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
      type: DataTypes.INTEGER,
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
}
