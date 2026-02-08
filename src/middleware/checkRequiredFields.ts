import type { NextFunction, Request, Response } from 'express'

export const checkRequiredFields = (
  requiredFields: string[],
  request: Request,
  response: Response,
  next: NextFunction,
) => {
  const missingFields: string[] = []

  if (!request.body) {
    response.status(400).json({ message: 'Request body is required' })
    return
  }

  for (const field of requiredFields) {
    if (!request.body[field]) {
      missingFields.push(field)
    }
  }

  if (missingFields.length > 0) {
    response
      .status(400)
      .json({ message: `Missing required fields: ${missingFields.join(', ')}` })
    return
  }

  next()
}
