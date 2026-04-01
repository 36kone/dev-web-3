import mongoose, { Schema } from "mongoose"
import type { ICategory } from "./category.types"

const categorySchema = new Schema<ICategory>(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },
        description: {
            type: String,
            required: false,
            trim: true
        },
        active: {
            type: Boolean,
            required: true,
            default: true
        },
    },
    { timestamps: true }
)

const Category = mongoose.model<ICategory>("Category", categorySchema)

export default Category