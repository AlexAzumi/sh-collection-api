import express from 'express'

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: number
        email: string
        username: string
        isAdmin: boolean
      }
    }
  }
}
