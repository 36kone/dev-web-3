import {  Router } from "express"
import categoryController from "./category.controller"

const categoryRoutes = Router()

// Define your routes here, for example:
categoryRoutes.post('/', categoryController.create)
categoryRoutes.get('/', categoryController.getAll)
categoryRoutes.get('/:id', categoryController.getById)
categoryRoutes.put('/:id', categoryController.update)
categoryRoutes.delete('/:id', categoryController.delete)

export default categoryRoutes