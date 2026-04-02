import type { Request, Response } from "express"
import categoryService from "./category.service"

class CategoryController {

    async create(req: Request, res: Response): Promise<Response> {
        const { name, description, active } = req.body ?? {}

        const category = await categoryService.create({ name, description, active })

        return res.status(201).json(category)
    }

    async getAll(req: Request, res: Response) {
        const categories = await categoryService.getAll()

        return res.status(200).json(categories)
    }

    async getById(req: Request, res: Response) {
        const id = req.params.id ?? ""

        const category = await categoryService.getById(id)

        return res.status(200).json(category)
    }

    async update(req: Request, res: Response) {
        const id = req.params.id ?? ""

        const { name, description, active } = req.body ?? {}

        const category = await categoryService.update(id, { name, description, active })

        return res.status(200).json(category)
    }

    async delete(req: Request, res: Response) {
        const id = req.params.id ?? ""

        const category = await categoryService.delete(id)

        return res.status(200).json(category)   
    }

}

export default new CategoryController()