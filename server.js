const express = require("express");
const bookRouter = require("./booksRouter");
const connectDB = require("./config/dbConnect");

// Express instance
const app = express();
const PORT = 3000;

// Connect to mongodb
connectDB()

// Middlewares
app.use(express.json()); // parse json 


// Router
app.use('/api/v1/books', bookRouter);

// Start the server
app.listen(PORT, console.log(`server is running on the port ${PORT}`));