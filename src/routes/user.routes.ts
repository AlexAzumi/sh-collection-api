import { Router } from 'express'

import { createAdminUser } from '@sh/controller/user.controller.ts'

const router = Router()

router.post('/create-admin-user', createAdminUser)

export default router
