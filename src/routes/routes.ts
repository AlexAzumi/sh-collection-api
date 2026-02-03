import { Router } from 'express'

import userRoutes from '@sh/routes/user.routes.ts'

const router = Router()

router.use('/user', userRoutes)

export default router
