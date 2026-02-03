import type { Response, Request } from 'express'

import { User } from '@sh/models/user.model.ts'

interface CreateAdminUserRequest {
  email: string
  username: string
  password: string
}

export const createAdminUser = async (
  request: Request<CreateAdminUserRequest>,
  response: Response,
) => {
  try {
    const { email, username, password } = request.body ?? {}

    const checkIfUsers = await User.findAll()

    if (checkIfUsers.length > 0) {
      response.status(400).json({ message: 'Admin user already exists' })
      return
    }

    const user = await User.create({ email, username, password, isAdmin: true })

    response
      .status(201)
      .json({
        id: user.id,
        email: user.email,
        username: user.username,
        isAdmin: true,
      })
  } catch (error) {
    console.error(error)

    response.status(500).json({ message: 'Error creating admin user' })
  }
}
