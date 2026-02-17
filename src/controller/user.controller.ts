import bcrypt from 'bcrypt'
import type { Request, Response } from 'express'
import jwt from 'jsonwebtoken'

import type { CreateAdminUserRequest } from '@sh/types/user.d.ts'

import { User } from '@sh/models/user.model.ts'

const JWT_SECRET = process.env.JWT_SECRET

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

    const token = jwt.sign(
      { id: user.id, email: user.email, username: user.username },
      JWT_SECRET!,
      {
        expiresIn: '1d',
      },
    )

    response.status(201).json({
      id: user.id,
      email: user.email,
      username: user.username,
      isAdmin: true,
      token,
    })
  } catch (error) {
    console.error(error)

    response.status(500).json({ message: 'Error creating admin user' })
  }
}

export const login = async (request: Request, response: Response) => {
  const { email, password } = request.body ?? {}

  try {
    const user = await User.findOne({ where: { email } })

    if (!user) {
      response.status(404).json({ message: 'User not found' })
      return
    }

    const isPasswordValid = await bcrypt.compare(password, user.password)

    if (!isPasswordValid) {
      response.status(401).json({ message: 'Invalid password' })
      return
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, username: user.username },
      JWT_SECRET!,
      {
        expiresIn: '1d',
      },
    )

    return response.status(200).json({
      id: user.id,
      email: user.email,
      username: user.username,
      isAdmin: user.isAdmin,
      token: token,
    })
  } catch (error) {
    console.error(error)
  }
}

export const getTokenData = (request: Request, response: Response) => {
  if (request.user) {
    response.json({ valid: true, user: request.user })
  } else {
    response.status(401).json({ valid: false })
  }
}
