const mongoose = require("mongoose");
const { type } = require("os");
const { title } = require("process");

// Book schema
const bookSchema = new mongoose.Schema({
    title: { type: String, require: [true, "Book Title is required"]},
    author: { type: String, require: [true, "Author Name is required"]},
    genre: String,
    publishedYear:{
        type: Number,
        require: [true, "Published Year is required"]
    },
    isAvailable: { type: Boolean, default: true},
    
}, {timestamps: true})

// Complie the schema to form model
const Book = mongoose.model('Book', bookSchema);

module.exports = Book;