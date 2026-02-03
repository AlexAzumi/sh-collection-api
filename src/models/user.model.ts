import bcrypt from 'bcrypt'
import { Column, DataType, Model, Table } from 'sequelize-typescript'

@Table({
  tableName: 'users',
})
export class User extends Model {
  @Column({
    allowNull: false,
    type: DataType.STRING,
    validate: {
      min: 3,
    },
    set(value: string) {
      this.setDataValue('username', value.toLowerCase())
    },
  })
  username!: string

  @Column({
    allowNull: false,
    type: DataType.STRING,
    validate: {
      isEmail: true,
    },
    set(value: string) {
      this.setDataValue('email', value.toLowerCase())
    },
  })
  email!: string

  @Column({
    allowNull: false,
    type: DataType.STRING,
    set(value: string) {
      this.setDataValue('password', bcrypt.hashSync(value, 10))
    },
  })
  password!: string

  @Column({
    allowNull: false,
    type: DataType.BOOLEAN,
    defaultValue: false,
  })
  isAdmin!: boolean
}

export default User
