const express = require("express");
const Book = require("./models/Book");

const bookRouter = express.Router()




// Create new Book model
bookRouter.post('/', async (req, res)=>{

    try {
        // req.body === the data the user wants to save
        // console.log(req.body);
        const {title, author, isAvailable, publishedYear, genre } = req.body

        // Check for duplicate
        const existingBook = await Book.findOne({title, author});

        if(existingBook){
            return res.status(409).json({error:"Book already exists"});
        }

        // Save the new book
        const book = await Book.create({
            title,
            author,
            genre,
            publishedYear,
            isAvailable,
        });

        // Send the response to user
        res.status(201).json(book);
        
    } catch (error) {

        res.status(400).json({error: error.message})
        
    }



});

// Fetch all the books
bookRouter.get('/', async(req, res)=>{
    try {

        const books = await Book.find()// fetch all the books

        res.status(200).json(books);
        
        
    } catch (error) {

        res.status(500),json({error: error.message})
        
    }
})

// Find by id
bookRouter.get('/:id', async(req, res)=>{
    try {

        const book = await Book.findById(req.params.id)

        res.status(200).json(book);
        
        
    } catch (error) {

        res.status(500),json({error: error.message})
        
    }
})


// Delete by id
bookRouter.delete('/:id', async(req, res)=>{
    try {

        await Book.findByIdAndDelete(req.params.id)

        res.status(200).json({message: "Book deleted successfully!"});
        
        
    } catch (error) {

        res.status(500),json({error: error.message})
        
    }
})


// Update by id
bookRouter.put('/:id', async(req, res)=>{
    try {

        const bookUpdated = await Book.findByIdAndUpdate(req.params.id, req.body, {new: true});

        res.status(200).json(bookUpdated);
        
        
    } catch (error) {

        res.status(500),json({error: error.message})
        
    }
})


module.exports = bookRouter