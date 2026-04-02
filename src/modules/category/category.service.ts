import Category from './category.model';
import type { ICreateCategoryDTO, IUpdateCategoryDTO } from './category.types';

class CategoryService {

    async create(data: ICreateCategoryDTO) {
        try {

            return await Category.create({
                name: data.name,
                description: data.description ?? "",
                active: data.active ?? true
            })

        } catch (e) {
            console.log(e)
        }
    }

    async getAll() {
        try {
            
            return await Category.find()

        } catch (e) {
            console.log(e)
        }
    }

    async getById(id: string) {
        try {
            
            return await Category.findById(id)

        } catch (e) {
            console.log(e)
        }
    }

    async update(id: string, data: IUpdateCategoryDTO) {
        try {

            return await Category.findByIdAndUpdate(id, {
                name: data.name,
                description: data.description ?? "",
                active: data.active
            }, { new: true })

        } catch (e) {
            console.log(e)
        }
    }

    async delete(id: string) {
        try {
            
            return await Category.findByIdAndDelete(id)

        } catch (e) {
            console.log(e)
        }
    }

}

export default new CategoryService()