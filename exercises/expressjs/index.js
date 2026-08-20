const express = require("express");
const app = express();

const authorsRouter = require("./route/authors");
const booksRouter = require("./route/books");
const reviewsRouter = require("./route/reviews");

app.use("/books", booksRouter);
app.use("/reviews", reviewsRouter);
app.use("/authors", authorsRouter);

const PORT = 2000;
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
