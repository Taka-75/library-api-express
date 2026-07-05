const express = require('express');
const bookRoutes = require('./routes/books');
const authorRoutes = require('./routes/authors');
const errorHandler = require('./middleware/errorHandler');



const app = express();

app.use(express.json());

app.use("/api/books", bookRoutes);
app.use("/api/authors", authorRoutes);

app.use(errorHandler);

module.exports = app;