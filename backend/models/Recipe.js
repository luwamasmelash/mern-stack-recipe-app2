import mongoose from 'mongoose'

const recipeSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    ingredients: [
        {
            type: String,
            required: true
        }
    ],
    instructions: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    photoUrl: {
        type: String,
        required: true
    },
    cookingTime: {
        type: Number,
        required: true
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
}, { timestamps: true })

export default mongoose.model('recipe', recipeSchema)