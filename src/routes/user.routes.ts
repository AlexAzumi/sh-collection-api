import { Router } from 'express'

import {
  createAdminUser,
  getTokenData,
  login,
} from '@sh/controller/user.controller.ts'

import { checkRequiredFields } from '@sh/middleware/checkRequiredFields.ts'
import { validateToken } from '@sh/middleware/validateToken.ts'

const router = Router()

router.get('/validate-token', validateToken, getTokenData)

router.post(
  '/login',
  (request, response, next) => {
    checkRequiredFields(['email', 'password'], request, response, next)
  },
  login,
)
router.post(
  '/create-admin-user',
  (request, response, next) => {
    checkRequiredFields(
      ['email', 'username', 'password'],
      request,
      response,
      next,
    )
  },
  createAdminUser,
)

export default router
