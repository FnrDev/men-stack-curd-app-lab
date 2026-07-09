const mongoose = require('mongoose')

const blogSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        minLength: 3,
        maxLength: 100
    },
    content: {
        type: String,
        required: true,
        minLength: 10,
        maxLength: 2000
    },
    category: {
        type: String
    },
    published: {
        type: Boolean,
        default: false
    }
})

const Blog = mongoose.model('Blog', blogSchema)

module.exports = Blog