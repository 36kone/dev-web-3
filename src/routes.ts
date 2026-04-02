import { Router } from 'express'
import categoryRoutes from './modules/category/category.routes'

const routes = Router()

routes.get('/', (req, res) => {
    return res.status(200).json({ message: 'Hello World!' })
})

routes.use('/categories', categoryRoutes)

export default routes