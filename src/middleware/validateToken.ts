import type { NextFunction, Request, Response } from 'express'
import jwt from 'jsonwebtoken'

import { User } from '@sh/models/user.model.ts'

export const validateToken = async (
  request: Request,
  response: Response,
  next: NextFunction,
) => {
  const authHeader = request.headers.authorization

  if (!authHeader) {
    return response
      .status(401)
      .json({ message: 'Authorization header missing' })
  }

  const token = authHeader.split(' ')[1]

  if (!token) {
    return response.status(401).json({ message: 'Token missing' })
  }

  try {
    const JWT_SECRET = process.env.JWT_SECRET
    const decoded = jwt.verify(token, JWT_SECRET!)

    const foundUser = await User.findOne({
      where: { id: (decoded as { id: number }).id },
    })

    request.user = {
      id: foundUser?.id,
      email: foundUser?.email ?? '',
      username: foundUser?.username ?? '',
      isAdmin: foundUser?.isAdmin ?? false,
    }

    next()
  } catch (error) {
    response.status(401).json({ message: 'Invalid token' })
  }
}
